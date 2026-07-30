'use client';

import Footer from '@/src/components/home/Footer';
import { usePathname } from 'next/navigation';

const ConditionalFooter = () => {
  const pathname = usePathname();

  // Routes where we want to hide the footer
  const hideFooterRoutes = [
    '/business-portal/edit',
    '/business/edit', // Hide footer on business edit page
    '/messenger', // Keep existing messenger logic
    '/events/create'
  ];

  const shouldHideFooter = hideFooterRoutes.some((route) =>
    pathname.includes(route),
  );

  if (shouldHideFooter) {
    return null;
  }

  return <Footer />;
};

export default ConditionalFooter;
