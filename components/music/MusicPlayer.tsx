'use client';

import { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Shuffle, 
  Repeat,
  Heart,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Song } from '@/lib/types';
import { formatDuration } from '@/lib/utils';
import Image from 'next/image';

interface MusicPlayerProps {
  variant?: 'mini' | 'full';
  currentSong?: Song | null;
  isPlaying?: boolean;
  onPlayPause?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

export function MusicPlayer({ 
  variant = 'mini', 
  currentSong,
  isPlaying = false,
  onPlayPause,
  onNext,
  onPrevious
}: MusicPlayerProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (isPlaying && currentSong) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= currentSong.duration) {
            return 0;
          }
          return prev + 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isPlaying, currentSong]);

  if (!currentSong) {
    return null;
  }

  if (variant === 'mini') {
    return (
      <Card className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-40 p-4">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={currentSong.coverArt || '/placeholder-album.jpg'}
              alt={currentSong.title}
              fill
              className="object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-text-primary truncate">
              {currentSong.title}
            </h4>
            <p className="text-sm text-text-secondary truncate">
              {currentSong.artist.displayName}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="icon" size="sm" onClick={onPrevious}>
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button variant="icon" size="sm" onClick={onPlayPause}>
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </Button>
            <Button variant="icon" size="sm" onClick={onNext}>
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div 
              className="bg-primary h-1 rounded-full transition-all duration-300"
              style={{ width: `${(currentTime / currentSong.duration) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>{formatDuration(currentTime)}</span>
            <span>{formatDuration(currentSong.duration)}</span>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Album Art */}
        <div className="relative w-full md:w-64 h-64 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={currentSong.coverArt || '/placeholder-album.jpg'}
            alt={currentSong.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Player Controls */}
        <div className="flex-1 flex flex-col justify-between">
          {/* Song Info */}
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              {currentSong.title}
            </h2>
            <p className="text-lg text-text-secondary mb-4">
              {currentSong.artist.displayName}
            </p>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span>{currentSong.genre}</span>
              <span>•</span>
              <span>{formatDuration(currentSong.duration)}</span>
              <span>•</span>
              <span>{currentSong.streamingCount.toLocaleString()} plays</span>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button variant="icon" onClick={() => setIsLiked(!isLiked)}>
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button variant="icon">
                <Shuffle className="w-5 h-5" />
              </Button>
              <Button variant="icon">
                <Repeat className="w-5 h-5" />
              </Button>
              <Button variant="icon">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button variant="icon" size="lg" onClick={onPrevious}>
                <SkipBack className="w-6 h-6" />
              </Button>
              <Button variant="primary" size="lg" onClick={onPlayPause}>
                {isPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </Button>
              <Button variant="icon" size="lg" onClick={onNext}>
                <SkipForward className="w-6 h-6" />
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="w-full bg-gray-200 rounded-full h-2 cursor-pointer">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / currentSong.duration) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-text-secondary">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(currentSong.duration)}</span>
              </div>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-text-secondary" />
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full"
                  style={{ width: `${volume}%` }}
                />
              </div>
              <span className="text-sm text-text-secondary w-8">{volume}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
