
import { useState, useEffect, useRef } from 'react';
import { WebhookIntegration } from '@/services/webhookIntegration';

interface ConversationSession {
  conversationId: string;
  agentId?: string;
  startTime: number;
  messageCount: number;
}

export const useConversationTracking = (conversationId?: string, agentId?: string) => {
  const [session, setSession] = useState<ConversationSession | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

  useEffect(() => {
    if (conversationId && !session) {
      // Start new session
      const newSession: ConversationSession = {
        conversationId,
        agentId,
        startTime: Date.now(),
        messageCount: 0
      };
      setSession(newSession);
    }
  }, [conversationId, agentId, session]);

  const incrementMessageCount = () => {
    if (session) {
      setSession(prev => prev ? { ...prev, messageCount: prev.messageCount + 1 } : null);
    }
    
    // Reset inactivity timer
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      completeConversation('timeout');
    }, INACTIVITY_TIMEOUT);
  };

  const completeConversation = async (reason: 'timeout' | 'user_ended' | 'agent_ended') => {
    if (session) {
      const duration = Math.floor((Date.now() - session.startTime) / 1000);
      
      await WebhookIntegration.triggerChatCompleted(
        session.conversationId,
        session.agentId || '',
        duration,
        session.messageCount,
        reason
      );
      
      setSession(null);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    incrementMessageCount,
    completeConversation,
    session
  };
};
