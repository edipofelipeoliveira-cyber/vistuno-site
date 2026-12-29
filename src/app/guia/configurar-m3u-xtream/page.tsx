import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Como configurar listas M3U, M3U8 e Xtream Codes no VISTUNO',
  description:
    'Aprenda a adicionar, editar e organizar suas próprias playlists M3U, M3U8 ou API Xtream Codes no reprodutor VISTUNO mantendo seus dados 100% locais no aparelho.',
  alternates: {
    canonical: `${SITE_URL}/guia/configurar-m3u-xtream`,
  },
};

export default async function ConfigurarM3uXtreamPage() {
  const { config } = await getPublicSiteData();

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Como configurar listas M3U, M3U8 e Xtream Codes no VISTUNO',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Abrir o gerenciador de listas',
        text: 'No VISTUNO, selecione Listas no menu principal ou nas Configurações.',
      },
      {
        '@type': 'HowToStep',
        name: 'Escolher o método de conexão',
        text: 'Selecione URL M3U/M3U8, Arquivo local (.m3u / .m3u8) ou API Xtream Codes (URL do servidor, usuário e senha).',
      },
      {
        '@type': 'HowToStep',
        name: 'Confirmar termos e salvar localmente',
        text: 'Confirme que o conteúdo é de sua titularidade e salve. As credenciais permanecem apenas no armazenamento local do dispositivo.',
      },
    ],
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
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
            Como configurar playlists M3U, M3U8 e Xtream Codes
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            O VISTUNO aceita listas próprias nos formatos mais utilizados do mercado, sem enviar
            suas credenciais para servidores externos.
          </p>
        </div>

        <div className="divide-y divide-white/[0.07] border-b border-white/[0.07]">
          <section className="py-6 space-y-2">
            <span className="font-mono text-xs text-accent">Método 01</span>
            <h2 className="font-display text-lg font-semibold text-ink">
              Via API Xtream Codes (recomendado para TV + Filmes + Séries)
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Informe um nome de identificação, o endereço do servidor (com http:// ou https://),
              seu usuário e senha. Esse formato carrega automaticamente categorias de TV ao Vivo,
              Filmes, Séries e o guia de programação EPG.
            </p>
          </section>

          <section className="py-6 space-y-2">
            <span className="font-mono text-xs text-accent">Método 02</span>
            <h2 className="font-display text-lg font-semibold text-ink">
              Via link M3U / M3U8 ou arquivo local
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Cole a URL completa da sua playlist M3U/M3U8 ou carregue um arquivo local de até 25 MB.
              O reprodutor organiza os grupos automaticamente a partir das tags <code>group-title</code>{' '}
              e <code>tvg-logo</code> presentes no arquivo.
            </p>
          </section>

          <section className="py-6 space-y-2">
            <span className="font-mono text-xs text-accent">Edição &amp; Privacidade</span>
            <h2 className="font-display text-lg font-semibold text-ink">
              Editando listas existentes
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              A qualquer momento, acesse a área de Listas para editar nome, endereço ou credenciais
              sem perder seus favoritos ou configurações visuais. Todas as listas ficam armazenadas
              exclusivamente no aparelho do usuário.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Link
            href="/guia/instalar-android-tv"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Instalar na Android TV</span>
          </Link>

          <Link
            href="/guia/epg-buffer"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-accent"
          >
            <span>Próximo: EPG 24h &amp; Buffer</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
