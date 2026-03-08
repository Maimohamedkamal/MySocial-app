import { z } from "zod";

export const RegisterSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((date) => new Date(date) <= new Date(), {
      message: "Date of birth cannot be in the future",
    }),
  
  gender: z.enum(['male','female'],'select gender'),

  password: z.string().min(8, "Password must be at least 8 characters"),
  rePassword: z.string(),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"],
});

export type RegisterType = z.infer<typeof RegisterSchema>;