import type { PillarType, EventStatus } from "./pillar";

export interface CalendarEvent {
  id: string;
  user_id: string;
  commitment_id: string | null;
  pillar: PillarType;
  title: string;
  date: string;
  time_of_day: string | null;
  status: EventStatus;
  notes: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface CalendarEventFormData {
  commitment_id?: string;
  pillar: PillarType;
  title: string;
  date: string;
  time_of_day?: string;
  notes?: string;
}
