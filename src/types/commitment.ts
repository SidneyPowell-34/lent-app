import type { PillarType, FrequencyType } from "./pillar";

export interface Commitment {
  id: string;
  user_id: string;
  pillar: PillarType;
  title: string;
  description: string | null;
  frequency: FrequencyType;
  specific_days: number[] | null;
  start_date: string;
  end_date: string | null;
  is_active: boolean;
  color: string | null;
  icon: string | null;
  created_at: string;
  updated_at: string;
}

export interface CommitmentFormData {
  pillar: PillarType;
  title: string;
  description?: string;
  frequency: FrequencyType;
  specific_days?: number[];
  start_date: string;
  end_date?: string;
  color?: string;
  icon?: string;
}
