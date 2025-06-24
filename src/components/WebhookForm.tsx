
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Save, X } from 'lucide-react';
import { useCreateWebhook, useUpdateWebhook } from '@/hooks/useWebhooks';
import { WebhookConfig, WEBHOOK_EVENTS } from '@/services/webhookService';

interface WebhookFormProps {
  webhook?: WebhookConfig | null;
  onClose: () => void;
}

export const WebhookForm: React.FC<WebhookFormProps> = ({ webhook, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    events: [] as string[],
    secret_key: '',
    retry_count: 3,
    timeout_seconds: 30
  });

  const createWebhook = useCreateWebhook();
  const updateWebhook = useUpdateWebhook();

  useEffect(() => {
    if (webhook) {
      setFormData({
        name: webhook.name || '',
        url: webhook.url || '',
        events: webhook.events || [],
        secret_key: webhook.secret_key || '',
        retry_count: webhook.retry_count || 3,
        timeout_seconds: webhook.timeout_seconds || 30
      });
    }
  }, [webhook]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (webhook) {
        await updateWebhook.mutateAsync({
          id: webhook.id,
          data: formData
        });
      } else {
        await createWebhook.mutateAsync(formData);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save webhook:', error);
    }
  };

  const handleEventChange = (eventType: string, checked: boolean) => {
    if (!eventType) {
      console.warn('Attempted to handle event change with empty eventType');
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      events: checked 
        ? [...prev.events, eventType]
        : prev.events.filter(e => e !== eventType)
    }));
  };

  const handleSelectAllChatEvents = () => {
    const chatEvents = [WEBHOOK_EVENTS.CHAT_STARTED, WEBHOOK_EVENTS.CHAT_MESSAGE, WEBHOOK_EVENTS.CHAT_COMPLETED];
    const allChatEventsSelected = chatEvents.every(event => formData.events.includes(event));
    
    if (allChatEventsSelected) {
      // Deselect all chat events
      setFormData(prev => ({
        ...prev,
        events: prev.events.filter(e => !chatEvents.includes(e as typeof WEBHOOK_EVENTS.CHAT_STARTED))
      }));
    } else {
      // Select all chat events
      const newEvents = [...formData.events];
      chatEvents.forEach(event => {
        if (!newEvents.includes(event)) {
          newEvents.push(event);
        }
      });
      setFormData(prev => ({
        ...prev,
        events: newEvents
      }));
    }
  };

  // Get all webhook event values as an array of strings
  const allWebhookEvents = Object.values(WEBHOOK_EVENTS);

  const eventCategories = {
    'Agent Events': [
      WEBHOOK_EVENTS.AGENT_CREATED,
      WEBHOOK_EVENTS.AGENT_UPDATED, 
      WEBHOOK_EVENTS.AGENT_DELETED,
      WEBHOOK_EVENTS.AGENT_DEPLOYED
    ],
    'Chat Events': [
      WEBHOOK_EVENTS.CHAT_STARTED,
      WEBHOOK_EVENTS.CHAT_MESSAGE,
      WEBHOOK_EVENTS.CHAT_COMPLETED
    ],
    'File Events': [
      WEBHOOK_EVENTS.FILE_UPLOADED,
      WEBHOOK_EVENTS.FILE_PROCESSED
    ],
    'System Events': [
      WEBHOOK_EVENTS.KNOWLEDGE_BASE_UPDATED,
      WEBHOOK_EVENTS.USER_REGISTERED,
      WEBHOOK_EVENTS.SYSTEM_ERROR
    ]
  };

  const chatEvents = [WEBHOOK_EVENTS.CHAT_STARTED, WEBHOOK_EVENTS.CHAT_MESSAGE, WEBHOOK_EVENTS.CHAT_COMPLETED];
  const allChatEventsSelected = chatEvents.every(event => formData.events.includes(event));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onClose}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold">
            {webhook ? 'Edit Webhook' : 'Create Webhook'}
          </h2>
          <p className="text-gray-600">
            Configure webhook settings and event subscriptions
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Basic Configuration</CardTitle>
            <CardDescription>
              Set up the basic webhook configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div>
                <Label htmlFor="name">Webhook Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="My Webhook"
                  required
                />
              </div>

              <div>
                <Label htmlFor="url">Endpoint URL</Label>
                <Input
                  id="url"
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="https://your-api.com/webhooks"
                  required
                />
              </div>

              <div>
                <Label htmlFor="secret">Secret Key (Optional)</Label>
                <Input
                  id="secret"
                  type="password"
                  value={formData.secret_key}
                  onChange={(e) => setFormData(prev => ({ ...prev, secret_key: e.target.value }))}
                  placeholder="Your webhook secret for signature verification"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Used to verify webhook authenticity via HMAC signature
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="retries">Retry Count</Label>
                  <Input
                    id="retries"
                    type="number"
                    min="0"
                    max="10"
                    value={formData.retry_count}
                    onChange={(e) => setFormData(prev => ({ ...prev, retry_count: parseInt(e.target.value) || 0 }))}
                  />
                </div>

                <div>
                  <Label htmlFor="timeout">Timeout (seconds)</Label>
                  <Input
                    id="timeout"
                    type="number"
                    min="5"
                    max="300"
                    value={formData.timeout_seconds}
                    onChange={(e) => setFormData(prev => ({ ...prev, timeout_seconds: parseInt(e.target.value) || 30 }))}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Event Subscriptions</CardTitle>
            <CardDescription>
              Select which events should trigger this webhook
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Object.entries(eventCategories).map(([category, events]) => (
                <div key={category}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{category}</h4>
                    {category === 'Chat Events' && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleSelectAllChatEvents}
                      >
                        {allChatEventsSelected ? 'Deselect All' : 'Select All Chat Events'}
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {events.map((eventType) => (
                      <div key={eventType} className="flex items-center space-x-2">
                        <Checkbox
                          id={eventType}
                          checked={formData.events.includes(eventType)}
                          onCheckedChange={(checked) => handleEventChange(eventType, checked as boolean)}
                        />
                        <Label htmlFor={eventType} className="text-sm">
                          {eventType}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {category !== 'System Events' && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-2">
          <Button 
            type="submit" 
            disabled={createWebhook.isPending || updateWebhook.isPending || formData.events.length === 0}
          >
            <Save className="w-4 h-4 mr-2" />
            {webhook ? 'Update Webhook' : 'Create Webhook'}
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};
