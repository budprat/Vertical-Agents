
import { useMutation } from '@tanstack/react-query';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { toast } from 'sonner';

interface FileProcessingData {
  fileId: string;
  agentId?: string;
  content: string;
}

export const useFileProcessing = () => {
  return useMutation({
    mutationFn: async ({ fileId, agentId, content }: FileProcessingData) => {
      const startTime = Date.now();
      
      // Simulate file processing (chunking, embedding, etc.)
      // In real implementation, this would call your knowledge base service
      const chunks = content.split('\n\n').filter(chunk => chunk.trim().length > 0);
      const processingTime = Date.now() - startTime;
      
      return {
        fileId,
        agentId,
        chunkCount: chunks.length,
        processingDuration: processingTime
      };
    },
    onSuccess: async (result) => {
      toast.success('File processed successfully!');
      
      // Trigger file processing webhook
      await WebhookIntegration.triggerFileProcessed(
        result.fileId,
        'success',
        result.chunkCount,
        result.processingDuration
      );
      
      // Also trigger knowledge base update if agent is specified
      if (result.agentId) {
        await WebhookIntegration.triggerKnowledgeBaseUpdated(
          result.agentId,
          result.chunkCount,
          1,
          'file_added'
        );
      }
    },
    onError: async (error: any, variables) => {
      console.error('File processing error:', error);
      toast.error('File processing failed');
      
      // Trigger failed file processing webhook
      await WebhookIntegration.triggerFileProcessed(
        variables.fileId,
        'failed',
        0,
        0
      );
      
      // Trigger system error webhook
      await WebhookIntegration.triggerSystemError(
        'file_processing_error',
        error.message || 'File processing failed',
        'file_processing_service',
        undefined,
        variables.agentId
      );
    }
  });
};
