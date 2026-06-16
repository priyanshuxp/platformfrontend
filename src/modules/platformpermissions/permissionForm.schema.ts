import * as z from "zod"

export const permissionFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Permission name must be at least 3 characters")
    .regex(
      /^[A-Z]+_[A-Z_]+$/,
      "Use format like USER_CREATE or ROLE_READ"
    ),
})

export type PermissionFormValues = z.infer<typeof permissionFormSchema>
