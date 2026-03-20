export const ROUTES = {
  // Auth
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",

  // Onboarding
  ONBOARDING: "/onboarding",
  ONBOARDING_GOALS: "/onboarding/goals",
  ONBOARDING_PILLARS: "/onboarding/pillars",
  ONBOARDING_COMPLETE: "/onboarding/complete",

  // Main App
  DASHBOARD: "/dashboard",

  // Prayer
  PRAYER: "/prayer",
  PRAYER_LEARN: "/prayer/learn",
  PRAYER_PLAN: "/prayer/plan",
  PRAYER_REFLECT: "/prayer/reflect",

  // Fasting
  FASTING: "/fasting",
  FASTING_LEARN: "/fasting/learn",
  FASTING_PLAN: "/fasting/plan",
  FASTING_REFLECT: "/fasting/reflect",

  // Almsgiving
  ALMSGIVING: "/almsgiving",
  ALMSGIVING_LEARN: "/almsgiving/learn",
  ALMSGIVING_PLAN: "/almsgiving/plan",
  ALMSGIVING_REFLECT: "/almsgiving/reflect",

  // Calendar
  CALENDAR: "/calendar",

  // Journal
  JOURNAL: "/journal",

  // Community
  COMMUNITY: "/community",
  COMMUNITY_INVITE: "/community/invite",
  COMMUNITY_MEETUPS: "/community/meetups",
  COMMUNITY_MEETUPS_NEW: "/community/meetups/new",

  // Shop
  SHOP: "/shop",

  // Profile
  PROFILE: "/profile",
  SETTINGS: "/profile/settings",
} as const;

/**
 * Routes that don't require authentication
 */
export const PUBLIC_ROUTES = [
  "/",
  ROUTES.LOGIN,
  ROUTES.SIGNUP,
  ROUTES.FORGOT_PASSWORD,
  "/auth/confirm",
  "/api/auth/callback",
] as const;

/**
 * Routes that should redirect to dashboard if already authenticated
 */
export const AUTH_ROUTES = [
  ROUTES.LOGIN,
  ROUTES.SIGNUP,
  ROUTES.FORGOT_PASSWORD,
] as const;

/**
 * Onboarding wizard routes (authenticated but outside app shell)
 */
export const ONBOARDING_ROUTES = [
  ROUTES.ONBOARDING,
  ROUTES.ONBOARDING_GOALS,
  ROUTES.ONBOARDING_PILLARS,
  ROUTES.ONBOARDING_COMPLETE,
] as const;
