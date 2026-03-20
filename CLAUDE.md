# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. **This is your primary reference — read this file first before exploring the codebase.**

## Commands

```bash
# IMPORTANT: npm may not be on PATH. If `npm` returns "not found", run this first:
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.nvm/versions/node/$(ls $HOME/.nvm/versions/node/ 2>/dev/null | tail -1)/bin:$PATH"

npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build (validates TypeScript)
npm run lint         # ESLint
npx shadcn add <component>  # Add shadcn/ui components (new-york style)
```

## Tech Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (new-york style) · Supabase (auth + Postgres + RLS) · Dexie.js (IndexedDB for journal) · dnd-kit · date-fns · next-mdx-remote · react-hook-form + zod · next-themes · sonner (toasts) · Lucide React (icons)

Path alias: `@/*` maps to `src/*`

---

## Project Phase Status

| Phase | Status | Description |
|-------|--------|-------------|
| 1. Bootstrap | ✅ Done | Next.js + shadcn/ui + Supabase setup |
| 2. Auth & Profile | ✅ Done | Email/password + Google OAuth, profiles table |
| 3. App Shell | ✅ Done | Sidebar, header, bottom tabs, navigation |
| 4. Onboarding | ✅ Done | 4-step wizard (welcome → goals → pillar focus → complete) |
| 5. Dashboard | ✅ Done | Progress bar, daily overview, pillar summaries, streak |
| 6. Commitments | ✅ Done | Commitment CRUD, pillar pages, daily reflect prompts |
| 7. Calendar | ✅ Done | Day/Week/Month/Timeline views, drag-and-drop, Lent-aware |
| 8. Journal | ✅ Done | Dexie.js local-only journal |
| 9. Learn Content | ⬜ Pending | MDX articles for each pillar |
| 10. Community | ⬜ Pending | Groups, feed, meetups |
| 11. Shop | ⬜ Pending | External product links |
| 12. Notifications | ⬜ Pending | Local + push notifications |
| 13. Capacitor | ⬜ Pending | iOS + Android native builds |
| 14. Polish | ⬜ Pending | Accessibility, loading states, error boundaries |

Full plan file: `~/.claude/plans/dynamic-jingling-oasis.md`

---

## Architecture

### Route Groups

- **`(auth)/`** — Login, signup, forgot-password. Centered layout, no navigation. Middleware redirects authenticated users to `/dashboard`.
- **`(app)/`** — All protected routes. Wrapped by `AppShell` (desktop sidebar 280px + sticky header + mobile bottom tabs). Layout fetches user + profile and passes as props.
  - **Onboarding guard** in `(app)/layout.tsx`: checks `onboarding_completed` — redirects to `/onboarding` if false.
- **`onboarding/`** — Post-signup wizard (outside `(app)/` to avoid redirect loop). Has its own layout with auth guard + already-onboarded redirect.
- **`invite/[code]`** — Public community invite acceptance.

### Auth & Middleware

`src/middleware.ts` checks auth via Supabase SSR (`updateSession`). Unauthenticated users → `/login?redirect=<path>`. Authenticated users on auth routes → `/dashboard`.

**Supabase clients:**
- Server Components/Actions: `createClient()` from `src/lib/supabase/server.ts`
- Client Components: `createClient()` from `src/lib/supabase/client.ts`
- Both use `@supabase/ssr` with cookie-based sessions.

### Three-Pillar System

| Pillar | Color | Muted | Icons | Border Class | Glow Class |
|--------|-------|-------|-------|-------------|------------|
| Prayer | `#8B5CF6` (violet) | `hsla(263, 70%, 50%, 0.15)` | `BookOpen`, `Cross` | `pillar-border-prayer` | `shadow-glow-prayer` |
| Fasting | `#D97706` (amber) | `hsla(38, 70%, 50%, 0.15)` | `Wheat`, `Clock` | `pillar-border-fasting` | `shadow-glow-fasting` |
| Almsgiving | `#059669` (emerald) | `hsla(160, 70%, 40%, 0.15)` | `Heart`, `HandCoins` | `pillar-border-almsgiving` | `shadow-glow-almsgiving` |

Config in `src/lib/constants/pillars.ts`: `PILLARS[type]` → `{ id, label, description, color, mutedColor, glowColor, glowClass, borderClass, icon, secondaryIcon }`

`PILLAR_LIST` → array of all three configs.

---

## Key Constants & Utilities

