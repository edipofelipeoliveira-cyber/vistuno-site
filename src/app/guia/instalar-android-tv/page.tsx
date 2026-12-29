import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Como instalar o VISTUNO na Android TV, Google TV e Fire TV',
  description:
    'Guia prático passo a passo para instalar o reprodutor IPTV VISTUNO em Android TV, Google TV, Mi Box e Fire TV Stick usando o APK oficial ou aplicativo Downloader.',
  alternates: {
    canonical: `${SITE_URL}/guia/instalar-android-tv`,
  },
};

const STEPS = [
  {
    num: '01',
    title: 'Preparar o aparelho (Android TV / Google TV / Fire TV)',
    body: 'Na TV ou TV Box, acesse Configurações → Segurança e Restrições (ou Meu Fire TV → Opções do Desenvolvedor) e habilite a permissão para instalar aplicativos de fontes desconhecidas no aplicativo Downloader ou no navegador usado.',
  },
  {
    num: '02',
    title: 'Baixar o APK oficial do VISTUNO',
    body: 'Abra a página oficial de Downloads do VISTUNO no navegador ou utilize o aplicativo Downloader inserindo o link oficial ou código Downloader exibido na página de Downloads.',
  },
  {
    num: '03',
    title: 'Verificar e instalar o aplicativo',
    body: 'Concluído o download do arquivo APK, confirme a instalação pelo controle remoto. O VISTUNO aparecerá na lista de aplicativos da tela inicial da sua TV com suporte nativo ao D-Pad.',
  },
  {
    num: '04',
    title: 'Adicionar sua própria playlist',
    body: 'Ao abrir o VISTUNO pela primeira vez, conecte sua URL M3U/M3U8 ou credenciais Xtream Codes, marque a confirmação dos Termos de Uso e comece a navegar.',
  },
];

export default async function InstalarAndroidTvPage() {
  const { config } = await getPublicSiteData();

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Como instalar o reprodutor VISTUNO na Android TV, Google TV e Fire TV',
    step: STEPS.map((s) => ({
      '@type': 'HowToStep',
      name: s.title,
      text: s.body,
    })),
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-5 pt-12 pb-24 sm:pt-16 space-y-12">
        <div className="space-y-4 border-b border-white/[0.08] pb-8">
          <Link
            href="/guia"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Manual de Uso</span>
          </Link>

          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.035em] text-ink leading-[1.08]">
            Como instalar o VISTUNO na Android TV, Google TV e Fire TV
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            Instruções objetivas para instalar o reprodutor em Smart TVs e TV Boxes compatíveis com
            Android TV 8.0+ e Fire OS 7+. O aplicativo não inclui listas nem canais.
          </p>
        </div>

        <ol className="divide-y divide-white/[0.07] border-b border-white/[0.07]">
          {STEPS.map((step) => (
            <li key={step.num} className="py-6 space-y-2">
              <span className="font-mono text-xs text-accent">Passo {step.num}</span>
              <h2 className="font-display text-lg font-semibold text-ink">{step.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Link
            href="/download"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-ink transition hover:brightness-105"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Acessar página de Downloads</span>
          </Link>

          <Link
            href="/guia/configurar-m3u-xtream"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <span>Próximo: Configurar M3U &amp; Xtream</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
