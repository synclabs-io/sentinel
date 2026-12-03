import { z } from "zod";

export const RegisterSchema = z.object({
    username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters long")
    .max(25, "Username must not exceed 25 characters"),

    password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(255, "Password must not exceed 255 characters"),
});

export type RegisterTypeSchema = z.infer<typeof RegisterSchema>;