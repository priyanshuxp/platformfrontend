"use client"
import * as React from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { usePlatformPermissions } from "@/modules/platformpermissions/hooks"
import { useAssignRolePermissions, useRolePermissions } from "./hooks"
import type { PlatformRole } from "@/lib/apis/platformrole/platformrole.api"

const label = (value: string) => value.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())

export function RolePermissionsSheet({ role, searchQuery }: { role: PlatformRole | null; searchQuery: string }) {
  const { data: allData, isLoading: allLoading } = usePlatformPermissions()
  const { data: assignedData, isLoading: roleLoading } = useRolePermissions(role?.role_uuid)
  const mutation = useAssignRolePermissions()
  const [selected, setSelected] = React.useState<string[]>([])
  const refs = React.useRef<Record<string, HTMLElement | null>>({})
  const permissions = allData?.data ?? []
  const groups = React.useMemo(() => Object.entries(permissions.reduce<Record<string, typeof permissions>>((map, permission) => { const key = permission.name.split("_")[0] || "OTHER"; (map[key] ??= []).push(permission); return map }, {})).sort(([a], [b]) => a.localeCompare(b)).map(([group, items]) => [group, [...items].sort((a, b) => a.name.localeCompare(b.name))] as const), [permissions])
  React.useEffect(() => setSelected(assignedData?.data.map((item) => item.permission_uuid) ?? []), [assignedData])
  React.useEffect(() => { const query = searchQuery.trim().toLowerCase(); const match = groups.find(([group, items]) => query && (group.toLowerCase().includes(query) || items.some((item) => item.name.toLowerCase().includes(query)))); if (match) refs.current[match[0]]?.scrollIntoView({ behavior: "smooth", block: "nearest" }) }, [groups, searchQuery])
  const toggle = (id: string, name: string, checked: boolean) => { const groupName = name.split("_")[0]; const items = groups.find(([group]) => group === groupName)?.[1] ?? []; const ids = items.map((item) => item.permission_uuid); setSelected((current) => { if (name.endsWith("_MANAGE")) return checked ? [...new Set([...current, ...ids])] : current.filter((item) => !ids.includes(item)); const manageId = items.find((item) => item.name.endsWith("_MANAGE"))?.permission_uuid; return checked ? [...new Set([...current, id])] : current.filter((item) => item !== id && item !== manageId) }) }
  if (!role) return <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">Create a role, then select it to manage its permissions.</div>
  return <section className="rounded-xl border bg-card shadow-sm"><div className="border-b px-6 py-5"><h2 className="font-semibold">Permissions for {role.name}</h2><p className="mt-1 text-sm text-muted-foreground">Use Select all to grant every permission in an area.</p></div><div className="max-h-[620px] overflow-y-auto">{allLoading || roleLoading ? <p className="p-6 text-sm text-muted-foreground">Loading permissions...</p> : groups.map(([group, items]) => { const actionItems = items.filter((item) => !item.name.endsWith("_MANAGE")); const allSelected = items.every((item) => selected.includes(item.permission_uuid)); return <section key={group} ref={(element) => { refs.current[group] = element }} className="grid grid-cols-1 border-b last:border-b-0 lg:grid-cols-[210px_1fr]"><div className="border-b bg-muted/20 px-6 py-5 lg:border-b-0 lg:border-r"><h3 className="font-semibold">{label(group)}</h3><p className="mt-1 text-sm text-muted-foreground">{actionItems.length} permissions</p></div><div className="grid grid-cols-1 gap-x-6 p-4 sm:grid-cols-2 xl:grid-cols-3"><label className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 font-medium hover:bg-muted/60"><Checkbox checked={allSelected} onCheckedChange={(checked) => toggle(items.find((item) => item.name.endsWith("_MANAGE"))?.permission_uuid ?? items[0].permission_uuid, `${group}_MANAGE`, checked === true)} />Select all</label>{actionItems.map((permission) => <label key={permission.permission_uuid} className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/60"><Checkbox checked={selected.includes(permission.permission_uuid)} onCheckedChange={(checked) => toggle(permission.permission_uuid, permission.name, checked === true)} /><span className="text-sm font-medium">{label(permission.name.slice(group.length + 1))}</span></label>)}</div></section>})}</div><div className="flex justify-end border-t px-6 py-4"><Button onClick={() => mutation.mutate({ roleUuid: role.role_uuid, permissionIds: selected }, { onSuccess: () => toast.success("Role permissions updated") })} disabled={mutation.isPending || allLoading || roleLoading}>{mutation.isPending ? "Saving..." : "Save permissions"}</Button></div></section>
}
