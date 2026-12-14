import { z } from "zod";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9]{7,15}$/;

export const contactSchema = z
  .string()
  .trim()
  .min(1, "Email or phone number is required")
  .refine(
    (v) => EMAIL.test(v) || PHONE.test(v.replace(/[\s-]/g, "")),
    "Enter a valid email or phone number",
  );

export const signUpSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  contact: contactSchema,
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  contact: contactSchema,
  password: z.string().min(1, "Password is required"),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
export type LoginValues = z.infer<typeof loginSchema>;

export const billingSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  companyName: z.string().trim().optional(),
  streetAddress: z.string().trim().min(5, "Street address is required"),
  apartment: z.string().trim().optional(),
  city: z.string().trim().min(2, "Town/City is required"),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => PHONE.test(v.replace(/[\s-]/g, "")),
      "Enter a valid phone number",
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .regex(EMAIL, "Enter a valid email address"),
});

export type BillingValues = z.infer<typeof billingSchema>;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Your name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Your email is required")
    .regex(EMAIL, "Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => PHONE.test(v.replace(/[\s-]/g, "")),
      "Enter a valid phone number",
    ),
  message: z.string().trim().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const profileSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .refine((v) => v === "" || EMAIL.test(v), "Enter a valid email address"),
    address: z.string().trim().optional(),
    currentPassword: z.string().optional(),
    newPassword: z.string().optional(),
    confirmPassword: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (!v.newPassword) return;
    if (!v.currentPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["currentPassword"],
        message: "Enter your current password",
      });
    }
    if (v.newPassword.length < 6) {
      ctx.addIssue({
        code: "custom",
        path: ["newPassword"],
        message: "Password must be at least 6 characters",
      });
    }
    if (v.newPassword !== v.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
  });

export type ProfileValues = z.infer<typeof profileSchema>;