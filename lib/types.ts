export interface User {
  userId: string;
  username: string;
  walletAddress?: string;
  avatar?: string;
  listeningHistory: string[];
  followedArtists: string[];
  likedSongs: string[];
}

export interface Artist {
  artistId: string;
  username: string;
  displayName: string;
  walletAddress?: string;
  bio: string;
  avatar?: string;
  coverImage?: string;
  socialLinks: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
  performanceMetrics: {
    totalStreams: number;
    monthlyListeners: number;
    followers: number;
    engagement: number;
  };
  verified: boolean;
}

export interface Song {
  songId: string;
  title: string;
  artistId: string;
  artist: Artist;
  genre: string;
  duration: number; // in seconds
  streamingCount: number;
  royaltyRate: number;
  coverArt?: string;
  audioUrl?: string;
  releaseDate: string;
  isExclusive?: boolean;
  price?: number; // for exclusive content
}

export interface ListeningEvent {
  eventId: string;
  userId: string;
  songId: string;
  timestamp: string;
  durationListened: number;
}

export interface Tip {
  tipId: string;
  senderUserId: string;
  receiverArtistId: string;
  amount: number;
  timestamp: string;
  message?: string;
}

export interface Playlist {
  playlistId: string;
  name: string;
  description?: string;
  userId: string;
  songs: Song[];
  isPublic: boolean;
  coverArt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MusicPlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  queue: Song[];
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
}
