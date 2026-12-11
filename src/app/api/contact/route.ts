import { NextRequest, NextResponse } from 'next/server';
import { ContactFormSchema } from '@/lib/validation/contactSchema';

// In-memory rate limiting map (IP -> timestamps array)
const rateLimitMap = new Map<string, number[]>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'anonymous';
    const now = Date.now();
    const windowMs = 60 * 1000; // 1 minute
    const maxRequests = 5;

    const timestamps = (rateLimitMap.get(ip) || []).filter((time) => now - time < windowMs);
    if (timestamps.length >= maxRequests) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded. Please wait 60 seconds before sending another transmission.',
        },
        { status: 429 }
      );
    }
    timestamps.push(now);
    rateLimitMap.set(ip, timestamps);

    const body = await req.json();
    const parsed = ContactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid transmission parameters',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.honeypot && parsed.data.honeypot.length > 0) {
      return NextResponse.json({ success: true, transmissionId: 'DROP-SPAM' });
    }

    const { name, email, subject, message } = parsed.data;

    // Optional: If RESEND_API_KEY or SMTP is configured in environment:
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      // Could send via Resend API
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Commander OS <transmissions@commander-os.space>',
            to: process.env.CONTACT_EMAIL || 'harsh@commander-os.space',
            subject: `[COMMANDER OS TRANSMISSION] ${subject} from ${name}`,
            text: `From: ${name} (${email})\nSubject: ${subject}\n\n${message}`,
          }),
        });
      } catch (err) {
        console.error('Email provider error:', err);
      }
    }

    const transmissionId = `TX-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      message: 'Subspace transmission broadcast received successfully.',
      transmissionId,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Transmission route error:', error);
    return NextResponse.json(
      { error: 'Subspace transmission relay failure. Please retry or use mailto link.' },
      { status: 500 }
    );
  }
}
