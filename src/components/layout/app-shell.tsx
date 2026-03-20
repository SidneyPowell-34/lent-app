"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";

interface AppShellProps {
  children: React.ReactNode;
  user: { email: string; id: string };
  profile: { display_name: string | null; avatar_url: string | null } | null;
}

export function AppShell({ children, user, profile }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <Sidebar user={user} profile={profile} />

      {/* Main content area (offset for sidebar on desktop) */}
      <div className="flex min-h-screen flex-col lg:pl-[280px]">
        {/* Sticky header */}
        <Header user={user} profile={profile} />

        {/* Page content — extra bottom padding on mobile for tab bar */}
        <main className="flex-1 p-4 pb-24 md:p-6 md:pb-24 lg:p-8 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile bottom tabs */}
      <MobileNav />
    </div>
  );
}
