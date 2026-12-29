import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Central do Usuário',
  description:
    'Acesse sua conta VISTUNO para consultar situação cadastral, gerenciar dispositivos vinculados, configurar 2FA ou solicitar exclusão de dados.',
  alternates: {
    canonical: `${SITE_URL}/conta`,
  },
};

export default function ContaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
