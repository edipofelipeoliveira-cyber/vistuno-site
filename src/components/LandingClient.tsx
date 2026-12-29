'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Gamepad2,
  Layers,
  Lock,
  MonitorPlay,
  Send,
  ShieldCheck,
  Sparkles,
  Tv,
  X,
} from 'lucide-react';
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

const SUPPORTED_FORMATS = [
  { group: 'Playlists & APIs', values: 'Xtream Codes API • M3U • M3U8 • M3U Plus • Arquivo Local' },
  { group: 'Guia de Programação', values: 'XMLTV • Xtream EPG • Cache local inteligente 24h' },
  { group: 'Protocolos & Vídeo', values: 'HLS Adaptativo (.m3u8) • MPEG-TS (.ts) • MP4 • WebM • MKV (Android TV)' },
  { group: 'Dispositivos', values: 'Android TV • Google TV • Fire TV • TV Box • Web (PC & Smart TV)' },
];

export function LandingClient({ config, releases }: LandingClientProps) {
  const [locale, setLocale] = useState<Locale>('pt-BR');
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  useEffect(() => {
    const detected = detectBrowserLocale();
    setLocale(detected);
  }, []);

  useEffect(() => {
    const meta = SUPPORTED_LOCALES.find((l) => l.code === locale);
    if (typeof document !== 'undefined' && meta) {
      document.documentElement.lang = meta.code;
      document.documentElement.dir = meta.dir;
    }
  }, [locale]);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedCode, setCopiedCode] = useState(false);

  // Contact / Waitlist / DMCA form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCategory, setFormCategory] = useState<'waitlist' | 'support' | 'dmca' | 'partnership'>('waitlist');
  const [formMessage, setFormMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{ ok: boolean; text: string } | null>(null);

  const t = COPY[locale];
  const activeScreen = t.screens.tabs[activeScreenIdx] ?? t.screens.tabs[0];
  const latestAndroid = releases.find((r) => r.platform === 'android_tv' && r.is_latest);

  const featureIcons = [Gamepad2, Layers, ShieldCheck, Tv];

  const handleCopyDownloader = () => {
    if (!config.downloader_code) return;
    navigator.clipboard?.writeText(config.downloader_code).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return; // Silent spam block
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
        setSubmitState({
          ok: false,
          text: 'Verifique os campos (nome mínimo 2 letras, e-mail válido e mensagem com pelo menos 10 caracteres).',
        });
      } else {
        setSubmitState({ ok: true, text: t.contact.sent });
        setFormName('');
        setFormEmail('');
        setFormMessage('');
      }
    } catch {
      setSubmitState({ ok: false, text: 'Erro de conexão ao enviar. Tente novamente em instantes.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {config.announcement_banner && (
        <div className="border-b border-accent/20 bg-accent/[0.08] px-4 py-2 text-center text-xs font-medium text-ink">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {config.announcement_banner}
          </span>
        </div>
      )}

      <SiteHeader locale={locale} onChangeLocale={setLocale} webAppUrl={config.web_app_url} />

      <main className="flex-1">
        {/* ================================================================ */}
        {/* HERO — Editorial Split + Real Smart TV Preview Frame             */}
        {/* ================================================================ */}
        <section className="relative overflow-hidden border-b border-white/[0.06] vistuno-grid-bg">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-accent/[0.07] to-transparent" />

          <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3 py-1 text-xs font-medium text-muted">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{t.hero.eyebrow}</span>
                  <span className="font-mono text-[11px] text-ink">v{config.app_version}</span>
                </div>

                <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl">
                  {t.hero.title}{' '}
                  <span className="text-accent">{t.hero.titleAccent}</span>
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-muted">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={config.web_app_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-ink transition hover:brightness-105"
                  >
                    <MonitorPlay className="h-4 w-4" />
                    <span>{t.hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <Link
                    href="/download"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:bg-elevated"
                  >
                    <Download className="h-4 w-4 text-accent" />
                    <span>{t.hero.secondaryCta}</span>
                  </Link>
                </div>

                {/* Neutral Player Compliance Notice */}
                <div className="rounded-xl border border-white/[0.08] bg-surface/90 p-3.5 text-xs leading-relaxed text-muted">
                  <div className="flex items-start gap-2.5">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <p>{t.hero.disclaimer}</p>
                  </div>
                </div>
              </div>

              {/* Real Smart TV Frame with Live Tab Switcher */}
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-2xl border border-white/12 bg-[#04060A] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
                  <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-mono text-muted">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      VISTUNO TV • {activeScreen.label}
                    </span>
                    <span>16:9 • 120fps D-Pad</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxSrc({ src: activeScreen.src, caption: activeScreen.caption })}
                    className="group relative block w-full aspect-video overflow-hidden rounded-xl border border-white/10 bg-ground cursor-zoom-in"
                  >
                    <img
                      src={activeScreen.src}
                      alt={activeScreen.label}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-md bg-ground/85 px-2.5 py-1 text-[11px] font-medium text-ink opacity-90 backdrop-blur">
                      Ampliar captura
                    </span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {t.screens.tabs.map((tab, idx) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          activeScreenIdx === idx
                            ? 'bg-accent text-accent-ink'
                            : 'border border-white/10 bg-surface text-muted hover:text-ink'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted">{activeScreen.caption}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* COMPATIBILITY STRIP                                              */}
        {/* ================================================================ */}
        <section className="border-b border-white/[0.06] bg-surface/50">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 text-xs font-mono text-muted">
            {['Android TV', 'Google TV', 'Fire TV', 'Web / PC', 'Xtream Codes API', 'M3U / M3U8', 'EPG XMLTV 24h', 'Multi-TV D-Pad'].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent/80" />
                  {item}
                </span>
              )
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* FEATURES — 4 Deep Engineering Pillars                            */}
        {/* ================================================================ */}
        <section id="recursos" className="mx-auto max-w-6xl px-5 py-20">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {t.features.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
              {t.features.title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.features.items.map((feat, idx) => {
              const Icon = featureIcons[idx] ?? Sparkles;
              return (
                <article
                  key={feat.title}
                  className="rounded-2xl border border-white/[0.08] bg-surface p-6 transition hover:border-white/15"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-muted">{feat.tag}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{feat.body}</p>
                </article>
              );
            })}
          </div>

          {/* VISTUNO KIDS Dedicated Banner Highlight */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-surface">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="p-7 lg:col-span-5 space-y-4">
                <img
                  src="/brand/vistuno-kids-logo.png"
                  alt="VISTUNO KIDS"
                  className="h-10 w-auto object-contain"
                />
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                  Um ambiente separado e seguro pensado para as crianças
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  4 mundos ilustrados (Reino nas Nuvens, Floresta Mágica, Galáxia Estrelada e Oceano de Coral),
                  Sessão de Desenhos Bíblicos, 3 níveis de filtro infantil, histórico 100% isolado dos adultos e
                  saída protegida por PIN de 4 dígitos.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-ink/80">
                  <span className="rounded-md border border-white/10 bg-elevated px-2.5 py-1">PIN na Saída</span>
                  <span className="rounded-md border border-white/10 bg-elevated px-2.5 py-1">Memória Isolada</span>
                  <span className="rounded-md border border-white/10 bg-elevated px-2.5 py-1">Filtro em 3 Níveis</span>
                </div>
              </div>
              <div className="lg:col-span-7">
                <img
                  src="/screenshots/kids-promo.jpg"
                  alt="VISTUNO KIDS Ambiente Infantil"
                  className="h-full w-full object-cover aspect-video"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* REAL SCREENSHOTS GALLERY                                         */}
        {/* ================================================================ */}
        <section id="capturas" className="border-y border-white/[0.06] bg-surface/35">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {t.screens.label}
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
                {t.screens.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {t.screens.tabs.map((shot) => (
                <figure
                  key={shot.id}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxSrc({ src: shot.src, caption: shot.caption })}
                    className="group block w-full aspect-video overflow-hidden bg-ground cursor-zoom-in"
                  >
                    <img
                      src={shot.src}
                      alt={shot.label}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="flex items-start justify-between gap-4 p-4">
                    <div>
                      <p className="font-display text-sm font-bold text-ink">{shot.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{shot.caption}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* SETUP GUIDE + SUPPORTED FORMATS (TiviMate / XCIPTV Clarity)      */}
        {/* ================================================================ */}
        <section id="configurar" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {t.setup.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">
                {t.setup.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted">{t.setup.subtitle}</p>

              {/* Downloader Code / Latest Build Card */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-surface p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink">Android TV / Fire TV</span>
                  <span className="font-mono text-accent">v{latestAndroid?.version || config.app_version}</span>
                </div>
                {config.downloader_code ? (
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-ground px-3.5 py-2.5">
                    <div>
                      <p className="text-[11px] text-muted">Código AFTVnews Downloader</p>
                      <p className="font-mono text-lg font-bold tracking-wider text-ink">
                        {config.downloader_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyDownloader}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-elevated px-3 py-1.5 text-xs font-semibold text-ink hover:bg-white/15 cursor-pointer"
                    >
                      {copiedCode ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedCode ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-muted">
                    Use o Web App imediatamente no navegador ou cadastre-se na lista de espera abaixo para receber o
                    APK assinado de lançamento para Android TV e Google TV.
                  </p>
                )}
                <Link
                  href="/download"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  <span>Ver página de Downloads e Changelogs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {t.setup.steps.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-surface p-5"
                >
                  <span className="font-mono text-sm font-bold text-accent">{step.num}</span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.desc}</p>
                  </div>
                </div>
              ))}

              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-surface">
                <div className="border-b border-white/[0.06] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted">
                  Compatibilidade Técnica
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {SUPPORTED_FORMATS.map((row) => (
                    <div
                      key={row.group}
                      className="grid grid-cols-1 gap-1 px-5 py-3 text-xs sm:grid-cols-12"
                    >
                      <span className="font-semibold text-ink sm:col-span-4">{row.group}</span>
                      <span className="font-mono text-muted sm:col-span-8">{row.values}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACCESS MODES MATRIX (ZERO BILLING — GOOGLE PLAY / APPLE READY)   */}
        {/* ================================================================ */}
        <section id="modos" className="border-y border-white/[0.06] bg-surface/35">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {t.modes.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
                {t.modes.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted">{t.modes.subtitle}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  id: 'guest',
                  badge: 'Sem cadastro',
                  name: 'Visitante (Sem Conta)',
                  desc: 'Teste o reprodutor imediatamente, 100% local e sem precisar criar conta.',
                  highlighted: false,
                  items: [
                    'Aceite de Termos & Zero Anúncios',
                    '1 lista conectada (M3U ou Xtream)',
                    'Player Cinema completo + Buffer',
                    '1 perfil local + TV ao Vivo & EPG 24h',
                    'Navegação D-Pad padrão',
                  ],
                  ctaType: 'web' as const,
                },
                {
                  id: 'trial',
                  badge: `${config.trial_days} dias completos • Grátis`,
                  name: 'Conta Gratuita (Avaliação)',
                  desc: 'Todos os recursos liberados gratuitamente por 5 dias — sem cartão de crédito.',
                  highlighted: true,
                  items: [
                    'Playlists ilimitadas + até 3 perfis isolados',
                    'VISTUNO KIDS completo (4 mundos + PIN + pastas)',
                    'Multi-Tela simultânea (2 a 4 canais ao vivo)',
                    'Todos os temas + Editor de Cores Personalizado',
                    'Remapeamento Multi-TV + Clique e Segure + 2FA',
                  ],
                  ctaType: 'account' as const,
                },
                {
                  id: 'limited',
                  badge: 'Pós-5 dias • Sempre útil',
                  name: 'Gratuito Limitado',
                  desc: 'Mesmo após o período de avaliação, o player continua funcional e sem anúncios.',
                  highlighted: false,
                  items: [
                    'Zero anúncios permanentes',
                    '1 lista conectada + 1 perfil isolado',
                    'Player interno completo (Qualidade, Áudio, Legendas, Buffer)',
                    'TV ao Vivo + Guia EPG 24h (sem Multi-Tela)',
                    'VISTUNO KIDS básico (1 mundo) + 3 temas prontos',
                  ],
                  ctaType: 'web' as const,
                },
              ].map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    tier.highlighted
                      ? 'border-accent/50 bg-elevated/80 shadow-[0_0_0_1px_rgba(20,227,194,0.2)]'
                      : 'border-white/[0.08] bg-surface'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        tier.highlighted
                          ? 'bg-accent/15 text-accent'
                          : 'border border-white/10 bg-ground text-muted'
                      }`}
                    >
                      {tier.badge}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{tier.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{tier.desc}</p>

                    <ul className="mt-6 space-y-2.5 text-xs text-ink/90">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    {tier.ctaType === 'web' ? (
                      <a
                        href={config.web_app_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-ground px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-white/10"
                      >
                        <span>{t.modes.ctaWeb}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href="/conta"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-accent-ink transition hover:brightness-105"
                      >
                        <span>{t.modes.ctaAccount}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-muted">{t.modes.freeNotice}</p>
          </div>
        </section>

        {/* ================================================================ */}
        {/* FAQ + CONTACT / WAITLIST / DMCA (SAVES TO SUPABASE)              */}
        {/* ================================================================ */}
        <section id="contato" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* FAQ */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  {t.faq.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl">
                  {t.faq.title}
                </h2>
              </div>

              <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-surface">
                {t.faq.items.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs leading-relaxed text-muted">{item.a}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact / Waitlist / DMCA Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  {t.contact.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">
                  {t.contact.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{t.contact.subtitle}</p>

                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                  {/* Anti-spam honeypot */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-ink">
                        {t.contact.name}
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                        placeholder="Alex Silva"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-ink">
                        {t.contact.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                        placeholder="voce@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-ink">
                      {t.contact.category}
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) =>
                        setFormCategory(
                          e.target.value as 'waitlist' | 'support' | 'dmca' | 'partnership'
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      <option value="waitlist">{t.contact.categories.waitlist}</option>
                      <option value="support">{t.contact.categories.support}</option>
                      <option value="dmca">{t.contact.categories.dmca}</option>
                      <option value="partnership">{t.contact.categories.partnership}</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-ink">
                      {t.contact.message}
                    </label>
                    <textarea
                      required
                      minLength={10}
                      rows={4}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      placeholder="Conte o modelo da sua TV ou como podemos ajudar..."
                    />
                  </div>

                  {submitState && (
                    <div
                      className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                        submitState.ok
                          ? 'border-accent/35 bg-accent/10 text-accent'
                          : 'border-danger/40 bg-danger/10 text-rose-300'
                      }`}
                    >
                      {submitState.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-ink transition hover:brightness-105 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? t.contact.sending : t.contact.send}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} supportEmail={config.support_email} />

      {/* Crisp Fullscreen Lightbox */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Fechar imagem"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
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
