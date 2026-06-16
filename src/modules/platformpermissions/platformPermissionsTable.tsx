"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Plus, Search, ShieldCheck, Tag } from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  useCreatePermission,
  usePlatformPermissions,
} from "@/modules/platformpermissions/hooks"
import {
  permissionFormSchema,
  type PermissionFormValues,
} from "@/modules/platformpermissions/permissionForm.schema"

function getPermissionModule(name: string) {
  return name.split("_")[0] || "MISC"
}

export function PlatformPermissionsTable() {
  const { data, isLoading, error } = usePlatformPermissions()
  const createPermissionMutation = useCreatePermission()

  const [searchValue, setSearchValue] = React.useState("")
  const [activeModule, setActiveModule] = React.useState<string>("USER")
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const form = useForm<PermissionFormValues>({
    resolver: zodResolver(permissionFormSchema),
    defaultValues: {
      name: "USER_CREATE",
    },
  })

  const permissions = data?.data ?? []

  const groupedPermissions = React.useMemo(() => {
    const filtered = searchValue.trim()
      ? permissions.filter((permission) =>
          permission.name.toLowerCase().includes(searchValue.trim().toLowerCase())
        )
      : permissions

    return filtered.reduce<Record<string, typeof permissions>>((acc, permission) => {
      const moduleName = getPermissionModule(permission.name)
      acc[moduleName] = [...(acc[moduleName] ?? []), permission]
      return acc
    }, {})
  }, [permissions, searchValue])

  const modules = React.useMemo(
    () => Object.keys(groupedPermissions).sort(),
    [groupedPermissions]
  )

  React.useEffect(() => {
    if (!modules.length) {
      setActiveModule("USER")
      return
    }

    if (!modules.includes(activeModule)) {
      setActiveModule(modules[0])
    }
  }, [activeModule, modules])

  const activePermissions = groupedPermissions[activeModule] ?? []

  const handleCreatePermission = (values: PermissionFormValues) => {
    createPermissionMutation.mutate(values, {
      onSuccess: () => {
        toast.success("Permission created successfully")
        form.reset({ name: "USER_CREATE" })
        setSheetOpen(false)
      },
      onError: (mutationError) => {
        toast.error("Failed to create permission", {
          description:
            mutationError instanceof Error
              ? mutationError.message
              : "Unknown error occurred",
        })
      },
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Platform Permissions</h1>
          <p className="text-muted-foreground">
            Browse permissions by module instead of forcing a big generic table.
          </p>
        </div>
        <Button onClick={() => setSheetOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Permission
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="rounded-2xl border bg-background p-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search permissions..."
              className="pl-9"
            />
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <div className="space-y-2">
              {modules.map((moduleName) => (
                <button
                  key={moduleName}
                  type="button"
                  onClick={() => setActiveModule(moduleName)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                    activeModule === moduleName
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium">{moduleName}</p>
                      <p className="text-xs text-muted-foreground">
                        {groupedPermissions[moduleName]?.length ?? 0} permissions
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    {groupedPermissions[moduleName]?.length ?? 0}
                  </Badge>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border bg-background p-4">
          {error ? (
            <Alert variant="destructive">
              <AlertTitle>Unable to load permissions</AlertTitle>
              <AlertDescription>
                {error.message || "Something went wrong while fetching permissions."}
              </AlertDescription>
            </Alert>
          ) : isLoading ? (
            <div className="grid gap-3 md:grid-cols-2">
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-28 w-full" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    Module
                  </p>
                  <h2 className="text-xl font-semibold">
                    {activeModule || "No module selected"}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Focused view for permissions that start with `{activeModule}_`
                  </p>
                </div>
                <Badge variant="outline">{activePermissions.length} items</Badge>
              </div>

              {activePermissions.length ? (
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {activePermissions.map((permission) => (
                    <div
                      key={permission.permission_uuid}
                      className="rounded-xl border bg-muted/20 p-4"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Tag className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium">{permission.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {permission.permission_uuid}
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        {permission.name.replace(`${activeModule}_`, "")}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-48 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
                  No permissions found for this module.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Create permission</SheetTitle>
            <SheetDescription>
              Use uppercase module prefixes like USER_CREATE, ROLE_READ, or
              PRODUCT_MANAGE.
            </SheetDescription>
          </SheetHeader>

          <form
            onSubmit={form.handleSubmit(handleCreatePermission)}
            className="flex h-full flex-col"
          >
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="permission-name">Permission name</FieldLabel>
                  <Input id="permission-name" {...form.register("name")} />
                  <FieldError errors={[form.formState.errors.name]} />
                </Field>
              </FieldGroup>
            </div>
            <SheetFooter className="border-t bg-background">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSheetOpen(false)}
                disabled={createPermissionMutation.isPending}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createPermissionMutation.isPending}>
                {createPermissionMutation.isPending ? "Creating..." : "Create permission"}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  )
}
