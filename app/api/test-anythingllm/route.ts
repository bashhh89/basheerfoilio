import { NextRequest, NextResponse } from 'next/server';
import { AnythingLLMClient } from '@/components/ai/anything-llm-client';

export async function GET() {
  try {
    const client = new AnythingLLMClient();
    
    // Test authentication
    const auth = await client.checkAuth();
    
    // Test workspace retrieval
    const workspaces = await client.getWorkspaces();
    
    return NextResponse.json({
      success: true,
      message: 'Successfully connected to AnythingLLM',
      auth,
      workspaces: workspaces || [],
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('AnythingLLM connection test failed:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to connect to AnythingLLM',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, workspaceSlug } = await request.json();
    
    if (!message) {
      return NextResponse.json({
        success: false,
        message: 'Message is required',
        timestamp: new Date().toISOString()
      }, { status: 400 });
    }
    
    const client = new AnythingLLMClient();
    
    // Test chat functionality
    const response = await client.sendMessage(message, workspaceSlug);
    
    return NextResponse.json({
      success: true,
      message: 'Chat test successful',
      response,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('AnythingLLM chat test failed:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to test chat functionality',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}