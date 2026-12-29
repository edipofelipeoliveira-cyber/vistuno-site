import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vistuno-site.vercel.app';

export const metadata: Metadata = {
  title: 'Exclusão de Conta e Dados',
  description:
    'Solicite a exclusão permanente da sua conta VISTUNO e dados associados conforme LGPD, GDPR e políticas da Google Play.',
  alternates: {
    canonical: `${SITE_URL}/excluir-conta`,
  },
};

export default function DeleteAccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
