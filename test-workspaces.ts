import { AnythingLLMClient } from '@/components/ai/anything-llm-client';

async function testWorkspaces() {
  try {
    console.log('Testing AnythingLLM connection with new API key...');
    
    // Create client with new API key
    const client = new AnythingLLMClient({
      apiKey: '4V4XZ29-90C4KT4-NM9KYC6-MH2ZQZZ'
    });
    
    // Try to directly access the auth endpoint
    console.log('Checking auth status...');
    const response = await fetch(`${client['baseUrl']}/api/auth`, {
      headers: {
        'Authorization': `Bearer ${client['apiKey']}`
      }
    });
    
    console.log('Auth response status:', response.status);
    
    if (response.ok) {
      const authData = await response.json();
      console.log('Auth response:', authData);
    } else {
      const errorText = await response.text();
      console.log('Auth error:', errorText);
    }
    
    console.log('Attempting to get workspaces...');
    const workspaces = await client.getWorkspaces();
    console.log('Workspaces:', workspaces);
  } catch (error) {
    console.error('Error:', error.message);
    if (error instanceof Error && error.stack) {
      console.error('Stack:', error.stack);
    }
  }
}

testWorkspaces();