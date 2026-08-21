"use client"

import * as React from "react"
import { format } from "date-fns"
import { Plus } from "lucide-react"
import {
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table"
import { toast } from "sonner"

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
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { getUsersApi } from "@/lib/apis/platformuser/platformuser.api"
import { useAppSelector } from "@/redux/hooks"
import { DataTable } from "@/modules/platformusers/dataTable/dataTable"
import {
  createColumns,
  exportableColumns,
} from "@/modules/platformusers/dataTable/columns"
import { ExportSheet } from "@/modules/platformusers/dataTable/exportSheet"
import {
  FilterSheet,
  type FilterValues,
} from "@/modules/platformusers/dataTable/filterSheet"
import { TablePagination } from "@/modules/platformusers/dataTable/tablePagination"
import {
  TableToolbar,
  type ActiveFilterChip,
  type ColumnConfig,
} from "@/modules/platformusers/dataTable/tableToolbar"
import { handleExport as performExport } from "@/modules/platformusers/export"
import { useDeleteUser } from "@/modules/platformusers/hooks/useDeleteuser"
import { useUsers } from "@/modules/platformusers/hooks/usePlatformuser"
import type {
  ExportDataSource,
  ExportFormat,
  PaginationInfo,
  User,
} from "@/modules/platformusers/types/platformuser"
import { UserFormSheet } from "@/modules/platformusers/userFormSheet"

const DEFAULT_SORT_COLUMN = "createdAt"
const DEFAULT_SORT_ORDER: "asc" | "desc" = "desc"
const DEFAULT_PAGE_SIZE = 15
const MAX_EXPORT_FETCH_LIMIT = 10000

const columnConfigs: ColumnConfig[] = [
  { id: "select", label: "Select" },
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "role", label: "Role" },
  { id: "isActive", label: "Status" },
  { id: "createdAt", label: "Created At" },
  { id: "updatedAt", label: "Updated At" },
  { id: "actions", label: "Actions" },
]

function normalizeText(value?: string) {
  return value?.trim().toLowerCase() ?? ""
}

function isWithinDateRange(value: string, dateFrom?: Date, dateTo?: Date) {
  const currentDate = new Date(value)

  if (dateFrom) {
    const from = new Date(dateFrom)
    from.setHours(0, 0, 0, 0)
    if (currentDate < from) {
      return false
    }
  }

  if (dateTo) {
    const to = new Date(dateTo)
    to.setHours(23, 59, 59, 999)
    if (currentDate > to) {
      return false
    }
  }

  return true
}

function applyUserFilters(users: User[], filters: FilterValues) {
  const name = normalizeText(filters.name)
  const email = normalizeText(filters.email)

  return users.filter((user) => {
    if (name && !user.name.toLowerCase().includes(name)) {
      return false
    }

    if (email && !user.email.toLowerCase().includes(email)) {
      return false
    }

    if (filters.role === "assigned" && !user.role_id) {
      return false
    }

    if (filters.role === "unassigned" && user.role_id) {
      return false
    }

    if (filters.status === "active" && !user.isActive) {
      return false
    }

    if (filters.status === "inactive" && user.isActive) {
      return false
    }

    if (!isWithinDateRange(user.createdAt, filters.dateFrom, filters.dateTo)) {
      return false
    }

    return true
  })
}

function buildFilterChips(filters: FilterValues) {
  const chips: ActiveFilterChip[] = []

  if (filters.name) {
    chips.push({ key: "name", label: `Name: ${filters.name}` })
  }

  if (filters.email) {
    chips.push({ key: "email", label: `Email: ${filters.email}` })
  }

  if (filters.role) {
    chips.push({
      key: "role",
      label: `Role: ${filters.role === "assigned" ? "Assigned" : "Unassigned"}`,
    })
  }

  if (filters.status) {
    chips.push({
      key: "status",
      label: `Status: ${filters.status === "active" ? "Active" : "Inactive"}`,
    })
  }

  if (filters.dateFrom) {
    chips.push({
      key: "dateFrom",
      label: `From: ${format(filters.dateFrom, "MMM d, yyyy")}`,
    })
  }

  if (filters.dateTo) {
    chips.push({
      key: "dateTo",
      label: `To: ${format(filters.dateTo, "MMM d, yyyy")}`,
    })
  }

  return chips
}

