"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Download } from "lucide-react";
import { journalDb } from "@/lib/db/journal-db";
import { PILLARS } from "@/lib/constants/pillars";
import type { JournalEntry } from "@/types/journal";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MOODS } from "./mood-selector";

function entryToMarkdown(entry: JournalEntry): string {
  let date = entry.date;
  try {
    date = format(parseISO(entry.date), "EEEE, MMMM d, yyyy");
  } catch {
    // use raw
  }
  const pillar = entry.pillar ? PILLARS[entry.pillar].label : "";
  const mood = entry.mood
    ? (MOODS.find((m) => m.value === entry.mood)?.label ?? entry.mood)
    : "";
  const tags = entry.tags?.length ? entry.tags.join(", ") : "";

  const lines = [`## ${date}`];
  if (pillar) lines.push(`**Pillar:** ${pillar}`);
  if (mood) lines.push(`**Mood:** ${mood}`);
  if (tags) lines.push(`**Tags:** ${tags}`);
  lines.push("", entry.content, "", "---");
  return lines.join("\n");
}

function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function JournalExport() {
  const [exporting, setExporting] = useState(false);

  async function exportMarkdown() {
    setExporting(true);
    try {
      const entries = await journalDb.entries.orderBy("date").toArray();
      if (!entries.length) return;
      const md = [
        "# My Lent Journal\n",
        "*Your journal is stored on this device only and never uploaded.*\n",
        ...entries.map(entryToMarkdown),
      ].join("\n");
      triggerDownload(md, "lent-journal.md", "text/markdown");
    } finally {
      setExporting(false);
    }
  }

  async function exportJSON() {
    setExporting(true);
    try {
      const entries = await journalDb.entries.orderBy("date").toArray();
      if (!entries.length) return;
      triggerDownload(
        JSON.stringify(entries, null, 2),
        "lent-journal.json",
        "application/json"
      );
    } finally {
      setExporting(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={exporting}
          className="gap-2 border-border/30"
        >
          <Download className="h-4 w-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={exportMarkdown}>
          Download as Markdown (.md)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportJSON}>
          Download as JSON (.json)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
