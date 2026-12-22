export type UserRole = 'student' | 'admin';

export interface Profile {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  parent_consent: boolean;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  slug: string;
  name_uz: string;
  description_uz: string;
  color_hex: string;
  icon_name: string;
  sort_order: number;
}

export interface WorkdayItem {
  time: string;
  activity: string;
}

export interface Profession {
  id: string;
  category_id: string;
  slug: string;
  title_uz: string;
  short_desc_uz: string;
  what_they_do_uz: string;
  workday_timeline: WorkdayItem[];
  skills: string[];
  school_subjects: string[];
  education_path_uz: string;
  education_duration_uz: string;
  challenges: string[];
  similar_profession_slugs: string[];
  is_deep_simulation: boolean;
  is_featured: boolean;
}

export interface SimulationAttempt {
  id: string;
  user_id: string;
  profession_id: string;
  status: 'in_progress' | 'completed';
  current_step: number;
  time_remaining_seconds: number;
  draft_state: Record<string, unknown>;
  score: number | null;
  went_well: string[];
  was_hard: string[];
  enjoyment: 'juda_yoqdi' | 'ortacha' | 'yoqmadi' | null;
  liked_aspects: string[];
  started_at: string;
  completed_at: string | null;
}
