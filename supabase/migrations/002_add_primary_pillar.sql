-- Add primary pillar focus to profiles (Phase 4: Onboarding)
ALTER TABLE public.profiles
ADD COLUMN primary_pillar TEXT
CHECK (primary_pillar IN ('prayer', 'fasting', 'almsgiving'));
