import type { PillarType } from "./pillar";

export type JournalMood =
  | "joyful"
  | "peaceful"
  | "struggling"
  | "grateful"
  | "sorrowful";

export interface JournalEntry {
  id?: number;
  date: string; // ISO date: "2026-02-18"
  pillar?: PillarType | null;
  promptId?: string;
  content: string;
  mood?: JournalMood;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}
