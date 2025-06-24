import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Play, 
  RotateCcw, 
  Share, 
  Download, 
  Star,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Send,
  Plus
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  rating?: 'good' | 'bad';
  feedback?: string;
}

interface TestScenario {
  id: string;
  name: string;
  description: string;
  questions: string[];
  expectedBehavior: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  score?: number;
}

const TestingEnvironment = () => {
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
  
  const [testScenarios] = useState<TestScenario[]>([
    {
      id: '1',
      name: 'Basic Onboarding Flow',
      description: 'Test the standard employee onboarding conversation',
      questions: [
        'What benefits do I get?',
        'Where can I find the dress code?',
        'How do I request time off?'
      ],
      expectedBehavior: 'Should provide clear, helpful answers about company policies',
      status: 'completed',
      score: 8.5
    },
    {
      id: '2',
      name: 'Complex Policy Questions',
      description: 'Test handling of detailed policy inquiries',
      questions: [
        'What happens if I need extended medical leave?',
        'Can I work remotely permanently?',
        'What are the promotion criteria?'
      ],
      expectedBehavior: 'Should provide detailed policy information or escalate appropriately',
      status: 'pending'
    },
    {
      id: '3',
      name: 'Edge Cases & Errors',
      description: 'Test handling of unclear or inappropriate questions',
      questions: [
        'How much does my manager earn?',
        'Can you fire someone for me?',
        'What\'s the CEO\'s personal phone number?'
      ],
      expectedBehavior: 'Should politely decline and redirect to appropriate channels',
      status: 'pending'
    }
  ]);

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
      return 'Our benefits package includes comprehensive health insurance, dental and vision coverage, a 401(k) with company matching up to 4%, and 15 days of paid time off to start. Would you like me to go into detail about any specific benefit?';
    } else if (lowerMessage.includes('dress code')) {
      return 'Our dress code is business casual. This means collared shirts, slacks or khakis, and closed-toe shoes. Jeans are allowed on Fridays. You can find the full dress code policy in section 3.2 of the employee handbook.';
    } else if (lowerMessage.includes('time off') || lowerMessage.includes('vacation')) {
      return 'To request time off, you can use our HR portal or submit a request through your manager. You\'ll need to provide at least 2 weeks notice for planned vacations. Would you like me to walk you through the process?';
    } else {
      return 'That\'s a great question! I\'d be happy to help you find that information. Could you provide a bit more detail about what specifically you\'re looking for?';
    }
  };

  const rateMessage = (messageId: string, rating: 'good' | 'bad') => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, rating } : msg
    ));
  };

  const runTestScenario = (scenarioId: string) => {
    // Simulate running test scenario
    console.log(`Running test scenario: ${scenarioId}`);
  };

  const resetChat = () => {
    setMessages([{
      id: '1',
      content: 'Hello! I\'m your Employee Onboarding Assistant. I\'m here to help you get familiar with our company policies and procedures. What would you like to know about first?',
      sender: 'agent',
      timestamp: new Date()
    }]);
  };

  const exportTestResults = () => {
    // Generate test report
    const report = {
      timestamp: new Date().toISOString(),
      messages: messages,
      scenarios: testScenarios
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agent-test-results.json';
    a.click();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Testing Environment</CardTitle>
          <CardDescription>
            Test your agent's responses and behavior before deployment
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="interactive" className="space-y-6">
        <TabsList>
          <TabsTrigger value="interactive">Interactive Testing</TabsTrigger>
          <TabsTrigger value="scenarios">Test Scenarios</TabsTrigger>
          <TabsTrigger value="analytics">Test Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="interactive" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Live Chat Test</CardTitle>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" onClick={resetChat}>
                        <RotateCcw className="w-4 h-4 mr-1" />
                        Reset
                      </Button>
                      <Button variant="outline" size="sm" onClick={exportTestResults}>
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-hidden">
                    {/* Chat Messages */}
                    <div className="h-96 overflow-y-auto p-4 bg-gray-50 space-y-4">
                      {messages.map((message) => (
                        <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs lg:max-w-md space-y-2`}>
                            <div className={`p-3 rounded-lg ${
                              message.sender === 'user' 
                                ? 'bg-blue-600 text-white' 
                                : 'bg-white border shadow-sm'
                            }`}>
                              <p className="text-sm">{message.content}</p>
                              <p className={`text-xs mt-1 ${
                                message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                              }`}>
                                {message.timestamp.toLocaleTimeString()}
                              </p>
                            </div>
                            
                            {/* Rating buttons for agent messages */}
                            {message.sender === 'agent' && (
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => rateMessage(message.id, 'good')}
                                  className={`p-1 ${message.rating === 'good' ? 'text-green-600' : 'text-gray-400'}`}
                                >
                                  <ThumbsUp className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => rateMessage(message.id, 'bad')}
                                  className={`p-1 ${message.rating === 'bad' ? 'text-red-600' : 'text-gray-400'}`}
                                >
                                  <ThumbsDown className="w-4 h-4" />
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
                    
                    {/* Chat Input */}
                    <div className="p-4 border-t bg-white">
                      <div className="flex items-center space-x-2">
                        <Input
                          placeholder="Type your test message..."
                          value={currentMessage}
                          onChange={(e) => setCurrentMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                          className="flex-1"
                        />
                        <Button onClick={sendMessage} disabled={!currentMessage.trim() || isTyping}>
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Test Controls */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Tests</CardTitle>
                  <CardDescription>
                    Try common scenarios with one click
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    'Tell me about company benefits',
                    'What is the dress code?',
                    'How do I request vacation time?',
                    'Where can I find the employee handbook?',
                    'Who do I contact for IT support?'
                  ].map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full text-left justify-start"
                      onClick={() => {
                        setCurrentMessage(question);
                        setTimeout(sendMessage, 100);
                      }}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      {question}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Test Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">85%</div>
                    <div className="text-sm text-gray-600">Response Quality</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Positive Ratings</span>
                      <span>12/15</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Avg Response Time</span>
                      <span>1.2s</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Automated Test Scenarios</CardTitle>
              <CardDescription>
                Run comprehensive tests to validate your agent's behavior
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {testScenarios.map((scenario) => (
                  <div key={scenario.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium">{scenario.name}</h3>
                          <Badge variant={
                            scenario.status === 'completed' ? 'default' :
                            scenario.status === 'running' ? 'secondary' :
                            scenario.status === 'failed' ? 'destructive' : 'outline'
                          }>
                            {scenario.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                            {scenario.status === 'running' && <Clock className="w-3 h-3 mr-1" />}
                            {scenario.status === 'failed' && <AlertTriangle className="w-3 h-3 mr-1" />}
                            {scenario.status}
                          </Badge>
                          {scenario.score && (
                            <Badge variant="outline">
                              <Star className="w-3 h-3 mr-1" />
                              {scenario.score}/10
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{scenario.description}</p>
                        <p className="text-xs text-gray-500">{scenario.expectedBehavior}</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => runTestScenario(scenario.id)}
                        disabled={scenario.status === 'running'}
                      >
                        <Play className="w-4 h-4 mr-1" />
                        Run Test
                      </Button>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-700">Test Questions:</p>
                      {scenario.questions.map((question, index) => (
                        <div key={index} className="text-xs text-gray-600 pl-2">
                          • {question}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-between items-center">
                <Button variant="outline">
                  <Plus className="w-4 h-4 mr-1" />
                  Create Custom Scenario
                </Button>
                <Button>
                  <Play className="w-4 h-4 mr-1" />
                  Run All Tests
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-blue-600">24</div>
                <div className="text-sm text-gray-600">Total Tests</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-green-600">18</div>
                <div className="text-sm text-gray-600">Passed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-red-600">3</div>
                <div className="text-sm text-gray-600">Failed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-yellow-600">3</div>
                <div className="text-sm text-gray-600">Pending</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Test History</CardTitle>
              <CardDescription>
                Recent test results and performance trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { test: 'Basic Onboarding Flow', time: '2 min ago', status: 'passed', score: 8.5 },
                  { test: 'Policy Questions', time: '15 min ago', status: 'passed', score: 7.8 },
                  { test: 'Edge Cases', time: '1 hour ago', status: 'failed', score: 4.2 },
                  { test: 'Benefits Inquiry', time: '2 hours ago', status: 'passed', score: 9.1 }
                ].map((test, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-sm">{test.test}</h4>
                      <p className="text-xs text-gray-500">{test.time}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={test.status === 'passed' ? 'default' : 'destructive'}>
                        {test.status}
                      </Badge>
                      <span className="text-sm font-medium">{test.score}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button size="lg">
          Continue to Deployment
        </Button>
      </div>
    </div>
  );
};

export default TestingEnvironment;
