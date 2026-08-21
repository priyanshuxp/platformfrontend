"use client"

import * as React from "react"
import { format } from "date-fns"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Check, ChevronsUpDown, MoreHorizontal, Plus, Search, Shield } from "lucide-react"
import { toast } from "sonner"

import {
  type PlatformRole,
} from "@/lib/apis/platformrole/platformrole.api"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { useAppSelector } from "@/redux/hooks"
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  useCreateRole,
  useDeleteRole,
  usePlatformRoles,
  useUpdateRole,
} from "@/modules/platformroles/hooks"
import {
  roleFormSchema,
  type RoleFormValues,
} from "@/modules/platformroles/roleForm.schema"
import { RolePermissionsSheet } from "@/modules/platformroles/rolePermissionsSheet"

const PAGE_SIZE_OPTIONS = [5, 10, 20]

function sortRoles(
  roles: PlatformRole[],
  sortBy: "name" | "createdAt" | "updatedAt",
  order: "asc" | "desc"
) {
  const sorted = [...roles].sort((a, b) => {
    const aValue = a[sortBy] ?? ""
    const bValue = b[sortBy] ?? ""

    if (sortBy === "name") {
      return String(aValue).localeCompare(String(bValue))
    }

    return new Date(String(aValue)).getTime() - new Date(String(bValue)).getTime()
  })

  return order === "asc" ? sorted : sorted.reverse()
}

