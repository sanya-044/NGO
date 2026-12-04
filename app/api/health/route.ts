import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    organization: 'Netaji Subhash Chandra Bose Welfare Foundation',
    timestamp: new Date().toISOString(),
  });
}
