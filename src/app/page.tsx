import Link from "next/link";
import { BookOpen, Wheat, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Background gradient effect */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsla(263,80%,60%,0.06)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsla(263,80%,60%,0.04)_0%,_transparent_40%)]" />
      </div>

      {/* Hero Section */}
      <main className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        {/* Decorative script text */}
        <p className="mb-4 font-script text-lg text-primary/70 md:text-xl">
          A Season of Grace
        </p>

        {/* Main heading */}
        <h1 className="mb-6 max-w-3xl font-serif text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Prayer. Fasting.
          <br />
          <span className="text-primary">Almsgiving.</span>
        </h1>

        {/* Subtitle */}
        <p className="mb-10 max-w-xl text-lg text-muted-foreground md:text-xl">
          Plan your Lenten journey, stay accountable, and grow closer to God
          through the three pillars of Lent.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="rounded-button bg-primary px-8 text-lg font-medium shadow-glow transition-all duration-200 hover:scale-[1.02] hover:shadow-glow-lg"
          >
            <Link href={ROUTES.SIGNUP}>
              Begin Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-button px-8 text-lg font-medium"
          >
            <Link href={ROUTES.LOGIN}>Sign In</Link>
          </Button>
        </div>

        {/* Lent 2026 date */}
        <p className="mt-8 text-sm text-muted-foreground">
          Lent 2026 &middot; February 18 &ndash; April 5
        </p>

        {/* Three Pillars Preview */}
        <div className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          {/* Prayer */}
          <div className="group rounded-card border border-border/50 bg-card p-6 text-left transition-all duration-200 hover:scale-[1.01] dark:glass-card">
            <div className="pillar-border-prayer mb-4 flex h-12 w-12 items-center justify-center rounded-xl border-0 bg-prayer-muted shadow-none">
              <BookOpen className="h-6 w-6 text-prayer" />
            </div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
              Prayer
            </h3>
            <p className="text-sm text-muted-foreground">
              Deepen your conversation with God through guided prayer practices.
            </p>
          </div>

          {/* Fasting */}
          <div className="group rounded-card border border-border/50 bg-card p-6 text-left transition-all duration-200 hover:scale-[1.01] dark:glass-card">
            <div className="pillar-border-fasting mb-4 flex h-12 w-12 items-center justify-center rounded-xl border-0 bg-fasting-muted shadow-none">
              <Wheat className="h-6 w-6 text-fasting" />
            </div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
              Fasting
            </h3>
            <p className="text-sm text-muted-foreground">
              Discipline the body and free the spirit through intentional fasting.
            </p>
          </div>

          {/* Almsgiving */}
          <div className="group rounded-card border border-border/50 bg-card p-6 text-left transition-all duration-200 hover:scale-[1.01] dark:glass-card">
            <div className="pillar-border-almsgiving mb-4 flex h-12 w-12 items-center justify-center rounded-xl border-0 bg-almsgiving-muted shadow-none">
              <Heart className="h-6 w-6 text-almsgiving" />
            </div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
              Almsgiving
            </h3>
            <p className="text-sm text-muted-foreground">
              Give generously and love abundantly through acts of charity.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
