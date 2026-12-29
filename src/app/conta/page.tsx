'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import { ArrowLeft, KeyRound, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import { createVistunoBrowserClient, isAdminUser } from '@/lib/supabase/client';
import type { DeviceRecord, UserAccount } from '@/lib/types';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

interface TotpEnrollment {
  factorId: string;
  qrCode: string;
  secret: string;
}

type AccountTab = 'resumo' | 'seguranca' | 'dispositivos' | 'excluir';

const STATUS_LABELS: Record<string, string> = {
  trial: 'Avaliação gratuita',
  active: 'Ativa',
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

  // Clean focused tab inside logged-in view
  const [activeTab, setActiveTab] = useState<AccountTab>('resumo');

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
            text: 'Conta criada. Confirme o link enviado no seu e-mail e entre novamente.',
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
    setFeedback({ ok: true, text: '2FA ativado com sucesso.' });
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
        text: 'Confirme o código 2FA primeiro para alterar a senha.',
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
          text: 'Senha atualizada. Outras sessões foram encerradas.',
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
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col">
      <SiteHeader />

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-5 pt-12 pb-20 sm:pt-16">
        <Link
          href="/"
          className="v-link-underline inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Início</span>
        </Link>

        {loading ? (
          <p className="py-16 font-mono text-xs text-muted">Carregando...</p>
        ) : !user ? (
          /* ================================================================ */
          /* MINIMALIST SINGLE-COLUMN AUTH (ZERO CLUTTER)                     */
          /* ================================================================ */
          <div className="v-stage-enter mx-auto mt-10 max-w-sm space-y-7">
            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-ink">
                Minha Conta
              </h1>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Consulte sua situação cadastral, gerencie segurança 2FA ou exclua sua conta.
              </p>
            </div>

            <div className="flex items-center gap-6 border-b border-white/[0.08]">
              {(
                [
                  { id: 'signin', label: 'Entrar' },
                  { id: 'signup', label: 'Criar conta' },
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
                  <label className="mb-1.5 block text-xs text-muted">Usuário (opcional)</label>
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
                    <Link href="/termos" className="text-ink underline underline-offset-2">
                      Termos
                    </Link>{' '}
                    e a{' '}
                    <Link href="/privacidade" className="text-ink underline underline-offset-2">
                      Privacidade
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
                className="w-full rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition hover:brightness-105 disabled:opacity-50 cursor-pointer"
              >
                {authBusy ? 'Processando...' : mode === 'signin' ? 'Entrar' : 'Criar conta gratuita'}
              </button>
            </form>

            <div className="border-t border-white/[0.06] pt-4 text-[11px] text-muted space-y-2">
              <p>O uso do reprodutor não exige conta. Suas listas ficam apenas no seu dispositivo.</p>
              <Link href="/excluir-conta" className="v-link-underline inline-block text-muted hover:text-ink">
                Excluir uma conta existente →
              </Link>
            </div>
          </div>
        ) : needsMfaChallenge ? (
          <form
            onSubmit={handleVerifyMfaChallenge}
            className="v-screen-swap mx-auto mt-12 max-w-sm space-y-5"
          >
            <div className="space-y-1">
              <h1 className="font-display text-xl font-semibold text-ink">Código 2FA</h1>
              <p className="text-xs text-muted">
                Digite o código de 6 dígitos do seu app autenticador.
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
              className="w-full rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink cursor-pointer"
            >
              Confirmar
            </button>
          </form>
        ) : (
          /* ================================================================ */
          /* STREAMLINED LOGGED-IN USER CENTER (ONE CLEAN PANEL AT A TIME)    */
          /* ================================================================ */
          <div className="v-stage-enter mt-8 space-y-8">
            {/* Compact Identity Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-1">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                  <span className="v-status-pulse h-2 w-2 rounded-full bg-accent shrink-0" />
                  <span>{STATUS_LABELS[account?.account_status || 'trial'] || 'Ativa'}</span>
                </span>
                <h1 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink truncate">
                  {user.email}
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {isAdminUser(user) && (
                  <Link
                    href="/admin"
                    className="rounded-full bg-accent px-4 py-2 text-xs font-bold text-accent-ink transition hover:brightness-105"
                  >
                    Admin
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

            {feedback && (
              <p className={`text-xs ${feedback.ok ? 'text-accent' : 'text-rose-300'}`}>
                {feedback.text}
              </p>
            )}

            {/* Focused Tab Navigation (zero stacked clutter) */}
            <div className="grid grid-cols-4 border-b border-white/[0.08] text-center sm:flex sm:items-center sm:gap-7 sm:text-left">
              {(
                [
                  { id: 'resumo', label: 'Resumo' },
                  { id: 'seguranca', label: 'Segurança' },
                  { id: 'dispositivos', label: 'Aparelhos' },
                  { id: 'excluir', label: 'Excluir' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setFeedback(null);
                    }}
                    className={`relative pb-3 text-xs sm:text-sm font-medium transition cursor-pointer ${
                      active ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent transition-transform duration-300 origin-left ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* TAB 1: RESUMO (Situação Cadastral limpa) */}
            {activeTab === 'resumo' && (
              <div className="v-screen-swap divide-y divide-white/[0.07] border-b border-white/[0.07] text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-muted">Situação cadastral</span>
                  <span className="font-medium text-ink">
                    {STATUS_LABELS[account?.account_status || 'trial'] || account?.account_status}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-muted">Validade</span>
                  <span className="font-medium text-ink">
                    {account?.account_status === 'active'
                      ? 'Liberada'
                      : account?.account_status === 'trial'
                        ? `${trialDaysLeft} dia(s) restante(s)`
                        : 'Modo limitado'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-muted">Segurança 2FA</span>
                  <span className={mfaFactorId ? 'font-medium text-accent' : 'text-muted'}>
                    {mfaFactorId ? 'Ativada (TOTP)' : 'Desativada'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-muted">Dispositivos vinculados</span>
                  <span className="font-mono text-ink">
                    {devices.length} / {account?.max_devices ?? 5}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-muted">Armazenamento de listas</span>
                  <span className="text-muted text-xs">100% local no dispositivo</span>
                </div>
              </div>
            )}

            {/* TAB 2: SEGURANÇA (2FA + Senha) */}
            {activeTab === 'seguranca' && (
              <div className="v-screen-swap divide-y divide-white/[0.07]">
                <section className="pb-8 space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-accent" />
                      <span>Verificação em dois fatores (2FA)</span>
                    </h2>
                    <p className="text-xs text-muted leading-relaxed">
                      Protege seu acesso e alterações de senha com código temporário (TOTP).
                    </p>
                  </div>

                  {mfaFactorId ? (
                    <p className="font-mono text-xs text-accent">✓ 2FA ativo nesta conta.</p>
                  ) : !enrollData ? (
                    <button
                      type="button"
                      onClick={handleStartEnroll2FA}
                      className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ground transition hover:bg-accent hover:text-accent-ink cursor-pointer"
                    >
                      Ativar 2FA
                    </button>
                  ) : (
                    <form onSubmit={handleConfirmEnroll2FA} className="max-w-xs space-y-3">
                      <div className="inline-block rounded-xl bg-white p-2.5">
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
                        Confirmar código
                      </button>
                    </form>
                  )}
                </section>

                <section className="pt-8 space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                      <KeyRound className="h-4 w-4 text-accent" />
                      <span>Alterar senha</span>
                    </h2>
                    <p className="text-xs text-muted leading-relaxed">
                      Desconecta automaticamente sessões abertas em outros aparelhos.
                    </p>
                  </div>

                  <form
                    onSubmit={handleChangePassword}
                    className="flex flex-col gap-3 sm:flex-row sm:items-center max-w-md"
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
                      {pwdBusy ? 'Salvando...' : 'Atualizar'}
                    </button>
                  </form>
                </section>
              </div>
            )}

            {/* TAB 3: DISPOSITIVOS */}
            {activeTab === 'dispositivos' && (
              <div className="v-screen-swap space-y-4">
                <p className="text-xs text-muted">
                  Aparelhos conectados ({devices.length}/{account?.max_devices ?? 5}).
                </p>

                {devices.length === 0 ? (
                  <p className="py-6 text-sm text-muted">Nenhum aparelho vinculado no momento.</p>
                ) : (
                  <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                    {devices.map((dev) => (
                      <div key={dev.id} className="flex items-center justify-between gap-4 py-3.5 text-xs">
                        <div className="min-w-0">
                          <p className="font-medium text-ink truncate">{dev.device_name}</p>
                          <p className="font-mono text-[11px] text-muted">
                            {dev.platform} · {new Date(dev.last_seen_at).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRevokeDevice(dev.id)}
                          className="inline-flex items-center gap-1 text-xs text-rose-300 hover:text-rose-200 cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remover</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: EXCLUIR CONTA */}
            {activeTab === 'excluir' && (
              <div className="v-screen-swap space-y-5 max-w-md">
                <div className="space-y-2">
                  <h2 className="font-display text-base font-semibold text-ink">
                    Exclusão definitiva de conta
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    A exclusão encerra todas as sessões, remove dispositivos vinculados e apaga seu
                    cadastro conforme LGPD, GDPR e políticas da Google Play.
                  </p>
                </div>

                <Link
                  href="/excluir-conta"
                  className="inline-flex items-center gap-2 rounded-full border border-danger/40 px-5 py-2.5 text-xs font-semibold text-rose-300 transition hover:bg-danger/15"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Ir para exclusão definitiva</span>
                </Link>
              </div>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
