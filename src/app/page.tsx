import React from 'react';
import { getPublicSiteData } from '@/lib/public-data';
import { LandingClient } from '@/components/LandingClient';

export const revalidate = 60;

export default async function HomePage() {
  const { config, plans, releases } = await getPublicSiteData();
  return <LandingClient config={config} plans={plans} releases={releases} />;
}
