import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { AppShell } from "@/components/layout/app-shell";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(ROUTES.LOGIN);
  }

  // Fetch profile for the app shell (avatar, display name, onboarding status)
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, avatar_url, onboarding_completed")
    .eq("id", user.id)
    .single();

  // Redirect to onboarding if not completed
  if (!profile?.onboarding_completed) {
    redirect(ROUTES.ONBOARDING);
  }

  return (
    <AppShell
      user={{ email: user.email ?? "", id: user.id }}
      profile={profile}
    >
      {children}
    </AppShell>
  );
}
