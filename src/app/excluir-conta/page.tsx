'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Trash2 } from 'lucide-react';
import { createVistunoBrowserClient } from '@/lib/supabase/client';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function DeleteAccountPage() {
  const [supabase] = useState(() => createVistunoBrowserClient());
  const [signedEmail, setSignedEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) {
        setSignedEmail(data.user.email);
        setEmailInput(data.user.email);
      }
    });
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!confirmed) {
      setError('Marque a confirmação de exclusão definitiva para prosseguir.');
      return;
    }

    setBusy(true);
    try {
      const targetEmail = (signedEmail || emailInput).trim().toLowerCase();
      const { data: userRes } = await supabase.auth.getUser();
      if (userRes.user) {
        await supabase.from('devices').delete().eq('account_id', userRes.user.id);
      }

      const { error: insertErr } = await supabase.from('contact_messages').insert({
        category: 'support',
        name: 'Solicitação de Exclusão de Conta (LGPD / Google Play)',
        email: targetEmail,
        message: `SOLICITAÇÃO FORMAL DE EXCLUSÃO TOTAL DE CONTA E DADOS.\nE-mail: ${targetEmail}\nSessão autenticada: ${userRes.user ? 'Sim (' + userRes.user.id + ')' : 'Não (solicitação via web)'}\nMotivo informado: ${reason.trim() || 'Não informado'}`,
        status: 'open',
      });

      if (insertErr) {
        setError('Informe um e-mail válido para registrar a solicitação.');
        return;
      }

      if (userRes.user) {
        await supabase.auth.signOut({ scope: 'global' });
        setSignedEmail(null);
      }

      setDone(true);
    } catch {
      setError('Não foi possível registrar sua solicitação agora. Tente novamente.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <SiteHeader />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-5 pt-12 sm:pt-16 pb-24">
        <div className="space-y-4 border-b border-white/[0.08] pb-10">
          <Link
            href="/conta"
            className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Central do Usuário</span>
          </Link>

          <h1
            className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.05]"
            style={{ fontSize: 'clamp(1.9rem, 4.2vw, 3.1rem)' }}
          >
            <span className="block overflow-hidden">
              <span className="v-hero-line block">Exclusão de Conta e Dados</span>
            </span>
          </h1>
          <p className="v-hero-fade font-mono text-xs text-muted">
            LGPD · GDPR · Conformidade Google Play
          </p>
        </div>

        <div className="v-stage-enter mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4 text-xs leading-relaxed text-muted">
            <h2 className="font-display text-base font-semibold text-ink">
              O que é removido permanentemente
            </h2>
            <ul className="list-disc pl-4 space-y-2">
              <li>Credenciais de login (e-mail, usuário, hash de senha e fatores 2FA/TOTP).</li>
              <li>Situação cadastral da conta e todos os dispositivos vinculados.</li>
              <li>
                Playlists IPTV, histórico e favoritos já ficam apenas no seu aparelho — basta limpar
                os dados do app ou desinstalá-lo.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            {done ? (
              <div className="v-screen-swap space-y-3 border-l-2 border-accent pl-5 py-2">
                <div className="flex items-center gap-2 text-accent">
                  <CheckCircle2 className="h-5 w-5" />
                  <h2 className="font-display text-lg font-semibold">Solicitação registrada</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  Seus dispositivos vinculados foram removidos, sua sessão foi encerrada globalmente
                  e o pedido de exclusão definitiva foi protocolado para conclusão em até 48 horas
                  úteis.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs text-muted">E-mail da conta VISTUNO</label>
                  <input
                    type="email"
                    required
                    disabled={Boolean(signedEmail)}
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="voce@email.com"
                    className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink disabled:opacity-70 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-muted">Motivo (opcional)</label>
                  <textarea
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Opcional..."
                    className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-0.5 accent-danger shrink-0"
                  />
                  <span className="leading-relaxed">
                    Confirmo que esta ação é irreversível e desejo encerrar minha sessão e excluir
                    permanentemente minha conta VISTUNO.
                  </span>
                </label>

                {error && <p className="text-xs text-rose-300">{error}</p>}

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-full bg-danger px-6 py-3 text-xs font-bold text-white transition hover:brightness-110 disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{busy ? 'Processando...' : 'Solicitar exclusão definitiva'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