### Routes (`src/lib/constants/routes.ts`)

Always use `ROUTES.X` instead of string literals. Key routes:
- Auth: `LOGIN`, `SIGNUP`, `FORGOT_PASSWORD`
- Onboarding: `ONBOARDING`, `ONBOARDING_GOALS`, `ONBOARDING_PILLARS`, `ONBOARDING_COMPLETE`
- App: `DASHBOARD`, `PRAYER`, `FASTING`, `ALMSGIVING`, `CALENDAR`, `JOURNAL`, `COMMUNITY`, `SHOP`, `PROFILE`, `SETTINGS`
- Sub-routes: `PRAYER_LEARN`, `PRAYER_PLAN`, `PRAYER_REFLECT` (same for fasting/almsgiving)

### Navigation (`src/lib/constants/navigation.ts`)

- `MAIN_NAV` — desktop sidebar items with optional `children[]` and `pillar` tag
- `MOBILE_TABS` — 5 bottom tab items (Home, Pillars, Calendar, Journal, Community)
- `USER_MENU_ITEMS` — Profile, Settings
- `getPageTitle(pathname)` — maps routes to human-readable titles

### Lent Dates (`src/lib/constants/lent-dates.ts`)

```
LENT_CONFIG.ashWednesday  = Feb 18, 2026
LENT_CONFIG.palmSunday    = Mar 29, 2026
LENT_CONFIG.holyThursday  = Apr 2, 2026
LENT_CONFIG.goodFriday    = Apr 3, 2026
LENT_CONFIG.holySaturday  = Apr 4, 2026
LENT_CONFIG.easterSunday  = Apr 5, 2026
LENT_CONFIG.totalDays     = 46
```

`LITURGICAL_DATES` — array of special dates with name and type (solemnity/sunday/triduum).
`FASTING_DAYS` — obligatory fasting dates (Ash Wednesday, Good Friday).

### Date Utilities (`src/lib/utils/dates.ts`)

```typescript
getLentDayNumber(date?) → 0 (before) | 1-46 (during) | 47+ (after)
getLentProgress(date?) → 0-100 percentage
isLentSeason(date?) → boolean
getDaysRemaining(date?) → number
formatLentDate(date) → "Wednesday, February 18"
toDateKey(date) → "2026-02-18"
```

### Liturgical Utilities (`src/lib/utils/liturgical.ts`)

```typescript
getLentPhase(date?) → "before-lent" | "early-lent" | "mid-lent" | "late-lent" | "holy-week" | "triduum" | "easter"
getPhaseMessage(phase) → encouragement string
getTodayLiturgicalInfo(date?) → { date, name, type } | null
getNextLiturgicalDate(date?) → next special date or null
isFastingDay(date?) → boolean
isAbstinenceDay(date?) → boolean (Friday during Lent)
```

### Calendar Utilities (`src/lib/utils/calendar.ts`)

```typescript
isSundayInLent(date) → boolean (Sundays are feast days — non-Mass commitments don't apply)
getWeekDates(date) → Date[] (7 dates from Sunday to Saturday)
getMonthDates(date) → Date[] (month grid including prev/next month days)
getLentDates() → Date[] (all 46 Lent days from Ash Wed to Holy Sat)
getDayEvents(events[], date) → CalendarEvent[] (filtered and sorted by sort_order)
getWeekEvents(events[], startDate) → Map<dateKey, events[]>
getMonthEvents(events[], date) → Map<dateKey, events[]> (max 3 per day)
getTodayLentDayNum(date?) → 0 | 1-46 | 47+ (current Lent day number)
areDayEventsComplete(events[], date) → boolean
getLentTimelineEvents(events[]) → Map<dateKey, events[]> (events for 46-day timeline)
```

### General (`src/lib/utils.ts`)

```typescript
cn(...inputs) // Tailwind class merging via clsx + twMerge. ALWAYS use this.
```

---

## CSS Utility Classes (from `globals.css`)

### Glassmorphism
- `glass-card` — semi-transparent card with blur(16px), border
- `glass-header` — sticky header with blur(12px)
- `glass-nav` — navigation with blur(16px)

### Pillar Borders (3px left border + glow shadow)
- `pillar-border-prayer` — violet
- `pillar-border-fasting` — amber
- `pillar-border-almsgiving` — emerald

### Layout
- `rounded-card` — 24px border radius
- `safe-top`, `safe-bottom`, `safe-left`, `safe-right` — iOS safe area

