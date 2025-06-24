
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Send, 
  ThumbsUp, 
  ThumbsDown, 
  User, 
  Bot,
  Minimize2,
  Maximize2,
  Star
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  rating?: number;
}

const ClientPortal = () => {
  const { agentId } = useParams();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your Employee Onboarding Assistant. I\'m here to help you get familiar with our company policies and procedures. What would you like to know about first?',
      sender: 'agent',
      timestamp: new Date()
    }
  ]);
  
  const [currentMessage, setCurrentMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // Agent configuration (would be fetched based on agentId)
  const agentConfig = {
    name: 'Employee Onboarding Assistant',
    subtitle: 'I\'m here to help with your questions',
    company: 'Acme Corporation',
    primaryColor: '#1e3a8a',
    logo: null,
    welcomeMessage: 'Hello! How can I assist you with your onboarding today?'
  };

  const sendMessage = () => {
    if (!currentMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: currentMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    // Simulate agent response
    setTimeout(() => {
      const agentResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateAgentResponse(currentMessage),
        sender: 'agent',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, agentResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAgentResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('benefit')) {
      return 'Great question about benefits! Our comprehensive package includes health insurance (medical, dental, vision), 401(k) with 4% company match, 15 days PTO to start (increasing to 20 after 3 years), flexible work arrangements, and professional development opportunities. Is there a specific benefit you\'d like to learn more about?';
    } else if (lowerMessage.includes('dress code')) {
      return 'Our dress code is business casual Monday through Thursday, and casual Fridays. This means collared shirts, slacks or khakis, and closed-toe shoes during the week. On Fridays, jeans and polo shirts are perfectly fine. You can find the complete dress code policy in section 3.2 of your employee handbook.';
    } else if (lowerMessage.includes('time off') || lowerMessage.includes('vacation') || lowerMessage.includes('pto')) {
      return 'To request time off, log into the HR portal at hr.acme.com and submit a PTO request. For planned vacations, please give at least 2 weeks notice. For sick leave, notify your manager as soon as possible. You start with 15 days of PTO annually. Would you like me to walk you through the request process?';
    } else if (lowerMessage.includes('handbook') || lowerMessage.includes('policy')) {
      return 'You can access the complete employee handbook through the HR portal or the company intranet. It covers everything from our code of conduct to detailed benefit information. Is there a specific policy or section you\'re looking for? I can help you find it quickly.';
    } else if (lowerMessage.includes('manager') || lowerMessage.includes('supervisor')) {
      return 'Your direct manager\'s contact information should be in your welcome packet. If you need help connecting with them or have questions about the reporting structure, I recommend reaching out to HR at hr@acme.com or calling the main office. They can also help schedule an introductory meeting if needed.';
    } else if (lowerMessage.includes('it') || lowerMessage.includes('computer') || lowerMessage.includes('equipment')) {
      return 'For IT support and equipment setup, contact our IT helpdesk at ithelp@acme.com or call extension 4357. They can help with computer setup, software installation, email configuration, and any other technical needs. They typically respond within 2 hours during business hours.';
    } else {
      return 'That\'s a great question! I\'m here to help you with any aspect of your onboarding experience. Could you tell me a bit more about what you\'re looking for? I can assist with benefits information, company policies, HR procedures, or direct you to the right person for more specific questions.';
    }
  };

  const rateMessage = (messageId: string, rating: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, rating } : msg
    ));
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsMinimized(false)}
          className="w-16 h-16 rounded-full shadow-lg"
          style={{ backgroundColor: agentConfig.primaryColor }}
        >
          <Bot className="w-6 h-6 text-white" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[600px] bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div 
        className="p-4 text-white rounded-t-lg flex items-center justify-between"
        style={{ backgroundColor: agentConfig.primaryColor }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <Bot className="w-6 h-6" style={{ color: agentConfig.primaryColor }} />
          </div>
          <div>
            <h3 className="font-medium text-sm">{agentConfig.name}</h3>
            <p className="text-xs opacity-90">{agentConfig.subtitle}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMinimized(true)}
          className="text-white hover:bg-white/20"
        >
          <Minimize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs space-y-2`}>
              <div className={`p-3 rounded-lg ${
                message.sender === 'user' 
                  ? 'text-white' 
                  : 'bg-white border shadow-sm'
              }`} style={message.sender === 'user' ? { backgroundColor: agentConfig.primaryColor } : {}}>
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'opacity-75' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              
              {/* Rating buttons for agent messages */}
              {message.sender === 'agent' && (
                <div className="flex items-center space-x-1">
                  <span className="text-xs text-gray-500">Helpful?</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => rateMessage(message.id, 5)}
                    className={`p-1 h-auto ${message.rating === 5 ? 'text-green-600' : 'text-gray-400 hover:text-green-600'}`}
                  >
                    <ThumbsUp className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => rateMessage(message.id, 1)}
                    className={`p-1 h-auto ${message.rating === 1 ? 'text-red-600' : 'text-gray-400 hover:text-red-600'}`}
                  >
                    <ThumbsDown className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border shadow-sm p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white rounded-b-lg">
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Type your message..."
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 text-sm"
          />
          <Button 
            onClick={sendMessage} 
            disabled={!currentMessage.trim() || isTyping}
            size="sm"
            style={{ backgroundColor: agentConfig.primaryColor }}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 text-center text-xs text-gray-500 bg-gray-50 rounded-b-lg">
        Powered by {agentConfig.company}
      </div>
    </div>
  );
};

export default ClientPortal;
