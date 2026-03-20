"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import { StepIndicator } from "./step-indicator";
import { Loader2, ArrowRight, Sparkles } from "lucide-react";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { getDaysRemaining } from "@/lib/utils/dates";

export function CompleteStep() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const daysRemaining = getDaysRemaining();

  async function handleComplete() {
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
      .update({ onboarding_completed: true })
      .eq("id", user.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    router.push(ROUTES.DASHBOARD);
    router.refresh();
  }

  return (
    <div className="animate-fade-in">
      <StepIndicator currentStep={4} />

      <div className="flex flex-col items-center text-center">
        {/* Celebratory icon */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 animate-glow-pulse">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>

        <p className="mb-3 font-script text-lg text-primary/70">
          God bless your journey
        </p>
        <h1 className="mb-4 font-serif text-3xl font-bold text-foreground">
          You&apos;re All Set!
        </h1>
        <p className="mb-8 max-w-md text-muted-foreground">
          Your Lenten journey is ready to begin.
          {daysRemaining > 0 &&
          daysRemaining <= LENT_CONFIG.totalDays
            ? ` ${daysRemaining} days remain in this season of grace.`
            : " May this season draw you closer to Christ."}
        </p>

        {error && (
          <div className="mb-6 w-full rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <Button
          onClick={handleComplete}
          className="rounded-button bg-primary px-8 font-medium shadow-glow transition-all hover:scale-[1.02] hover:shadow-glow-lg"
          size="lg"
          disabled={loading}
        >
          {loading && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          Go to Dashboard
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
