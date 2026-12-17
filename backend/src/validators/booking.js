import { z } from 'zod';

export const createBookingSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(32),
  email: z.string().trim().email().max(160).optional().or(z.literal('')),
  service: z.string().trim().min(2).max(120),
  message: z.string().trim().min(2).max(2000),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  preferredContact: z.enum(['Phone', 'Email']),
  consentGiven: z.literal(true),
});
