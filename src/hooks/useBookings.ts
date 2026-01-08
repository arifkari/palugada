import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Booking, BookingStatus } from '@/types/booking';
import { useAuth } from './useAuth';

export function useBookings() {
  const { profile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async () => {
    if (!profile) return;
    
    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('bookings')
        .select(`
          *,
          client:profiles!bookings_client_id_fkey(id, name, email, avatar_url),
          worker:profiles!bookings_worker_id_fkey(id, name, profession, avatar_url, daily_rate)
        `)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      
      setBookings((data as unknown as Booking[]) || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data booking');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (profile) {
      fetchBookings();
    }
  }, [profile]);

  const createBooking = async (
    workerId: string,
    bookingDate: string,
    description: string,
    location: string
  ) => {
    if (!profile) throw new Error('Anda harus login');

    const { data, error } = await supabase
      .from('bookings')
      .insert({
        client_id: profile.id,
        worker_id: workerId,
        booking_date: bookingDate,
        description: description || null,
        location: location || null,
      })
      .select()
      .single();

    if (error) throw error;
    
    await fetchBookings();
    return data;
  };

  const updateBookingStatus = async (bookingId: string, status: BookingStatus) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', bookingId);

    if (error) throw error;
    
    await fetchBookings();
  };

  return {
    bookings,
    loading,
    error,
    createBooking,
    updateBookingStatus,
    refetch: fetchBookings,
  };
}
