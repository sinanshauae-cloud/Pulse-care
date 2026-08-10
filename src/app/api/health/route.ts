import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  let dbStatus = 'disconnected';
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'connected';
  } catch (err) {
    dbStatus = `degraded: ${err instanceof Error ? err.message : 'Unknown'}`;
  }

  return NextResponse.json({
    status: 'ok',
    service: 'PulseCare AMC Solutions',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    database: dbStatus,
  });
}
