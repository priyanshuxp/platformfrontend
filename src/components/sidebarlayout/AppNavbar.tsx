"use client";
import { cn } from "@/lib/utils";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbList,
	BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CustomSidebarTrigger } from "./custom-sidebar-trigger";
import { NavUser } from "./NavUser";
import { ThemeSwitcher } from "./theme-switcher";
import { HelpCircleIcon, BellIcon } from "lucide-react";

export function AppNavbar() {
	return (
		<header
			className={cn(
				"pxx-4 mb-6 flex items-center justify-between gap-2 md:px-2"
			)}
		>
			<div className="flex items-center gap-3">
				<CustomSidebarTrigger />
				<Separator
					className="mr-2 h-4 data-[orientation=vertical]:self-center"
					orientation="vertical"
				/>
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbPage>Dashboard</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>
			</div>
			<div className="flex items-center gap-3">
				<ThemeSwitcher />
				<Button size="icon-sm" variant="outline">
						<HelpCircleIcon
						/>
					</Button>
					<Button aria-label="Notifications" size="icon-sm" variant="outline">
						<BellIcon
						/>
					</Button>
					<Separator
						className="h-4 data-[orientation=vertical]:self-center"
						orientation="vertical"
					/>
				<NavUser />
			</div>
		</header>
	);
}
