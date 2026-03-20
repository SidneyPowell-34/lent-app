import type { Metadata } from "next";
import { ReflectPrompt } from "@/components/pillars/reflect-prompt";

export const metadata: Metadata = { title: "Almsgiving — Reflect" };

export default function AlmsgivingReflectPage() {
  return <ReflectPrompt pillar="almsgiving" />;
}
