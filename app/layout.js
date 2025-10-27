import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap'
});

export const metadata = {
  title: 'Atlas & Ember — Curated Travel Guide',
  description:
    'Discover curated travel itineraries, immersive experiences, and insider tips across the globe with Atlas & Ember, your modern companion for unforgettable journeys.',
  manifest: '/manifest.json',
  metadataBase: new URL('https://agentic-9ffe713a.vercel.app'),
  openGraph: {
    title: 'Atlas & Ember — Curated Travel Guide',
    description:
      'Curated itineraries, immersive experiences, and destination insights crafted for design-forward travelers.',
    url: 'https://agentic-9ffe713a.vercel.app',
    siteName: 'Atlas & Ember',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas & Ember — Curated Travel Guide',
    description:
      'Curated itineraries, immersive experiences, and destination insights crafted for design-forward travelers.'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
