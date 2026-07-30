'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Files, Share2, Star, Archive, Trash2 } from 'lucide-react';

const LINKS = [
  { href: '/locker/all', label: 'All Files', icon: Files },
  { href: '/locker/shared', label: 'Shared with me', icon: Share2 },
  { href: '/locker/starred', label: 'Starred', icon: Star },
  { href: '/locker/archives', label: 'Archives', icon: Archive },
  { href: '/locker/trash', label: 'Trash', icon: Trash2 },
] as const;

export default function LockerSidebar({
  usedBytes,
}: {
  usedBytes: number;
}) {
  const pathname = usePathname();

  // Angular's storage-box.component.ts hardcodes `percentage: number = 12`
  // as a fixed example value — there's no real storage-accounting
  // endpoint on either side. This shows a real (if rough) reading based
  // on what's actually stored locally, against a placeholder plan limit,
  // rather than a hardcoded number — flag if you want this tied to a
  // real quota once a backend exists.
  const limitBytes = 5 * 1024 * 1024 * 1024; // 5GB placeholder plan limit
  const percentage = Math.min(100, Math.round((usedBytes / limitBytes) * 100));
  const usedMB = (usedBytes / (1024 * 1024)).toFixed(1);

  return (
    <div className="space-y-6">
      <nav className="space-y-1">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                  : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
              }`}>
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="rounded-2xl border border-neutral-200 p-4 dark:border-neutral-800">
        <div className="mb-2 text-sm font-medium text-neutral-900 dark:text-white">Storage</div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
          <div
            className="h-full rounded-full bg-[#D4AF37] transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-neutral-500">
          {usedMB} MB used · {percentage}% of 5 GB
        </div>
      </div>
    </div>
  );
}
