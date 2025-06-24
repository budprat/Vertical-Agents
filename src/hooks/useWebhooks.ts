
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { webhookService, WebhookConfig, CreateWebhookData, UpdateWebhookData } from '@/services/webhookService';
import { toast } from 'sonner';

export const useWebhooks = () => {
  return useQuery({
    queryKey: ['webhooks'],
    queryFn: () => webhookService.getUserWebhooks(),
    retry: 2,
  });
};

export const useWebhookDeliveries = (webhookId: string) => {
  return useQuery({
    queryKey: ['webhook-deliveries', webhookId],
    queryFn: () => webhookService.getWebhookDeliveries(webhookId),
    enabled: !!webhookId,
    retry: 2,
  });
};

export const useCreateWebhook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateWebhookData) => webhookService.createWebhook(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
      toast.success('Webhook created successfully!');
    },
    onError: (error: any) => {
      console.error('Error creating webhook:', error);
      toast.error(error.message || 'Failed to create webhook');
    },
  });
};

export const useUpdateWebhook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateWebhookData }) =>
      webhookService.updateWebhook(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
      toast.success('Webhook updated successfully!');
    },
    onError: (error: any) => {
      console.error('Error updating webhook:', error);
      toast.error(error.message || 'Failed to update webhook');
    },
  });
};

export const useDeleteWebhook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => webhookService.deleteWebhook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
      toast.success('Webhook deleted successfully!');
    },
    onError: (error: any) => {
      console.error('Error deleting webhook:', error);
      toast.error(error.message || 'Failed to delete webhook');
    },
  });
};

export const useTestWebhook = () => {
  return useMutation({
    mutationFn: (id: string) => webhookService.testWebhook(id),
    onSuccess: (success) => {
      if (success) {
        toast.success('Webhook test successful!');
      } else {
        toast.error('Webhook test failed');
      }
    },
    onError: (error: any) => {
      console.error('Error testing webhook:', error);
      toast.error('Failed to test webhook');
    },
  });
};

export const useTriggerWebhook = () => {
  return useMutation({
    mutationFn: ({ eventType, payload }: { eventType: string; payload: Record<string, any> }) =>
      webhookService.triggerWebhook(eventType, payload),
    onSuccess: () => {
      console.log('Webhook triggered successfully');
    },
    onError: (error: any) => {
      console.error('Error triggering webhook:', error);
    },
  });
};
