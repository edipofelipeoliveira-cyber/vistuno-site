'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import {
  Activity,
  CreditCard,
  Inbox,
  LogOut,
  Package,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { createVistunoBrowserClient, isAdminUser } from '@/lib/supabase/client';
import {
  formatCurrency,
  type AuditLog,
  type ContactMessage,
  type Plan,
  type Release,
  type SiteConfig,
  type UserAccount,
} from '@/lib/types';
import { SiteHeader } from '@/components/SiteHeader';

type AdminTab = 'overview' | 'accounts' | 'plans' | 'releases' | 'config' | 'inbox';

export default function AdminPage() {
  const [supabase] = useState(() => createVistunoBrowserClient());
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [needsMfa, setNeedsMfa] = useState(false);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [hasMfaEnrolled, setHasMfaEnrolled] = useState(false);

  // Login / MFA state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Admin workspace data
  const [tab, setTab] = useState<AdminTab>('overview');
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [releases, setReleases] = useState<Release[]>([]);
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [accountQuery, setAccountQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // New release form
  const [relVersion, setRelVersion] = useState('1.0.1');
  const [relPlatform, setRelPlatform] = useState<Release['platform']>('android_tv');
  const [relUrl, setRelUrl] = useState('');
  const [relSha256, setRelSha256] = useState('');
  const [relChangelog, setRelChangelog] = useState('');
  const [relLatest, setRelLatest] = useState(true);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const logAudit = useCallback(
    async (action: string, targetTable: string, targetId: string | null, details: Record<string, unknown>) => {
      if (!user) return;
      await supabase.from('audit_logs').insert({
        actor_id: user.id,
        actor_email: user.email || '',
        action,
        target_table: targetTable,
        target_id: targetId,
        details,
      });
    },
    [supabase, user]
  );

  const loadAdminData = useCallback(async () => {
    const [cfgRes, plansRes, relRes, accRes, msgRes, auditRes] = await Promise.all([
      supabase.from('site_config').select('*').eq('id', 'default').maybeSingle(),
      supabase.from('plans').select('*').order('sort_order', { ascending: true }),
      supabase.from('releases').select('*').order('published_at', { ascending: false }).limit(50),
      supabase.from('user_accounts').select('*').order('created_at', { ascending: false }).limit(200),
      supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100),
      supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(60),
    ]);

    if (cfgRes.data) setConfig(cfgRes.data as SiteConfig);
    setPlans((plansRes.data as Plan[] | null) ?? []);
    setReleases((relRes.data as Release[] | null) ?? []);
    setAccounts((accRes.data as UserAccount[] | null) ?? []);
    setMessages((msgRes.data as ContactMessage[] | null) ?? []);
    setAuditLogs((auditRes.data as AuditLog[] | null) ?? []);
  }, [supabase]);

  const checkSession = useCallback(async () => {
    setLoading(true);
    try {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      setUser(currentUser);
      if (!currentUser) {
        setIsAdmin(false);
        setNeedsMfa(false);
        return;
      }

      const adminFlag = isAdminUser(currentUser);
      setIsAdmin(adminFlag);

      const [aalRes, factorsRes] = await Promise.all([
        supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        supabase.auth.mfa.listFactors(),
      ]);

      const verifiedTotp = factorsRes.data?.totp?.find((f) => f.status === 'verified') ?? null;
      setHasMfaEnrolled(Boolean(verifiedTotp));
      setMfaFactorId(verifiedTotp?.id ?? null);

      const requiresMfa = Boolean(
        verifiedTotp &&
          aalRes.data?.currentLevel !== 'aal2' &&
          aalRes.data?.nextLevel === 'aal2'
      );
      setNeedsMfa(requiresMfa);

      if (adminFlag && !requiresMfa) {
        await loadAdminData();
      }
    } finally {
      setLoading(false);
    }
  }, [loadAdminData, supabase]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (error) {
        setAuthError('Credenciais inválidas.');
        return;
      }
      await checkSession();
    } finally {
      setAuthBusy(false);
    }
  };

  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfaFactorId || totpCode.trim().length < 6) return;
    setAuthError(null);
    setAuthBusy(true);
    try {
      const ch = await supabase.auth.mfa.challenge({ factorId: mfaFactorId });
      if (ch.error || !ch.data) {
        setAuthError('Erro ao iniciar desafio 2FA.');
        return;
      }
      const ver = await supabase.auth.mfa.verify({
        factorId: mfaFactorId,
        challengeId: ch.data.id,
        code: totpCode.trim(),
      });
      if (ver.error) {
        setAuthError('Código 2FA inválido ou expirado.');
        return;
      }
      setTotpCode('');
      await checkSession();
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from('site_config')
        .update({
          app_version: config.app_version.trim(),
          web_app_url: config.web_app_url.trim(),
          download_apk_url: config.download_apk_url.trim(),
          downloader_code: config.downloader_code.trim(),
          support_email: config.support_email.trim(),
          trial_days: Number(config.trial_days) || 5,
          commercial_mode: config.commercial_mode,
          announcement_banner: config.announcement_banner.trim(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', 'default');

      if (error) {
        notify(`Erro ao salvar: ${error.message}`);
      } else {
        await logAudit('update_site_config', 'site_config', 'default', {
          app_version: config.app_version,
          commercial_mode: config.commercial_mode,
          trial_days: config.trial_days,
        });
        notify('Configurações do site atualizadas!');
        await loadAdminData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSavePlan = async (plan: Plan) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('plans')
        .update({
          name: plan.name,
          tagline: plan.tagline,
          price_brl_cents: Number(plan.price_brl_cents) || 0,
          price_usd_cents: Number(plan.price_usd_cents) || 0,
          max_devices: Number(plan.max_devices) || 5,
          highlighted: plan.highlighted,
          active: plan.active,
          updated_at: new Date().toISOString(),
        })
        .eq('id', plan.id);

      if (error) {
        notify(`Erro ao atualizar plano: ${error.message}`);
      } else {
        await logAudit('update_plan', 'plans', plan.id, {
          slug: plan.slug,
          price_brl_cents: plan.price_brl_cents,
          active: plan.active,
        });
        notify(`Plano "${plan.name}" salvo!`);
        await loadAdminData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateAccount = async (
    acc: UserAccount,
    patch: Partial<Pick<UserAccount, 'account_status' | 'plan_slug' | 'max_devices' | 'notes'>>
  ) => {
    const { error } = await supabase
      .from('user_accounts')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('id', acc.id);
    if (error) {
      notify(`Erro ao atualizar conta: ${error.message}`);
      return;
    }
    await logAudit('update_user_account', 'user_accounts', acc.id, patch);
    notify(`Conta ${acc.email} atualizada.`);
    await loadAdminData();
  };

  const handleCreateRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!relVersion.trim() || !relChangelog.trim()) return;
    setSaving(true);
    try {
      if (relLatest) {
        await supabase
          .from('releases')
          .update({ is_latest: false })
          .eq('platform', relPlatform);
      }
      const { data, error } = await supabase
        .from('releases')
        .insert({
          version: relVersion.trim(),
          platform: relPlatform,
          download_url: relUrl.trim(),
          sha256: relSha256.trim(),
          changelog: relChangelog.trim(),
          is_latest: relLatest,
        })
        .select('id')
        .single();

      if (error) {
        notify(`Erro ao publicar release: ${error.message}`);
      } else {
        await logAudit('publish_release', 'releases', data?.id ?? null, {
          version: relVersion.trim(),
          platform: relPlatform,
        });
        setRelUrl('');
        setRelSha256('');
        setRelChangelog('');
        notify(`Release v${relVersion.trim()} publicado!`);
        await loadAdminData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRelease = async (id: string, version: string) => {
    const { error } = await supabase.from('releases').delete().eq('id', id);
    if (!error) {
      await logAudit('delete_release', 'releases', id, { version });
      notify(`Release v${version} removido.`);
      await loadAdminData();
    }
  };

  const handleUpdateMessageStatus = async (id: string, status: ContactMessage['status']) => {
    const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
    if (!error) {
      await logAudit('update_contact_status', 'contact_messages', id, { status });
      notify('Status da mensagem atualizado.');
      await loadAdminData();
    }
  };

  const filteredAccounts = useMemo(() => {
    const q = accountQuery.trim().toLowerCase();
    if (!q) return accounts;
    return accounts.filter(
      (a) =>
        a.email.toLowerCase().includes(q) ||
        (a.username && a.username.toLowerCase().includes(q)) ||
        a.account_status.includes(q)
    );
  }, [accounts, accountQuery]);

  const openMessagesCount = messages.filter((m) => m.status === 'open').length;
  const trialCount = accounts.filter((a) => a.account_status === 'trial').length;
  const activeCount = accounts.filter((a) => a.account_status === 'active').length;

  return (
    <div className="min-h-screen flex flex-col bg-ground text-ink">
      <SiteHeader compact />

      <main className="flex-1 mx-auto w-full max-w-6xl px-5 py-10">
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-surface p-10 text-center text-sm text-muted">
            Validando credenciais administrativas...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-surface p-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Shield className="h-5 w-5" />
              </span>
              <div>
                <h1 className="font-display text-xl font-extrabold text-ink">VISTUNO Admin</h1>
                <p className="text-xs text-muted">Acesso restrito a administradores autorizados.</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink">E-mail administrativo</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink">Senha</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-ground px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>
              {authError && <p className="text-xs text-rose-300">{authError}</p>}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-accent-ink hover:brightness-105 cursor-pointer"
              >
                {authBusy ? 'Entrando...' : 'Entrar no Painel'}
              </button>
            </form>

            <p className="text-center text-xs text-muted">
              Ainda não criou sua conta?{' '}
              <Link href="/conta" className="text-accent underline">
                Criar em Minha Conta
              </Link>
            </p>
          </div>
        ) : needsMfa ? (
          <div className="mx-auto max-w-md rounded-2xl border border-accent/35 bg-surface p-7 space-y-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-accent" />
              <div>
                <h1 className="font-display text-lg font-bold text-ink">Verificação 2FA do Admin</h1>
                <p className="text-xs text-muted">Informe o código TOTP do seu autenticador.</p>
              </div>
            </div>
            <form onSubmit={handleVerifyMfa} className="space-y-4">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="w-full rounded-xl border border-white/15 bg-ground px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-ink"
              />
              {authError && <p className="text-xs text-rose-300">{authError}</p>}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-accent-ink cursor-pointer"
              >
                Confirmar 2FA
              </button>
            </form>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-amber-400/30 bg-surface p-7 space-y-4">
            <div className="flex items-center gap-3 text-amber-300">
              <ShieldAlert className="h-6 w-6 shrink-0" />
              <h1 className="font-display text-lg font-bold text-ink">Permissão Administrativa Necessária</h1>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Você está autenticado como <strong className="text-ink">{user.email}</strong>, porém sua conta ainda não
              possui a claim segura <code className="font-mono text-accent">app_metadata.vistuno_role = &apos;admin&apos;</code>.
              Por segurança (RLS estrito no PostgreSQL), a elevação de privilégio só pode ser feita diretamente no
              servidor do banco.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Link
                href="/conta"
                className="rounded-xl bg-elevated px-4 py-2 text-xs font-semibold text-ink hover:bg-white/15"
              >
                Ir para Minha Conta
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await supabase.auth.signOut();
                  await checkSession();
                }}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-muted hover:text-ink cursor-pointer"
              >
                Sair
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Admin Top Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  VISTUNO • Console Administrativo
                </p>
                <h1 className="font-display text-2xl font-extrabold text-ink">Gestão Comercial &amp; Produto</h1>
                <p className="text-xs text-muted mt-0.5">
                  Logado como <span className="text-ink">{user.email}</span> •{' '}
                  {hasMfaEnrolled ? (
                    <span className="text-accent font-semibold">2FA TOTP Ativo</span>
                  ) : (
                    <Link href="/conta" className="text-amber-300 underline">
                      Ative o 2FA agora em Minha Conta
                    </Link>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void loadAdminData()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-ground px-3.5 py-2 text-xs font-semibold text-ink hover:bg-elevated cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Atualizar
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await supabase.auth.signOut();
                    await checkSession();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-ground px-3.5 py-2 text-xs font-semibold text-muted hover:text-ink cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sair
                </button>
              </div>
            </div>

            {/* Admin Tabs */}
            <nav className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-surface p-1.5">
              {(
                [
                  { id: 'overview', label: 'Visão Geral', icon: Activity },
                  { id: 'accounts', label: `Contas (${accounts.length})`, icon: Users },
                  { id: 'plans', label: 'Planos & Preços', icon: CreditCard },
                  { id: 'releases', label: 'Releases & APK', icon: Package },
                  { id: 'config', label: 'Configurações', icon: Settings },
                  { id: 'inbox', label: `Mensagens (${openMessagesCount})`, icon: Inbox },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      active ? 'bg-accent text-accent-ink font-bold' : 'text-muted hover:bg-elevated hover:text-ink'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* TAB 1: OVERVIEW */}
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div className="rounded-2xl border border-white/[0.08] bg-surface p-5">
                    <p className="text-xs text-muted">Contas Totais</p>
                    <p className="mt-2 font-display text-3xl font-extrabold text-ink">{accounts.length}</p>
                    <p className="mt-1 font-mono text-[11px] text-accent">
                      {trialCount} em teste • {activeCount} ativas
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-surface p-5">
                    <p className="text-xs text-muted">Mensagens Abertas</p>
                    <p className="mt-2 font-display text-3xl font-extrabold text-ink">{openMessagesCount}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">{messages.length} no total</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-surface p-5">
                    <p className="text-xs text-muted">Versão Atual</p>
                    <p className="mt-2 font-display text-3xl font-extrabold text-ink">
                      v{config?.app_version || '1.0.0'}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">{releases.length} releases</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-surface p-5">
                    <p className="text-xs text-muted">Modo Comercial</p>
                    <p className="mt-2 font-display text-2xl font-extrabold text-ink">
                      {config?.commercial_mode ? 'ATIVO' : 'GRATUITO'}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      Trial: {config?.trial_days ?? 5} dias
                    </p>
                  </div>
                </div>

                {/* Recent Immutable Audit Logs */}
                <section className="rounded-2xl border border-white/[0.08] bg-surface p-5 space-y-3">
                  <h2 className="font-display text-sm font-bold text-ink">Trilha de Auditoria (Últimas Ações)</h2>
                  {auditLogs.length === 0 ? (
                    <p className="text-xs text-muted">Nenhuma ação administrativa registrada ainda.</p>
                  ) : (
                    <div className="divide-y divide-white/[0.06] text-xs">
                      {auditLogs.slice(0, 12).map((log) => (
                        <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                          <div>
                            <span className="font-mono font-semibold text-accent">{log.action}</span>{' '}
                            <span className="text-muted">em {log.target_table}</span>
                            <span className="ml-2 text-muted">por {log.actor_email || 'admin'}</span>
                          </div>
                          <span className="font-mono text-[11px] text-muted">
                            {new Date(log.created_at).toLocaleString('pt-BR')}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* TAB 2: ACCOUNTS & LICENSES */}
            {tab === 'accounts' && (
              <section className="rounded-2xl border border-white/[0.08] bg-surface p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-base font-bold text-ink">Contas &amp; Licenciamento</h2>
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      value={accountQuery}
                      onChange={(e) => setAccountQuery(e.target.value)}
                      placeholder="Buscar por e-mail ou status..."
                      className="w-full rounded-xl border border-white/10 bg-ground py-2 pl-9 pr-3 text-xs text-ink focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                {filteredAccounts.length === 0 ? (
                  <p className="text-xs text-muted py-6 text-center">Nenhuma conta encontrada.</p>
                ) : (
                  <div className="space-y-3">
                    {filteredAccounts.map((acc) => (
                      <div
                        key={acc.id}
                        className="grid grid-cols-1 items-center gap-3 rounded-xl border border-white/[0.08] bg-ground p-4 md:grid-cols-12"
                      >
                        <div className="md:col-span-5 min-w-0">
                          <p className="truncate text-sm font-bold text-ink">{acc.email}</p>
                          <p className="font-mono text-[11px] text-muted">
                            Trial até {new Date(acc.trial_ends_at).toLocaleDateString('pt-BR')} • Telas: {acc.max_devices}
                          </p>
                        </div>
                        <div className="md:col-span-3">
                          <select
                            value={acc.account_status}
                            onChange={(e) =>
                              void handleUpdateAccount(acc, {
                                account_status: e.target.value as UserAccount['account_status'],
                              })
                            }
                            className="w-full rounded-lg border border-white/10 bg-surface px-2.5 py-1.5 text-xs text-ink"
                          >
                            <option value="trial">Trial (5 dias)</option>
                            <option value="active">Ativa (Licenciada)</option>
                            <option value="limited">Limitada (Pós-trial)</option>
                            <option value="suspended">Suspensa</option>
                          </select>
                        </div>
                        <div className="md:col-span-3">
                          <select
                            value={acc.plan_slug || 'trial'}
                            onChange={(e) => void handleUpdateAccount(acc, { plan_slug: e.target.value })}
                            className="w-full rounded-lg border border-white/10 bg-surface px-2.5 py-1.5 text-xs text-ink"
                          >
                            {plans.map((p) => (
                              <option key={p.slug} value={p.slug}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="md:col-span-1 text-right font-mono text-[11px] text-muted">
                          {acc.role}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* TAB 3: PLANS */}
            {tab === 'plans' && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className="rounded-2xl border border-white/10 bg-surface p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-accent">{plan.slug}</span>
                      <span className="text-xs font-bold text-ink">
                        {formatCurrency(plan.price_brl_cents, 'pt')}
                      </span>
                    </div>

                    <input
                      type="text"
                      value={plan.name}
                      onChange={(e) =>
                        setPlans((prev) =>
                          prev.map((p) => (p.id === plan.id ? { ...p, name: e.target.value } : p))
                        )
                      }
                      className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 text-sm font-bold text-ink"
                    />

                    <input
                      type="text"
                      value={plan.tagline}
                      onChange={(e) =>
                        setPlans((prev) =>
                          prev.map((p) => (p.id === plan.id ? { ...p, tagline: e.target.value } : p))
                        )
                      }
                      className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 text-xs text-muted"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-muted mb-1">BRL (centavos)</label>
                        <input
                          type="number"
                          min={0}
                          value={plan.price_brl_cents}
                          onChange={(e) =>
                            setPlans((prev) =>
                              prev.map((p) =>
                                p.id === plan.id ? { ...p, price_brl_cents: Number(e.target.value) } : p
                              )
                            )
                          }
                          className="w-full rounded-lg border border-white/10 bg-ground px-2.5 py-1.5 font-mono text-xs text-ink"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-muted mb-1">USD (centavos)</label>
                        <input
                          type="number"
                          min={0}
                          value={plan.price_usd_cents}
                          onChange={(e) =>
                            setPlans((prev) =>
                              prev.map((p) =>
                                p.id === plan.id ? { ...p, price_usd_cents: Number(e.target.value) } : p
                              )
                            )
                          }
                          className="w-full rounded-lg border border-white/10 bg-ground px-2.5 py-1.5 font-mono text-xs text-ink"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={plan.active}
                          onChange={(e) =>
                            setPlans((prev) =>
                              prev.map((p) => (p.id === plan.id ? { ...p, active: e.target.checked } : p))
                            )
                          }
                          className="accent-accent"
                        />
                        Ativo no site
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={plan.highlighted}
                          onChange={(e) =>
                            setPlans((prev) =>
                              prev.map((p) =>
                                p.id === plan.id ? { ...p, highlighted: e.target.checked } : p
                              )
                            )
                          }
                          className="accent-accent"
                        />
                        Destaque
                      </label>
                    </div>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSavePlan(plan)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent py-2 text-xs font-bold text-accent-ink cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Salvar Plano
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: RELEASES */}
            {tab === 'releases' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateRelease}
                  className="lg:col-span-5 rounded-2xl border border-white/10 bg-surface p-5 space-y-3"
                >
                  <h2 className="font-display text-base font-bold text-ink flex items-center gap-2">
                    <Plus className="h-4 w-4 text-accent" />
                    Publicar Novo Release
                  </h2>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs text-muted">Versão</label>
                      <input
                        type="text"
                        required
                        value={relVersion}
                        onChange={(e) => setRelVersion(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-muted">Plataforma</label>
                      <select
                        value={relPlatform}
                        onChange={(e) => setRelPlatform(e.target.value as Release['platform'])}
                        className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 text-xs text-ink"
                      >
                        <option value="android_tv">Android TV APK</option>
                        <option value="web">Web App</option>
                        <option value="ios">iOS / Apple TV</option>
                        <option value="windows">Windows</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-muted">URL de Download (opcional)</label>
                    <input
                      type="url"
                      value={relUrl}
                      onChange={(e) => setRelUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 text-xs text-ink"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-muted">Hash SHA-256 (opcional)</label>
                    <input
                      type="text"
                      value={relSha256}
                      onChange={(e) => setRelSha256(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-muted">Changelog</label>
                    <textarea
                      required
                      rows={4}
                      value={relChangelog}
                      onChange={(e) => setRelChangelog(e.target.value)}
                      placeholder="Descreva as melhorias desta versão..."
                      className="w-full rounded-lg border border-white/10 bg-ground px-3 py-2 text-xs text-ink"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={relLatest}
                      onChange={(e) => setRelLatest(e.target.checked)}
                      className="accent-accent"
                    />
                    Marcar como versão mais recente desta plataforma
                  </label>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full rounded-xl bg-accent py-2.5 text-xs font-bold text-accent-ink cursor-pointer"
                  >
                    Publicar Release
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {releases.map((rel) => (
                    <div
                      key={rel.id}
                      className="rounded-2xl border border-white/[0.08] bg-surface p-4 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-ink">v{rel.version}</span>
                          <span className="rounded bg-ground px-2 py-0.5 text-[11px] text-muted">
                            {rel.platform}
                          </span>
                          {rel.is_latest && (
                            <span className="rounded bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                              LATEST
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted">{rel.changelog}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteRelease(rel.id, rel.version)}
                        className="rounded-lg border border-danger/30 bg-danger/10 p-2 text-rose-300 hover:bg-danger/20 cursor-pointer"
                        title="Remover release"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: SITE CONFIG */}
            {tab === 'config' && config && (
              <form
                onSubmit={handleSaveConfig}
                className="rounded-2xl border border-white/10 bg-surface p-6 space-y-4 max-w-3xl"
              >
                <h2 className="font-display text-base font-bold text-ink">Configurações Globais do Site</h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-muted">Versão em Destaque</label>
                    <input
                      type="text"
                      value={config.app_version}
                      onChange={(e) => setConfig({ ...config, app_version: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">Dias de Teste Gratuito</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={config.trial_days}
                      onChange={(e) => setConfig({ ...config, trial_days: Number(e.target.value) })}
                      className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">Código AFTVnews Downloader</label>
                    <input
                      type="text"
                      value={config.downloader_code || ''}
                      onChange={(e) => setConfig({ ...config, downloader_code: e.target.value })}
                      placeholder="Ex: 7285631"
                      className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">E-mail de Suporte / DMCA (opcional)</label>
                    <input
                      type="email"
                      value={config.support_email || ''}
                      onChange={(e) => setConfig({ ...config, support_email: e.target.value })}
                      placeholder="suporte@vistuno.com"
                      className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 text-xs text-ink"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-muted">URL do Web App</label>
                  <input
                    type="url"
                    value={config.web_app_url}
                    onChange={(e) => setConfig({ ...config, web_app_url: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-muted">URL Direta do APK Android TV (opcional)</label>
                  <input
                    type="url"
                    value={config.download_apk_url || ''}
                    onChange={(e) => setConfig({ ...config, download_apk_url: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 font-mono text-xs text-ink"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-muted">Banner de Anúncio no Topo</label>
                  <input
                    type="text"
                    value={config.announcement_banner || ''}
                    onChange={(e) => setConfig({ ...config, announcement_banner: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-ground px-3 py-2 text-xs text-ink"
                  />
                </div>

                <label className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-ground p-3.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.commercial_mode}
                    onChange={(e) => setConfig({ ...config, commercial_mode: e.target.checked })}
                    className="accent-accent"
                  />
                  <span>
                    <strong className="text-ink">Ativar Modo Comercial</strong> — desmarque para manter o site em
                    aviso de lançamento gratuito v1.0.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-accent-ink cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  {saving ? 'Salvando...' : 'Salvar Configurações'}
                </button>
              </form>
            )}

            {/* TAB 6: INBOX (WAITLIST / SUPPORT / DMCA) */}
            {tab === 'inbox' && (
              <section className="rounded-2xl border border-white/[0.08] bg-surface p-5 space-y-4">
                <h2 className="font-display text-base font-bold text-ink">
                  Caixa de Entrada (Suporte, Lista de Espera &amp; DMCA)
                </h2>
                {messages.length === 0 ? (
                  <p className="text-xs text-muted py-6 text-center">Nenhuma mensagem recebida ainda.</p>
                ) : (
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <article
                        key={m.id}
                        className="rounded-xl border border-white/[0.08] bg-ground p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-accent">
                              {m.category}
                            </span>
                            <strong className="text-ink">{m.name}</strong>
                            <span className="text-muted">({m.email})</span>
                          </div>
                          <select
                            value={m.status}
                            onChange={(e) =>
                              void handleUpdateMessageStatus(
                                m.id,
                                e.target.value as ContactMessage['status']
                              )
                            }
                            className="rounded-lg border border-white/10 bg-surface px-2.5 py-1 text-xs text-ink"
                          >
                            <option value="open">Aberta</option>
                            <option value="in_progress">Em análise</option>
                            <option value="resolved">Resolvida</option>
                          </select>
                        </div>
                        <p className="text-xs leading-relaxed text-muted whitespace-pre-line">{m.message}</p>
                        <p className="font-mono text-[10px] text-muted">
                          {new Date(m.created_at).toLocaleString('pt-BR')}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </main>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-accent/40 bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
