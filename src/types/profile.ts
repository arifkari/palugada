export interface Profile {
  id: string;
  user_id: string | null;
  name: string;
  email: string;
  role: 'client' | 'worker';
  location: string | null;
  profession: string | null;
  skills: string[];
  experience_years: number;
  rating: number;
  daily_rate: number;
  is_available: boolean;
  avatar_url: string | null;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export type WorkerFilters = {
  search: string;
  location: string;
  minRating: number;
  maxRate: number;
  availableOnly: boolean;
};
