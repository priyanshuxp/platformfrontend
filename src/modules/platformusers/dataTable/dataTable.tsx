"use client"

import * as React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  VisibilityState,
  RowSelectionState,
  SortingState,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  getRowId: (originalRow: TData, index: number) => string
  columnVisibility: VisibilityState
  setColumnVisibility: React.Dispatch<React.SetStateAction<VisibilityState>>
  rowSelection: RowSelectionState
  setRowSelection: React.Dispatch<React.SetStateAction<RowSelectionState>>
  sorting: SortingState
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>
  pinnedColumns: string[]
}

export function DataTable<TData, TValue>({
  columns,
  data,
  getRowId,
  columnVisibility,
  setColumnVisibility,
  rowSelection,
  setRowSelection,
  sorting,
  setSorting,
  pinnedColumns,
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    state: {
      columnVisibility,
      rowSelection,
      sorting,
    },
    enableRowSelection: true,
    manualSorting: true,
  })

  return (
    <div className="relative rounded-md border bg-background">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => {
                  const isPinned = pinnedColumns.includes(header.id)
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "bg-muted/50 font-semibold",
                        isPinned && "sticky left-0 z-10 bg-muted shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]",
                        header.id === "actions" && "sticky right-0 z-10 bg-muted shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)]"
                      )}
                      style={{
                        width: header.getSize(),
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="group"
                >
                  {row.getVisibleCells().map((cell) => {
                    const isPinned = pinnedColumns.includes(cell.column.id)
                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          isPinned && "sticky left-0 z-10 bg-background group-hover:bg-muted/50 group-data-[state=selected]:bg-muted shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]",
                          cell.column.id === "actions" && "sticky right-0 z-10 bg-background group-hover:bg-muted/50 group-data-[state=selected]:bg-muted shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)]"
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length}
                  className="h-24 text-center"
                >
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
