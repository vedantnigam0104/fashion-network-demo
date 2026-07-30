'use client';
import DemoPortalEdit from '@/src/components/dashboard-demo/DemoPortalEdit';

/**
 * Reuses the same consolidated portal form used by /business/edit --
 * this route was step 1 of the real multi-step creation wizard.
 */
export default function DescribeBusinessPage() {
  return <DemoPortalEdit />;
}
