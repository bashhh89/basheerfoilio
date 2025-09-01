import { NextResponse } from 'next/server';

export async function GET() {
  const url = process.env.ANYTHINGLLM_URL;
  const apiKey = process.env.ANYTHINGLLM_API_KEY;
  
  return NextResponse.json({
    ANYTHINGLLM_URL: url,
    ANYTHINGLLM_API_KEY: apiKey ? `${apiKey.substring(0, 5)}...${apiKey.substring(apiKey.length - 5)}` : null,
    message: "Environment variables loaded"
  });
}