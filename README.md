# TuneSphere - Community-Driven Music Ecosystem

A Base Mini App for music streaming, discovery, and creator-fan interaction built with Next.js 15, MiniKit, and OnchainKit.

## Features

- **Personalized Music Feed**: Dynamic music stream with AI-powered recommendations
- **Creator-Fan Interaction**: Direct messaging, Q&A sessions, and exclusive content
- **Dynamic Tipping System**: Blockchain-based micro-transactions for artist support
- **Artist Analytics**: Performance benchmarking and insights dashboard
- **Social Integration**: Built for Farcaster with seamless social features

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2) via MiniKit
- **UI Components**: Custom components with Tailwind CSS
- **Identity**: OnchainKit for wallet and identity management
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd tunesphere
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Add your API keys
   ```

3. **Development**
   ```bash
   npm run dev
   ```

4. **Build**
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

- `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key

## Architecture

### Data Models

- **User**: Profile, listening history, social connections
- **Artist**: Profile, performance metrics, content
- **Song**: Metadata, streaming stats, royalty info
- **Tip**: Blockchain transactions for artist support

### Key Components

- **AppShell**: Main layout with navigation
- **MusicPlayer**: Audio playback with controls
- **PersonalizedFeed**: Algorithm-driven content discovery
- **ArtistProfile**: Creator profiles with social features
- **TipButton**: Blockchain-based tipping interface

### Features Implementation

1. **Music Streaming**: Mock audio player with queue management
2. **Social Features**: Follow/unfollow, likes, sharing
3. **Tipping System**: Base blockchain integration for payments
4. **Analytics**: Artist performance tracking and benchmarking
5. **Discovery**: Personalized recommendations and trending content

## Base Mini App Integration

- Uses MiniKitProvider for Base blockchain connectivity
- OnchainKit components for wallet and identity
- Optimized for Farcaster Frame environment
- Mobile-first responsive design

## Development Notes

- Mock data used for MVP (replace with real APIs)
- Blockchain transactions simulated (integrate with Base wallet)
- Audio playback simulated (integrate with streaming service)
- Social features ready for Farcaster integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
