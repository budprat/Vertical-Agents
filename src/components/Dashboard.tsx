
import React, { useState } from 'react';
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
  Plus
} from 'lucide-react';
import { useAgents } from '@/hooks/useAgents';
import { useWebhooks } from '@/hooks/useWebhooks';
import { WebhookManager } from './WebhookManager';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { data: agents } = useAgents();
  const { data: webhooks } = useWebhooks();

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

  if (activeTab === 'webhooks') {
    return <WebhookManager />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Monitor your AI agents and system performance</p>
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
              <Card key={stat.title}>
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

          {/* Recent Activity */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Agents</CardTitle>
                <CardDescription>
                  Your latest AI agents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {agents?.slice(0, 3).map((agent) => (
                    <div key={agent.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Bot className="h-8 w-8 p-2 bg-blue-100 rounded-lg text-blue-600" />
                        <div>
                          <p className="font-medium">{agent.name}</p>
                          <p className="text-sm text-gray-500">{agent.description}</p>
                        </div>
                      </div>
                      <Badge variant={agent.is_active ? 'default' : 'secondary'}>
                        {agent.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  ))}
                  {(!agents || agents.length === 0) && (
                    <p className="text-gray-500 text-center py-4">No agents created yet</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Webhooks</CardTitle>
                <CardDescription>
                  Your configured integrations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {webhooks?.filter(w => w.is_active).slice(0, 3).map((webhook) => (
                    <div key={webhook.id} className="flex items-center justify-between">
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
                    <div className="text-center py-4">
                      <p className="text-gray-500 mb-2">No active webhooks</p>
                      <Button 
                        variant="outline" 
                        size="sm" 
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

        <TabsContent value="agents">
          <div className="text-center py-12">
            <Bot className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">Agent Management</h3>
            <p className="text-gray-600">This section would show detailed agent management</p>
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
