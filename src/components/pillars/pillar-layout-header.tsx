"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PILLARS, type PillarType } from "@/lib/constants/pillars";
import { cn } from "@/lib/utils";
import { ClipboardList, BookOpen } from "lucide-react";

interface PillarLayoutHeaderProps {
  pillar: PillarType;
  isPrimary: boolean;
  planHref: string;
  reflectHref: string;
}

export function PillarLayoutHeader({
  pillar,
  isPrimary,
  planHref,
  reflectHref,
}: PillarLayoutHeaderProps) {
  const pathname = usePathname();
  const config = PILLARS[pillar];
  const Icon = config.icon;

  const isReflect = pathname.startsWith(reflectHref);
  const isPlan = !isReflect;

  return (
    <div className={cn("glass-card rounded-card p-6", config.borderClass)}>
      {/* Hero section */}
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
          style={{ backgroundColor: config.mutedColor }}
        >
          <Icon className="h-6 w-6" style={{ color: config.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-serif text-2xl font-bold text-foreground">
              {config.label}
            </h1>
            {isPrimary && (
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: config.mutedColor,
                  color: config.color,
                }}
              >
                Primary Focus
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {config.description}
          </p>
        </div>
      </div>

      {/* Tab bar */}
      <div className="mt-5 flex gap-1 rounded-xl border border-border/20 bg-muted/30 p-1">
        <Link
          href={planHref}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150",
            isPlan
              ? "text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          style={isPlan ? { backgroundColor: config.color } : {}}
        >
          <ClipboardList className="h-4 w-4" />
          Plan
        </Link>
        <Link
          href={reflectHref}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150",
            isReflect
              ? "text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          style={isReflect ? { backgroundColor: config.color } : {}}
        >
          <BookOpen className="h-4 w-4" />
          Reflect
        </Link>
      </div>
    </div>
  );
}
