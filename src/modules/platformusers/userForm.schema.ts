import * as z from "zod"

export const createUserSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  phone: z
    .string()
    .trim()
    .min(10, "Phone must be at least 10 digits")
    .max(15, "Phone must be at most 15 digits"),
  email: z.string().trim().email("Invalid email format"),
  password: z.string().trim().min(5, "Password must be at least 5 characters"),
})

export const updateUserSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  phone: z
    .string()
    .trim()
    .min(10, "Phone must be at least 10 digits")
    .max(15, "Phone must be at most 15 digits"),
  email: z.string().trim().email("Invalid email format"),
  password: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => !value || value.length >= 5,
      "Password must be at least 5 characters"
    ),
})

export type CreateUserFormValues = z.infer<typeof createUserSchema>
export type UpdateUserFormValues = z.infer<typeof updateUserSchema>
