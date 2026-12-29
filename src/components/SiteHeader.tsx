'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { COPY, SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';

interface SiteHeaderProps {
  locale?: Locale;
  onChangeLocale?: (next: Locale) => void;
  webAppUrl?: string;
  compact?: boolean;
}

export function SiteHeader({
  locale = 'pt-BR',
  onChangeLocale,
  webAppUrl = 'https://edipofelipeoliveira-cyber.github.io/vistuno/',
  compact = false,
}: SiteHeaderProps) {
  const t = COPY[locale].nav;

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ground/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src="/brand/vistuno-mark.png"
            alt="VISTUNO"
            className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-[15px] font-bold tracking-[-0.03em] text-ink">
            VISTUNO
          </span>
        </Link>

        {!compact && (
          <nav className="hidden md:flex items-center gap-7 text-[13px] text-muted">
            <a href="/#recursos" className="v-link-underline transition hover:text-ink">
              {t.features}
            </a>
            <Link href="/download" className="v-link-underline transition hover:text-ink">
              {t.download}
            </Link>
            <Link href="/conta" className="v-link-underline transition hover:text-ink">
              {t.account}
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {onChangeLocale && (
            <select
              aria-label="Idioma"
              value={locale}
              onChange={(e) => onChangeLocale(e.target.value as Locale)}
              className="hidden sm:block bg-transparent text-xs font-mono text-muted hover:text-ink focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code} className="bg-surface text-ink">
                  {loc.short}
                </option>
              ))}
            </select>
          )}

          <a
            href={webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-ground transition duration-200 hover:bg-accent hover:text-accent-ink"
          >
            <span>{t.openWeb}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
