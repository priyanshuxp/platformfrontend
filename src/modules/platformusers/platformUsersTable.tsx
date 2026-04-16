"use client"

import * as React from "react"
import { VisibilityState, RowSelectionState, SortingState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

import { DataTable } from "@/modules/platformusers/dataTable/dataTable"
import { TableToolbar, ColumnConfig } from "@/modules/platformusers/dataTable/tableToolbar"
import { TablePagination } from "@/modules/platformusers/dataTable/tablePagination"
import { FilterSheet, FilterValues } from "@/modules/platformusers/dataTable/filterSheet"
import { ExportSheet } from "@/modules/platformusers/dataTable/exportSheet"
import { createColumns, exportableColumns } from "@/modules/platformusers/dataTable/columns"

import { 
  User, 
  PaginationInfo, 
  ExportFormat, 
  ExportDataSource 
} from "@/modules/platformusers/types/platformuser"
import { handleExport as performExport } from "@/modules/platformusers/export"
import { Skeleton } from "@/components/ui/skeleton"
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
import { toast } from "sonner"

// Import API hooks
import { useUsers } from "@/modules/platformusers/hooks/usePlatformuser"
import { useDeleteUser } from "@/modules/platformusers/hooks/useDeleteuser"
import { getUsersApi } from "@/lib/apis/platformuser/platformuser.api"

// Column configuration for visibility toggle
const columnConfigs: ColumnConfig[] = [
  { id: "select", label: "Select" },
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "role_id", label: "Role" },
  { id: "createdAt", label: "Created At" },
  { id: "updatedAt", label: "Updated At" },
  { id: "actions", label: "Actions" },
]

