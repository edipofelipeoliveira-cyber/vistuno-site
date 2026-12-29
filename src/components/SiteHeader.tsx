'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ground/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-5">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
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
          <nav className="hidden md:flex items-center gap-6 text-[13px] text-muted">
            <Link href="/guia" className="v-link-underline transition hover:text-ink">
              Manual &amp; Guia
            </Link>
            <Link href="/download" className="v-link-underline transition hover:text-ink">
              {t.download}
            </Link>
            <Link href="/conta" className="v-link-underline transition hover:text-ink">
              {t.account}
            </Link>
            <Link href="/termos" className="v-link-underline transition hover:text-ink">
              Termos
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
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
            className="group inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-ground transition duration-200 hover:bg-accent hover:text-accent-ink whitespace-nowrap"
          >
            <span>Web App</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {!compact && (
            <button
              type="button"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-ink md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Clean Mobile Menu Drawer (zero horizontal overflow) */}
      {!compact && mobileOpen && (
        <nav className="v-screen-swap border-t border-white/[0.06] bg-ground/98 px-4 py-4 md:hidden">
          <div className="flex flex-col divide-y divide-white/[0.06] text-sm">
            {[
              { href: '/guia', label: 'Manual & Guia de Uso' },
              { href: '/download', label: 'Downloads & APK' },
              { href: '/conta', label: 'Central do Usuário' },
              { href: '/termos', label: 'Termos de Uso' },
              { href: '/privacidade', label: 'Política de Privacidade' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink/90 transition active:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
