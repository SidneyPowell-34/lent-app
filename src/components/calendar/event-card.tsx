"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Trash2, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PILLARS } from "@/lib/constants/pillars";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { CalendarEvent } from "@/types/calendar-event";
import type { PillarType } from "@/types/pillar";

interface EventCardProps {
  event: CalendarEvent;
  isDragging?: boolean;
  isDragOverlay?: boolean;
}

const STATUS_LABELS: Record<string, string> = {
  planned: "Planned",
  completed: "Completed",
  skipped: "Skipped",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  completed: <CheckCircle2 className="h-4 w-4" />,
  skipped: <Circle className="h-4 w-4 opacity-50" />,
  planned: <Circle className="h-4 w-4 opacity-30" />,
};

/**
 * Draggable calendar event card
 * Shows event title, pillar color, status, and action buttons
 */
export function EventCard({ event, isDragging, isDragOverlay }: EventCardProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = React.useState(false);

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: event.id,
  });

  const pillarConfig = PILLARS[event.pillar as PillarType];

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("calendar_events").delete().eq("id", event.id);

      if (error) {
        toast.error(`Failed to delete event: ${error.message}`);
        return;
      }

      toast.success("Event deleted");
      router.refresh();
    } catch (err) {
      toast.error("Failed to delete event");
    } finally {
      setIsDeleting(false);
    }
  };

  const cycleStatus = async () => {
    const statusCycle: Record<string, string> = {
      planned: "completed",
      completed: "skipped",
      skipped: "planned",
    };

    const newStatus = statusCycle[event.status] || "planned";

    setIsUpdatingStatus(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("calendar_events")
        .update({ status: newStatus })
        .eq("id", event.id);

      if (error) {
        toast.error(`Failed to update status: ${error.message}`);
        return;
      }

      router.refresh();
    } catch (err) {
      toast.error("Failed to update status");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "glass-card rounded-card p-3 transition-all duration-200 cursor-grab active:cursor-grabbing",
        isDragOverlay && "shadow-glow-lg"
      )}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          {/* Title & pillar badge */}
          <div className="flex items-center gap-2 mb-2">
            <p className="font-medium text-sm text-foreground truncate">{event.title}</p>
            <span
              className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full whitespace-nowrap"
              style={{
                backgroundColor: pillarConfig.mutedColor,
                color: pillarConfig.color,
              }}
            >
              {pillarConfig.label}
            </span>
          </div>

          {/* Status and notes */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <button
              onClick={cycleStatus}
              disabled={isUpdatingStatus}
              className="flex items-center gap-1 hover:text-foreground transition-colors disabled:opacity-50"
              title="Click to change status: Planned → Completed → Skipped → Planned"
            >
              {STATUS_ICONS[event.status]}
              {STATUS_LABELS[event.status]}
            </button>
          </div>

          {event.notes && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{event.notes}</p>}
        </div>

        {/* Delete button */}
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex-shrink-0 hover:text-destructive"
          title="Delete event"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