### Animations
- `animate-fade-in` — fadeIn 400ms (opacity + translateY 8px)
- `animate-slide-up` — slideUp 300ms (opacity + translateY 16px)
- `animate-shimmer` — shimmer 1.5s infinite
- `animate-glow-pulse` — glowPulse 3s infinite

### Shadows (theme vars, use as Tailwind classes)
- `shadow-glow-sm`, `shadow-glow`, `shadow-glow-lg` — violet glows
- `shadow-glow-prayer`, `shadow-glow-fasting`, `shadow-glow-almsgiving`
- `shadow-card-dark` — dark card shadow

### Tailwind Color Utilities (from theme vars)
- `bg-prayer`, `text-prayer`, `bg-prayer-muted`, `bg-prayer-glow`
- Same pattern for `fasting` and `almsgiving`
- `bg-glow` — ambient glow background

---

## Component Reference

### shadcn/ui Components (`src/components/ui/`)

**Available:** Button, Card (Card/CardHeader/CardTitle/CardDescription/CardAction/CardContent/CardFooter), Badge, Progress, Avatar (Avatar/AvatarImage/AvatarFallback/AvatarBadge/AvatarGroup), Input, Label, Dialog, Sheet, Tabs, Separator, Switch, Textarea, DropdownMenu, Skeleton

