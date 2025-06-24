
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Get the authenticated user
    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const { message, agentId, conversationHistory = [], relevantKnowledge = '' } = await req.json();

    // Get agent configuration if agentId is provided
    let agentConfig = null;
    if (agentId) {
      const { data: agent, error: agentError } = await supabaseClient
        .from('agents')
        .select('*')
        .eq('id', agentId)
        .eq('user_id', user.id)
        .single();

      if (!agentError && agent) {
        agentConfig = agent;
      }
    }

    // Build system message based on agent configuration
    let systemMessage = "You are a helpful AI assistant.";
    
    if (agentConfig) {
      const persona = agentConfig.persona_config || {};
      const knowledge = agentConfig.knowledge_base || {};
      
      systemMessage = `You are ${agentConfig.name}. ${agentConfig.description || ''}
      
Personality traits: ${JSON.stringify(persona)}
Knowledge base: ${JSON.stringify(knowledge)}

${relevantKnowledge ? `Relevant context from knowledge base:\n${relevantKnowledge}\n\n` : ''}

Please respond according to your configured personality and use the knowledge base context when relevant. If the context provides relevant information, incorporate it naturally into your response.`;
    } else if (relevantKnowledge) {
      systemMessage += `\n\nRelevant context:\n${relevantKnowledge}\n\nUse this context to provide more accurate and helpful responses.`;
    }

    // Prepare messages for OpenAI
    const messages = [
      { role: 'system', content: systemMessage },
      ...conversationHistory.map((msg: any) => ({
        role: msg.is_user ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    console.log('Sending request to OpenAI with messages:', messages);

    const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!openAIResponse.ok) {
      const errorData = await openAIResponse.text();
      console.error('OpenAI API error:', errorData);
      throw new Error(`OpenAI API error: ${openAIResponse.status}`);
    }

    const data = await openAIResponse.json();
    const aiResponse = data.choices[0].message.content;

    console.log('OpenAI response:', aiResponse);

    return new Response(
      JSON.stringify({ 
        response: aiResponse,
        agentUsed: agentConfig?.name || 'Default Assistant'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in ai-chat function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
