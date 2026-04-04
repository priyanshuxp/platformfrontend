// import React from 'react'

// const page = () => {
//   return (
//     <div>Dashboard</div>
//   )
// }

// export default page


import { DataTable } from '@/components/table/data-table';
import fakeData from '@/data/fakedata.json';

export const metadata = {
  title: 'Data Table | Enterprise Management',
  description: 'Advanced data table with filtering, sorting, and bulk actions',
};

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            Data Management
          </h1>
          <p className="text-muted-foreground">
            Manage your data with advanced filtering, sorting, and bulk operations
          </p>
        </div>

        {/* Table Container */}
        <div className="rounded-lg border border-border bg-card shadow-sm">
          <div className="p-6">
            <DataTable data={fakeData} />
          </div>
        </div>

        {/* Footer Info */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Total Records</p>
            <p className="text-2xl font-bold text-foreground">
              {fakeData.length}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Default Page Size</p>
            <p className="text-2xl font-bold text-foreground">25</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Features</p>
            <p className="text-2xl font-bold text-foreground">6+</p>
          </div>
        </div>
      </div>
    </main>
  );
}