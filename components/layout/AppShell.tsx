'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  Home, 
  Search, 
  Heart, 
  User, 
  Music, 
  TrendingUp,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'dashboard';
}

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Search', href: '/search', icon: Search },
  { name: 'Following', href: '/following', icon: Heart },
  { name: 'Trending', href: '/trending', icon: TrendingUp },
  { name: 'Profile', href: '/profile', icon: User },
];

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-hero-gradient rounded-lg flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold gradient-text">TuneSphere</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navigation.map((item) => (
                <Button
                  key={item.name}
                  variant="icon"
                  className="px-3 py-2 text-sm"
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Button>
              ))}
            </nav>

            {/* Mobile menu button */}
            <Button
              variant="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-surface">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Button
                  key={item.name}
                  variant="icon"
                  className="w-full justify-start px-3 py-2 text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={cn(
        'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        variant === 'dashboard' ? 'py-8' : 'py-6'
      )}>
        {children}
      </main>
    </div>
  );
}
