
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { aiService, ChatMessage, ChatRequest } from '@/services/aiService';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { useConversationTracking } from './useConversationTracking';
import { toast } from 'sonner';

export const useAIChat = (conversationId?: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId] = useState(() => crypto.randomUUID()); // Generate unique session ID
  const { incrementMessageCount, completeConversation } = useConversationTracking(conversationId);

  console.log('useAIChat initialized with sessionId:', sessionId, 'conversationId:', conversationId);

  // Load conversation history
  const { data: conversationHistory, isLoading: isLoadingHistory } = useQuery({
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

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ message, agentId }: { message: string; agentId?: string }) => {
      console.log('Starting message send process:', { message, agentId, sessionId, conversationId });
      
      // Add user message to local state immediately
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: message,
        is_user: true,
        created_at: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, userMessage]);
      incrementMessageCount();

      // Save user message if we have a conversation
      if (conversationId) {
        console.log('Saving user message to database');
        await aiService.saveMessage(conversationId, message, true);
      }

      // Trigger webhook for user message with sessionId and agentId
      console.log('Triggering user message webhook with data:', {
        ...userMessage,
        conversation_id: conversationId,
        sessionId: sessionId,
        agent_id: agentId
      });
      
      try {
        await WebhookIntegration.triggerChatMessage({
          ...userMessage,
          conversation_id: conversationId,
          sessionId: sessionId,
          agent_id: agentId
        });
        console.log('User message webhook triggered successfully');
      } catch (webhookError) {
        console.error('Failed to trigger user message webhook:', webhookError);
      }

      // Send to AI
      console.log('Sending message to AI service');
      const response = await aiService.sendMessage({
        message,
        agentId,
        conversationHistory: messages
      });

      console.log('AI response received:', response);
      return { response, agentId };
    },
    onSuccess: async (data) => {
      const { response, agentId } = data;
      console.log('Processing AI response:', response);
      
      // Add AI response to local state
      const aiMessage: ChatMessage = {
        id: Date.now().toString() + '_ai',
        content: response.response,
        is_user: false,
        created_at: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      incrementMessageCount();

      // Save AI message if we have a conversation
      if (conversationId) {
        console.log('Saving AI message to database');
        await aiService.saveMessage(conversationId, response.response, false);
      }

      // Trigger webhook for AI response with sessionId and agentId
      console.log('Triggering AI message webhook with data:', {
        ...aiMessage,
        conversation_id: conversationId,
        sessionId: sessionId,
        agent_id: agentId
      });
      
      try {
        await WebhookIntegration.triggerChatMessage({
          ...aiMessage,
          conversation_id: conversationId,
          sessionId: sessionId,
          agent_id: agentId
        });
        console.log('AI message webhook triggered successfully');
      } catch (webhookError) {
        console.error('Failed to trigger AI message webhook:', webhookError);
      }

      toast.success(`Response from ${response.agentUsed}`);
    },
    onError: (error: any) => {
      console.error('Error sending message:', error);
      toast.error(error.message || 'Failed to send message');
      
      // Trigger system error webhook
      console.log('Triggering system error webhook');
      WebhookIntegration.triggerSystemError(
        'chat_error',
        error.message || 'Failed to send message',
        'chat_interface',
        undefined, // userId would come from auth context
        undefined  // agentId
      );
      
      // Remove the last user message on error
      setMessages(prev => prev.slice(0, -1));
    }
  });

  // Create conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: (title?: string) => aiService.createConversation(title),
    onSuccess: async (conversationId: string) => {
      console.log('Conversation created, triggering chat started webhook:', conversationId);
      // Trigger webhook for chat started with sessionId
      try {
        await WebhookIntegration.triggerChatStarted(conversationId, undefined, sessionId);
        console.log('Chat started webhook triggered successfully');
      } catch (webhookError) {
        console.error('Failed to trigger chat started webhook:', webhookError);
      }
    },
    onError: (error: any) => {
      console.error('Error creating conversation:', error);
      toast.error(error.message || 'Failed to create conversation');
    }
  });

  return {
    messages,
    setMessages,
    sendMessage: sendMessageMutation.mutate,
    isSending: sendMessageMutation.isPending,
    createConversation: createConversationMutation.mutate,
    isCreatingConversation: createConversationMutation.isPending,
    isLoadingHistory,
    completeConversation,
    sessionId
  };
};
