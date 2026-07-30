'use client';

/**
 * NetworkTabs — left-rail navigation for the Network section.
 * React port of `network-tabs.component.html`, same 7 destinations in the
 * same order, same URLs (`/network/...`).
 */

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Users,
  Link2,
  Bell,
  Star,
  Contact,
  UsersRound,
  CalendarDays,
} from 'lucide-react';

const TABS = [
  { href: '/network/subscribers', label: 'Subscribers', icon: Bell },
  { href: '/network/connections', label: 'Connections', icon: Link2 },
  { href: '/network/subscriptions', label: 'Subscriptions', icon: Users },
  {
    href: '/network/subscribed-trendsetters',
    label: 'Subscribed Trendsetters',
    icon: Star,
  },
  { href: '/network/contacts', label: 'Contacts', icon: Contact },
  { href: '/network/groups', label: 'Groups', icon: UsersRound },
  { href: '/network/events', label: 'Events', icon: CalendarDays },
] as const;

export default function NetworkTabs() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-foreground text-background'
                : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
            }`}>
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
