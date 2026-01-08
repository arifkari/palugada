import { WorkerFilters } from '@/types/profile';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

interface SearchFiltersProps {
  filters: WorkerFilters;
  onFiltersChange: (filters: WorkerFilters) => void;
}

const LOCATIONS = [
  { value: 'all', label: 'Semua Lokasi' },
  { value: 'jakarta', label: 'Jakarta' },
  { value: 'depok', label: 'Depok' },
  { value: 'tangerang', label: 'Tangerang' },
  { value: 'bekasi', label: 'Bekasi' },
  { value: 'bogor', label: 'Bogor' },
];

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  const updateFilter = <K extends keyof WorkerFilters>(key: K, value: WorkerFilters[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    onFiltersChange({
      search: '',
      location: 'all',
      minRating: 0,
      maxRate: 0,
      availableOnly: false,
    });
  };

  const hasActiveFilters = filters.location !== 'all' || filters.minRating > 0 || filters.maxRate > 0 || filters.availableOnly;

  const formatCurrency = (amount: number) => {
    if (amount === 0) return 'Semua';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari nama, profesi, atau skill..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant={showFilters ? 'default' : 'outline'}
          size="icon"
          onClick={() => setShowFilters(!showFilters)}
          className="shrink-0"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="rounded-lg border bg-card p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Filter</h3>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <X className="mr-1 h-3 w-3" />
                Reset
              </Button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Location */}
            <div className="space-y-2">
              <Label>Lokasi</Label>
              <Select
                value={filters.location}
                onValueChange={(value) => updateFilter('location', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih lokasi" />
                </SelectTrigger>
                <SelectContent>
                  {LOCATIONS.map((loc) => (
                    <SelectItem key={loc.value} value={loc.value}>
                      {loc.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Min Rating */}
            <div className="space-y-2">
              <Label>Rating Minimal: {filters.minRating > 0 ? filters.minRating.toFixed(1) : 'Semua'}</Label>
              <Slider
                value={[filters.minRating]}
                onValueChange={([value]) => updateFilter('minRating', value)}
                max={5}
                step={0.5}
                className="py-2"
              />
            </div>

            {/* Max Rate */}
            <div className="space-y-2">
              <Label>Tarif Maksimal: {formatCurrency(filters.maxRate)}</Label>
              <Slider
                value={[filters.maxRate]}
                onValueChange={([value]) => updateFilter('maxRate', value)}
                max={1000000}
                step={50000}
                className="py-2"
              />
            </div>

            {/* Available Only */}
            <div className="flex items-center justify-between space-x-2 rounded-lg border p-3">
              <Label htmlFor="available" className="cursor-pointer">
                Hanya yang tersedia
              </Label>
              <Switch
                id="available"
                checked={filters.availableOnly}
                onCheckedChange={(checked) => updateFilter('availableOnly', checked)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