export function PlatformUsersTable() {
  const companyUuid = useAppSelector((state) => state.auth.user?.maincompany_id)

  const [searchValue, setSearchValue] = React.useState("")
  const [debouncedSearch, setDebouncedSearch] = React.useState("")
  const [isSearching, setIsSearching] = React.useState(false)

  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE)

  const [sortBy, setSortBy] = React.useState(DEFAULT_SORT_COLUMN)
  const [sortOrder, setSortOrder] =
    React.useState<"asc" | "desc">(DEFAULT_SORT_ORDER)
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: DEFAULT_SORT_COLUMN, desc: DEFAULT_SORT_ORDER === "desc" },
  ])

  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [pinnedColumns, setPinnedColumns] = React.useState<string[]>([])
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  const [filters, setFilters] = React.useState<FilterValues>({})
  const [filterSheetOpen, setFilterSheetOpen] = React.useState(false)
  const [exportSheetOpen, setExportSheetOpen] = React.useState(false)
  const [formSheetOpen, setFormSheetOpen] = React.useState(false)
  const [editingUser, setEditingUser] = React.useState<User | null>(null)
  const [deleteUserData, setDeleteUserData] = React.useState<User | null>(null)

  React.useEffect(() => {
    setIsSearching(true)

    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchValue.trim())
      setPage(1)
      setIsSearching(false)
    }, 400)

    return () => window.clearTimeout(timer)
  }, [searchValue])

  const hasLocalOnlyFilters = React.useMemo(
    () =>
      Boolean(
        filters.name ||
          filters.email ||
          filters.role ||
          filters.dateFrom ||
          filters.dateTo
      ),
    [filters]
  )

  const baseQueryParams = React.useMemo(
    () => ({
      search: debouncedSearch || undefined,
      sortBy,
      order: sortOrder,
      isActive:
        filters.status === "active"
          ? true
          : filters.status === "inactive"
            ? false
            : undefined,
    }),
    [debouncedSearch, filters.status, sortBy, sortOrder]
  )

  const pagedUsersQuery = useUsers(
    {
      ...baseQueryParams,
      page,
      limit: pageSize,
    },
    {
      enabled: !hasLocalOnlyFilters,
    }
  )

  const filteredUsersQuery = useUsers(
    {
      ...baseQueryParams,
      page: 1,
      limit: MAX_EXPORT_FETCH_LIMIT,
    },
    {
      enabled: hasLocalOnlyFilters,
    }
  )

  const deleteUserMutation = useDeleteUser()

  const sourceUsers = hasLocalOnlyFilters
    ? filteredUsersQuery.data?.data.data ?? []
    : pagedUsersQuery.data?.data.data ?? []

  const filteredUsers = React.useMemo(
    () => applyUserFilters(sourceUsers, filters),
    [sourceUsers, filters]
  )

  const users = React.useMemo(() => {
    if (!hasLocalOnlyFilters) {
      return filteredUsers
    }

    const start = (page - 1) * pageSize
    return filteredUsers.slice(start, start + pageSize)
  }, [filteredUsers, hasLocalOnlyFilters, page, pageSize])

  const pagination: PaginationInfo = React.useMemo(() => {
    if (!hasLocalOnlyFilters) {
      return (
        pagedUsersQuery.data?.data.pagination ?? {
          total: 0,
          page: 1,
          limit: pageSize,
          totalPages: 0,
        }
      )
    }

    const total = filteredUsers.length
    const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize)

    return {
      total,
      page: totalPages === 0 ? 1 : Math.min(page, totalPages),
      limit: pageSize,
      totalPages,
    }
  }, [filteredUsers.length, hasLocalOnlyFilters, page, pageSize, pagedUsersQuery.data])

  React.useEffect(() => {
    if (
      !hasLocalOnlyFilters ||
      pagination.totalPages === 0 ||
      page <= pagination.totalPages
    ) {
      return
    }

    setPage(pagination.totalPages)
  }, [hasLocalOnlyFilters, page, pagination.totalPages])

  React.useEffect(() => {
    setRowSelection({})
  }, [debouncedSearch, filters, page, pageSize, sortBy, sortOrder])

  const activeFilterChips = React.useMemo(
    () => buildFilterChips(filters),
    [filters]
  )
  const activeFiltersCount = activeFilterChips.length

  const resultSummary = React.useMemo(() => {
    if (isSearching) {
      return "Updating results..."
    }

    if (hasLocalOnlyFilters) {
      return `Showing ${users.length} of ${filteredUsers.length} filtered users`
    }

    return `Showing ${users.length} of ${pagination.total} users`
  }, [
    filteredUsers.length,
    hasLocalOnlyFilters,
    isSearching,
    pagination.total,
    users.length,
  ])

  const handleSort = (columnId: string, direction: "asc" | "desc" | null) => {
    if (direction === null) {
      setSortBy(DEFAULT_SORT_COLUMN)
      setSortOrder(DEFAULT_SORT_ORDER)
      setSorting([
        { id: DEFAULT_SORT_COLUMN, desc: DEFAULT_SORT_ORDER === "desc" },
      ])
    } else {
      setSortBy(columnId)
      setSortOrder(direction)
      setSorting([{ id: columnId, desc: direction === "desc" }])
    }

    setPage(1)
  }

  const handleHide = (columnId: string) => {
    setColumnVisibility((prev) => ({ ...prev, [columnId]: false }))
  }

  const handleColumnVisibilityChange = (columnId: string, visible: boolean) => {
    setColumnVisibility((prev) => ({ ...prev, [columnId]: visible }))
  }

  const handleTogglePin = (columnId: string) => {
    setPinnedColumns((prev) =>
      prev.includes(columnId)
        ? prev.filter((id) => id !== columnId)
        : [...prev, columnId]
    )
  }

  const handleCreate = () => {
    setEditingUser(null)
    setFormSheetOpen(true)
  }

  const handleEdit = (user: User) => {
    setEditingUser(user)
    setFormSheetOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (!deleteUserData) {
      return
    }

    deleteUserMutation.mutate(deleteUserData.maincompanyuser_uuid, {
      onSuccess: () => {
        toast.success(`User "${deleteUserData.name}" deactivated successfully`)
        setDeleteUserData(null)
      },
      onError: (error) => {
        toast.error("Failed to deactivate user", {
          description:
            error instanceof Error ? error.message : "Unknown error occurred",
        })
      },
    })
  }

  const handleApplyFilters = (newFilters: FilterValues) => {
    setFilters(newFilters)
    setPage(1)
    setFilterSheetOpen(false)
  }

  const handleResetFilters = () => {
    setFilters({})
    setPage(1)
  }

  const handleResetAll = () => {
    setFilters({})
    setSearchValue("")
    setPage(1)
  }

  const handleRemoveFilter = (key: string) => {
    setFilters((prev) => {
      const next = { ...prev }
      delete next[key as keyof FilterValues]
      return next
    })
    setPage(1)
  }

  const selectedRows = React.useMemo(() => {
    const selectedIds = new Set(Object.keys(rowSelection))
    return users.filter((user) => selectedIds.has(user.maincompanyuser_uuid))
  }, [rowSelection, users])

  const onExportData = async (
    formatType: ExportFormat,
    dataSource: ExportDataSource,
    selectedColumns: string[]
  ) => {
    let dataToExport: User[] = []

    if (!companyUuid) {
      toast.error("Company information is missing")
      return
    }

    try {
      switch (dataSource) {
        case "all": {
          toast.info("Fetching all users for export...")
          const response = await getUsersApi({
            ...baseQueryParams,
            companyUuid,
            page: 1,
            limit: MAX_EXPORT_FETCH_LIMIT,
          })
          dataToExport = response.data?.data ?? []
          break
        }
        case "filtered": {
          const response = await getUsersApi({
            ...baseQueryParams,
            companyUuid,
            page: 1,
            limit: MAX_EXPORT_FETCH_LIMIT,
          })
          dataToExport = applyUserFilters(response.data?.data ?? [], filters)
          break
        }
        case "selected":
          dataToExport = selectedRows
          break
      }

      if (dataToExport.length === 0) {
        toast.error("No data to export")
        return
      }

      await performExport(formatType, dataToExport, selectedColumns)
      toast.success("Export completed", {
        description: `Exported ${dataToExport.length} users to ${formatType.toUpperCase()}`,
      })
    } catch (error) {
      toast.error("Export failed", {
        description:
          error instanceof Error ? error.message : "Unknown error occurred",
      })
    }
  }

  const columns = React.useMemo(
    () =>
      createColumns({
        onSort: handleSort,
        onHide: handleHide,
        onTogglePin: handleTogglePin,
        pinnedColumns,
        onEdit: handleEdit,
        onDelete: setDeleteUserData,
      }),
    [pinnedColumns]
  )

  const isLoading = hasLocalOnlyFilters
    ? filteredUsersQuery.isLoading
    : pagedUsersQuery.isLoading

  const isFetching = hasLocalOnlyFilters
    ? filteredUsersQuery.isFetching
    : pagedUsersQuery.isFetching

  const error = hasLocalOnlyFilters
    ? filteredUsersQuery.error
    : pagedUsersQuery.error

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Platform Users</h1>
          <p className="text-muted-foreground">
            Manage platform users with server-side search, status filtering, and
            full CRUD operations.
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="mr-1 h-4 w-4" />
          Add User
        </Button>
      </div>

      <TableToolbar
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onFilterClick={() => setFilterSheetOpen(true)}
        onExportClick={() => setExportSheetOpen(true)}
        onResetAll={handleResetAll}
        activeFiltersCount={activeFiltersCount}
        activeFilterChips={activeFilterChips}
        onRemoveFilter={handleRemoveFilter}
        resultSummary={resultSummary}
        columns={columnConfigs}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={handleColumnVisibilityChange}
        isSearching={isSearching || isFetching}
      />

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Unable to load users</AlertTitle>
          <AlertDescription>
            {error.message ||
              "Something went wrong while fetching the users list."}
          </AlertDescription>
        </Alert>
      ) : isLoading && users.length === 0 ? (
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : (
        <div className="relative">
          {isFetching && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/50">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          )}
          <DataTable
            columns={columns}
            data={users}
            getRowId={(row) => row.maincompanyuser_uuid}
            columnVisibility={columnVisibility}
            setColumnVisibility={setColumnVisibility}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
            sorting={sorting}
            setSorting={setSorting}
            pinnedColumns={pinnedColumns}
          />
        </div>
      )}

      <TablePagination
        pagination={pagination}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
      />

      <FilterSheet
        open={filterSheetOpen}
        onOpenChange={setFilterSheetOpen}
        filters={filters}
        onApplyFilters={handleApplyFilters}
        onResetFilters={handleResetFilters}
      />

      <ExportSheet
        open={exportSheetOpen}
        onOpenChange={setExportSheetOpen}
        columns={exportableColumns}
        hasSelectedRows={selectedRows.length > 0}
        hasFilteredData={debouncedSearch !== "" || activeFiltersCount > 0}
        onExport={onExportData}
      />

      <UserFormSheet
        open={formSheetOpen}
        onOpenChange={(open) => {
          setFormSheetOpen(open)
          if (!open) {
            setEditingUser(null)
          }
        }}
        mode={editingUser ? "edit" : "create"}
        user={editingUser}
        companyUuid={companyUuid}
      />

      <AlertDialog
        open={!!deleteUserData}
        onOpenChange={() => setDeleteUserData(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate this user?</AlertDialogTitle>
            <AlertDialogDescription>
              This will mark <strong>{deleteUserData?.name}</strong> as inactive.
              You can still view inactive users by filtering the table by status.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={deleteUserMutation.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteUserMutation.isPending ? "Deactivating..." : "Deactivate"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
