"use client";

import React from "react";
import { format, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getMonthDates, getMonthEvents } from "@/lib/utils/calendar";
import { DayCell } from "./day-cell";
import { EventForm } from "./event-form";
import type { CalendarEvent } from "@/types/calendar-event";
import type { Commitment } from "@/types/commitment";
import type { PillarType } from "@/types/pillar";

interface MonthViewProps {
  events: CalendarEvent[];
  commitments: Commitment[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Month view calendar
 * Shows full month grid with events as dots/cards
 * Click day to create event
 */
export function MonthView({ events, commitments, currentDate, onDateChange }: MonthViewProps) {
  const [formOpen, setFormOpen] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
  const [selectedPillar, setSelectedPillar] = React.useState<PillarType>("prayer");

  const monthDates = getMonthDates(currentDate);
  const eventsByDate = getMonthEvents(events, currentDate);

  const handleDayClick = (date: Date, pillar: PillarType = "prayer") => {
    setSelectedDate(date);
    setSelectedPillar(pillar);
    setFormOpen(true);
  };

  const currentMonth = format(currentDate, "MMMM yyyy");
  const currentMonthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth() && date.getFullYear() === currentDate.getFullYear();
  };

  return (
    <div className="space-y-4">
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{currentMonth}</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDateChange(subMonths(currentDate, 1))}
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
            onClick={() => onDateChange(addMonths(currentDate, 1))}
            className="gap-1"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Day names header */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {DAY_NAMES.map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {monthDates.map((date) => (
          <DayCell
            key={format(date, "yyyy-MM-dd")}
            date={date}
            events={eventsByDate.get(format(date, "yyyy-MM-dd")) || []}
            isCurrentMonth={isCurrentMonth(date)}
            onClick={() => handleDayClick(date)}
            showMonthView
          />
        ))}
      </div>

      {/* Event form modal */}
      {selectedDate && (
        <EventForm
          open={formOpen}
          onOpenChange={setFormOpen}
          date={selectedDate}
          pillar={selectedPillar}
          commitments={commitments}
        />
      )}
    </div>
  );
}
