export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export interface IEmailService {
  sendEmail(payload: EmailPayload): Promise<{ success: boolean; messageId?: string; error?: string }>;
}

export class MockEmailService implements IEmailService {
  async sendEmail(payload: EmailPayload) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Mock email service is disabled in production. Configure RESEND_API_KEY.');
    }

    console.log(`[MOCK EMAIL SERVICE] Sending email to: ${payload.to}`);
    console.log(`[MOCK EMAIL SERVICE] Subject: ${payload.subject}`);
    return { success: true, messageId: `mock-msg-${Date.now()}` };
  }
}

export class ResendEmailService implements IEmailService {
  private apiKey: string;
  private defaultFrom: string;

  constructor(apiKey?: string, defaultFrom?: string) {
    this.apiKey = apiKey || process.env.RESEND_API_KEY || '';
    this.defaultFrom = defaultFrom || process.env.NOTIFICATION_EMAIL_FROM || '';
  }

  async sendEmail(payload: EmailPayload) {
    if (!this.apiKey || !this.defaultFrom) {
      throw new Error('Email service is not configured. Set RESEND_API_KEY and NOTIFICATION_EMAIL_FROM.');
    }

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          from: this.defaultFrom,
          to: payload.to,
          subject: payload.subject,
          html: payload.html,
          reply_to: payload.replyTo,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to send email via Resend');
      }

      return { success: true, messageId: data.id };
    } catch (error) {
      console.error('ResendEmailService error:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown email error' };
    }
  }
}

const isProduction = process.env.NODE_ENV === 'production';
const hasEmailConfig = Boolean(process.env.RESEND_API_KEY && process.env.NOTIFICATION_EMAIL_FROM);

if (isProduction && !hasEmailConfig) {
  console.warn('Email service is not configured. Lead emails will fail until RESEND_API_KEY and NOTIFICATION_EMAIL_FROM are set.');
}

export const emailService: IEmailService =
  hasEmailConfig ? new ResendEmailService() : new MockEmailService();
