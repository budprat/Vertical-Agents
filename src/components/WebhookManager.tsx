
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Plus, Settings, Trash2, TestTube, Activity, Clock } from 'lucide-react';
import { useWebhooks, useDeleteWebhook, useUpdateWebhook, useTestWebhook } from '@/hooks/useWebhooks';
import { WebhookConfig } from '@/services/webhookService';
import { WebhookForm } from './WebhookForm';
import { WebhookDeliveries } from './WebhookDeliveries';
import { toast } from 'sonner';

export const WebhookManager = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingWebhook, setEditingWebhook] = useState<WebhookConfig | null>(null);
  const [selectedWebhook, setSelectedWebhook] = useState<string | null>(null);

  const { data: webhooks, isLoading } = useWebhooks();
  const updateWebhook = useUpdateWebhook();
  const deleteWebhook = useDeleteWebhook();
  const testWebhook = useTestWebhook();

  const handleToggleActive = async (webhook: WebhookConfig) => {
    try {
      await updateWebhook.mutateAsync({
        id: webhook.id,
        data: { is_active: !webhook.is_active }
      });
    } catch (error) {
      console.error('Failed to toggle webhook:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this webhook?')) {
      try {
        await deleteWebhook.mutateAsync(id);
      } catch (error) {
        console.error('Failed to delete webhook:', error);
      }
    }
  };

  const handleTest = async (id: string) => {
    try {
      await testWebhook.mutateAsync(id);
    } catch (error) {
      console.error('Failed to test webhook:', error);
    }
  };

  const handleEdit = (webhook: WebhookConfig) => {
    setEditingWebhook(webhook);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingWebhook(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading webhooks...</div>
      </div>
    );
  }

  if (selectedWebhook) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Webhook Deliveries</h2>
            <p className="text-gray-600">View delivery history and logs</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setSelectedWebhook(null)}
          >
            Back to Webhooks
          </Button>
        </div>
        <WebhookDeliveries webhookId={selectedWebhook} />
      </div>
    );
  }

  if (showForm) {
    return (
      <WebhookForm
        webhook={editingWebhook}
        onClose={handleCloseForm}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Webhook Management</h2>
          <p className="text-gray-600">Configure webhooks to receive real-time notifications</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Webhook
        </Button>
      </div>

      {!webhooks || webhooks.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Activity className="w-12 h-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No webhooks configured</h3>
            <p className="text-gray-600 text-center mb-4">
              Get started by creating your first webhook to receive real-time notifications
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Webhook
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {webhooks.map((webhook) => (
            <Card key={webhook.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {webhook.name}
                      <Badge variant={webhook.is_active ? 'default' : 'secondary'}>
                        {webhook.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {webhook.url}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={webhook.is_active}
                      onCheckedChange={() => handleToggleActive(webhook)}
                      disabled={updateWebhook.isPending}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Events</h4>
                    <div className="flex flex-wrap gap-2">
                      {webhook.events.map((event) => (
                        <Badge key={event} variant="outline">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Timeout: {webhook.timeout_seconds}s
                      </span>
                      <span>Retries: {webhook.retry_count}</span>
                    </div>
                    <div className="text-xs">
                      Created {new Date(webhook.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTest(webhook.id)}
                      disabled={testWebhook.isPending}
                    >
                      <TestTube className="w-4 h-4 mr-1" />
                      Test
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedWebhook(webhook.id)}
                    >
                      <Activity className="w-4 h-4 mr-1" />
                      View Deliveries
                    </Button>
                    <Button
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEdit(webhook)}
                    >
                      <Settings className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(webhook.id)}
                      disabled={deleteWebhook.isPending}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
