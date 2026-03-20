"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import { StepIndicator } from "./step-indicator";
import { PILLAR_LIST, type PillarType } from "@/lib/constants/pillars";
import { cn } from "@/lib/utils";
import { Loader2, ArrowRight, ArrowLeft, Check } from "lucide-react";

export function PillarFocusStep() {
  const [selectedPillar, setSelectedPillar] = useState<PillarType | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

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

    // Save primary pillar (optional — user can skip)
    if (selectedPillar) {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ primary_pillar: selectedPillar })
        .eq("id", user.id);

      if (updateError) {
        setError(updateError.message);
        setLoading(false);
        return;
      }
    }

    router.push(ROUTES.ONBOARDING_COMPLETE);
  }

  return (
    <div className="animate-fade-in">
      <StepIndicator currentStep={3} />

      <div className="mb-6 text-center">
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Choose Your Primary Focus
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Which pillar of Lent do you want to focus on most? This helps
          personalize your experience.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-4">
          {PILLAR_LIST.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = selectedPillar === pillar.id;

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() =>
                  setSelectedPillar(
                    isSelected ? null : pillar.id
                  )
                }
                className={cn(
                  "flex items-center gap-4 rounded-card border p-5 text-left transition-all duration-200",
                  isSelected
                    ? `border-transparent ${pillar.borderClass} bg-card shadow-lg`
                    : "border-border/50 bg-card/50 hover:bg-card hover:border-border"
                )}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: pillar.mutedColor,
                  }}
                >
                  <Icon
                    className="h-6 w-6"
                    style={{ color: pillar.color }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {pillar.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
                {isSelected && (
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: pillar.color,
                    }}
                  >
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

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
            onClick={() => router.push(ROUTES.ONBOARDING_GOALS)}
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
            {selectedPillar ? "Continue" : "Skip for Now"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
