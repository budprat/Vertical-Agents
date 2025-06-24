
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { agentService, Agent, CreateAgentData, UpdateAgentData } from '@/services/agentService';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { toast } from 'sonner';

export const useAgents = () => {
  return useQuery({
    queryKey: ['agents'],
    queryFn: () => agentService.getAllAgents(),
    retry: 2,
  });
};

export const useAgent = (id: string) => {
  return useQuery({
    queryKey: ['agent', id],
    queryFn: () => agentService.getAgentById(id),
    enabled: !!id,
    retry: 2,
  });
};

export const useCreateAgent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAgentData) => agentService.createAgent(data),
    onSuccess: async (newAgent) => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent created successfully!');
      
      // Trigger webhook for agent creation
      await WebhookIntegration.triggerAgentCreated(newAgent);
    },
    onError: (error: any) => {
      console.error('Error creating agent:', error);
      toast.error(error.message || 'Failed to create agent');
    },
  });
};

export const useUpdateAgent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAgentData }) =>
      agentService.updateAgent(id, data),
    onSuccess: async (updatedAgent) => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      queryClient.invalidateQueries({ queryKey: ['agent', updatedAgent.id] });
      toast.success('Agent updated successfully!');
      
      // Trigger webhook for agent update
      await WebhookIntegration.triggerAgentUpdated(updatedAgent);
    },
    onError: (error: any) => {
      console.error('Error updating agent:', error);
      toast.error(error.message || 'Failed to update agent');
    },
  });
};

export const useDeleteAgent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => agentService.deleteAgent(id),
    onSuccess: async (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent deleted successfully!');
      
      // Trigger webhook for agent deletion
      const userId = 'current-user-id'; // This should come from auth context
      await WebhookIntegration.triggerAgentDeleted(deletedId, userId);
    },
    onError: (error: any) => {
      console.error('Error deleting agent:', error);
      toast.error(error.message || 'Failed to delete agent');
    },
  });
};
