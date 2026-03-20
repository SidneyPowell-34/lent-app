"use client";

import { useState } from "react";
import { toast } from "sonner";
import { journalDb } from "@/lib/db/journal-db";
import { toDateKey } from "@/lib/utils/dates";
import { PILLARS, PILLAR_LIST, type PillarType } from "@/lib/constants/pillars";
import type { JournalMood } from "@/types/journal";
import { MoodSelector } from "./mood-selector";
import { JournalPromptCard } from "./journal-prompt-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_PILLAR: PillarType = "prayer";

export function JournalEditor() {
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<JournalMood | undefined>(undefined);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [pillar, setPillar] = useState<PillarType>(DEFAULT_PILLAR);
  const [saving, setSaving] = useState(false);

  function addTag(value: string) {
    const trimmed = value.trim().toLowerCase();
    if (trimmed && !tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed]);
    }
    setTagInput("");
  }

  function removeTag(tag: string) {
    setTags((prev) => prev.filter((t) => t !== tag));
  }

  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(tagInput);
    } else if (e.key === "Backspace" && tagInput === "" && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  }

  async function handleSave() {
    if (!content.trim()) {
      toast.error("Write something before saving.");
      return;
    }
    setSaving(true);
    try {
      const now = new Date().toISOString();
      await journalDb.entries.add({
        date: toDateKey(new Date()),
        pillar,
        content: content.trim(),
        mood,
        tags,
        createdAt: now,
        updatedAt: now,
      });
      toast.success("Entry saved");
      setContent("");
      setMood(undefined);
      setTags([]);
      setPillar(DEFAULT_PILLAR);
    } catch {
      toast.error("Failed to save entry.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <JournalPromptCard pillar={pillar} />

      <div className="glass-card rounded-card p-5 flex flex-col gap-4">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your reflection..."
          className="min-h-[120px] resize-none border-border/30 bg-transparent text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-primary/30"
          rows={5}
        />

        {/* Mood */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Mood
          </p>
          <MoodSelector value={mood} onChange={setMood} />
        </div>

        {/* Tags */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Tags
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1 pr-1.5">
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-0.5 rounded-full hover:text-foreground"
                  aria-label={`Remove ${tag}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              onBlur={() => {
                if (tagInput.trim()) addTag(tagInput);
              }}
              placeholder="Add tag..."
              className="h-7 w-28 border-dashed border-border/40 bg-transparent px-2 text-sm placeholder:text-muted-foreground/40"
            />
          </div>
        </div>

        {/* Pillar selector */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pillar
          </p>
          <div className="flex gap-2">
            {PILLAR_LIST.map((p) => {
              const selected = pillar === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPillar(p.id)}
                  className={cn(
                    "flex-1 rounded-xl border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200",
                    selected
                      ? "border-transparent"
                      : "border-border/30 text-muted-foreground hover:border-border/60 hover:text-foreground"
                  )}
                  style={
                    selected
                      ? {
                          backgroundColor: PILLARS[p.id].mutedColor,
                          color: PILLARS[p.id].color,
                        }
                      : {}
                  }
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        <Button
          onClick={handleSave}
          disabled={saving || !content.trim()}
          className="self-end"
        >
          {saving ? "Saving..." : "Save Entry"}
        </Button>
      </div>
    </div>
  );
}
