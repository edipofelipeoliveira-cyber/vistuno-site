'use client';

import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://usrcuzaqreenotbclrxf.supabase.co';
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_22Zbe7lmmzj84NzjryEqhw_2JyMq8K5';

export function createVistunoBrowserClient() {
  return createBrowserClient(supabaseUrl, supabaseKey, {
    db: { schema: 'vistuno' },
  });
}

export function isAdminUser(user: { app_metadata?: Record<string, unknown> } | null | undefined): boolean {
  return user?.app_metadata?.vistuno_role === 'admin';
}
