'use client';

import { useState } from 'react';
import { Play, Pause, Heart, MoreHorizontal, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Song } from '@/lib/types';
import { formatDuration, formatNumber } from '@/lib/utils';
import Image from 'next/image';

interface SongCardProps {
  song: Song;
  isPlaying?: boolean;
  onPlay?: (song: Song) => void;
  onLike?: (songId: string) => void;
  onTip?: (artistId: string) => void;
  isLiked?: boolean;
}

export function SongCard({ 
  song, 
  isPlaying = false, 
  onPlay, 
  onLike, 
  onTip,
  isLiked = false 
}: SongCardProps) {
  const [showActions, setShowActions] = useState(false);

  return (
    <Card 
      variant="songPreview"
      className="p-4 hover:scale-[1.02] transition-transform duration-200"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-center gap-4">
        {/* Album Art */}
        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={song.coverArt || '/placeholder-album.jpg'}
            alt={song.title}
            fill
            className="object-cover"
          />
          
          {/* Play Button Overlay */}
          <div className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-200 ${
            showActions || isPlaying ? 'opacity-100' : 'opacity-0'
          }`}>
            <Button
              variant="icon"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white"
              onClick={() => onPlay?.(song)}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate group-hover:text-primary transition-colors">
            {song.title}
          </h3>
          <p className="text-sm text-text-secondary truncate">
            {song.artist.displayName}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-text-secondary">{song.genre}</span>
            <span className="text-xs text-text-secondary">•</span>
            <span className="text-xs text-text-secondary">
              {formatNumber(song.streamingCount)} plays
            </span>
            {song.isExclusive && (
              <>
                <span className="text-xs text-text-secondary">•</span>
                <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">
                  Exclusive
                </span>
              </>
            )}
          </div>
        </div>

        {/* Duration */}
        <div className="text-sm text-text-secondary">
          {formatDuration(song.duration)}
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-1 transition-opacity duration-200 ${
          showActions ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button
            variant="icon"
            size="sm"
            onClick={() => onLike?.(song.songId)}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
          
          <Button
            variant="icon"
            size="sm"
            onClick={() => onTip?.(song.artistId)}
          >
            <DollarSign className="w-4 h-4" />
          </Button>
          
          <Button variant="icon" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
