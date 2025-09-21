'use client';

import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface SearchFiltersProps {
  filters: {
    genre: string;
    artist: string;
    type: string;
  };
  onFilterChange: (filters: SearchFiltersProps['filters']) => void;
  availableGenres: string[];
  availableArtists: string[];
}

export function SearchFilters({
  filters,
  onFilterChange,
  availableGenres,
  availableArtists
}: SearchFiltersProps) {
  const updateFilter = (key: keyof typeof filters, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFilterChange({
      genre: '',
      artist: '',
      type: 'all'
    });
  };

  const hasActiveFilters = filters.genre || filters.artist || filters.type !== 'all';

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <span className="font-medium text-text-primary">Filters</span>
        </div>

        {hasActiveFilters && (
          <Button
            variant="secondary"
            size="sm"
            onClick={clearFilters}
          >
            <X className="w-4 h-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Type Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">
            Search Type
          </label>
          <select
            value={filters.type}
            onChange={(e) => updateFilter('type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="all">All Results</option>
            <option value="songs">Songs Only</option>
            <option value="artists">Artists Only</option>
          </select>
        </div>

        {/* Genre Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">
            Genre
          </label>
          <select
            value={filters.genre}
            onChange={(e) => updateFilter('genre', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="">All Genres</option>
            {availableGenres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        {/* Artist Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">
            Artist
          </label>
          <select
            value={filters.artist}
            onChange={(e) => updateFilter('artist', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="">All Artists</option>
            {availableArtists.map((artist) => (
              <option key={artist} value={artist}>
                {artist}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {filters.type !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                Type: {filters.type}
                <button
                  onClick={() => updateFilter('type', 'all')}
                  className="hover:bg-primary/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {filters.genre && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                Genre: {filters.genre}
                <button
                  onClick={() => updateFilter('genre', '')}
                  className="hover:bg-accent/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {filters.artist && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-500/10 text-green-600 text-sm rounded-full">
                Artist: {filters.artist}
                <button
                  onClick={() => updateFilter('artist', '')}
                  className="hover:bg-green-500/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

