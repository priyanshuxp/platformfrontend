//components/table/filter-sidebar.tsx

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { X } from 'lucide-react';
import { DataRow } from './columns';

interface FilterSidebarProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onApplyFilters: (filters: FilterState) => void;
  data: DataRow[];
}

export interface FilterState {
  firstName?: string;
  lastName?: string;
  email?: string;
  jobTitle?: string;
  sexType?: string[];
  dateFrom?: string;
  dateTo?: string;
}

export function FilterSidebar({ isOpen, onOpenChange, onApplyFilters, data }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({});

  const genderOptions = Array.from(new Set(data.map(d => d.sexType)));
  const jobTitles = Array.from(new Set(data.map(d => d.jobTitle))).sort();

  const handleApply = () => {
    onApplyFilters(filters);
    onOpenChange(false);
  };

  const handleClear = () => {
    setFilters({});
    onApplyFilters({});
  };

  const handleGenderChange = (gender: string, checked: boolean) => {
    const current = filters.sexType || [];
    if (checked) {
      setFilters({ ...filters, sexType: [...current, gender] });
    } else {
      setFilters({ ...filters, sexType: current.filter(g => g !== gender) });
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity"
          onClick={() => onOpenChange(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 h-screen w-full max-w-sm bg-white shadow-lg transform transition-transform duration-300 ease-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 border-b bg-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Filters</h2>
            <p className="text-sm text-gray-500">Refine your data</p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close sidebar</span>
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 p-6">
          {/* First Name Filter */}
          <div>
            <Label htmlFor="firstName" className="text-sm font-medium">
              First Name
            </Label>
            <Input
              id="firstName"
              placeholder="Search first name..."
              value={filters.firstName || ''}
              onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
              className="mt-2"
            />
          </div>

          {/* Last Name Filter */}
          <div>
            <Label htmlFor="lastName" className="text-sm font-medium">
              Last Name
            </Label>
            <Input
              id="lastName"
              placeholder="Search last name..."
              value={filters.lastName || ''}
              onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
              className="mt-2"
            />
          </div>

          {/* Email Filter */}
          <div>
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <Input
              id="email"
              placeholder="Search email..."
              value={filters.email || ''}
              onChange={(e) => setFilters({ ...filters, email: e.target.value })}
              className="mt-2"
            />
          </div>

          {/* Gender Filter */}
          <div>
            <Label className="text-sm font-medium">Gender</Label>
            <div className="mt-3 space-y-2">
              {genderOptions.map((gender) => (
                <div key={gender} className="flex items-center gap-2">
                  <Checkbox
                    id={`gender-${gender}`}
                    checked={filters.sexType?.includes(gender) || false}
                    onCheckedChange={(checked) =>
                      handleGenderChange(gender, checked as boolean)
                    }
                  />
                  <Label
                    htmlFor={`gender-${gender}`}
                    className="text-sm font-normal capitalize cursor-pointer"
                  >
                    {gender}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Job Title Filter */}
          <div>
            <Label htmlFor="jobTitle" className="text-sm font-medium">
              Job Title
            </Label>
            <Input
              id="jobTitle"
              placeholder="Search job title..."
              value={filters.jobTitle || ''}
              onChange={(e) => setFilters({ ...filters, jobTitle: e.target.value })}
              className="mt-2"
            />
          </div>

          {/* Date Range Filter */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Date Range</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="dateFrom" className="text-xs text-gray-600">
                  From
                </Label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                  className="mt-1 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="dateTo" className="text-xs text-gray-600">
                  To
                </Label>
                <Input
                  id="dateTo"
                  type="date"
                  value={filters.dateTo || ''}
                  onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                  className="mt-1 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 border-t bg-white p-4">
          <div className="flex gap-2">
            <Button onClick={handleApply} className="flex-1" size="sm">
              Apply
            </Button>
            <Button variant="outline" onClick={handleClear} className="flex-1" size="sm">
              Clear
            </Button>
            <Button variant="ghost" onClick={() => onOpenChange(false)} className="flex-1" size="sm">
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
