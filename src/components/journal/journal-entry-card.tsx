"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { journalDb } from "@/lib/db/journal-db";
import { PILLARS } from "@/lib/constants/pillars";
import type { JournalEntry } from "@/types/journal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOODS } from "./mood-selector";
import { cn } from "@/lib/utils";

interface JournalEntryCardProps {
  entry: JournalEntry;
}

const PREVIEW_LENGTH = 120;

export function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const [expanded, setExpanded] = useState(false);

  const isLong = entry.content.length > PREVIEW_LENGTH;
  const displayContent =
    expanded || !isLong ? entry.content : entry.content.slice(0, PREVIEW_LENGTH) + "…";

  const moodInfo = entry.mood ? MOODS.find((m) => m.value === entry.mood) : undefined;
  const pillarConfig = entry.pillar ? PILLARS[entry.pillar] : undefined;

  async function handleDelete() {
    if (entry.id !== undefined) {
      await journalDb.entries.delete(entry.id);
    }
  }

  let formattedDate = entry.date;
  try {
    formattedDate = format(parseISO(entry.date), "EEEE, MMMM d");
  } catch {
    // use raw date string
  }

  return (
    <div className={cn("glass-card rounded-card p-4 animate-fade-in", pillarConfig?.borderClass)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-sm font-medium text-foreground">{formattedDate}</span>
          {pillarConfig && (
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
              style={{ backgroundColor: pillarConfig.mutedColor, color: pillarConfig.color }}
            >
              {pillarConfig.label}
            </span>
          )}
          {moodInfo && (
            <span className="text-sm" title={moodInfo.label}>
              {moodInfo.emoji}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={handleDelete}
          className="shrink-0 text-muted-foreground/50 hover:text-destructive"
          aria-label="Delete entry"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">
        {displayContent}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3 w-3" /> Show less
            </>
          ) : (
            <>
              <ChevronDown className="h-3 w-3" /> Read more
            </>
          )}
        </button>
      )}

      {entry.tags && entry.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
