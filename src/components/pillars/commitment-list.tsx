import type { Commitment } from "@/types/commitment";
import type { PillarType } from "@/lib/constants/pillars";
import { PILLARS } from "@/lib/constants/pillars";
import { CommitmentCard } from "./commitment-card";
import { CommitmentForm } from "./commitment-form";
import { Plus } from "lucide-react";

interface CommitmentListProps {
  commitments: Commitment[];
  pillar: PillarType;
}

export function CommitmentList({ commitments, pillar }: CommitmentListProps) {
  const config = PILLARS[pillar];
  const Icon = config.icon;
  const active = commitments.filter((c) => c.is_active);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-lg font-semibold text-foreground">
            My Commitments
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {active.length === 0
              ? "No commitments yet — add one to begin."
              : `${active.length} active commitment${active.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <CommitmentForm pillar={pillar} />
      </div>

      {/* List */}
      {active.length > 0 ? (
        <div className="flex flex-col gap-3">
          {active.map((commitment) => (
            <CommitmentCard key={commitment.id} commitment={commitment} />
          ))}
        </div>
      ) : (
        /* Empty state */
        <div className="flex flex-col items-center gap-4 rounded-card border border-dashed border-border/30 px-6 py-12 text-center">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{ backgroundColor: config.mutedColor }}
          >
            <Icon className="h-7 w-7" style={{ color: config.color }} />
          </div>
          <div>
            <p className="font-serif text-base font-medium text-foreground">
              Begin your {config.label} commitment
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {config.description}. Add your first commitment to get started.
            </p>
          </div>
          <CommitmentForm pillar={pillar} variant="cta" />
        </div>
      )}
    </div>
  );
}
