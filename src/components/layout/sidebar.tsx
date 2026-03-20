"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Cross, ChevronDown, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAIN_NAV, type NavItem } from "@/lib/constants/navigation";
import { PILLARS } from "@/lib/constants/pillars";
import { createClient } from "@/lib/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  user: { email: string; id: string };
  profile: { display_name: string | null; avatar_url: string | null } | null;
}

export function Sidebar({ user, profile }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const displayName = profile?.display_name || user.email;
  const initials = (profile?.display_name || user.email || "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside className="glass-nav fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col border-r border-sidebar-border lg:flex">
      {/* Logo */}
      <div className="flex h-14 items-center gap-3 border-b border-sidebar-border px-6">
        <Cross className="h-5 w-5 text-primary" />
        <span className="font-serif text-xl font-semibold tracking-tight text-sidebar-foreground">
          Lent
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {MAIN_NAV.map((item) => (
            <SidebarItem key={item.href} item={item} pathname={pathname} />
          ))}
        </ul>
      </nav>

      {/* User section */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar size="default">
            {profile?.avatar_url && (
              <AvatarImage src={profile.avatar_url} alt={displayName ?? ""} />
            )}
            <AvatarFallback className="bg-primary/20 text-primary text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 truncate">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              {displayName}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSignOut}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </aside>
  );
}

function SidebarItem({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const hasChildren = item.children && item.children.length > 0;
  const isActive = pathname === item.href;
  const isChildActive = hasChildren
    ? item.children!.some((child) => pathname === child.href)
    : false;
  const isExpanded = isActive || isChildActive;

  const [open, setOpen] = useState(isExpanded);

  // Get pillar color for active state
  const pillarColor = item.pillar ? PILLARS[item.pillar].color : undefined;
  const Icon = item.icon;

  if (hasChildren) {
    return (
      <li>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200",
            isActive || isChildActive
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          )}
          style={
            (isActive || isChildActive) && pillarColor
              ? {
                  borderLeft: `3px solid ${pillarColor}`,
                  boxShadow: `-4px 0 12px ${pillarColor}33`,
                }
              : undefined
          }
        >
          <Icon
            className="h-5 w-5 shrink-0"
            style={
              pillarColor && (isActive || isChildActive)
                ? { color: pillarColor }
                : undefined
            }
          />
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>

        {/* Sub-items */}
        <ul
          className={cn(
            "overflow-hidden transition-all duration-200",
            open ? "mt-1 max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          {item.children!.map((child) => {
            const ChildIcon = child.icon;
            const isChildItemActive = pathname === child.href;

            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg py-2 pl-11 pr-3 text-sm transition-colors duration-200",
                    isChildItemActive
                      ? "text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/60 hover:text-sidebar-foreground/90"
                  )}
                >
                  <ChildIcon className="h-4 w-4 shrink-0" />
                  <span>{child.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={item.href}
        className={cn(
          "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200",
          isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        )}
        style={
          isActive
            ? {
                borderLeft: "3px solid var(--sidebar-primary)",
                boxShadow: "-4px 0 12px hsla(263, 80%, 60%, 0.15)",
              }
            : undefined
        }
      >
        <Icon className="h-5 w-5 shrink-0" />
        <span>{item.label}</span>
      </Link>
    </li>
  );
}
