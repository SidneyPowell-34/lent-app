import { ROUTES } from "./routes";
import {
  LayoutDashboard,
  BookOpen,
  Wheat,
  Heart,
  CalendarDays,
  NotebookPen,
  Users,
  ShoppingBag,
  User,
  Settings,
  GraduationCap,
  ClipboardList,
  Lightbulb,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PillarType } from "./pillars";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  pillar?: PillarType;
  children?: { label: string; href: string; icon: LucideIcon }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  {
    label: "Prayer",
    href: ROUTES.PRAYER,
    icon: BookOpen,
    pillar: "prayer",
    children: [
      { label: "Overview", href: ROUTES.PRAYER, icon: BookOpen },
      { label: "Learn", href: ROUTES.PRAYER_LEARN, icon: GraduationCap },
      { label: "Plan", href: ROUTES.PRAYER_PLAN, icon: ClipboardList },
      { label: "Reflect", href: ROUTES.PRAYER_REFLECT, icon: Lightbulb },
    ],
  },
  {
    label: "Fasting",
    href: ROUTES.FASTING,
    icon: Wheat,
    pillar: "fasting",
    children: [
      { label: "Overview", href: ROUTES.FASTING, icon: Wheat },
      { label: "Learn", href: ROUTES.FASTING_LEARN, icon: GraduationCap },
      { label: "Plan", href: ROUTES.FASTING_PLAN, icon: ClipboardList },
      { label: "Reflect", href: ROUTES.FASTING_REFLECT, icon: Lightbulb },
    ],
  },
  {
    label: "Almsgiving",
    href: ROUTES.ALMSGIVING,
    icon: Heart,
    pillar: "almsgiving",
    children: [
      { label: "Overview", href: ROUTES.ALMSGIVING, icon: Heart },
      {
        label: "Learn",
        href: ROUTES.ALMSGIVING_LEARN,
        icon: GraduationCap,
      },
      { label: "Plan", href: ROUTES.ALMSGIVING_PLAN, icon: ClipboardList },
      {
        label: "Reflect",
        href: ROUTES.ALMSGIVING_REFLECT,
        icon: Lightbulb,
      },
    ],
  },
  { label: "Calendar", href: ROUTES.CALENDAR, icon: CalendarDays },
  { label: "Journal", href: ROUTES.JOURNAL, icon: NotebookPen },
  { label: "Community", href: ROUTES.COMMUNITY, icon: Users },
  { label: "Shop", href: ROUTES.SHOP, icon: ShoppingBag },
];

export const MOBILE_TABS: NavItem[] = [
  { label: "Home", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "Pillars", href: ROUTES.PRAYER, icon: BookOpen }, // opens sheet
  { label: "Calendar", href: ROUTES.CALENDAR, icon: CalendarDays },
  { label: "Journal", href: ROUTES.JOURNAL, icon: NotebookPen },
  { label: "Community", href: ROUTES.COMMUNITY, icon: Users },
];

export const USER_MENU_ITEMS = [
  { label: "Profile", href: ROUTES.PROFILE, icon: User },
  { label: "Settings", href: ROUTES.SETTINGS, icon: Settings },
];

/**
 * Map route segments to human-readable page titles
 */
export function getPageTitle(pathname: string): string {
  // Remove leading slash and split
  const segments = pathname.replace(/^\//, "").split("/");

  const titleMap: Record<string, string> = {
    dashboard: "Dashboard",
    prayer: "Prayer",
    fasting: "Fasting",
    almsgiving: "Almsgiving",
    calendar: "Calendar",
    journal: "Journal",
    community: "Community",
    shop: "Shop",
    profile: "Profile",
    settings: "Settings",
    learn: "Learn",
    plan: "Plan",
    reflect: "Reflect",
    invite: "Invite",
    meetups: "Meetups",
  };

  if (segments.length === 1) {
    return titleMap[segments[0]] || "Lent";
  }

  // e.g. "prayer/learn" -> "Prayer — Learn"
  const primary = titleMap[segments[0]];
  const secondary = titleMap[segments[1]];

  if (primary && secondary) {
    return `${primary} — ${secondary}`;
  }

  return primary || "Lent";
}
