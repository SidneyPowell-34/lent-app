-- ============================================
-- COMMITMENTS TABLE
-- User's Lenten commitments per pillar
-- ============================================

CREATE TABLE public.commitments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pillar TEXT NOT NULL CHECK (pillar IN ('prayer', 'fasting', 'almsgiving')),
  title TEXT NOT NULL,
  description TEXT,
  frequency TEXT NOT NULL DEFAULT 'daily'
    CHECK (frequency IN ('daily', 'weekdays', 'weekly', 'specific_days', 'one_time')),
  specific_days INTEGER[], -- 0=Sunday, 1=Monday, ..., 6=Saturday
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  color TEXT,
  icon TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.commitments ENABLE ROW LEVEL SECURITY;

-- Users can only see their own commitments
CREATE POLICY "Users can view own commitments"
  ON public.commitments FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert their own commitments
CREATE POLICY "Users can insert own commitments"
  ON public.commitments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update their own commitments
CREATE POLICY "Users can update own commitments"
  ON public.commitments FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can only delete their own commitments
CREATE POLICY "Users can delete own commitments"
  ON public.commitments FOR DELETE
  USING (auth.uid() = user_id);

-- Ensure handle_updated_at function exists (created in migration 001, redeclared here for safety)
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Auto-update updated_at timestamp
CREATE TRIGGER on_commitment_updated
  BEFORE UPDATE ON public.commitments
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