**Button sizes:** `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`
**Button variants:** `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
**Badge variants:** `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`
**Avatar sizes:** `default` (h-8 w-8), `sm` (h-6 w-6), `lg` (h-12 w-12)

### Layout Components (`src/components/layout/`)

- `AppShell` — main app wrapper. Props: `{ children, user: { email, id }, profile: { display_name, avatar_url } }`
- `Sidebar` — desktop sidebar (280px, `glass-nav`), collapsible pillar sub-menus, uses `usePathname()` + `PILLARS[type].color` for active states
- `Header` — sticky header (56px, `glass-header`), page title via `getPageTitle()`, avatar DropdownMenu with sign out
- `MobileNav` — bottom tabs (64px + safe area), "Pillars" tab opens Sheet with pillar sub-routes

### Onboarding Components (`src/components/onboarding/`)

- `StepIndicator` — 4-step progress dots with check marks, labels, connecting lines
- `WelcomeStep` — greeting, Lent dates, 3 pillar previews, "Let's Begin" CTA
- `GoalsStep` — 3 textareas for prayer/fasting/almsgiving goals, saves to profiles
- `PillarFocusStep` — 3 selectable pillar cards with glow, saves primary_pillar
- `CompleteStep` — success screen, sets onboarding_completed=true, navigates to dashboard

### Dashboard Components (`src/components/dashboard/`)

- `LentProgressBar` — client component, day X/46 counter badge, gradient progress bar with glow tip, liturgical date banner, phase message
- `PillarSummaryCard` — server component, pillar icon + label + "Primary Focus" badge if applicable, goal text, link to pillar page, arrow on hover
- `DailyOverview` — client component, today's date, liturgical notices, fasting/abstinence reminders, goals list
- `StreakCounter` — client component, streak/week/consistency stats, weekly progress dots, encouragement message
- `QuickActions` — server component, 3 shortcut cards (Journal, Calendar, Learn)

### Pillar Components (`src/components/pillars/`)

- `PillarLayoutHeader` — `"use client"`, uses `usePathname()` for tab active state. Props: `{ pillar: PillarType, isPrimary: boolean, planHref: string, reflectHref: string }`. Renders glass-card hero with icon, title, Primary Focus badge, Plan/Reflect tab switcher.
- `CommitmentForm` — `"use client"`, react-hook-form + zod + Dialog modal. Props: `{ pillar: PillarType, variant?: "default" | "cta" }`. Inserts to `commitments` table, calls `router.refresh()` on success.
- `CommitmentCard` — `"use client"`. Props: `{ commitment: Commitment, pillar: PillarType }`. Shows title, frequency badge, description, delete button. DELETE from Supabase + `router.refresh()`.
- `CommitmentList` — server-compatible. Props: `{ commitments: Commitment[], pillar: PillarType }`. Renders list or empty state. Includes CommitmentForm trigger.
- `ReflectPrompt` — `"use client"`. Props: `{ pillar: PillarType }`. Uses `getLentDayNumber()` + `getPrompt()` to show today's scripture card + reflection question + "Write in Journal" link.

### Journal Components (`src/components/journal/`)

- `MoodSelector` — `"use client"`. Props: `{ value, onChange }`. 5 mood pill buttons (joyful/peaceful/struggling/grateful/sorrowful). Toggle behavior: click again to deselect. Exports `MOODS` array for display in other components.
- `JournalPromptCard` — `"use client"`. Props: `{ pillar: PillarType }`. Shows today's Lent day, scripture quote, and reflection question. Uses `getLentDayNumber()` + `getPrompt()`.
- `JournalEditor` — `"use client"`. Textarea + MoodSelector + tag chip input (Enter/Backspace) + pillar selector (3 buttons). Save → `journalDb.entries.add()` → toast + reset. Embeds JournalPromptCard for the selected pillar.
- `JournalEntryCard` — `"use client"`. Props: `{ entry: JournalEntry }`. Shows date, pillar badge, mood emoji, content (120-char preview with "Read more" toggle), tag badges. Delete → `journalDb.entries.delete(id)`.
- `JournalEntryList` — `"use client"`. `useLiveQuery` reactive list sorted by `createdAt` desc. Pillar filter buttons (All / Prayer / Fasting / Almsgiving) + search input. Skeleton loading + empty state.
- `JournalExport` — `"use client"`. Export button (dropdown: Markdown or JSON). Uses `URL.createObjectURL` — zero network. Exports all entries from Dexie.

### Static Content (`src/lib/content/`)

- `prompts.ts` — 46 daily prompts × 3 pillars. Exports `PRAYER_PROMPTS`, `FASTING_PROMPTS`, `ALMSGIVING_PROMPTS`, `getPrompt(pillar, day)`, `getAllPrompts(pillar)`. Each prompt: `{ day, scripture, text, question }`. `getPrompt()` clamps day to 1–46.

### Pillar Pages

Each pillar (`/prayer`, `/fasting`, `/almsgiving`) has:
- `layout.tsx` — server component, fetches `primary_pillar`, renders `<PillarLayoutHeader>` + `{children}`
- `page.tsx` — server component, fetches commitments by pillar, renders `<CommitmentList>`
- `plan/page.tsx` — redirects to pillar overview
- `reflect/page.tsx` — renders `<ReflectPrompt pillar="..." />`

### Calendar Components (`src/components/calendar/`)

- `calendar-container.tsx` — `"use client"`, manages view state, localStorage persistence, drag-and-drop handlers. Props: `{ initialEvents, initialCommitments }`
- `dnd-provider.tsx` — `"use client"`, DndContext wrapper with PointerSensor, SortableContext, DragOverlay. Props: `{ children, events, onDragEnd, onDragStart? }`
- `event-card.tsx` — `"use client"`, draggable card. Props: `{ event: CalendarEvent, isDragging?, isDragOverlay? }`. Shows title, pillar badge, status (cycle through planned/completed/skipped), notes, delete button
- `day-cell.tsx` — `"use client"`, droppable day container. Props: `{ date, events[], isCurrentMonth?, onClick?, showMonthView? }`. Highlights Sunday feast days with "Feast" label
- `event-form.tsx` — `"use client"`, react-hook-form + zod + Dialog. Props: `{ open, onOpenChange, date?, pillar?, commitments? }`. Fields: title, pillar selector, date, time, commitment link, notes, status. Warns if creating event on Lenten Sunday
- `month-view.tsx` — `"use client"`. Grid layout (Sun-Sat columns). Navigation: prev/next month, today button. Click day to add event
- `week-view.tsx` — `"use client"`. 7-day strip. Navigation: prev/next week, today button
- `day-view.tsx` — `"use client"`. Single day view with events grouped by pillar. Quick-add buttons per pillar
- `timeline-view.tsx` — `"use client"`. Horizontal 46-day Lent strip. Shows today's progress bar. Scroll to navigate, snap-scroll on desktop
- `view-switcher.tsx` — `"use client"`. Pill-button tabs (Day, Week, Month, 46 Days). Props: `{ currentView, onViewChange }`

### Calendar Page

- `src/app/(app)/calendar/page.tsx` — Server component, fetches calendar_events + commitments, passes to CalendarContainer

---

## Code Patterns

### Server Component Data Fetching (standard for `(app)/` pages)

```typescript
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";

