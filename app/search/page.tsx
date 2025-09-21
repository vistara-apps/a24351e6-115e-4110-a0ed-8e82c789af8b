'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { SearchBar } from '@/components/search/SearchBar';
import { SearchResults } from '@/components/search/SearchResults';
import { SearchFilters } from '@/components/search/SearchFilters';
import { mockSongs, mockArtists } from '@/lib/mock-data';
import { Song, Artist } from '@/lib/types';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<{
    songs: Song[];
    artists: Artist[];
  }>({ songs: [], artists: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState({
    genre: '',
    artist: '',
    type: 'all' // 'all', 'songs', 'artists'
  });

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults({ songs: [], artists: [] });
      return;
    }

    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const lowerQuery = searchQuery.toLowerCase();

    let filteredSongs = mockSongs.filter(song =>
      song.title.toLowerCase().includes(lowerQuery) ||
      song.artist.displayName.toLowerCase().includes(lowerQuery) ||
      song.genre.toLowerCase().includes(lowerQuery)
    );

    let filteredArtists = mockArtists.filter(artist =>
      artist.displayName.toLowerCase().includes(lowerQuery) ||
      artist.bio.toLowerCase().includes(lowerQuery)
    );

    // Apply filters
    if (filters.genre) {
      filteredSongs = filteredSongs.filter(song => song.genre === filters.genre);
    }

    if (filters.artist) {
      filteredSongs = filteredSongs.filter(song =>
        song.artist.displayName === filters.artist
      );
    }

    if (filters.type === 'songs') {
      filteredArtists = [];
    } else if (filters.type === 'artists') {
      filteredSongs = [];
    }

    setResults({
      songs: filteredSongs,
      artists: filteredArtists
    });
    setIsLoading(false);
  };

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query, filters]);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Search Header */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-text-primary">Search</h1>

          <SearchBar
            onSearch={handleSearch}
            initialValue={query}
            placeholder="Search for songs, artists, or genres..."
          />
        </div>

        {/* Filters */}
        <SearchFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          availableGenres={[...new Set(mockSongs.map(song => song.genre))]}
          availableArtists={[...new Set(mockArtists.map(artist => artist.displayName))]}
        />

        {/* Results */}
        <SearchResults
          query={query}
          results={results}
          isLoading={isLoading}
          filters={filters}
        />
      </div>
    </AppShell>
  );
}

