'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from '@/contexts/auth-context';
import { AuthService } from '@/services/auth-service';
import { UserCreationTest } from '@/components/test/user-creation-test';

export default function TestAuthPage() {
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');
  const [multiUserMode, setMultiUserMode] = useState<boolean | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      testConnection();
    }
  }, [isAuthenticated]);

  const testConnection = async () => {
    try {
      setConnectionStatus('checking');
      setError(null);
      
      // Test connection
      const isConnected = await AuthService.validateConnection();
      setConnectionStatus(isConnected ? 'connected' : 'disconnected');
      
      if (isConnected) {
        // Check multi-user mode
        const isMultiUser = await AuthService.checkMultiUserMode();
        setMultiUserMode(isMultiUser);
        
        if (isMultiUser) {
          // Fetch users if in multi-user mode
          const usersData = await AuthService.getUsers();
          setUsers(usersData);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to test connection');
      setConnectionStatus('disconnected');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-12">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>
              Please log in to access this page
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              You need to be logged in to test the AnythingLLM integration.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">AnythingLLM Integration Test</h1>
          <p className="text-muted-foreground mt-2">
            Test the connection and user management features
          </p>
        </div>

        {error && (
          <Card>
            <CardHeader>
              <CardTitle className="text-red-500">Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-500">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Connection Status */}
        <Card>
          <CardHeader>
            <CardTitle>Connection Status</CardTitle>
            <CardDescription>
              Status of your connection to the AnythingLLM API
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${connectionStatus === 'connected' ? 'bg-green-500' : connectionStatus === 'disconnected' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                <div>
                  <p className="font-medium">
                    {connectionStatus === 'checking' && 'Checking connection...'}
                    {connectionStatus === 'connected' && 'Connected to AnythingLLM'}
                    {connectionStatus === 'disconnected' && 'Disconnected from AnythingLLM'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {connectionStatus === 'connected' && 'API key is valid and service is accessible'}
                    {connectionStatus === 'disconnected' && 'Check your API key and network connection'}
                    {connectionStatus === 'checking' && 'Verifying authentication...'}
                  </p>
                </div>
              </div>
              <Button onClick={testConnection} disabled={connectionStatus === 'checking'}>
                {connectionStatus === 'checking' ? 'Testing...' : 'Test Connection'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Multi-User Mode */}
        {connectionStatus === 'connected' && (
          <Card>
            <CardHeader>
              <CardTitle>Multi-User Mode</CardTitle>
              <CardDescription>
                Check if AnythingLLM is configured for multiple users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {multiUserMode === null && 'Checking...'}
                    {multiUserMode === true && 'Multi-User Mode Enabled'}
                    {multiUserMode === false && 'Multi-User Mode Disabled'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {multiUserMode === null && 'Determining multi-user configuration...'}
                    {multiUserMode === true && 'User management features are available'}
                    {multiUserMode === false && 'Enable multi-user mode to manage users'}
                  </p>
                </div>
                {multiUserMode === false && (
                  <Button variant="outline" disabled>
                    Enable Multi-User Mode
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* User Creation Test */}
        {connectionStatus === 'connected' && multiUserMode === true && (
          <UserCreationTest />
        )}

        {/* Users List */}
        {connectionStatus === 'connected' && multiUserMode === true && (
          <Card>
            <CardHeader>
              <CardTitle>Users</CardTitle>
              <CardDescription>
                Users in your AnythingLLM instance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {users.length > 0 ? (
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{user.username}</p>
                        <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>
                          Edit
                        </Button>
                        <Button variant="destructive" size="sm" disabled>
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No users found</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}