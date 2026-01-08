export type BookingStatus = 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  client_id: string;
  worker_id: string;
  status: BookingStatus;
  booking_date: string;
  description: string | null;
  location: string | null;
  created_at: string;
  updated_at: string;
  // Joined data
  client?: {
    id: string;
    name: string;
    email: string;
    avatar_url: string | null;
  };
  worker?: {
    id: string;
    name: string;
    profession: string | null;
    avatar_url: string | null;
    daily_rate: number | null;
  };
}
