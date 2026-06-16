import { PlatformPermissionsTable } from "@/modules/platformpermissions/platformPermissionsTable"

export default function PlatformPermissionsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <PlatformPermissionsTable />
      </div>
    </main>
  )
}
