'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import {
  CheckCircle2,
  KeyRound,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { createVistunoBrowserClient, isAdminUser } from '@/lib/supabase/client';
import type { DeviceRecord, UserAccount } from '@/lib/types';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

interface TotpEnrollment {
  factorId: string;
  qrCode: string;
  secret: string;
}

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

      // Check MFA assurance level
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

      // Load or auto-create user_accounts row (5-day trial default)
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
      setFeedback({ ok: false, text: 'Você precisa aceitar os Termos de Uso e a Política de Privacidade.' });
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
            text: 'Conta criada! Verifique seu e-mail para confirmar o cadastro e depois faça login.',
          });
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
      setFeedback({ ok: false, text: 'Código incorreto. Confira o app autenticador.' });
      return;
    }
    setEnrollData(null);
    setTotpCode('');
    await loadAccountState();
    setFeedback({ ok: true, text: '2FA (Autenticação em dois fatores) ativado com sucesso!' });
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
        text: 'Para alterar sua senha, confirme primeiro o código 2FA do seu autenticador.',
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
        // Revoke all other active sessions/refresh tokens immediately after password change
        await supabase.auth.signOut({ scope: 'others' });
        setNewPassword('');
        setFeedback({
          ok: true,
          text: 'Senha alterada com segurança! Todas as outras sessões foram desconectadas.',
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
      <SiteHeader compact />

      <main className="flex-1 mx-auto w-full max-w-4xl px-5 py-12">
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-surface p-10 text-center text-sm text-muted">
            Carregando sessão segura...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-surface p-7 space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">Conta VISTUNO</p>
              <h1 className="font-display text-2xl font-extrabold text-ink">
                {mode === 'signin' ? 'Entrar na sua conta' : 'Criar conta gratuita (5 dias)'}
              </h1>
              <p className="text-xs text-muted">
                Sua conta gerencia licença, dispositivos vinculados e segurança em dois fatores (2FA).
              </p>
            </div>

            <div className="grid grid-cols-2 rounded-xl border border-white/10 bg-ground p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setFeedback(null);
                }}
                className={`rounded-lg py-2 cursor-pointer ${
                  mode === 'signin' ? 'bg-elevated text-ink' : 'text-muted'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setFeedback(null);
                }}
                className={`rounded-lg py-2 cursor-pointer ${
                  mode === 'signup' ? 'bg-elevated text-ink' : 'text-muted'
                }`}
              >
                Criar Conta
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-ink">Usuário (opcional)</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="meu_usuario"
                    className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink">E-mail</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink">Senha</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>

              {mode === 'signup' && (
                <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 accent-accent"
                  />
                  <span>
                    Li e concordo com os{' '}
                    <Link href="/termos" className="text-accent underline">
                      Termos de Uso
                    </Link>{' '}
                    e a{' '}
                    <Link href="/privacidade" className="text-accent underline">
                      Política de Privacidade
                    </Link>
                    , ciente de que o VISTUNO é apenas um reprodutor sem listas inclusas.
                  </span>
                </label>
              )}

              {feedback && (
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                    feedback.ok
                      ? 'border-accent/35 bg-accent/10 text-accent'
                      : 'border-danger/40 bg-danger/10 text-rose-300'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-accent-ink hover:brightness-105 disabled:opacity-50 cursor-pointer"
              >
                {authBusy ? 'Processando...' : mode === 'signin' ? 'Entrar' : 'Criar Conta Grátis'}
              </button>
            </form>
          </div>
        ) : needsMfaChallenge ? (
          <div className="mx-auto max-w-md rounded-2xl border border-accent/30 bg-surface p-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h1 className="font-display text-lg font-bold text-ink">Confirmação em Dois Fatores (2FA)</h1>
                <p className="text-xs text-muted">Digite o código de 6 dígitos do seu app autenticador.</p>
              </div>
            </div>

            <form onSubmit={handleVerifyMfaChallenge} className="space-y-4">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="w-full rounded-xl border border-white/15 bg-ground px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-ink focus:border-accent focus:outline-none"
              />
              {feedback && (
                <p className="text-xs text-rose-300">{feedback.text}</p>
              )}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-accent-ink cursor-pointer"
              >
                Verificar Código
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">Conta Autenticada</p>
                <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">{user.email}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-accent/15 px-2.5 py-0.5 font-mono font-semibold text-accent">
                    Status: {account?.account_status || 'trial'}
                  </span>
                  {account?.account_status === 'trial' && (
                    <span className="rounded-md border border-white/10 bg-ground px-2.5 py-0.5 text-muted">
                      {trialDaysLeft} dia(s) restantes no teste completo
                    </span>
                  )}
                  <span className="rounded-md border border-white/10 bg-ground px-2.5 py-0.5 text-muted">
                    Limite: {account?.max_devices ?? 5} telas
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {isAdminUser(user) && (
                  <Link
                    href="/admin"
                    className="rounded-xl bg-accent px-4 py-2 text-xs font-bold text-accent-ink"
                  >
                    Abrir Painel Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-ground px-3.5 py-2 text-xs font-semibold text-ink hover:bg-elevated cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sair
                </button>
                <Link
                  href="/excluir-conta"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-danger/20"
                >
                  Excluir Conta
                </Link>
              </div>
            </div>

            {feedback && (
              <div
                className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                  feedback.ok
                    ? 'border-accent/35 bg-accent/10 text-accent'
                    : 'border-danger/40 bg-danger/10 text-rose-300'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* 2FA Security Card */}
              <section className="rounded-2xl border border-white/10 bg-surface p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-ink flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-accent" />
                    Autenticação em Dois Fatores (2FA)
                  </h2>
                  {mfaFactorId ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold text-accent">
                      <CheckCircle2 className="h-3 w-3" />
                      Ativo
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      <ShieldAlert className="h-3 w-3" />
                      Recomendado
                    </span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-muted">
                  Proteja sua conta com código TOTP (Google Authenticator, Authy ou 1Password). Com o 2FA ativo,
                  alterações de senha exigem confirmação do segundo fator.
                </p>

                {!mfaFactorId && !enrollData && (
                  <button
                    type="button"
                    onClick={handleStartEnroll2FA}
                    className="rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-accent-ink hover:brightness-105 cursor-pointer"
                  >
                    Ativar 2FA (TOTP) agora
                  </button>
                )}

                {enrollData && (
                  <form onSubmit={handleConfirmEnroll2FA} className="space-y-3 rounded-xl border border-white/10 bg-ground p-4">
                    <p className="text-xs font-semibold text-ink">
                      1. Escaneie o QR Code no seu app autenticador:
                    </p>
                    <div className="flex justify-center rounded-xl bg-white p-3">
                      <img src={enrollData.qrCode} alt="QR Code 2FA" className="h-40 w-40" />
                    </div>
                    <p className="font-mono text-[11px] text-muted break-all">
                      Chave manual: <span className="text-ink">{enrollData.secret}</span>
                    </p>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={totpCode}
                      onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="Digite os 6 dígitos"
                      className="w-full rounded-lg border border-white/10 bg-surface px-3 py-2 text-center font-mono text-base tracking-widest text-ink"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-lg bg-accent py-2 text-xs font-bold text-accent-ink cursor-pointer"
                    >
                      Confirmar e Ativar 2FA
                    </button>
                  </form>
                )}
              </section>

              {/* Password Change Card */}
              <section className="rounded-2xl border border-white/10 bg-surface p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-ink flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-accent" />
                  Alterar Senha
                </h2>
                <p className="text-xs leading-relaxed text-muted">
                  Use uma senha única de pelo menos 8 caracteres. Quando o 2FA está habilitado, a troca exige sessão
                  verificada em dois fatores (AAL2).
                </p>
                <form onSubmit={handleChangePassword} className="space-y-3">
                  <input
                    type="password"
                    minLength={8}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Nova senha (mín. 8 caracteres)"
                    className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pwdBusy}
                    className="rounded-xl border border-white/15 bg-elevated px-4 py-2.5 text-xs font-bold text-ink hover:bg-white/15 disabled:opacity-50 cursor-pointer"
                  >
                    {pwdBusy ? 'Atualizando...' : 'Atualizar Senha'}
                  </button>
                </form>
              </section>
            </div>

            {/* Linked Devices */}
            <section className="rounded-2xl border border-white/10 bg-surface p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-ink flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-accent" />
                  Dispositivos Vinculados ({devices.length}/{account?.max_devices ?? 5})
                </h2>
              </div>
              {devices.length === 0 ? (
                <p className="text-xs text-muted">
                  Nenhum dispositivo TV/App vinculado ainda. Quando o login de conta for ativado no aplicativo, suas
                  TVs aparecerão aqui para gerenciamento remoto.
                </p>
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {devices.map((dev) => (
                    <div key={dev.id} className="flex items-center justify-between py-3 text-xs">
                      <div>
                        <p className="font-semibold text-ink">{dev.device_name}</p>
                        <p className="font-mono text-[11px] text-muted">
                          {dev.platform} • último acesso {new Date(dev.last_seen_at).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRevokeDevice(dev.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-danger/30 bg-danger/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-300 hover:bg-danger/20 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Desvincular
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
