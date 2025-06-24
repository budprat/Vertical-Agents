
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TestTube, Play } from 'lucide-react';
import ChatInterface from './ChatInterface';
import { Agent } from '@/services/agentService';

interface AgentTesterProps {
  agent: Agent;
}

const AgentTester = ({ agent }: AgentTesterProps) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="w-5 h-5" />
                Testing: {agent.name}
              </CardTitle>
              <CardDescription>{agent.description}</CardDescription>
            </div>
            <Badge variant={agent.is_active ? 'default' : 'secondary'}>
              {agent.is_active ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-1">Persona</h4>
              <p className="text-sm text-blue-700">
                {agent.persona_config?.personality || 'Default personality'}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-medium text-green-900 mb-1">Knowledge Base</h4>
              <p className="text-sm text-green-700">
                {Object.keys(agent.knowledge_base || {}).length} knowledge items
              </p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <h4 className="font-medium text-purple-900 mb-1">Workflow</h4>
              <p className="text-sm text-purple-700">
                {agent.workflow_config?.type || 'Standard workflow'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <ChatInterface defaultAgentId={agent.id} />
    </div>
  );
};

export default AgentTester;
