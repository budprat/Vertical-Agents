
import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { WebhookIntegration } from '@/services/webhookIntegration';
import { toast } from 'sonner';

export const useUserRegistration = () => {
  return useMutation({
    mutationFn: async ({ email, password, userData }: { 
      email: string; 
      password: string; 
      userData?: Record<string, any> 
    }) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData
        }
      });

      if (error) throw error;
      return data;
    },
    onSuccess: async (data) => {
      if (data.user) {
        toast.success('Registration successful!');
        
        // Trigger user registration webhook
        await WebhookIntegration.triggerUserRegistered(
          data.user.id,
          data.user.email || '',
          'email'
        );
      }
    },
    onError: (error: any) => {
      console.error('Registration error:', error);
      toast.error(error.message || 'Registration failed');
      
      // Trigger system error webhook
      WebhookIntegration.triggerSystemError(
        'registration_error',
        error.message || 'Registration failed',
        'auth_system'
      );
    }
  });
};
