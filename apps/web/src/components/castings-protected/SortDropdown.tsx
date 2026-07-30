import { type SortKey } from '@/src/types/castings';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import { cn } from '@shared/ui/lib/utils';

function SortDropdown({
  sort,
  onChange,
}: {
  sort: SortKey;
  onChange: (s: SortKey) => void;
}) {
  const items: { key: SortKey; label: string }[] = [
    { key: 'LATEST_DATE_FIRST', label: 'Latest Date First' },
    { key: 'OLDER_DATE_FIRST', label: 'Older Date First' },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-2 ps-0 md:ps-8">
          <span className="inline text-sm">Sort by:</span>
          <span className="text-sm">
            {sort === 'LATEST_DATE_FIRST'
              ? 'Latest Date First'
              : 'Older Date First'}
          </span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 rounded-md border border-neutral-200 bg-white p-1 shadow-md dark:border-neutral-700 dark:bg-neutral-800">
        {items.map((item) => {
          const isActive = sort === item.key;
          return (
            <DropdownMenuItem
              key={item.key}
              onClick={() => onChange(item.key)}
              className={cn(
                'cursor-pointer rounded-md px-3 py-2 text-sm transition-colors',
                // active styles
                isActive &&
                  'bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white',
                // inactive styles
                !isActive &&
                  'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700',
              )}>
              {item.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default SortDropdown;
