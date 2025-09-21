'use client';

import { useState } from 'react';
import { Music, Heart, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const genres = [
  'Electronic', 'Hip Hop', 'Rock', 'Pop', 'Jazz', 'Classical',
  'R&B', 'Country', 'Indie', 'Alternative', 'Folk', 'Ambient'
];

const artists = [
  'Cosmic Vibes', 'Neon Dreams', 'Echo Chamber', 'Digital Pulse',
  'Midnight Drive', 'Urban Flow', 'Crystal Clear', 'Bass Culture'
];

export function PreferenceSelection() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedArtists, setSelectedArtists] = useState<string[]>([]);
  const [discoveryMethod, setDiscoveryMethod] = useState<string>('');

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const toggleArtist = (artist: string) => {
    setSelectedArtists(prev =>
      prev.includes(artist)
        ? prev.filter(a => a !== artist)
        : [...prev, artist]
    );
  };

  return (
    <div className="space-y-8">
      {/* Genres Section */}
      <div className="space-y-4">
        <div className="text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Music className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            What genres do you enjoy?
          </h3>
          <p className="text-sm text-text-secondary">
            Select all that apply to help us personalize your music feed
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {genres.map((genre) => (
            <Button
              key={genre}
              variant={selectedGenres.includes(genre) ? 'primary' : 'secondary'}
              onClick={() => toggleGenre(genre)}
              className="text-sm py-2"
            >
              {genre}
            </Button>
          ))}
        </div>
      </div>

      {/* Artists Section */}
      <div className="space-y-4">
        <div className="text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Heart className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Favorite artists or similar artists
          </h3>
          <p className="text-sm text-text-secondary">
            Choose artists you like to discover similar music
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {artists.map((artist) => (
            <Button
              key={artist}
              variant={selectedArtists.includes(artist) ? 'primary' : 'secondary'}
              onClick={() => toggleArtist(artist)}
              className="text-sm py-2"
            >
              {artist}
            </Button>
          ))}
        </div>
      </div>

      {/* Discovery Method */}
      <div className="space-y-4">
        <div className="text-center">
          <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            How do you usually discover new music?
          </h3>
          <p className="text-sm text-text-secondary">
            This helps us recommend the best discovery features for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { value: 'social', label: 'Social media & friends', icon: Users },
            { value: 'radio', label: 'Radio & playlists', icon: Music },
            { value: 'charts', label: 'Charts & trending', icon: TrendingUp },
            { value: 'exploration', label: 'Exploring new genres', icon: Heart }
          ].map((method) => (
            <Card
              key={method.value}
              className={`p-4 cursor-pointer transition-all ${
                discoveryMethod === method.value
                  ? 'ring-2 ring-primary bg-primary/5'
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => setDiscoveryMethod(method.value)}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  discoveryMethod === method.value
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  <method.icon className="w-4 h-4" />
                </div>
                <span className="font-medium text-sm">{method.label}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Summary */}
      {(selectedGenres.length > 0 || selectedArtists.length > 0 || discoveryMethod) && (
        <Card className="p-4 bg-primary/5 border-primary/20">
          <h4 className="font-semibold text-primary mb-2">Your Preferences</h4>
          <div className="space-y-2 text-sm">
            {selectedGenres.length > 0 && (
              <p><strong>Genres:</strong> {selectedGenres.join(', ')}</p>
            )}
            {selectedArtists.length > 0 && (
              <p><strong>Artists:</strong> {selectedArtists.join(', ')}</p>
            )}
            {discoveryMethod && (
              <p><strong>Discovery style:</strong> {
                discoveryMethod === 'social' ? 'Social & friends' :
                discoveryMethod === 'radio' ? 'Radio & playlists' :
                discoveryMethod === 'charts' ? 'Charts & trending' :
                'Genre exploration'
              }</p>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

