"use client";

import { formatLentDate } from "@/lib/utils/dates";
import { isFastingDay, isAbstinenceDay, getTodayLiturgicalInfo } from "@/lib/utils/liturgical";
import { PILLARS } from "@/lib/constants/pillars";
import { Sunrise, UtensilsCrossed, Fish, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface DailyOverviewProps {
  goals: {
    prayer_goal: string | null;
    fasting_goal: string | null;
    almsgiving_goal: string | null;
  };
}

export function DailyOverview({ goals }: DailyOverviewProps) {
  const today = new Date();
  const formattedDate = formatLentDate(today);
  const fasting = isFastingDay(today);
  const abstinence = isAbstinenceDay(today);
  const liturgical = getTodayLiturgicalInfo(today);

  // Build today's reminders
  const reminders: { icon: React.ReactNode; text: string; color: string }[] = [];

  if (fasting) {
    reminders.push({
      icon: <UtensilsCrossed className="h-4 w-4" />,
      text: "Day of obligatory fasting",
      color: PILLARS.fasting.color,
    });
  }

  if (abstinence) {
    reminders.push({
      icon: <Fish className="h-4 w-4" />,
      text: "Friday abstinence from meat",
      color: PILLARS.fasting.color,
    });
  }

  // Show active goals as today's focus items
  const focusItems: { pillar: string; goal: string; color: string }[] = [];

  if (goals.prayer_goal) {
    focusItems.push({
      pillar: "Prayer",
      goal: goals.prayer_goal,
      color: PILLARS.prayer.color,
    });
  }
  if (goals.fasting_goal) {
    focusItems.push({
      pillar: "Fasting",
      goal: goals.fasting_goal,
      color: PILLARS.fasting.color,
    });
  }
  if (goals.almsgiving_goal) {
    focusItems.push({
      pillar: "Almsgiving",
      goal: goals.almsgiving_goal,
      color: PILLARS.almsgiving.color,
    });
  }

  return (
    <div className="glass-card rounded-card p-6 animate-fade-in">
      <div className="flex items-center gap-2">
        <Sunrise className="h-5 w-5 text-primary" />
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Today
        </h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{formattedDate}</p>

      {/* Liturgical notices */}
      {(reminders.length > 0 || liturgical) && (
        <div className="mt-4 space-y-2">
          {liturgical && (
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                {liturgical.name}
              </span>
            </div>
          )}
          {reminders.map((reminder, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-lg px-3 py-2"
              style={{ backgroundColor: `${reminder.color}10` }}
            >
              <span style={{ color: reminder.color }}>{reminder.icon}</span>
              <span className="text-sm font-medium" style={{ color: reminder.color }}>
                {reminder.text}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Today's focus (from goals) */}
      {focusItems.length > 0 ? (
        <div className="mt-5">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Your Lenten Goals
          </h3>
          <div className="space-y-2">
            {focusItems.map((item) => (
              <div
                key={item.pillar}
                className={cn(
                  "flex items-start gap-3 rounded-xl px-4 py-3",
                  "border border-border/20 transition-colors hover:border-border/40"
                )}
              >
                <div
                  className="mt-0.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: item.color }}
                  >
                    {item.pillar}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-sm text-foreground/80">
                    {item.goal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-border/30 px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground/60">
            Set your Lenten goals in the pillar pages to see them here.
          </p>
        </div>
      )}
    </div>
  );
}
