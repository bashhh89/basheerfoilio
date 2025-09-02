import { anythingLLMClient } from '@/components/ai/anything-llm-client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('=== DEBUGGING ANYTHINGLLM CONNECTION ===');

    // Test authentication
    const authResponse = await anythingLLMClient.checkAuth();

    // Get workspaces
    const workspacesResponse = await anythingLLMClient.getWorkspaces();
    const workspaces = workspacesResponse?.workspaces || [];

    // Test chat if workspace exists
    let chatTest = null;
    if (workspaces.length > 0) {
      try {
        chatTest = await anythingLLMClient.chatWithWorkspace(
          workspaces[0].slug,
          'Test message'
        );
      } catch (error: any) {
        chatTest = { error: error.message };
      }
    }

    return NextResponse.json({
      success: true,
      auth: authResponse,
      workspaces: workspaces.map((w: any) => ({
        name: w.name,
        slug: w.slug
      })),
      chatTest: chatTest,
      config: {
        baseUrl: process.env.ANYTHINGLLM_URL,
        hasApiKey: !!process.env.ANYTHINGLLM_API_KEY
      }
    });

  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      config: {
        baseUrl: process.env.ANYTHINGLLM_URL,
        hasApiKey: !!process.env.ANYTHINGLLM_API_KEY
      }
    }, { status: 500 });
  }
}