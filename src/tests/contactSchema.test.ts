import { describe, it, expect } from 'vitest';
import { ContactFormSchema } from '@/lib/validation/contactSchema';

describe('Contact Form Validation', () => {
  it('accepts valid contact submission data', () => {
    const validData = {
      name: 'Pilot Cooper',
      email: 'cooper@endurance.space',
      subject: 'Interstellar Expedition Inquiry',
      message: 'Greetings Commander, we require your engineering expertise on our deep space mission.',
    };

    const result = ContactFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects invalid email address', () => {
    const invalidData = {
      name: 'Pilot Cooper',
      email: 'not-an-email',
      subject: 'Inquiry',
      message: 'Short message test',
    };

    const result = ContactFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toBeDefined();
    }
  });

  it('rejects bot submission when honeypot field is filled', () => {
    const botData = {
      name: 'Spam Bot',
      email: 'bot@spam.com',
      subject: 'Crypto spam',
      message: 'Buy our tokens right now today',
      honeypot: 'hidden bot text',
    };

    const result = ContactFormSchema.safeParse(botData);
    expect(result.success).toBe(false);
  });
});
