"use client"

import * as React from "react"
import { CalendarIcon, X } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export interface FilterValues {
  name?: string
  email?: string
  role?: "assigned" | "unassigned"
  status?: "active" | "inactive"
  dateFrom?: Date
  dateTo?: Date
}

interface FilterSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  filters: FilterValues
  onApplyFilters: (filters: FilterValues) => void
  onResetFilters: () => void
}

export function FilterSheet({
  open,
  onOpenChange,
  filters,
  onApplyFilters,
  onResetFilters,
}: FilterSheetProps) {
  const [localFilters, setLocalFilters] = React.useState<FilterValues>(filters)

  React.useEffect(() => {
    setLocalFilters(filters)
  }, [filters])

  const handleApply = () => {
    onApplyFilters(localFilters)
    onOpenChange(false)
  }

  const handleReset = () => {
    setLocalFilters({})
    onResetFilters()
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Users</SheetTitle>
          <SheetDescription>
            Apply filters to narrow down your search results.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 py-6">
          <div className="grid gap-3">
            <Label htmlFor="filter-name">Name</Label>
            <Input
              id="filter-name"
              placeholder="Filter by name..."
              value={localFilters.name || ""}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, name: e.target.value })
              }
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="filter-email">Email</Label>
            <Input
              id="filter-email"
              placeholder="Filter by email..."
              value={localFilters.email || ""}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, email: e.target.value })
              }
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="filter-role">Role</Label>
            <Select
              value={localFilters.role || ""}
              onValueChange={(value) =>
                setLocalFilters({ ...localFilters, role: value === "all" ? undefined : value })
              }
            >
              <SelectTrigger id="filter-role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="unassigned">Unassigned</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-3">
            <Label htmlFor="filter-status">Status</Label>
            <Select
              value={localFilters.status || ""}
              onValueChange={(value) =>
                setLocalFilters({
                  ...localFilters,
                  status: value === "all" ? undefined : (value as "active" | "inactive"),
                })
              }
            >
              <SelectTrigger id="filter-status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-3">
            <Label>Created Date Range</Label>
            <div className="flex items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !localFilters.dateFrom && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {localFilters.dateFrom ? (
                      format(localFilters.dateFrom, "PPP")
                    ) : (
                      <span>From date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={localFilters.dateFrom}
                    onSelect={(date) =>
                      setLocalFilters({ ...localFilters, dateFrom: date })
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {localFilters.dateFrom && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setLocalFilters({ ...localFilters, dateFrom: undefined })
                  }
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !localFilters.dateTo && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {localFilters.dateTo ? (
                      format(localFilters.dateTo, "PPP")
                    ) : (
                      <span>To date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={localFilters.dateTo}
                    onSelect={(date) =>
                      setLocalFilters({ ...localFilters, dateTo: date })
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {localFilters.dateTo && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setLocalFilters({ ...localFilters, dateTo: undefined })
                  }
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
        <SheetFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleReset}>
            Reset Filters
          </Button>
          <SheetClose asChild>
            <Button onClick={handleApply}>Apply Filters</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