export default async function MyPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(ROUTES.LOGIN);

  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return <div>...</div>;
}
```

### Client Component Mutations

```typescript
"use client";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function MyForm() {
  const [value, setValue] = useState("");
  const router = useRouter();

  async function handleSubmit() {
    const supabase = createClient();
    const { error } = await supabase.from("table").update({ col: value }).eq("id", id);
    if (!error) router.push(ROUTES.NEXT_PAGE);
  }
}
```

### Card Layout Pattern

```tsx
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <div className="glass-card rounded-card p-6 pillar-border-prayer">
    <h3 className="font-serif text-lg font-semibold text-foreground">Title</h3>
    <p className="mt-2 text-sm text-muted-foreground">Description</p>
  </div>
</div>
```

### Section Header Pattern

```tsx
<div className="flex flex-col gap-8">
  <div>
    <p className="mb-1 font-script text-lg text-primary/70">Subtitle</p>
    <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Title</h1>
    <p className="mt-1 text-sm text-muted-foreground">Description</p>
  </div>
</div>
```

### Pillar-Specific Styling

```tsx
import { PILLARS, type PillarType } from "@/lib/constants/pillars";

const config = PILLARS['prayer'];
const Icon = config.icon;

// Icon with muted background
<div className="flex h-10 w-10 items-center justify-center rounded-xl"
     style={{ backgroundColor: config.mutedColor }}>
  <Icon className="h-5 w-5" style={{ color: config.color }} />
</div>

// Card with pillar border
<div className={cn("glass-card rounded-card p-6", config.borderClass)}>...</div>

// Inline badge
<span className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
      style={{ backgroundColor: config.mutedColor, color: config.color }}>
  Label
</span>
```

### Stats Display Pattern

```tsx
<div className="flex flex-col items-center rounded-xl bg-primary/5 px-3 py-4">
  <Icon className="mb-1.5 h-5 w-5 text-primary" />
  <span className="font-serif text-2xl font-bold text-foreground">42</span>
  <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Label</span>
</div>
```

---

## Styling Quick Reference

- **Dark mode primary** — `#080B12` background, `#F0EBE3` foreground
- **Fonts**: `font-serif` (Playfair Display headings), `font-sans` (Inter body), `font-script` (Dancing Script — sparingly)
- **Class merging**: always use `cn()` from `@/lib/utils`
- **Cards**: `glass-card rounded-card p-6` (+ `pillar-border-{type}` for pillar cards)
- **Icon containers**: `h-10 w-10 rounded-xl` with `backgroundColor: config.mutedColor`
- **Hover on cards/links**: `hover:scale-[1.01] transition-all duration-200`
- **Empty states**: `border border-dashed border-border/30 rounded-xl px-4 py-6 text-center`
- **Section headings**: icon + `font-serif text-lg font-semibold text-foreground`
- **Sub-labels**: `text-xs font-semibold uppercase tracking-wider text-muted-foreground`
- **Stat numbers**: `font-serif text-2xl font-bold text-foreground`
- **Stat labels**: `text-[10px] font-medium uppercase tracking-wider text-muted-foreground`
- **Entry animation**: `animate-fade-in` on cards/sections

---

## Database

Supabase Postgres with Row-Level Security. Migrations in `supabase/migrations/`.

### Current Tables

**`profiles`** (1:1 with auth.users, auto-created via trigger)
- `id` (uuid, PK, references auth.users)
- `display_name`, `avatar_url`
- `prayer_goal`, `fasting_goal`, `almsgiving_goal` (text, nullable)
- `primary_pillar` (text, CHECK in prayer/fasting/almsgiving, nullable)
- `onboarding_completed` (boolean, default false)
- `timezone`, `created_at`, `updated_at`

### Applied Migrations

1. `001_create_profiles.sql` — profiles table + trigger + RLS
2. `002_add_primary_pillar.sql` — added primary_pillar column
3. `003_create_commitments.sql` — commitments table + RLS (4 policies) + updated_at trigger
4. `004_create_calendar_events.sql` — calendar_events table + RLS (4 policies) + updated_at trigger + user_date index

### Current Tables (continued)

**`commitments`**
- `id` (uuid, PK), `user_id` (uuid, FK → auth.users ON DELETE CASCADE)
- `pillar` (text, CHECK in prayer/fasting/almsgiving)
- `title` (text, NOT NULL), `description` (text, nullable)
- `frequency` (text, CHECK in daily/weekdays/weekly/specific_days/one_time, default 'daily')
- `specific_days` (integer[], nullable — 0=Sun, 6=Sat)
- `start_date` (date, default CURRENT_DATE), `end_date` (date, nullable)
- `is_active` (boolean, default true), `color` (text), `icon` (text)
- `created_at`, `updated_at` (timestamptz)

