import { anythingLLMClient } from '@/components/ai/anything-llm-client';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { username, password, role } = await request.json();
    
    if (!username || !password) {
      return NextResponse.json({
        success: false,
        error: 'Username and password are required',
      }, { status: 400 });
    }
    
    // Create user
    const response = await anythingLLMClient.createUser(username, password, role || 'default');
    
    return NextResponse.json({
      success: true,
      user: response,
    });
  } catch (error: any) {
    console.error('User creation error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Failed to create user',
    }, { status: 500 });
  }
}