import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { CommitmentList } from "@/components/pillars/commitment-list";
import type { Commitment } from "@/types/commitment";

export const metadata: Metadata = { title: "Almsgiving" };

export default async function AlmsgivingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(ROUTES.LOGIN);

  const { data: commitments } = await supabase
    .from("commitments")
    .select("*")
    .eq("user_id", user.id)
    .eq("pillar", "almsgiving")
    .order("created_at", { ascending: false });

  return (
    <CommitmentList
      commitments={(commitments ?? []) as Commitment[]}
      pillar="almsgiving"
    />
  );
}
