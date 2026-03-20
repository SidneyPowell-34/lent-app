"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MOBILE_TABS } from "@/lib/constants/navigation";
import { PILLARS, PILLAR_LIST } from "@/lib/constants/pillars";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  GraduationCap,
  ClipboardList,
  Lightbulb,
} from "lucide-react";

const PILLAR_SUB_ROUTES = [
  { label: "Overview", segment: "", icon: null },
  { label: "Learn", segment: "/learn", icon: GraduationCap },
  { label: "Plan", segment: "/plan", icon: ClipboardList },
  { label: "Reflect", segment: "/reflect", icon: Lightbulb },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const [pillarsOpen, setPillarsOpen] = useState(false);

  return (
    <>
      {/* Bottom tab bar */}
      <nav className="glass-nav safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border/50 lg:hidden">
        <div className="flex h-16 items-center justify-around px-2">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isPillarsTab = tab.label === "Pillars";
            const isActive = isPillarsTab
              ? ["/prayer", "/fasting", "/almsgiving"].some((p) =>
                  pathname.startsWith(p)
                )
              : pathname === tab.href ||
                (tab.href !== "/dashboard" && pathname.startsWith(tab.href));

            if (isPillarsTab) {
              return (
                <button
                  key={tab.label}
                  onClick={() => setPillarsOpen(true)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground/50 hover:text-muted-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px] font-medium tracking-wide">
                    {tab.label}
                  </span>
                  {isActive && (
                    <div className="absolute bottom-1 h-0.5 w-6 rounded-full bg-primary shadow-glow-sm" />
                  )}
                </button>
              );
            }

            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground/50 hover:text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-medium tracking-wide">
                  {tab.label}
                </span>
                {isActive && (
                  <div className="absolute bottom-1 h-0.5 w-6 rounded-full bg-primary shadow-glow-sm" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Pillars sheet */}
      <Sheet open={pillarsOpen} onOpenChange={setPillarsOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl pb-8">
          <SheetHeader className="pb-2">
            <SheetTitle className="font-serif text-lg">
              Three Pillars of Lent
            </SheetTitle>
          </SheetHeader>

          <div className="space-y-4 px-2">
            {PILLAR_LIST.map((pillar) => {
              const PillarIcon = pillar.icon;

              return (
                <div key={pillar.id} className="space-y-1">
                  {/* Pillar header */}
                  <div className="flex items-center gap-2 px-2">
                    <PillarIcon
                      className="h-5 w-5"
                      style={{ color: pillar.color }}
                    />
                    <span
                      className="font-serif text-base font-semibold"
                      style={{ color: pillar.color }}
                    >
                      {pillar.label}
                    </span>
                  </div>

                  {/* Sub-routes */}
                  <div className="grid grid-cols-4 gap-1">
                    {PILLAR_SUB_ROUTES.map((route) => {
                      const href = `/${pillar.id}${route.segment}`;
                      const isActive = pathname === href;
                      const RouteIcon = route.icon || pillar.icon;

                      return (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setPillarsOpen(false)}
                          className={cn(
                            "flex flex-col items-center gap-1 rounded-xl p-3 text-center transition-colors",
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground hover:text-foreground/80"
                          )}
                          style={
                            isActive
                              ? {
                                  backgroundColor: `${pillar.color}15`,
                                  color: pillar.color,
                                }
                              : undefined
                          }
                        >
                          <RouteIcon className="h-5 w-5" />
                          <span className="text-[11px] font-medium">
                            {route.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
