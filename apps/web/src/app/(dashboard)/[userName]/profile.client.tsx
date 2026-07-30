'use client';

import MyProfilePage from '@/src/components/dashboard-demo/MyProfilePage';

/**
 * Runs entirely on local mock data now -- no real backend call.
 * In this single-identity mock world, any /:userName visit renders the
 * same editable profile view as /profile.
 */
export default function ProfilePageClient({ userName: _userName }: { userName: string }) {
  return <MyProfilePage />;
}
