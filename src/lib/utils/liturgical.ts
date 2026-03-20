import { startOfDay, isSameDay, isAfter, isBefore } from "date-fns";
import { LENT_CONFIG, LITURGICAL_DATES, FASTING_DAYS } from "@/lib/constants/lent-dates";
import { getLentDayNumber } from "./dates";

/**
 * Get the current liturgical season phase
 */
export type LentPhase =
  | "before-lent"
  | "early-lent"      // Ash Wed – 2nd Sunday
  | "mid-lent"        // 3rd Sunday – Laetare Sunday
  | "late-lent"       // 5th Sunday – Palm Sunday
  | "holy-week"       // Palm Sunday – Holy Thursday
  | "triduum"         // Holy Thursday – Easter Vigil
  | "easter"          // Easter Sunday onward
  | "after-season";

export function getLentPhase(date: Date = new Date()): LentPhase {
  const today = startOfDay(date);
  const ashWed = startOfDay(LENT_CONFIG.ashWednesday);
  const palmSunday = startOfDay(LENT_CONFIG.palmSunday);
  const holyThursday = startOfDay(LENT_CONFIG.holyThursday);
  const easter = startOfDay(LENT_CONFIG.easterSunday);

  if (isBefore(today, ashWed)) return "before-lent";
  if (isAfter(today, easter) || isSameDay(today, easter)) return "easter";

  const dayNum = getLentDayNumber(date);

  if (dayNum <= 14) return "early-lent";
  if (dayNum <= 28) return "mid-lent";
  if (isBefore(today, palmSunday)) return "late-lent";
  if (isBefore(today, holyThursday) || isSameDay(today, palmSunday)) return "holy-week";
  return "triduum";
}

/**
 * Get a spiritual encouragement message based on the Lent phase
 */
export function getPhaseMessage(phase: LentPhase): string {
  switch (phase) {
    case "before-lent":
      return "Prepare your heart — Lent is approaching.";
    case "early-lent":
      return "The journey begins. Take each day with intention.";
    case "mid-lent":
      return "You are halfway there. Stay faithful.";
    case "late-lent":
      return "The cross draws near. Deepen your resolve.";
    case "holy-week":
      return "Walk with Christ through these sacred days.";
    case "triduum":
      return "Enter the mystery of the Paschal Triduum.";
    case "easter":
      return "He is risen! Alleluia!";
    case "after-season":
      return "Continue to live the fruits of your Lenten journey.";
  }
}

/**
 * Get today's liturgical date info if it's a special day
 */
export function getTodayLiturgicalInfo(date: Date = new Date()) {
  const today = startOfDay(date);
  return LITURGICAL_DATES.find((d) => isSameDay(startOfDay(d.date), today)) ?? null;
}

/**
 * Get the next upcoming liturgical date
 */
export function getNextLiturgicalDate(date: Date = new Date()) {
  const today = startOfDay(date);
  return (
    LITURGICAL_DATES.find((d) => isAfter(startOfDay(d.date), today)) ?? null
  );
}

/**
 * Check if today is a day of obligatory fasting
 */
export function isFastingDay(date: Date = new Date()): boolean {
  const today = startOfDay(date);
  return FASTING_DAYS.obligatoryFasting.some((d) =>
    isSameDay(startOfDay(d), today)
  );
}

/**
 * Check if today is a Friday during Lent (abstinence day)
 */
export function isAbstinenceDay(date: Date = new Date()): boolean {
  const today = startOfDay(date);
  const ashWed = startOfDay(LENT_CONFIG.ashWednesday);
  const easter = startOfDay(LENT_CONFIG.easterSunday);

  if (isBefore(today, ashWed) || isAfter(today, easter)) return false;
  return today.getDay() === 5; // Friday
}
