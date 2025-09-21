'use client';

import { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Clock, Heart } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SongCard } from '@/components/music/SongCard';
import { Song } from '@/lib/types';
import { mockSongs, trendingSongs, recommendedSongs } from '@/lib/mock-data';

interface PersonalizedFeedProps {
  onSongPlay?: (song: Song) => void;
  onSongLike?: (songId: string) => void;
  onArtistTip?: (artistId: string) => void;
  likedSongs?: string[];
}

type FeedFilter = 'recommended' | 'trending' | 'recent' | 'liked';

export function PersonalizedFeed({ 
  onSongPlay, 
  onSongLike, 
  onArtistTip,
  likedSongs = []
}: PersonalizedFeedProps) {
  const [activeFilter, setActiveFilter] = useState<FeedFilter>('recommended');
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const filters = [
    { key: 'recommended' as FeedFilter, label: 'For You', icon: Sparkles },
    { key: 'trending' as FeedFilter, label: 'Trending', icon: TrendingUp },
    { key: 'recent' as FeedFilter, label: 'Recent', icon: Clock },
    { key: 'liked' as FeedFilter, label: 'Liked', icon: Heart },
  ];

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      switch (activeFilter) {
        case 'recommended':
          setSongs(recommendedSongs);
          break;
        case 'trending':
          setSongs(trendingSongs);
          break;
        case 'recent':
          setSongs([...mockSongs].reverse());
          break;
        case 'liked':
          setSongs(mockSongs.filter(song => likedSongs.includes(song.songId)));
          break;
        default:
          setSongs(mockSongs);
      }
      setIsLoading(false);
    }, 500);
  }, [activeFilter, likedSongs]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-text-primary">Your Music Feed</h2>
        <div className="text-sm text-text-secondary">
          {songs.length} songs
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex gap-2 overflow-x-auto">
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilter === filter.key ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setActiveFilter(filter.key)}
              className="whitespace-nowrap"
            >
              <filter.icon className="w-4 h-4" />
              {filter.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-lg animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
                </div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-12" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Songs List */}
      {!isLoading && (
        <div className="space-y-3">
          {songs.length === 0 ? (
            <Card className="p-8 text-center">
              <div className="text-text-secondary">
                {activeFilter === 'liked' 
                  ? "You haven't liked any songs yet. Start exploring!" 
                  : "No songs found for this filter."}
              </div>
            </Card>
          ) : (
            songs.map((song) => (
              <SongCard
                key={song.songId}
                song={song}
                onPlay={onSongPlay}
                onLike={onSongLike}
                onTip={onArtistTip}
                isLiked={likedSongs.includes(song.songId)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
