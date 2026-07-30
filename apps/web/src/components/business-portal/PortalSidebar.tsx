'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/business-portal-business-details', label: 'Create New Portal' },
  { href: '/portals/published-portals', label: 'My Published Portals' },
  { href: '/portals/draft-portals', label: 'My Portal Drafts' },
  { href: '/portals/shared-portals', label: 'Portals shared with me' },
] as const;

export default function PortalSidebar() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {LINKS.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-foreground text-background'
                : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
            }`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
