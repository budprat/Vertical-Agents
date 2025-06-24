
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export const useConversations = () => {
  const queryClient = useQueryClient();

  // Fetch all conversations for the current user
  const { data: conversations, isLoading, error } = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return data as Conversation[];
    },
  });

  // Delete conversation mutation
  const deleteConversationMutation = useMutation({
    mutationFn: async (conversationId: string) => {
      const { error } = await supabase
        .from('conversations')
        .delete()
        .eq('id', conversationId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      toast.success('Conversation deleted successfully');
    },
    onError: (error: any) => {
      console.error('Error deleting conversation:', error);
      toast.error('Failed to delete conversation');
    },
  });

  // Update conversation title mutation
  const updateConversationMutation = useMutation({
    mutationFn: async ({ id, title }: { id: string; title: string }) => {
      const { error } = await supabase
        .from('conversations')
        .update({ title, updated_at: new Date().toISOString() })
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      toast.success('Conversation updated successfully');
    },
    onError: (error: any) => {
      console.error('Error updating conversation:', error);
      toast.error('Failed to update conversation');
    },
  });

  return {
    conversations: conversations || [],
    isLoading,
    error,
    deleteConversation: deleteConversationMutation.mutate,
    updateConversationTitle: updateConversationMutation.mutate,
    isDeleting: deleteConversationMutation.isPending,
    isUpdating: updateConversationMutation.isPending,
  };
};
