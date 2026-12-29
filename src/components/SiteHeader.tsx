'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Globe, Shield, User } from 'lucide-react';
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
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/brand/vistuno-mark.png"
            alt="VISTUNO"
            className="h-8 w-8 object-contain"
          />
          <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-ink">
            VISTUNO
          </span>
          <span className="hidden sm:inline-block rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted">
            v1.0
          </span>
        </Link>

        {!compact && (
          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-muted">
            <a href="/#recursos" className="transition hover:text-ink">
              {t.features}
            </a>
            <a href="/#capturas" className="transition hover:text-ink">
              {t.screens}
            </a>
            <a href="/#configurar" className="transition hover:text-ink">
              {t.setup}
            </a>
            <a href="/#modos" className="transition hover:text-ink">
              {t.modes}
            </a>
            <Link href="/download" className="transition hover:text-ink">
              {t.download}
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {onChangeLocale && (
            <label className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface px-2.5 py-1.5 text-xs text-ink">
              <Globe className="h-3.5 w-3.5 text-accent shrink-0" />
              <select
                aria-label="Idioma"
                value={locale}
                onChange={(e) => onChangeLocale(e.target.value as Locale)}
                className="bg-transparent text-xs font-semibold text-ink focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code} className="bg-surface text-ink">
                    {loc.short} — {loc.label}
                  </option>
                ))}
              </select>
            </label>
          )}

          <Link
            href="/conta"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-elevated"
          >
            <User className="h-3.5 w-3.5 text-accent" />
            <span className="hidden sm:inline">{t.account}</span>
          </Link>

          <Link
            href="/admin"
            title="Painel Admin"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition hover:bg-elevated hover:text-ink"
          >
            <Shield className="h-3.5 w-3.5" />
          </Link>

          <a
            href={webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-bold text-accent-ink transition hover:brightness-105"
          >
            <span>{t.openWeb}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
