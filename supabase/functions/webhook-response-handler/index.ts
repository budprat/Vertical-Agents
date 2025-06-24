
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
    console.log('Raw content type:', typeof content);
    console.log('Raw content value:', content);

    // Process the N8N AI agent response with specific handling for the expected format
    let aiResponseContent = content;
    
    try {
      // Handle the specific N8N format: [{"output": "response text"}]
      if (typeof content === 'string') {
        // Try to parse if it's JSON string
        if (content.startsWith('[{') && content.includes('"output"')) {
          const parsed = JSON.parse(content);
          console.log('Parsed N8N response:', parsed);
          
          // Handle the specific array format with output field
          if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].output) {
            aiResponseContent = parsed[0].output;
            console.log('Extracted output field:', aiResponseContent);
          } else {
            console.log('Array format not as expected, using fallback parsing');
            // Fallback to existing logic
            const firstItem = parsed[0];
            aiResponseContent = firstItem.output || 
                             firstItem.response || 
                             firstItem.message || 
                             firstItem.text || 
                             JSON.stringify(firstItem);
          }
        } else if (content.startsWith('{') && content.includes('"output"')) {
          // Handle single object format
          const parsed = JSON.parse(content);
          aiResponseContent = parsed.output || 
                            parsed.response || 
                            parsed.message || 
                            parsed.text || 
                            JSON.stringify(parsed);
        }
      } else if (Array.isArray(content)) {
        // Direct array from N8N
        console.log('Direct array content:', content);
        if (content.length > 0 && content[0].output) {
          aiResponseContent = content[0].output;
          console.log('Extracted output from direct array:', aiResponseContent);
        } else {
          // Fallback for array without output field
          const firstItem = content[0];
          aiResponseContent = firstItem.output || 
                            firstItem.response || 
                            firstItem.message || 
                            firstItem.text || 
                            JSON.stringify(firstItem);
        }
      } else if (typeof content === 'object' && content.output) {
        // Direct object with output field
        aiResponseContent = content.output;
        console.log('Extracted output from direct object:', aiResponseContent);
      }
      
      console.log('Final processed N8N AI response:', aiResponseContent);
    } catch (parseError) {
      console.log('Error parsing N8N response, using original content:', parseError);
      console.log('Original content will be used as-is:', content);
      // Use original content if parsing fails
    }

    // Ensure we have a valid string response
    if (typeof aiResponseContent !== 'string') {
      aiResponseContent = JSON.stringify(aiResponseContent);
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
        processed_content: aiResponseContent,
        original_content: content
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
