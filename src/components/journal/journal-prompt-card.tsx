"use client";

import { getLentDayNumber } from "@/lib/utils/dates";
import { getPrompt } from "@/lib/content/prompts";
import { PILLARS, type PillarType } from "@/lib/constants/pillars";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface JournalPromptCardProps {
  pillar: PillarType;
}

export function JournalPromptCard({ pillar }: JournalPromptCardProps) {
  const config = PILLARS[pillar];
  const dayNumber = getLentDayNumber();
  const isActive = dayNumber >= 1 && dayNumber <= LENT_CONFIG.totalDays;
  const prompt = getPrompt(pillar, isActive ? dayNumber : 1);

  return (
    <div className={cn("glass-card rounded-card p-5 flex flex-col gap-4", config.borderClass)}>
      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: config.mutedColor }}
        >
          <BookOpen className="h-4 w-4" style={{ color: config.color }} />
        </div>
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: config.color }}
          >
            {config.label} · {isActive ? `Day ${dayNumber}` : "Day 1"}
          </p>
          <p className="text-[10px] text-muted-foreground">{prompt.scripture}</p>
        </div>
      </div>

      <p className="font-serif text-sm leading-relaxed text-foreground italic">
        &ldquo;{prompt.text}&rdquo;
      </p>

      <div className="border-t border-border/20 pt-3">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Today&apos;s Reflection
        </p>
        <p className="text-sm leading-relaxed text-foreground/80">{prompt.question}</p>
      </div>
    </div>
  );
}
