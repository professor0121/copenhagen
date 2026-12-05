import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  topic: z.string().trim().max(80).optional().default("all"),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export interface NewsletterApiResponse {
  ok: boolean;
  message: string;
}
