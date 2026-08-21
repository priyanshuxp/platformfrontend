"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { useCreateUser } from "@/modules/platformusers/hooks/useCreateuser"
import { useUpdateUser } from "@/modules/platformusers/hooks/useUpdateuser"
import { useAssignUserRole } from "@/modules/platformusers/hooks/useUserAccess"
import { usePlatformRoles } from "@/modules/platformroles/hooks"
import type { User } from "@/modules/platformusers/types/platformuser"
import {
  createUserSchema,
  updateUserSchema,
  type CreateUserFormValues,
  type UpdateUserFormValues,
} from "@/modules/platformusers/userForm.schema"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPermissionsSheet } from "@/modules/platformusers/userPermissionsSheet"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

interface UserFormSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: "create" | "edit"
  user?: User | null
  companyUuid?: string
}

export function UserFormSheet({
  open,
  onOpenChange,
  mode,
  user,
  companyUuid,
}: UserFormSheetProps) {
  const isEditMode = mode === "edit"
  const createUserMutation = useCreateUser()
  const updateUserMutation = useUpdateUser()
  const assignRoleMutation = useAssignUserRole()
  const { data: rolesData, isLoading: rolesLoading } = usePlatformRoles(companyUuid)
  const [roleId, setRoleId] = React.useState<string | undefined>()
  const [permissionsOpen, setPermissionsOpen] = React.useState(false)
  const roles = rolesData?.data.data ?? []

  const createForm = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
    },
  })

  const updateForm = useForm<UpdateUserFormValues>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
    },
  })

  React.useEffect(() => {
    if (!open) {
      return
    }

    if (isEditMode && user) {
      updateForm.reset({
        name: user.name,
        phone: user.phone ?? "",
        email: user.email,
        password: "",
      })
      setRoleId(user.role_id ?? undefined)
      return
    }

    createForm.reset({
      name: "",
      phone: "",
      email: "",
      password: "",
    })
    setRoleId(undefined)
  }, [createForm, isEditMode, open, updateForm, user])

  const isSubmitting =
    createUserMutation.isPending || updateUserMutation.isPending || assignRoleMutation.isPending

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen && isSubmitting) {
      return
    }

    onOpenChange(nextOpen)
  }

  const onCreateSubmit = (values: CreateUserFormValues) => {
    if (!companyUuid) {
      toast.error("Company information is missing")
      return
    }

    createUserMutation.mutate(
      {
        ...values,
        maincompany_id: companyUuid,
      },
      {
        onSuccess: () => {
          toast.success("User created successfully")
          createForm.reset()
          onOpenChange(false)
        },
        onError: (error) => {
          toast.error("Failed to create user", {
            description:
              error instanceof Error ? error.message : "Unknown error occurred",
          })
        },
      }
    )
  }

  const onUpdateSubmit = (values: UpdateUserFormValues) => {
    if (!user) {
      return
    }

    updateUserMutation.mutate(
      {
        userUuid: user.maincompanyuser_uuid,
        data: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          password: values.password?.trim() ? values.password.trim() : undefined,
        },
      },
      {
        onSuccess: () => {
          const finish = () => {
            toast.success("User updated successfully")
            onOpenChange(false)
          }
          if (roleId && roleId !== user.role_id) {
            assignRoleMutation.mutate(
              { userUuid: user.maincompanyuser_uuid, roleId },
              {
                onSuccess: finish,
                onError: (error) => toast.error("User details saved, but role could not be assigned", { description: error instanceof Error ? error.message : "Unknown error occurred" }),
              }
            )
          } else {
            finish()
          }
          updateForm.reset({
            ...values,
            password: "",
          })
        },
        onError: (error) => {
          toast.error("Failed to update user", {
            description:
              error instanceof Error ? error.message : "Unknown error occurred",
          })
        },
      }
    )
  }

  const form = isEditMode ? updateForm : createForm
  const title = isEditMode ? "Edit user" : "Create user"
  const description = isEditMode
    ? "Update the user details. Leave password empty if you do not want to change it."
    : "Add a new platform user. This sheet submits directly to the register endpoint."

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent side="right" className="w-full sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>

        <form
          onSubmit={form.handleSubmit(
            isEditMode
              ? (values) => onUpdateSubmit(values as UpdateUserFormValues)
              : (values) => onCreateSubmit(values as CreateUserFormValues)
          )}
          className="flex h-full flex-col"
        >
          <div className="flex-1 space-y-6 overflow-y-auto px-6 pb-6">
            {isEditMode && user && (
              <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
                <p>
                  Status: <span className="font-medium text-foreground">{user.isActive ? "Active" : "Inactive"}</span>
                </p>
                <p>
                  Role: <span className="font-medium text-foreground">{user.role?.name ?? "No role assigned"}</span>
                </p>
              </div>
            )}

            <FieldGroup>
              {isEditMode && (
                <Field>
                  <FieldLabel>User role</FieldLabel>
                  <Select value={roleId} onValueChange={setRoleId} disabled={rolesLoading || isSubmitting}>
                    <SelectTrigger className="w-full"><SelectValue placeholder={rolesLoading ? "Loading roles..." : "Choose a role"} /></SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => <SelectItem key={role.role_uuid} value={role.role_uuid}>{role.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Choose a role here to assign or change access without leaving the user record.</p>
                  {user && <Button type="button" variant="outline" className="mt-2" onClick={() => setPermissionsOpen(true)}>Manage custom permissions</Button>}
                </Field>
              )}
              <Field>
                <FieldLabel htmlFor="user-name">Name</FieldLabel>
                <Input id="user-name" {...form.register("name")} />
                <FieldError errors={[form.formState.errors.name]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="user-phone">Phone</FieldLabel>
                <Input id="user-phone" {...form.register("phone")} />
                <FieldError errors={[form.formState.errors.phone]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="user-email">Email</FieldLabel>
                <Input id="user-email" type="email" {...form.register("email")} />
                <FieldError errors={[form.formState.errors.email]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="user-password">
                  {isEditMode ? "Password (optional)" : "Password"}
                </FieldLabel>
                <Input
                  id="user-password"
                  type="password"
                  autoComplete={isEditMode ? "new-password" : "off"}
                  {...form.register("password")}
                />
                <FieldError errors={[form.formState.errors.password]} />
              </Field>
            </FieldGroup>
          </div>

          <SheetFooter className="border-t bg-background">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || (!companyUuid && !isEditMode)}>
              {isSubmitting
                ? isEditMode
                  ? "Saving..."
                  : "Creating..."
                : isEditMode
                  ? "Save changes"
                  : "Create user"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
      <UserPermissionsSheet user={user ?? null} open={permissionsOpen} onOpenChange={setPermissionsOpen} />
    </Sheet>
  )
}
