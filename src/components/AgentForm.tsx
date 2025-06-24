
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Agent, CreateAgentData, UpdateAgentData } from '@/services/agentService';
import { useCreateAgent, useUpdateAgent } from '@/hooks/useAgents';

interface AgentFormProps {
  agent?: Agent;
  onCancel: () => void;
  onSuccess?: () => void;
}

const AgentForm: React.FC<AgentFormProps> = ({ agent, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState<CreateAgentData>({
    name: '',
    description: '',
    template_id: '',
    persona_config: {},
    knowledge_base: {},
    workflow_config: {},
    branding_config: {},
    deployment_config: {},
    is_active: true,
  });

  const createAgent = useCreateAgent();
  const updateAgent = useUpdateAgent();

  useEffect(() => {
    if (agent) {
      setFormData({
        name: agent.name,
        description: agent.description || '',
        template_id: agent.template_id || '',
        persona_config: agent.persona_config,
        knowledge_base: agent.knowledge_base,
        workflow_config: agent.workflow_config,
        branding_config: agent.branding_config,
        deployment_config: agent.deployment_config,
        is_active: agent.is_active,
      });
    }
  }, [agent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (agent) {
        await updateAgent.mutateAsync({ id: agent.id, data: formData });
      } else {
        await createAgent.mutateAsync(formData);
      }
      onSuccess?.();
    } catch (error) {
      console.error('Error saving agent:', error);
    }
  };

  const handleInputChange = (field: keyof CreateAgentData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isLoading = createAgent.isPending || updateAgent.isPending;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{agent ? 'Edit Agent' : 'Create New Agent'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Agent Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter agent name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe what this agent does"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="template_id">Template ID</Label>
            <Input
              id="template_id"
              value={formData.template_id}
              onChange={(e) => handleInputChange('template_id', e.target.value)}
              placeholder="Optional template ID"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) => handleInputChange('is_active', checked)}
            />
            <Label htmlFor="is_active">Active</Label>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : (agent ? 'Update Agent' : 'Create Agent')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default AgentForm;
