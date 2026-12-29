'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Check, Copy, Download, Send, X } from 'lucide-react';
import { COPY, detectBrowserLocale, SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';
import type { Plan, Release, SiteConfig } from '@/lib/types';
import { createVistunoBrowserClient } from '@/lib/supabase/client';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ScrollRevealObserver } from './ScrollRevealObserver';

interface LandingClientProps {
  config: SiteConfig;
  plans: Plan[];
  releases: Release[];
}

const DEMO_SCREENS = [
  {
    id: 'home',
    label: 'Início',
    src: '/screenshots/vistuno-home-demo.jpg',
    caption: 'Tela inicial limpa em 16:9 com barra flutuante minimalista e foco D-Pad em destaque.',
  },
  {
    id: 'player',
    label: 'Player & Buffer',
    src: '/screenshots/vistuno-player-demo.jpg',
    caption: 'Player sem poluição no topo: controles centralizados, qualidade, áudio, legendas e 5 níveis de buffer.',
  },
  {
    id: 'epg',
    label: 'TV ao Vivo & EPG',
    src: '/screenshots/vistuno-epg-demo.jpg',
    caption: 'Guia de programação EPG 24h automático, agrupamento de sinais e visualização direta.',
  },
  {
    id: 'kids',
    label: 'Espaço Infantil',
    src: '/screenshots/vistuno-kids-demo.jpg',
    caption: 'Ambiente infantil separado com cenários próprios, filtros em 3 níveis e saída travada por PIN.',
  },
];

const FORMAT_MARQUEE = [
  'Android TV',
  'Google TV',
  'Fire TV',
  'Web App',
  'M3U / M3U8',
  'Xtream Codes API',
  'EPG XMLTV 24h',
  'HLS & MPEG-TS',
  'Buffer 6s–120s',
  'D-Pad Multi-TV',
  'Temas Editáveis',
  'Zero Anúncios',
];

const USAGE_STEPS = [
  {
    num: '01',
    title: 'Abrir no navegador ou instalar na TV',
    body: 'Acesse o Web App imediatamente ou instale o APK oficial na Android TV, Google TV ou Fire TV sem precisar criar conta.',
  },
  {
    num: '02',
    title: 'Conectar sua própria playlist',
    body: 'Informe uma URL M3U/M3U8, arquivo local ou credenciais Xtream Codes de sua responsabilidade. O VISTUNO não inclui listas.',
  },
  {
    num: '03',
    title: 'Ajustar do seu jeito e reproduzir',
    body: 'Personalize cores, barra de menu, tamanho das capas e perfil de buffer, navegando de forma direta pelo controle remoto.',
  },
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Visual prático, limpo e direto ao ponto',
    body: 'Interface desenhada para eliminar poluição na tela da TV. Abra o aplicativo, acesse suas categorias e dê play em segundos, sem banners ou anúncios.',
  },
  {
    num: '02',
    title: 'Edição e personalização completa da interface',
    body: 'Escolha temas prontos ou defina cores próprias de destaque e fundo, alterne a barra flutuante entre topo e lateral, ajuste o tamanho das capas (P/M/G), animações e sons de navegação.',
  },
  {
    num: '03',
    title: 'Controle remoto Multi-TV, Clique Longo e Remapeamento',
    body: 'Navegação D-Pad em 120fps compatível com Android TV, Google TV, Fire TV, Mi Box, Samsung e LG. Segure OK por 3s em qualquer item para ações rápidas e remapeie qualquer botão.',
  },
  {
    num: '04',
    title: 'Player interno com Buffer, EPG 24h e Perfis Isolados',
    body: '5 perfis de buffer antitravamento (6s a 120s), troca de áudio, legendas e player externo. Guia EPG com cache diário automático, Multi-Tela e até 3 perfis independentes com PIN parental.',
  },
];

