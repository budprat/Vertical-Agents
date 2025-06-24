import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  Plus, 
  ArrowLeft,
  Calendar,
  Clock
} from 'lucide-react';
import { useConversations } from '@/hooks/useConversations';
import ChatInterface from './ChatInterface';
import ConversationHistory from './ConversationHistory';
import { formatDistanceToNow } from 'date-fns';

interface ChatHistoryProps {
  onBack?: () => void;
}

const ChatHistory = ({ onBack }: ChatHistoryProps) => {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [showNewChat, setShowNewChat] = useState(false);
  const { conversations, isLoading } = useConversations();

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    setShowNewChat(false);
  };

  const handleNewChat = () => {
    setSelectedConversationId(null);
    setShowNewChat(true);
  };

  const handleBackToHistory = () => {
    setSelectedConversationId(null);
    setShowNewChat(false);
  };

  // If viewing a specific conversation or starting new chat
  if (selectedConversationId || showNewChat) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={handleBackToHistory}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Conversations
            </Button>
            <div>
              <h1 className="text-2xl font-bold">
                {selectedConversationId ? 'Continue Conversation' : 'New Chat'}
              </h1>
              <p className="text-gray-600">
                {selectedConversationId 
                  ? 'Continue your previous conversation'
                  : 'Start a new conversation with the AI assistant'
                }
              </p>
            </div>
          </div>
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              Back to Dashboard
            </Button>
          )}
        </div>
        <ChatInterface conversationId={selectedConversationId || undefined} />
      </div>
    );
  }

  // Main conversation history view
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Chat History</h1>
          <p className="text-gray-600">View and manage your conversation history</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleNewChat}>
            <Plus className="w-4 h-4 mr-2" />
            New Chat
          </Button>
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              Back to Dashboard
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {/* Conversation List */}
        <ConversationHistory 
          onSelectConversation={handleSelectConversation}
          selectedConversationId={selectedConversationId || undefined}
        />

        {/* Recent Activity Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse bg-gray-100 rounded-lg h-12"></div>
                ))}
              </div>
            ) : conversations.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 mb-4">No recent activity</p>
                <Button onClick={handleNewChat}>
                  <Plus className="w-4 h-4 mr-2" />
                  Start Your First Chat
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{conversations.length}</div>
                    <div className="text-sm text-blue-600">Total Conversations</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {conversations.filter(c => 
                        new Date(c.updated_at) > new Date(Date.now() - 24 * 60 * 60 * 1000)
                      ).length}
                    </div>
                    <div className="text-sm text-green-600">Today</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Recent Conversations</h4>
                  <div className="space-y-2">
                    {conversations.slice(0, 3).map((conversation) => (
                      <div 
                        key={conversation.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleSelectConversation(conversation.id)}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{conversation.title}</p>
                          <p className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(conversation.updated_at), { addSuffix: true })}
                          </p>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          <MessageSquare className="w-3 h-3 mr-1" />
                          Chat
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ChatHistory;
