//components/table/filter-drawer.tsx

'use client';

import { useState } from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { DataRow } from './columns';

interface FilterDrawerProps {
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

export function FilterDrawer({ isOpen, onOpenChange, onApplyFilters, data }: FilterDrawerProps) {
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
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent className="max-w-md">
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Refine your data with advanced filters</DrawerDescription>
        </DrawerHeader>

        <div className="space-y-6 overflow-y-auto p-6">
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
          <div className="space-y-3">
            <Label className="text-sm font-medium">Date Range</Label>
            <div>
              <Label htmlFor="dateFrom" className="text-xs text-gray-600">
                From
              </Label>
              <Input
                id="dateFrom"
                type="date"
                value={filters.dateFrom || ''}
                onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                className="mt-1"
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
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-2 border-t p-6">
          <Button variant="outline" onClick={handleClear} className="flex-1">
            Clear
          </Button>
          <DrawerClose asChild>
            <Button variant="outline" className="flex-1">
              Cancel
            </Button>
          </DrawerClose>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
