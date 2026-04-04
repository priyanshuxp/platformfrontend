import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppNavbar } from "./AppNavbar";
import { AppSidebar } from "./AppSidebar";
import { DashboardSkeleton } from "./DashboardSkeleton";

// export function AppShell() {
// 	return (
// 		<SidebarProvider>
// 			<AppSidebar />
// 			<SidebarInset className="p-4 md:p-6">
// 				<AppNavbar />
// 				<div className="flex flex-1 flex-col gap-4 overflow-y-auto">
// 					<DashboardSkeleton />
// 				</div>
// 			</SidebarInset>
// 		</SidebarProvider>
// 	);
// }

export function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="p-4 md:p-6">
        <AppNavbar />

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto">
          {children}   
        </div>
        
      </SidebarInset>
    </SidebarProvider>
  );
}