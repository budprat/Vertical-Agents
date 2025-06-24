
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

  // Listen for N8N AI responses via Supabase realtime
  useEffect(() => {
    console.log('Setting up realtime subscription for N8N AI responses');
    const channel = supabase.channel('webhook-responses');
    
    channel
      .on('broadcast', { event: 'ai_response' }, (payload) => {
        console.log('Received N8N AI response via realtime:', payload);
        console.log('Current sessionId:', sessionId, 'Payload sessionId:', payload.payload?.sessionId);
        console.log('Current conversationId:', conversationId, 'Payload conversationId:', payload.payload?.conversation_id);
        
        // Check if this response is for our session or conversation
        const isForThisSession = sessionId && payload.payload?.sessionId === sessionId;
        const isForThisConversation = conversationId && payload.payload?.conversation_id === conversationId;
        const isFromN8N = payload.payload?.source === 'n8n_ai_agent';
        
        console.log('Session match:', isForThisSession, 'Conversation match:', isForThisConversation, 'From N8N:', isFromN8N);
        
        if ((isForThisSession || isForThisConversation) && payload.payload?.content) {
          const aiMessage: ChatMessage = {
            id: Date.now().toString() + '_ai',
            content: payload.payload.content,
            is_user: false,
            created_at: payload.payload.created_at || new Date().toISOString()
          };
          
          console.log('Adding N8N AI message to chat:', aiMessage);
          setMessages(prev => {
            console.log('Previous messages count:', prev.length);
            const newMessages = [...prev, aiMessage];
            console.log('New messages count:', newMessages.length);
            return newMessages;
          });
          
          incrementMessageCount();
          console.log('N8N AI response added to chat:', payload.payload.content);
          toast.success('AI response received from N8N');
        } else {
          console.log('N8N response not for this session/conversation, ignoring');
        }
      })
      .subscribe((status) => {
        console.log('N8N realtime subscription status:', status);
      });

    return () => {
      console.log('Cleaning up N8N realtime subscription');
      supabase.removeChannel(channel);
    };
  }, [sessionId, conversationId, incrementMessageCount]);

  // Send message to N8N via webhook
  const sendMessageMutation = useMutation({
    mutationFn: async ({ message, agentId }: { message: string; agentId?: string }) => {
      console.log('Sending message to N8N:', { message, agentId, sessionId, conversationId });
      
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

      // Send message to N8N webhook
      console.log('Triggering N8N webhook with user message:', {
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
        console.log('Message sent to N8N webhook successfully - waiting for AI response');
        toast.success('Message sent to N8N AI agent');
      } catch (webhookError) {
        console.error('Failed to send message to N8N webhook:', webhookError);
        throw new Error('Failed to send message to N8N AI agent');
      }

      return { agentId };
    },
    onSuccess: async (data) => {
      console.log('Message sent to N8N successfully, waiting for AI response...');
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

  // Create conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: (title?: string) => aiService.createConversation(title),
    onSuccess: async (conversationId: string) => {
      console.log('Conversation created, triggering N8N chat started webhook:', conversationId);
      try {
        await WebhookIntegration.triggerChatStarted(conversationId, undefined, sessionId);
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

  return {
    messages,
    setMessages,
    sendMessage: sendMessageMutation.mutate,
    addAIResponse,
    isSending: sendMessageMutation.isPending,
    createConversation: createConversationMutation.mutate,
    isCreatingConversation: createConversationMutation.isPending,
    isLoadingHistory,
    completeConversation,
    sessionId
  };
};
