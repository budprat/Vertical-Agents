import { webhookService, WEBHOOK_EVENTS } from './webhookService';

// Webhook integration helper functions
export class WebhookIntegration {
  static async triggerAgentCreated(agent: any) {
    console.log('WebhookIntegration: Triggering agent.created webhook for agent:', agent.id);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_CREATED, {
        agent_id: agent.id,
        agent_name: agent.name,
        user_id: agent.user_id,
        created_at: agent.created_at,
        data: agent
      });
      console.log('WebhookIntegration: agent.created webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger agent.created webhook:', error);
    }
  }

  static async triggerAgentUpdated(agent: any) {
    console.log('WebhookIntegration: Triggering agent.updated webhook for agent:', agent.id);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_UPDATED, {
        agent_id: agent.id,
        agent_name: agent.name,
        user_id: agent.user_id,
        updated_at: agent.updated_at,
        data: agent
      });
      console.log('WebhookIntegration: agent.updated webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger agent.updated webhook:', error);
    }
  }

  static async triggerAgentDeleted(agentId: string, userId: string) {
    console.log('WebhookIntegration: Triggering agent.deleted webhook for agent:', agentId);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_DELETED, {
        agent_id: agentId,
        user_id: userId,
        deleted_at: new Date().toISOString()
      });
      console.log('WebhookIntegration: agent.deleted webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger agent.deleted webhook:', error);
    }
  }

  static async triggerAgentDeployed(agentId: string, deploymentUrl: string, deploymentStatus: string, deploymentConfig: any) {
    console.log('WebhookIntegration: Triggering agent.deployed webhook for agent:', agentId);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.AGENT_DEPLOYED, {
        agent_id: agentId,
        deployment_url: deploymentUrl,
        deployment_status: deploymentStatus,
        deployment_config: deploymentConfig,
        deployed_at: new Date().toISOString()
      });
      console.log('WebhookIntegration: agent.deployed webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger agent.deployed webhook:', error);
    }
  }

  static async triggerChatStarted(conversationId: string, agentId?: string, sessionId?: string) {
    console.log('WebhookIntegration: Triggering chat.started webhook:', { conversationId, agentId, sessionId });
    try {
      const payload = {
        conversation_id: conversationId,
        agent_id: agentId,
        sessionId: sessionId,
        started_at: new Date().toISOString()
      };
      console.log('WebhookIntegration: chat.started payload:', payload);
      
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.CHAT_STARTED, payload);
      console.log('WebhookIntegration: chat.started webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger chat.started webhook:', error);
    }
  }

  static async triggerChatMessage(messageData: any) {
    console.log('WebhookIntegration: Triggering chat.message webhook:', messageData);
    try {
      const payload = {
        message_id: messageData.id,
        conversation_id: messageData.conversation_id,
        content: messageData.content,
        is_user: messageData.is_user,
        sessionId: messageData.sessionId,
        agent_id: messageData.agent_id,
        created_at: messageData.created_at
      };
      console.log('WebhookIntegration: chat.message payload:', payload);
      
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.CHAT_MESSAGE, payload);
      console.log('WebhookIntegration: chat.message webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger chat.message webhook:', error);
    }
  }

  static async triggerChatCompleted(conversationId: string, agentId: string, durationSeconds: number, messageCount: number, completionReason: string, sessionId?: string) {
    console.log('WebhookIntegration: Triggering chat.completed webhook:', { conversationId, agentId, sessionId });
    try {
      const payload = {
        conversation_id: conversationId,
        agent_id: agentId,
        duration_seconds: durationSeconds,
        message_count: messageCount,
        completion_reason: completionReason,
        sessionId: sessionId,
        completed_at: new Date().toISOString()
      };
      console.log('WebhookIntegration: chat.completed payload:', payload);
      
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.CHAT_COMPLETED, payload);
      console.log('WebhookIntegration: chat.completed webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger chat.completed webhook:', error);
    }
  }

  static async triggerFileUploaded(fileData: any) {
    console.log('WebhookIntegration: Triggering file.uploaded webhook for file:', fileData.id);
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
      console.log('WebhookIntegration: file.uploaded webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger file.uploaded webhook:', error);
    }
  }

  static async triggerFileProcessed(fileId: string, processingStatus: string, chunkCount: number, processingDuration: number) {
    console.log('WebhookIntegration: Triggering file.processed webhook for file:', fileId);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.FILE_PROCESSED, {
        file_id: fileId,
        processing_status: processingStatus,
        chunk_count: chunkCount,
        processing_duration: processingDuration,
        processed_at: new Date().toISOString()
      });
      console.log('WebhookIntegration: file.processed webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger file.processed webhook:', error);
    }
  }

  static async triggerKnowledgeBaseUpdated(agentId: string, chunkCount: number, fileCount?: number, changeType?: string) {
    console.log('WebhookIntegration: Triggering knowledge_base.updated webhook for agent:', agentId);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.KNOWLEDGE_BASE_UPDATED, {
        agent_id: agentId,
        chunk_count: chunkCount,
        file_count: fileCount || 0,
        change_type: changeType || 'content_updated',
        updated_at: new Date().toISOString()
      });
      console.log('WebhookIntegration: knowledge_base.updated webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger knowledge_base.updated webhook:', error);
    }
  }

  static async triggerUserRegistered(userId: string, email: string, registrationMethod: string) {
    console.log('WebhookIntegration: Triggering user.registered webhook for user:', userId);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.USER_REGISTERED, {
        user_id: userId,
        email: email,
        registration_method: registrationMethod,
        registered_at: new Date().toISOString()
      });
      console.log('WebhookIntegration: user.registered webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger user.registered webhook:', error);
    }
  }

  static async triggerSystemError(errorType: string, errorMessage: string, affectedComponent: string, userId?: string, agentId?: string, stackTrace?: string) {
    console.log('WebhookIntegration: Triggering system.error webhook:', errorType);
    try {
      await webhookService.triggerWebhook(WEBHOOK_EVENTS.SYSTEM_ERROR, {
        error_type: errorType,
        error_message: errorMessage,
        affected_component: affectedComponent,
        user_id: userId,
        agent_id: agentId,
        stack_trace: stackTrace,
        timestamp: new Date().toISOString()
      });
      console.log('WebhookIntegration: system.error webhook triggered successfully');
    } catch (error) {
      console.error('Failed to trigger system.error webhook:', error);
    }
  }
}
