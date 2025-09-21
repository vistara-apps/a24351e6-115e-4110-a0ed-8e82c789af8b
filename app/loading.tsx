import { Music } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <Music className="w-16 h-16 text-white mx-auto animate-bounce" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
        </div>
        <h2 className="text-2xl font-bold text-white mt-6 mb-2">Loading TuneSphere</h2>
        <p className="text-white/80">Preparing your music experience...</p>
      </div>
    </div>
  );
}
