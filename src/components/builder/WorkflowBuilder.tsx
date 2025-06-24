import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  MessageCircle, 
  FileText, 
  Mail, 
  Database, 
  Search,
  ArrowRight,
  Settings,
  Trash2,
  Copy,
  Move
} from 'lucide-react';

interface WorkflowNode {
  id: string;
  type: 'greeting' | 'question' | 'response' | 'action' | 'condition';
  title: string;
  description: string;
  config: any;
  connections: string[];
}

const WorkflowBuilder = () => {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    {
      id: 'start',
      type: 'greeting',
      title: 'Welcome Message',
      description: 'Greet the user and explain the agent\'s purpose',
      config: { message: 'Hello! I\'m here to help with your onboarding process.' },
      connections: ['info-gathering']
    },
    {
      id: 'info-gathering',
      type: 'question',
      title: 'Gather Information',
      description: 'Ask for basic employee information',
      config: { questions: ['name', 'department', 'start_date'] },
      connections: ['handbook-guide']
    },
    {
      id: 'handbook-guide',
      type: 'response',
      title: 'Handbook Guide',
      description: 'Provide relevant handbook information',
      config: { template: 'handbook_sections' },
      connections: ['benefits-info']
    }
  ]);

  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const nodeTypes = [
    {
      type: 'greeting',
      title: 'Welcome Message',
      description: 'Greet users and set expectations',
      icon: MessageCircle,
      color: 'bg-blue-500'
    },
    {
      type: 'question',
      title: 'Information Collection',
      description: 'Ask questions and gather user input',
      icon: Search,
      color: 'bg-green-500'
    },
    {
      type: 'response',
      title: 'Information Response',
      description: 'Provide answers and guidance',
      icon: FileText,
      color: 'bg-purple-500'
    },
    {
      type: 'action',
      title: 'Action Step',
      description: 'Perform tasks like sending emails or generating documents',
      icon: Mail,
      color: 'bg-orange-500'
    },
    {
      type: 'condition',
      title: 'Conditional Logic',
      description: 'Branch conversation based on conditions',
      icon: Database,
      color: 'bg-red-500'
    }
  ];

  const addNode = (type: string) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type: type as any,
      title: `New ${nodeTypes.find(nt => nt.type === type)?.title}`,
      description: 'Configure this node',
      config: {},
      connections: []
    };
    setNodes([...nodes, newNode]);
  };

  const deleteNode = (nodeId: string) => {
    setNodes(nodes.filter(node => node.id !== nodeId));
  };

  const duplicateNode = (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node) {
      const newNode = {
        ...node,
        id: `${node.id}-copy-${Date.now()}`,
        title: `${node.title} (Copy)`
      };
      setNodes([...nodes, newNode]);
    }
  };

  const getNodeTypeInfo = (type: string) => {
    return nodeTypes.find(nt => nt.type === type) || nodeTypes[0];
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Workflow Designer</CardTitle>
          <CardDescription>
            Design your agent's conversation flow using drag-and-drop building blocks
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="visual" className="space-y-6">
        <TabsList>
          <TabsTrigger value="visual">Visual Builder</TabsTrigger>
          <TabsTrigger value="components">Component Library</TabsTrigger>
          <TabsTrigger value="settings">Advanced Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="visual" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Node Library */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Building Blocks</CardTitle>
                  <CardDescription>Drag these into your workflow</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {nodeTypes.map((nodeType) => (
                    <div
                      key={nodeType.type}
                      className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:shadow-md transition-shadow bg-white"
                      onClick={() => addNode(nodeType.type)}
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <div className={`w-6 h-6 ${nodeType.color} rounded flex items-center justify-center`}>
                          <nodeType.icon className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-medium text-sm">{nodeType.title}</h4>
                      </div>
                      <p className="text-xs text-gray-600">{nodeType.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Workflow Canvas */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Conversation Flow</CardTitle>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {nodes.length} steps
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-1" />
                        Settings
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {nodes.map((node, index) => {
                      const nodeTypeInfo = getNodeTypeInfo(node.type);
                      return (
                        <div key={node.id} className="relative">
                          <Card 
                            className={`cursor-pointer transition-all duration-200 ${
                              selectedNode === node.id 
                                ? 'ring-2 ring-blue-500 shadow-lg' 
                                : 'hover:shadow-md'
                            }`}
                            onClick={() => setSelectedNode(node.id)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-10 h-10 ${nodeTypeInfo.color} rounded-lg flex items-center justify-center`}>
                                    <nodeTypeInfo.icon className="w-5 h-5 text-white" />
                                  </div>
                                  <div>
                                    <h4 className="font-medium">{node.title}</h4>
                                    <p className="text-sm text-gray-600">{node.description}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Button variant="ghost" size="sm" onClick={() => duplicateNode(node.id)}>
                                    <Copy className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Settings className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={() => deleteNode(node.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                              
                              {/* Node Configuration Preview */}
                              <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                                <div className="text-xs text-gray-600 mb-1">Configuration:</div>
                                {node.type === 'greeting' && (
                                  <div className="text-sm">{node.config.message || 'No message configured'}</div>
                                )}
                                {node.type === 'question' && (
                                  <div className="text-sm">
                                    Questions: {node.config.questions?.join(', ') || 'None configured'}
                                  </div>
                                )}
                                {node.type === 'response' && (
                                  <div className="text-sm">
                                    Template: {node.config.template || 'None selected'}
                                  </div>
                                )}
                                {node.type === 'action' && (
                                  <div className="text-sm">
                                    Action: {node.config.action || 'None configured'}
                                  </div>
                                )}
                                {node.type === 'condition' && (
                                  <div className="text-sm">
                                    Condition: {node.config.condition || 'None set'}
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                          
                          {/* Connection Arrow */}
                          {index < nodes.length - 1 && (
                            <div className="flex justify-center py-2">
                              <ArrowRight className="w-5 h-5 text-gray-400" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                    
                    {/* Add Node Button */}
                    <div className="text-center py-4">
                      <Button variant="outline" className="border-dashed border-2 border-gray-300 hover:border-blue-400">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Step
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="components" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nodeTypes.map((nodeType) => (
              <Card key={nodeType.type} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-12 h-12 ${nodeType.color} rounded-lg flex items-center justify-center`}>
                      <nodeType.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium">{nodeType.title}</h3>
                      <p className="text-sm text-gray-600">{nodeType.description}</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => addNode(nodeType.type)}
                    className="w-full"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add to Workflow
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Workflow Settings</CardTitle>
              <CardDescription>
                Configure global settings for your conversation flow
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Conversation Timeout</h4>
                  <p className="text-sm text-gray-600 mb-2">How long to wait for user response</p>
                  <select className="w-full p-2 border border-gray-300 rounded-lg">
                    <option>5 minutes</option>
                    <option>10 minutes</option>
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                  </select>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Fallback Behavior</h4>
                  <p className="text-sm text-gray-600 mb-2">What to do when user input is unclear</p>
                  <select className="w-full p-2 border border-gray-300 rounded-lg">
                    <option>Ask for clarification</option>
                    <option>Provide general help</option>
                    <option>Transfer to human</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button size="lg">
          Continue to Persona Configuration
        </Button>
      </div>
    </div>
  );
};

export default WorkflowBuilder;
