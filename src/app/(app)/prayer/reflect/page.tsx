import type { Metadata } from "next";
import { ReflectPrompt } from "@/components/pillars/reflect-prompt";

export const metadata: Metadata = { title: "Prayer — Reflect" };

export default function PrayerReflectPage() {
  return <ReflectPrompt pillar="prayer" />;
}
