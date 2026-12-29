import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VISTUNO — Reprodutor de Mídia para Smart TV',
  description:
    'Reprodutor independente de playlists M3U e Xtream Codes para Android TV, Google TV, Fire TV e Web. Controle remoto 120fps, VISTUNO KIDS com PIN, EPG 24h e zero anúncios.',
  icons: {
    icon: '/brand/vistuno-app-icon.png',
    apple: '/brand/vistuno-app-icon.png',
  },
  openGraph: {
    title: 'VISTUNO — Reprodutor de mídia feito para sua TV',
    description:
      'Organize suas próprias listas M3U e Xtream Codes com controle remoto 120fps, perfis isolados e zero anúncios.',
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ground text-ink selection:bg-accent selection:text-accent-ink">
        {children}
      </body>
    </html>
  );
}
