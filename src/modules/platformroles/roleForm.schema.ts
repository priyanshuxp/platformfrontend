import * as z from "zod"

export const roleFormSchema = z.object({
  name: z.string().trim().min(2, "Role name must be at least 2 characters"),
})

export type RoleFormValues = z.infer<typeof roleFormSchema>
