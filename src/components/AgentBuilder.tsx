
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Settings, TestTube, Rocket, Bot, Database, Upload } from 'lucide-react';
import { useAgent } from '@/hooks/useAgents';
import { useAgentTemplate } from '@/hooks/useAgentTemplates';
import PersonaConfig from './builder/PersonaConfig';
import KnowledgeBase from './builder/KnowledgeBase';
import FileStorage from './builder/FileStorage';
import AgentTester from './AgentTester';

const AgentBuilder = () => {
  const navigate = useNavigate();
  const { agentId, templateId } = useParams();
  const [activeTab, setActiveTab] = useState('persona');

  const { data: agent, isLoading: isLoadingAgent } = useAgent(agentId || '');
  const { data: template, isLoading: isLoadingTemplate } = useAgentTemplate(templateId || '');

  const isLoading = isLoadingAgent || isLoadingTemplate;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading agent builder...</p>
        </div>
      </div>
    );
  }

  const handleBack = () => {
    if (agentId) {
      navigate('/dashboard');
    } else {
      navigate('/templates');
    }
  };

  const title = agent?.name || template?.name || 'Agent Builder';
  const description = agent?.description || template?.description || 'Configure your AI agent';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Bot className="w-8 h-8" />
              {title}
            </h1>
            <p className="text-gray-600">{description}</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="persona" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Persona
            </TabsTrigger>
            <TabsTrigger value="knowledge" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Knowledge
            </TabsTrigger>
            <TabsTrigger value="files" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Files
            </TabsTrigger>
            <TabsTrigger value="testing" className="flex items-center gap-2">
              <TestTube className="w-4 h-4" />
              Testing
            </TabsTrigger>
            <TabsTrigger value="deploy" className="flex items-center gap-2">
              <Rocket className="w-4 h-4" />
              Deploy
            </TabsTrigger>
          </TabsList>

          <TabsContent value="persona">
            <PersonaConfig />
          </TabsContent>

          <TabsContent value="knowledge">
            <KnowledgeBase agentId={agentId} />
          </TabsContent>

          <TabsContent value="files">
            <FileStorage agentId={agentId} />
          </TabsContent>

          <TabsContent value="testing">
            {agent ? (
              <AgentTester agent={agent} />
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Agent Testing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Please save your agent configuration first to enable testing.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="deploy">
            <Card>
              <CardHeader>
                <CardTitle>Deployment Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Deployment options coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AgentBuilder;
