import { anythingLLMClient } from '@/components/ai/anything-llm-client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Test the connection to AnythingLLM
    const authResponse = await anythingLLMClient.checkAuth();
    const workspacesResponse = await anythingLLMClient.getWorkspaces();
    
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
    }, { status: 500 });
  }
}