
import { useQuery } from '@tanstack/react-query';
import { agentService } from '@/services/agentService';

export const useAgentTemplates = () => {
  return useQuery({
    queryKey: ['agent-templates'],
    queryFn: () => agentService.getAllTemplates(),
    retry: 2,
  });
};

export const useAgentTemplate = (id: string) => {
  return useQuery({
    queryKey: ['agent-template', id],
    queryFn: () => agentService.getTemplateById(id),
    enabled: !!id,
    retry: 2,
  });
};
