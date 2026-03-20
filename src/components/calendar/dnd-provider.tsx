"use client";

import React from "react";
import {
  DndContext,
  DragEndEvent,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { CalendarEvent } from "@/types/calendar-event";

interface DndProviderProps {
  children: React.ReactNode;
  events: CalendarEvent[];
  onDragEnd: (event: DragEndEvent) => Promise<void>;
  onDragStart?: (event: DragStartEvent) => void;
}

/**
 * DnD Provider wrapper with dnd-kit context
 * Handles both within-day reordering (sort_order) and cross-day moves (date)
 */
export function DndProvider({ children, events, onDragEnd, onDragStart }: DndProviderProps) {
  const [draggedEvent, setDraggedEvent] = React.useState<CalendarEvent | null>(null);

  // Pointer sensor for better touch/mouse support
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragStart = (event: DragStartEvent) => {
    const eventId = event.active.id as string;
    const foundEvent = events.find((e) => e.id === eventId);
    if (foundEvent) {
      setDraggedEvent(foundEvent);
    }
    onDragStart?.(event);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setDraggedEvent(null);
    await onDragEnd(event);
  };

  // Get all event IDs for sortable context (needed for within-day reordering)
  const eventIds = events.map((e) => e.id);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={eventIds} strategy={verticalListSortingStrategy}>
        {children}
      </SortableContext>

      {/* Show dragged event as overlay during drag */}
      <DragOverlay>
        {draggedEvent ? (
          <div className="glass-card rounded-card p-3 w-64 opacity-90 shadow-glow">
            <p className="font-medium text-sm text-foreground">{draggedEvent.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{draggedEvent.date}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
