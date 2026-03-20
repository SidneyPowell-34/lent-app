"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/constants/routes";
import { StepIndicator } from "./step-indicator";
import { PILLARS } from "@/lib/constants/pillars";
import { Loader2, ArrowRight, ArrowLeft } from "lucide-react";

const PILLAR_FIELDS = [
  {
    key: "prayer" as const,
    field: "prayer_goal",
    placeholder:
      "e.g., Pray the Rosary daily, attend daily Mass twice a week...",
  },
  {
    key: "fasting" as const,
    field: "fasting_goal",
    placeholder:
      "e.g., Give up social media, fast from snacking between meals...",
  },
  {
    key: "almsgiving" as const,
    field: "almsgiving_goal",
    placeholder:
      "e.g., Volunteer at the food bank weekly, donate to charity...",
  },
] as const;

export function GoalsStep() {
  const [prayerGoal, setPrayerGoal] = useState("");
  const [fastingGoal, setFastingGoal] = useState("");
  const [almsgivingGoal, setAlmsgivingGoal] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const values = {
    prayer: prayerGoal,
    fasting: fastingGoal,
    almsgiving: almsgivingGoal,
  };

  const setters = {
    prayer: setPrayerGoal,
    fasting: setFastingGoal,
    almsgiving: setAlmsgivingGoal,
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in.");
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        prayer_goal: prayerGoal || null,
        fasting_goal: fastingGoal || null,
        almsgiving_goal: almsgivingGoal || null,
      })
      .eq("id", user.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    router.push(ROUTES.ONBOARDING_PILLARS);
  }

  return (
    <div className="animate-fade-in">
      <StepIndicator currentStep={2} />

      <div className="mb-6 text-center">
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Set Your Lenten Goals
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          What do you want to commit to this Lent? Don&apos;t worry, you
          can always change these later.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {PILLAR_FIELDS.map(({ key, placeholder }) => {
          const pillar = PILLARS[key];
          const Icon = pillar.icon;

          return (
            <div key={key} className="space-y-2">
              <Label
                htmlFor={key}
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                <Icon
                  className="h-4 w-4"
                  style={{ color: pillar.color }}
                />
                {pillar.label} Goal
              </Label>
              <Textarea
                id={key}
                value={values[key]}
                onChange={(e) => setters[key](e.target.value)}
                placeholder={placeholder}
                className="rounded-input bg-background"
                rows={2}
              />
            </div>
          );
        })}

        {error && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            className="rounded-button"
            onClick={() => router.push(ROUTES.ONBOARDING)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            type="submit"
            className="flex-1 rounded-button bg-primary font-medium shadow-glow transition-all hover:shadow-glow-lg"
            disabled={loading}
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
