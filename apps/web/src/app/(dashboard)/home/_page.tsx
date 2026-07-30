'use client';

import DashboardFeed from '@/src/components/dashboard-demo/DashboardFeed';

/**
 * Home now runs entirely on local mock data (packages/api real calls
 * removed) -- no demo/production branch anymore, per direction: the
 * mock-data version IS the app now, not a separate mode.
 */
const Home = (_props: { userTokenRaw?: string }) => {
  return <DashboardFeed />;
};

export default Home;
