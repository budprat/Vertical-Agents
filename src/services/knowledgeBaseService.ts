
import { supabase } from '@/integrations/supabase/client';

export interface KnowledgeChunk {
  id: string;
  agent_id: string;
  content: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface SearchResult {
  id: string;
  content: string;
  metadata: Record<string, any>;
  similarity: number;
}

class KnowledgeBaseService {
  async addDocument(agentId: string, content: string): Promise<{ success: boolean; chunks: number }> {
    console.log('Adding document to knowledge base for agent:', agentId);
    
    const { data, error } = await supabase.functions.invoke('knowledge-base', {
      body: {
        action: 'add_document',
        agentId,
        content
      }
    });

    if (error) {
      console.error('Error adding document:', error);
      throw new Error(error.message || 'Failed to add document');
    }

    return data;
  }

  async searchKnowledge(agentId: string, query: string): Promise<SearchResult[]> {
    console.log('Searching knowledge base for agent:', agentId, 'with query:', query);
    
    const { data, error } = await supabase.functions.invoke('knowledge-base', {
      body: {
        action: 'search',
        agentId,
        query
      }
    });

    if (error) {
      console.error('Error searching knowledge:', error);
      throw new Error(error.message || 'Failed to search knowledge');
    }

    return data.results || [];
  }

  async getAgentChunks(agentId: string): Promise<KnowledgeChunk[]> {
    console.log('Fetching knowledge chunks for agent:', agentId);
    
    const { data, error } = await supabase.functions.invoke('knowledge-base', {
      body: {
        action: 'get_chunks',
        agentId
      }
    });

    if (error) {
      console.error('Error fetching chunks:', error);
      throw new Error(error.message || 'Failed to fetch knowledge chunks');
    }

    return data.chunks || [];
  }

  async deleteChunk(chunkId: string): Promise<void> {
    console.log('Deleting knowledge chunk:', chunkId);
    
    const { error } = await supabase
      .from('agent_knowledge_chunks')
      .delete()
      .eq('id', chunkId);

    if (error) {
      console.error('Error deleting chunk:', error);
      throw error;
    }
  }
}

export const knowledgeBaseService = new KnowledgeBaseService();
