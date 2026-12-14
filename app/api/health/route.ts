import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    organization: 'Netaji Vidya Nirman Foundation',
    timestamp: new Date().toISOString(),
  });
}
