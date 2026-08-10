'use server';

import { leadService } from '../services/LeadService';
import { checkRateLimit } from '@/lib/security/rateLimit';
import { headers } from 'next/headers';

export async function submitQuoteAction(prevState: any, formData: FormData) {
  const headerList = await headers();
  const ip = headerList.get('x-forwarded-for') || headerList.get('x-real-ip') || '127.0.0.1';
  const userAgent = headerList.get('user-agent') || 'Unknown';

  // 1. Rate Limiting Check
  const rateLimit = checkRateLimit(ip, { limit: 5, windowMs: 60 * 1000 });
  if (!rateLimit.allowed) {
    return {
      success: false,
      message: 'Too many submissions from your connection. Please wait a minute before submitting again.',
    };
  }

  // 2. Parse FormData
  const rawInput = {
    fullName: formData.get('fullName'),
    companyName: formData.get('companyName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    location: formData.get('location'),
    service: formData.get('service'),
    slaPreference: formData.get('slaPreference'),
    assetCount: formData.get('assetCount'),
    message: formData.get('message'),
    source: formData.get('source') || 'PUBLIC_WEBSITE_FORM',
  };

  // 3. Delegate to LeadService
  return await leadService.submitLead(rawInput, { ipAddress: ip, userAgent });
}

export async function submitDirectQuoteAction(rawInput: unknown) {
  const headerList = await headers();
  const ip = headerList.get('x-forwarded-for') || headerList.get('x-real-ip') || '127.0.0.1';
  const userAgent = headerList.get('user-agent') || 'Unknown';

  const rateLimit = checkRateLimit(ip, { limit: 5, windowMs: 60 * 1000 });
  if (!rateLimit.allowed) {
    return {
      success: false,
      message: 'Too many requests. Please wait a moment before trying again.',
    };
  }

  return await leadService.submitLead(rawInput, { ipAddress: ip, userAgent });
}
