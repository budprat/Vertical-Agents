
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { fileStorageService, UploadFileData } from '@/services/fileStorageService';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { toast } from 'sonner';

export const useFileUpload = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UploadFileData) => fileStorageService.uploadFile(data),
    onSuccess: async (uploadedFile) => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      toast.success('File uploaded successfully!');
      
      // Trigger webhook for file upload
      await WebhookIntegration.triggerFileUploaded(uploadedFile);
    },
    onError: (error: any) => {
      console.error('Error uploading file:', error);
      toast.error(error.message || 'Failed to upload file');
    },
  });
};

export const useKnowledgeBaseUpdate = () => {
  return useMutation({
    mutationFn: async ({ agentId, chunkCount }: { agentId: string; chunkCount: number }) => {
      // This would typically call a knowledge base service
      // For now, we'll just trigger the webhook
      await WebhookIntegration.triggerKnowledgeBaseUpdated(agentId, chunkCount);
      return { success: true };
    },
    onSuccess: () => {
      toast.success('Knowledge base updated successfully!');
    },
    onError: (error: any) => {
      console.error('Error updating knowledge base:', error);
      toast.error('Failed to update knowledge base');
    },
  });
};
