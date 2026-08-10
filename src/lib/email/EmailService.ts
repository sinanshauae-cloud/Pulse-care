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
    console.log(`[MOCK EMAIL SERVICE] Sending email to: ${payload.to}`);
    console.log(`[MOCK EMAIL SERVICE] Subject: ${payload.subject}`);
    console.log(`[MOCK EMAIL SERVICE] Body:\n${payload.html}`);
    return { success: true, messageId: `mock-msg-${Date.now()}` };
  }
}

export class ResendEmailService implements IEmailService {
  private apiKey: string;
  private defaultFrom: string;

  constructor(apiKey?: string, defaultFrom?: string) {
    this.apiKey = apiKey || process.env.RESEND_API_KEY || '';
    this.defaultFrom = defaultFrom || process.env.NOTIFICATION_EMAIL_FROM || 'PulseCare AMC <no-reply@pulsecare.com>';
  }

  async sendEmail(payload: EmailPayload) {
    if (!this.apiKey || this.apiKey.startsWith('re_mock_')) {
      // Fallback to mock service when API key is not configured for production
      return new MockEmailService().sendEmail(payload);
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

// Global factory instance for dependency injection
export const emailService: IEmailService =
  process.env.RESEND_API_KEY && !process.env.RESEND_API_KEY.startsWith('re_mock_')
    ? new ResendEmailService()
    : new MockEmailService();
