'use client';

import DemoExplore from '@/src/components/dashboard-demo/DemoExplore';

/**
 * Discover -- this route (not /search) is the actual "Discover" nav
 * item, and was still rendering the real, backend-wired ProjectsList
 * component, which is why it appeared empty with no data. Now runs on
 * the same mock Explore experience (Creators/Vendors/Venues, each
 * backed by a known-working service) used at /search.
 */
export default function DiscoverPage(_props: { userToken?: string }) {
  return <DemoExplore />;
}
