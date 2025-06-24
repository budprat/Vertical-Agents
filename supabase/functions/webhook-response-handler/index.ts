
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

    console.log('N8N webhook response received:', { conversation_id, content, agent_id, sessionId });

    // Process the N8N AI agent response
    let aiResponseContent = content;
    
    // Handle different N8N response formats
    try {
      if (typeof content === 'string') {
        // Try to parse if it's JSON string
        if (content.startsWith('[{') || content.startsWith('{')) {
          const parsed = JSON.parse(content);
          
          // Handle array format from N8N
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Look for common N8N output fields
            const firstItem = parsed[0];
            aiResponseContent = firstItem.output || 
                             firstItem.response || 
                             firstItem.message || 
                             firstItem.text || 
                             JSON.stringify(firstItem);
          } 
          // Handle object format
          else if (typeof parsed === 'object') {
            aiResponseContent = parsed.output || 
                              parsed.response || 
                              parsed.message || 
                              parsed.text || 
                              JSON.stringify(parsed);
          }
        }
      } else if (typeof content === 'object') {
        // Direct object from N8N
        aiResponseContent = content.output || 
                          content.response || 
                          content.message || 
                          content.text || 
                          JSON.stringify(content);
      }
      
      console.log('Processed N8N AI response:', aiResponseContent);
    } catch (parseError) {
      console.log('Using original content as N8N response:', parseError);
      // Use original content if parsing fails
    }

    // Save the AI response to the database
    if (conversation_id) {
      const { error: saveError } = await supabase
        .from('messages')
        .insert([
          {
            conversation_id,
            content: aiResponseContent,
            is_user: false,
          }
        ]);

      if (saveError) {
        console.error('Error saving N8N AI message:', saveError);
      } else {
        console.log('N8N AI message saved to database');
      }
    }

    // Broadcast the AI response via Supabase realtime
    const channel = supabase.channel('webhook-responses');
    
    const payload = {
      conversation_id,
      content: aiResponseContent,
      agent_id,
      sessionId,
      created_at: new Date().toISOString(),
      source: 'n8n_ai_agent'
    };
    
    console.log('Broadcasting N8N AI response via realtime:', payload);
    
    await channel.send({
      type: 'broadcast',
      event: 'ai_response',
      payload: payload
    });

    console.log('N8N AI response broadcasted successfully');

    return new Response(
      JSON.stringify({ 
        message: 'N8N AI response processed successfully',
        processed_content: aiResponseContent
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in N8N webhook response handler:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
