"use client";

import { getLentDayNumber } from "@/lib/utils/dates";
import { getPrompt } from "@/lib/content/prompts";
import type { PillarType } from "@/lib/constants/pillars";
import { PILLARS } from "@/lib/constants/pillars";
import { ROUTES } from "@/lib/constants/routes";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import Link from "next/link";
import { BookOpen, NotebookPen, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReflectPromptProps {
  pillar: PillarType;
}

const JOURNAL_ROUTES: Record<PillarType, string> = {
  prayer: ROUTES.JOURNAL,
  fasting: ROUTES.JOURNAL,
  almsgiving: ROUTES.JOURNAL,
};

export function ReflectPrompt({ pillar }: ReflectPromptProps) {
  const config = PILLARS[pillar];
  const dayNumber = getLentDayNumber();

  const isActive = dayNumber >= 1 && dayNumber <= LENT_CONFIG.totalDays;
  const promptDay = isActive ? dayNumber : 1;
  const prompt = getPrompt(pillar, promptDay);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Day indicator */}
      {isActive && (
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" style={{ color: config.color }} />
          <span className="text-sm font-medium text-muted-foreground">
            Day {dayNumber} of {LENT_CONFIG.totalDays}
          </span>
        </div>
      )}

      {/* Scripture card */}
      <div
        className={cn("glass-card rounded-card p-6", config.borderClass)}
      >
        <div className="flex items-start gap-3">
          <div
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: config.mutedColor }}
          >
            <BookOpen className="h-4 w-4" style={{ color: config.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="mb-1 text-xs font-semibold uppercase tracking-wider"
              style={{ color: config.color }}
            >
              {prompt.scripture}
            </p>
            <p className="font-serif text-base leading-relaxed text-foreground italic">
              &ldquo;{prompt.text}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Reflection question */}
      <div className="glass-card rounded-card p-6">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Today&apos;s Reflection
        </h3>
        <p className="text-base leading-relaxed text-foreground">
          {prompt.question}
        </p>
      </div>

      {/* Journal CTA */}
      <Link
        href={ROUTES.JOURNAL}
        className={cn(
          "flex items-center justify-center gap-2 rounded-card px-6 py-4",
          "border border-border/30 transition-all duration-200",
          "hover:border-border/60 hover:bg-muted/30"
        )}
      >
        <NotebookPen className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">
          Write in Journal
        </span>
      </Link>

      {/* Navigation hint */}
      <p className="text-center text-xs text-muted-foreground/60 italic">
        A new reflection each day of Lent
      </p>
    </div>
  );
}
