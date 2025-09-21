'use client';

import { useState } from 'react';
import { 
  Play, 
  Heart, 
  Share, 
  MoreHorizontal, 
  Users, 
  Music, 
  TrendingUp,
  DollarSign,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Artist } from '@/lib/types';
import { formatNumber } from '@/lib/utils';
import Image from 'next/image';

interface ArtistProfileProps {
  artist: Artist;
  variant?: 'compact' | 'detailed';
  onFollow?: (artistId: string) => void;
  onTip?: (artistId: string) => void;
  onMessage?: (artistId: string) => void;
  isFollowing?: boolean;
}

export function ArtistProfile({ 
  artist, 
  variant = 'compact',
  onFollow,
  onTip,
  onMessage,
  isFollowing = false
}: ArtistProfileProps) {
  const [showTipModal, setShowTipModal] = useState(false);

  if (variant === 'compact') {
    return (
      <Card variant="artistProfile" className="p-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={artist.avatar || '/placeholder-avatar.jpg'}
              alt={artist.displayName}
              fill
              className="object-cover"
            />
            {artist.verified && (
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text-primary truncate">
              {artist.displayName}
            </h3>
            <p className="text-sm text-text-secondary truncate">
              @{artist.username}
            </p>
            <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {formatNumber(artist.performanceMetrics.followers)}
              </span>
              <span className="flex items-center gap-1">
                <Music className="w-3 h-3" />
                {formatNumber(artist.performanceMetrics.totalStreams)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant={isFollowing ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => onFollow?.(artist.artistId)}
            >
              <Heart className={`w-4 h-4 ${isFollowing ? 'fill-current' : ''}`} />
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card variant="artistProfile" className="relative overflow-hidden">
        {/* Cover Image */}
        <div className="relative h-48 md:h-64">
          <Image
            src={artist.coverImage || '/placeholder-cover.jpg'}
            alt={`${artist.displayName} cover`}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Artist Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-end gap-4">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 flex-shrink-0">
              <Image
                src={artist.avatar || '/placeholder-avatar.jpg'}
                alt={artist.displayName}
                fill
                className="object-cover"
              />
              {artist.verified && (
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{artist.displayName}</h1>
              <p className="text-white/80 mb-2">@{artist.username}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {formatNumber(artist.performanceMetrics.followers)} followers
                </span>
                <span className="flex items-center gap-1">
                  <Music className="w-4 h-4" />
                  {formatNumber(artist.performanceMetrics.totalStreams)} streams
                </span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {formatNumber(artist.performanceMetrics.monthlyListeners)} monthly
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex items-center gap-3 flex-wrap">
        <Button variant="primary" size="lg">
          <Play className="w-5 h-5" />
          Play All
        </Button>
        
        <Button
          variant={isFollowing ? 'secondary' : 'primary'}
          size="lg"
          onClick={() => onFollow?.(artist.artistId)}
        >
          <Heart className={`w-5 h-5 ${isFollowing ? 'fill-current' : ''}`} />
          {isFollowing ? 'Following' : 'Follow'}
        </Button>

        <Button variant="secondary" size="lg" onClick={() => onTip?.(artist.artistId)}>
          <DollarSign className="w-5 h-5" />
          Tip Artist
        </Button>

        <Button variant="secondary" size="lg" onClick={() => onMessage?.(artist.artistId)}>
          <MessageCircle className="w-5 h-5" />
          Message
        </Button>

        <Button variant="icon" size="lg">
          <Share className="w-5 h-5" />
        </Button>

        <Button variant="icon" size="lg">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Bio and Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-3">About</h3>
            <p className="text-text-secondary leading-relaxed">{artist.bio}</p>
            
            {Object.keys(artist.socialLinks).length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="font-medium mb-2">Links</h4>
                <div className="flex gap-2 flex-wrap">
                  {artist.socialLinks.twitter && (
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-4 h-4" />
                      Twitter
                    </Button>
                  )}
                  {artist.socialLinks.instagram && (
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-4 h-4" />
                      Instagram
                    </Button>
                  )}
                  {artist.socialLinks.website && (
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-4 h-4" />
                      Website
                    </Button>
                  )}
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Stats */}
        <div>
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Performance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-text-secondary">Total Streams</span>
                  <span className="font-medium">{formatNumber(artist.performanceMetrics.totalStreams)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-text-secondary">Monthly Listeners</span>
                  <span className="font-medium">{formatNumber(artist.performanceMetrics.monthlyListeners)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '70%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-text-secondary">Engagement Rate</span>
                  <span className="font-medium">{artist.performanceMetrics.engagement}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${artist.performanceMetrics.engagement * 10}%` }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
