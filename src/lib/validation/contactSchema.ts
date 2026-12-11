import { z } from 'zod';

export const ContactFormSchema = z.object({
  name: z.string().min(2, { message: 'Pilot callsign/name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Valid transmission email address required.' }),
  subject: z.string().min(3, { message: 'Mission subject must be at least 3 characters.' }),
  message: z.string().min(10, { message: 'Transmission message must be at least 10 characters.' }),
  honeypot: z.string().max(0, { message: 'Spam detected.' }).optional(),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;
