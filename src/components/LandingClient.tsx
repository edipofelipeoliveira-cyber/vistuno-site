'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Copy, Download, Send, X } from 'lucide-react';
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
  'Zero Anúncios',
  'Sem Conteúdo Incluso',
];

const USAGE_STEPS = [
  {
    num: '01',
    title: 'Abrir ou instalar o reprodutor',
    body: 'Acesse o Web App diretamente pelo navegador ou baixe o APK oficial para Android TV, Google TV ou Fire TV na página de Downloads.',
  },
  {
    num: '02',
    title: 'Conectar sua própria lista',
    body: 'Insira uma URL M3U/M3U8, arquivo local ou credenciais Xtream Codes de sua titularidade. O VISTUNO não fornece nem hospeda listas.',
  },
  {
    num: '03',
    title: 'Organizar e reproduzir',
    body: 'Navegue pelo controle remoto, consulte o guia EPG 24h, ajuste o buffer antitravamento e separe perfis ou controle parental por PIN.',
  },
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Reprodutor neutro e local',
    body: 'Lê listas M3U, M3U8 e API Xtream Codes diretamente a partir do seu aparelho. Playlists, histórico e favoritos permanecem armazenados localmente.',
  },
  {
    num: '02',
    title: 'Player interno com controle de buffer',
    body: 'Linha do tempo interativa, seleção de qualidade, faixas e saída de áudio, legendas, proporção de tela, 5 perfis de buffer (6s a 120s) e opção de player externo.',
  },
  {
    num: '03',
    title: 'Controle remoto Multi-TV',
    body: 'Navegação D-Pad em 120fps compatível com Android TV, Google TV, Fire TV, Mi Box, Samsung e LG, com remapeamento de botões e menu rápido ao segurar OK.',
  },
  {
    num: '04',
    title: 'EPG 24h, Perfis e Controle Parental',
    body: 'Guia de programação com atualização diária automática, agrupamento de sinais (4K/FHD/HD/SD), Multi-Tela e espaço infantil com PIN de 4 dígitos.',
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
      <ScrollRevealObserver />
      <SiteHeader locale={locale} onChangeLocale={setLocale} webAppUrl={config.web_app_url} />

      <main className="flex-1">
        {/* ================================================================ */}
        {/* 1. FACTUAL UTILITY HERO + REAL TV INTERFACE STAGE                */}
        {/* ================================================================ */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="v-cinema-glow pointer-events-none absolute left-1/2 top-[42%] h-[320px] w-[680px] max-w-[90vw] rounded-full bg-accent/[0.08] blur-[120px]"
          />

          <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-20 md:pt-28 md:pb-24">
            <div className="mx-auto max-w-3xl text-center">
              <h1
                className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.04]"
                style={{ fontSize: 'clamp(2.3rem, 5.6vw, 4.4rem)' }}
              >
                <span className="block overflow-hidden">
                  <span className="v-hero-line block">VISTUNO</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="v-hero-line-delay block text-ink/70">
                    Reprodutor de mídia para suas playlists.
                  </span>
                </span>
              </h1>

              <p className="v-hero-fade mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
                Aplicativo reprodutor gratuito e sem anúncios para organizar listas M3U, M3U8 e
                Xtream Codes em Android TV, Google TV, Fire TV e navegador.
              </p>

              <div className="v-hero-actions mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={config.web_app_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition duration-200 hover:brightness-105"
                >
                  <span>Abrir Web App</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <Link
                  href="/download"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-surface/80 px-6 py-3 text-sm font-medium text-ink transition duration-200 hover:border-white/25 hover:bg-elevated"
                >
                  <Download className="h-4 w-4 text-muted" />
                  <span>Downloads (v{config.app_version})</span>
                </Link>
              </div>

              <p className="v-hero-actions mx-auto mt-5 max-w-xl text-xs leading-relaxed text-muted/85">
                Aviso importante: o VISTUNO é exclusivamente um reprodutor de mídia. Não fornece, não
                hospeda e não comercializa canais de TV, filmes, séries ou playlists IPTV.
              </p>
            </div>

            {/* Real 16:9 Interface Stage */}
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
        {/* 2. QUIET FORMATS & PLATFORMS MARQUEE                             */}
        {/* ================================================================ */}
        <section className="v-hairline-glow border-y border-white/[0.06] py-4">
          <div className="v-marquee-mask overflow-hidden">
            <div className="v-marquee-track gap-10 pr-10 font-mono text-xs text-muted">
              {[...FORMAT_MARQUEE, ...FORMAT_MARQUEE].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-10 shrink-0">
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. FACTUAL USAGE GUIDE + TECHNICAL CAPABILITIES                  */}
        {/* ================================================================ */}
        <section id="recursos" className="mx-auto max-w-5xl px-5 py-24 md:py-28 space-y-24">
          {/* Como usar */}
          <div>
            <div className="v-reveal max-w-xl">
              <h2
                className="font-display font-bold tracking-[-0.035em] text-ink leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)' }}
              >
                Como utilizar o reprodutor
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.07] pt-10 md:grid-cols-3">
              {USAGE_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className="v-reveal space-y-3"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <span className="font-mono text-xs text-accent">{step.num}</span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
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
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)' }}
              >
                Recursos do aplicativo
              </h2>
            </div>

            <div className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.num}
                  className="v-reveal v-spec-row grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                  style={{ transitionDelay: `${idx * 65}ms` }}
                >
                  <span className="font-mono text-xs text-muted md:col-span-1">{cap.num}</span>
                  <h3 className="v-spec-title font-display text-lg font-semibold tracking-[-0.02em] text-ink/95 md:col-span-5">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted md:col-span-6">{cap.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. ACCESS MODES + LEGAL DOCUMENTATION & USER CENTER DIRECTORY    */}
        {/* ================================================================ */}
        <section id="modos" className="v-hairline-glow border-t border-white/[0.06]">
          <div className="mx-auto max-w-5xl px-5 py-24 space-y-16">
            <div className="v-reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-lg space-y-2">
                <h2
                  className="font-display font-bold tracking-[-0.035em] text-ink leading-[1.08]"
                  style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)' }}
                >
                  Modos de uso (fase v1.0 gratuita)
                </h2>
                <p className="text-sm text-muted">
                  O uso do reprodutor não exige conta. Criar uma conta gratuita na Central do Usuário
                  habilita proteção 2FA e sincronização de limites.
                </p>
              </div>

              {config.downloader_code && (
                <button
                  type="button"
                  onClick={handleCopyDownloader}
                  className="inline-flex items-center gap-3 self-start rounded-full border border-white/10 bg-surface px-4 py-2 text-xs text-muted hover:border-white/25 hover:text-ink transition cursor-pointer"
                >
                  <span>Código Downloader</span>
                  <span className="font-mono font-semibold text-ink">{config.downloader_code}</span>
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>

            <div className="v-reveal overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-mono text-muted">
                    <th className="py-3 pr-4 font-normal">Item</th>
                    <th className="py-3 px-4 font-normal">Sem conta</th>
                    <th className="py-3 px-4 font-medium text-accent">Conta grátis ({config.trial_days} dias)</th>
                    <th className="py-3 pl-4 font-normal">Após {config.trial_days} dias</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                  {[
                    ['Anúncios', 'Nenhum', 'Nenhum', 'Nenhum'],
                    ['Playlists M3U / Xtream', '1 lista', 'Ilimitadas', '1 lista'],
                    ['Player interno + Buffer', 'Completo', 'Completo', 'Completo'],
                    ['Perfis locais isolados', '1 perfil', 'Até 3 perfis', '1 perfil'],
                    ['TV ao Vivo + EPG 24h', 'Sim', 'Sim + Multi-Tela', 'Sim'],
                    ['Espaço Infantil (PIN)', 'Com conta', 'Completo (4 cenários)', 'Básico (1 cenário)'],
                  ].map(([feat, guest, trial, limited]) => (
                    <tr key={feat} className="transition hover:bg-white/[0.02]">
                      <td className="py-3.5 pr-4 font-medium text-ink">{feat}</td>
                      <td className="py-3.5 px-4 text-muted">{guest}</td>
                      <td className="py-3.5 px-4 text-ink">{trial}</td>
                      <td className="py-3.5 pl-4 text-muted">{limited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Direct Utility Directory: Legal, Downloads, User Center */}
            <div className="v-reveal grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-12 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { href: '/download', title: 'Downloads & APK', desc: 'Web App, Android TV, SHA-256 e histórico.' },
                { href: '/conta', title: 'Central do Usuário', desc: 'Situação cadastral, 2FA, senha e dispositivos.' },
                { href: '/termos', title: 'Termos de Uso', desc: 'Regras de uso do reprodutor e DMCA.' },
                { href: '/privacidade', title: 'Privacidade', desc: 'LGPD, GDPR, Data Safety e exclusão de dados.' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="v-row-lift group rounded-xl border border-white/[0.08] bg-surface/60 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between text-sm font-display font-semibold text-ink">
                      <span>{item.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent" />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                  </div>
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
            <div className="border-t border-white/10 px-5 py-3 text-xs text-muted">
              {lightboxSrc.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
