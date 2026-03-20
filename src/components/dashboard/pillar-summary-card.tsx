import Link from "next/link";
import { PILLARS, type PillarType } from "@/lib/constants/pillars";
import { ROUTES } from "@/lib/constants/routes";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PillarSummaryCardProps {
  pillar: PillarType;
  goal: string | null;
  isPrimary: boolean;
}

const PILLAR_ROUTES: Record<PillarType, string> = {
  prayer: ROUTES.PRAYER,
  fasting: ROUTES.FASTING,
  almsgiving: ROUTES.ALMSGIVING,
};

export function PillarSummaryCard({ pillar, goal, isPrimary }: PillarSummaryCardProps) {
  const config = PILLARS[pillar];
  const Icon = config.icon;
  const SecondaryIcon = config.secondaryIcon;

  return (
    <Link
      href={PILLAR_ROUTES[pillar]}
      className={cn(
        "group glass-card rounded-card p-6 transition-all duration-200",
        "hover:scale-[1.01]",
        config.borderClass
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundColor: config.mutedColor }}
          >
            <Icon className="h-5 w-5" style={{ color: config.color }} />
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {config.label}
            </h3>
            {isPrimary && (
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: config.mutedColor,
                  color: config.color,
                }}
              >
                Primary Focus
              </span>
            )}
          </div>
        </div>
        <SecondaryIcon className="h-4 w-4 text-muted-foreground/40" />
      </div>

      {/* Goal */}
      <div className="mt-4">
        {goal ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">{goal}</p>
        ) : (
          <p className="text-sm italic text-muted-foreground/50">
            No goal set yet
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-border/30 pt-4">
        <span className="text-xs text-muted-foreground">
          {config.description}
        </span>
        <ArrowRight
          className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1"
          style={{ color: config.color }}
        />
      </div>
    </Link>
  );
}
