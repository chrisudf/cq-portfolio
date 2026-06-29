import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your name").max(100),
  email: z.string().email("Enter a valid email"),
  projectType: z.string().max(80).optional(),
  budget: z.string().max(80).optional(),
  message: z.string().min(10, "Tell me a bit more about the project").max(4000),
  // Honeypot — real users leave this empty; bots tend to fill it.
  company: z.string().max(100).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
