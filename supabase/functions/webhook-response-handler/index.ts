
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

    const { 
      conversation_id, 
      content, 
      agent_id,
      sessionId 
    } = await req.json();

    if (!conversation_id || !content) {
      return new Response(
        JSON.stringify({ error: 'Missing conversation_id or content' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Webhook response received:', { conversation_id, content, agent_id, sessionId });

    // Save the AI response to the database if we have a conversation
    if (conversation_id) {
      const { error: saveError } = await supabase
        .from('messages')
        .insert([
          {
            conversation_id,
            content,
            is_user: false,
          }
        ]);

      if (saveError) {
        console.error('Error saving AI message:', saveError);
      }
    }

    // Broadcast the response via Supabase realtime
    const channel = supabase.channel('webhook-responses');
    await channel.send({
      type: 'broadcast',
      event: 'ai_response',
      payload: {
        conversation_id,
        content,
        agent_id,
        sessionId,
        created_at: new Date().toISOString()
      }
    });

    console.log('AI response broadcasted via realtime');

    return new Response(
      JSON.stringify({ message: 'Response processed successfully' }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in webhook response handler:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
