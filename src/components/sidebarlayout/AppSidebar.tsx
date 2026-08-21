"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoIcon } from "./logo";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { LatestChange } from "./leatest-changes";
import { AppSearch } from "./app-search";
import { LayoutGridIcon, BarChart3Icon, ShoppingCartIcon, FileTextIcon, UsersIcon, MegaphoneIcon, SettingsIcon, HelpCircleIcon, ActivityIcon, PlusIcon, SearchIcon, ChevronRightIcon } from "lucide-react";

export type SidebarNavItem = {
	title: string;
	url: string;
	icon: ReactNode;
	isActive?: boolean;
	items?: Array<{ title: string; url: string }>;
};

type SidebarSection = {
	label: string;
	items: SidebarNavItem[];
};

const navSections: SidebarSection[] = [
	{
		label: "Overview",
		items: [
			{
				title: "Dashboard",
				url: "/dashboard",
				icon: (
					<LayoutGridIcon
					/>
				),
			},
			{
				title: "Sales",
				url: "/sales",
				icon: (
					<BarChart3Icon
					/>
				),
			},
		],
	},
	{
		label: "Platform",
		items: [
			{
				title: "Users",
				url: "/platform-users",
				icon: (
					<ShoppingCartIcon
					/>
				),
				items: [
					{ title: "All Users", url: "/platform-users" },
					{ title: "Roles", url: "/platform-roles" },
					{ title: "Permissions", url: "/platform-permissions" },
				],
			},
			{
				title: "Products",
				url: "#",
				icon: (
					<FileTextIcon
					/>
				),
				items: [
					{ title: "Catalog", url: "#" },
					{ title: "Inventory", url: "#" },
					{ title: "Collections", url: "#" },
				],
			},
			{
				title: "Customers",
				url: "#",
				icon: (
					<UsersIcon
					/>
				),
			},
			{
				title: "Marketing",
				url: "#",
				icon: (
					<MegaphoneIcon
					/>
				),
			},
		],
	},
	{
		label: "Settings",
		items: [
			{
				title: "Store settings",
				url: "#",
				icon: (
					<SettingsIcon
					/>
				),
				items: [
					{ title: "Store profile", url: "#" },
					{ title: "Shipping & delivery", url: "#" },
					{ title: "Payments", url: "#" },
					{ title: "Staff", url: "#" },
					{ title: "Apps", url: "#" },
				],
			},
		],
	},
];

const footerNavLinks: SidebarNavItem[] = [
	{
		title: "Seller help",
		url: "#",
		icon: (
			<HelpCircleIcon
			/>
		),
	},
	{
		title: "Platform status",
		url: "#",
		icon: (
			<ActivityIcon
			/>
		),
	},
];

export function AppSidebar() {
	const pathname = usePathname();
	const isCurrentRoute = (url: string) => url !== "#" && pathname === url;
	const isItemActive = (item: SidebarNavItem) =>
		isCurrentRoute(item.url) || Boolean(item.items?.some((subItem) => isCurrentRoute(subItem.url)));
	return (
		<Sidebar collapsible="icon" variant="floating">
			<SidebarHeader className="h-14 justify-center">
				<SidebarMenuButton asChild>
					<Link href="/dashboard">
						<LogoIcon />
						<span className="font-medium">Efferd</span>
					</Link>
				</SidebarMenuButton>
			</SidebarHeader>
			<SidebarContent>
				{/* <SidebarGroup>
					<SidebarMenuItem className="flex items-center gap-2">
						<SidebarMenuButton
							className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
							tooltip="Add product"
						>
							<PlusIcon
							/>
							<span>Add product</span>
						</SidebarMenuButton>
						<Button
							aria-label="Search store"
							className="size-8 group-data-[collapsible=icon]:opacity-0"
							size="icon"
							variant="outline"
						>
							<SearchIcon
							/>
							<span className="sr-only">Search store</span>
						</Button>
					</SidebarMenuItem>
				</SidebarGroup> */}
				<SidebarGroup>
					<AppSearch />
				</SidebarGroup>

				{navSections.map((section) => (
					<SidebarGroup key={section.label}>
						<SidebarGroupLabel>{section.label}</SidebarGroupLabel>
						<SidebarMenu>
							{section.items.map((item) => (
								<Collapsible
									asChild
									defaultOpen={isItemActive(item)}
									key={item.title}
								>
									<SidebarMenuItem>
										<SidebarMenuButton
											asChild
											isActive={isItemActive(item)}
											tooltip={item.title}
										>
											<Link href={item.url}>
												{item.icon}
												<span>{item.title}</span>
											</Link>
										</SidebarMenuButton>
										{item.items?.length ? (
											<>
												<CollapsibleTrigger asChild>
													<SidebarMenuAction className="data-[state=open]:rotate-90">
														<ChevronRightIcon
														/>
														<span className="sr-only">Toggle</span>
													</SidebarMenuAction>
												</CollapsibleTrigger>
												<CollapsibleContent>
													<SidebarMenuSub>
														{item.items.map((subItem) => (
															<SidebarMenuSubItem key={subItem.title}>
																<SidebarMenuSubButton asChild>
																<Link href={subItem.url}>
																	<span>{subItem.title}</span>
																</Link>
																</SidebarMenuSubButton>
															</SidebarMenuSubItem>
														))}
													</SidebarMenuSub>
												</CollapsibleContent>
											</>
										) : null}
									</SidebarMenuItem>
								</Collapsible>
							))}
						</SidebarMenu>
					</SidebarGroup>
				))}
			</SidebarContent>
			<SidebarFooter>
				<LatestChange />
				<SidebarMenu className="mt-2">
					{footerNavLinks.map((item) => (
						<SidebarMenuItem key={item.title}>
							<SidebarMenuButton
								asChild
								className="text-muted-foreground"
								isActive={false}
								size="sm"
							>
								<a href={item.url}>
									{item.icon}
									<span>{item.title}</span>
								</a>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
