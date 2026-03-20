import type { Metadata } from "next";
import { PillarFocusStep } from "@/components/onboarding/pillar-focus-step";

export const metadata: Metadata = {
  title: "Choose Your Focus — Lent",
};

export default function OnboardingPillarsPage() {
  return <PillarFocusStep />;
}
