
-- Enable the vector extension if not already enabled
CREATE EXTENSION IF NOT EXISTS vector;

-- Create a table to store document chunks with embeddings
CREATE TABLE public.agent_knowledge_chunks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  embedding vector(1536), -- OpenAI ada-002 embedding dimension
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on agent_knowledge_chunks table
ALTER TABLE public.agent_knowledge_chunks ENABLE ROW LEVEL SECURITY;

-- Create policies for agent_knowledge_chunks table
CREATE POLICY "Users can view chunks for their own agents" 
  ON public.agent_knowledge_chunks 
  FOR SELECT 
  USING (
    agent_id IN (
      SELECT id FROM agents WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create chunks for their own agents" 
  ON public.agent_knowledge_chunks 
  FOR INSERT 
  WITH CHECK (
    agent_id IN (
      SELECT id FROM agents WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update chunks for their own agents" 
  ON public.agent_knowledge_chunks 
  FOR UPDATE 
  USING (
    agent_id IN (
      SELECT id FROM agents WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete chunks for their own agents" 
  ON public.agent_knowledge_chunks 
  FOR DELETE 
  USING (
    agent_id IN (
      SELECT id FROM agents WHERE user_id = auth.uid()
    )
  );

-- Create an index for similarity search
CREATE INDEX ON agent_knowledge_chunks USING hnsw (embedding vector_cosine_ops);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER update_agent_knowledge_chunks_updated_at 
  BEFORE UPDATE ON public.agent_knowledge_chunks 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Create a function for similarity search
CREATE OR REPLACE FUNCTION search_agent_knowledge(
  p_agent_id UUID,
  p_query_embedding vector(1536),
  p_match_threshold float DEFAULT 0.7,
  p_match_count int DEFAULT 5
)
RETURNS TABLE (
  id UUID,
  content TEXT,
  metadata JSONB,
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    chunk.id,
    chunk.content,
    chunk.metadata,
    1 - (chunk.embedding <=> p_query_embedding) AS similarity
  FROM agent_knowledge_chunks chunk
  WHERE 
    chunk.agent_id = p_agent_id
    AND 1 - (chunk.embedding <=> p_query_embedding) > p_match_threshold
  ORDER BY chunk.embedding <=> p_query_embedding
  LIMIT p_match_count;
END;
$$;
