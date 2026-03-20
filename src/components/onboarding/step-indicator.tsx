"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const STEPS = [
  { label: "Welcome" },
  { label: "Goals" },
  { label: "Focus" },
  { label: "Ready" },
];

interface StepIndicatorProps {
  currentStep: number; // 1-4
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="mb-8 flex items-center justify-center gap-2">
      {STEPS.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isComplete = stepNum < currentStep;

        return (
          <div key={step.label} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all duration-300",
                  isActive &&
                    "bg-primary text-primary-foreground shadow-glow",
                  isComplete && "bg-primary/20 text-primary",
                  !isActive &&
                    !isComplete &&
                    "bg-muted text-muted-foreground"
                )}
              >
                {isComplete ? (
                  <Check className="h-4 w-4" />
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "mb-4 h-[2px] w-8 transition-all duration-300",
                  stepNum < currentStep ? "bg-primary/40" : "bg-muted"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
