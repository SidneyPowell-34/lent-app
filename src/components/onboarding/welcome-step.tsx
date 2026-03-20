"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import { StepIndicator } from "./step-indicator";
import { BookOpen, Wheat, Heart, ArrowRight } from "lucide-react";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { format } from "date-fns";

export function WelcomeStep() {
  const router = useRouter();

  return (
    <div className="animate-fade-in">
      <StepIndicator currentStep={1} />

      <div className="flex flex-col items-center text-center">
        <p className="mb-3 font-script text-lg text-primary/70">
          A Season of Grace
        </p>
        <h1 className="mb-4 font-serif text-3xl font-bold text-foreground">
          Welcome to Your Lenten Journey
        </h1>
        <p className="mb-8 max-w-md text-muted-foreground">
          For 46 days, from{" "}
          {format(LENT_CONFIG.ashWednesday, "MMMM d")} to{" "}
          {format(LENT_CONFIG.easterSunday, "MMMM d")}, you will walk
          the path of Prayer, Fasting, and Almsgiving.
        </p>

        {/* Three pillars mini preview */}
        <div className="mb-8 grid w-full max-w-sm grid-cols-3 gap-3">
          <div className="flex flex-col items-center gap-2 rounded-xl bg-prayer-muted p-4">
            <BookOpen className="h-6 w-6 text-prayer" />
            <span className="text-xs font-medium text-foreground">
              Prayer
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl bg-fasting-muted p-4">
            <Wheat className="h-6 w-6 text-fasting" />
            <span className="text-xs font-medium text-foreground">
              Fasting
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl bg-almsgiving-muted p-4">
            <Heart className="h-6 w-6 text-almsgiving" />
            <span className="text-xs font-medium text-foreground">
              Almsgiving
            </span>
          </div>
        </div>

        <Button
          onClick={() => router.push(ROUTES.ONBOARDING_GOALS)}
          className="rounded-button bg-primary px-8 font-medium shadow-glow transition-all hover:shadow-glow-lg"
          size="lg"
        >
          Let&apos;s Begin
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
