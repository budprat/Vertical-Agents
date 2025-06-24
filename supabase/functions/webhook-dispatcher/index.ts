
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface WebhookConfig {
  id: string;
  url: string;
  secret_key?: string;
  timeout_seconds: number;
  retry_count: number;
  is_active: boolean;
}

async function createHmacSignature(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret);
  const messageData = encoder.encode(payload);
  
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
  const signatureArray = new Uint8Array(signature);
  const signatureHex = Array.from(signatureArray)
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
  
  return `sha256=${signatureHex}`;
}

async function deliverWebhook(
  webhook: WebhookConfig,
  eventType: string,
  payload: any,
  supabase: any
): Promise<void> {
  const deliveryId = crypto.randomUUID();
  const payloadString = JSON.stringify(payload);
  
  // Create delivery record
  await supabase.from('webhook_deliveries').insert({
    id: deliveryId,
    webhook_config_id: webhook.id,
    event_type: eventType,
    payload: payload,
    status: 'pending'
  });

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': 'AI-Agent-Builder-Webhook/1.0',
      'X-Webhook-Event': eventType,
      'X-Webhook-Delivery': deliveryId,
    };

    // Add HMAC signature if secret is provided
    if (webhook.secret_key) {
      const signature = await createHmacSignature(payloadString, webhook.secret_key);
      headers['X-Webhook-Signature'] = signature;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), webhook.timeout_seconds * 1000);

    const response = await fetch(webhook.url, {
      method: 'POST',
      headers,
      body: payloadString,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const responseBody = await response.text();

    // Update delivery record with success
    await supabase.from('webhook_deliveries').update({
      status: 'success',
      response_status: response.status,
      response_body: responseBody,
      delivered_at: new Date().toISOString(),
      attempt_count: 1
    }).eq('id', deliveryId);

  } catch (error) {
    console.error('Webhook delivery failed:', error);
    
    // Update delivery record with failure
    await supabase.from('webhook_deliveries').update({
      status: 'failed',
      response_body: error.message,
      attempt_count: 1
    }).eq('id', deliveryId);

    // Schedule retries if configured
    if (webhook.retry_count > 0) {
      const nextRetryAt = new Date(Date.now() + 60000); // Retry in 1 minute
      await supabase.from('webhook_deliveries').update({
        status: 'retrying',
        next_retry_at: nextRetryAt.toISOString()
      }).eq('id', deliveryId);
    }
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { event_type, payload } = await req.json();

    if (!event_type || !payload) {
      return new Response(
        JSON.stringify({ error: 'Missing event_type or payload' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get all active webhooks that subscribe to this event
    const { data: webhooks, error } = await supabase
      .from('webhook_configs')
      .select('*')
      .eq('is_active', true)
      .contains('events', [event_type]);

    if (error) {
      throw error;
    }

    if (!webhooks || webhooks.length === 0) {
      return new Response(
        JSON.stringify({ message: 'No active webhooks found for this event' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Dispatch webhooks concurrently
    const deliveryPromises = webhooks.map(webhook => 
      deliverWebhook(webhook, event_type, payload, supabase)
    );

    await Promise.allSettled(deliveryPromises);

    return new Response(
      JSON.stringify({ 
        message: 'Webhooks dispatched successfully',
        webhook_count: webhooks.length 
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in webhook dispatcher:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
