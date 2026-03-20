import { LENT_CONFIG } from "@/lib/constants/lent-dates";
import { isAfter, isBefore, isSunday, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, format } from "date-fns";
import type { CalendarEvent } from "@/types/calendar-event";

/**
 * Check if a date is a Sunday during Lent season
 * Sundays are feast days — non-Mass commitments don't apply
 */
export function isSundayInLent(date: Date): boolean {
  const dateObj = new Date(date);
  const ashWed = new Date(LENT_CONFIG.ashWednesday);
  const easter = new Date(LENT_CONFIG.easterSunday);

  const isInLent = isAfter(dateObj, ashWed) && isBefore(dateObj, easter);
  return isInLent && isSunday(dateObj);
}

/**
 * Get all 7 dates for the week containing the given date
 * Week starts on Sunday (ISO week start = Monday, but we use Sunday)
 */
export function getWeekDates(date: Date): Date[] {
  const weekStart = startOfWeek(date, { weekStartsOn: 0 }); // 0 = Sunday
  const weekEnd = endOfWeek(date, { weekStartsOn: 0 });
  return eachDayOfInterval({ start: weekStart, end: weekEnd });
}

/**
 * Get all dates for the month containing the given date
 * Returns a grid-friendly array (may include days from prev/next month for full weeks)
 */
export function getMonthDates(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  // Include previous and next month days to fill the grid
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  return eachDayOfInterval({ start: gridStart, end: gridEnd });
}

/**
 * Get all 46 Lent days as an array
 */
export function getLentDates(): Date[] {
  const ashWed = new Date(LENT_CONFIG.ashWednesday);
  const easter = new Date(LENT_CONFIG.easterSunday);

  // Subtract 1 day from easter since the 46 days are from Ash Wed through Holy Saturday (day before Easter)
  const lastLentDay = new Date(easter);
  lastLentDay.setDate(lastLentDay.getDate() - 1);

  return eachDayOfInterval({ start: ashWed, end: lastLentDay });
}

/**
 * Filter and sort events for a specific date
 */
export function getDayEvents(events: CalendarEvent[], date: Date): CalendarEvent[] {
  const dateKey = format(date, "yyyy-MM-dd");
  return events
    .filter((e) => e.date === dateKey)
    .sort((a, b) => a.sort_order - b.sort_order);
}

/**
 * Group events by date for a week
 */
export function getWeekEvents(events: CalendarEvent[], startDate: Date): Map<string, CalendarEvent[]> {
  const weekDates = getWeekDates(startDate);
  const map = new Map<string, CalendarEvent[]>();

  weekDates.forEach((day) => {
    const dateKey = format(day, "yyyy-MM-dd");
    map.set(dateKey, getDayEvents(events, day));
  });

  return map;
}

/**
 * Group events by date for a month
 */
export function getMonthEvents(events: CalendarEvent[], date: Date): Map<string, CalendarEvent[]> {
  const monthDates = getMonthDates(date);
  const map = new Map<string, CalendarEvent[]>();

  monthDates.forEach((day) => {
    const dateKey = format(day, "yyyy-MM-dd");
    // For month view, just get the count or first 3 events (not full list)
    const dayEvents = events.filter((e) => e.date === dateKey).sort((a, b) => a.sort_order - b.sort_order).slice(0, 3);
    if (dayEvents.length > 0) {
      map.set(dateKey, dayEvents);
    }
  });

  return map;
}

/**
 * Get today's Lent day number (1-46), or 0 if before Lent, 47+ if after
 */
export function getTodayLentDayNum(date?: Date): number {
  const today = date ? new Date(date) : new Date();
  const ashWed = new Date(LENT_CONFIG.ashWednesday);

  if (isBefore(today, ashWed)) return 0;

  const diffMs = today.getTime() - ashWed.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1; // +1 because Ash Wed is day 1

  return diffDays > LENT_CONFIG.totalDays ? LENT_CONFIG.totalDays + 1 : diffDays;
}

/**
 * Check if events on a given date are "complete" (all marked completed or skipped)
 */
export function areDayEventsComplete(events: CalendarEvent[], date: Date): boolean {
  const dayEvents = getDayEvents(events, date);
  if (dayEvents.length === 0) return false;
  return dayEvents.every((e) => e.status === "completed" || e.status === "skipped");
}

/**
 * Get events for the Lent timeline (46-day span)
 */
export function getLentTimelineEvents(events: CalendarEvent[]): Map<string, CalendarEvent[]> {
  const lentDates = getLentDates();
  const map = new Map<string, CalendarEvent[]>();

  lentDates.forEach((day) => {
    const dateKey = format(day, "yyyy-MM-dd");
    const dayEvents = getDayEvents(events, day);
    if (dayEvents.length > 0) {
      map.set(dateKey, dayEvents);
    }
  });

  return map;
}
