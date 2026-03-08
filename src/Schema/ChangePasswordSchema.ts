import { z } from "zod";

export const ChangePasswordSchema = z.object({

  password: z.string().min(8, "Password must be at least 8 characters"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
 
});

export type ChangePasswordType = z.infer<typeof ChangePasswordSchema>;