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
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade do VISTUNO em conformidade com LGPD, GDPR e Google Play Data Safety: zero anúncios, processamento local de playlists e exclusão definitiva de dados.',
  alternates: {
    canonical: `${SITE_URL}/privacidade`,
  },
};

const SECTIONS = [
  { id: 'principios', title: '1. Princípios de Privacidade' },
  { id: 'dados-locais', title: '2. Dados Locais no Dispositivo' },
  { id: 'dados-conta', title: '3. Dados de Conta Opcional' },
  { id: 'servicos-conectados', title: '4. Serviços Conectados por Você' },
  { id: 'criancas', title: '5. Privacidade de Menores' },
  { id: 'data-safety', title: '6. Segurança de Dados (Google Play)' },
  { id: 'direitos', title: '7. Seus Direitos e Exclusão' },
];

export default async function PrivacyPage() {
  const { config } = await getPublicSiteData();

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollRevealObserver />
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-5 pt-16 pb-24">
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
              <span className="v-hero-line block">Política de Privacidade</span>
            </span>
          </h1>
          <p className="v-hero-fade font-mono text-xs text-muted">
            LGPD (Lei 13.709/2018) · GDPR · Zero anúncios · Versão 1.0
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Table of Contents */}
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
                <Link href="/termos" className="v-link-underline block w-fit text-muted hover:text-ink">
                  Termos de Uso →
                </Link>
                <Link href="/excluir-conta" className="v-link-underline block w-fit text-accent">
                  Excluir conta e dados →
                </Link>
              </div>
            </nav>
          </aside>

          <article className="lg:col-span-8 divide-y divide-white/[0.07] text-sm leading-relaxed text-muted">
            <section id="principios" className="v-reveal pb-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                1. Princípios de Privacidade
              </h2>
              <p>
                O <strong className="text-ink">VISTUNO</strong> foi desenhado com coleta mínima de dados.
                Não exibimos anúncios de terceiros, não utilizamos rastreadores publicitários, não
                vendemos dados pessoais e não monitoramos o que você reproduz no aplicativo.
              </p>
            </section>

            <section id="dados-locais" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                2. Dados que Permanecem Apenas no Seu Dispositivo
              </h2>
              <p>
                URLs M3U/M3U8, credenciais Xtream Codes, cache local do guia EPG 24h, favoritos,
                histórico de reprodução, perfis locais (incluindo VISTUNO KIDS), remapeamento de
                controle remoto e PIN parental ficam armazenados exclusivamente no armazenamento local
                do seu aparelho.
              </p>
            </section>

            <section id="dados-conta" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                3. Dados Coletados Quando Você Cria uma Conta Opcional
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-ink">Identificação e Autenticação:</strong> e-mail, nome de
                  usuário opcional, hash criptográfico da senha e fator de verificação em dois fatores
                  (2FA/TOTP).
                </li>
                <li>
                  <strong className="text-ink">Situação Cadastral e Dispositivos:</strong> status do
                  período de avaliação gratuita de {config.trial_days} dias, limite de telas e
                  identificadores técnicos de dispositivos vinculados para segurança contra acesso não
                  autorizado.
                </li>
                <li>
                  <strong className="text-ink">Mensagens de Suporte / DMCA:</strong> nome, e-mail e
                  conteúdo enviados voluntariamente por meio do formulário de contato.
                </li>
              </ul>
            </section>

            <section id="servicos-conectados" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                4. Serviços Externos Conectados pelo Usuário
              </h2>
              <p>
                Quando você adiciona uma playlist ou guia EPG, o reprodutor conecta-se diretamente ao
                servidor escolhido por você. Esses serviços são independentes do VISTUNO, recebem seu
                endereço IP e credenciais fornecidas por você e seguem suas próprias políticas de
                privacidade.
              </p>
            </section>

            <section id="criancas" className="v-reveal py-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                5. Privacidade de Crianças e Adolescentes
              </h2>
              <p>
                A criação de contas destina-se a maiores de 18 anos (ou maiores de 13 anos com
                autorização dos responsáveis). Não coletamos intencionalmente dados pessoais de menores
                de 13 anos. O ambiente VISTUNO KIDS opera localmente com memória isolada e sem telemetria.
              </p>
            </section>

            <section id="data-safety" className="v-reveal py-8 space-y-4 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                6. Declaração de Segurança de Dados (Google Play Data Safety)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 font-mono text-muted">
                      <th className="py-3 pr-3 font-normal">Categoria</th>
                      <th className="py-3 px-3 font-normal">Sem conta</th>
                      <th className="py-3 px-3 font-normal">Com conta</th>
                      <th className="py-3 px-3 font-normal">Terceiros</th>
                      <th className="py-3 pl-3 font-normal">Trânsito</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    <tr>
                      <td className="py-3 pr-3 font-medium text-ink">E-mail / ID / 2FA</td>
                      <td className="py-3 px-3">Não</td>
                      <td className="py-3 px-3 text-ink">Sim (autenticação)</td>
                      <td className="py-3 px-3">Não</td>
                      <td className="py-3 pl-3 font-mono">HTTPS / TLS</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-3 font-medium text-ink">Playlists / Histórico / Favoritos</td>
                      <td className="py-3 px-3">Local</td>
                      <td className="py-3 px-3">Local</td>
                      <td className="py-3 px-3">Não</td>
                      <td className="py-3 pl-3 font-mono">HTTPS / TLS</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-3 font-medium text-ink">Localização / Contatos / Anúncios</td>
                      <td className="py-3 px-3">Não</td>
                      <td className="py-3 px-3">Não</td>
                      <td className="py-3 px-3">Não</td>
                      <td className="py-3 pl-3 font-mono">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="direitos" className="v-reveal pt-8 space-y-3 scroll-mt-24">
              <h2 className="font-display text-lg font-semibold text-ink">
                7. Seus Direitos e Exclusão Definitiva (LGPD / GDPR)
              </h2>
              <p>
                Você tem direito de acessar, corrigir ou excluir permanentemente sua conta e dados
                associados a qualquer momento pela{' '}
                <Link href="/conta" className="text-ink underline underline-offset-4 hover:text-accent">
                  Central do Usuário (/conta)
                </Link>{' '}
                ou diretamente pela página oficial de{' '}
                <Link href="/excluir-conta" className="text-accent underline underline-offset-4">
                  Exclusão de Conta (/excluir-conta)
                </Link>
                .
              </p>
            </section>
          </article>
        </div>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
