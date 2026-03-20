"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PILLARS, PILLAR_LIST } from "@/lib/constants/pillars";
import { cn } from "@/lib/utils";
import { isSundayInLent } from "@/lib/utils/calendar";
import type { PillarType } from "@/types/pillar";
import type { Commitment } from "@/types/commitment";

// Form validation schema
const eventSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  pillar: z.enum(["prayer", "fasting", "almsgiving"]),
  date: z.string().min(1, "Date is required"),
  time_of_day: z.string().optional(),
  notes: z.string().max(500).optional(),
  commitment_id: z.string().optional(),
  status: z.enum(["planned", "completed", "skipped"]),
});

type EventFormData = z.infer<typeof eventSchema>;

interface EventFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  date?: Date;
  pillar?: PillarType;
  commitments?: Commitment[];
}

/**
 * Create/edit calendar event form
 * Can link to existing commitment or create standalone event
 */
export function EventForm({ open, onOpenChange, date, pillar = "prayer", commitments = [] }: EventFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      pillar,
      date: date ? format(date, "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd"),
      status: "planned",
    },
  });

  const selectedPillar = watch("pillar") as PillarType;
  const selectedDate = watch("date");
  const selectedCommitmentId = watch("commitment_id");

  // Warn if event is on a Lenten Sunday
  const dateObj = selectedDate ? new Date(selectedDate + "T00:00:00") : null;
  const isFeastDay = dateObj ? isSundayInLent(dateObj) : false;

  // Filter commitments by selected pillar
  const pillarCommitments = commitments.filter((c) => c.pillar === selectedPillar && c.is_active);

  const onSubmit = async (data: EventFormData) => {
    setIsSubmitting(true);
    try {
      const supabase = createClient();

      const payload = {
        pillar: data.pillar,
        title: data.title,
        date: data.date,
        time_of_day: data.time_of_day || null,
        notes: data.notes || null,
        status: data.status,
        commitment_id: data.commitment_id || null,
        sort_order: 0,
      };

      const { error } = await supabase.from("calendar_events").insert([payload]);

      if (error) {
        toast.error(`Failed to create event: ${error.message}`);
        return;
      }

      toast.success("Event created");
      reset();
      onOpenChange(false);
      router.refresh();
    } catch (err) {
      toast.error("Failed to create event");
    } finally {
      setIsSubmitting(false);
    }
  };

  const pillarConfig = PILLARS[selectedPillar];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Event</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Pillar selector */}
          <div className="space-y-2">
            <Label>Pillar</Label>
            <div className="grid grid-cols-3 gap-2">
              {PILLAR_LIST.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setValue("pillar", p.id)}
                  className={cn(
                    "py-2 px-3 rounded-lg transition-all text-sm font-medium",
                    selectedPillar === p.id
                      ? `text-white ${selectedPillar === "prayer" ? "bg-violet-600" : selectedPillar === "fasting" ? "bg-amber-600" : "bg-emerald-600"}`
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input
              id="title"
              placeholder="e.g., Pray the Rosary"
              {...register("title")}
              className={errors.title ? "border-destructive" : ""}
            />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" {...register("date")} />
            {errors.date && <p className="text-xs text-destructive">{errors.date.message}</p>}
            {isFeastDay && (
              <p className="text-xs text-amber-600">
                ⚠️ This is a Sunday in Lent (feast day) — non-Mass commitments typically don't apply.
              </p>
            )}
          </div>

          {/* Time of day (optional) */}
          <div className="space-y-2">
            <Label htmlFor="time_of_day">Time (optional)</Label>
            <Input id="time_of_day" type="time" {...register("time_of_day")} />
          </div>

          {/* Link to commitment (optional) */}
          {pillarCommitments.length > 0 && (
            <div className="space-y-2">
              <Label htmlFor="commitment_id">Link to Commitment (optional)</Label>
              <select
                id="commitment_id"
                {...register("commitment_id")}
                className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-foreground text-sm"
              >
                <option value="">— Select a commitment —</option>
                {pillarCommitments.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" placeholder="Add any notes..." {...register("notes")} className="text-sm" />
            {errors.notes && <p className="text-xs text-destructive">{errors.notes.message}</p>}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label>Status</Label>
            <div className="grid grid-cols-3 gap-2">
              {(["planned", "completed", "skipped"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setValue("status", status)}
                  className={cn(
                    "py-2 px-3 rounded-lg transition-all text-sm font-medium capitalize",
                    watch("status") === status
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Event"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
