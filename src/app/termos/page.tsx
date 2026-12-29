import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ScrollRevealObserver } from '@/components/ScrollRevealObserver';

export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de Uso oficiais do VISTUNO: natureza de reprodutor neutro, responsabilidade exclusiva do usuário pelas playlists, proteção de direitos autorais (DMCA) e licenciamento.',
  alternates: {
    canonical: `${SITE_URL}/termos`,
  },
};

const SECTIONS = [
  { id: 'natureza', title: '1. Natureza do Aplicativo' },
  { id: 'responsabilidade', title: '2. Responsabilidade pelo Conteúdo' },
  { id: 'terceiros', title: '3. Ausência de Vínculo com Provedores' },
  { id: 'licenca', title: '4. Licença e Modos de Uso' },
  { id: 'parental', title: '5. Modo Infantil e Controle Parental' },
  { id: 'dmca', title: '6. Direitos Autorais (DMCA)' },
  { id: 'garantias', title: '7. Garantias e Limitação de Responsabilidade' },
  { id: 'vigencia', title: '8. Alterações e Encerramento' },
];

export default async function TermsPage() {
  const { config } = await getPublicSiteData();

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <ScrollRevealObserver />
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-5 pt-12 sm:pt-16 pb-24">
        <div className="space-y-4 border-b border-white/[0.08] pb-10">
          <Link
            href="/"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Início</span>
          </Link>

          <h1
            className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.05]"
            style={{ fontSize: 'clamp(2rem, 4.4vw, 3.4rem)' }}
          >
            <span className="block overflow-hidden">
              <span className="v-hero-line block">Termos de Uso</span>
            </span>
          </h1>
          <p className="v-hero-fade font-mono text-xs text-muted">
            VISTUNO Media Player · Versão 1.0 · Vigência imediata ao utilizar o aplicativo
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4">
            <nav className="sticky top-24 space-y-2.5 text-xs text-muted">
              <p className="font-mono text-[11px] text-ink/70 pb-1">Índice</p>
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="v-link-underline block w-fit py-0.5 hover:text-ink transition"
                >
                  {s.title}
                </a>
              ))}
              <div className="pt-4 border-t border-white/[0.06] space-y-2">
                <Link href="/privacidade" className="v-link-underline block w-fit text-accent">
                  Política de Privacidade →
                </Link>
                <Link href="/excluir-conta" className="v-link-underline block w-fit text-muted hover:text-ink">
                  Exclusão de conta e dados →
                </Link>
              </div>
            </nav>
          </aside>

          {/* Main Legal Text */}
          <article className="lg:col-span-8 divide-y divide-white/[0.07] text-sm leading-relaxed text-muted">
            <section id="natureza" className="v-reveal pb-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                1. Natureza do Aplicativo (Reprodutor Neutro)
              </h2>
              <p>
                O <strong className="text-ink">VISTUNO</strong> é estritamente um reprodutor de mídia
                independente e livre de anúncios. O aplicativo não fornece, não hospeda, não
                distribui, não recomenda e não comercializa canais de TV, filmes, séries, eventos
                esportivos ou playlists IPTV.
              </p>
              <p>
                Para reproduzir qualquer mídia, o usuário deve adicionar suas próprias listas de
                reprodução (formatos M3U, M3U8, M3U Plus ou API Xtream Codes) ou fontes de mídia
                locais. Qualquer conta criada ou licença futura refere-se exclusivamente aos recursos
                técnicos do software reprodutor.
              </p>
            </section>

            <section id="responsabilidade" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                2. Responsabilidade Exclusiva pelo Conteúdo
              </h2>
              <p>
                Você é o único e exclusivo responsável por toda URL, playlist, guia EPG ou arquivo
                adicionado ao VISTUNO. Ao utilizar o reprodutor, você declara ser titular ou possuir
                as autorizações legais necessárias para reproduzir o material inserido e compromete-se
                a cumprir a legislação local e internacional de direitos autorais.
              </p>
              <p>
                É expressamente proibido utilizar o VISTUNO para retransmissão pública, distribuição
                comercial não autorizada ou reprodução de obras protegidas sem autorização do titular.
              </p>
            </section>

            <section id="terceiros" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                3. Ausência de Vínculo com Provedores de Terceiros
              </h2>
              <p>
                O VISTUNO não possui qualquer vínculo societário, comercial ou técnico com servidores
                Xtream Codes, fornecedores de playlists M3U ou provedores de guia EPG conectados pelo
                usuário. A estabilidade do sinal, resolução real (SD, HD, Full HD ou 4K), disponibilidade
                de legendas/áudio e veracidade dos metadados dependem exclusivamente da fonte externa e
                da conexão de internet do usuário.
              </p>
            </section>

            <section id="licenca" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                4. Licença de Uso, Conta Opcional e Período de Avaliação
              </h2>
              <p>
                Concedemos uma licença pessoal, não transferível e revogável para utilizar o VISTUNO em
                dispositivos de sua propriedade. Não é permitido descompilar, realizar engenharia reversa,
                revender contas ou adulterar mecanismos de validação de sessão.
              </p>
              <p>
                O uso básico do aplicativo não exige cadastro (modo visitante com 1 playlist e 1 perfil).
                Ao optar por criar uma conta gratuita na{' '}
                <Link href="/conta" className="text-ink underline underline-offset-4 hover:text-accent">
                  Central do Usuário
                </Link>
                , o aplicativo disponibiliza {config.trial_days} dias completos de avaliação sem
                cobrança. Após esse período, a conta mantém acesso contínuo ao modo gratuito limitado,
                sempre sem anúncios.
              </p>
            </section>

            <section id="parental" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                5. Modo Infantil (VISTUNO KIDS) e Controle Parental
              </h2>
              <p>
                O VISTUNO oferece ferramentas auxiliares de controle parental por PIN de 4 dígitos,
                bloqueio manual de categorias e filtragem infantil em 3 níveis. Como listas externas
                frequentemente não fornecem classificação indicativa padronizada em seus metadados, o
                filtro atua por heurística e não substitui a supervisão dos pais ou responsáveis.
              </p>
            </section>

            <section id="dmca" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                6. Notificações de Direitos Autorais (DMCA)
              </h2>
              <p>
                O VISTUNO não hospeda, não armazena e não transmite conteúdo audiovisual em servidores
                próprios. Titulares de direitos autorais que desejem registrar uma notificação formal
                podem utilizar o formulário DMCA na{' '}
                <Link href="/#modos" className="text-ink underline underline-offset-4 hover:text-accent">
                  página inicial
                </Link>
                {config.support_email ? (
                  <>
                    {' '}
                    ou enviar para{' '}
                    <a
                      href={`mailto:${config.support_email}`}
                      className="text-ink underline underline-offset-4 hover:text-accent"
                    >
                      {config.support_email}
                    </a>
                  </>
                ) : null}
                . Cooperamos de boa-fé com notificações válidas e podemos suspender contas que violem
                estes Termos.
              </p>
            </section>

            <section id="garantias" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                7. Isenção de Garantias e Limitação de Responsabilidade
              </h2>
              <p>
                O software é fornecido &ldquo;no estado em que se encontra&rdquo; (&ldquo;as is&rdquo;),
                sem garantia de disponibilidade ininterrupta ou compatibilidade universal com todos os
                codecs ou servidores de terceiros. Nada nestes Termos limita direitos irrenunciáveis
                previstos no Código de Defesa do Consumidor (CDC) ou em legislação obrigatória local.
              </p>
            </section>

            <section id="vigencia" className="v-reveal pt-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                8. Alterações e Encerramento
              </h2>
              <p>
                Você pode interromper o uso do aplicativo e solicitar a exclusão definitiva da sua conta
                a qualquer momento em{' '}
                <Link href="/excluir-conta" className="text-ink underline underline-offset-4 hover:text-accent">
                  /excluir-conta
                </Link>
                . Atualizações relevantes nestes Termos serão publicadas nesta página com indicação de
                versão.
              </p>
            </section>
          </article>
        </div>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
