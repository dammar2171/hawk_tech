import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Enter a valid email").max(150),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  service: z.string().trim().min(1, "Select a service").max(100),
  message: z.string().trim().min(10, "Message is too short").max(2000),
  // Honeypot: accept any value so bots are not tipped off, then silently drop
  // it in the handler (a filled field means the submission is automated).
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;