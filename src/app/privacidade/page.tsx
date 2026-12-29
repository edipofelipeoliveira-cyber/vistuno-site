import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPublicSiteData } from '@/lib/public-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

export default async function PrivacyPage() {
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
          <p className="font-mono text-xs uppercase tracking-widest text-accent">LGPD &amp; GDPR</p>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">
            Política de Privacidade — VISTUNO
          </h1>
          <p className="text-xs text-muted">Zero anúncios • Processamento local de playlists • Versão 1.0</p>
        </div>

        <article className="space-y-6 text-sm leading-relaxed text-muted">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">1. Compromisso com a Privacidade</h2>
            <p>
              Esta Política descreve como o <strong className="text-ink">VISTUNO</strong> trata informações pessoais em
              conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e o Regulamento Geral de
              Proteção de Dados europeu (GDPR). Não exibimos anúncios de terceiros, não vendemos dados pessoais e não
              rastreamos o que você assiste.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">2. Dados que Permanecem Apenas no Seu Dispositivo</h2>
            <p>
              As listas IPTV (URLs M3U, credenciais Xtream Codes), o cache de EPG 24h, favoritos, histórico de
              reprodução, perfis locais (incluindo VISTUNO KIDS) e PIN parental são armazenados exclusivamente no seu
              dispositivo. O aplicativo conecta-se diretamente aos servidores das playlists que você configura; tais
              servidores são independentes e regidos por suas próprias políticas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">3. Dados Coletados Quando Você Cria uma Conta</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-ink">Identificação e Segurança:</strong> endereço de e-mail, nome de usuário
                opcional, senha (armazenada com hash criptográfico forte pelo provedor de autenticação) e status de
                autenticação em dois fatores (2FA/TOTP).
              </li>
              <li>
                <strong className="text-ink">Licenciamento e Dispositivos:</strong> status do período de avaliação de{' '}
                {config.trial_days} dias ou plano contratado, limite de telas e identificadores técnicos de dispositivos
                vinculados para impedir compartilhamento indevido.
              </li>
              <li>
                <strong className="text-ink">Atendimento:</strong> nome, e-mail e mensagem enviados voluntariamente no
                formulário de suporte, lista de espera ou DMCA.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">4. Pagamentos Futuros</h2>
            <p>
              Caso você opte por adquirir uma licença no futuro via Google Play, App Store ou gateway de pagamento
              certificado, os dados sensíveis do cartão são processados integralmente pela loja/gateway. O VISTUNO nunca
              armazena números de cartão de crédito.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">5. Privacidade de Crianças e Adolescentes</h2>
            <p>
              A criação de contas VISTUNO destina-se a maiores de 18 anos (ou maiores de 13 anos com autorização dos
              responsáveis). Não coletamos intencionalmente dados pessoais identificáveis de crianças menores de 13
              anos. O ambiente VISTUNO KIDS opera localmente com memória isolada e sem coleta de telemetria infantil.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">6. Tabela de Segurança de Dados (Google Play Data Safety)</h2>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-surface">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/10 bg-elevated/60 text-ink">
                  <tr>
                    <th className="px-3.5 py-2.5">Categoria</th>
                    <th className="px-3.5 py-2.5">Sem Conta</th>
                    <th className="px-3.5 py-2.5">Com Conta</th>
                    <th className="px-3.5 py-2.5">Compartilhado?</th>
                    <th className="px-3.5 py-2.5">Criptografado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-muted">
                  <tr>
                    <td className="px-3.5 py-2.5 font-medium text-ink">E-mail / ID / 2FA</td>
                    <td className="px-3.5 py-2.5">Não</td>
                    <td className="px-3.5 py-2.5">Sim (Gestão de conta)</td>
                    <td className="px-3.5 py-2.5">Não</td>
                    <td className="px-3.5 py-2.5">HTTPS / TLS</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-medium text-ink">Listas IPTV / Histórico / Favoritos</td>
                    <td className="px-3.5 py-2.5">Não (100% local)</td>
                    <td className="px-3.5 py-2.5">Não (100% local)</td>
                    <td className="px-3.5 py-2.5">Não</td>
                    <td className="px-3.5 py-2.5">HTTPS / TLS</td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-medium text-ink">Localização / Contatos / Anúncios</td>
                    <td className="px-3.5 py-2.5">Não</td>
                    <td className="px-3.5 py-2.5">Não</td>
                    <td className="px-3.5 py-2.5">Não</td>
                    <td className="px-3.5 py-2.5">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">7. Seus Direitos e Exclusão Definitiva (LGPD / GDPR)</h2>
            <p>
              Você pode solicitar acesso, correção ou exclusão definitiva da sua conta e dados associados a qualquer
              momento pela nossa página oficial de{' '}
              <Link href="/excluir-conta" className="text-accent underline underline-offset-4">
                Exclusão de Conta (/excluir-conta)
              </Link>
              , pelo painel{' '}
              <Link href="/conta" className="text-accent underline underline-offset-4">
                Minha Conta
              </Link>{' '}
              ou pelo formulário de{' '}
              <Link href="/#contato" className="text-accent underline underline-offset-4">
                Suporte
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter supportEmail={config.support_email} />
    </div>
  );
}
