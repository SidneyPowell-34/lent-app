import { differenceInDays, format, isWithinInterval, startOfDay } from "date-fns";
import { LENT_CONFIG } from "@/lib/constants/lent-dates";

/**
 * Get the current day number of Lent (1 = Ash Wednesday, 46 = Holy Saturday)
 * Returns 0 if before Lent, or totalDays + 1 if after.
 */
export function getLentDayNumber(date: Date = new Date()): number {
  const today = startOfDay(date);
  const ashWed = startOfDay(LENT_CONFIG.ashWednesday);
  const holySat = startOfDay(LENT_CONFIG.holySaturday);

  if (today < ashWed) return 0;
  if (today > holySat) return LENT_CONFIG.totalDays + 1;

  return differenceInDays(today, ashWed) + 1;
}

/**
 * Get the progress through Lent as a percentage (0-100)
 */
export function getLentProgress(date: Date = new Date()): number {
  const dayNumber = getLentDayNumber(date);
  if (dayNumber === 0) return 0;
  if (dayNumber > LENT_CONFIG.totalDays) return 100;
  return Math.round((dayNumber / LENT_CONFIG.totalDays) * 100);
}

/**
 * Check if a given date falls within the Lent season
 */
export function isLentSeason(date: Date = new Date()): boolean {
  return isWithinInterval(startOfDay(date), {
    start: startOfDay(LENT_CONFIG.ashWednesday),
    end: startOfDay(LENT_CONFIG.easterSunday),
  });
}

/**
 * Get days remaining in Lent
 */
export function getDaysRemaining(date: Date = new Date()): number {
  const today = startOfDay(date);
  const holySat = startOfDay(LENT_CONFIG.holySaturday);

  if (today > holySat) return 0;
  if (today < startOfDay(LENT_CONFIG.ashWednesday)) return LENT_CONFIG.totalDays;

  return differenceInDays(holySat, today);
}

/**
 * Format a date for display in the app
 */
export function formatLentDate(date: Date): string {
  return format(date, "EEEE, MMMM d");
}

/**
 * Get ISO date string for use as a key (YYYY-MM-DD)
 */
export function toDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}