**`calendar_events`**
- `id` (uuid, PK), `user_id` (uuid, FK → auth.users ON DELETE CASCADE)
- `commitment_id` (uuid, FK → commitments ON DELETE SET NULL, nullable — events can exist standalone)
- `pillar` (text, CHECK in prayer/fasting/almsgiving)
- `title` (text, NOT NULL), `date` (date, NOT NULL), `time_of_day` (text, nullable)
- `status` (text, CHECK in planned/completed/skipped, default 'planned')
- `notes` (text, nullable)
- `sort_order` (integer, default 0 — for reordering within a day)
- `created_at`, `updated_at` (timestamptz)

### Planned Tables (not yet created)

communities, community_members, community_posts, post_likes, meetups, meetup_rsvps, reminders, content_metadata, daily_prompts

### Running Migrations

Supabase CLI is not linked. Run manually: copy SQL → Supabase Dashboard → SQL Editor → Run.

**Important:** Each migration must be self-contained. Do NOT rely on functions defined in a previous migration file — always `CREATE OR REPLACE FUNCTION` within the migration that needs it. The SQL Editor does not chain migration context.

---

## Domain Types (`src/types/`)

- `pillar.ts` — `PillarType` ("prayer"|"fasting"|"almsgiving"), `FrequencyType`, `EventStatus`, `PostType`
- `commitment.ts` — `Commitment` (id, user_id, pillar, title, description, frequency, specific_days, start_date, end_date, is_active, color, icon), `CommitmentFormData`
- `journal.ts` — `JournalEntry` (date, pillar, content, mood, tags), `JournalMood`
- `calendar-event.ts` — `CalendarEvent` (id, commitment_id, pillar, title, date, status, sort_order)
- `community.ts` — `Community`, `CommunityMember`, `CommunityPost`, `Meetup`, `MeetupRsvp`
- `shop.ts` — re-exports `ShopProduct`

## Hooks (`src/hooks/`)

- `useUser()` — returns `{ user, loading }`, listens for auth state changes

## Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_APP_URL`

---

## File Map (key files for quick reference)

```
src/app/globals.css                  ← All CSS variables, utilities, animations
src/app/(app)/layout.tsx             ← App shell + onboarding guard
src/app/(app)/dashboard/page.tsx     ← Dashboard page
src/lib/constants/pillars.ts         ← PILLARS config, PILLAR_LIST
src/lib/constants/lent-dates.ts      ← LENT_CONFIG, LITURGICAL_DATES
src/lib/constants/routes.ts          ← ROUTES, PUBLIC_ROUTES, AUTH_ROUTES
src/lib/constants/navigation.ts      ← MAIN_NAV, MOBILE_TABS, getPageTitle()
src/lib/utils.ts                     ← cn() helper
src/lib/utils/dates.ts               ← getLentDayNumber, getLentProgress, etc.
src/lib/utils/liturgical.ts          ← getLentPhase, isFastingDay, etc.
src/lib/utils/calendar.ts            ← Calendar helpers (Lent dates, event grouping)
src/components/layout/app-shell.tsx  ← AppShell wrapper component
src/components/dashboard/            ← Dashboard components (Phase 5)
src/components/pillars/              ← Pillar components (Phase 6)
src/components/calendar/             ← Calendar components (Phase 7)
src/components/journal/              ← Journal components (Phase 8)
src/lib/content/prompts.ts           ← 46×3 daily reflection prompts
src/app/(app)/prayer/                ← Prayer pillar pages (layout + plan + reflect)
src/app/(app)/fasting/               ← Fasting pillar pages
src/app/(app)/almsgiving/            ← Almsgiving pillar pages
src/app/(app)/calendar/page.tsx      ← Calendar page (Day/Week/Month/Timeline views)
src/components/ui/                   ← shadcn/ui components
```

---

## Session Continuity Protocol

Before context runs out or when a phase is completed, **update this file** with:
1. Phase status changes (update the table above)
2. New components created (add to Component Reference section)
3. New utilities/constants added (add to Key Constants & Utilities)
4. New database migrations applied (add to Applied Migrations)
5. Any new code patterns established (add to Code Patterns)

This prevents the next session from needing to re-read 20+ files to understand the codebase.
