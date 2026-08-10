import { LeadSchema, LeadInput } from '@/lib/validation/leadSchema';
import { leadRepository, CreateLeadDTO, LeadRepository } from '../repositories/LeadRepository';
import { sanitizeLeadInput } from '@/lib/security/sanitization';
import { emailService, IEmailService } from '@/lib/email/EmailService';
import { Lead } from '@prisma/client';

export interface LeadSubmissionResult {
  success: boolean;
  message: string;
  leadId?: string;
  errors?: Record<string, string[]>;
}

export class LeadService {
  constructor(
    private repo: LeadRepository = leadRepository,
    private mailer: IEmailService = emailService
  ) {}

  async submitLead(rawInput: unknown, metadata?: { ipAddress?: string; userAgent?: string }): Promise<LeadSubmissionResult> {
    // 1. Server-side Zod Schema Validation
    const validation = LeadSchema.safeParse(rawInput);
    if (!validation.success) {
      const formattedErrors = validation.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check the form errors and try again.',
        errors: formattedErrors as Record<string, string[]>,
      };
    }

    // 2. Input Sanitization
    const sanitizedData = sanitizeLeadInput(validation.data);

    // 3. Database Persistence
    try {
      const dto: CreateLeadDTO = {
        ...sanitizedData,
        ipAddress: metadata?.ipAddress,
        userAgent: metadata?.userAgent,
      };

      const createdLead = await this.repo.createLead(dto);

      // 4. Trigger Asynchronous Email Notification
      this.sendLeadNotifications(createdLead).catch((err) => {
        console.error('Failed to dispatch lead notification email:', err);
      });

      return {
        success: true,
        message: 'Thank you! Your IT AMC quote request has been submitted successfully. Our team will respond within your selected SLA target.',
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
    const adminEmail = process.env.NOTIFICATION_EMAIL_TO || 'quotes@pulsecare.com';
    
    // Internal Admin Alert
    await this.mailer.sendEmail({
      to: adminEmail,
      subject: `🚨 NEW IT AMC Lead: ${lead.companyName} [SLA: ${lead.slaPreference}]`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1E293B;">
          <h2 style="color: #0F172A; border-bottom: 2px solid #38BDF8; padding-bottom: 8px;">New IT AMC Lead Received</h2>
          <p><strong>Company:</strong> ${lead.companyName}</p>
          <p><strong>Contact Person:</strong> ${lead.fullName}</p>
          <p><strong>Email:</strong> ${lead.email}</p>
          <p><strong>Phone:</strong> ${lead.phone}</p>
          <p><strong>Location:</strong> ${lead.location || 'N/A'}</p>
          <p><strong>Service Requested:</strong> ${lead.service}</p>
          <p><strong>SLA Target:</strong> ${lead.slaPreference}</p>
          <p><strong>Asset Count:</strong> ${lead.assetCount || 'Unspecified'}</p>
          <p><strong>Requirements Message:</strong></p>
          <blockquote style="background: #F1F5F9; padding: 12px; border-left: 4px solid #0EA5E9;">
            ${lead.message || 'No additional notes specified.'}
          </blockquote>
          <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
          <p style="font-size: 12px; color: #64748B;">Lead ID: ${lead.id} | Timestamp: ${lead.createdAt.toISOString()}</p>
        </div>
      `,
    });

    // Customer Acknowledgment Email
    await this.mailer.sendEmail({
      to: lead.email,
      replyTo: adminEmail,
      subject: `PulseCare AMC Solutions — Quote Request Confirmation (${lead.companyName})`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1E293B; max-width: 600px;">
          <h2 style="color: #0B132B; margin-bottom: 4px;">PulseCare AMC Solutions</h2>
          <p style="color: #64748B; font-size: 14px; margin-top: 0;">Enterprise IT Infrastructure & Maintenance Support</p>
          
          <p>Dear ${lead.fullName},</p>
          <p>Thank you for contacting PulseCare AMC Solutions. We have received your quote request for <strong>${lead.companyName}</strong>.</p>
          
          <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #0F172A; font-size: 16px;">Request Details Summary</h3>
            <ul style="padding-left: 20px; line-height: 1.6;">
              <li><strong>Service Scope:</strong> ${lead.service}</li>
              <li><strong>Target SLA Response:</strong> ${lead.slaPreference}</li>
              <li><strong>Reference ID:</strong> ${lead.id.slice(0, 8).toUpperCase()}</li>
            </ul>
          </div>

          <p>An IT Infrastructure Solutions Specialist has been assigned to evaluate your scope and will contact you within your selected SLA window.</p>
          
          <p style="margin-top: 24px;">For urgent IT emergencies (server offline, core network failure), please call our emergency hotline directly.</p>
          
          <p style="margin-top: 32px; border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 12px; color: #94A3B8;">
            PulseCare AMC Solutions — Reliable IT Infrastructure. Uninterrupted Business.<br />
            This is an automated confirmation email.
          </p>
        </div>
      `,
    });
  }
}

export const leadService = new LeadService();
