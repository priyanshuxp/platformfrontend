import { PlatformUsersTable } from "@/modules/platformusers/platformUsersTable"

export default function platformUsersPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <PlatformUsersTable/>
      </div>
    </main>
  )
}
