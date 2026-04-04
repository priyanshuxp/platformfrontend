// import { AppShell } from "@/components/sidebarlayout/AppShell";

// export default function ProtectedLayout() {
// 	return <AppShell />;
// }

import { AppShell } from "@/components/sidebarlayout/AppShell";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}