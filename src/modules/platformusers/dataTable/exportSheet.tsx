"use client"

import * as React from "react"
import { FileSpreadsheet, FileText, FileType } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { ExportDataSource, ExportFormat } from "@/modules/platformusers/types/platformuser"
import { cn } from "@/lib/utils"

interface ExportColumn {
  id: string
  label: string
}

interface ExportSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  columns: ExportColumn[]
  hasSelectedRows: boolean
  hasFilteredData: boolean
  onExport: (
    format: ExportFormat,
    dataSource: ExportDataSource,
    selectedColumns: string[]
  ) => Promise<void>
}

export function ExportSheet({
  open,
  onOpenChange,
  columns,
  hasSelectedRows,
  hasFilteredData,
  onExport,
}: ExportSheetProps) {
  const [format, setFormat] = React.useState<ExportFormat>("csv")
  const [dataSource, setDataSource] = React.useState<ExportDataSource>("all")
  const [selectedColumns, setSelectedColumns] = React.useState<string[]>(
    columns.map((col) => col.id)
  )
  const [isExporting, setIsExporting] = React.useState(false)

  React.useEffect(() => {
    setSelectedColumns(columns.map((col) => col.id))
  }, [columns])

  const toggleColumn = (columnId: string) => {
    setSelectedColumns((prev) =>
      prev.includes(columnId)
        ? prev.filter((id) => id !== columnId)
        : [...prev, columnId]
    )
  }

  const toggleAllColumns = () => {
    if (selectedColumns.length === columns.length) {
      setSelectedColumns([])
    } else {
      setSelectedColumns(columns.map((col) => col.id))
    }
  }

  const handleExport = async () => {
    setIsExporting(true)
    try {
      await onExport(format, dataSource, selectedColumns)
      onOpenChange(false)
    } finally {
      setIsExporting(false)
    }
  }

  const formatOptions = [
    {
      value: "csv" as ExportFormat,
      label: "CSV",
      description: "Comma-separated values",
      icon: FileText,
    },
    {
      value: "excel" as ExportFormat,
      label: "Excel",
      description: "Microsoft Excel format",
      icon: FileSpreadsheet,
    },
    {
      value: "pdf" as ExportFormat,
      label: "PDF",
      description: "Portable Document Format",
      icon: FileType,
    },
  ]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Export Data</SheetTitle>
          <SheetDescription>
            Choose your export preferences and download your data.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 py-6">
          {/* Data Source Selection */}
          <div className="grid gap-3">
            <Label className="text-base font-semibold">Data to Export</Label>
            <RadioGroup
              value={dataSource}
              onValueChange={(value) => setDataSource(value as ExportDataSource)}
              className="grid gap-2"
            >
              <div className="flex items-center space-x-3 rounded-md border p-3 hover:bg-muted/50">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all" className="flex-1 cursor-pointer font-normal">
                  All Data
                  <span className="block text-sm text-muted-foreground">
                    Export complete dataset
                  </span>
                </Label>
              </div>
              <div
                className={cn(
                  "flex items-center space-x-3 rounded-md border p-3",
                  hasFilteredData
                    ? "hover:bg-muted/50"
                    : "opacity-50 cursor-not-allowed"
                )}
              >
                <RadioGroupItem
                  value="filtered"
                  id="filtered"
                  disabled={!hasFilteredData}
                />
                <Label
                  htmlFor="filtered"
                  className={cn(
                    "flex-1 font-normal",
                    hasFilteredData ? "cursor-pointer" : "cursor-not-allowed"
                  )}
                >
                  Filtered Data
                  <span className="block text-sm text-muted-foreground">
                    Export only filtered results
                  </span>
                </Label>
              </div>
              <div
                className={cn(
                  "flex items-center space-x-3 rounded-md border p-3",
                  hasSelectedRows
                    ? "hover:bg-muted/50"
                    : "opacity-50 cursor-not-allowed"
                )}
              >
                <RadioGroupItem
                  value="selected"
                  id="selected"
                  disabled={!hasSelectedRows}
                />
                <Label
                  htmlFor="selected"
                  className={cn(
                    "flex-1 font-normal",
                    hasSelectedRows ? "cursor-pointer" : "cursor-not-allowed"
                  )}
                >
                  Selected Rows
                  <span className="block text-sm text-muted-foreground">
                    Export only selected items
                  </span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* File Format Selection */}
          <div className="grid gap-3">
            <Label className="text-base font-semibold">File Format</Label>
            <RadioGroup
              value={format}
              onValueChange={(value) => setFormat(value as ExportFormat)}
              className="grid gap-2"
            >
              {formatOptions.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 rounded-md border p-3 hover:bg-muted/50"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <option.icon className="h-5 w-5 text-muted-foreground" />
                  <Label
                    htmlFor={option.value}
                    className="flex-1 cursor-pointer font-normal"
                  >
                    {option.label}
                    <span className="block text-sm text-muted-foreground">
                      {option.description}
                    </span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Column Selection */}
          <div className="grid gap-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Columns to Export</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleAllColumns}
                className="h-auto py-1 px-2 text-xs"
              >
                {selectedColumns.length === columns.length
                  ? "Deselect All"
                  : "Select All"}
              </Button>
            </div>
            <div className="grid gap-2 rounded-md border p-3 max-h-[200px] overflow-y-auto">
              {columns.map((column) => (
                <div
                  key={column.id}
                  className="flex items-center space-x-3 py-1"
                >
                  <Checkbox
                    id={`col-${column.id}`}
                    checked={selectedColumns.includes(column.id)}
                    onCheckedChange={() => toggleColumn(column.id)}
                  />
                  <Label
                    htmlFor={`col-${column.id}`}
                    className="cursor-pointer font-normal"
                  >
                    {column.label}
                  </Label>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {selectedColumns.length} of {columns.length} columns selected
            </p>
          </div>
        </div>
        <SheetFooter className="gap-2 sm:gap-0">
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button
            onClick={handleExport}
            disabled={selectedColumns.length === 0 || isExporting}
          >
            {isExporting ? (
              <>
                <Spinner className="mr-2" />
                Exporting...
              </>
            ) : (
              "Export"
            )}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
