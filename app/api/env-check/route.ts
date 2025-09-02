import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    NODE_ENV: process.env.NODE_ENV,
    ANYTHINGLLM_URL: process.env.ANYTHINGLLM_URL,
    ANYTHINGLLM_API_KEY: process.env.ANYTHINGLLM_API_KEY ?
      `${process.env.ANYTHINGLLM_API_KEY.substring(0, 8)}...${process.env.ANYTHINGLLM_API_KEY.slice(-4)}` :
      'NOT SET',
    timestamp: new Date().toISOString(),
    port: process.env.PORT || 3000
  });
}