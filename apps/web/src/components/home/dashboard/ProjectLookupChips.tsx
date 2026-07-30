// components/home/dashboard/ProjectsLookupChips.tsx
'use client';

import * as React from 'react';
import { cn } from '@shared/ui/lib/utils';
import { Badge } from '@shared/ui';

const OPTIONS = [
  'All',
  'Fashion Design',
  'Illustration',
  'Modeling',
  'Photography',
  'Videography',
] as const;

export type LookupChip = (typeof OPTIONS)[number];

export default function ProjectsLookupChips({
  values,
  onChange,
  className,
}: {
  values: LookupChip[];
  onChange: (next: LookupChip[]) => void;
  className?: string;
}) {
  const isAllOnly =
    values.length === 0 || (values.length === 1 && values[0] === 'All');

  const toggle = (opt: LookupChip) => {
    if (opt === 'All') {
      // Clicking All resets selection to only All
      onChange(['All']);
      return;
    }
    // For non-All, remove All if present then toggle item
    const base = (
      isAllOnly ? [] : values.filter((v) => v !== 'All')
    ) as LookupChip[];
    const exists = base.includes(opt);
    const next = exists ? base.filter((v) => v !== opt) : [...base, opt];

    // If nothing left, fall back to All
    onChange(next.length ? next : (['All'] as LookupChip[]));
  };

  const isActive = (opt: LookupChip) =>
    opt === 'All' ? isAllOnly : values.includes(opt);

  return (
    <div
      role="tablist"
      aria-label="Project type"
      className={cn('flex flex-wrap justify-center items-center gap-3', className)}>
      {OPTIONS.map((opt) => {
        const active = isActive(opt);
        return (
          <button
            key={opt}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => toggle(opt)}
            className="focus:outline-none">
            <Badge
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm text-inter font-semibold transition-colors',
                'border-neutral-200 bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
                'dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700',
                active && [
                  'border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-900',
                  'dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-100',
                ],
                'focus-visible:ring-2 focus-visible:ring-neutral-300 focus-visible:ring-offset-2 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-900',
              )}>
              {opt}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
