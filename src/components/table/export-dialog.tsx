//components/table/export-dialog.tsx

'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { DataRow } from './columns';
import { exportToCSV, exportToExcel, exportToPDF } from '@/lib/export';

interface ExportDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  allData: DataRow[];
  filteredData: DataRow[];
  selectedRowData: DataRow[];
}

export function ExportDialog({
  isOpen,
  onOpenChange,
  allData,
  filteredData,
  selectedRowData,
}: ExportDialogProps) {
  const [exportType, setExportType] = useState<'all' | 'filtered' | 'selected'>('filtered');
  const [format, setFormat] = useState<'csv' | 'excel' | 'pdf'>('csv');
  const [selectedColumns, setSelectedColumns] = useState<Set<string>>(
    new Set(Object.keys(allData[0] || {}))
  );

  const columns = allData.length > 0 ? Object.keys(allData[0]) : [];

  const handleColumnToggle = (column: string) => {
    const newSelected = new Set(selectedColumns);
    if (newSelected.has(column)) {
      newSelected.delete(column);
    } else {
      newSelected.add(column);
    }
    setSelectedColumns(newSelected);
  };

  const handleExport = () => {
    let dataToExport: DataRow[] = [];

    if (exportType === 'all') {
      dataToExport = allData;
    } else if (exportType === 'filtered') {
      dataToExport = filteredData;
    } else if (exportType === 'selected') {
      dataToExport = selectedRowData;
    }

    if (dataToExport.length === 0) {
      alert('No data to export');
      return;
    }

    const timestamp = new Date().toISOString().split('T')[0];
    const selectedColsArray = Array.from(selectedColumns);

    switch (format) {
      case 'csv':
        exportToCSV(dataToExport, `export-${timestamp}.csv`, selectedColsArray);
        break;
      case 'excel':
        exportToExcel(dataToExport, `export-${timestamp}.xlsx`, selectedColsArray);
        break;
      case 'pdf':
        exportToPDF(dataToExport, `export-${timestamp}.pdf`, selectedColsArray);
        break;
    }

    onOpenChange(false);
  };

  const getDataCount = () => {
    if (exportType === 'all') return allData.length;
    if (exportType === 'filtered') return filteredData.length;
    if (exportType === 'selected') return selectedRowData.length;
    return 0;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Export Data</DialogTitle>
          <DialogDescription>
            Customize your export settings below
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Export Type */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">What to Export</Label>
            <RadioGroup value={exportType} onValueChange={(val) => setExportType(val as any)}>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="all" id="export-all" />
                <Label htmlFor="export-all" className="font-normal cursor-pointer">
                  All Data ({allData.length} records)
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="filtered" id="export-filtered" />
                <Label htmlFor="export-filtered" className="font-normal cursor-pointer">
                  Filtered Data ({filteredData.length} records)
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="selected" id="export-selected" disabled={selectedRowData.length === 0} />
                <Label 
                  htmlFor="export-selected" 
                  className={`font-normal cursor-pointer ${selectedRowData.length === 0 ? 'opacity-50' : ''}`}
                >
                  Selected Rows ({selectedRowData.length} records)
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* File Format */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">File Format</Label>
            <RadioGroup value={format} onValueChange={(val) => setFormat(val as any)}>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="csv" id="format-csv" />
                <Label htmlFor="format-csv" className="font-normal cursor-pointer">
                  CSV (Comma-Separated Values)
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="excel" id="format-excel" />
                <Label htmlFor="format-excel" className="font-normal cursor-pointer">
                  Excel (.xlsx)
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="pdf" id="format-pdf" />
                <Label htmlFor="format-pdf" className="font-normal cursor-pointer">
                  PDF Document
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Columns Selection */}
          <div className="space-y-3 max-h-48 overflow-y-auto border rounded-md p-3">
            <Label className="text-sm font-medium block">Columns to Export</Label>
            <div className="space-y-2">
              {columns.map((column) => (
                <div key={column} className="flex items-center gap-2">
                  <Checkbox
                    id={`col-${column}`}
                    checked={selectedColumns.has(column)}
                    onCheckedChange={() => handleColumnToggle(column)}
                  />
                  <Label 
                    htmlFor={`col-${column}`} 
                    className="font-normal cursor-pointer capitalize text-sm"
                  >
                    {column.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-blue-50 rounded-md p-3">
            <p className="text-sm text-blue-900">
              You&apos;re exporting <strong>{getDataCount()}</strong> records with{' '}
              <strong>{selectedColumns.size}</strong> columns as <strong>{format.toUpperCase()}</strong>
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={selectedColumns.size === 0 || getDataCount() === 0}>
            Export
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
