//components/table/data.table.tsx

'use client';

import { useMemo, useState, useCallback } from 'react';
import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Lock, LockOpen } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DataRow, columns } from './columns';
import { DataTableToolbar } from './toolbar';
import { DataTableBulkActions } from './bulk-actions';
import { DataTablePagination } from './pagination';
import { FilterState } from './filter-sidebar';

interface DataTableProps {
  data: DataRow[];
}

export function DataTable({ data }: DataTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [globalFilter, setGlobalFilter] = useState('');
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterState>({});
  const [pinnedColumns, setPinnedColumns] = useState<Set<string>>(new Set());
  const [isActionsLocked, setIsActionsLocked] = useState(true);

  // Apply active filters to the data
  const filteredData = useMemo(() => {
    let result = data;

    if (activeFilters.firstName) {
      result = result.filter((row) =>
        row.firstName.toLowerCase().includes(activeFilters.firstName!.toLowerCase())
      );
    }

    if (activeFilters.lastName) {
      result = result.filter((row) =>
        row.lastName.toLowerCase().includes(activeFilters.lastName!.toLowerCase())
      );
    }

    if (activeFilters.email) {
      result = result.filter((row) =>
        row.email.toLowerCase().includes(activeFilters.email!.toLowerCase())
      );
    }

    if (activeFilters.jobTitle) {
      result = result.filter((row) =>
        row.jobTitle.toLowerCase().includes(activeFilters.jobTitle!.toLowerCase())
      );
    }

    if (activeFilters.sexType && activeFilters.sexType.length > 0) {
      result = result.filter((row) => activeFilters.sexType!.includes(row.sexType));
    }

    if (activeFilters.dateFrom) {
      const dateFrom = new Date(activeFilters.dateFrom);
      result = result.filter((row) => new Date(row.date) >= dateFrom);
    }

    if (activeFilters.dateTo) {
      const dateTo = new Date(activeFilters.dateTo);
      dateTo.setHours(23, 59, 59, 999);
      result = result.filter((row) => new Date(row.date) <= dateTo);
    }

    return result;
  }, [data, activeFilters]);

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
    globalFilterFn: 'auto',
    onGlobalFilterChange: setGlobalFilter,
    initialState: {
      pagination: {
        pageSize: 25,
      },
    },
  });

  const handleApplyFilters = useCallback((filters: FilterState) => {
    setActiveFilters(filters);
  }, []);

  // Get selected row data
  const selectedRowData = data.filter((_, index) => rowSelection[index]);

  return (
    <div className="w-full space-y-4">
      <DataTableToolbar
        table={table}
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
        filterSidebarOpen={filterSidebarOpen}
        onFilterSidebarOpenChange={setFilterSidebarOpen}
        onApplyFilters={handleApplyFilters}
        allData={data}
        filteredData={filteredData}
        selectedRowData={selectedRowData}
        pinnedColumns={pinnedColumns}
        onPinnedColumnsChange={setPinnedColumns}
      />

      {Object.keys(rowSelection).length > 0 && <DataTableBulkActions table={table} />}

      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const isPinned = pinnedColumns.has(header.column.id);
                  const isActions = header.column.id === 'actions';
                  let stickyClass = '';
                  
                  if (isActions && isActionsLocked) {
                    stickyClass = 'sticky right-0 bg-muted z-30 sticky';
                  } else if (isPinned) {
                    stickyClass = 'sticky left-0 bg-muted z-10';
                  }
                  
                  return (
                    <TableHead
                      key={header.id}
                      className={stickyClass}
                    >
                      {header.isPlaceholder ? null : (
                        isActions ? (
                          <div className="flex items-center justify-center gap-2">
                            <span className="font-semibold">Actions</span>
                            <button
                              onClick={() => setIsActionsLocked(!isActionsLocked)}
                              className="p-1 rounded hover:bg-muted-foreground/10 transition-colors"
                              title={isActionsLocked ? 'Unlock column' : 'Lock column'}
                            >
                              {isActionsLocked ? (
                                <Lock className="h-3.5 w-3.5 text-primary" />
                              ) : (
                                <LockOpen className="h-3.5 w-3.5 text-muted-foreground" />
                              )}
                            </button>
                          </div>
                        ) : (
                          flexRender(header.column.columnDef.header, header.getContext())
                        )
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map((cell) => {
                    const isPinned = pinnedColumns.has(cell.column.id);
                    const isActions = cell.column.id === 'actions';
                    let stickyClass = '';
                    
                    if (isActions && isActionsLocked) {
                      stickyClass = 'sticky right-0 bg-card z-20 sticky';
                    } else if (isPinned) {
                      stickyClass = 'sticky left-0 bg-card z-5';
                    }
                    
                    return (
                      <TableCell
                        key={cell.id}
                        className={stickyClass}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination table={table} />
    </div>
  );
}