export function PlatformUsersTable() {
  // Search state
  const [searchValue, setSearchValue] = React.useState("")
  const [debouncedSearch, setDebouncedSearch] = React.useState("")
  const [isSearching, setIsSearching] = React.useState(false)

  // Pagination state
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(15)

  // Sorting state
  const [sortBy, setSortBy] = React.useState("createdAt")
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc")
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "createdAt", desc: true },
  ])

  // Column state
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [pinnedColumns, setPinnedColumns] = React.useState<string[]>([])

  // Selection state
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  // Filter state
  const [filters, setFilters] = React.useState<FilterValues>({})
  const [filterSheetOpen, setFilterSheetOpen] = React.useState(false)
  const [exportSheetOpen, setExportSheetOpen] = React.useState(false)

  // Delete dialog state
  const [deleteUserData, setDeleteUserData] = React.useState<User | null>(null)

  // Debounce search - hits API after user stops typing
  React.useEffect(() => {
    setIsSearching(true)
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue)
      setPage(1) // Reset to first page on new search
      setIsSearching(false)
    }, 500) // 500ms debounce for API calls
    return () => clearTimeout(timer)
  }, [searchValue])

  // Build API query parameters
  const queryParams = React.useMemo(() => ({
    page,
    limit: pageSize,
    search: debouncedSearch || undefined,
    sortBy,
    order: sortOrder,
  }), [page, pageSize, debouncedSearch, sortBy, sortOrder])

  // Fetch users using React Query
  const { data, isLoading, isFetching, refetch } = useUsers(queryParams)
  
  // Delete user mutation
  const deleteUserMutation = useDeleteUser()

  const users = data?.data?.data || []
  const pagination: PaginationInfo = data?.data?.pagination || {
    total: 0,
    page: 1,
    limit: 15,
    totalPages: 0,
  }

  // Handlers
  const handleSort = (columnId: string, direction: "asc" | "desc" | null) => {
    if (direction === null) {
      setSortBy("createdAt")
      setSortOrder("desc")
      setSorting([{ id: "createdAt", desc: true }])
    } else {
      setSortBy(columnId)
      setSortOrder(direction)
      setSorting([{ id: columnId, desc: direction === "desc" }])
    }
    setPage(1) // Reset to first page on sort change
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

  const handleEdit = (user: User) => {
    toast.info(`Edit user: ${user.name}`, {
      description: "This would open an edit dialog in a real application.",
    })
  }

  const handleDeleteConfirm = async () => {
    if (!deleteUserData) return
    
    deleteUserMutation.mutate(deleteUserData.maincompanyuser_uuid, {
      onSuccess: () => {
        toast.success(`User "${deleteUserData.name}" deleted successfully`)
        setDeleteUserData(null)
      },
      onError: (error) => {
        toast.error("Failed to delete user", {
          description: error instanceof Error ? error.message : "Unknown error occurred",
        })
      },
    })
  }

  const handleApplyFilters = (newFilters: FilterValues) => {
    setFilters(newFilters)
    setPage(1) // Reset to first page when filters change
    setFilterSheetOpen(false)
  }

  const handleResetFilters = () => {
    setFilters({})
    setSearchValue("")
    setPage(1)
  }

  const onExportData = async (
    format: ExportFormat,
    dataSource: ExportDataSource,
    selectedColumns: string[]
  ) => {
    let dataToExport: User[] = []

    try {
      switch (dataSource) {
        case "all":
          // Fetch all data from API for export (high limit)
          toast.info("Fetching all data for export...")
          const allDataResponse = await getUsersApi({ limit: 10000 })
          dataToExport = allDataResponse.data?.data || []
          break
        case "filtered":
          // Fetch current filtered data without pagination limit
          const filteredResponse = await getUsersApi({
            search: debouncedSearch || undefined,
            sortBy,
            order: sortOrder,
            limit: 10000,
          })
          dataToExport = filteredResponse.data?.data || []
          break
        case "selected":
          const selectedIndices = Object.keys(rowSelection).map(Number)
          dataToExport = selectedIndices.map((index) => users[index]).filter(Boolean)
          break
      }

      if (dataToExport.length === 0) {
        toast.error("No data to export")
        return
      }

      await performExport(format, dataToExport, selectedColumns)
      toast.success("Export completed", {
        description: `Exported ${dataToExport.length} users to ${format.toUpperCase()}`,
      })
    } catch (error) {
      toast.error("Export failed", {
        description: error instanceof Error ? error.message : "Unknown error occurred",
      })
    }
  }

  // Calculate active filters count
  const activeFiltersCount = Object.values(filters).filter(Boolean).length

  // Create columns with handlers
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

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">
            Manage your users and their permissions.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Toolbar with Search, Filter, Export, and Column Settings */}
      <TableToolbar
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onFilterClick={() => setFilterSheetOpen(true)}
        onExportClick={() => setExportSheetOpen(true)}
        activeFiltersCount={activeFiltersCount}
        columns={columnConfigs}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={handleColumnVisibilityChange}
        isSearching={isSearching || isFetching}
      />

      {/* Table */}
      {isLoading && users.length === 0 ? (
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
            <div className="absolute inset-0 bg-background/50 z-10 flex items-center justify-center">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          )}
          <DataTable
            columns={columns}
            data={users}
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

      {/* Pagination */}
      <TablePagination
        pagination={pagination}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1) // Reset to first page when page size changes
        }}
      />

      {/* Filter Sheet */}
      <FilterSheet
        open={filterSheetOpen}
        onOpenChange={setFilterSheetOpen}
        filters={filters}
        onApplyFilters={handleApplyFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Export Sheet */}
      <ExportSheet
        open={exportSheetOpen}
        onOpenChange={setExportSheetOpen}
        columns={exportableColumns}
        hasSelectedRows={Object.keys(rowSelection).length > 0}
        hasFilteredData={debouncedSearch !== "" || activeFiltersCount > 0}
        onExport={onExportData}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteUserData} onOpenChange={() => setDeleteUserData(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              user <strong>{deleteUserData?.name}</strong> and remove their data
              from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={deleteUserMutation.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteUserMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
