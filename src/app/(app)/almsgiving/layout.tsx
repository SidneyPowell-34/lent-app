import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { PillarLayoutHeader } from "@/components/pillars/pillar-layout-header";

export default async function AlmsgivingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect(ROUTES.LOGIN);

  const { data: profile } = await supabase
    .from("profiles")
    .select("primary_pillar")
    .eq("id", user.id)
    .single();

  const isPrimary = profile?.primary_pillar === "almsgiving";

  return (
    <div className="flex flex-col gap-6">
      <PillarLayoutHeader
        pillar="almsgiving"
        isPrimary={isPrimary}
        planHref={ROUTES.ALMSGIVING}
        reflectHref={ROUTES.ALMSGIVING_REFLECT}
      />
      {children}
    </div>
  );
}
