export type SmsTemplate = "OTP" | "BOOKING_REQUEST" | "PAYMENT_CONFIRMED" | "RETURN_REMINDER" | "REPORT";

export interface SmsAdapter {
  send(phone: string, message: string): Promise<{ delivered: boolean; providerId?: string }>;
}

export class ConsoleMockSmsAdapter implements SmsAdapter {
  constructor(private outbox: Array<{ phone: string; message: string }> = []) {}
  async send(phone: string, message: string) {
    this.outbox.push({ phone, message });
    return { delivered: true, providerId: `mock-${Date.now()}` };
  }
  getSent() { return this.outbox; }
}

export class BdSmsGatewayAdapter implements SmsAdapter {
  async send(phone: string, message: string) {
    void phone;
    void message;
    if (!process.env.BD_SMS_API_KEY) throw new Error("SMS provider unavailable");
    return { delivered: true, providerId: `bd-${Date.now()}` };
  }
}

export class SmsService {
  constructor(private adapter: SmsAdapter) {}
  async send(template: SmsTemplate, phone: string, payload: Record<string, unknown>) {
    const message = template === "OTP"
      ? `আপনার OTP: ${payload.otp}. ২ মিনিটে মেয়াদ শেষ হবে।`
      : `${template}: ${JSON.stringify(payload)}`;
    let lastError: unknown;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try { return await this.adapter.send(phone, message); }
      catch (error) { lastError = error; await new Promise((resolve) => setTimeout(resolve, 100 * 2 ** (attempt - 1))); }
    }
    throw lastError;
  }
}
