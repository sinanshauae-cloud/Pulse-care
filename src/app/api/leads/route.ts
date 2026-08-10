import { NextRequest, NextResponse } from 'next/server';
import { leadService } from '@/server/services/LeadService';
import { checkRateLimit } from '@/lib/security/rateLimit';

function getClientIp(req: NextRequest): string {
  // Vercel/Cloudflare-style deployments should provide the connecting IP in
  // the platform header. Only fall back to the first forwarded address when
  // running behind a trusted reverse proxy.
  return (
    req.headers.get('x-real-ip') ||
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const userAgent = req.headers.get('user-agent') || 'Unknown';

    const rateLimit = checkRateLimit(`api_leads_${ip}`, { limit: 5, windowMs: 60 * 1000 });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded. Please wait a minute before sending another request.',
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = await leadService.submitLead(body, { ipAddress: ip, userAgent });

    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('API /api/leads POST error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error while processing quote request.',
      },
      { status: 500 }
    );
  }
}
