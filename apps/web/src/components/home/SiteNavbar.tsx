'use client';

import { useState } from 'react';
import AuthenticatedNavbar from '@/src/components/home/AuthenticatedNavbar';
import Navbar from '@/src/components/home/Navbar';
import { authenticatedNavLinks } from '@/src/lib/navLinks';

/**
 * Renders the SAME AuthenticatedNavbar used across the whole dashboard
 * — not a stand-in, not a swapped button — whenever a real session is
 * present, even on pages that live under the public (auth) route group
 * (the landing page, /business, /castings, etc). This is what makes
 * clicking the brand name from inside the dashboard land on a page
 * that still looks and behaves fully authenticated, instead of
 * reverting to the logged-out navbar.
 */
export default function SiteNavbar({ userToken }: { userToken: any }) {
  const [createOpen, setCreateOpen] = useState(false);

  if (userToken) {
    return (
      <AuthenticatedNavbar
        userToken={userToken}
        links={authenticatedNavLinks}
        createOpen={createOpen}
        setCreateOpen={setCreateOpen}
      />
    );
  }

  return <Navbar />;
}
