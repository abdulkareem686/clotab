import { z } from "zod";

import { serviceSlugs } from "@/data/services";

export const timelineOptions = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Later than 6 months",
  "Not sure yet",
] as const;

/** Remove control characters and collapse whitespace before validation. */
export function sanitiseText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

const isKnownService = (value: string) =>
  value === "not-sure" || serviceSlugs.includes(value);

export const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name.")
    .max(60, "That name is too long."),
  lastName: z
    .string()
    .trim()
    .min(2, "Please enter your last name.")
    .max(60, "That name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(160, "That email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone number we can reach you on.")
    .max(30, "That phone number is too long.")
    .regex(/^[+()\d\s.-]+$/, "Use digits, spaces, +, - or parentheses only."),
  service: z
    .string()
    .max(80)
    .refine(isKnownService, "Please choose a service from the list.")
    .optional(),
  timeline: z.enum(timelineOptions).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more — at least 20 characters.")
    .max(2000, "Please keep your message under 2000 characters."),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you are happy for us to reply." }),
  }),
  /** Honeypot: real users never fill this hidden field. */
  companyWebsite: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<keyof ContactInput | "form", string>>;

/** Flatten a Zod error into the field-name → message map the form renders. */
export function fieldErrorsFrom(error: z.ZodError<ContactInput>): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof ContactInput] = issue.message;
    }
  }
  return errors;
}
