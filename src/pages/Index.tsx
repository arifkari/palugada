import { useState } from 'react';
import { Header } from '@/components/Header';
import { SearchFilters } from '@/components/SearchFilters';
import { WorkerCard } from '@/components/WorkerCard';
import { useWorkers } from '@/hooks/useWorkers';
import { WorkerFilters } from '@/types/profile';
import { Skeleton } from '@/components/ui/skeleton';
import { HardHat, Users } from 'lucide-react';

const Index = () => {
  const [filters, setFilters] = useState<WorkerFilters>({
    search: '',
    location: 'all',
    minRating: 0,
    maxRate: 0,
    availableOnly: false,
  });

  const { workers, loading, error } = useWorkers(filters);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container px-4 py-6">
        {/* Hero Section */}
        <div className="mb-8 rounded-2xl gradient-primary p-6 text-white sm:p-8">
          <div className="flex items-center gap-3 mb-3">
            <HardHat className="h-8 w-8" />
            <h1 className="text-2xl font-bold sm:text-3xl">Palu Gada</h1>
          </div>
          <p className="text-white/90 max-w-xl">
            Temukan pekerja bangunan terpercaya untuk proyek Anda. 
            Dari mandor berpengalaman hingga tukang spesialis.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-6">
          <SearchFilters filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Results Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm">
              {loading ? 'Memuat...' : `${workers.length} pekerja ditemukan`}
            </span>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-center text-destructive">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg border bg-card p-4">
                <div className="flex gap-4">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Workers Grid */}
        {!loading && !error && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && workers.length === 0 && (
          <div className="py-12 text-center">
            <HardHat className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-lg font-medium">Tidak ada pekerja ditemukan</h3>
            <p className="mt-1 text-muted-foreground">
              Coba ubah filter pencarian Anda
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
