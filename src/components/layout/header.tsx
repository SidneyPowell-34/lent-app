"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Cross } from "lucide-react";
import { cn } from "@/lib/utils";
import { getPageTitle, USER_MENU_ITEMS } from "@/lib/constants/navigation";
import { createClient } from "@/lib/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  user: { email: string; id: string };
  profile: { display_name: string | null; avatar_url: string | null } | null;
}

export function Header({ user, profile }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const pageTitle = getPageTitle(pathname);
  const displayName = profile?.display_name || user.email;
  const initials = (profile?.display_name || user.email || "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="glass-header sticky top-0 z-30 flex h-14 items-center border-b border-border/50 px-4 md:px-6 lg:px-8">
      {/* Mobile logo (hidden on desktop where sidebar has it) */}
      <div className="flex items-center gap-2 lg:hidden">
        <Cross className="h-4 w-4 text-primary" />
        <span className="font-serif text-lg font-semibold text-foreground">
          Lent
        </span>
      </div>

      {/* Page title (desktop only — on mobile, logo takes the space) */}
      <h1 className="hidden font-serif text-lg font-semibold tracking-tight text-foreground lg:block">
        {pageTitle}
      </h1>

      {/* Spacer */}
      <div className="flex-1" />

      {/* User avatar + dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className={cn(
              "flex items-center gap-2 rounded-full outline-none",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              "transition-opacity hover:opacity-80"
            )}
          >
            <Avatar size="default">
              {profile?.avatar_url && (
                <AvatarImage
                  src={profile.avatar_url}
                  alt={displayName ?? ""}
                />
              )}
              <AvatarFallback className="bg-primary/20 text-primary text-xs">
                {initials}
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          {/* User info */}
          <div className="px-2 py-2">
            <p className="truncate text-sm font-medium">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>

          <DropdownMenuSeparator />

          {/* Menu items */}
          {USER_MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <DropdownMenuItem key={item.href} asChild>
                <Link href={item.href} className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </DropdownMenuItem>
            );
          })}

          <DropdownMenuSeparator />

          {/* Sign out */}
          <DropdownMenuItem
            onClick={handleSignOut}
            className="flex items-center gap-2 text-destructive focus:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
