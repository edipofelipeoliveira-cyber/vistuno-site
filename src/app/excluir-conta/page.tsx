'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ShieldAlert, Trash2 } from 'lucide-react';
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

      // If signed in, immediately clear linked devices and mark user's local session signed out globally
      const { data: userRes } = await supabase.auth.getUser();
      if (userRes.user) {
        await supabase.from('devices').delete().eq('account_id', userRes.user.id);
      }

      // Register formal LGPD/GDPR/Google Play deletion ticket in inbox
      const { error: insertErr } = await supabase.from('contact_messages').insert({
        category: 'support',
        name: 'Solicitação de Exclusão de Conta (LGPD / Google Play)',
        email: targetEmail,
        message: `SOLICITAÇÃO FORMAL DE EXCLUSÃO TOTAL DE CONTA E DADOS.\nE-mail: ${targetEmail}\nSessão autenticada: ${userRes.user ? 'Sim (' + userRes.user.id + ')' : 'Não (solicitação via web)'}\nMotivo informado: ${reason.trim() || 'Não informado'}`,
        status: 'open',
      });

      if (insertErr) {
        setError('Informe um e-mail válido para registrar a solicitação de exclusão.');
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
    <div className="min-h-screen flex flex-col">
      <SiteHeader compact />

      <main className="flex-1 mx-auto w-full max-w-2xl px-5 py-14 space-y-8">
        <div className="space-y-3 border-b border-white/[0.08] pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao início
          </Link>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            LGPD • GDPR • Conformidade Google Play
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">
            Exclusão de Conta e Dados — VISTUNO
          </h1>
          <p className="text-sm text-muted">
            Use esta página para solicitar a remoção permanente da sua conta VISTUNO, dispositivos vinculados e
            credenciais de autenticação.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface p-5 text-xs leading-relaxed text-muted space-y-2">
          <p className="font-semibold text-ink">O que é excluído definitivamente:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Credenciais de login (e-mail, usuário, hash de senha e fatores 2FA/TOTP).</li>
            <li>Registro de conta (`vistuno.user_accounts`), status de teste e dispositivos vinculados (`vistuno.devices`).</li>
            <li>Listas IPTV, histórico e favoritos já ficam salvos apenas localmente no seu aparelho — basta limpar os dados do navegador/app ou desinstalar.</li>
          </ul>
        </div>

        {done ? (
          <div className="rounded-2xl border border-accent/35 bg-accent/10 p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-accent">
              <CheckCircle2 className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold">Solicitação registrada com sucesso</h2>
            </div>
            <p className="text-xs leading-relaxed text-ink/90">
              Seus dispositivos vinculados foram removidos, sua sessão foi encerrada globalmente e o pedido formal de
              exclusão definitiva da conta foi protocolado para conclusão em até 48 horas úteis (prazo legal LGPD/GDPR).
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-surface p-6 space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger/10 p-3.5 text-xs text-rose-200">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-danger" />
              <p>
                Esta ação é irreversível. Após a exclusão, não será possível recuperar o período de avaliação nem o
                histórico da conta.
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">E-mail da conta VISTUNO</label>
              <input
                type="email"
                required
                disabled={Boolean(signedEmail)}
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="voce@email.com"
                className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink disabled:opacity-70 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink">Motivo (opcional)</label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Opcional: conte-nos o motivo para melhorarmos o VISTUNO..."
                className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 accent-accent"
              />
              <span>
                Confirmo que desejo encerrar minha sessão e excluir permanentemente minha conta e dados associados no
                VISTUNO.
              </span>
            </label>

            {error && <p className="text-xs text-rose-300">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-danger px-5 py-3 text-sm font-bold text-white hover:brightness-110 disabled:opacity-50 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span>{busy ? 'Processando...' : 'Solicitar Exclusão Definitiva'}</span>
            </button>
          </form>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
