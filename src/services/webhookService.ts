
import { supabase } from '@/integrations/supabase/client';

export interface WebhookConfig {
  id: string;
  user_id: string;
  name: string;
  url: string;
  events: string[];
  secret_key?: string;
  is_active: boolean;
  retry_count: number;
  timeout_seconds: number;
  created_at: string;
  updated_at: string;
}

export interface WebhookDelivery {
  id: string;
  webhook_config_id: string;
  event_type: string;
  payload: Record<string, any>;
  status: 'pending' | 'success' | 'failed' | 'retrying';
  response_status?: number;
  response_body?: string;
  attempt_count: number;
  next_retry_at?: string;
  delivered_at?: string;
  created_at: string;
}

export interface CreateWebhookData {
  name: string;
  url: string;
  events: string[];
  secret_key?: string;
  retry_count?: number;
  timeout_seconds?: number;
}

export interface UpdateWebhookData {
  name?: string;
  url?: string;
  events?: string[];
  secret_key?: string;
  is_active?: boolean;
  retry_count?: number;
  timeout_seconds?: number;
}

// Available webhook event types
export const WEBHOOK_EVENTS = {
  AGENT_CREATED: 'agent.created',
  AGENT_UPDATED: 'agent.updated',
  AGENT_DELETED: 'agent.deleted',
  AGENT_DEPLOYED: 'agent.deployed',
  CHAT_STARTED: 'chat.started',
  CHAT_MESSAGE: 'chat.message',
  CHAT_COMPLETED: 'chat.completed',
  FILE_UPLOADED: 'file.uploaded',
  FILE_PROCESSED: 'file.processed',
  KNOWLEDGE_BASE_UPDATED: 'knowledge_base.updated',
  USER_REGISTERED: 'user.registered',
  SYSTEM_ERROR: 'system.error'
} as const;

class WebhookService {
  async createWebhook(data: CreateWebhookData): Promise<WebhookConfig> {
    console.log('WebhookService: Creating webhook:', data);
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      console.error('WebhookService: User authentication failed:', authError);
      throw new Error('User must be authenticated to create webhooks');
    }
    
    const { data: webhook, error } = await supabase
      .from('webhook_configs')
      .insert({
        user_id: user.id,
        name: data.name,
        url: data.url,
        events: data.events,
        secret_key: data.secret_key,
        retry_count: data.retry_count || 3,
        timeout_seconds: data.timeout_seconds || 30
      })
      .select()
      .single();

    if (error) {
      console.error('WebhookService: Error creating webhook:', error);
      throw error;
    }

    console.log('WebhookService: Webhook created successfully:', webhook);
    return webhook as WebhookConfig;
  }

  async updateWebhook(id: string, data: UpdateWebhookData): Promise<WebhookConfig> {
    console.log('WebhookService: Updating webhook:', id, data);
    
    const { data: webhook, error } = await supabase
      .from('webhook_configs')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('WebhookService: Error updating webhook:', error);
      throw error;
    }

    console.log('WebhookService: Webhook updated successfully:', webhook);
    return webhook as WebhookConfig;
  }

  async deleteWebhook(id: string): Promise<void> {
    console.log('WebhookService: Deleting webhook:', id);
    
    const { error } = await supabase
      .from('webhook_configs')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('WebhookService: Error deleting webhook:', error);
      throw error;
    }

    console.log('WebhookService: Webhook deleted successfully');
  }

  async getUserWebhooks(): Promise<WebhookConfig[]> {
    console.log('WebhookService: Fetching user webhooks');
    
    const { data, error } = await supabase
      .from('webhook_configs')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('WebhookService: Error fetching webhooks:', error);
      throw error;
    }

    console.log('WebhookService: Found', data?.length || 0, 'webhooks');
    return (data || []) as WebhookConfig[];
  }

  async getWebhookDeliveries(webhookId: string): Promise<WebhookDelivery[]> {
    console.log('WebhookService: Fetching webhook deliveries for:', webhookId);
    
    const { data, error } = await supabase
      .from('webhook_deliveries')
      .select('*')
      .eq('webhook_config_id', webhookId)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('WebhookService: Error fetching webhook deliveries:', error);
      throw error;
    }

    console.log('WebhookService: Found', data?.length || 0, 'deliveries');
    return (data || []) as WebhookDelivery[];
  }

  async triggerWebhook(eventType: string, payload: Record<string, any>): Promise<void> {
    console.log('WebhookService: Triggering webhook event:', eventType);
    console.log('WebhookService: Webhook payload:', JSON.stringify(payload, null, 2));
    
    try {
      const { data, error } = await supabase.functions.invoke('webhook-dispatcher', {
        body: {
          event_type: eventType,
          payload
        }
      });

      if (error) {
        console.error('WebhookService: Error invoking webhook-dispatcher:', error);
        throw error;
      }

      console.log('WebhookService: Webhook dispatcher response:', data);
    } catch (error) {
      console.error('WebhookService: Failed to trigger webhook:', error);
      throw error;
    }
  }

  async testWebhook(id: string): Promise<boolean> {
    console.log('WebhookService: Testing webhook:', id);
    
    try {
      const { data, error } = await supabase.functions.invoke('webhook-tester', {
        body: { webhook_id: id }
      });

      if (error) {
        console.error('WebhookService: Error testing webhook:', error);
        return false;
      }

      console.log('WebhookService: Webhook test result:', data);
      return data?.success === true;
    } catch (error) {
      console.error('WebhookService: Failed to test webhook:', error);
      return false;
    }
  }
}

export const webhookService = new WebhookService();
