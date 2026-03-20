import type { Metadata } from "next";
import { ReflectPrompt } from "@/components/pillars/reflect-prompt";

export const metadata: Metadata = { title: "Fasting — Reflect" };

export default function FastingReflectPage() {
  return <ReflectPrompt pillar="fasting" />;
}
