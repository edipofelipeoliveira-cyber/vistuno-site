import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ScrollRevealObserver } from '@/components/ScrollRevealObserver';

export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Manual de Uso & Funções — Reprodutor IPTV M3U e Xtream Codes',
  description:
    'Guia completo de uso e funções do reprodutor VISTUNO: como conectar listas M3U e Xtream Codes, personalizar temas e barra de menu, usar controle remoto Multi-TV, clique longo, buffer antitravamento, EPG 24h e PIN parental.',
  alternates: {
    canonical: `${SITE_URL}/guia`,
  },
};

const CHAPTERS = [
  {
    id: 'inicio-listas',
    num: '01',
    title: 'Primeiros passos & Adição de listas',
    summary:
      'O VISTUNO foi desenhado para ir direto ao ponto: abra o app, conecte sua própria playlist e comece a navegar sem anúncios ou cadastros obrigatórios.',
    items: [
      {
        label: 'Sem conta obrigatória',
        text: 'Você pode usar o reprodutor imediatamente apenas adicionando sua lista e confirmando o aviso de termos na tela de inclusão.',
      },
      {
        label: 'Formatos compatíveis',
        text: 'Suporta URL M3U / M3U8, M3U Plus, upload de arquivo local (até 25 MB) e credenciais da API Xtream Codes (servidor, usuário e senha).',
      },
      {
        label: 'Edição rápida de listas',
        text: 'Dentro de Listas, é possível renomear, editar URL ou credenciais, atualizar o catálogo manualmente ou alternar entre múltiplas playlists salvas.',
      },
      {
        label: 'Armazenamento local',
        text: 'Suas listas, favoritos e histórico ficam gravados exclusivamente no seu dispositivo. O VISTUNO não fornece nem hospeda canais ou vídeos.',
      },
    ],
    image: {
      src: '/screenshots/vistuno-home-demo.jpg',
      alt: 'Tela inicial ilustrativa do reprodutor VISTUNO com títulos fictícios',
      caption: 'Tela inicial 16:9 com barra flutuante discreta e carrossel em destaque (títulos fictícios).',
    },
  },
  {
    id: 'personalizacao',
    num: '02',
    title: 'Visual prático & Edição da interface',
    summary:
      'Diferente de reprodutores engessados, o VISTUNO permite editar o visual para deixar a tela da TV exatamente do seu jeito.',
    items: [
      {
        label: 'Temas prontos e cores livres',
        text: 'Escolha entre paletas prontas ou defina cores personalizadas de destaque e fundo. Ao ajustar qualquer cor, o perfil Personalizado é ativado automaticamente.',
      },
      {
        label: 'Barra flutuante (Topo ou Lateral)',
        text: 'Defina se prefere a barra de navegação no topo ou na lateral esquerda. Ao navegar pelo conteúdo, ela recolhe suavemente para liberar a tela.',
      },
      {
        label: 'Tamanho da grade (P · M · G)',
        text: 'Em Filmes e Séries, alterne instantaneamente o tamanho das capas para exibir mais itens por linha (até 8 capas) ou cartazes maiores.',
      },
      {
        label: 'Animações e sons SFX',
        text: 'Escolha entre 3 estilos de transição entre menus, ajuste a duração da animação e selecione entre 4 perfis de sons sutis de navegação (ou desative o SFX).',
      },
    ],
  },
  {
    id: 'controle-remoto',
    num: '03',
    title: 'Controle remoto Multi-TV, Clique Longo e Remapeamento',
    summary:
      'Navegação construída do zero para funcionar apenas com as setas da TV, sem exigir mouse ou toque.',
    items: [
      {
        label: 'Motor D-Pad em 120fps',
        text: 'Compatível com Android TV, Google TV, Fire TV, Mi Box, Samsung e LG, preservando a posição exata ao voltar de filmes, séries ou categorias.',
      },
      {
        label: 'Clique e segure (OK / Enter por 3s)',
        text: 'Segure o botão central OK (ou Enter no teclado) em qualquer filme, série ou canal para abrir o menu flutuante compacto de ações rápidas: Assistir, Favoritar, Remover ou Ver detalhes.',
      },
      {
        label: 'Remapeamento de botões',
        text: 'Cada marca de controle remoto envia códigos diferentes. Em Configurações → Controle Remoto, você pode mapear qualquer tecla física (Voltar, Menu, Info, CH+/CH-) para a ação desejada.',
      },
      {
        label: 'Recolhimento inteligente de categorias',
        text: 'Ao entrar na lista de filmes ou séries, a coluna de categorias recolhe automaticamente para dar foco ao catálogo; basta pressionar Esquerda ou Voltar para reabri-la.',
      },
    ],
  },
  {
    id: 'player-buffer',
    num: '04',
    title: 'Player interno em 2 camadas & Buffer antitravamento',
    summary:
      'Tela limpa durante a reprodução, revelando controles apenas quando você precisa.',
    items: [
      {
        label: 'Camada 1 (1º clique ↓)',
        text: 'Exibe apenas a linha do tempo interativa para avançar/voltar e os botões centralizados (-10s, Play/Pause, +10s), sem nada poluindo o topo do vídeo.',
      },
      {
        label: 'Camada 2 (2º clique ↓)',
        text: 'Abre as opções avançadas: troca de Qualidade, Faixa e Saída de Áudio, Legendas, Proporção/Velocidade de tela, Buffer e abrir em Player Externo.',
      },
      {
        label: '5 perfis de Buffer (6s a 120s)',
        text: 'Ajuste o pré-carregamento conforme sua internet: Mínimo (6s), Pequeno (15s), Normal (30s), Grande (60s) ou Muito Grande (120s).',
      },
      {
        label: 'Reprodutor externo opcional',
        text: 'Caso um fluxo específico exija outro decodificador no aparelho, acione “Externo” diretamente no player para enviar o stream ao reprodutor instalado.',
      },
    ],
    image: {
      src: '/screenshots/vistuno-player-demo.jpg',
      alt: 'Player interno ilustrativo do VISTUNO com barra inferior limpa e controle de buffer',
      caption: 'Player em 2 camadas na parte inferior com seleção direta de buffer, qualidade e saída (cena fictícia).',
    },
  },
  {
    id: 'tv-epg',
    num: '05',
    title: 'TV ao Vivo, Guia EPG 24h & Multi-Tela',
    summary:
      'Organização rápida para canais ao vivo com programação sempre atualizada em cache local.',
    items: [
      {
        label: 'EPG automático a cada 24h',
        text: 'O guia de programação (XMLTV ou Xtream) é armazenado em cache local e renovado automaticamente a cada 24 horas ao abrir o aplicativo.',
      },
      {
        label: 'Agrupamento inteligente de qualidade',
        text: 'Versões duplicadas do mesmo canal ou filme (4K, FHD, HD, SD) podem ser agrupadas para manter a grade limpa e fácil de percorrer.',
      },
      {
        label: 'Modo Multi-Tela',
        text: 'Acompanhe até 4 transmissões ao vivo simultaneamente na mesma tela, alternando o foco de áudio com um toque nas setas.',
      },
    ],
    image: {
      src: '/screenshots/vistuno-epg-demo.jpg',
      alt: 'Guia de TV ao Vivo e EPG ilustrativo do VISTUNO com canais fictícios',
      caption: 'Grade de canais com progresso de programação EPG e pré-visualização imediata (canais fictícios).',
    },
  },
  {
    id: 'perfis-kids',
    num: '06',
    title: 'Perfis isolados & Espaço Infantil com PIN',
    summary:
      'Cada pessoa da casa mantém seu próprio histórico, tema e nível de proteção.',
    items: [
      {
        label: 'Até 3 perfis independentes',
        text: 'Cada perfil guarda separadamente seu histórico de reprodução, favoritos, buscas, tema visual e preferências — nada de um perfil aparece no outro.',
      },
      {
        label: 'Espaço Infantil (VISTUNO KIDS)',
        text: 'Ambiente dedicado com interface lúdica, 4 cenários temáticos, 3 níveis ajustáveis de filtragem de catálogo e seção dedicada a desenhos e histórias.',
      },
      {
        label: 'Bloqueio global por PIN de 4 dígitos',
        text: 'Trave categorias sensíveis no perfil adulto e exija PIN de 4 dígitos para sair do Espaço Infantil de volta ao modo padrão.',
      },
    ],
    image: {
      src: '/screenshots/vistuno-kids-demo.jpg',
      alt: 'Espaço Infantil VISTUNO KIDS ilustrativo com PIN ativo e títulos fictícios',
      caption: 'Espaço Infantil separado com saída bloqueada por PIN e títulos 100% fictícios.',
    },
  },
];

