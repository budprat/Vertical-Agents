
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { aiService, ChatMessage, ChatRequest } from '@/services/aiService';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { useConversationTracking } from './useConversationTracking';
import { supabase } from '@/integrations/supabase/client';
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

  // Listen for webhook responses via Supabase realtime
  useEffect(() => {
    console.log('Setting up realtime subscription for webhook responses');
    const channel = supabase.channel('webhook-responses');
    
    channel
      .on('broadcast', { event: 'ai_response' }, (payload) => {
        console.log('Received webhook response via realtime:', payload);
        console.log('Current sessionId:', sessionId, 'Payload sessionId:', payload.payload?.sessionId);
        console.log('Current conversationId:', conversationId, 'Payload conversationId:', payload.payload?.conversation_id);
        
        // Check if this response is for our session or conversation
        const isForThisSession = sessionId && payload.payload?.sessionId === sessionId;
        const isForThisConversation = conversationId && payload.payload?.conversation_id === conversationId;
        
        console.log('Session match:', isForThisSession, 'Conversation match:', isForThisConversation);
        
        if (isForThisSession || isForThisConversation) {
          const aiMessage: ChatMessage = {
            id: Date.now().toString() + '_ai',
            content: payload.payload.content,
            is_user: false,
            created_at: payload.payload.created_at || new Date().toISOString()
          };
          
          console.log('Adding AI message to chat:', aiMessage);
          setMessages(prev => {
            console.log('Previous messages count:', prev.length);
            const newMessages = [...prev, aiMessage];
            console.log('New messages count:', newMessages.length);
            return newMessages;
          });
          incrementMessageCount();
          console.log('AI response added from webhook via realtime:', payload.payload.content);
        } else {
          console.log('Response not for this session/conversation, ignoring');
        }
      })
      .subscribe((status) => {
        console.log('Realtime subscription status:', status);
      });

    return () => {
      console.log('Cleaning up realtime subscription');
      supabase.removeChannel(channel);
    };
  }, [sessionId, conversationId, incrementMessageCount]);

  // Send message mutation - Only trigger webhook, no direct AI response
  const sendMessageMutation = useMutation({
    mutationFn: async ({ message, agentId }: { message: string; agentId?: string }) => {
      console.log('Starting message send process (webhook only):', { message, agentId, sessionId, conversationId });
      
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

      // Only trigger webhook for user message - no AI service call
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
        console.log('User message webhook triggered successfully - waiting for webhook response');
        toast.success('Message sent via webhook');
      } catch (webhookError) {
        console.error('Failed to trigger user message webhook:', webhookError);
        throw new Error('Failed to send message via webhook');
      }

      // Return without AI response - webhook should handle the response
      return { agentId };
    },
    onSuccess: async (data) => {
      console.log('Message sent via webhook successfully');
      // No AI response processing here - webhook will handle responses via realtime
    },
    onError: (error: any) => {
      console.error('Error sending message via webhook:', error);
      toast.error(error.message || 'Failed to send message via webhook');
      
      // Trigger system error webhook
      console.log('Triggering system error webhook');
      WebhookIntegration.triggerSystemError(
        'chat_error',
        error.message || 'Failed to send message via webhook',
        'chat_interface',
        undefined, // userId would come from auth context
        undefined  // agentId
      );
      
      // Remove the last user message on error
      setMessages(prev => prev.slice(0, -1));
    }
  });

  // Function to add AI response (kept for backward compatibility but now handled via realtime)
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
    addAIResponse, // Keep for backward compatibility
    isSending: sendMessageMutation.isPending,
    createConversation: createConversationMutation.mutate,
    isCreatingConversation: createConversationMutation.isPending,
    isLoadingHistory,
    completeConversation,
    sessionId
  };
};
