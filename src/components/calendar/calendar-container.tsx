"use client";

import React from "react";
import { DndProvider } from "./dnd-provider";
import { ViewSwitcher } from "./view-switcher";
import { MonthView } from "./month-view";
import { WeekView } from "./week-view";
import { DayView } from "./day-view";
import { TimelineView } from "./timeline-view";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DragEndEvent } from "@dnd-kit/core";
import type { CalendarEvent } from "@/types/calendar-event";
import type { Commitment } from "@/types/commitment";
import { format } from "date-fns";

type ViewType = "day" | "week" | "month" | "timeline";

interface CalendarContainerProps {
  initialEvents: CalendarEvent[];
  initialCommitments: Commitment[];
}

/**
 * Main calendar container
 * Manages view state, localStorage persistence, and drag-and-drop interactions
 */
export function CalendarContainer({ initialEvents, initialCommitments }: CalendarContainerProps) {
  const router = useRouter();
  const [currentView, setCurrentView] = React.useState<ViewType>("month");
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [events, setEvents] = React.useState<CalendarEvent[]>(initialEvents);

  // Load preferred view from localStorage
  React.useEffect(() => {
    const savedView = localStorage.getItem("calendar-view") as ViewType | null;
    if (savedView && ["day", "week", "month", "timeline"].includes(savedView)) {
      setCurrentView(savedView);
    }
  }, []);

  // Persist view preference to localStorage
  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    localStorage.setItem("calendar-view", view);
  };

  /**
   * Handle drag end: update event date and/or sort_order
   */
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const draggedEventId = active.id as string;
    const targetDateKey = over.id as string;

    // Find the dragged event
    const draggedEvent = events.find((e) => e.id === draggedEventId);
    if (!draggedEvent) return;

    // Check if dragging to a different day
    const isCrossDayDrop = draggedEvent.date !== targetDateKey;

    if (isCrossDayDrop) {
      // Update event date
      updateEventDate(draggedEventId, targetDateKey);
    } else {
      // Within-day reorder: update sort_order based on drop position
      updateEventSortOrder(draggedEventId, targetDateKey);
    }
  };

  /**
   * Update event date (cross-day drag)
   */
  const updateEventDate = async (eventId: string, newDate: string) => {
    try {
      const supabase = createClient();

      // Optimistic UI update
      setEvents((prevEvents) =>
        prevEvents.map((e) => (e.id === eventId ? { ...e, date: newDate } : e))
      );

      const { error } = await supabase
        .from("calendar_events")
        .update({ date: newDate })
        .eq("id", eventId);

      if (error) {
        toast.error(`Failed to move event: ${error.message}`);
        router.refresh(); // Revert optimistic update
        return;
      }

      toast.success("Event moved");
      router.refresh();
    } catch (err) {
      toast.error("Failed to move event");
      router.refresh();
    }
  };

  /**
   * Update event sort_order (within-day reorder)
   */
  const updateEventSortOrder = async (eventId: string, dateKey: string) => {
    try {
      const supabase = createClient();

      // Get all events for that day, sorted
      const dayEvents = events
        .filter((e) => e.date === dateKey)
        .sort((a, b) => a.sort_order - b.sort_order);

      // Find the dragged event's new position
      const draggedIndex = dayEvents.findIndex((e) => e.id === eventId);
      if (draggedIndex === -1) return;

      // Update sort_order to match new position
      const newSortOrder = draggedIndex;

      const { error } = await supabase
        .from("calendar_events")
        .update({ sort_order: newSortOrder })
        .eq("id", eventId);

      if (error) {
        toast.error(`Failed to reorder event: ${error.message}`);
        router.refresh();
        return;
      }

      // Optimistic update
      setEvents((prevEvents) =>
        prevEvents.map((e) => (e.id === eventId ? { ...e, sort_order: newSortOrder } : e))
      );

      router.refresh();
    } catch (err) {
      toast.error("Failed to reorder event");
      router.refresh();
    }
  };

  return (
    <DndProvider events={events} onDragEnd={handleDragEnd}>
      <div className="space-y-4">
        {/* View switcher */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold text-foreground">Calendar</h1>
          <ViewSwitcher currentView={currentView} onViewChange={handleViewChange} />
        </div>

        {/* View components */}
        <div className="animate-fade-in">
          {currentView === "month" && (
            <MonthView events={events} commitments={initialCommitments} currentDate={currentDate} onDateChange={setCurrentDate} />
          )}
          {currentView === "week" && (
            <WeekView events={events} commitments={initialCommitments} currentDate={currentDate} onDateChange={setCurrentDate} />
          )}
          {currentView === "day" && (
            <DayView events={events} commitments={initialCommitments} currentDate={currentDate} onDateChange={setCurrentDate} />
          )}
          {currentView === "timeline" && (
            <TimelineView events={events} commitments={initialCommitments} />
          )}
        </div>
      </div>
    </DndProvider>
  );
}
