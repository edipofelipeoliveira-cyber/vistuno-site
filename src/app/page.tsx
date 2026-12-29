import React from 'react';
import { getPublicSiteData } from '@/lib/public-data';
import { LandingClient } from '@/components/LandingClient';

export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export default async function HomePage() {
  const { config, plans, releases } = await getPublicSiteData();

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'VISTUNO',
    alternateName: 'VISTUNO IPTV Player',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Android TV, Google TV, Fire TV, Android, Web',
    softwareVersion: config.app_version,
    url: SITE_URL,
    downloadUrl: config.download_apk_url || `${SITE_URL}/download`,
    installUrl: config.web_app_url,
    description:
      'Reprodutor de mídia independente e sem anúncios para playlists M3U, M3U8 e Xtream Codes com guia EPG 24h, navegação D-Pad 120fps, controle parental por PIN e perfis isolados. Não inclui canais ou listas.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Reprodutor de playlists M3U, M3U8 e API Xtream Codes',
      'Guia de programação EPG XMLTV com cache automático de 24h',
      'Navegação por controle remoto Multi-TV em 120fps e remapeamento de botões',
      'Player interno com 5 perfis de buffer antitravamento (6s a 120s)',
      'Perfis isolados e ambiente infantil com PIN parental',
      'Sem anúncios e sem conteúdo pré-carregado',
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'O VISTUNO inclui canais de TV, filmes ou listas IPTV?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Não. O VISTUNO é estritamente um reprodutor de mídia independente. O usuário precisa adicionar suas próprias playlists M3U, M3U8 ou credenciais Xtream Codes autorizadas.',
        },
      },
      {
        '@type': 'Question',
        name: 'Em quais dispositivos o reprodutor VISTUNO funciona?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O VISTUNO funciona via Web App em navegadores modernos e como aplicativo dedicado para Android TV, Google TV, Fire TV e TV Box com suporte completo a controle remoto.',
        },
      },
      {
        '@type': 'Question',
        name: 'O VISTUNO exibe anúncios ou armazena minhas playlists em servidor?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Não. O reprodutor não exibe anúncios e mantém playlists, favoritos e histórico localmente no dispositivo do usuário.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingClient config={config} plans={plans} releases={releases} />
    </>
  );
}
