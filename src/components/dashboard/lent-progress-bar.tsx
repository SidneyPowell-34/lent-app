"use client";

import { getLentDayNumber, getLentProgress, getDaysRemaining } from "@/lib/utils/dates";
import { getLentPhase, getPhaseMessage, getTodayLiturgicalInfo } from "@/lib/utils/liturgical";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { CalendarDays, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export function LentProgressBar() {
  const dayNumber = getLentDayNumber();
  const progress = getLentProgress();
  const remaining = getDaysRemaining();
  const phase = getLentPhase();
  const phaseMessage = getPhaseMessage(phase);
  const liturgicalInfo = getTodayLiturgicalInfo();

  const isActive = dayNumber >= 1 && dayNumber <= LENT_CONFIG.totalDays;
  const isBeforeLent = dayNumber === 0;

  return (
    <div className="glass-card rounded-card p-6 animate-fade-in">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            <h2 className="font-serif text-lg font-semibold text-foreground">
              Lenten Journey
            </h2>
          </div>
          <p className="mt-1 text-sm italic text-muted-foreground">
            {phaseMessage}
          </p>
        </div>

        {/* Day counter badge */}
        <div className="flex flex-col items-center rounded-xl bg-primary/10 px-4 py-2">
          <span className="font-serif text-2xl font-bold text-primary">
            {isBeforeLent ? "0" : isActive ? dayNumber : LENT_CONFIG.totalDays}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            of {LENT_CONFIG.totalDays}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-5">
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-700 ease-out",
              "bg-gradient-to-r from-primary/70 via-primary to-primary/90"
            )}
            style={{ width: `${progress}%` }}
          />
          {/* Glow effect on the progress tip */}
          {isActive && progress > 0 && (
            <div
              className="absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-primary/30 blur-md"
              style={{ left: `calc(${progress}% - 12px)` }}
            />
          )}
        </div>

        {/* Stats row */}
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {isBeforeLent
              ? `Starts ${LENT_CONFIG.ashWednesday.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
              : `Day ${dayNumber} of ${LENT_CONFIG.totalDays}`}
          </span>
          {isActive && (
            <span className="flex items-center gap-1">
              <Flame className="h-3 w-3 text-primary" />
              {remaining} {remaining === 1 ? "day" : "days"} remaining
            </span>
          )}
          {!isActive && dayNumber > LENT_CONFIG.totalDays && (
            <span>Journey complete</span>
          )}
        </div>
      </div>

      {/* Liturgical date banner */}
      {liturgicalInfo && (
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2.5">
          <p className="text-sm font-medium text-primary">
            ✝ Today: {liturgicalInfo.name}
          </p>
        </div>
      )}
    </div>
  );
}
