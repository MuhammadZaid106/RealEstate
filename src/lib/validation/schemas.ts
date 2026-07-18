import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z.string().trim().email({ message: 'Invalid email address' }),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const tourBookingSchema = z.object({
  name: z.string().trim().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().trim().email({ message: 'Invalid email address' }),
  date: z.string().min(1, { message: 'Please select a date' }),
  message: z.string().trim().optional(),
});

export type TourBookingInput = z.infer<typeof tourBookingSchema>;

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, { message: 'Full name is required' }),
  email: z.string().trim().email({ message: 'Invalid email address' }),
  sharePercent: z.number().min(10).max(100),
  cardNumber: z.string().trim().regex(/^\d{16}$/, { message: 'Card number must be exactly 16 digits' }),
  expiry: z.string().trim().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'Expiry format must be MM/YY' }),
  cvv: z.string().trim().regex(/^\d{3,4}$/, { message: 'CVV must be 3 or 4 digits' }),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
