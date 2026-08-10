import { NextRequest, NextResponse } from 'next/server';
import { leadService } from '@/server/services/LeadService';
import { checkRateLimit } from '@/lib/security/rateLimit';

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '127.0.0.1';
    const userAgent = req.headers.get('user-agent') || 'Unknown';

    // Rate limiting (5 requests per minute per IP)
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
