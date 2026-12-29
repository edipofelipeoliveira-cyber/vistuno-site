import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Guia EPG 24h e Ajuste de Buffer Antitravamento — VISTUNO',
  description:
    'Entenda como o cache diário automático de EPG XMLTV funciona e qual dos 5 níveis de buffer (6s a 120s) escolher no VISTUNO para reduzir travamentos em Smart TV.',
  alternates: {
    canonical: `${SITE_URL}/guia/epg-buffer`,
  },
};

const BUFFER_PRESETS = [
  ['Mínimo', '6s', 'Troca instantânea de canais em redes de fibra estáveis e baixa latência.'],
  ['Pequeno', '15s', 'Bom equilíbrio entre abertura rápida e proteção contra pequenas oscilações.'],
  ['Normal (Padrão)', '30s', 'Recomendado para a maioria das conexões Wi-Fi e TVs residenciais.'],
  ['Grande', '60s', 'Indicado para transmissões 4K/FHD ou Wi-Fi distante do roteador.'],
  ['Muito Grande', '120s', 'Reserva máxima para conexões móveis ou horários de pico.'],
];

export default async function EpgBufferPage() {
  const { config } = await getPublicSiteData();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Qual nível de buffer evita travamentos na Smart TV?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Para a maioria das redes domésticas, o perfil Normal (30s) oferece boa estabilidade. Em transmissões 4K ou Wi-Fi instável, elevar para Grande (60s) ou Muito Grande (120s) absorve oscilações de rede.',
        },
      },
      {
        '@type': 'Question',
        name: 'Com que frequência o guia EPG é atualizado no VISTUNO?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O guia EPG fica armazenado em cache local por 24 horas para abrir instantaneamente e é renovado automaticamente assim que um novo ciclo de 24 horas se inicia.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-5 pt-12 pb-24 sm:pt-16 space-y-12">
        <div className="space-y-4 border-b border-white/[0.08] pb-8">
          <Link
            href="/guia"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Manual de Uso</span>
          </Link>

          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.035em] text-ink leading-[1.08]">
            Guia EPG 24h &amp; Buffer Antitravamento
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            Como ajustar o pré-carregamento do player interno e entender a atualização automática do
            guia de programação.
          </p>
        </div>

        {/* Buffer presets — zero horizontal table overflow on mobile */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-ink">
            5 perfis de Buffer do player interno
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Você pode alterar o perfil de buffer em tempo real dentro do próprio vídeo (2º clique
            para baixo → <strong>Buffer</strong>) ou definir o padrão em Configurações → Player.
          </p>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {BUFFER_PRESETS.map(([name, time, desc]) => (
              <div key={name} className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline">
                <div className="flex items-center justify-between sm:block sm:col-span-4">
                  <span className="font-medium text-sm text-ink">{name}</span>
                  <span className="font-mono text-xs text-accent sm:ml-2">{time}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted sm:col-span-8 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-white/[0.07] pt-8">
          <h2 className="font-display text-xl font-bold text-ink">
            Atualização automática do EPG (cache 24h)
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Para evitar demora a cada abertura do aplicativo, o VISTUNO mantém o guia de programação
            (EPG) salvo em cache local durante 24 horas. Sempre que o aplicativo é aberto após o
            ciclo de 24 horas, a programação dos canais é atualizada em segundo plano sem travar a
            navegação.
          </p>
          <p className="text-xs text-muted/80 leading-relaxed">
            Observação: a estabilidade final da reprodução também depende da velocidade de rede, do
            hardware da TV e da disponibilidade do servidor configurado pelo próprio usuário.
          </p>
        </section>

        <div className="pt-2">
          <Link
            href="/guia"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar ao Manual Completo</span>
          </Link>
        </div>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
