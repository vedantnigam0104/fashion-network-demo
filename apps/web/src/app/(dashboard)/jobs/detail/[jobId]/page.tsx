'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Job detail is now shown inline in the unified /jobs split-view page
 * (DemoJobsBoard) -- redirecting here instead of duplicating that UI.
 */
export default function JobDetailRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/jobs');
  }, [router]);
  return null;
}
