import { Artist, Song, User } from './types';

export const mockArtists: Artist[] = [
  {
    artistId: '1',
    username: 'cosmic_vibes',
    displayName: 'Cosmic Vibes',
    bio: 'Electronic music producer creating ethereal soundscapes',
    avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=400&fit=crop',
    socialLinks: {
      twitter: '@cosmicvibes',
      instagram: '@cosmic_vibes_music'
    },
    performanceMetrics: {
      totalStreams: 2500000,
      monthlyListeners: 45000,
      followers: 12000,
      engagement: 8.5
    },
    verified: true
  },
  {
    artistId: '2',
    username: 'neon_dreams',
    displayName: 'Neon Dreams',
    bio: 'Synthwave artist bringing retro-futuristic sounds to life',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop',
    socialLinks: {
      twitter: '@neondreamsmusic',
      website: 'https://neondreams.music'
    },
    performanceMetrics: {
      totalStreams: 1800000,
      monthlyListeners: 32000,
      followers: 8500,
      engagement: 7.2
    },
    verified: true
  },
  {
    artistId: '3',
    username: 'echo_chamber',
    displayName: 'Echo Chamber',
    bio: 'Ambient and experimental music for deep listening',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=400&fit=crop',
    socialLinks: {
      instagram: '@echochambermusic'
    },
    performanceMetrics: {
      totalStreams: 950000,
      monthlyListeners: 18000,
      followers: 5200,
      engagement: 9.1
    },
    verified: false
  }
];

export const mockSongs: Song[] = [
  {
    songId: '1',
    title: 'Stellar Journey',
    artistId: '1',
    artist: mockArtists[0],
    genre: 'Electronic',
    duration: 245,
    streamingCount: 125000,
    royaltyRate: 0.05,
    coverArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    releaseDate: '2024-01-15',
    isExclusive: false
  },
  {
    songId: '2',
    title: 'Midnight Pulse',
    artistId: '2',
    artist: mockArtists[1],
    genre: 'Synthwave',
    duration: 198,
    streamingCount: 89000,
    royaltyRate: 0.04,
    coverArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    releaseDate: '2024-02-01',
    isExclusive: true,
    price: 0.001
  },
  {
    songId: '3',
    title: 'Quantum Drift',
    artistId: '1',
    artist: mockArtists[0],
    genre: 'Electronic',
    duration: 312,
    streamingCount: 67000,
    royaltyRate: 0.05,
    coverArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    releaseDate: '2024-01-28',
    isExclusive: false
  },
  {
    songId: '4',
    title: 'Deep Resonance',
    artistId: '3',
    artist: mockArtists[2],
    genre: 'Ambient',
    duration: 420,
    streamingCount: 34000,
    royaltyRate: 0.06,
    coverArt: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    releaseDate: '2024-02-10',
    isExclusive: false
  },
  {
    songId: '5',
    title: 'Neon Nights',
    artistId: '2',
    artist: mockArtists[1],
    genre: 'Synthwave',
    duration: 267,
    streamingCount: 156000,
    royaltyRate: 0.04,
    coverArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    releaseDate: '2024-01-20',
    isExclusive: false
  }
];

export const mockUser: User = {
  userId: 'user1',
  username: 'music_lover',
  walletAddress: '0x1234567890123456789012345678901234567890',
  avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&h=400&fit=crop&crop=face',
  listeningHistory: ['1', '2', '3'],
  followedArtists: ['1', '2'],
  likedSongs: ['1', '2', '5']
};

export const trendingSongs = mockSongs.slice(0, 3);
export const recommendedSongs = mockSongs.slice(2, 5);
