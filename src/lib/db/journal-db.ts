import Dexie, { type Table } from "dexie";
import type { JournalEntry } from "@/types/journal";

/**
 * Journal Database - IndexedDB via Dexie.js
 *
 * PRIVACY: This database lives exclusively on the user's device.
 * Journal entries are NEVER sent to the server.
 */
export class JournalDatabase extends Dexie {
  entries!: Table<JournalEntry, number>;

  constructor() {
    super("LentJournalDB");
    this.version(1).stores({
      entries: "++id, date, pillar, *tags, createdAt",
    });
  }
}

export const journalDb = new JournalDatabase();
