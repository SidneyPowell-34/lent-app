"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Commitment } from "@/types/commitment";
import { PILLARS } from "@/lib/constants/pillars";
import { cn } from "@/lib/utils";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface CommitmentCardProps {
  commitment: Commitment;
}

const FREQUENCY_LABELS: Record<string, string> = {
  daily: "Daily",
  weekdays: "Weekdays",
  weekly: "Weekly",
  specific_days: "Specific days",
  one_time: "One time",
};

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CommitmentCard({ commitment }: CommitmentCardProps) {
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  const config = PILLARS[commitment.pillar];

  async function handleDelete() {
    setDeleting(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("commitments")
      .delete()
      .eq("id", commitment.id);

    if (error) {
      toast.error("Failed to delete commitment");
      setDeleting(false);
      return;
    }

    toast.success("Commitment removed");
    router.refresh();
  }

  const frequencyLabel = FREQUENCY_LABELS[commitment.frequency] ?? commitment.frequency;
  const specificDayLabels =
    commitment.frequency === "specific_days" && commitment.specific_days
      ? commitment.specific_days.map((d) => DAY_NAMES[d]).join(", ")
      : null;

  return (
    <div
      className={cn(
        "glass-card rounded-card p-5 transition-all duration-200 animate-fade-in",
        config.borderClass
      )}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-base font-semibold text-foreground leading-snug">
            {commitment.title}
          </h3>

          {/* Frequency badge */}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: config.mutedColor,
                color: config.color,
              }}
            >
              {frequencyLabel}
              {specificDayLabels && ` — ${specificDayLabels}`}
            </span>
          </div>

          {/* Description */}
          {commitment.description && (
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
              {commitment.description}
            </p>
          )}
        </div>

        {/* Delete button */}
        <button
          onClick={handleDelete}
          disabled={deleting}
          aria-label="Delete commitment"
          className={cn(
            "shrink-0 flex h-8 w-8 items-center justify-center rounded-lg",
            "text-muted-foreground/50 transition-colors duration-150",
            "hover:bg-destructive/10 hover:text-destructive",
            "disabled:opacity-50"
          )}
        >
          {deleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
