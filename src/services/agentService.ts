
import { supabase } from '@/integrations/supabase/client';

export interface Agent {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  template_id?: string;
  persona_config: Record<string, any>;
  knowledge_base: Record<string, any>;
  workflow_config: Record<string, any>;
  branding_config: Record<string, any>;
  deployment_config: Record<string, any>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateAgentData {
  name: string;
  description?: string;
  template_id?: string;
  persona_config?: Record<string, any>;
  knowledge_base?: Record<string, any>;
  workflow_config?: Record<string, any>;
  branding_config?: Record<string, any>;
  deployment_config?: Record<string, any>;
  is_active?: boolean;
}

export interface UpdateAgentData extends Partial<CreateAgentData> {}

export interface AgentTemplate {
  id: string;
  name: string;
  description?: string;
  category: string;
  icon_url?: string;
  default_config: Record<string, any>;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

class AgentService {
  private async getAuthHeaders() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw new Error('No authentication token available');
    }
    return {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json'
    };
  }

  async getAllAgents(): Promise<Agent[]> {
    console.log('Fetching all agents');
    const { data, error } = await supabase.functions.invoke('agents', {
      method: 'GET'
    });

    if (error) {
      console.error('Error fetching agents:', error);
      throw error;
    }

    return data || [];
  }

  async getAgentById(id: string): Promise<Agent> {
    console.log('Fetching agent by ID:', id);
    const { data, error } = await supabase.functions.invoke('agents', {
      method: 'GET',
      body: { id }
    });

    if (error) {
      console.error('Error fetching agent:', error);
      throw error;
    }

    return data;
  }

  async createAgent(agentData: CreateAgentData): Promise<Agent> {
    console.log('Creating agent:', agentData);
    const { data, error } = await supabase.functions.invoke('agents', {
      method: 'POST',
      body: agentData
    });

    if (error) {
      console.error('Error creating agent:', error);
      throw error;
    }

    return data;
  }

  async updateAgent(id: string, agentData: UpdateAgentData): Promise<Agent> {
    console.log('Updating agent:', id, agentData);
    const { data, error } = await supabase.functions.invoke('agents', {
      method: 'PUT',
      body: { id, ...agentData }
    });

    if (error) {
      console.error('Error updating agent:', error);
      throw error;
    }

    return data;
  }

  async deleteAgent(id: string): Promise<void> {
    console.log('Deleting agent:', id);
    const { error } = await supabase.functions.invoke('agents', {
      method: 'DELETE',
      body: { id }
    });

    if (error) {
      console.error('Error deleting agent:', error);
      throw error;
    }
  }

  async getAllTemplates(): Promise<AgentTemplate[]> {
    console.log('Fetching all agent templates');
    const { data, error } = await supabase.functions.invoke('agent-templates', {
      method: 'GET'
    });

    if (error) {
      console.error('Error fetching templates:', error);
      throw error;
    }

    return data || [];
  }

  async getTemplateById(id: string): Promise<AgentTemplate> {
    console.log('Fetching template by ID:', id);
    const { data, error } = await supabase.functions.invoke('agent-templates', {
      method: 'GET',
      body: { id }
    });

    if (error) {
      console.error('Error fetching template:', error);
      throw error;
    }

    return data;
  }
}

export const agentService = new AgentService();