export default async function GuiaPage() {
  const { config } = await getPublicSiteData();

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Como usar e configurar o reprodutor IPTV VISTUNO',
    description:
      'Manual passo a passo para instalar o VISTUNO, adicionar listas M3U ou Xtream Codes, personalizar a interface e ajustar buffer antitravamento na Android TV.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Abrir ou instalar o reprodutor',
        text: 'Acesse o VISTUNO Web App no navegador ou instale o APK oficial na Android TV, Google TV ou Fire TV.',
      },
      {
        '@type': 'HowToStep',
        name: 'Conectar sua playlist M3U ou Xtream Codes',
        text: 'Abra a tela de Listas, informe sua URL M3U/M3U8, arquivo local ou credenciais Xtream Codes e confirme o aceite dos Termos de Uso.',
      },
      {
        '@type': 'HowToStep',
        name: 'Personalizar visual, controle remoto e buffer',
        text: 'Ajuste cores, barra topo ou lateral, tamanho das capas, remapeamento de teclas do controle remoto e o perfil de buffer entre 6s e 120s.',
      },
    ],
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <ScrollRevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <SiteHeader webAppUrl={config.web_app_url} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-5 pt-12 pb-24 sm:pt-16 space-y-16">
        {/* Header */}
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
            style={{ fontSize: 'clamp(1.9rem, 4.6vw, 3.4rem)' }}
          >
            <span className="block overflow-hidden">
              <span className="v-hero-line block">Manual de Uso &amp; Funções</span>
            </span>
          </h1>

          <p className="v-hero-fade max-w-2xl text-sm leading-relaxed text-muted">
            Guia objetivo de todas as funções do reprodutor VISTUNO — pensado para ser simples,
            editável e direto ao ponto na Smart TV ou no navegador.
          </p>

          {/* Clean Chapter Jump Links */}
          <nav className="v-hero-actions flex flex-wrap gap-2 pt-2">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="rounded-full border border-white/10 bg-surface/70 px-3 py-1.5 text-xs text-muted transition hover:border-accent/40 hover:text-ink"
              >
                <span className="font-mono text-accent mr-1.5">{ch.num}</span>
                <span>{ch.title.split('&')[0].trim()}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Focused SEO Technical Sub-Guides */}
        <section className="v-stage-enter grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              href: '/guia/instalar-android-tv',
              tag: 'Instalação',
              title: 'Android TV & Fire TV',
              desc: 'Passo a passo com APK oficial e app Downloader.',
            },
            {
              href: '/guia/configurar-m3u-xtream',
              tag: 'Playlists',
              title: 'Listas M3U & Xtream Codes',
              desc: 'Como adicionar, editar e manter listas locais.',
            },
            {
              href: '/guia/epg-buffer',
              tag: 'Desempenho',
              title: 'EPG 24h & Buffer',
              desc: 'Como evitar travamentos escolhendo o buffer ideal.',
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="v-row-lift group rounded-xl border border-white/[0.08] bg-surface/60 p-4 space-y-1.5"
            >
              <span className="font-mono text-[11px] text-accent">{card.tag}</span>
              <div className="flex items-center justify-between text-sm font-display font-semibold text-ink">
                <span>{card.title}</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent shrink-0" />
              </div>
              <p className="text-xs text-muted leading-relaxed">{card.desc}</p>
            </Link>
          ))}
        </section>

        {/* Full Chapters */}
        <div className="divide-y divide-white/[0.08]">
          {CHAPTERS.map((ch) => (
            <section
              key={ch.id}
              id={ch.id}
              className="v-reveal scroll-mt-20 py-12 first:pt-2 space-y-8"
            >
              <div className="max-w-2xl space-y-2">
                <span className="font-mono text-xs text-accent">{ch.num}</span>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em] text-ink">
                  {ch.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted">{ch.summary}</p>
              </div>

              {ch.image && (
                <figure className="space-y-2.5">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#050608] p-1.5 sm:p-2">
                    <img
                      src={ch.image.src}
                      alt={ch.image.alt}
                      loading="lazy"
                      className="w-full aspect-video object-cover rounded-xl"
                    />
                  </div>
                  <figcaption className="text-xs text-muted/80">{ch.image.caption}</figcaption>
                </figure>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {ch.items.map((item) => (
                  <div
                    key={item.label}
                    className="border-t border-white/[0.07] pt-4 space-y-1.5"
                  >
                    <h3 className="font-display text-sm font-semibold text-ink">{item.label}</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom Quiet Utility CTA */}
        <section className="v-reveal flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-ink">
              Pronto para testar com sua própria lista?
            </h2>
            <p className="text-xs text-muted">
              Abra direto no navegador ou baixe o APK oficial para sua TV.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={config.web_app_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-ink transition hover:brightness-105"
            >
              <span>Abrir Web App</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/download"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-ink transition hover:border-white/30"
            >
              <span>Ir para Downloads</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
