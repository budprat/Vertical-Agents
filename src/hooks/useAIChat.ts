
import { useState, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { aiService, ChatMessage, ChatRequest } from '@/services/aiService';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { useConversationTracking } from './useConversationTracking';
import { toast } from 'sonner';

export const useAIChat = (initialConversationId?: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<string | undefined>(initialConversationId);
  const [sessionId] = useState(() => crypto.randomUUID()); // Generate unique session ID
  const { incrementMessageCount, completeConversation } = useConversationTracking(conversationId);
  const queryClient = useQueryClient();

  console.log('useAIChat initialized with sessionId:', sessionId, 'conversationId:', conversationId);

  // Load conversation history
  const { data: conversationHistory, isLoading: isLoadingHistory, refetch: refetchHistory } = useQuery({
    queryKey: ['conversation', conversationId],
    queryFn: () => conversationId ? aiService.getConversationHistory(conversationId) : Promise.resolve([]),
    enabled: !!conversationId,
  });

  // Update messages when conversation history loads
  useEffect(() => {
    if (conversationHistory) {
      console.log('Loading conversation history:', conversationHistory.length, 'messages');
      setMessages(conversationHistory);
    }
  }, [conversationHistory]);

  // Create conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: (title?: string) => aiService.createConversation(title),
    onSuccess: async (newConversationId: string) => {
      console.log('Conversation created:', newConversationId);
      setConversationId(newConversationId);
      
      // Trigger N8N chat started webhook
      try {
        await WebhookIntegration.triggerChatStarted(newConversationId, undefined, sessionId);
        console.log('N8N chat started webhook triggered successfully');
      } catch (webhookError) {
        console.error('Failed to trigger N8N chat started webhook:', webhookError);
      }
    },
    onError: (error: any) => {
      console.error('Error creating conversation:', error);
      toast.error(error.message || 'Failed to create conversation');
    }
  });

  // Send message to N8N via webhook
  const sendMessageMutation = useMutation({
    mutationFn: async ({ message, agentId }: { message: string; agentId?: string }) => {
      console.log('Sending message to N8N:', { message, agentId, sessionId, conversationId });
      
      // Create conversation if it doesn't exist
      let currentConversationId = conversationId;
      if (!currentConversationId) {
        console.log('No conversation ID, creating new conversation');
        currentConversationId = await aiService.createConversation('New Conversation');
        setConversationId(currentConversationId);
        
        // Trigger chat started webhook for new conversation
        try {
          await WebhookIntegration.triggerChatStarted(currentConversationId, agentId, sessionId);
          console.log('N8N chat started webhook triggered for new conversation');
        } catch (webhookError) {
          console.error('Failed to trigger N8N chat started webhook:', webhookError);
        }
      }
      
      // Add user message to local state immediately
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: message,
        is_user: true,
        created_at: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, userMessage]);
      incrementMessageCount();

      // Save user message to database
      console.log('Saving user message to database with conversationId:', currentConversationId);
      await aiService.saveMessage(currentConversationId, message, true);

      // Send message to N8N webhook
      console.log('Triggering N8N webhook with user message:', {
        ...userMessage,
        conversation_id: currentConversationId,
        sessionId: sessionId,
        agent_id: agentId
      });
      
      try {
        await WebhookIntegration.triggerChatMessage({
          ...userMessage,
          conversation_id: currentConversationId,
          sessionId: sessionId,
          agent_id: agentId
        });
        console.log('Message sent to N8N webhook successfully');
        toast.success('Message sent to N8N AI agent');
        
        // Refresh conversation history after a short delay to get the AI response
        setTimeout(() => {
          console.log('Refreshing conversation history to get AI response');
          refetchHistory();
        }, 3000); // Increased delay to 3 seconds to ensure webhook response is processed
        
      } catch (webhookError) {
        console.error('Failed to send message to N8N webhook:', webhookError);
        throw new Error('Failed to send message to N8N AI agent');
      }

      return { agentId, conversationId: currentConversationId };
    },
    onSuccess: async (data) => {
      console.log('Message sent to N8N successfully, AI response will be loaded via history refresh');
    },
    onError: (error: any) => {
      console.error('Error sending message to N8N:', error);
      toast.error(error.message || 'Failed to send message to N8N AI agent');
      
      // Trigger system error webhook
      console.log('Triggering system error webhook');
      WebhookIntegration.triggerSystemError(
        'n8n_chat_error',
        error.message || 'Failed to send message to N8N AI agent',
        'chat_interface',
        undefined, 
        undefined  
      );
      
      // Remove the last user message on error
      setMessages(prev => prev.slice(0, -1));
    }
  });

  // Function to add AI response manually (for testing or fallback)
  const addAIResponse = (content: string, agentId?: string) => {
    const aiMessage: ChatMessage = {
      id: Date.now().toString() + '_ai',
      content: content,
      is_user: false,
      created_at: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, aiMessage]);
    incrementMessageCount();

    // Save AI message if we have a conversation
    if (conversationId) {
      console.log('Saving AI message to database');
      aiService.saveMessage(conversationId, content, false);
    }

    console.log('AI response added manually:', content);
  };

  return {
    messages,
    setMessages,
    conversationId,
    sendMessage: sendMessageMutation.mutate,
    addAIResponse,
    isSending: sendMessageMutation.isPending,
    createConversation: createConversationMutation.mutate,
    isCreatingConversation: createConversationMutation.isPending,
    isLoadingHistory,
    completeConversation,
    sessionId,
    refetchHistory
  };
};
