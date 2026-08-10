import { LeadSchema } from '@/lib/validation/leadSchema';
import { CreateLeadDTO, leadRepository, LeadRepository } from '../repositories/LeadRepository';
import { sanitizeLeadInput } from '@/lib/security/sanitization';
import { emailService, IEmailService } from '@/lib/email/EmailService';
import { Lead } from '@prisma/client';

export interface LeadSubmissionResult {
  success: boolean;
  message: string;
  leadId?: string;
  errors?: Record<string, string[]>;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function safeText(value: string | null | undefined, fallback = 'N/A'): string {
  return escapeHtml(value?.trim() || fallback);
}

export class LeadService {
  constructor(
    private repo: LeadRepository = leadRepository,
    private mailer: IEmailService = emailService
  ) {}

  async submitLead(rawInput: unknown, metadata?: { ipAddress?: string; userAgent?: string }): Promise<LeadSubmissionResult> {
    const validation = LeadSchema.safeParse(rawInput);
    if (!validation.success) {
      const formattedErrors = validation.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check the form errors and try again.',
        errors: formattedErrors as Record<string, string[]>,
      };
    }

    const sanitizedData = sanitizeLeadInput(validation.data);

    try {
      const dto: CreateLeadDTO = {
        ...sanitizedData,
        ipAddress: metadata?.ipAddress,
        userAgent: metadata?.userAgent,
      };

      const createdLead = await this.repo.createLead(dto);

      this.sendLeadNotifications(createdLead).catch((err) => {
        console.error('Failed to dispatch lead notification email:', err);
      });

      return {
        success: true,
        message: 'Thank you! Your IT AMC quote request has been submitted successfully. Our team will review your request and contact you regarding the next steps.',
        leadId: createdLead.id,
      };
    } catch (error) {
      console.error('LeadService submitLead error:', error);
      return {
        success: false,
        message: 'An unexpected database error occurred. Please try again or contact emergency support directly.',
      };
    }
  }

  private async sendLeadNotifications(lead: Lead) {
    const adminEmail = process.env.NOTIFICATION_EMAIL_TO;
    if (!adminEmail) {
      throw new Error('NOTIFICATION_EMAIL_TO is not configured.');
    }

    const companyName = safeText(lead.companyName);
    const fullName = safeText(lead.fullName);
    const email = safeText(lead.email);
    const phone = safeText(lead.phone);
    const location = safeText(lead.location);
    const service = safeText(lead.service);
    const slaPreference = safeText(lead.slaPreference);
    const assetCount = safeText(lead.assetCount, 'Unspecified');
    const message = safeText(lead.message, 'No additional notes specified.');
    const leadId = escapeHtml(lead.id);
    const createdAt = escapeHtml(lead.createdAt.toISOString());

    await this.mailer.sendEmail({
      to: adminEmail,
      subject: `NEW IT AMC Lead: ${lead.companyName} [SLA: ${lead.slaPreference}]`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1E293B;">
          <h2 style="color: #0F172A; border-bottom: 2px solid #38BDF8; padding-bottom: 8px;">New IT AMC Lead Received</h2>
          <p><strong>Company:</strong> ${companyName}</p>
          <p><strong>Contact Person:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Location:</strong> ${location}</p>
          <p><strong>Service Requested:</strong> ${service}</p>
          <p><strong>SLA Target:</strong> ${slaPreference}</p>
          <p><strong>Asset Count:</strong> ${assetCount}</p>
          <p><strong>Requirements Message:</strong></p>
          <blockquote style="background: #F1F5F9; padding: 12px; border-left: 4px solid #0EA5E9;">${message}</blockquote>
          <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
          <p style="font-size: 12px; color: #64748B;">Lead ID: ${leadId} | Timestamp: ${createdAt}</p>
        </div>
      `,
    });

    await this.mailer.sendEmail({
      to: lead.email,
      replyTo: adminEmail,
      subject: `PulseCare AMC Solutions — Quote Request Confirmation (${lead.companyName})`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1E293B; max-width: 600px;">
          <h2 style="color: #0B132B; margin-bottom: 4px;">PulseCare AMC Solutions</h2>
          <p style="color: #64748B; font-size: 14px; margin-top: 0;">Enterprise IT Infrastructure & Maintenance Support</p>
          <p>Dear ${fullName},</p>
          <p>Thank you for contacting PulseCare AMC Solutions. We have received your quote request for <strong>${companyName}</strong>.</p>
          <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #0F172A; font-size: 16px;">Request Details Summary</h3>
            <ul style="padding-left: 20px; line-height: 1.6;">
              <li><strong>Service Scope:</strong> ${service}</li>
              <li><strong>Target SLA Response:</strong> ${slaPreference}</li>
              <li><strong>Reference ID:</strong> ${escapeHtml(lead.id.slice(0, 8).toUpperCase())}</li>
            </ul>
          </div>
          <p>Our IT infrastructure team will review your request and contact you regarding the next steps.</p>
          <p style="margin-top: 24px;">For urgent IT emergencies, please use the emergency support channel provided by your AMC agreement.</p>
          <p style="margin-top: 32px; border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 12px; color: #94A3B8;">PulseCare AMC Solutions — Reliable IT Infrastructure. Uninterrupted Business.<br />This is an automated confirmation email.</p>
        </div>
      `,
    });
  }
}

export const leadService = new LeadService();
