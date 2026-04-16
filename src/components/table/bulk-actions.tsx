//components/table/bulk-actions.tsx
'use client';

import { useState } from 'react';
import { Table } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DataRow } from './columns';
import { Trash2, Download, ChevronDown } from 'lucide-react';
import { exportToCSV } from '@/lib/export';
import { DeleteConfirmationModal } from './delete-confirmation-modal';

interface DataTableBulkActionsProps {
  table: Table<DataRow>;
}

export function DataTableBulkActions({ table }: DataTableBulkActionsProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const selectedRows = table
    .getFilteredSelectedRowModel()
    .rows.map((row) => row.original);

  if (selectedRows.length === 0) {
    return null;
  }

  const handleExportSelected = () => {
    exportToCSV(selectedRows, `export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleDeleteConfirm = () => {
    setShowDeleteModal(false);
    console.log('Delete:', selectedRows.map(r => r.id));
    table.toggleAllRowsSelected(false);
  };

  return (
    <>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-amber-900">
              {selectedRows.length} row{selectedRows.length !== 1 ? 's' : ''} selected
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                Actions
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={handleExportSelected} className="cursor-pointer gap-2">
                <Download className="h-4 w-4" />
                Export
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setShowDeleteModal(true)}
                className="cursor-pointer gap-2 text-destructive focus:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteModal(false)}
        itemCount={selectedRows.length}
      />
    </>
  );
}
