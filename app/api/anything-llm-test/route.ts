import { anythingLLMClient } from '@/components/ai/anything-llm-client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('Testing AnythingLLM connection...');
    
    // Log environment variables for debugging
    console.log('ANYTHINGLLM_URL:', process.env.ANYTHINGLLM_URL);
    console.log('ANYTHINGLLM_API_KEY:', process.env.ANYTHINGLLM_API_KEY ? 'SET' : 'NOT SET');
    
    // Test the connection to AnythingLLM
    console.log('Testing auth endpoint...');
    const authResponse = await anythingLLMClient.checkAuth();
    console.log('Auth response:', authResponse);
    
    console.log('Testing workspaces endpoint...');
    const workspacesResponse = await anythingLLMClient.getWorkspaces();
    console.log('Workspaces response:', workspacesResponse);
    
    return NextResponse.json({
      success: true,
      auth: authResponse,
      workspaces: workspacesResponse,
    });
  } catch (error: any) {
    console.error('AnythingLLM API Error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Failed to connect to AnythingLLM',
      stack: error.stack,
    }, { status: 500 });
  }
}