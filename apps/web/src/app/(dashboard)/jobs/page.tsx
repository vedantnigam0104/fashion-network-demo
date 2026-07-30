'use client';

import DemoJobsBoard from '@/src/components/dashboard-demo/DemoJobsBoard';

/**
 * Jobs now runs entirely on local mock data -- no demo/production
 * branch, the mock version is the only Jobs experience now.
 */
export default function JobsDashboardPage() {
  return <DemoJobsBoard />;
}
