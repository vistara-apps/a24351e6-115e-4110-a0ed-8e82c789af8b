'use client';

import { useState, useEffect } from 'react';
// import { useMiniKit } from '@coinbase/onchainkit';
import { AppShell } from '@/components/layout/AppShell';
import { PersonalizedFeed } from '@/components/features/PersonalizedFeed';
import { MusicPlayer } from '@/components/music/MusicPlayer';
import { ArtistProfile } from '@/components/artist/ArtistProfile';
import { TipButton } from '@/components/features/TipButton';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Song, Artist, MusicPlayerState } from '@/lib/types';
import { mockSongs, mockArtists, mockUser } from '@/lib/mock-data';
import { 
  Music, 
  Sparkles, 
  TrendingUp, 
  Users,
  Play,
  ArrowRight
} from 'lucide-react';

export default function HomePage() {
  // const { context } = useMiniKit();
  const [playerState, setPlayerState] = useState<MusicPlayerState>({
    currentSong: null,
    isPlaying: false,
    volume: 75,
    currentTime: 0,
    queue: [],
    shuffle: false,
    repeat: 'none'
  });
  const [likedSongs, setLikedSongs] = useState<string[]>(mockUser.likedSongs);
  const [followedArtists, setFollowedArtists] = useState<string[]>(mockUser.followedArtists);

  // Get user context from MiniKit
  // const user = context?.user;

  const handleSongPlay = (song: Song) => {
    setPlayerState(prev => ({
      ...prev,
      currentSong: song,
      isPlaying: true,
      queue: prev.queue.length === 0 ? mockSongs : prev.queue
    }));
  };

  const handlePlayPause = () => {
    setPlayerState(prev => ({
      ...prev,
      isPlaying: !prev.isPlaying
    }));
  };

  const handleNext = () => {
    const currentIndex = playerState.queue.findIndex(
      song => song.songId === playerState.currentSong?.songId
    );
    const nextIndex = (currentIndex + 1) % playerState.queue.length;
    setPlayerState(prev => ({
      ...prev,
      currentSong: prev.queue[nextIndex],
      isPlaying: true
    }));
  };

  const handlePrevious = () => {
    const currentIndex = playerState.queue.findIndex(
      song => song.songId === playerState.currentSong?.songId
    );
    const prevIndex = currentIndex === 0 ? playerState.queue.length - 1 : currentIndex - 1;
    setPlayerState(prev => ({
      ...prev,
      currentSong: prev.queue[prevIndex],
      isPlaying: true
    }));
  };

  const handleSongLike = (songId: string) => {
    setLikedSongs(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    );
  };

  const handleArtistFollow = (artistId: string) => {
    setFollowedArtists(prev => 
      prev.includes(artistId) 
        ? prev.filter(id => id !== artistId)
        : [...prev, artistId]
    );
  };

  const handleArtistTip = (artistId: string, amount: number, message?: string) => {
    console.log('Tip sent:', { artistId, amount, message });
    // Here you would integrate with Base wallet for actual transactions
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-hero-gradient p-8 md:p-12 text-white">
          <div className="relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Welcome to TuneSphere
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-6">
                Discover and Connect: Your Community-Driven Music Ecosystem
              </p>
              <p className="text-lg text-white/80 mb-8">
                A social music streaming platform for music enthusiasts and creators, 
                leveraging dynamic pricing, competitor benchmarking, and social interaction 
                to enhance discovery and engagement.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={() => handleSongPlay(mockSongs[0])}
                >
                  <Play className="w-5 h-5" />
                  Start Listening
                </Button>
                <Button variant="secondary" size="lg">
                  <Users className="w-5 h-5" />
                  Explore Artists
                </Button>
              </div>
            </div>
          </div>

          {/* Floating Music Elements */}
          <div className="absolute top-10 right-10 opacity-20">
            <Music className="w-16 h-16 animate-float" />
          </div>
          <div className="absolute top-32 right-32 opacity-15">
            <Music className="w-12 h-12 animate-float-delayed" />
          </div>
          <div className="absolute bottom-20 right-20 opacity-10">
            <Music className="w-20 h-20 animate-float-delayed-2" />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Music className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-1">
              {mockSongs.length}+
            </h3>
            <p className="text-text-secondary">Songs Available</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-1">
              {mockArtists.length}+
            </h3>
            <p className="text-text-secondary">Active Artists</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-1">
              2.5M+
            </h3>
            <p className="text-text-secondary">Total Streams</p>
          </Card>
        </div>

        {/* Featured Artists */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              Featured Artists
            </h2>
            <Button variant="secondary">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockArtists.map((artist) => (
              <ArtistProfile
                key={artist.artistId}
                artist={artist}
                variant="compact"
                onFollow={handleArtistFollow}
                onTip={(artistId) => console.log('Tip artist:', artistId)}
                isFollowing={followedArtists.includes(artist.artistId)}
              />
            ))}
          </div>
        </div>

        {/* Personalized Feed */}
        <PersonalizedFeed
          onSongPlay={handleSongPlay}
          onSongLike={handleSongLike}
          onArtistTip={(artistId) => console.log('Tip artist:', artistId)}
          likedSongs={likedSongs}
        />

        {/* User Context Debug (for development) */}
        {/* {user && (
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold mb-2">MiniKit Context</h3>
            <pre className="text-xs text-gray-600 overflow-auto">
              {JSON.stringify({ user: user.displayName || 'Anonymous' }, null, 2)}
            </pre>
          </Card>
        )} */}
      </div>

      {/* Music Player */}
      <MusicPlayer
        variant="mini"
        currentSong={playerState.currentSong}
        isPlaying={playerState.isPlaying}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </AppShell>
  );
}
