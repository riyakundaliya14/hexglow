import type { Metadata } from 'next';
import { Inter, Cinzel } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '600', '700'],
});

import Effects from '@/components/Effects';

export const metadata: Metadata = {
  title: 'Hexglow | Ancient Wisdom. Modern Guidance.',
  description: 'Unlock your destiny with Hexglow. Premium astrology, numerology, Lal Kitab, and Vastu consultations. Shop authentic crystals and gemstones.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cinzel.variable} antialiased`}>
        <Effects />

        <div className="cosmic-bg">
          <div className="particles"></div>
        </div>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
