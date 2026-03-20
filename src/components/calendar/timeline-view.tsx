"use client";

import React from "react";
import { format, isToday } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLentDates, getLentTimelineEvents, getTodayLentDayNum } from "@/lib/utils/calendar";
import { DayCell } from "./day-cell";
import { EventForm } from "./event-form";
import type { CalendarEvent } from "@/types/calendar-event";
import type { Commitment } from "@/types/commitment";
import type { PillarType } from "@/types/pillar";

interface TimelineViewProps {
  events: CalendarEvent[];
  commitments: Commitment[];
}

/**
 * 46-day Lent timeline view
 * Horizontal strip showing all Lent days from Ash Wednesday to Easter
 * Unique to this app — shows the full Lenten journey
 */
export function TimelineView({ events, commitments }: TimelineViewProps) {
  const [formOpen, setFormOpen] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
  const [selectedPillar, setSelectedPillar] = React.useState<PillarType>("prayer");
  const [scrollPosition, setScrollPosition] = React.useState(0);

  const lentDates = getLentDates();
  const eventsByDate = getLentTimelineEvents(events);
  const todayDayNum = getTodayLentDayNum();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleDayClick = (date: Date, pillar: PillarType = "prayer") => {
    setSelectedDate(date);
    setSelectedPillar(pillar);
    setFormOpen(true);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 300;
    const newPosition = scrollPosition + (direction === "left" ? -scrollAmount : scrollAmount);

    scrollRef.current.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });

    setScrollPosition(newPosition);
  };

  const handleTodayClick = () => {
    const todayIndex = Math.max(0, todayDayNum - 1);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: todayIndex * 120, // approximate day width
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with navigation */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">46-Day Lenten Journey</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {todayDayNum > 0 && todayDayNum <= 46 ? `Day ${todayDayNum} of 46` : ""}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => handleScroll("left")} className="gap-1">
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <Button variant="outline" size="sm" onClick={handleTodayClick}>
            Today
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleScroll("right")} className="gap-1">
            <span className="hidden sm:inline">Forward</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Horizontal scrollable timeline */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scroll-smooth"
          style={{ scrollBehavior: "smooth" }}
        >
          <div className="flex gap-2 w-max">
            {lentDates.map((date, dayNum) => {
              const dayNumber = dayNum + 1;
              const dateKey = format(date, "yyyy-MM-dd");
              const isTodayDate = isToday(date);

              return (
                <div
                  key={dateKey}
                  className="flex flex-col items-center gap-1 snap-start"
                  style={{ minWidth: "120px" }}
                >
                  {/* Day number & date label */}
                  <div className="text-center w-full">
                    <p className={`text-xs font-bold ${isTodayDate ? "text-primary" : "text-muted-foreground"}`}>
                      Day {dayNumber}
                    </p>
                    <p className={`text-[10px] ${isTodayDate ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                      {format(date, "M/d")}
                    </p>
                  </div>

                  {/* Day cell (compact) */}
                  <div className="w-full">
                    <DayCell
                      date={date}
                      events={eventsByDate.get(dateKey) || []}
                      onClick={() => handleDayClick(date)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll gradient hints */}
        <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>

      {/* Progress indicator */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{
              width: todayDayNum > 0 && todayDayNum <= 46 ? `${(todayDayNum / 46) * 100}%` : "0%",
            }}
          />
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {todayDayNum > 0 && todayDayNum <= 46 ? `${Math.round((todayDayNum / 46) * 100)}%` : ""}
        </span>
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
