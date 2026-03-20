"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { format, isToday, isSunday } from "date-fns";
import { cn } from "@/lib/utils";
import { EventCard } from "./event-card";
import { isSundayInLent } from "@/lib/utils/calendar";
import type { CalendarEvent } from "@/types/calendar-event";

interface DayCellProps {
  date: Date;
  events: CalendarEvent[];
  isCurrentMonth?: boolean;
  onClick?: () => void;
  showMonthView?: boolean;
}

/**
 * Droppable day cell for calendar views
 * Shows date and event cards for that day
 * Highlights Sundays in Lent (feast days)
 */
export function DayCell({ date, events, isCurrentMonth = true, onClick, showMonthView = false }: DayCellProps) {
  const dateKey = format(date, "yyyy-MM-dd");
  const { setNodeRef, isOver } = useDroppable({
    id: dateKey,
    data: { date: dateKey },
  });

  const isTodayDate = isToday(date);
  const isFeastDay = isSundayInLent(date);
  const isSundayDate = isSunday(date);

  return (
    <div
      ref={setNodeRef}
      onClick={onClick}
      className={cn(
        "rounded-lg p-2 md:p-3 min-h-20 transition-all duration-200",
        // Month view styling
        showMonthView && "border border-border/20",
        // Not current month (month view)
        !isCurrentMonth && "opacity-30 bg-muted/30",
        // Droppable active states
        isOver && "ring-2 ring-primary/50 bg-primary/10",
        // Today highlight
        isTodayDate && "ring-2 ring-primary/80 bg-primary/5",
        // Feast day (Sunday in Lent) — lighter/muted styling
        isFeastDay && "bg-muted/50 border-border/50",
        // Clickable if onClick provided
        onClick && "cursor-pointer hover:bg-primary/5"
      )}
    >
      {/* Date number */}
      <div className="flex items-center justify-between mb-2">
        <span className={cn("text-sm font-semibold", isTodayDate && "text-primary")}>
          {format(date, "d")}
        </span>
        {isSundayDate && <span className="text-[10px] font-medium uppercase text-muted-foreground">Sun</span>}
        {isFeastDay && <span className="text-[10px] font-medium text-amber-500">Feast</span>}
      </div>

      {/* Event cards */}
      <div className="space-y-1">
        {events.length > 0 ? (
          events.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <div className="text-[10px] text-muted-foreground/50 text-center py-2">No events</div>
        )}
      </div>

      {/* Month view: show "+" to add event */}
      {showMonthView && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
          className="text-[10px] text-muted-foreground hover:text-primary mt-1 w-full py-1 hover:bg-primary/5 rounded transition-colors"
        >
          + Add
        </button>
      )}
    </div>
  );
}
