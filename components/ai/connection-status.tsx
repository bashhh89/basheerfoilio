'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';

interface ConnectionStatus {
  connected: boolean;
  message: string;
  auth?: any;
  workspaces?: any[];
  error?: string;
}

export function ConnectionStatus() {
  const [status, setStatus] = useState<ConnectionStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const checkConnection = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/test-anythingllm');
      const data = await response.json();
      
      setStatus({
        connected: data.success,
        message: data.message,
        auth: data.auth,
        workspaces: data.workspaces,
        error: data.error
      });
      
      setLastChecked(new Date());
    } catch (error) {
      setStatus({
        connected: false,
        message: 'Failed to check connection',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkConnection();
  }, []);

  const getStatusIcon = () => {
    if (loading) return <RefreshCw className="h-4 w-4 animate-spin" />;
    if (status?.connected) return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    return <XCircle className="h-4 w-4 text-red-500" />;
  };

  const getStatusColor = () => {
    if (loading) return 'bg-gray-100 text-gray-800';
    if (status?.connected) return 'bg-green-100 text-green-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>AnythingLLM Connection Status</span>
          <Badge className={getStatusColor()}>
            {getStatusIcon()}
            <span className="ml-1">
              {loading ? 'Checking...' : status?.connected ? 'Connected' : 'Disconnected'}
            </span>
          </Badge>
        </CardTitle>
        <CardDescription>
          Monitor the connection to your AnythingLLM instance
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {status?.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{status.error}</AlertDescription>
            </Alert>
          )}

          {status?.connected && status.workspaces && (
            <div className="space-y-2">
              <h4 className="font-medium">Workspaces Found:</h4>
              <div className="grid gap-2">
                {status.workspaces.map((workspace: any) => (
                  <div key={workspace.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="font-medium">{workspace.name}</span>
                    <Badge variant="outline">{workspace.documents} docs</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              {lastChecked && `Last checked: ${lastChecked.toLocaleTimeString()}`}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={checkConnection}
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(process.env.NEXT_PUBLIC_ANYTHINGLLM_URL || 'https://ahmad-gado.w5oak9.easypanel.host', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Open AnythingLLM
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}