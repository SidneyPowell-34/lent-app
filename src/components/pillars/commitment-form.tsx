"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import type { PillarType } from "@/lib/constants/pillars";
import { PILLARS } from "@/lib/constants/pillars";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { toDateKey } from "@/lib/utils/dates";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Loader2 } from "lucide-react";

// ─── Validation Schema ────────────────────────────────────────────────────────

const commitmentSchema = z
  .object({
    title: z.string().min(1, "Title is required").max(100, "Max 100 characters"),
    description: z.string().max(500, "Max 500 characters").optional(),
    frequency: z.enum(["daily", "weekdays", "weekly", "specific_days", "one_time"]),
    specific_days: z.array(z.number().min(0).max(6)).optional(),
    start_date: z.string().min(1, "Start date is required"),
    end_date: z.string().optional(),
  })
  .refine(
    (data) =>
      data.frequency !== "specific_days" ||
      (data.specific_days && data.specific_days.length > 0),
    { message: "Select at least one day", path: ["specific_days"] }
  );

type CommitmentFormData = z.infer<typeof commitmentSchema>;

// ─── Constants ────────────────────────────────────────────────────────────────

const FREQUENCY_OPTIONS = [
  { value: "daily", label: "Daily" },
  { value: "weekdays", label: "Weekdays (Mon–Fri)" },
  { value: "weekly", label: "Weekly" },
  { value: "specific_days", label: "Specific days" },
  { value: "one_time", label: "One time" },
] as const;

const DAY_OPTIONS = [
  { value: 0, label: "Sun" },
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface CommitmentFormProps {
  pillar: PillarType;
  variant?: "default" | "cta";
}

export function CommitmentForm({ pillar, variant = "default" }: CommitmentFormProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const config = PILLARS[pillar];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommitmentFormData>({
    resolver: zodResolver(commitmentSchema),
    defaultValues: {
      frequency: "daily",
      start_date: toDateKey(new Date()),
      end_date: toDateKey(LENT_CONFIG.holySaturday),
      specific_days: [],
    },
  });

  const frequency = watch("frequency");
  const specificDays = watch("specific_days") ?? [];

  function toggleDay(day: number) {
    const current = specificDays;
    const next = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day].sort();
    setValue("specific_days", next, { shouldValidate: true });
  }

  async function onSubmit(data: CommitmentFormData) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("You must be logged in");
      return;
    }

    const { error } = await supabase.from("commitments").insert({
      user_id: user.id,
      pillar,
      title: data.title,
      description: data.description || null,
      frequency: data.frequency,
      specific_days:
        data.frequency === "specific_days" ? data.specific_days : null,
      start_date: data.start_date,
      end_date: data.end_date || null,
    });

    if (error) {
      toast.error("Failed to save commitment");
      return;
    }

    toast.success("Commitment added!");
    reset();
    setOpen(false);
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {variant === "cta" ? (
          <Button
            className="rounded-button bg-primary font-medium shadow-glow transition-all hover:shadow-glow-lg"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Commitment
          </Button>
        ) : (
          <Button
            size="sm"
            className="rounded-button"
            style={{ backgroundColor: config.color }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="glass-card border-border/50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl font-semibold text-foreground">
            New {config.label} Commitment
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-2 space-y-5">
          {/* Title */}
          <div className="space-y-1.5">
            <Label htmlFor="title" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Title *
            </Label>
            <Input
              id="title"
              placeholder={`e.g., ${pillar === "prayer" ? "Pray the Rosary" : pillar === "fasting" ? "No social media" : "Donate to food bank"}`}
              className="rounded-input bg-background"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="description" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Description (optional)
            </Label>
            <Textarea
              id="description"
              placeholder="Add any details or notes..."
              className="rounded-input bg-background"
              rows={2}
              {...register("description")}
            />
          </div>

          {/* Frequency */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Frequency
            </Label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {FREQUENCY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-sm transition-all",
                    frequency === opt.value
                      ? "border-transparent text-white"
                      : "border-border/30 text-muted-foreground hover:border-border/60"
                  )}
                  style={
                    frequency === opt.value
                      ? { backgroundColor: config.color }
                      : {}
                  }
                >
                  <input
                    type="radio"
                    value={opt.value}
                    className="sr-only"
                    {...register("frequency")}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          {/* Specific days selector */}
          {frequency === "specific_days" && (
            <div className="space-y-1.5">
              <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Which days?
              </Label>
              <div className="flex gap-1.5">
                {DAY_OPTIONS.map((day) => (
                  <button
                    key={day.value}
                    type="button"
                    onClick={() => toggleDay(day.value)}
                    className={cn(
                      "flex-1 rounded-lg py-2 text-xs font-medium transition-all",
                      specificDays.includes(day.value)
                        ? "text-white"
                        : "border border-border/30 text-muted-foreground hover:border-border/60"
                    )}
                    style={
                      specificDays.includes(day.value)
                        ? { backgroundColor: config.color }
                        : {}
                    }
                  >
                    {day.label}
                  </button>
                ))}
              </div>
              {errors.specific_days && (
                <p className="text-xs text-destructive">
                  {errors.specific_days.message}
                </p>
              )}
            </div>
          )}

          {/* Date range */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="start_date" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Start date
              </Label>
              <Input
                id="start_date"
                type="date"
                className="rounded-input bg-background"
                {...register("start_date")}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="end_date" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                End date
              </Label>
              <Input
                id="end_date"
                type="date"
                className="rounded-input bg-background"
                {...register("end_date")}
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-button font-medium shadow-glow transition-all hover:shadow-glow-lg"
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Commitment
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
