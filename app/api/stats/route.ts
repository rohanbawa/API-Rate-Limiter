import { NextResponse } from 'next/server';
import Redis from 'ioredis';

// Connect to the SAME Redis instance as Express
const redis = new Redis({
  host: '127.0.0.1',
  port: 6379,
});

export const dynamic = 'force-dynamic'; // Disable caching so data is real-time

export async function GET() {
  try {
    // Fetch both keys in parallel
    const [total, blocked] = await Promise.all([
      redis.get('global:total_requests'),
      redis.get('global:blocked_requests')
    ]);

    return NextResponse.json({
      total: Number(total) || 0,
      blocked: Number(blocked) || 0,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}