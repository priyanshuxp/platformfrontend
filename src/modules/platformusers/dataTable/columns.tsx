"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { format } from "date-fns"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DataTableColumnHeader } from "./columnHeader"
import { User } from "../types/platformuser"

interface ColumnOptions {
  onSort: (columnId: string, direction: "asc" | "desc" | null) => void
  onHide: (columnId: string) => void
  onTogglePin: (columnId: string) => void
  pinnedColumns: string[]
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export const createColumns = ({
  onSort,
  onHide,
  onTogglePin,
  pinnedColumns,
  onEdit,
  onDelete,
}: ColumnOptions): ColumnDef<User>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    size: 40,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Name"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("name")}
      />
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string
      return (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="space-y-0.5">
            <p className="font-medium">{name}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.role?.name ?? "No role assigned"}
            </p>
          </div>
        </div>
      )
    },
    size: 220,
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Email"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("email")}
      />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.getValue("email")}</span>
    ),
    size: 240,
  },
  {
    accessorKey: "phone",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Phone"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("phone")}
      />
    ),
    cell: ({ row }) => (
      <span className="font-mono text-sm">{row.original.phone || "-"}</span>
    ),
    size: 150,
  },
  {
    id: "role",
    accessorFn: (row) => row.role?.name ?? "No role",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Role"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("role")}
      />
    ),
    cell: ({ row }) => {
      const roleName = row.original.role?.name
      return roleName ? (
        <Badge variant="secondary" className="font-normal">
          {roleName}
        </Badge>
      ) : (
        <Badge variant="outline" className="font-normal text-muted-foreground">
          No Role
        </Badge>
      )
    },
    size: 140,
  },
  {
    accessorKey: "isActive",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Status"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("isActive")}
      />
    ),
    cell: ({ row }) =>
      row.original.isActive ? (
        <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/10">
          Active
        </Badge>
      ) : (
        <Badge variant="secondary" className="text-muted-foreground">
          Inactive
        </Badge>
      ),
    size: 120,
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Created At"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("createdAt")}
      />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {format(new Date(row.original.createdAt), "MMM d, yyyy")}
      </span>
    ),
    size: 140,
  },
  {
    accessorKey: "updatedAt",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Updated At"
        onSort={onSort}
        onHide={onHide}
        onTogglePin={onTogglePin}
        isPinned={pinnedColumns.includes("updatedAt")}
      />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {format(new Date(row.original.updatedAt), "MMM d, yyyy")}
      </span>
    ),
    size: 140,
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => {
      const user = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onEdit(user)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(user)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Deactivate
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
    size: 60,
    enableSorting: false,
    enableHiding: false,
  },
]

export const exportableColumns = [
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "role", label: "Role" },
  { id: "isActive", label: "Status" },
  { id: "createdAt", label: "Created At" },
  { id: "updatedAt", label: "Updated At" },
]
