import type { PillarType, PostType } from "./pillar";

export interface Community {
  id: string;
  name: string;
  description: string | null;
  created_by: string;
  invite_code: string;
  is_active: boolean;
  max_members: number;
  created_at: string;
}

export interface CommunityMember {
  id: string;
  community_id: string;
  user_id: string;
  role: "admin" | "member";
  joined_at: string;
  // Joined profile data
  profiles?: {
    display_name: string | null;
    avatar_url: string | null;
  };
}

export interface CommunityPost {
  id: string;
  community_id: string;
  user_id: string;
  content: string;
  post_type: PostType;
  pillar: PillarType | null;
  likes_count: number;
  created_at: string;
  // Joined data
  profiles?: {
    display_name: string | null;
    avatar_url: string | null;
  };
  user_has_liked?: boolean;
}

export interface Meetup {
  id: string;
  community_id: string;
  created_by: string;
  title: string;
  description: string | null;
  location: string | null;
  location_url: string | null;
  date: string;
  time: string | null;
  max_attendees: number | null;
  created_at: string;
  // Computed
  rsvp_count?: number;
  user_rsvp_status?: "going" | "maybe" | "not_going" | null;
}

export interface MeetupRsvp {
  id: string;
  meetup_id: string;
  user_id: string;
  status: "going" | "maybe" | "not_going";
  created_at: string;
}
