//components/table/column-manager.tsx
'use client';

import { Table } from '@tanstack/react-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Settings2, Eye, EyeOff, Lock, LockOpen } from 'lucide-react';
import { DataRow } from './columns';
import { useState } from 'react';

interface ColumnManagerProps {
  table: Table<DataRow>;
  pinnedColumns?: Set<string>;
  onPinnedColumnsChange?: (pinnedColumns: Set<string>) => void;
}

export function ColumnManager({ table, pinnedColumns: externalPinned, onPinnedColumnsChange }: ColumnManagerProps) {
  const [pinnedColumns, setPinnedColumns] = useState<Set<string>>(externalPinned || new Set());

  const handleToggleVisibility = (columnId: string) => {
    table.getColumn(columnId)?.toggleVisibility();
  };

  const handleTogglePinning = (columnId: string) => {
    const newPinned = new Set(pinnedColumns);
    if (newPinned.has(columnId)) {
      newPinned.delete(columnId);
    } else {
      newPinned.add(columnId);
    }
    setPinnedColumns(newPinned);
    onPinnedColumnsChange?.(newPinned);
  };

  const visibleColumns = table
    .getAllColumns()
    .filter((column) => column.getCanHide() && column.id !== 'select' && column.id !== 'actions');

  const pinnedCount = Array.from(pinnedColumns).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
          <Settings2 className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        {/* Header */}
        <div className="px-2 py-2 border-b">
          <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
            Column Settings
          </p>
          {pinnedCount > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              {pinnedCount} column{pinnedCount !== 1 ? 's' : ''} pinned
            </p>
          )}
        </div>

        {/* Column List */}
        <div className="max-h-96 overflow-y-auto">
          {visibleColumns.map((column) => {
            const isPinned = pinnedColumns.has(column.id);
            const isVisible = column.getIsVisible();
            const columnName = typeof column.columnDef.header === 'string'
              ? column.columnDef.header
              : column.id.charAt(0).toUpperCase() + column.id.slice(1);

            return (
              <div
                key={column.id}
                className="px-2 py-2 flex items-center justify-between hover:bg-muted rounded mx-1 transition-colors"
              >
                <span className="text-sm text-foreground capitalize truncate flex-1">
                  {columnName}
                </span>

                <div className="flex items-center gap-0.5">
                  {/* Hide/Show Button */}
                  <button
                    onClick={() => handleToggleVisibility(column.id)}
                    className="p-1 rounded hover:bg-muted-foreground/10 transition-colors"
                    title={isVisible ? 'Hide column' : 'Show column'}
                  >
                    {isVisible ? (
                      <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5 text-muted-foreground/50" />
                    )}
                  </button>

                  {/* Pin/Unpin Button */}
                  <button
                    onClick={() => handleTogglePinning(column.id)}
                    className="p-1 rounded hover:bg-muted-foreground/10 transition-colors"
                    title={isPinned ? 'Unpin column' : 'Pin column'}
                  >
                    {isPinned ? (
                      <Lock className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <LockOpen className="h-3.5 w-3.5 text-muted-foreground/50" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Info */}
        <div className="px-2 py-2 border-t bg-muted text-xs text-muted-foreground">
          <p>Pinned columns appear at the start. Actions column always stays at the end.</p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
