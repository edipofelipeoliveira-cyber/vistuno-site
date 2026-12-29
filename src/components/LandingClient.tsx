'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, Download, Send, X } from 'lucide-react';
import { COPY, detectBrowserLocale, SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';
import type { Plan, Release, SiteConfig } from '@/lib/types';
import { createVistunoBrowserClient } from '@/lib/supabase/client';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

interface LandingClientProps {
  config: SiteConfig;
  plans: Plan[];
  releases: Release[];
}

const MARQUEE_ITEMS = [
  'Android TV',
  'Google TV',
  'Fire TV',
  'Web App',
  'Xtream Codes API',
  'M3U / M3U8',
  'EPG 24h Automático',
  'D-Pad 120fps',
  'Buffer Antitravamento',
  'VISTUNO KIDS com PIN',
  'Multi-Tela',
  'Zero Anúncios',
];

export function LandingClient({ config }: LandingClientProps) {
  const [locale, setLocale] = useState<Locale>('pt-BR');
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Quiet Contact / Waitlist / DMCA drawer
  const [showContact, setShowContact] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCategory, setFormCategory] = useState<'waitlist' | 'support' | 'dmca' | 'partnership'>('waitlist');
  const [formMessage, setFormMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setLocale(detectBrowserLocale());
  }, []);

  useEffect(() => {
    const meta = SUPPORTED_LOCALES.find((l) => l.code === locale);
    if (typeof document !== 'undefined' && meta) {
      document.documentElement.lang = meta.code;
      document.documentElement.dir = meta.dir;
    }
  }, [locale]);

  // Smooth IntersectionObserver scroll reveals (CSS transform + opacity)
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.v-reveal'));
    if (nodes.length === 0) return;
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const t = COPY[locale];
  const activeScreen = t.screens.tabs[activeScreenIdx] ?? t.screens.tabs[0];

  const handleCopyDownloader = () => {
    if (!config.downloader_code) return;
    navigator.clipboard?.writeText(config.downloader_code).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;
    setSubmitting(true);
    setSubmitState(null);
    try {
      const supabase = createVistunoBrowserClient();
      const { error } = await supabase.from('contact_messages').insert({
        name: formName.trim(),
        email: formEmail.trim().toLowerCase(),
        category: formCategory,
        message: formMessage.trim(),
        status: 'open',
      });
      if (error) {
        setSubmitState({ ok: false, text: 'Verifique nome, e-mail válido e mensagem (mín. 10 letras).' });
      } else {
        setSubmitState({ ok: true, text: t.contact.sent });
        setFormName('');
        setFormEmail('');
        setFormMessage('');
      }
    } catch {
      setSubmitState({ ok: false, text: 'Erro de conexão. Tente novamente.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* CSS Scroll-Driven Progress Hairline */}
      <div className="v-scroll-progress" aria-hidden="true" />

      <SiteHeader locale={locale} onChangeLocale={setLocale} webAppUrl={config.web_app_url} />

      <main className="flex-1">
        {/* ================================================================ */}
        {/* 1. RESTRAINED EDITORIAL HERO + CINEMA TV PRODUCT STAGE           */}
        {/* ================================================================ */}
        <section className="relative overflow-hidden">
          {/* Ultra-subtle breathing cinema backglow behind TV frame */}
          <div
            aria-hidden="true"
            className="v-cinema-glow pointer-events-none absolute left-1/2 top-[44%] h-[340px] w-[720px] max-w-[90vw] rounded-full bg-accent/[0.09] blur-[120px]"
          />

          <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-20 md:pt-28 md:pb-24">
            <div className="mx-auto max-w-3xl text-center">
              <h1
                className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.03]"
                style={{ fontSize: 'clamp(2.45rem, 6vw, 4.75rem)' }}
              >
                <span className="block overflow-hidden">
                  <span className="v-hero-line block">{t.hero.title}</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="v-hero-line-delay block text-ink/70">{t.hero.titleAccent}</span>
                </span>
              </h1>

              <p className="v-hero-fade mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-[17px]">
                {t.hero.subtitle}
              </p>

              <div className="v-hero-actions mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={config.web_app_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition duration-200 hover:brightness-105"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <Link
                  href="/download"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-surface/80 px-6 py-3 text-sm font-medium text-ink transition duration-200 hover:border-white/25 hover:bg-elevated"
                >
                  <Download className="h-4 w-4 text-muted" />
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </div>

              <p className="v-hero-actions mt-5 text-xs text-muted/80">{t.hero.disclaimer}</p>
            </div>

            {/* Massive Real Product Stage (16:9 Living-Room Display) */}
            <div className="v-stage-enter mt-14 md:mt-16">
              <div className="v-tv-bezel rounded-[20px] border border-white/10 bg-[#050608] p-2 sm:p-3 shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
                <button
                  type="button"
                  onClick={() => setLightboxSrc({ src: activeScreen.src, caption: activeScreen.caption })}
                  className="relative block w-full aspect-video overflow-hidden rounded-[13px] bg-ground cursor-zoom-in"
                >
                  <img
                    key={activeScreen.id}
                    src={activeScreen.src}
                    alt={activeScreen.label}
                    className="v-screen-swap h-full w-full object-cover"
                  />
                </button>
              </div>

              {/* Minimal Underline Switcher — Zero Pill Clutter */}
              <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-5">
                  {t.screens.tabs.map((tab, idx) => {
                    const active = activeScreenIdx === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`relative pb-1.5 text-xs font-medium transition cursor-pointer ${
                          active ? 'text-ink' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {tab.label}
                        <span
                          className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent transition-transform duration-300 origin-left ${
                            active ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-muted text-center sm:text-right max-w-md">
                  {activeScreen.caption}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. QUIET INFINITE CSS MARQUEE                                    */}
        {/* ================================================================ */}
        <section className="border-y border-white/[0.06] py-4">
          <div className="v-marquee-mask overflow-hidden">
            <div className="v-marquee-track gap-10 pr-10 font-mono text-xs text-muted">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-10 shrink-0">
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. ARCHITECTURAL SPEC ROWS (ZERO ICON BOXES, ZERO NESTED CARDS)  */}
        {/* ================================================================ */}
        <section id="recursos" className="mx-auto max-w-5xl px-5 py-24 md:py-32">
          <div className="v-reveal max-w-xl">
            <h2
              className="font-display font-bold tracking-[-0.035em] text-ink leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
            >
              {t.features.title}
            </h2>
          </div>

          <div className="mt-14 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {t.features.items.map((feat, idx) => (
              <div
                key={feat.title}
                className="v-reveal v-spec-row grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <span className="font-mono text-xs text-muted md:col-span-1">
                  0{idx + 1}
                </span>
                <h3 className="v-spec-title font-display text-xl font-semibold tracking-[-0.02em] text-ink/90 md:col-span-5">
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted md:col-span-6">
                  {feat.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. SINGLE EDITORIAL SPOTLIGHT: VISTUNO KIDS                      */}
        {/* ================================================================ */}
        <section className="mx-auto max-w-5xl px-5 pb-24 md:pb-32">
          <div className="v-reveal space-y-6">
            <button
              type="button"
              onClick={() =>
                setLightboxSrc({
                  src: '/screenshots/kids-promo.jpg',
                  caption: 'VISTUNO KIDS — 4 mundos ilustrados, filtro em 3 níveis e saída com PIN.',
                })
              }
              className="group relative block w-full overflow-hidden rounded-[20px] border border-white/10 bg-surface cursor-zoom-in"
            >
              <img
                src="/screenshots/kids-promo.jpg"
                alt="VISTUNO KIDS"
                className="w-full aspect-[21/9] object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
              />
            </button>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
              <div className="md:col-span-5 flex items-center gap-3">
                <img
                  src="/brand/vistuno-kids-logo.png"
                  alt="VISTUNO KIDS"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="text-sm leading-relaxed text-muted md:col-span-7">
                Espaço infantil separado com 4 cenários ilustrados, filtro em 3 níveis, Sessão Bíblica,
                memória 100% isolada dos perfis adultos e saída bloqueada por PIN de 4 dígitos.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. MINIMAL ACCESS COMPARISON + DOWNLOADER + QUIET CONTACT        */}
        {/* ================================================================ */}
        <section id="modos" className="border-t border-white/[0.06]">
          <div className="mx-auto max-w-5xl px-5 py-24 md:py-28 space-y-14">
            <div className="v-reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-lg space-y-2">
                <h2
                  className="font-display font-bold tracking-[-0.035em] text-ink leading-[1.08]"
                  style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.5rem)' }}
                >
                  {t.modes.title}
                </h2>
                <p className="text-sm text-muted">{t.modes.freeNotice}</p>
              </div>

              {config.downloader_code && (
                <button
                  type="button"
                  onClick={handleCopyDownloader}
                  className="inline-flex items-center gap-3 self-start rounded-full border border-white/10 bg-surface px-4 py-2 text-xs text-muted hover:border-white/25 hover:text-ink transition cursor-pointer"
                >
                  <span>Downloader</span>
                  <span className="font-mono font-semibold text-ink">{config.downloader_code}</span>
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>

            {/* Clean Architectural Table — Zero Heavy Card Walls */}
            <div className="v-reveal overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-mono text-muted">
                    <th className="py-3.5 pr-4 font-normal">Recurso</th>
                    <th className="py-3.5 px-4 font-normal">Sem conta</th>
                    <th className="py-3.5 px-4 font-semibold text-accent">Conta grátis ({config.trial_days} dias)</th>
                    <th className="py-3.5 pl-4 font-normal">Pós-{config.trial_days} dias</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                  {[
                    ['Anúncios', 'Zero', 'Zero', 'Zero'],
                    ['Listas M3U / Xtream', '1 lista', 'Ilimitadas', '1 lista'],
                    ['Player Cinema + Buffer', 'Completo', 'Completo', 'Completo'],
                    ['Perfis isolados', '1 perfil', 'Até 3 perfis', '1 perfil'],
                    ['TV ao Vivo + EPG 24h', 'Sim', 'Sim + Multi-Tela', 'Sim'],
                    ['VISTUNO KIDS', 'Com conta grátis', 'Completo (4 mundos + PIN)', 'Básico (1 mundo)'],
                    ['Remapeamento & 2FA', 'D-Pad padrão', 'Completo + 2FA', 'D-Pad padrão'],
                  ].map(([feat, guest, trial, limited]) => (
                    <tr key={feat} className="transition hover:bg-white/[0.02]">
                      <td className="py-4 pr-4 font-medium text-ink">{feat}</td>
                      <td className="py-4 px-4 text-muted">{guest}</td>
                      <td className="py-4 px-4 font-medium text-ink">{trial}</td>
                      <td className="py-4 pl-4 text-muted">{limited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Clean Closing CTA Strip */}
            <div className="v-reveal flex flex-col items-start justify-between gap-6 border-t border-white/[0.07] pt-12 md:flex-row md:items-center">
              <div className="space-y-1">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                  Pronto para conectar sua própria lista?
                </h3>
                <p className="text-sm text-muted">
                  Abra direto no navegador ou entre em contato para suporte, APK e DMCA.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={config.web_app_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-ink transition hover:brightness-105"
                >
                  <span>{t.modes.ctaWeb}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowContact((v) => !v)}
                  className="rounded-full border border-white/12 px-5 py-2.5 text-xs font-medium text-ink transition hover:border-white/25 hover:bg-surface cursor-pointer"
                >
                  {showContact ? 'Ocultar contato' : 'Suporte / Lista APK / DMCA'}
                </button>
              </div>
            </div>

            {/* Optional Expandable Minimal Contact Form (Hidden Until Clicked!) */}
            {showContact && (
              <form
                onSubmit={handleContactSubmit}
                className="v-screen-swap max-w-xl space-y-4 border-t border-white/[0.06] pt-8"
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder={t.contact.name}
                    className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder={t.contact.email}
                    className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                </div>
                <select
                  value={formCategory}
                  onChange={(e) =>
                    setFormCategory(e.target.value as 'waitlist' | 'support' | 'dmca' | 'partnership')
                  }
                  className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="waitlist">{t.contact.categories.waitlist}</option>
                  <option value="support">{t.contact.categories.support}</option>
                  <option value="dmca">{t.contact.categories.dmca}</option>
                  <option value="partnership">{t.contact.categories.partnership}</option>
                </select>
                <textarea
                  required
                  minLength={10}
                  rows={3}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder={t.contact.message}
                  className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {submitState && (
                  <p className={`text-xs ${submitState.ok ? 'text-accent' : 'text-rose-300'}`}>
                    {submitState.text}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ground transition hover:bg-accent hover:text-accent-ink disabled:opacity-50 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? t.contact.sending : t.contact.send}</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} supportEmail={config.support_email} />

      {/* Fullscreen Lightbox */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="v-screen-swap relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/12 bg-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={lightboxSrc.src} alt={lightboxSrc.caption} className="w-full h-auto" />
            <div className="border-t border-white/10 px-5 py-3 text-xs text-muted">
              {lightboxSrc.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
