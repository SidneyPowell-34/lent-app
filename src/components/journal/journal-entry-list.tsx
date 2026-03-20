"use client";

import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { journalDb } from "@/lib/db/journal-db";
import { PILLAR_LIST, type PillarType } from "@/lib/constants/pillars";
import { JournalEntryCard } from "./journal-entry-card";
import { Input } from "@/components/ui/input";
import { NotebookPen, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Filter = "all" | PillarType;

export function JournalEntryList() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const entries = useLiveQuery(async () => {
    const all = await journalDb.entries.orderBy("createdAt").reverse().toArray();
    return all.filter((e) => {
      const matchesPillar = filter === "all" || e.pillar === filter;
      if (!search.trim()) return matchesPillar;
      const q = search.toLowerCase();
      const matchesContent = e.content.toLowerCase().includes(q);
      const matchesTags = e.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesPillar && (matchesContent || matchesTags);
    });
  }, [search, filter]);

  return (
    <div className="flex flex-col gap-4">
      {/* Filter + search row */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-all duration-200",
              filter === "all"
                ? "border-primary/50 bg-primary/10 text-foreground"
                : "border-border/30 text-muted-foreground hover:border-border/60 hover:text-foreground"
            )}
          >
            All
          </button>
          {PILLAR_LIST.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setFilter(p.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-all duration-200",
                filter === p.id
                  ? "border-transparent"
                  : "border-border/30 text-muted-foreground hover:border-border/60 hover:text-foreground"
              )}
              style={
                filter === p.id
                  ? { backgroundColor: p.mutedColor, color: p.color, borderColor: "transparent" }
                  : {}
              }
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="relative ml-auto">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/50" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="h-8 w-40 border-border/30 bg-transparent pl-8 text-sm"
          />
        </div>
      </div>

      {/* Loading skeleton */}
      {entries === undefined && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="glass-card animate-shimmer h-24 rounded-card bg-muted/20"
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {entries !== undefined && entries.length === 0 && (
        <div className="rounded-xl border border-dashed border-border/30 px-4 py-10 text-center">
          <NotebookPen className="mx-auto mb-3 h-8 w-8 text-muted-foreground/30" />
          <p className="text-sm font-medium text-muted-foreground">
            {search || filter !== "all"
              ? "No entries match your search."
              : "No entries yet."}
          </p>
          {!search && filter === "all" && (
            <p className="mt-1 text-xs text-muted-foreground/60">
              Write your first reflection above.
            </p>
          )}
        </div>
      )}

      {/* Entry list */}
      {entries !== undefined && entries.length > 0 && (
        <div className="flex flex-col gap-3">
          {entries.map((entry) => (
            <JournalEntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
