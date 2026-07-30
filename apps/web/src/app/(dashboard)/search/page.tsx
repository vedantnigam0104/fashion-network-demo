'use client';

import DemoExplore from '@/src/components/dashboard-demo/DemoExplore';

/**
 * Search now runs entirely on local mock data -- no demo/production
 * branch, the mock version is the only Search experience now.
 */
export default function SearchResultsPage() {
  return <DemoExplore />;
}
