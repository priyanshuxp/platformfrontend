"use client"

import * as React from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { usePlatformPermissions } from "@/modules/platformpermissions/hooks"
import { useEffectiveUserPermissions, useOverrideUserPermissions, useUserPermissionOverrides } from "./hooks/useUserAccess"
import type { User } from "./types/platformuser"

export function UserPermissionsSheet({ user, open, onOpenChange }: { user: User | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  const { data: permissionsData } = usePlatformPermissions()
  const { data: effectiveData, isLoading } = useEffectiveUserPermissions(user?.maincompanyuser_uuid)
  const { data: overridesData } = useUserPermissionOverrides(user?.maincompanyuser_uuid)
  const mutation = useOverrideUserPermissions()
  const [allowed, setAllowed] = React.useState<Record<string, boolean>>({})
  const permissions = permissionsData?.data ?? []
  const overrides = new Set(overridesData?.data.map((item) => item.permission) ?? [])

  React.useEffect(() => {
    if (!open) return
    setAllowed(Object.fromEntries((effectiveData?.data ?? []).map((item) => [item.permission, item.allowed])))
  }, [effectiveData, open])

  const save = () => {
    if (!user) return
    mutation.mutate({ userUuid: user.maincompanyuser_uuid, permissions: permissions.map((permission) => ({ permissionId: permission.permission_uuid, allowed: allowed[permission.name] ?? false })) }, {
      onSuccess: () => { toast.success("Custom user access updated"); onOpenChange(false) },
      onError: (error) => toast.error("Could not update custom access", { description: error instanceof Error ? error.message : "Unknown error occurred" }),
    })
  }

  return <Sheet open={open} onOpenChange={onOpenChange}><SheetContent side="right" className="w-full sm:max-w-xl"><SheetHeader><SheetTitle>Custom access for {user?.name}</SheetTitle><SheetDescription>These switches override the role for this user only. Other users with the same role are unchanged.</SheetDescription></SheetHeader><div className="flex-1 space-y-2 overflow-y-auto px-6 py-4">{isLoading ? <p className="text-sm text-muted-foreground">Loading permissions...</p> : permissions.map((permission) => <label key={permission.permission_uuid} className="flex cursor-pointer items-center gap-3 rounded-lg border p-3"><Checkbox checked={allowed[permission.name] ?? false} onCheckedChange={(checked) => setAllowed((current) => ({ ...current, [permission.name]: checked === true }))} /><span className="flex-1 font-medium">{permission.name}</span>{overrides.has(permission.name) && <span className="text-xs text-muted-foreground">Custom</span>}</label>)}</div><SheetFooter className="border-t bg-background"><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={save} disabled={mutation.isPending || isLoading}>{mutation.isPending ? "Saving..." : "Save custom access"}</Button></SheetFooter></SheetContent></Sheet>
}
