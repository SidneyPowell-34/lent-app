import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { PILLAR_LIST } from "@/lib/constants/pillars";
import type { PillarType } from "@/lib/constants/pillars";

import { LentProgressBar } from "@/components/dashboard/lent-progress-bar";
import { PillarSummaryCard } from "@/components/dashboard/pillar-summary-card";
import { DailyOverview } from "@/components/dashboard/daily-overview";
import { StreakCounter } from "@/components/dashboard/streak-counter";
import { QuickActions } from "@/components/dashboard/quick-actions";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(ROUTES.LOGIN);
  }

  // Fetch profile with goal data
  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "display_name, prayer_goal, fasting_goal, almsgiving_goal, primary_pillar"
    )
    .eq("id", user.id)
    .single();

  const goals = {
    prayer_goal: profile?.prayer_goal ?? null,
    fasting_goal: profile?.fasting_goal ?? null,
    almsgiving_goal: profile?.almsgiving_goal ?? null,
  };

  const goalMap: Record<PillarType, string | null> = {
    prayer: profile?.prayer_goal ?? null,
    fasting: profile?.fasting_goal ?? null,
    almsgiving: profile?.almsgiving_goal ?? null,
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome section */}
      <div>
        <p className="mb-1 font-script text-lg text-primary/70">Welcome</p>
        <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
          {profile?.display_name || user.email}
        </h1>
      </div>

      {/* Lent Progress Bar */}
      <LentProgressBar />

      {/* Two-column layout: Daily Overview + Streak */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DailyOverview goals={goals} />
        <StreakCounter />
      </div>

      {/* Pillar Summary Cards */}
      <div>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          The Three Pillars
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLAR_LIST.map((pillar) => (
            <PillarSummaryCard
              key={pillar.id}
              pillar={pillar.id}
              goal={goalMap[pillar.id]}
              isPrimary={profile?.primary_pillar === pillar.id}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions />
    </div>
  );
}
