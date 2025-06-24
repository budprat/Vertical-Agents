
import { supabase } from '@/integrations/supabase/client';

export interface ChatMessage {
  id: string;
  content: string;
  is_user: boolean;
  created_at: string;
}

export interface ChatRequest {
  message: string;
  agentId?: string;
  conversationHistory?: ChatMessage[];
}

export interface ChatResponse {
  response: string;
  agentUsed: string;
}

class AIService {
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    console.log('Sending message to AI service:', request);
    
    const { data, error } = await supabase.functions.invoke('ai-chat', {
      body: request
    });

    if (error) {
      console.error('Error calling AI service:', error);
      throw new Error(error.message || 'Failed to get AI response');
    }

    return data;
  }

  async createConversation(title?: string): Promise<string> {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('conversations')
      .insert([
        {
          title: title || 'New Conversation',
          user_id: user.id,
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating conversation:', error);
      throw error;
    }

    return data.id;
  }

  async saveMessage(conversationId: string, content: string, isUser: boolean): Promise<void> {
    const { error } = await supabase
      .from('messages')
      .insert([
        {
          conversation_id: conversationId,
          content,
          is_user: isUser,
        }
      ]);

    if (error) {
      console.error('Error saving message:', error);
      throw error;
    }
  }

  async getConversationHistory(conversationId: string): Promise<ChatMessage[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching conversation history:', error);
      throw error;
    }

    return data || [];
  }
}

export const aiService = new AIService();
