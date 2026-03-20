import Link from "next/link";
import { ROUTES } from "@/lib/constants/routes";
import { NotebookPen, CalendarDays, BookOpen, Plus } from "lucide-react";

const actions = [
  {
    label: "Journal",
    description: "Write today's reflection",
    href: ROUTES.JOURNAL,
    icon: NotebookPen,
  },
  {
    label: "Calendar",
    description: "View your schedule",
    href: ROUTES.CALENDAR,
    icon: CalendarDays,
  },
  {
    label: "Learn",
    description: "Explore the pillars",
    href: ROUTES.PRAYER_LEARN,
    icon: BookOpen,
  },
] as const;

export function QuickActions() {
  return (
    <div className="glass-card rounded-card p-6 animate-fade-in">
      <div className="flex items-center gap-2">
        <Plus className="h-5 w-5 text-primary" />
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Quick Actions
        </h2>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="group flex flex-col items-center gap-2 rounded-xl border border-border/20 px-3 py-4 text-center transition-all duration-200 hover:border-primary/30 hover:bg-primary/5"
            >
              <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {action.label}
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {action.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
