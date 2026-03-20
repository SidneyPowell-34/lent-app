import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { CalendarContainer } from "@/components/calendar/calendar-container";

/**
 * Calendar page
 * Server component that fetches events and commitments, passes to client container
 */
export default async function CalendarPage() {
  const supabase = await createClient();

  // Verify user is authenticated
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(ROUTES.LOGIN);

  // Fetch calendar events for the user
  const { data: events, error: eventsError } = await supabase
    .from("calendar_events")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: true })
    .order("sort_order", { ascending: true });

  if (eventsError) {
    console.error("Failed to fetch calendar events:", eventsError);
    return <div className="p-8 text-center text-destructive">Failed to load calendar events</div>;
  }

  // Fetch commitments for event linking
  const { data: commitments, error: commitmentsError } = await supabase
    .from("commitments")
    .select("*")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (commitmentsError) {
    console.error("Failed to fetch commitments:", commitmentsError);
    return <div className="p-8 text-center text-destructive">Failed to load commitments</div>;
  }

  return (
    <div className="animate-fade-in">
      <CalendarContainer initialEvents={events || []} initialCommitments={commitments || []} />
    </div>
  );
}
