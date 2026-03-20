"use client";

import React from "react";
import { format, addDays, subDays } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDayEvents } from "@/lib/utils/calendar";
import { DayCell } from "./day-cell";
import { EventForm } from "./event-form";
import { PILLAR_LIST } from "@/lib/constants/pillars";
import type { CalendarEvent } from "@/types/calendar-event";
import type { Commitment } from "@/types/commitment";
import type { PillarType } from "@/types/pillar";

interface DayViewProps {
  events: CalendarEvent[];
  commitments: Commitment[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
}

/**
 * Day view calendar
 * Shows a single day's events in detail
 * Allows creating events and linking to commitments
 */
export function DayView({ events, commitments, currentDate, onDateChange }: DayViewProps) {
  const [formOpen, setFormOpen] = React.useState(false);
  const [selectedPillar, setSelectedPillar] = React.useState<PillarType>("prayer");

  const dayEvents = getDayEvents(events, currentDate);
  const formattedDate = format(currentDate, "EEEE, MMMM d, yyyy");

  return (
    <div className="space-y-4">
      {/* Date navigation */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{formattedDate}</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDateChange(subDays(currentDate, 1))}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </Button>
          <Button variant="outline" size="sm" onClick={() => onDateChange(new Date())}>
            Today
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDateChange(addDays(currentDate, 1))}
            className="gap-1"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Events by pillar */}
      <div className="space-y-4">
        {PILLAR_LIST.map((pillar) => {
          const pillarEvents = dayEvents.filter((e) => e.pillar === pillar.id);

          return (
            <div key={pillar.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold" style={{ color: pillar.color }}>
                  {pillar.label}
                </h3>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setSelectedPillar(pillar.id as PillarType);
                    setFormOpen(true);
                  }}
                >
                  + Add
                </Button>
              </div>

              <div className="space-y-2">
                {pillarEvents.length > 0 ? (
                  pillarEvents.map((event) => (
                    <DayCell key={event.id} date={currentDate} events={[event]} />
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground italic">No events for {pillar.label} today</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Event form modal */}
      <EventForm
        open={formOpen}
        onOpenChange={setFormOpen}
        date={currentDate}
        pillar={selectedPillar}
        commitments={commitments}
      />
    </div>
  );
}
