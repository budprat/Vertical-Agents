
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { webhook_id } = await req.json();

    if (!webhook_id) {
      return new Response(
        JSON.stringify({ error: 'Missing webhook_id' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get webhook configuration
    const { data: webhook, error } = await supabase
      .from('webhook_configs')
      .select('*')
      .eq('id', webhook_id)
      .single();

    if (error || !webhook) {
      return new Response(
        JSON.stringify({ error: 'Webhook not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create test payload
    const testPayload = {
      event: 'webhook.test',
      timestamp: new Date().toISOString(),
      data: {
        message: 'This is a test webhook delivery',
        webhook_id: webhook_id,
        webhook_name: webhook.name
      }
    };

    const payloadString = JSON.stringify(testPayload);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': 'AI-Agent-Builder-Webhook-Test/1.0',
      'X-Webhook-Event': 'webhook.test',
      'X-Webhook-Test': 'true',
    };

    // Add HMAC signature if secret is provided
    if (webhook.secret_key) {
      const encoder = new TextEncoder();
      const keyData = encoder.encode(webhook.secret_key);
      const messageData = encoder.encode(payloadString);
      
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
      
      headers['X-Webhook-Signature'] = `sha256=${signatureHex}`;
    }

    // Send test webhook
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

    // Log the test delivery
    await supabase.from('webhook_deliveries').insert({
      webhook_config_id: webhook_id,
      event_type: 'webhook.test',
      payload: testPayload,
      status: response.ok ? 'success' : 'failed',
      response_status: response.status,
      response_body: responseBody,
      delivered_at: response.ok ? new Date().toISOString() : null,
      attempt_count: 1
    });

    return new Response(
      JSON.stringify({ 
        success: response.ok,
        status: response.status,
        response: responseBody.slice(0, 500) // Limit response size
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error testing webhook:', error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
