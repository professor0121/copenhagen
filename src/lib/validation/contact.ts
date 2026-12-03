import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  company: z.string().trim().max(120).optional().default(""),
  inquiryType: z.string().trim().min(1, "Please select an inquiry topic."),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your project.")
    .max(2000),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export interface ContactApiResponse {
  ok: boolean;
  message: string;
}

