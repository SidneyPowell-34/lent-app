import {
  BookOpen,
  Cross,
  Wheat,
  Clock,
  Heart,
  HandCoins,
  type LucideIcon,
} from "lucide-react";

export type PillarType = "prayer" | "fasting" | "almsgiving";

export interface PillarConfig {
  id: PillarType;
  label: string;
  description: string;
  color: string;
  mutedColor: string;
  glowColor: string;
  glowClass: string;
  borderClass: string;
  icon: LucideIcon;
  secondaryIcon: LucideIcon;
}

export const PILLARS: Record<PillarType, PillarConfig> = {
  prayer: {
    id: "prayer",
    label: "Prayer",
    description: "Deepen your conversation with God",
    color: "#8B5CF6",
    mutedColor: "hsla(263, 70%, 50%, 0.15)",
    glowColor: "hsla(263, 80%, 60%, 0.2)",
    glowClass: "shadow-glow-prayer",
    borderClass: "pillar-border-prayer",
    icon: BookOpen,
    secondaryIcon: Cross,
  },
  fasting: {
    id: "fasting",
    label: "Fasting",
    description: "Discipline the body, free the spirit",
    color: "#D97706",
    mutedColor: "hsla(38, 70%, 50%, 0.15)",
    glowColor: "hsla(38, 80%, 50%, 0.2)",
    glowClass: "shadow-glow-fasting",
    borderClass: "pillar-border-fasting",
    icon: Wheat,
    secondaryIcon: Clock,
  },
  almsgiving: {
    id: "almsgiving",
    label: "Almsgiving",
    description: "Give generously, love abundantly",
    color: "#059669",
    mutedColor: "hsla(160, 70%, 40%, 0.15)",
    glowColor: "hsla(160, 80%, 40%, 0.2)",
    glowClass: "shadow-glow-almsgiving",
    borderClass: "pillar-border-almsgiving",
    icon: Heart,
    secondaryIcon: HandCoins,
  },
} as const;

export const PILLAR_LIST: PillarConfig[] = Object.values(PILLARS);
