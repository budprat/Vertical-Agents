
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { RefreshCw, AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useWebhookDeliveries } from '@/hooks/useWebhooks';
import { WebhookDelivery } from '@/services/webhookService';

interface WebhookDeliveriesProps {
  webhookId: string;
}

export const WebhookDeliveries: React.FC<WebhookDeliveriesProps> = ({ webhookId }) => {
  const { data: deliveries, isLoading, refetch } = useWebhookDeliveries(webhookId);

  const getStatusIcon = (status: WebhookDelivery['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'retrying':
        return <RefreshCw className="w-4 h-4 text-yellow-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-blue-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: WebhookDelivery['status']) => {
    switch (status) {
      case 'success':
        return 'default';
      case 'failed':
        return 'destructive';
      case 'retrying':
        return 'secondary';
      case 'pending':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const formatJson = (obj: any) => {
    return JSON.stringify(obj, null, 2);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading deliveries...</div>
      </div>
    );
  }

  if (!deliveries || deliveries.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <AlertCircle className="w-12 h-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No deliveries yet</h3>
          <p className="text-gray-600 text-center">
            Webhook deliveries will appear here when events are triggered
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Delivery History</h3>
          <p className="text-sm text-gray-600">
            {deliveries.length} delivery attempts
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      <div className="space-y-4">
        {deliveries.map((delivery) => (
          <Card key={delivery.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(delivery.status)}
                  <CardTitle className="text-base">{delivery.event_type}</CardTitle>
                  <Badge variant={getStatusColor(delivery.status)}>
                    {delivery.status}
                  </Badge>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(delivery.created_at).toLocaleString()}
                </div>
              </div>
              {delivery.response_status && (
                <CardDescription>
                  HTTP {delivery.response_status} • Attempt {delivery.attempt_count}
                  {delivery.delivered_at && (
                    <> • Delivered {new Date(delivery.delivered_at).toLocaleString()}</>
                  )}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Payload</h4>
                <div className="bg-gray-50 rounded-md p-3 text-xs">
                  <pre className="whitespace-pre-wrap overflow-x-auto">
                    {formatJson(delivery.payload)}
                  </pre>
                </div>
              </div>

              {delivery.response_body && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Response</h4>
                    <div className="bg-gray-50 rounded-md p-3 text-xs">
                      <pre className="whitespace-pre-wrap overflow-x-auto">
                        {delivery.response_body}
                      </pre>
                    </div>
                  </div>
                </>
              )}

              {delivery.next_retry_at && (
                <>
                  <Separator />
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    Next retry: {new Date(delivery.next_retry_at).toLocaleString()}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
