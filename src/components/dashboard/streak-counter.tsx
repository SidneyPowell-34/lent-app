"use client";

import { getLentDayNumber } from "@/lib/utils/dates";
import { getLentPhase } from "@/lib/utils/liturgical";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { Flame, TrendingUp, Calendar } from "lucide-react";

interface StreakCounterProps {
  /** Number of consecutive days with completed events. Placeholder until Phase 6. */
  streak?: number;
}

export function StreakCounter({ streak = 0 }: StreakCounterProps) {
  const dayNumber = getLentDayNumber();
  const phase = getLentPhase();
  const isActive = dayNumber >= 1 && dayNumber <= LENT_CONFIG.totalDays;

  // Calculate week of Lent (1-7)
  const weekOfLent = isActive ? Math.ceil(dayNumber / 7) : 0;
  const dayOfWeek = isActive ? ((dayNumber - 1) % 7) + 1 : 0;

  return (
    <div className="glass-card rounded-card p-6 animate-fade-in">
      <div className="flex items-center gap-2">
        <Flame className="h-5 w-5 text-primary" />
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Your Progress
        </h2>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-4">
        {/* Streak */}
        <div className="flex flex-col items-center rounded-xl bg-primary/5 px-3 py-4">
          <Flame className="mb-1.5 h-5 w-5 text-primary" />
          <span className="font-serif text-2xl font-bold text-foreground">
            {streak}
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Day Streak
          </span>
        </div>

        {/* Week */}
        <div className="flex flex-col items-center rounded-xl bg-primary/5 px-3 py-4">
          <Calendar className="mb-1.5 h-5 w-5 text-primary" />
          <span className="font-serif text-2xl font-bold text-foreground">
            {isActive ? weekOfLent : "—"}
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Week
          </span>
        </div>

        {/* Consistency */}
        <div className="flex flex-col items-center rounded-xl bg-primary/5 px-3 py-4">
          <TrendingUp className="mb-1.5 h-5 w-5 text-primary" />
          <span className="font-serif text-2xl font-bold text-foreground">
            {isActive && dayNumber > 0
              ? `${Math.round((streak / dayNumber) * 100)}%`
              : "—"}
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Consistency
          </span>
        </div>
      </div>

      {/* Weekly progress dots */}
      {isActive && (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Week {weekOfLent} Progress
            </span>
            <span className="text-xs text-muted-foreground">
              Day {dayOfWeek} of 7
            </span>
          </div>
          <div className="flex gap-1.5">
            {Array.from({ length: 7 }, (_, i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all ${
                  i < dayOfWeek
                    ? "bg-primary shadow-glow-sm"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Encouragement */}
      <p className="mt-4 text-center text-xs italic text-muted-foreground/70">
        {streak === 0 && isActive
          ? "Complete your first commitment to start your streak!"
          : streak >= 7
            ? "A full week of faithfulness — keep going!"
            : streak >= 3
              ? "Building momentum. Stay consistent!"
              : isActive
                ? "Every step on this journey matters."
                : phase === "before-lent"
                  ? "Your journey will begin soon."
                  : "Well done, faithful servant."}
      </p>
    </div>
  );
}
