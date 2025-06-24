
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { agentService, Agent, CreateAgentData, UpdateAgentData } from '@/services/agentService';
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent created successfully!');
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
    onSuccess: (updatedAgent) => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      queryClient.invalidateQueries({ queryKey: ['agent', updatedAgent.id] });
      toast.success('Agent updated successfully!');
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent deleted successfully!');
    },
    onError: (error: any) => {
      console.error('Error deleting agent:', error);
      toast.error(error.message || 'Failed to delete agent');
    },
  });
};
