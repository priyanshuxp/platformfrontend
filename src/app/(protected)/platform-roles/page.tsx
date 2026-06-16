import { PlatformRolesTable } from "@/modules/platformroles/platformRolesTable"

export default function PlatformRolesPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <PlatformRolesTable />
      </div>
    </main>
  )
}
