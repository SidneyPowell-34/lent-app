import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import Link from "next/link";
import { Cross } from "lucide-react";

export default async function OnboardingLayout({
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

  // If onboarding already completed, go to dashboard
  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarding_completed")
    .eq("id", user.id)
    .single();

  if (profile?.onboarding_completed) {
    redirect(ROUTES.DASHBOARD);
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsla(263,80%,60%,0.06)_0%,_transparent_50%)]" />
      </div>

      {/* Logo */}
      <Link
        href="/"
        className="relative mb-8 flex items-center gap-2 text-foreground"
      >
        <Cross className="h-8 w-8 text-primary" />
        <span className="font-serif text-2xl font-bold">Lent</span>
      </Link>

      {/* Onboarding card — wider than auth */}
      <div className="relative w-full max-w-2xl">
        <div className="rounded-card border border-border/50 bg-card p-8 shadow-card-dark dark:glass-card">
          {children}
        </div>
      </div>
    </div>
  );
}
