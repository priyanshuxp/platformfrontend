"use client"

import * as React from "react"
import { Download, Filter, Search, Settings2, X } from "lucide-react"
import { VisibilityState } from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

export interface ColumnConfig {
  id: string
  label: string
}

export interface ActiveFilterChip {
  key: string
  label: string
}

interface TableToolbarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  onFilterClick: () => void
  onExportClick: () => void
  onResetAll: () => void
  activeFiltersCount: number
  activeFilterChips: ActiveFilterChip[]
  onRemoveFilter: (key: string) => void
  resultSummary: string
  columns: ColumnConfig[]
  columnVisibility: VisibilityState
  onColumnVisibilityChange: (columnId: string, visible: boolean) => void
  isSearching?: boolean
}

export function TableToolbar({
  searchValue,
  onSearchChange,
  onFilterClick,
  onExportClick,
  onResetAll,
  activeFiltersCount,
  activeFilterChips,
  onRemoveFilter,
  resultSummary,
  columns,
  columnVisibility,
  onColumnVisibilityChange,
  isSearching,
}: TableToolbarProps) {
  return (
    <div className="space-y-4 py-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 pr-9"
            />
            {searchValue && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
                onClick={() => onSearchChange("")}
              >
                {isSearching ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
                ) : (
                  <X className="h-4 w-4" />
                )}
                <span className="sr-only">Clear search</span>
              </Button>
            )}
            {isSearching && !searchValue && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{resultSummary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onFilterClick}
            className="relative"
          >
            <Filter className="mr-2 h-4 w-4" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge
                variant="secondary"
                className="ml-2 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs"
              >
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
          <Button variant="outline" size="sm" onClick={onExportClick}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings2 className="mr-2 h-4 w-4" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {columns.map((column) => {
                const isVisible = columnVisibility[column.id] !== false
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={isVisible}
                    onCheckedChange={(checked) =>
                      onColumnVisibilityChange(column.id, checked)
                    }
                  >
                    {column.label}
                  </DropdownMenuCheckboxItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
          {(searchValue || activeFiltersCount > 0) && (
            <Button variant="ghost" size="sm" onClick={onResetAll}>
              Reset
            </Button>
          )}
        </div>
      </div>

      {(searchValue || activeFilterChips.length > 0) && (
        <div className="flex flex-wrap items-center gap-2">
          {searchValue && (
            <Badge variant="secondary" className="gap-1 rounded-full px-3 py-1">
              Search: {searchValue}
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="rounded-full outline-none transition hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                <span className="sr-only">Remove search</span>
              </button>
            </Badge>
          )}
          {activeFilterChips.map((filter) => (
            <Badge
              key={filter.key}
              variant="outline"
              className="gap-1 rounded-full px-3 py-1"
            >
              {filter.label}
              <button
                type="button"
                onClick={() => onRemoveFilter(filter.key)}
                className="rounded-full outline-none transition hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                <span className="sr-only">Remove {filter.label}</span>
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
