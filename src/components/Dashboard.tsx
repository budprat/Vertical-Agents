
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, 
  FileText, 
  MessageSquare, 
  Settings, 
  Users, 
  TrendingUp,
  Globe,
  Webhook,
  Plus,
  Play,
  Eye
} from 'lucide-react';
import { useAgents } from '@/hooks/useAgents';
import { useWebhooks } from '@/hooks/useWebhooks';
import { WebhookManager } from './WebhookManager';
import AgentList from './AgentList';
import ChatInterface from './ChatInterface';
import { Agent } from '@/services/agentService';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showChat, setShowChat] = useState(false);
  const { data: agents } = useAgents();
  const { data: webhooks } = useWebhooks();

  // Add console logging to identify the issue
  useEffect(() => {
    console.log('Dashboard rendered, activeTab:', activeTab);
    console.log('Agents data:', agents);
    console.log('Webhooks data:', webhooks);
    console.log('Selected agent:', selectedAgent);
    console.log('Show chat:', showChat);
  }, [activeTab, agents, webhooks, selectedAgent, showChat]);

  const stats = [
    {
      title: 'Active Agents',
      value: agents?.filter(agent => agent.is_active).length || 0,
      icon: Bot,
      description: 'Currently deployed'
    },
    {
      title: 'Total Conversations',
      value: '1,234', // This would come from a conversations query
      icon: MessageSquare,
      description: 'This month'
    },
    {
      title: 'Files Processed',
      value: '567', // This would come from files query
      icon: FileText,
      description: 'Knowledge base items'
    },
    {
      title: 'Active Webhooks',
      value: webhooks?.filter(webhook => webhook.is_active).length || 0,
      icon: Webhook,
      description: 'Configured integrations'
    }
  ];

  const handleViewAgent = (agent: Agent) => {
    console.log('handleViewAgent called with:', agent);
    setSelectedAgent(agent);
    setShowChat(true);
  };

  const handleStartChat = () => {
    console.log('handleStartChat called');
    setSelectedAgent(null);
    setShowChat(true);
  };

  if (activeTab === 'webhooks') {
    console.log('Rendering WebhookManager');
    return <WebhookManager />;
  }

  if (activeTab === 'agents') {
    console.log('Rendering AgentList');
    return <AgentList onViewAgent={handleViewAgent} />;
  }

  if (showChat) {
    console.log('Rendering ChatInterface with agent:', selectedAgent);
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              {selectedAgent ? `Chat with ${selectedAgent.name}` : 'AI Chat'}
            </h1>
            <p className="text-gray-600">
              {selectedAgent ? selectedAgent.description : 'Start a conversation with the AI assistant'}
            </p>
          </div>
          <Button variant="outline" onClick={() => setShowChat(false)}>
            Back to Dashboard
          </Button>
        </div>
        <ChatInterface defaultAgentId={selectedAgent?.id} />
      </div>
    );
  }

  console.log('Rendering main dashboard overview');
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">Monitor your AI agents and system performance</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleStartChat}>
            <MessageSquare className="w-4 h-4 mr-2" />
            Start Chat
          </Button>
          <Button onClick={() => setActiveTab('agents')}>
            <Plus className="w-4 h-4 mr-2" />
            Create Agent
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="agents">Agents</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.title} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => setActiveTab('agents')}
                >
                  <Bot className="w-6 h-6" />
                  Create New Agent
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={handleStartChat}
                >
                  <MessageSquare className="w-6 h-6" />
                  Start AI Chat
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => setActiveTab('webhooks')}
                >
                  <Webhook className="w-6 h-6" />
                  Configure Webhooks
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Agents</CardTitle>
                    <CardDescription>Your latest AI agents</CardDescription>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveTab('agents')}
                  >
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {agents?.slice(0, 3).map((agent) => (
                    <div key={agent.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <Bot className="h-8 w-8 p-2 bg-blue-100 rounded-lg text-blue-600" />
                        <div>
                          <p className="font-medium">{agent.name}</p>
                          <p className="text-sm text-gray-500 truncate max-w-48">
                            {agent.description || 'No description'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={agent.is_active ? 'default' : 'secondary'}>
                          {agent.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleViewAgent(agent)}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {(!agents || agents.length === 0) && (
                    <div className="text-center py-8">
                      <Bot className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-gray-500 mb-4">No agents created yet</p>
                      <Button onClick={() => setActiveTab('agents')}>
                        <Plus className="w-4 h-4 mr-2" />
                        Create Your First Agent
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Webhooks</CardTitle>
                    <CardDescription>Your configured integrations</CardDescription>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveTab('webhooks')}
                  >
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {webhooks?.filter(w => w.is_active).slice(0, 3).map((webhook) => (
                    <div key={webhook.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <Webhook className="h-8 w-8 p-2 bg-green-100 rounded-lg text-green-600" />
                        <div>
                          <p className="font-medium">{webhook.name}</p>
                          <p className="text-sm text-gray-500">{webhook.events.length} events</p>
                        </div>
                      </div>
                      <Badge variant="default">Active</Badge>
                    </div>
                  ))}
                  {(!webhooks || webhooks.filter(w => w.is_active).length === 0) && (
                    <div className="text-center py-8">
                      <Webhook className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-gray-500 mb-4">No active webhooks</p>
                      <Button 
                        onClick={() => setActiveTab('webhooks')}
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Configure Webhooks
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="text-center py-12">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">Analytics</h3>
            <p className="text-gray-600">Detailed analytics and reporting will be shown here</p>
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <div className="text-center py-12">
            <Settings className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">Settings</h3>
            <p className="text-gray-600">Application settings and configuration</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;
