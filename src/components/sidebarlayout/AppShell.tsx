import { FullWidthDivider } from "./FullWidthDivider";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppNavbar } from "./AppNavbar";
import { AppSidebar } from "./AppSidebar";
import { DashboardSkeleton } from "./DashboardSkeleton";

export function AppShell() {
	return (
		<div className="overflow-hidden">
			<SidebarProvider className="relative mx-auto h-svh w-full max-w-5xl lg:border-x">
				<FullWidthDivider className="top-14 z-60 -translate-y-px" />
				<AppSidebar />
				<SidebarInset>
					<AppNavbar />
					<div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 md:p-6">
						<DashboardSkeleton />
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
