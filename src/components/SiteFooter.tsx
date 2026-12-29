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
    <footer className="border-t border-white/[0.08] bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/brand/vistuno-mark.png"
                alt="VISTUNO"
                className="h-7 w-7 object-contain"
              />
              <span className="font-display text-base font-extrabold tracking-[-0.03em] text-ink">
                VISTUNO
              </span>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted">{t.tagline}</p>
            {supportEmail && (
              <p className="font-mono text-xs text-muted">
                Contato:{' '}
                <a href={`mailto:${supportEmail}`} className="text-ink underline underline-offset-4">
                  {supportEmail}
                </a>
              </p>
            )}
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-semibold uppercase tracking-wider text-ink/70">Produto</p>
            <ul className="space-y-2 text-muted">
              <li>
                <Link href="/download" className="hover:text-ink transition">
                  {t.downloads}
                </Link>
              </li>
              <li>
                <Link href="/conta" className="hover:text-ink transition">
                  {t.account}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-ink transition">
                  {t.admin}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-semibold uppercase tracking-wider text-ink/70">Conformidade</p>
            <ul className="space-y-2 text-muted">
              <li>
                <Link href="/termos" className="hover:text-ink transition">
                  {t.terms}
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-ink transition">
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link href="/excluir-conta" className="hover:text-ink transition">
                  {t.deleteAccount}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VISTUNO. Todos os direitos reservados.</p>
          <p>Media Player Independente • Zero Anúncios • Sem Conteúdo Incluso</p>
        </div>
      </div>
    </footer>
  );
}
