/**
 * Lent Season Date Configuration
 *
 * Lent 2026: February 18 (Ash Wednesday) through April 5 (Easter Sunday)
 * This file is configurable for future liturgical years.
 */

export const LENT_CONFIG = {
  year: 2026,
  ashWednesday: new Date(2026, 1, 18), // Feb 18, 2026
  holyThursday: new Date(2026, 3, 2), // April 2, 2026
  goodFriday: new Date(2026, 3, 3), // April 3, 2026
  holySaturday: new Date(2026, 3, 4), // April 4, 2026
  easterSunday: new Date(2026, 3, 5), // April 5, 2026
  palmSunday: new Date(2026, 2, 29), // March 29, 2026
  totalDays: 46, // Ash Wednesday through Holy Saturday (Sundays included in count)
} as const;

/**
 * Key liturgical dates during Lent
 */
export const LITURGICAL_DATES = [
  { date: new Date(2026, 1, 18), name: "Ash Wednesday", type: "solemnity" },
  { date: new Date(2026, 1, 22), name: "1st Sunday of Lent", type: "sunday" },
  { date: new Date(2026, 2, 1), name: "2nd Sunday of Lent", type: "sunday" },
  { date: new Date(2026, 2, 8), name: "3rd Sunday of Lent", type: "sunday" },
  { date: new Date(2026, 2, 15), name: "4th Sunday of Lent (Laetare)", type: "sunday" },
  { date: new Date(2026, 2, 19), name: "Solemnity of St. Joseph", type: "solemnity" },
  { date: new Date(2026, 2, 22), name: "5th Sunday of Lent", type: "sunday" },
  { date: new Date(2026, 2, 25), name: "Annunciation of the Lord", type: "solemnity" },
  { date: new Date(2026, 2, 29), name: "Palm Sunday", type: "sunday" },
  { date: new Date(2026, 3, 2), name: "Holy Thursday", type: "triduum" },
  { date: new Date(2026, 3, 3), name: "Good Friday", type: "triduum" },
  { date: new Date(2026, 3, 4), name: "Holy Saturday", type: "triduum" },
  { date: new Date(2026, 3, 5), name: "Easter Sunday", type: "solemnity" },
] as const;

/**
 * Days of obligatory fasting and abstinence
 */
export const FASTING_DAYS = {
  obligatoryFasting: [
    new Date(2026, 1, 18), // Ash Wednesday
    new Date(2026, 3, 3), // Good Friday
  ],
  fridayAbstinence: "All Fridays during Lent",
} as const;
