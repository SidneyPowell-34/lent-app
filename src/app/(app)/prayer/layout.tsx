import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { PILLARS } from "@/lib/constants/pillars";
import { PillarLayoutHeader } from "@/components/pillars/pillar-layout-header";

export default async function PrayerLayout({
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

  const pillar = PILLARS.prayer;
  const isPrimary = profile?.primary_pillar === "prayer";

  return (
    <div className="flex flex-col gap-6">
      <PillarLayoutHeader
        pillar="prayer"
        isPrimary={isPrimary}
        planHref={ROUTES.PRAYER}
        reflectHref={ROUTES.PRAYER_REFLECT}
      />
      {children}
    </div>
  );
}
