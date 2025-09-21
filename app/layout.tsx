import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'TuneSphere - Community-Driven Music Ecosystem',
  description: 'Discover and Connect: Your Community-Driven Music Ecosystem. A platform for music enthusiasts and creators with dynamic pricing and social interaction.',
  keywords: ['music', 'streaming', 'community', 'creators', 'Base', 'blockchain'],
  authors: [{ name: 'TuneSphere Team' }],
  openGraph: {
    title: 'TuneSphere - Community-Driven Music Ecosystem',
    description: 'Discover and Connect: Your Community-Driven Music Ecosystem',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TuneSphere - Community-Driven Music Ecosystem',
    description: 'Discover and Connect: Your Community-Driven Music Ecosystem',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
