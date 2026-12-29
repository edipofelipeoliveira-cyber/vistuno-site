import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Download, MonitorPlay, ShieldCheck, Tv } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 60;

const PLATFORM_LABELS: Record<string, string> = {
  android_tv: 'Android TV / Google TV / Fire TV',
  web: 'Web App (Navegador / PC / Smart TV)',
  ios: 'iOS / Apple TV',
  windows: 'Windows',
};

export default async function DownloadPage() {
  const { config, releases } = await getPublicSiteData();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-5 py-14 space-y-12">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para a página inicial
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Central de Distribuição Oficial
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
                Downloads &amp; Releases do VISTUNO
              </h1>
              <p className="max-w-2xl text-sm text-muted">
                Baixe somente por canais oficiais. O VISTUNO é um reprodutor independente, sem anúncios e sem
                playlists pré-carregadas.
              </p>
            </div>
            <span className="rounded-lg border border-white/10 bg-surface px-3 py-1.5 font-mono text-xs text-accent">
              Versão atual: v{config.app_version}
            </span>
          </div>
        </div>

        {/* Primary Distribution Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-accent/35 bg-surface p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <MonitorPlay className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-ink">VISTUNO Web App (Imediato)</h2>
              <p className="text-xs leading-relaxed text-muted">
                Acesse agora pelo navegador sem instalar nada. Ideal para testar sua lista Xtream Codes ou M3U,
                organizar perfis e experimentar a navegação D-Pad 120fps.
              </p>
            </div>
            <a
              href={config.web_app_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-ink hover:brightness-105 transition"
            >
              <span>Abrir Web App v{config.app_version}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-ink">
                <Tv className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-ink">Android TV, Google TV &amp; Fire TV</h2>
              <p className="text-xs leading-relaxed text-muted">
                Aplicativo nativo otimizado para controle remoto físico, ponte de teclas MENU/INFO/CH+/CH- e
                decodificação acelerada por hardware.
              </p>

              {config.downloader_code && (
                <div className="rounded-xl border border-white/10 bg-ground px-4 py-3">
                  <p className="text-[11px] text-muted">Código AFTVnews Downloader</p>
                  <p className="font-mono text-xl font-bold tracking-widest text-accent">
                    {config.downloader_code}
                  </p>
                </div>
              )}
            </div>

            {config.download_apk_url ? (
              <a
                href={config.download_apk_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-elevated px-5 py-3 text-sm font-bold text-ink hover:bg-white/15 transition"
              >
                <Download className="h-4 w-4 text-accent" />
                <span>Baixar APK Oficial</span>
              </a>
            ) : (
              <Link
                href="/#contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-elevated px-5 py-3 text-sm font-semibold text-ink hover:bg-white/15 transition"
              >
                <span>Entrar na Lista de Espera do APK</span>
              </Link>
            )}
          </div>
        </div>

        {/* Releases Changelog Table */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-ink">Histórico de Versões</h2>
          <div className="space-y-3">
            {releases.map((rel) => (
              <article
                key={rel.id}
                className="rounded-2xl border border-white/[0.08] bg-surface p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-bold text-ink">v{rel.version}</span>
                    <span className="rounded-md border border-white/10 bg-ground px-2 py-0.5 text-[11px] font-medium text-muted">
                      {PLATFORM_LABELS[rel.platform] || rel.platform}
                    </span>
                    {rel.is_latest && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
                        <CheckCircle2 className="h-3 w-3" />
                        Mais recente
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-muted">
                    {new Date(rel.published_at).toLocaleDateString('pt-BR')}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-muted whitespace-pre-line">{rel.changelog}</p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {rel.sha256 ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                      <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                      SHA-256: {rel.sha256}
                    </span>
                  ) : (
                    <span />
                  )}

                  {rel.download_url && (
                    <a
                      href={rel.download_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    >
                      <span>Acessar build</span>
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
