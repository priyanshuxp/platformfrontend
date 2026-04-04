'use client';

import React, { useState } from 'react';
import { Table } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Filter, Search, X, Download } from 'lucide-react';
import { DataRow } from './columns';
import { FilterSidebar, FilterState } from './filter-sidebar';
import { ColumnManager } from './column-manager';
import { ExportDialog } from './export-dialog';

interface DataTableToolbarProps {
  table: Table<DataRow>;
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
  filterSidebarOpen: boolean;
  onFilterSidebarOpenChange: (open: boolean) => void;
  onApplyFilters: (filters: FilterState) => void;
  allData: DataRow[];
  filteredData: DataRow[];
  selectedRowData: DataRow[];
  pinnedColumns?: Set<string>;
  onPinnedColumnsChange?: (pinnedColumns: Set<string>) => void;
}

export function DataTableToolbar({
  table,
  globalFilter,
  onGlobalFilterChange,
  filterSidebarOpen,
  onFilterSidebarOpenChange,
  onApplyFilters,
  allData,
  filteredData,
  selectedRowData,
  pinnedColumns,
  onPinnedColumnsChange,
}: DataTableToolbarProps) {
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const visibleRowCount = table.getRowModel().rows.length;
  const totalCount = allData.length;
  const displayCount = globalFilter ? visibleRowCount : totalCount;

  return (
    <>
      <div className="space-y-4">
        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Input Group */}
          <div className="flex-1 max-w-sm">
            <div className="relative flex items-center">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <Input
                placeholder="Search all fields..."
                value={globalFilter}
                onChange={(e) => onGlobalFilterChange(e.target.value)}
                className="pl-10 pr-12"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {globalFilter && (
                  <button
                    onClick={() => onGlobalFilterChange('')}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    title="Clear search"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                )}
                <span className="text-xs text-gray-500 font-medium px-2 py-1 bg-gray-50 rounded">
                  {displayCount}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onFilterSidebarOpenChange(true)}
              className="gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setExportDialogOpen(true)}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
            <ColumnManager table={table} pinnedColumns={pinnedColumns} onPinnedColumnsChange={onPinnedColumnsChange} />
          </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      <FilterSidebar
        isOpen={filterSidebarOpen}
        onOpenChange={onFilterSidebarOpenChange}
        onApplyFilters={onApplyFilters}
        data={allData}
      />

      {/* Export Dialog */}
      <ExportDialog
        isOpen={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
        allData={allData}
        filteredData={filteredData}
        selectedRowData={selectedRowData}
      />
    </>
  );
}
