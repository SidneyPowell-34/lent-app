"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Grid3x3, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type ViewType = "day" | "week" | "month" | "timeline";

interface ViewSwitcherProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const VIEW_OPTIONS: { id: ViewType; label: string; icon: React.ReactNode }[] = [
  { id: "day", label: "Day", icon: <Calendar className="h-4 w-4" /> },
  { id: "week", label: "Week", icon: <Grid3x3 className="h-4 w-4" /> },
  { id: "month", label: "Month", icon: <Calendar className="h-4 w-4" /> },
  { id: "timeline", label: "46 Days", icon: <Zap className="h-4 w-4" /> },
];

/**
 * Calendar view switcher tabs
 * Allows user to toggle between Day, Week, Month, and 46-day Timeline views
 */
export function ViewSwitcher({ currentView, onViewChange }: ViewSwitcherProps) {
  return (
    <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
      {VIEW_OPTIONS.map((option) => (
        <button
          key={option.id}
          onClick={() => onViewChange(option.id)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all text-sm font-medium",
            currentView === option.id
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
          )}
          title={`Switch to ${option.label} view`}
        >
          {option.icon}
          <span className="hidden sm:inline">{option.label}</span>
        </button>
      ))}
    </div>
  );
}
