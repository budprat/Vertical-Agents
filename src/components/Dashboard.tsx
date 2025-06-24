
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  MoreVertical, 
  Play, 
  Pause, 
  Settings, 
  Users, 
  MessageSquare, 
  TrendingUp,
  Calendar,
  ArrowLeft,
  Sparkles,
  Eye,
  Copy,
  Trash2,
  BarChart3,
  Globe,
  Shield
} from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'draft';
  vertical: string;
  users: number;
  conversations: number;
  satisfaction: number;
  lastUpdated: string;
  url: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const agents: Agent[] = [
    {
      id: '1',
      name: 'Employee Onboarding Assistant',
      description: 'Help new employees navigate company policies and procedures',
      status: 'active',
      vertical: 'HR & People',
      users: 1240,
      conversations: 3480,
      satisfaction: 4.8,
      lastUpdated: '2024-01-15',
      url: 'acme-onboarding.verticalai.app'
    },
    {
      id: '2',
      name: 'Benefits Explainer',
      description: 'Answer questions about health insurance, 401k, and other benefits',
      status: 'active',
      vertical: 'HR & People',
      users: 856,
      conversations: 2120,
      satisfaction: 4.6,
      lastUpdated: '2024-01-10',
      url: 'acme-benefits.verticalai.app'
    },
    {
      id: '3',
      name: 'Legal Document Helper',
      description: 'Assist with understanding contract terms and legal processes',
      status: 'draft',
      vertical: 'Legal Services',
      users: 0,
      conversations: 0,
      satisfaction: 0,
      lastUpdated: '2024-01-16',
      url: 'acme-legal.verticalai.app'
    }
  ];

  const recentActivity = [
    { type: 'user_joined', agent: 'Employee Onboarding Assistant', detail: '12 new users today', time: '2 hours ago' },
    { type: 'high_rating', agent: 'Benefits Explainer', detail: 'Received 5-star rating', time: '4 hours ago' },
    { type: 'milestone', agent: 'Employee Onboarding Assistant', detail: 'Reached 1000 conversations', time: '1 day ago' },
    { type: 'agent_updated', agent: 'Benefits Explainer', detail: 'Knowledge base updated', time: '2 days ago' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_joined': return <Users className="w-4 h-4 text-blue-600" />;
      case 'high_rating': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'milestone': return <Sparkles className="w-4 h-4 text-purple-600" />;
      case 'agent_updated': return <Settings className="w-4 h-4 text-orange-600" />;
      default: return <MessageSquare className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Home</span>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              </div>
            </div>
            <Button onClick={() => navigate('/templates')}>
              <Plus className="w-4 h-4 mr-2" />
              Create Agent
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Agents</p>
                  <p className="text-2xl font-bold text-gray-900">{agents.length}</p>
                </div>
                <Sparkles className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {agents.reduce((sum, agent) => sum + agent.users, 0).toLocaleString()}
                  </p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Conversations</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {agents.reduce((sum, agent) => sum + agent.conversations, 0).toLocaleString()}
                  </p>
                </div>
                <MessageSquare className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Satisfaction</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {(agents.reduce((sum, agent) => sum + agent.satisfaction, 0) / agents.filter(a => a.satisfaction > 0).length).toFixed(1)}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="agents" className="space-y-6">
          <TabsList>
            <TabsTrigger value="agents">My Agents</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="activity">Recent Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="agents" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Your AI Agents</h2>
              <Button onClick={() => navigate('/templates')}>
                <Plus className="w-4 h-4 mr-2" />
                Create New Agent
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {agents.map((agent) => (
                <Card key={agent.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{agent.name}</CardTitle>
                        <Badge className={getStatusColor(agent.status)}>
                          {agent.status}
                        </Badge>
                      </div>
                      <div className="relative">
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <CardDescription className="text-sm">
                      {agent.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Users</p>
                        <p className="font-medium">{agent.users.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Conversations</p>
                        <p className="font-medium">{agent.conversations.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    {agent.satisfaction > 0 && (
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Satisfaction</span>
                          <span className="font-medium">{agent.satisfaction}/5</span>
                        </div>
                        <Progress value={agent.satisfaction * 20} className="h-2" />
                      </div>
                    )}
                    
                    <div className="text-xs text-gray-500">
                      Last updated: {agent.lastUpdated}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {agent.status === 'active' ? (
                        <>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Pause className="w-4 h-4 mr-1" />
                            Pause
                          </Button>
                          <Button size="sm" className="flex-1" asChild>
                            <a href={`https://${agent.url}`} target="_blank" rel="noopener noreferrer">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </a>
                          </Button>
                        </>
                      ) : agent.status === 'draft' ? (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={() => navigate(`/builder/${agent.id}`)}
                          >
                            <Settings className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button size="sm" className="flex-1">
                            <Play className="w-4 h-4 mr-1" />
                            Deploy
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button size="sm" className="flex-1">
                            <Play className="w-4 h-4 mr-1" />
                            Resume
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Settings className="w-4 h-4 mr-1" />
                            Settings
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Create New Agent Card */}
              <Card 
                className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => navigate('/templates')}
              >
                <CardContent className="flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Plus className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Create New Agent</h3>
                  <p className="text-gray-600 mb-4">
                    Build a new AI agent with our guided template system
                  </p>
                  <Button>
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Usage Trends</CardTitle>
                  <CardDescription>
                    Daily conversations over the last 30 days
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart visualization would go here</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>User Satisfaction</CardTitle>
                  <CardDescription>
                    Average ratings by agent
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {agents.filter(a => a.satisfaction > 0).map((agent) => (
                      <div key={agent.id}>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>{agent.name}</span>
                          <span className="font-medium">{agent.satisfaction}/5</span>
                        </div>
                        <Progress value={agent.satisfaction * 20} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest updates and events from your agents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                      <div className="flex-shrink-0 mt-0.5">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.agent}</p>
                        <p className="text-sm text-gray-600">{activity.detail}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>
                    Manage your account and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Organization Name</label>
                    <input 
                      type="text" 
                      defaultValue="Acme Corporation" 
                      className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Notification Email</label>
                    <input 
                      type="email" 
                      defaultValue="admin@acme.com" 
                      className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <Button>Save Changes</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Usage & Billing</CardTitle>
                  <CardDescription>
                    Current plan and usage information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Badge className="mb-2">Professional Plan</Badge>
                    <p className="text-2xl font-bold">$49/month</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Agents Created</span>
                      <span>3 / 10</span>
                    </div>
                    <Progress value={30} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Monthly Conversations</span>
                      <span>5,600 / 25,000</span>
                    </div>
                    <Progress value={22} className="h-2" />
                  </div>
                  <Button variant="outline">Upgrade Plan</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
