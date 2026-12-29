import { createClient } from '@supabase/supabase-js';
import type { Plan, Release, SiteConfig } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://usrcuzaqreenotbclrxf.supabase.co';
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_22Zbe7lmmzj84NzjryEqhw_2JyMq8K5';

export const FALLBACK_CONFIG: SiteConfig = {
  id: 'default',
  app_version: '1.0.0',
  web_app_url: 'https://edipofelipeoliveira-cyber.github.io/vistuno/',
  download_apk_url: '',
  downloader_code: '',
  support_email: '',
  trial_days: 5,
  commercial_mode: false,
  announcement_banner:
    'VISTUNO v1.0.0 — Reprodutor independente sem anúncios. Traga sua própria lista M3U ou Xtream Codes.',
  updated_at: new Date().toISOString(),
};

export const FALLBACK_PLANS: Plan[] = [
  {
    id: 'fallback-trial',
    slug: 'trial',
    name: 'Avaliação Completa',
    tagline: '5 dias grátis com todos os recursos liberados — sem cartão.',
    price_brl_cents: 0,
    price_usd_cents: 0,
    billing_interval: 'free',
    max_devices: 2,
    features: [
      'Acesso completo por 5 dias',
      'Xtream Codes, M3U e EPG automático 24h',
      'VISTUNO KIDS com PIN parental e 4 mundos',
      'Player Cinema 2 camadas + Buffer antitravamento',
      'Zero anúncios durante e após o teste',
    ],
    highlighted: false,
    active: true,
    sort_order: 1,
    updated_at: new Date().toISOString(),
  },
  {
    id: 'fallback-yearly',
    slug: 'yearly',
    name: 'Vistuno Pro Anual',
    tagline: 'Licença anual para toda a família em até 5 telas.',
    price_brl_cents: 3990,
    price_usd_cents: 799,
    billing_interval: 'yearly',
    max_devices: 5,
    features: [
      'Até 5 dispositivos (Android TV, Google TV, Fire TV e Web)',
      'Até 3 perfis isolados + VISTUNO KIDS com PIN',
      'Multi-Tela simultânea (2 a 4 canais ao vivo)',
      'Remapeamento completo de controle remoto Multi-TV',
      'Atualizações contínuas sem propagandas',
    ],
    highlighted: true,
    active: true,
    sort_order: 2,
    updated_at: new Date().toISOString(),
  },
  {
    id: 'fallback-lifetime',
    slug: 'lifetime',
    name: 'Vistuno Vitalício',
    tagline: 'Pagamento único. Licença permanente do reprodutor.',
    price_brl_cents: 12990,
    price_usd_cents: 2499,
    billing_interval: 'lifetime',
    max_devices: 5,
    features: [
      'Pagamento único — sem mensalidade ou renovação',
      'Até 5 dispositivos vinculados à sua conta',
      'Todos os recursos Pro + futuras atualizações v1.x',
      'Proteção de conta com 2FA (Autenticação em dois fatores)',
      'Acesso prioritário a novos recursos de player',
    ],
    highlighted: false,
    active: true,
    sort_order: 3,
    updated_at: new Date().toISOString(),
  },
];

export const FALLBACK_RELEASES: Release[] = [
  {
    id: 'fallback-web',
    version: '1.0.0',
    platform: 'web',
    download_url: 'https://edipofelipeoliveira-cyber.github.io/vistuno/',
    sha256: '',
    changelog:
      'Versão inicial v1.0.0 Web/PWA: navegação D-Pad 120fps, Home Full-Bleed, EPG 24h, VISTUNO KIDS com PIN parental, remapeamento de controle remoto e Player Cinema 2 camadas com 5 perfis de buffer.',
    is_latest: true,
    published_at: new Date().toISOString(),
  },
  {
    id: 'fallback-android',
    version: '1.0.0',
    platform: 'android_tv',
    download_url: '',
    sha256: '',
    changelog:
      'Build Android TV / Google TV / Fire TV (Capacitor + ponte D-Pad nativa para teclas MENU, INFO, CH+/CH- e cores).',
    is_latest: true,
    published_at: new Date().toISOString(),
  },
];

export async function getPublicSiteData(): Promise<{
  config: SiteConfig;
  plans: Plan[];
  releases: Release[];
}> {
  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      db: { schema: 'vistuno' },
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const [configRes, plansRes, releasesRes] = await Promise.all([
      supabase.from('site_config').select('*').eq('id', 'default').maybeSingle(),
      supabase.from('plans').select('*').eq('active', true).order('sort_order', { ascending: true }),
      supabase.from('releases').select('*').order('published_at', { ascending: false }).limit(20),
    ]);

    return {
      config: (configRes.data as SiteConfig | null) ?? FALLBACK_CONFIG,
      plans:
        Array.isArray(plansRes.data) && plansRes.data.length > 0
          ? (plansRes.data as Plan[])
          : FALLBACK_PLANS,
      releases:
        Array.isArray(releasesRes.data) && releasesRes.data.length > 0
          ? (releasesRes.data as Release[])
          : FALLBACK_RELEASES,
    };
  } catch {
    return {
      config: FALLBACK_CONFIG,
      plans: FALLBACK_PLANS,
      releases: FALLBACK_RELEASES,
    };
  }
}