export function LandingClient({ config }: LandingClientProps) {
  const [locale, setLocale] = useState<Locale>('pt-BR');
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Quiet Contact / Support / DMCA drawer
  const [showContact, setShowContact] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCategory, setFormCategory] = useState<'support' | 'waitlist' | 'dmca' | 'partnership'>('support');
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

  const t = COPY[locale];
  const activeScreen = DEMO_SCREENS[activeScreenIdx] ?? DEMO_SCREENS[0];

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
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <ScrollRevealObserver />
      <SiteHeader locale={locale} onChangeLocale={setLocale} webAppUrl={config.web_app_url} />

      <main className="flex-1 w-full max-w-full">
        {/* ================================================================ */}
        {/* 1. FACTUAL UTILITY HERO + ILLUSTRATIVE 16:9 TV INTERFACE STAGE   */}
        {/* ================================================================ */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="v-cinema-glow pointer-events-none absolute left-1/2 top-[38%] h-[260px] w-[520px] max-w-[90vw] rounded-full bg-accent/[0.07] blur-[110px]"
          />

          <div className="relative mx-auto max-w-5xl px-4 sm:px-5 pt-14 pb-16 sm:pt-20 sm:pb-20 md:pt-24 md:pb-24">
            <div className="mx-auto max-w-3xl text-center">
              <h1
                className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 5.4vw, 4.2rem)' }}
              >
                <span className="block overflow-hidden">
                  <span className="v-hero-line block">VISTUNO</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="v-hero-line-delay block text-ink/70">
                    Reprodutor de mídia prático e personalizável.
                  </span>
                </span>
              </h1>

              <p className="v-hero-fade mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-muted">
                Aplicativo reprodutor gratuito e sem anúncios para suas listas M3U, M3U8 e Xtream
                Codes em Android TV, Google TV, Fire TV e navegador.
              </p>

              <div className="v-hero-actions mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
                <a
                  href={config.web_app_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition duration-200 hover:brightness-105"
                >
                  <span>Abrir Web App</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-surface/80 px-6 py-3 text-sm font-medium text-ink transition duration-200 hover:border-white/25 hover:bg-elevated"
                >
                  <Download className="h-4 w-4 text-muted" />
                  <span>Downloads (v{config.app_version})</span>
                </Link>

                <Link
                  href="/guia"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-muted transition duration-200 hover:border-white/25 hover:text-ink"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Manual de Uso</span>
                </Link>
              </div>

              <p className="v-hero-actions mx-auto mt-5 max-w-xl text-[11px] sm:text-xs leading-relaxed text-muted/85">
                Aviso legal: o VISTUNO é exclusivamente um reprodutor de mídia. Não fornece, não
                hospeda e não comercializa canais de TV, filmes, séries ou playlists IPTV.
              </p>
            </div>

            {/* 16:9 Illustrative Real-Interface Stage (100% fictitious content) */}
            <div className="v-stage-enter mt-12 sm:mt-14">
              <div className="v-tv-bezel rounded-2xl sm:rounded-[20px] border border-white/10 bg-[#050608] p-1.5 sm:p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
                <button
                  type="button"
                  onClick={() => setLightboxSrc({ src: activeScreen.src, caption: activeScreen.caption })}
                  className="relative block w-full aspect-video overflow-hidden rounded-[11px] sm:rounded-[13px] bg-ground cursor-zoom-in"
                >
                  <img
                    key={activeScreen.id}
                    src={activeScreen.src}
                    alt={`${activeScreen.label} — interface ilustrativa VISTUNO`}
                    className="v-screen-swap h-full w-full object-cover"
                  />
                </button>
              </div>

              <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-x-5 gap-y-2 w-full sm:w-auto">
                  {DEMO_SCREENS.map((tab, idx) => {
                    const active = activeScreenIdx === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`relative pb-1.5 text-xs font-medium transition cursor-pointer text-center ${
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

                <p className="text-xs text-muted text-center sm:text-right max-w-md leading-relaxed">
                  {activeScreen.caption}
                </p>
              </div>

              <p className="mt-3 text-center text-[11px] text-muted/65">
                Imagens ilustrativas baseadas na interface real do VISTUNO com títulos e canais 100% fictícios.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. QUIET FORMATS & PLATFORMS MARQUEE                             */}
        {/* ================================================================ */}
        <section className="v-hairline-glow w-full max-w-full overflow-hidden border-y border-white/[0.06] py-3.5">
          <div className="v-marquee-mask w-full max-w-full overflow-hidden">
            <div className="v-marquee-track gap-8 pr-8 font-mono text-[11px] sm:text-xs text-muted">
              {[...FORMAT_MARQUEE, ...FORMAT_MARQUEE].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-8 shrink-0">
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. FACTUAL USAGE GUIDE + OBJECTIVE CAPABILITIES                  */}
        {/* ================================================================ */}
        <section id="recursos" className="mx-auto max-w-5xl px-4 sm:px-5 py-16 sm:py-24 space-y-16 sm:space-y-24">
          {/* Como usar */}
          <div>
            <div className="v-reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                className="font-display font-bold tracking-[-0.035em] text-ink leading-[1.08]"
                style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.5rem)' }}
              >
                Como utilizar o reprodutor
              </h2>
              <Link
                href="/guia"
                className="v-link-underline inline-flex items-center gap-1.5 text-xs font-medium text-accent self-start sm:self-auto"
              >
                <span>Ver manual completo e funções</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.07] pt-8 md:grid-cols-3">
              {USAGE_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className="v-reveal space-y-2.5"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                >
                  <span className="font-mono text-xs text-accent">{step.num}</span>
                  <h3 className="font-display text-base sm:text-lg font-semibold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Especificações do reprodutor */}
          <div>
            <div className="v-reveal max-w-xl">
              <h2
                className="font-display font-bold tracking-[-0.035em] text-ink leading-[1.08]"
                style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.5rem)' }}
              >
                O que o aplicativo oferece
              </h2>
            </div>

            <div className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.num}
                  className="v-reveal v-spec-row grid grid-cols-1 gap-2.5 py-6 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <span className="font-mono text-xs text-muted md:col-span-1">{cap.num}</span>
                  <h3 className="v-spec-title font-display text-base sm:text-lg font-semibold tracking-[-0.02em] text-ink/95 md:col-span-5">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted md:col-span-6">{cap.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. DIRECT UTILITY DIRECTORY & SUPPORT / DMCA                     */}
        {/* ================================================================ */}
        <section className="v-hairline-glow border-t border-white/[0.06]">
          <div className="mx-auto max-w-5xl px-4 sm:px-5 py-16 sm:py-20 space-y-12">
            {config.downloader_code && (
              <div className="v-reveal flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-surface/60 px-4 py-3.5">
                <div className="text-xs text-muted">
                  Instalação rápida na Android TV / Fire TV via app <span className="text-ink font-medium">Downloader</span>:
                </div>
                <button
                  type="button"
                  onClick={handleCopyDownloader}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-ground px-3.5 py-1.5 text-xs text-ink hover:border-accent/40 transition cursor-pointer"
                >
                  <span className="font-mono font-semibold text-accent">{config.downloader_code}</span>
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5 text-muted" />}
                </button>
              </div>
            )}

            {/* Direct Utility Directory */}
            <div className="v-reveal grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { href: '/guia', title: 'Manual & Funções', desc: 'Guia prático de listas, controle remoto, buffer e edição.' },
                { href: '/download', title: 'Downloads & APK', desc: 'Web App, Android TV, SHA-256 e histórico de versões.' },
                { href: '/conta', title: 'Central do Usuário', desc: 'Situação cadastral, 2FA, dispositivos e exclusão.' },
                { href: '/termos', title: 'Termos & Privacidade', desc: 'Regras de reprodutor neutro, DMCA e LGPD/GDPR.' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="v-row-lift group rounded-xl border border-white/[0.08] bg-surface/60 p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-center justify-between text-sm font-display font-semibold text-ink">
                    <span>{item.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent shrink-0" />
                  </div>
                  <p className="text-xs leading-relaxed text-muted">{item.desc}</p>
                </Link>
              ))}
            </div>

            {/* Quiet Support / DMCA Toggle */}
            <div className="v-reveal flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
              <p className="text-xs text-muted">
                Dúvidas técnicas, solicitação LGPD ou notificação de direitos autorais (DMCA)?
              </p>
              <button
                type="button"
                onClick={() => setShowContact((v) => !v)}
                className="rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-ink transition hover:border-white/25 hover:bg-surface cursor-pointer"
              >
                {showContact ? 'Fechar formulário' : 'Abrir contato / DMCA'}
              </button>
            </div>

            {showContact && (
              <form
                onSubmit={handleContactSubmit}
                className="v-screen-swap max-w-xl space-y-4 border-t border-white/[0.06] pt-6"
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
                    setFormCategory(e.target.value as 'support' | 'waitlist' | 'dmca' | 'partnership')
                  }
                  className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="support">{t.contact.categories.support}</option>
                  <option value="waitlist">{t.contact.categories.waitlist}</option>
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
            <div className="border-t border-white/10 px-4 sm:px-5 py-3 text-xs text-muted">
              {lightboxSrc.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
