import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

export default async function TermsPage() {
  const { config } = await getPublicSiteData();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader webAppUrl={config.web_app_url} compact />

      <main className="flex-1 mx-auto w-full max-w-3xl px-5 py-14 space-y-8">
        <div className="space-y-3 border-b border-white/[0.08] pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao início
          </Link>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Documento Legal</p>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">
            Termos de Uso — VISTUNO
          </h1>
          <p className="text-xs text-muted">Última atualização: Versão 1.0</p>
        </div>

        <article className="space-y-6 text-sm leading-relaxed text-muted">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">1. Natureza do Aplicativo (Reprodutor Neutro)</h2>
            <p>
              O <strong className="text-ink">VISTUNO</strong> é estritamente um reprodutor de mídia independente. O
              aplicativo não fornece, não hospeda, não distribui, não recomenda e não comercializa canais de TV,
              filmes, séries, transmissões ao vivo ou playlists IPTV. Para reproduzir qualquer mídia, o usuário deve
              adicionar suas próprias listas (M3U, M3U8 ou API Xtream Codes). Qualquer licença ou assinatura futura
              desbloqueia exclusivamente funcionalidades do software reprodutor.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">2. Responsabilidade Exclusiva pelo Conteúdo</h2>
            <p>
              Você é o único responsável por todo conteúdo, playlist, guia EPG ou URL inserido no VISTUNO. Ao utilizar
              o aplicativo, você declara possuir as devidas autorizações ou licenças legais para o material reproduzido
              e compromete-se a não utilizar o VISTUNO para transmissão, gravação ou distribuição não autorizada de
              obras protegidas por direitos autorais.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">3. Ausência de Vínculo com Provedores</h2>
            <p>
              O VISTUNO não possui qualquer relação comercial, societária ou técnica com provedores de listas IPTV,
              servidores Xtream Codes ou serviços de terceiros conectados pelo usuário. A disponibilidade, qualidade,
              classificação indicativa e veracidade dos metadados das listas dependem exclusivamente da fonte inserida
              pelo usuário.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">4. Licença de Uso, Avaliação e Planos</h2>
            <p>
              Concedemos uma licença pessoal, revogável e intransferível para uso do VISTUNO em dispositivos de sua
              propriedade. É vedada engenharia reversa, revenda de contas ou burla de mecanismos de autenticação.
              Quando o licenciamento comercial estiver ativo, novos usuários terão período de avaliação completa de{' '}
              {config.trial_days} dias, migrando após esse prazo para modo limitado sem anúncios caso não optem por
              uma licença anual ou vitalícia.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">5. Modo Infantil (VISTUNO KIDS) e Controle Parental</h2>
            <p>
              O VISTUNO KIDS e o Controle Parental oferecem camadas auxiliares de filtragem por palavras-chave, tags
              adultas e bloqueio de pastas com PIN. Contudo, como listas de terceiros podem não conter classificação
              indicativa padronizada, a supervisão dos pais ou responsáveis permanece indispensável.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">6. Notificações de Direitos Autorais (DMCA)</h2>
            <p>
              O VISTUNO não armazena nem retransmite mídia em servidores próprios. Caso algum titular de direitos
              autorais identifique uso indevido associado à nossa marca ou plataforma, pode registrar notificação formal
              através do formulário DMCA na{' '}
              <Link href="/#contato" className="text-accent underline underline-offset-4">
                página inicial
              </Link>
              {config.support_email ? (
                <>
                  {' '}
                  ou pelo e-mail{' '}
                  <a href={`mailto:${config.support_email}`} className="text-accent underline underline-offset-4">
                    {config.support_email}
                  </a>
                </>
              ) : null}
              . Cooperamos de boa-fé com solicitações legais válidas, podendo suspender contas que violem estes Termos.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">7. Isenção de Garantias e Limitação de Responsabilidade</h2>
            <p>
              O aplicativo é fornecido &ldquo;como está&rdquo; (&ldquo;as is&rdquo;), sem garantia de funcionamento
              ininterrupto ou compatibilidade universal com todos os formatos de servidor externo. Na máxima extensão
              permitida pela legislação aplicável (incluindo o Código de Defesa do Consumidor quando cabível), não nos
              responsabilizamos por danos indiretos decorrentes de listas ou conexões fornecidas por terceiros.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
