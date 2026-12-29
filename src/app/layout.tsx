import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VISTUNO — Reprodutor IPTV & Streaming para Smart TV sem Anúncios',
  description:
    'Reprodutor independente de playlists M3U e Xtream Codes para Android TV, Google TV, Fire TV e Web. Navegação D-Pad 120fps, VISTUNO KIDS com PIN parental, EPG 24h e zero anúncios.',
  icons: {
    icon: '/brand/vistuno-app-icon.png',
    apple: '/brand/vistuno-app-icon.png',
  },
  openGraph: {
    title: 'VISTUNO — Sua TV. Suas listas. Zero anúncios.',
    description:
      'Reprodutor moderno para listas M3U e Xtream Codes com VISTUNO KIDS, EPG 24h, perfis isolados e controle remoto 120fps.',
    images: ['/brand/vistuno-tv-banner.png'],
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ground text-ink selection:bg-accent selection:text-accent-ink">
        {children}
      </body>
    </html>
  );
}
