import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#08090c',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'VISTUNO — Reprodutor IPTV & M3U para Android TV, Google TV e Web',
    template: '%s — VISTUNO',
  },
  description:
    'Reprodutor de mídia independente e gratuito para suas próprias playlists M3U, M3U8 e Xtream Codes. Compatível com Android TV, Google TV, Fire TV e navegador, com guia EPG 24h, controle remoto 120fps, perfis isolados e zero anúncios.',
  keywords: [
    'reprodutor IPTV',
    'IPTV player Android TV',
    'player M3U',
    'Xtream Codes player',
    'reprodutor M3U8 Smart TV',
    'EPG XMLTV player',
    'player IPTV sem anúncios',
    'Google TV IPTV player',
    'Fire TV IPTV player',
    'VISTUNO',
  ],
  authors: [{ name: 'VISTUNO' }],
  creator: 'VISTUNO',
  publisher: 'VISTUNO',
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/brand/vistuno-app-icon.png',
    apple: '/brand/vistuno-app-icon.png',
  },
  openGraph: {
    title: 'VISTUNO — Reprodutor IPTV & M3U para Smart TV',
    description:
      'Reprodutor de mídia neutro e sem anúncios para playlists M3U e Xtream Codes em Android TV, Google TV, Fire TV e navegador.',
    url: SITE_URL,
    siteName: 'VISTUNO',
    locale: 'pt_BR',
    images: [
      {
        url: '/brand/vistuno-tv-banner.png',
        width: 1280,
        height: 720,
        alt: 'VISTUNO — Reprodutor de Mídia para Smart TV',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VISTUNO — Reprodutor IPTV & M3U para Smart TV',
    description:
      'Organize e reproduza suas próprias playlists M3U e Xtream Codes sem anúncios em Android TV, Google TV e Web.',
    images: ['/brand/vistuno-tv-banner.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ground text-ink selection:bg-accent selection:text-accent-ink">
        <div className="v-scroll-progress" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
