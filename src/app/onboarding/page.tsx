import type { Metadata } from "next";
import { WelcomeStep } from "@/components/onboarding/welcome-step";

export const metadata: Metadata = {
  title: "Welcome — Lent",
};

export default function OnboardingWelcomePage() {
  return <WelcomeStep />;
}
