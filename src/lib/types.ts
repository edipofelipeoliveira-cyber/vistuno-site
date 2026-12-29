export interface SiteConfig {
  id: string;
  app_version: string;
  web_app_url: string;
  download_apk_url: string;
  downloader_code: string;
  support_email: string;
  trial_days: number;
  commercial_mode: boolean;
  announcement_banner: string;
  updated_at: string;
}

export interface Plan {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price_brl_cents: number;
  price_usd_cents: number;
  billing_interval: 'free' | 'monthly' | 'yearly' | 'lifetime';
  max_devices: number;
  features: string[];
  highlighted: boolean;
  active: boolean;
  sort_order: number;
  updated_at: string;
}

export interface Release {
  id: string;
  version: string;
  platform: 'android_tv' | 'web' | 'ios' | 'windows';
  download_url: string;
  sha256: string;
  changelog: string;
  is_latest: boolean;
  published_at: string;
}

export interface UserAccount {
  id: string;
  email: string;
  username: string | null;
  role: 'user' | 'admin';
  account_status: 'trial' | 'active' | 'limited' | 'suspended';
  plan_slug: string | null;
  trial_started_at: string;
  trial_ends_at: string;
  subscription_ends_at: string | null;
  max_devices: number;
  mfa_enabled: boolean;
  accepted_terms_version: string | null;
  accepted_terms_at: string | null;
  preferred_locale: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface DeviceRecord {
  id: string;
  account_id: string;
  device_name: string;
  platform: string;
  device_fingerprint: string;
  last_seen_at: string;
  revoked: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  category: 'support' | 'waitlist' | 'dmca' | 'partnership';
  name: string;
  email: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  created_at: string;
}

export interface AuditLog {
  id: number;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  target_table: string;
  target_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
}

export function formatCurrency(cents: number, locale: 'pt' | 'en' | 'es'): string {
  if (cents <= 0) {
    return locale === 'en' ? 'Free' : locale === 'es' ? 'Gratis' : 'Grátis';
  }
  if (locale === 'pt') {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
