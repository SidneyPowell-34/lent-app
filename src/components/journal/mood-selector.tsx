"use client";

import { cn } from "@/lib/utils";
import type { JournalMood } from "@/types/journal";

export const MOODS: { value: JournalMood; label: string; emoji: string }[] = [
  { value: "joyful", label: "Joyful", emoji: "😊" },
  { value: "peaceful", label: "Peaceful", emoji: "😌" },
  { value: "struggling", label: "Struggling", emoji: "😓" },
  { value: "grateful", label: "Grateful", emoji: "🙏" },
  { value: "sorrowful", label: "Sorrowful", emoji: "😢" },
];

interface MoodSelectorProps {
  value: JournalMood | undefined;
  onChange: (mood: JournalMood | undefined) => void;
}

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {MOODS.map((mood) => (
        <button
          key={mood.value}
          type="button"
          onClick={() => onChange(value === mood.value ? undefined : mood.value)}
          className={cn(
            "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200",
            value === mood.value
              ? "border-primary/50 bg-primary/10 text-foreground"
              : "border-border/30 bg-muted/20 text-muted-foreground hover:bg-muted/40 hover:text-foreground"
          )}
        >
          <span>{mood.emoji}</span>
          <span>{mood.label}</span>
        </button>
      ))}
    </div>
  );
}
