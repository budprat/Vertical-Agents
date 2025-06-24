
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

    const { action, agentId, content, query } = await req.json();

    if (action === 'add_document') {
      // Split content into chunks
      const chunks = splitIntoChunks(content, 500); // 500 words per chunk
      const results = [];

      for (const chunk of chunks) {
        // Generate embedding
        const embedding = await generateEmbedding(chunk);
        
        // Store chunk with embedding
        const { data, error } = await supabaseClient
          .from('agent_knowledge_chunks')
          .insert({
            agent_id: agentId,
            content: chunk,
            embedding: embedding,
            metadata: {
              source: 'document',
              created_by: user.id,
              timestamp: new Date().toISOString()
            }
          })
          .select()
          .single();

        if (error) {
          console.error('Error storing chunk:', error);
          throw error;
        }

        results.push(data);
      }

      return new Response(
        JSON.stringify({ success: true, chunks: results.length }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    if (action === 'search') {
      // Generate embedding for query
      const queryEmbedding = await generateEmbedding(query);

      // Search for similar content
      const { data, error } = await supabaseClient.rpc('search_agent_knowledge', {
        p_agent_id: agentId,
        p_query_embedding: queryEmbedding,
        p_match_threshold: 0.7,
        p_match_count: 5
      });

      if (error) {
        console.error('Error searching knowledge:', error);
        throw error;
      }

      return new Response(
        JSON.stringify({ results: data }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    if (action === 'get_chunks') {
      const { data, error } = await supabaseClient
        .from('agent_knowledge_chunks')
        .select('*')
        .eq('agent_id', agentId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching chunks:', error);
        throw error;
      }

      return new Response(
        JSON.stringify({ chunks: data }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Invalid action' }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in knowledge-base function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

async function generateEmbedding(text: string): Promise<number[]> {
  const openAIResponse = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'text-embedding-ada-002',
      input: text,
    }),
  });

  if (!openAIResponse.ok) {
    const errorData = await openAIResponse.text();
    console.error('OpenAI API error:', errorData);
    throw new Error(`OpenAI API error: ${openAIResponse.status}`);
  }

  const data = await openAIResponse.json();
  return data.data[0].embedding;
}

function splitIntoChunks(text: string, maxWords: number): string[] {
  const words = text.split(/\s+/);
  const chunks = [];
  
  for (let i = 0; i < words.length; i += maxWords) {
    const chunk = words.slice(i, i + maxWords).join(' ');
    if (chunk.trim()) {
      chunks.push(chunk.trim());
    }
  }
  
  return chunks.length > 0 ? chunks : [text];
}
