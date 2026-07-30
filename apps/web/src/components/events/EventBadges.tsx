'use client';

import { Badge } from '@shared/ui';
import { cn } from '@shared/ui/lib/utils';
import * as React from 'react';

export type EventsTab = 'UPCOMING' | 'PAST';

export default function EventsBadges({
  value,
  upcomingCount = 0,
  pastCount = 0,
  onChange,
}: {
  value: EventsTab;
  upcomingCount?: number;
  pastCount?: number;
  onChange: (v: EventsTab) => void;
}) {
  const item = (label: string, tab: EventsTab, count: number) => {
    const active = value === tab;
    return (
      <button
        type="button"
        onClick={() => onChange(tab)}
        className={cn(
          'inline-flex h-9 items-center gap-2 rounded-full px-3 py-1 text-sm',
          'transition-colors',
          active
            ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700',
        )}>
        <span>{label}</span>
        <Badge
          variant="secondary"
          className={cn(
            'rounded-full px-2 py-0 text-xs',
            active
              ? 'bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white'
              : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200',
          )}>
          {count}
        </Badge>
      </button>
    );
  };

  return (
    <div className="mt-4 flex items-center gap-2">
      {item('Upcoming', 'UPCOMING', upcomingCount)}
      {item('Past', 'PAST', pastCount)}
    </div>
  );
}
