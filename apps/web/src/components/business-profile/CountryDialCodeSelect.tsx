'use client';

import * as React from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  COUNTRY_OPTIONS,
  toFlagEmoji,
  type CountryOption,
} from './country-codes';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, Popover, PopoverContent, PopoverTrigger } from '@shared/ui';

interface Props {
  value?: CountryOption;
  onChange: (c: CountryOption) => void;
  favorites?: string[];
  className?: string;
}

export default function CountryDialCodeSelect({
  value,
  onChange,
  favorites = ['US', 'GB', 'IN'],
  className,
}: Props) {
  const [open, setOpen] = React.useState(false);

  const favs = React.useMemo(
    () => COUNTRY_OPTIONS.filter((c) => favorites.includes(c.code)),
    [favorites],
  );
  const rest = React.useMemo(
    () => COUNTRY_OPTIONS.filter((c) => !favorites.includes(c.code)),
    [favorites],
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm',
            'bg-transparent text-neutral-700 hover:bg-neutral-100',
            'dark:text-neutral-300 dark:hover:bg-neutral-800',
            className,
          )}
          aria-label="Select country">
          <span className="text-base leading-none">
            {toFlagEmoji(value?.code ?? 'US')}
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-70" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="start"
        sideOffset={6}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="z-[999] w-[360px] max-w-[92vw] p-0">
        <Command shouldFilter>
          <div className="px-2 pb-2 pt-2">
            <CommandInput
              placeholder="Search country or code…"
              className="placeholder:text-neutral-500 dark:placeholder:text-neutral-400"
            />
          </div>

          <CommandList className="max-h-[320px] overflow-y-auto">
            <CommandEmpty className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No country found.
            </CommandEmpty>

            {favs.length > 0 && (
              <>
                <CommandGroup heading="Suggested" className="px-1">
                  {favs.map((c) => (
                    <CountryRow
                      key={c.code}
                      item={c}
                      selected={value?.code === c.code}
                      onSelect={() => {
                        onChange(c);
                        setOpen(false);
                      }}
                    />
                  ))}
                </CommandGroup>
                <CommandSeparator className="mx-2" />
              </>
            )}

            <CommandGroup heading="All Countries" className="px-1">
              {rest.map((c) => (
                <CountryRow
                  key={c.code}
                  item={c}
                  selected={value?.code === c.code}
                  onSelect={() => {
                    onChange(c);
                    setOpen(false);
                  }}
                />
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function CountryRow({
  item,
  selected,
  onSelect,
}: {
  item: CountryOption;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <CommandItem
      value={`${item.name} ${item.dial} ${item.code}`}
      onSelect={onSelect}
      className={cn(
        'flex cursor-pointer items-center gap-3 rounded-md px-2 py-2',
        'text-neutral-900 dark:text-neutral-100',
      )}>
      <span className="text-xl leading-none">{toFlagEmoji(item.code)}</span>
      <div className="flex-1 truncate">
        <div className="truncate text-[15px]">{item.name}</div>
      </div>
      <div className="ml-2 w-16 text-right text-[15px] tabular-nums text-neutral-700 dark:text-neutral-300">
        {item.dial}
      </div>
      {selected && <Check className="ml-1 h-4 w-4 opacity-70" />}
    </CommandItem>
  );
}
