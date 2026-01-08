import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Profile, WorkerFilters } from '@/types/profile';

export function useWorkers(filters: WorkerFilters) {
  const [workers, setWorkers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWorkers = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const { data, error: fetchError } = await supabase
          .from('profiles')
          .select('*')
          .eq('role', 'worker')
          .order('rating', { ascending: false });
        
        if (fetchError) throw fetchError;
        
        setWorkers((data as Profile[]) || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memuat data pekerja');
      } finally {
        setLoading(false);
      }
    };

    fetchWorkers();
  }, []);

  // Apply filters on client side for better UX
  const filteredWorkers = useMemo(() => {
    return workers.filter(worker => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          worker.name.toLowerCase().includes(searchLower) ||
          worker.profession?.toLowerCase().includes(searchLower) ||
          worker.skills?.some(skill => skill.toLowerCase().includes(searchLower));
        
        if (!matchesSearch) return false;
      }

      // Location filter
      if (filters.location && filters.location !== 'all') {
        if (!worker.location?.toLowerCase().includes(filters.location.toLowerCase())) {
          return false;
        }
      }

      // Rating filter
      if (filters.minRating > 0) {
        if (worker.rating < filters.minRating) return false;
      }

      // Rate filter
      if (filters.maxRate > 0) {
        if (worker.daily_rate > filters.maxRate) return false;
      }

      // Availability filter
      if (filters.availableOnly) {
        if (!worker.is_available) return false;
      }

      return true;
    });
  }, [workers, filters]);

  return { workers: filteredWorkers, loading, error };
}

export function useWorker(id: string | undefined) {
  const [worker, setWorker] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchWorker = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const { data, error: fetchError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', id)
          .eq('role', 'worker')
          .maybeSingle();
        
        if (fetchError) throw fetchError;
        
        setWorker(data as Profile | null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memuat data pekerja');
      } finally {
        setLoading(false);
      }
    };

    fetchWorker();
  }, [id]);

  return { worker, loading, error };
}
