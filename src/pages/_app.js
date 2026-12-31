import React from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { EMPRESA } from '@/data/empresa';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${inter.variable} ${plusJakarta.variable} font-sans`}>
      <Component {...pageProps} />
      <GoogleAnalytics gaId={EMPRESA.gaId} />
    </div>
  );
}
