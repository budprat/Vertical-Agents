
import { webhookService, WEBHOOK_EVENTS } from './webhookService';

// Webhook integration helper functions
export class WebhookIntegration {
  static async triggerAgentCreated(agent: any) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_CREATED, {
        agent_id: agent.id,
        agent_name: agent.name,
        user_id: agent.user_id,
        created_at: agent.created_at,
        data: agent
      });
    } catch (error) {
      console.error('Failed to trigger agent.created webhook:', error);
    }
  }

  static async triggerAgentUpdated(agent: any) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_UPDATED, {
        agent_id: agent.id,
        agent_name: agent.name,
        user_id: agent.user_id,
        updated_at: agent.updated_at,
        data: agent
      });
    } catch (error) {
      console.error('Failed to trigger agent.updated webhook:', error);
    }
  }

  static async triggerAgentDeleted(agentId: string, userId: string) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_DELETED, {
        agent_id: agentId,
        user_id: userId,
        deleted_at: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to trigger agent.deleted webhook:', error);
    }
  }

  static async triggerChatStarted(conversationId: string, agentId?: string) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.CHAT_STARTED, {
        conversation_id: conversationId,
        agent_id: agentId,
        started_at: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to trigger chat.started webhook:', error);
    }
  }

  static async triggerChatMessage(messageData: any) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.CHAT_MESSAGE, {
        message_id: messageData.id,
        conversation_id: messageData.conversation_id,
        content: messageData.content,
        is_user: messageData.is_user,
        created_at: messageData.created_at
      });
    } catch (error) {
      console.error('Failed to trigger chat.message webhook:', error);
    }
  }

  static async triggerFileUploaded(fileData: any) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.FILE_UPLOADED, {
        file_id: fileData.id,
        file_name: fileData.file_name,
        file_type: fileData.file_type,
        file_size: fileData.file_size,
        user_id: fileData.user_id,
        agent_id: fileData.agent_id,
        uploaded_at: fileData.created_at
      });
    } catch (error) {
      console.error('Failed to trigger file.uploaded webhook:', error);
    }
  }

  static async triggerKnowledgeBaseUpdated(agentId: string, chunkCount: number) {
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.KNOWLEDGE_BASE_UPDATED, {
        agent_id: agentId,
        chunk_count: chunkCount,
        updated_at: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to trigger knowledge_base.updated webhook:', error);
    }
  }
}
