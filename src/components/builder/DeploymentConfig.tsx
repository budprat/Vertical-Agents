
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  Rocket, 
  Globe, 
  Shield, 
  Users, 
  Copy, 
  Check, 
  ExternalLink,
  Settings,
  Mail,
  Download,
  AlertCircle,
  CheckCircle,
  Plus
} from 'lucide-react';

const DeploymentConfig = () => {
  const [deploymentStatus, setDeploymentStatus] = useState<'ready' | 'deploying' | 'deployed'>('ready');
  const [deploymentProgress, setDeploymentProgress] = useState(0);
  const [copied, setCopied] = useState('');
  
  const [deploymentSettings, setDeploymentSettings] = useState({
    subdomain: 'acme-onboarding',
    enableAnalytics: true,
    enableFeedback: true,
    maxUsers: 100,
    adminEmails: ['admin@acme.com'],
    customDomain: '',
    sslEnabled: true
  });

  const deploymentSteps = [
    { name: 'Validating Configuration', status: 'completed' },
    { name: 'Building Agent', status: 'completed' },
    { name: 'Setting up Infrastructure', status: 'in-progress' },
    { name: 'Configuring Domain', status: 'pending' },
    { name: 'Deploying Application', status: 'pending' },
    { name: 'Running Health Checks', status: 'pending' }
  ];

  const integrationOptions = [
    {
      name: 'Website Embed',
      description: 'Add a chat widget to your website',
      icon: Globe,
      code: `<script src="https://${deploymentSettings.subdomain}.verticalai.app/embed.js"></script>`
    },
    {
      name: 'Direct Link',
      description: 'Share a direct link to your agent',
      icon: ExternalLink,
      url: `https://${deploymentSettings.subdomain}.verticalai.app`
    },
    {
      name: 'Email Integration',
      description: 'Process emails through your agent',
      icon: Mail,
      setup: 'Configure email forwarding rules'
    }
  ];

  const handleDeploy = () => {
    setDeploymentStatus('deploying');
    setDeploymentProgress(0);
    
    // Simulate deployment progress
    const interval = setInterval(() => {
      setDeploymentProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDeploymentStatus('deployed');
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  const downloadEmbedCode = () => {
    const embedCode = `<!DOCTYPE html>
<html>
<head>
  <title>AI Agent Integration</title>
</head>
<body>
  <!-- AI Agent Integration -->
  <script>
    window.VerticalAIConfig = {
      agentId: '${deploymentSettings.subdomain}',
      theme: 'auto',
      position: 'bottom-right'
    };
  </script>
  <script src="https://${deploymentSettings.subdomain}.verticalai.app/embed.js"></script>
</body>
</html>`;
    
    const blob = new Blob([embedCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agent-integration.html';
    a.click();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Deployment Configuration</CardTitle>
          <CardDescription>
            Configure and deploy your AI agent to production
          </CardDescription>
        </CardHeader>
      </Card>

      {deploymentStatus === 'ready' && (
        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="settings">Deployment Settings</TabsTrigger>
            <TabsTrigger value="domain">Domain & SSL</TabsTrigger>
            <TabsTrigger value="access">Access Control</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Settings</CardTitle>
                <CardDescription>
                  Configure your agent's deployment parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="subdomain">Subdomain</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <Input
                        id="subdomain"
                        value={deploymentSettings.subdomain}
                        onChange={(e) => setDeploymentSettings(prev => ({ ...prev, subdomain: e.target.value }))}
                        className="flex-1"
                      />
                      <span className="text-gray-500">.verticalai.app</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Your agent will be available at: {deploymentSettings.subdomain}.verticalai.app
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="maxUsers">Max Concurrent Users</Label>
                    <select 
                      id="maxUsers"
                      className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                      value={deploymentSettings.maxUsers}
                      onChange={(e) => setDeploymentSettings(prev => ({ ...prev, maxUsers: parseInt(e.target.value) }))}
                    >
                      <option value={50}>50 users (Starter)</option>
                      <option value={100}>100 users (Professional)</option>
                      <option value={500}>500 users (Business)</option>
                      <option value={1000}>1000+ users (Enterprise)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Analytics & Usage Tracking</Label>
                      <p className="text-sm text-gray-600">Track user interactions and performance metrics</p>
                    </div>
                    <Switch 
                      checked={deploymentSettings.enableAnalytics}
                      onCheckedChange={(checked) => setDeploymentSettings(prev => ({ ...prev, enableAnalytics: checked }))}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">User Feedback Collection</Label>
                      <p className="text-sm text-gray-600">Allow users to rate responses and provide feedback</p>
                    </div>
                    <Switch 
                      checked={deploymentSettings.enableFeedback}
                      onCheckedChange={(checked) => setDeploymentSettings(prev => ({ ...prev, enableFeedback: checked }))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="domain" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Domain & SSL Configuration</CardTitle>
                <CardDescription>
                  Set up custom domains and security certificates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="customDomain">Custom Domain (Optional)</Label>
                  <Input
                    id="customDomain"
                    placeholder="chat.yourcompany.com"
                    value={deploymentSettings.customDomain}
                    onChange={(e) => setDeploymentSettings(prev => ({ ...prev, customDomain: e.target.value }))}
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Use your own domain instead of the default subdomain
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-medium">SSL Certificate</Label>
                    <p className="text-sm text-gray-600">Automatically provision and manage SSL certificates</p>
                  </div>
                  <Switch 
                    checked={deploymentSettings.sslEnabled}
                    onCheckedChange={(checked) => setDeploymentSettings(prev => ({ ...prev, sslEnabled: checked }))}
                  />
                </div>

                {deploymentSettings.customDomain && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">DNS Configuration Required</h4>
                    <p className="text-sm text-blue-700 mb-3">
                      Add these DNS records to your domain provider:
                    </p>
                    <div className="bg-white p-3 rounded border text-xs font-mono space-y-1">
                      <div>Type: CNAME</div>
                      <div>Name: {deploymentSettings.customDomain.split('.')[0]}</div>
                      <div>Value: {deploymentSettings.subdomain}.verticalai.app</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="access" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Access Control</CardTitle>
                <CardDescription>
                  Manage who can access and administer your agent
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="adminEmails">Administrator Emails</Label>
                  <div className="space-y-2 mt-1">
                    {deploymentSettings.adminEmails.map((email, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Input value={email} readOnly className="flex-1" />
                        <Button variant="outline" size="sm">Remove</Button>
                      </div>
                    ))}
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-1" />
                      Add Admin
                    </Button>
                  </div>
                </div>

                <div>
                  <Label className="font-medium mb-3 block">Access Restrictions</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <input type="radio" id="public" name="access" defaultChecked />
                      <Label htmlFor="public" className="text-sm">Public - Anyone can access</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="radio" id="domain" name="access" />
                      <Label htmlFor="domain" className="text-sm">Domain restricted - Only users from specific domains</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="radio" id="password" name="access" />
                      <Label htmlFor="password" className="text-sm">Password protected - Require password to access</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Monitoring & Alerts</CardTitle>
                <CardDescription>
                  Configure monitoring and notification settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Uptime Monitoring</Label>
                      <p className="text-sm text-gray-600">Monitor agent availability and performance</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Error Alerts</Label>
                      <p className="text-sm text-gray-600">Get notified of errors and issues</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Usage Reports</Label>
                      <p className="text-sm text-gray-600">Receive daily usage and performance reports</p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div>
                  <Label className="font-medium mb-2 block">Alert Thresholds</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="errorRate" className="text-sm">Error Rate (%)</Label>
                      <Input id="errorRate" type="number" defaultValue="5" min="1" max="100" />
                    </div>
                    <div>
                      <Label htmlFor="responseTime" className="text-sm">Response Time (seconds)</Label>
                      <Input id="responseTime" type="number" defaultValue="5" min="1" max="30" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {deploymentStatus === 'deploying' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Rocket className="w-5 h-5 text-blue-600" />
              <span>Deploying Your Agent</span>
            </CardTitle>
            <CardDescription>
              Setting up your AI agent for production use
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Deployment Progress</span>
                <span className="text-sm text-gray-600">{deploymentProgress}%</span>
              </div>
              <Progress value={deploymentProgress} className="h-3" />
            </div>

            <div className="space-y-3">
              {deploymentSteps.map((step, index) => (
                <div key={index} className="flex items-center space-x-3">
                  {step.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-600" />}
                  {step.status === 'in-progress' && <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />}
                  {step.status === 'pending' && <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />}
                  <span className={`text-sm ${step.status === 'completed' ? 'text-green-600' : step.status === 'in-progress' ? 'text-blue-600' : 'text-gray-500'}`}>
                    {step.name}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {deploymentStatus === 'deployed' && (
        <div className="space-y-6">
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-green-800">
                <CheckCircle className="w-5 h-5" />
                <span>Successfully Deployed!</span>
              </CardTitle>
              <CardDescription className="text-green-700">
                Your AI agent is now live and ready to help your users
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Integration Options</CardTitle>
              <CardDescription>
                Choose how you want to integrate your agent with your systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {integrationOptions.map((option, index) => (
                  <Card key={index} className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <option.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="font-medium mb-2">{option.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{option.description}</p>
                      
                      {option.code && (
                        <div className="text-left">
                          <div className="bg-gray-50 p-3 rounded text-xs font-mono mb-2 overflow-x-auto">
                            {option.code}
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => copyToClipboard(option.code, `code-${index}`)}
                          >
                            {copied === `code-${index}` ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                            {copied === `code-${index}` ? 'Copied!' : 'Copy Code'}
                          </Button>
                        </div>
                      )}
                      
                      {option.url && (
                        <div className="text-left">
                          <div className="bg-gray-50 p-3 rounded text-xs font-mono mb-2 break-all">
                            {option.url}
                          </div>
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => copyToClipboard(option.url, `url-${index}`)}
                            >
                              {copied === `url-${index}` ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                              {copied === `url-${index}` ? 'Copied!' : 'Copy'}
                            </Button>
                            <Button size="sm" asChild>
                              <a href={option.url} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 mr-1" />
                                Visit
                              </a>
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      {option.setup && (
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-2">{option.setup}</p>
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4 mr-1" />
                            Configure
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <Button onClick={downloadEmbedCode}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Integration Files
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
              <CardDescription>
                Recommended actions to get the most out of your AI agent
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-sm">Invite your team</h4>
                    <p className="text-xs text-gray-600">Add team members to manage and monitor your agent</p>
                  </div>
                  <Button variant="outline" size="sm">Invite</Button>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Shield className="w-5 h-5 text-green-600" />
                  <div>
                    <h4 className="font-medium text-sm">Test with real users</h4>
                    <p className="text-xs text-gray-600">Start with a small group to validate performance</p>
                  </div>
                  <Button variant="outline" size="sm">Guide</Button>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Settings className="w-5 h-5 text-purple-600" />
                  <div>
                    <h4 className="font-medium text-sm">Monitor performance</h4>
                    <p className="text-xs text-gray-600">Check analytics and user feedback regularly</p>
                  </div>
                  <Button variant="outline" size="sm">Dashboard</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {deploymentStatus === 'ready' && (
        <div className="flex justify-end">
          <Button size="lg" onClick={handleDeploy}>
            <Rocket className="w-5 h-5 mr-2" />
            Deploy Agent
          </Button>
        </div>
      )}
    </div>
  );
};

export default DeploymentConfig;