export function PlatformRolesTable() {
  const companyUuid = useAppSelector((state) => state.auth.user?.maincompany_id)
  const { data, isLoading, isFetching, error } = usePlatformRoles(companyUuid)
  const createRoleMutation = useCreateRole()
  const updateRoleMutation = useUpdateRole()
  const deleteRoleMutation = useDeleteRole()

  const [searchValue, setSearchValue] = React.useState("")
  const [debouncedSearch, setDebouncedSearch] = React.useState("")
  const [sortBy, setSortBy] =
    React.useState<"name" | "createdAt" | "updatedAt">("updatedAt")
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc")
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(10)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [editingRole, setEditingRole] = React.useState<PlatformRole | null>(null)
  const [deleteRoleData, setDeleteRoleData] =
    React.useState<PlatformRole | null>(null)
  const [permissionsRole, setPermissionsRole] = React.useState<PlatformRole | null>(null)
  const [roleSearch, setRoleSearch] = React.useState("")
  const [rolePickerOpen, setRolePickerOpen] = React.useState(false)
  const [permissionSearch, setPermissionSearch] = React.useState("")

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: {
      name: "",
    },
  })

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchValue.trim().toLowerCase())
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [searchValue])

  React.useEffect(() => {
    if (!sheetOpen) {
      form.reset({ name: "" })
      setEditingRole(null)
      return
    }

    if (editingRole) {
      form.reset({ name: editingRole.name })
    }
  }, [editingRole, form, sheetOpen])

  const roles = data?.data.data ?? []

  React.useEffect(() => {
    if (!permissionsRole && roles.length) setPermissionsRole(roles[0])
  }, [permissionsRole, roles])

  const filteredRoles = React.useMemo(() => {
    const searched = debouncedSearch
      ? roles.filter((role) => role.name.toLowerCase().includes(debouncedSearch))
      : roles

    return sortRoles(searched, sortBy, sortOrder)
  }, [debouncedSearch, roles, sortBy, sortOrder])

  const totalPages = Math.max(1, Math.ceil(filteredRoles.length / pageSize))

  React.useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const paginatedRoles = React.useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredRoles.slice(start, start + pageSize)
  }, [filteredRoles, page, pageSize])

  const handleSubmit = (values: RoleFormValues) => {
    if (!companyUuid && !editingRole) {
      toast.error("Company information is missing")
      return
    }

    if (editingRole) {
      updateRoleMutation.mutate(
        { roleUuid: editingRole.role_uuid, data: values },
        {
          onSuccess: () => {
            toast.success("Role updated successfully")
            setSheetOpen(false)
          },
          onError: (mutationError) => {
            toast.error("Failed to update role", {
              description:
                mutationError instanceof Error
                  ? mutationError.message
                  : "Unknown error occurred",
            })
          },
        }
      )
      return
    }

    createRoleMutation.mutate(
      {
        ...values,
        maincompany_id: companyUuid!,
      },
      {
        onSuccess: () => {
          toast.success("Role created successfully")
          setSheetOpen(false)
        },
        onError: (mutationError) => {
          toast.error("Failed to create role", {
            description:
              mutationError instanceof Error
                ? mutationError.message
                : "Unknown error occurred",
          })
        },
      }
    )
  }

  const handleDeleteRole = () => {
    if (!deleteRoleData) {
      return
    }

    deleteRoleMutation.mutate(deleteRoleData.role_uuid, {
      onSuccess: () => {
        toast.success(`Role "${deleteRoleData.name}" deleted successfully`)
        setDeleteRoleData(null)
      },
      onError: (mutationError) => {
        toast.error("Failed to delete role", {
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
          <h1 className="text-2xl font-bold tracking-tight">Roles &amp; Permissions</h1>
          <p className="text-muted-foreground">
            Create roles and assign the permissions members need from one place.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingRole(null)
            setSheetOpen(true)
          }}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Role
        </Button>
      </div>

      <section className="space-y-3">
        <div><h2 className="font-semibold">Roles</h2><p className="text-sm text-muted-foreground">Choose a role to manage its permissions.</p></div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Popover open={rolePickerOpen} onOpenChange={setRolePickerOpen}><PopoverTrigger asChild><Button variant="outline" role="combobox" aria-expanded={rolePickerOpen} className="w-full max-w-xl justify-between font-normal">{permissionsRole?.name ?? "Select a role to manage permissions"}<ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" /></Button></PopoverTrigger><PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] max-w-xl p-0"><Command><CommandInput value={roleSearch} onValueChange={setRoleSearch} placeholder="Search roles..." /><CommandList className="max-h-64">{roles.filter((role) => role.name.toLowerCase().includes(roleSearch.toLowerCase())).map((role) => <CommandItem key={role.role_uuid} value={role.name} onSelect={() => { setPermissionsRole(role); setRolePickerOpen(false); setRoleSearch("") }}><Check className={permissionsRole?.role_uuid === role.role_uuid ? "size-4 opacity-100" : "size-4 opacity-0"} />{role.name}</CommandItem>)}<CommandEmpty>No roles found.</CommandEmpty></CommandList></Command></PopoverContent></Popover>
          <div className="relative w-full max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={permissionSearch} onChange={(event) => setPermissionSearch(event.target.value)} placeholder="Search permissions..." className="pl-9" /></div>
        </div>
      </section>

      <RolePermissionsSheet role={permissionsRole} searchQuery={permissionSearch} />

      <div className="flex flex-col gap-4 bg-background lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search roles..."
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="secondary">{filteredRoles.length} roles</Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSortBy("name")
              setSortOrder((prev) => (sortBy === "name" && prev === "asc" ? "desc" : "asc"))
            }}
          >
            Sort by name
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSortBy("updatedAt")
              setSortOrder((prev) =>
                sortBy === "updatedAt" && prev === "desc" ? "asc" : "desc"
              )
            }}
          >
            Sort by updated
          </Button>
        </div>
      </div>

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Unable to load roles</AlertTitle>
          <AlertDescription>
            {error.message || "Something went wrong while fetching roles."}
          </AlertDescription>
        </Alert>
      ) : isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-background">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="w-[60px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedRoles.length ? (
                paginatedRoles.map((role) => (
                  <TableRow key={role.role_uuid}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Shield className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{role.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {role.role_uuid}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {role.createdAt
                        ? format(new Date(role.createdAt), "MMM d, yyyy")
                        : "-"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {role.updatedAt
                        ? format(new Date(role.updatedAt), "MMM d, yyyy")
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => setPermissionsRole(role)}>
                            Manage permissions above
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setEditingRole(role)
                              setSheetOpen(true)
                            }}
                          >
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => setDeleteRoleData(role)}
                            className="text-destructive focus:text-destructive"
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No roles found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-4 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {paginatedRoles.length} of {filteredRoles.length} roles
              {isFetching ? " / refreshing" : ""}
            </p>
            <div className="flex items-center gap-3">
                      <span className="text-sm font-medium whitespace-nowrap">Rows per page</span>
            
              <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline" size="sm" className="min-w-[60px] justify-between">
      {pageSize}
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    {/* <DropdownMenuLabel>Rows per page</DropdownMenuLabel> */}
    <DropdownMenuSeparator />
    {PAGE_SIZE_OPTIONS.map((option) => (
      <DropdownMenuItem
        key={option}
        onClick={() => {
          setPageSize(option)
          setPage(1)
        }}
      >
        {option}
      </DropdownMenuItem>
    ))}
  </DropdownMenuContent>
</DropdownMenu>
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((prev) => prev - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{editingRole ? "Edit role" : "Create role"}</SheetTitle>
            <SheetDescription>
              Keep role names clear and stable so permission mapping stays easy to
              understand.
            </SheetDescription>
          </SheetHeader>

          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex h-full flex-col"
          >
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="role-name">Role name</FieldLabel>
                  <Input id="role-name" {...form.register("name")} />
                  <FieldError errors={[form.formState.errors.name]} />
                </Field>
              </FieldGroup>
            </div>
            <SheetFooter className="border-t bg-background">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSheetOpen(false)}
                disabled={createRoleMutation.isPending || updateRoleMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createRoleMutation.isPending || updateRoleMutation.isPending}
              >
                {createRoleMutation.isPending || updateRoleMutation.isPending
                  ? "Saving..."
                  : editingRole
                    ? "Save changes"
                    : "Create role"}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      <AlertDialog
        open={!!deleteRoleData}
        onOpenChange={() => setDeleteRoleData(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this role?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <strong>{deleteRoleData?.name}</strong>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteRole}
              disabled={deleteRoleMutation.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteRoleMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
