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
      <div className="mx-auto max-w-5xl px-5 py-10 space-y-6">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <img src="/brand/vistuno-mark.png" alt="VISTUNO" className="h-5 w-5 object-contain" />
            <span className="font-display text-sm font-bold tracking-[-0.02em] text-ink">
              VISTUNO
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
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
            <Link href="/admin" className="v-link-underline hover:text-ink transition">
              {t.admin}
            </Link>
          </nav>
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
