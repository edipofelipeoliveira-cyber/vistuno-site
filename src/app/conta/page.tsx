'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import { ArrowLeft, ArrowRight, KeyRound, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import { createVistunoBrowserClient, isAdminUser } from '@/lib/supabase/client';
import type { DeviceRecord, UserAccount } from '@/lib/types';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

interface TotpEnrollment {
  factorId: string;
  qrCode: string;
  secret: string;
}

const STATUS_LABELS: Record<string, string> = {
  trial: 'Avaliação gratuita (5 dias)',
  active: 'Conta ativa',
  limited: 'Gratuito limitado',
  suspended: 'Suspensa',
};

export default function AccountPage() {
  const [supabase] = useState(() => createVistunoBrowserClient());
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<UserAccount | null>(null);
  const [devices, setDevices] = useState<DeviceRecord[]>([]);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [aalLevel, setAalLevel] = useState<'aal1' | 'aal2' | null>(null);
  const [needsMfaChallenge, setNeedsMfaChallenge] = useState(false);

  // Auth form
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // 2FA Enroll / Challenge & Password change
  const [enrollData, setEnrollData] = useState<TotpEnrollment | null>(null);
  const [totpCode, setTotpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdBusy, setPwdBusy] = useState(false);

  const loadAccountState = useCallback(async () => {
    setLoading(true);
    try {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();
      setUser(currentUser);

      if (!currentUser) {
        setAccount(null);
        setDevices([]);
        setMfaFactorId(null);
        setNeedsMfaChallenge(false);
        return;
      }

      const [aalRes, factorsRes] = await Promise.all([
        supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        supabase.auth.mfa.listFactors(),
      ]);

      const currentAal = (aalRes.data?.currentLevel as 'aal1' | 'aal2' | null) ?? null;
      const nextAal = (aalRes.data?.nextLevel as 'aal1' | 'aal2' | null) ?? null;
      setAalLevel(currentAal);

      const verifiedTotp = factorsRes.data?.totp?.find((f) => f.status === 'verified') ?? null;
      setMfaFactorId(verifiedTotp?.id ?? null);
      setNeedsMfaChallenge(Boolean(verifiedTotp && currentAal !== 'aal2' && nextAal === 'aal2'));

      const { data: existingAccount } = await supabase
        .from('user_accounts')
        .select('*')
        .eq('id', currentUser.id)
        .maybeSingle();

      if (existingAccount) {
        setAccount(existingAccount as UserAccount);
      } else {
        const { data: created } = await supabase
          .from('user_accounts')
          .insert({
            id: currentUser.id,
            email: currentUser.email || '',
            plan_slug: 'trial',
            accepted_terms_version: '1.0',
            accepted_terms_at: new Date().toISOString(),
          })
          .select('*')
          .maybeSingle();
        if (created) setAccount(created as UserAccount);
      }

      const { data: devRows } = await supabase
        .from('devices')
        .select('*')
        .eq('account_id', currentUser.id)
        .order('last_seen_at', { ascending: false });
      setDevices((devRows as DeviceRecord[] | null) ?? []);
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    void loadAccountState();
  }, [loadAccountState]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (mode === 'signup' && !acceptedTerms) {
      setFeedback({ ok: false, text: 'Marque o aceite dos Termos de Uso e Política de Privacidade.' });
      return;
    }

    setAuthBusy(true);
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });
        if (error) {
          setFeedback({ ok: false, text: 'E-mail ou senha inválidos.' });
          return;
        }
        await loadAccountState();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
        });
        if (error) {
          setFeedback({ ok: false, text: error.message });
          return;
        }
        if (data.user && data.session) {
          await supabase.from('user_accounts').upsert({
            id: data.user.id,
            email: email.trim().toLowerCase(),
            username: username.trim() || null,
            plan_slug: 'trial',
            accepted_terms_version: '1.0',
            accepted_terms_at: new Date().toISOString(),
          });
          await loadAccountState();
        } else {
          setFeedback({
            ok: true,
            text: 'Conta criada. Confirme o link enviado no seu e-mail e faça login.',
          });
          setMode('signin');
        }
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleVerifyMfaChallenge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfaFactorId || totpCode.trim().length < 6) return;
    setFeedback(null);
    setAuthBusy(true);
    try {
      const challenge = await supabase.auth.mfa.challenge({ factorId: mfaFactorId });
      if (challenge.error || !challenge.data) {
        setFeedback({ ok: false, text: 'Falha ao iniciar desafio 2FA.' });
        return;
      }
      const verify = await supabase.auth.mfa.verify({
        factorId: mfaFactorId,
        challengeId: challenge.data.id,
        code: totpCode.trim(),
      });
      if (verify.error) {
        setFeedback({ ok: false, text: 'Código 2FA inválido ou expirado.' });
        return;
      }
      setTotpCode('');
      setNeedsMfaChallenge(false);
      await loadAccountState();
      setFeedback({ ok: true, text: 'Verificação em dois fatores confirmada.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleStartEnroll2FA = async () => {
    setFeedback(null);
    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName: 'VISTUNO Authenticator',
    });
    if (error || !data) {
      setFeedback({ ok: false, text: error?.message || 'Não foi possível iniciar o 2FA.' });
      return;
    }
    setEnrollData({
      factorId: data.id,
      qrCode: data.totp.qr_code,
      secret: data.totp.secret,
    });
  };

  const handleConfirmEnroll2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollData || totpCode.trim().length < 6) return;
    setFeedback(null);
    const challenge = await supabase.auth.mfa.challenge({ factorId: enrollData.factorId });
    if (challenge.error || !challenge.data) {
      setFeedback({ ok: false, text: 'Erro ao gerar desafio 2FA.' });
      return;
    }
    const verify = await supabase.auth.mfa.verify({
      factorId: enrollData.factorId,
      challengeId: challenge.data.id,
      code: totpCode.trim(),
    });
    if (verify.error) {
      setFeedback({ ok: false, text: 'Código incorreto. Confira seu app autenticador.' });
      return;
    }
    setEnrollData(null);
    setTotpCode('');
    await loadAccountState();
    setFeedback({ ok: true, text: 'Autenticação em dois fatores (2FA) ativada.' });
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (newPassword.length < 8) {
      setFeedback({ ok: false, text: 'A nova senha deve ter pelo menos 8 caracteres.' });
      return;
    }
    if (mfaFactorId && aalLevel !== 'aal2') {
      setFeedback({
        ok: false,
        text: 'Confirme primeiro o código 2FA do seu autenticador para trocar a senha.',
      });
      setNeedsMfaChallenge(true);
      return;
    }
    setPwdBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setFeedback({ ok: false, text: error.message });
      } else {
        await supabase.auth.signOut({ scope: 'others' });
        setNewPassword('');
        setFeedback({
          ok: true,
          text: 'Senha atualizada. Todas as outras sessões foram encerradas por segurança.',
        });
      }
    } finally {
      setPwdBusy(false);
    }
  };

  const handleRevokeDevice = async (deviceId: string) => {
    await supabase.from('devices').delete().eq('id', deviceId);
    setDevices((prev) => prev.filter((d) => d.id !== deviceId));
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setAccount(null);
    setEnrollData(null);
  };

  const trialDaysLeft = account?.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(account.trial_ends_at).getTime() - Date.now()) / 86_400_000))
    : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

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
              <span className="v-hero-line block">Central do Usuário</span>
            </span>
          </h1>
          <p className="v-hero-fade max-w-xl text-sm text-muted">
            Consulte sua situação cadastral, gerencie dispositivos vinculados, proteja sua conta com
            2FA ou solicite a exclusão definitiva dos seus dados.
          </p>
        </div>

        <div className="mt-12">
          {loading ? (
            <p className="py-12 font-mono text-xs text-muted">Verificando sessão...</p>
          ) : !user ? (
            <div className="v-stage-enter grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left info column */}
              <div className="lg:col-span-5 space-y-4 text-sm leading-relaxed text-muted">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Conta opcional, controle total
                </h2>
                <p>
                  Você pode utilizar o reprodutor VISTUNO sem criar conta. Ao criar uma conta
                  gratuita, você acompanha aqui sua situação cadastral, ativa verificação em dois
                  fatores (2FA) e controla em quais TVs sua conta está conectada.
                </p>
                <p className="text-xs">
                  Suas playlists M3U e credenciais Xtream Codes nunca são enviadas para nossos
                  servidores — permanecem apenas no seu aparelho.
                </p>
                <div className="pt-3 border-t border-white/[0.06] space-y-2 text-xs">
                  <Link href="/excluir-conta" className="v-link-underline inline-flex items-center gap-1 text-muted hover:text-ink">
                    <span>Precisa excluir uma conta existente?</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Right clean auth form */}
              <div className="lg:col-span-7 max-w-md w-full space-y-6">
                <div className="flex items-center gap-6 border-b border-white/[0.08]">
                  {(
                    [
                      { id: 'signin', label: 'Entrar' },
                      { id: 'signup', label: 'Criar conta gratuita' },
                    ] as const
                  ).map((item) => {
                    const active = mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setMode(item.id);
                          setFeedback(null);
                        }}
                        className={`relative pb-3 text-sm font-medium transition cursor-pointer ${
                          active ? 'text-ink' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {item.label}
                        <span
                          className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent transition-transform duration-300 origin-left ${
                            active ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {mode === 'signup' && (
                    <div>
                      <label className="mb-1.5 block text-xs text-muted">Nome de usuário (opcional)</label>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="meu_usuario"
                        className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-xs text-muted">E-mail</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@email.com"
                      className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-muted">Senha</label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 8 caracteres"
                      className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  {mode === 'signup' && (
                    <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-0.5 accent-accent shrink-0"
                      />
                      <span className="leading-relaxed">
                        Aceito os{' '}
                        <Link href="/termos" className="text-ink underline underline-offset-2 hover:text-accent">
                          Termos de Uso
                        </Link>{' '}
                        e a{' '}
                        <Link href="/privacidade" className="text-ink underline underline-offset-2 hover:text-accent">
                          Política de Privacidade
                        </Link>
                        .
                      </span>
                    </label>
                  )}

                  {feedback && (
                    <p className={`text-xs ${feedback.ok ? 'text-accent' : 'text-rose-300'}`}>
                      {feedback.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition hover:brightness-105 disabled:opacity-50 cursor-pointer"
                  >
                    {authBusy ? 'Processando...' : mode === 'signin' ? 'Entrar' : 'Criar conta gratuita'}
                  </button>
                </form>
              </div>
            </div>
          ) : needsMfaChallenge ? (
            <form
              onSubmit={handleVerifyMfaChallenge}
              className="v-screen-swap max-w-sm space-y-5"
            >
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-ink">
                  Confirmação em dois fatores (2FA)
                </h2>
                <p className="text-xs text-muted">
                  Informe o código de 6 dígitos exibido no seu aplicativo autenticador.
                </p>
              </div>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="w-full rounded-xl border border-white/15 bg-surface px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-ink focus:border-accent focus:outline-none"
              />
              {feedback && <p className="text-xs text-rose-300">{feedback.text}</p>}
              <button
                type="submit"
                disabled={authBusy}
                className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink cursor-pointer"
              >
                Verificar código
              </button>
            </form>
          ) : (
            <div className="v-stage-enter space-y-14">
              {/* Situação Cadastral Summary Strip */}
              <section className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                      <span className="v-status-pulse h-2 w-2 rounded-full bg-accent" />
                      <span>{STATUS_LABELS[account?.account_status || 'trial'] || 'Conta ativa'}</span>
                    </span>
                    <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                      {user.email}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {isAdminUser(user) && (
                      <Link
                        href="/admin"
                        className="rounded-full bg-accent px-4 py-2 text-xs font-bold text-accent-ink transition hover:brightness-105"
                      >
                        Painel Admin
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-ink transition hover:border-white/25 hover:bg-surface cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5 text-muted" />
                      <span>Sair</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-white/[0.08] py-6 sm:grid-cols-4">
                  <div>
                    <p className="font-mono text-[11px] text-muted">Situação cadastral</p>
                    <p className="mt-1 font-display text-sm font-semibold text-ink">
                      {STATUS_LABELS[account?.account_status || 'trial'] || account?.account_status}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-muted">Avaliação / Validade</p>
                    <p className="mt-1 font-display text-sm font-semibold text-ink">
                      {account?.account_status === 'active'
                        ? 'Liberada'
                        : account?.account_status === 'trial'
                          ? `${trialDaysLeft} dia(s) restante(s)`
                          : 'Modo limitado'}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-muted">Dispositivos</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-ink">
                      {devices.length} / {account?.max_devices ?? 5}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-muted">Segurança 2FA</p>
                    <p className={`mt-1 font-display text-sm font-semibold ${mfaFactorId ? 'text-accent' : 'text-ink'}`}>
                      {mfaFactorId ? 'Ativada (TOTP)' : 'Não configurada'}
                    </p>
                  </div>
                </div>

                {feedback && (
                  <p className={`text-xs ${feedback.ok ? 'text-accent' : 'text-rose-300'}`}>
                    {feedback.text}
                  </p>
                )}
              </section>

              {/* Architectural Settings Rows */}
              <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                {/* Row 1: 2FA */}
                <section className="grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-5 space-y-1">
                    <h3 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-accent" />
                      <span>Autenticação em dois fatores (2FA)</span>
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Exige código TOTP (Google Authenticator / Authy) ao entrar e antes de alterar
                      a senha.
                    </p>
                  </div>

                  <div className="md:col-span-7 space-y-4">
                    {mfaFactorId ? (
                      <p className="font-mono text-xs text-accent">
                        ✓ Proteção 2FA ativa nesta conta.
                      </p>
                    ) : !enrollData ? (
                      <button
                        type="button"
                        onClick={handleStartEnroll2FA}
                        className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ground transition hover:bg-accent hover:text-accent-ink cursor-pointer"
                      >
                        Ativar 2FA (TOTP)
                      </button>
                    ) : (
                      <form onSubmit={handleConfirmEnroll2FA} className="max-w-xs space-y-3">
                        <p className="text-xs text-muted">1. Escaneie o QR Code no app autenticador:</p>
                        <div className="inline-block rounded-xl bg-white p-3">
                          <img src={enrollData.qrCode} alt="QR Code 2FA" className="h-36 w-36" />
                        </div>
                        <p className="font-mono text-[11px] text-muted break-all">
                          Chave: <span className="text-ink">{enrollData.secret}</span>
                        </p>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          required
                          value={totpCode}
                          onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                          placeholder="Código de 6 dígitos"
                          className="w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 font-mono text-sm tracking-widest text-ink focus:border-accent focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-full bg-accent px-5 py-2 text-xs font-bold text-accent-ink cursor-pointer"
                        >
                          Confirmar e ativar
                        </button>
                      </form>
                    )}
                  </div>
                </section>

                {/* Row 2: Password */}
                <section className="grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-5 space-y-1">
                    <h3 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                      <KeyRound className="h-4 w-4 text-accent" />
                      <span>Alterar senha</span>
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Ao alterar a senha, todas as demais sessões em outros aparelhos são desconectadas
                      imediatamente.
                    </p>
                  </div>

                  <form
                    onSubmit={handleChangePassword}
                    className="md:col-span-7 flex flex-col gap-3 sm:flex-row sm:items-center"
                  >
                    <input
                      type="password"
                      minLength={8}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Nova senha (mín. 8 caracteres)"
                      className="flex-1 rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={pwdBusy}
                      className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-white/30 hover:bg-surface disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      {pwdBusy ? 'Atualizando...' : 'Atualizar senha'}
                    </button>
                  </form>
                </section>

                {/* Row 3: Devices */}
                <section className="grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-5 space-y-1">
                    <h3 className="font-display text-base font-semibold text-ink">
                      Dispositivos vinculados ({devices.length}/{account?.max_devices ?? 5})
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Aparelhos em que sua conta VISTUNO realizou login recentemente.
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    {devices.length === 0 ? (
                      <p className="text-xs text-muted">Nenhum dispositivo registrado ainda.</p>
                    ) : (
                      <div className="divide-y divide-white/[0.06]">
                        {devices.map((dev) => (
                          <div key={dev.id} className="flex items-center justify-between py-3 text-xs">
                            <div>
                              <p className="font-medium text-ink">{dev.device_name}</p>
                              <p className="font-mono text-[11px] text-muted">
                                {dev.platform} · {new Date(dev.last_seen_at).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRevokeDevice(dev.id)}
                              className="inline-flex items-center gap-1 text-xs text-rose-300 hover:text-rose-200 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Desvincular</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>

                {/* Row 4: Account Deletion */}
                <section className="grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-8 space-y-1">
                    <h3 className="font-display text-base font-semibold text-ink">
                      Exclusão definitiva de conta e dados
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Encerra todas as sessões, remove dispositivos vinculados e protocola a exclusão
                      total conforme LGPD, GDPR e diretrizes da Google Play.
                    </p>
                  </div>
                  <div className="md:col-span-4 md:text-right">
                    <Link
                      href="/excluir-conta"
                      className="inline-flex items-center gap-2 rounded-full border border-danger/35 px-5 py-2.5 text-xs font-semibold text-rose-300 transition hover:bg-danger/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Solicitar exclusão</span>
                    </Link>
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
