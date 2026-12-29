import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ScrollRevealObserver } from '@/components/ScrollRevealObserver';

export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Downloads & Releases — Android TV APK e Web App',
  description:
    'Baixe o reprodutor VISTUNO para Android TV, Google TV, Fire TV ou acesse o Web App diretamente no navegador. Verifique integridade SHA-256 e notas de versão.',
  alternates: {
    canonical: `${SITE_URL}/download`,
  },
};

const PLATFORM_LABELS: Record<string, string> = {
  android_tv: 'Android TV / Google TV / Fire TV',
  web: 'Web App (Navegador)',
  ios: 'iOS / Apple TV',
  windows: 'Windows',
};

const REQUIREMENTS = [
  ['Sistema', 'Android TV 8.0+, Google TV, Fire OS 7+ ou navegador moderno (Chrome, Edge, Safari, Firefox)'],
  ['Playlists aceitas', 'M3U, M3U8, M3U Plus (URL ou arquivo local até 25 MB) e API Xtream Codes'],
  ['Guia de programação', 'XMLTV (.xml) e EPG integrado via Xtream Codes (cache local 24h)'],
  ['Conteúdo incluso', 'Nenhum — o VISTUNO é exclusivamente um reprodutor independente sem anúncios'],
];

export default async function DownloadPage() {
  const { config, releases } = await getPublicSiteData();
  const latestAndroid = releases.find((r) => r.platform === 'android_tv' && r.is_latest);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <ScrollRevealObserver />
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-5 pt-12 sm:pt-16 pb-24 space-y-16 sm:space-y-20">
        {/* Masked Header */}
        <div className="space-y-5">
          <Link
            href="/"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Início</span>
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h1
              className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.04]"
              style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)' }}
            >
              <span className="block overflow-hidden">
                <span className="v-hero-line block">Downloads &amp; Releases</span>
              </span>
            </h1>

            <span className="v-hero-fade inline-flex items-center gap-2 font-mono text-xs text-muted">
              <span className="v-status-pulse h-2 w-2 rounded-full bg-accent" />
              <span>Versão atual v{config.app_version}</span>
            </span>
          </div>

          <p className="v-hero-fade max-w-2xl text-sm leading-relaxed text-muted">
            Obtenha o VISTUNO apenas por canais oficiais. O aplicativo é um reprodutor neutro e não
            inclui canais, filmes ou listas IPTV pré-carregadas.
          </p>
        </div>

        {/* Architectural Distribution Rows (Zero Bloated Boxes) */}
        <section className="v-stage-enter divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {/* Row 1: Web App */}
          <div className="v-spec-row grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-xs text-accent">01 · Acesso imediato</span>
              <h2 className="v-spec-title font-display text-xl font-semibold text-ink">
                VISTUNO Web App
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted md:col-span-5">
              Executa diretamente no navegador em PC, celular ou Smart TV sem instalação. Compatível
              com navegação por teclado/controle remoto e perfis locais.
            </p>
            <div className="md:col-span-3 md:text-right">
              <a
                href={config.web_app_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-ink transition hover:brightness-105"
              >
                <span>Abrir Web App</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Row 2: Android TV APK */}
          <div className="v-spec-row grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-xs text-muted">02 · Smart TV &amp; TV Box</span>
              <h2 className="v-spec-title font-display text-xl font-semibold text-ink">
                Android TV / Google TV / Fire TV
              </h2>
              {config.downloader_code && (
                <p className="font-mono text-xs text-accent pt-1">
                  Downloader: {config.downloader_code}
                </p>
              )}
            </div>
            <div className="md:col-span-5 space-y-2">
              <p className="text-sm leading-relaxed text-muted">
                Pacote APK com suporte nativo a D-Pad 120fps, ponte de teclas físicas (MENU, INFO,
                CH+/CH-), player interno com buffer antitravamento e saída de vídeo/áudio.
              </p>
              {latestAndroid?.sha256 && (
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted break-all">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>SHA-256: {latestAndroid.sha256}</span>
                </p>
              )}
            </div>
            <div className="md:col-span-3 md:text-right">
              {config.download_apk_url ? (
                <a
                  href={config.download_apk_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ground transition hover:bg-accent hover:text-accent-ink"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Baixar APK</span>
                </a>
              ) : (
                <a
                  href="https://github.com/edipofelipeoliveira-cyber/vistuno/actions/workflows/build-apk.yml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-ink transition hover:border-white/30 hover:bg-surface"
                >
                  <Download className="h-3.5 w-3.5 text-accent" />
                  <span>Build APK v{latestAndroid?.version || config.app_version}</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* System Requirements */}
        <section className="v-reveal space-y-6">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
            Requisitos &amp; Compatibilidade
          </h2>
          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {REQUIREMENTS.map(([label, value]) => (
              <div key={label} className="grid grid-cols-1 gap-1 py-4 text-xs sm:grid-cols-12 sm:text-sm">
                <span className="font-medium text-ink sm:col-span-3">{label}</span>
                <span className="text-muted sm:col-span-9">{value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Releases Changelog Timeline */}
        <section className="v-reveal space-y-6">
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
            Histórico de versões
          </h2>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {releases.map((rel) => (
              <article
                key={rel.id}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-ink">v{rel.version}</span>
                    {rel.is_latest && (
                      <span className="font-mono text-[10px] text-accent">ATUAL</span>
                    )}
                  </div>
                  <p className="text-xs text-muted">{PLATFORM_LABELS[rel.platform] || rel.platform}</p>
                  <p className="font-mono text-[11px] text-muted/70">
                    {new Date(rel.published_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>

                <div className="md:col-span-9 space-y-2">
                  <p className="text-sm leading-relaxed text-muted whitespace-pre-line">
                    {rel.changelog}
                  </p>
                  {rel.sha256 && (
                    <p className="font-mono text-[11px] text-muted/80 break-all">
                      SHA-256: {rel.sha256}
                    </p>
                  )}
                  {rel.download_url && (
                    <a
                      href={rel.download_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v-link-underline inline-flex items-center gap-1 text-xs font-medium text-accent pt-1"
                    >
                      <span>Abrir link desta versão</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
