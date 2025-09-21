'use client';

import { SongCard } from '@/components/music/SongCard';
import { ArtistProfile } from '@/components/artist/ArtistProfile';
import { Card } from '@/components/ui/Card';
import { Music, User, Loader2 } from 'lucide-react';
import { Song, Artist } from '@/lib/types';

interface SearchResultsProps {
  query: string;
  results: {
    songs: Song[];
    artists: Artist[];
  };
  isLoading: boolean;
  filters: {
    type: string;
  };
}

export function SearchResults({ query, results, isLoading, filters }: SearchResultsProps) {
  if (isLoading) {
    return (
      <Card className="p-12 text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
        <p className="text-text-secondary">Searching...</p>
      </Card>
    );
  }

  if (!query) {
    return (
      <Card className="p-12 text-center">
        <Music className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          Start your search
        </h3>
        <p className="text-text-secondary">
          Search for songs, artists, or genres to discover new music
        </p>
      </Card>
    );
  }

  const hasResults = results.songs.length > 0 || results.artists.length > 0;

  if (!hasResults) {
    return (
      <Card className="p-12 text-center">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Music className="w-6 h-6 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          No results found
        </h3>
        <p className="text-text-secondary mb-4">
          Try adjusting your search terms or filters
        </p>
        <div className="text-sm text-text-secondary">
          <p>Suggestions:</p>
          <ul className="mt-2 space-y-1">
            <li>• Check your spelling</li>
            <li>• Try different keywords</li>
            <li>• Remove filters to see more results</li>
          </ul>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {/* Results Summary */}
      <div className="flex items-center gap-4 text-sm text-text-secondary">
        <span>Found</span>
        {results.songs.length > 0 && (
          <span className="flex items-center gap-1">
            <Music className="w-4 h-4" />
            {results.songs.length} song{results.songs.length !== 1 ? 's' : ''}
          </span>
        )}
        {results.artists.length > 0 && (
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {results.artists.length} artist{results.artists.length !== 1 ? 's' : ''}
          </span>
        )}
        <span>for "{query}"</span>
      </div>

      {/* Songs Results */}
      {results.songs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary flex items-center gap-2">
            <Music className="w-5 h-5" />
            Songs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.songs.map((song) => (
              <SongCard
                key={song.songId}
                song={song}
                onPlay={() => console.log('Play song:', song.title)}
                onLike={() => console.log('Like song:', song.title)}
                onTip={() => console.log('Tip artist:', song.artist.displayName)}
                liked={false}
              />
            ))}
          </div>
        </div>
      )}

      {/* Artists Results */}
      {results.artists.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary flex items-center gap-2">
            <User className="w-5 h-5" />
            Artists
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.artists.map((artist) => (
              <ArtistProfile
                key={artist.artistId}
                artist={artist}
                variant="compact"
                onFollow={() => console.log('Follow artist:', artist.displayName)}
                onTip={() => console.log('Tip artist:', artist.displayName)}
                followed={false}
              />
            ))}
          </div>
        </div>
      )}

      {/* Load More */}
      {(results.songs.length >= 10 || results.artists.length >= 10) && (
        <div className="text-center">
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-text-primary">
            Load More Results
          </button>
        </div>
      )}
    </div>
  );
}

