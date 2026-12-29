import React from 'react';
import Link from 'next/link';
import { COPY, type Locale } from '@/lib/i18n';

interface SiteFooterProps {
  locale?: Locale;
  supportEmail?: string;
}

export function SiteFooter({ locale = 'pt-BR', supportEmail }: SiteFooterProps) {
  const t = COPY[locale].footer;

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-5xl px-4 sm:px-5 py-10 space-y-6">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <img src="/brand/vistuno-mark.png" alt="VISTUNO" className="h-5 w-5 object-contain" />
            <span className="font-display text-sm font-bold tracking-[-0.02em] text-ink">
              VISTUNO
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-muted">
            <Link href="/guia" className="v-link-underline hover:text-ink transition">
              Manual &amp; Guia
            </Link>
            <Link href="/download" className="v-link-underline hover:text-ink transition">
              {t.downloads}
            </Link>
            <Link href="/conta" className="v-link-underline hover:text-ink transition">
              {t.account}
            </Link>
            <Link href="/termos" className="v-link-underline hover:text-ink transition">
              {t.terms}
            </Link>
            <Link href="/privacidade" className="v-link-underline hover:text-ink transition">
              {t.privacy}
            </Link>
            <Link href="/excluir-conta" className="v-link-underline hover:text-ink transition">
              {t.deleteAccount}
            </Link>
          </nav>
        </div>

        {/* SEO Technical Guides Row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.05] pt-4 text-[11px] text-muted/85">
          <span className="font-mono text-muted/60">Guias:</span>
          <Link href="/guia/instalar-android-tv" className="hover:text-ink transition">
            Instalar na Android TV &amp; Fire TV
          </Link>
          <Link href="/guia/configurar-m3u-xtream" className="hover:text-ink transition">
            Configurar M3U &amp; Xtream Codes
          </Link>
          <Link href="/guia/epg-buffer" className="hover:text-ink transition">
            EPG 24h &amp; Buffer Antitravamento
          </Link>
          <Link href="/admin" className="hover:text-ink transition sm:ml-auto">
            {t.admin}
          </Link>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.05] pt-5 text-[11px] text-muted sm:flex-row sm:items-center">
          <p>{t.tagline}</p>
          <p className="shrink-0 font-mono">
            {supportEmail ? `${supportEmail} · ` : ''}© {new Date().getFullYear()} VISTUNO
          </p>
        </div>
      </div>
    </footer>
  );
}
