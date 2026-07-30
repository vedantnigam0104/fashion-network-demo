'use client';

import AuthenticatedNavbar from '@/src/components/home/AuthenticatedNavbar';
import BottomNavbar from '@/src/components/home/BottomNavbar';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';

interface DashboardClientLayoutProps {
  userToken: any;
  links: { name: string; path: string; external?: boolean }[];
  children: React.ReactNode;
}

export default function DashboardClientLayout({
  userToken,
  links,
  children,
}: DashboardClientLayoutProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const pathname = usePathname();

  // Routes where we want to hide the bottom navbar (mobile footer)
  const hideBottomNavbarRoutes = [
    '/business-portal/edit',
    '/business/edit', // Hide bottom navbar on business edit page
  ];

  const shouldHideBottomNavbar = hideBottomNavbarRoutes.some((route) =>
    pathname.includes(route),
  );

  return (
    <section className="relative h-full w-full bg-[#F0F2F5] pt-16 dark:bg-[#18191A] md:pt-[72px]">
      {userToken && (
        <AuthenticatedNavbar
          userToken={userToken}
          links={links}
          createOpen={createOpen}
          setCreateOpen={setCreateOpen}
        />
      )}
      {children}
      {!shouldHideBottomNavbar && (
        <BottomNavbar links={links} setCreateOpen={setCreateOpen} />
      )}
    </section>
  );
}
