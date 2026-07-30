'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, X } from 'lucide-react';

import { Calendar } from '../Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';

import { cn } from '../lib/utils';

export type DatePicker = {
  value: Date | null | undefined;
  onChange: (date: Date | null) => void;
  onBlur?: (e?: any) => void;

  placeholder?: string; // default: MM/DD/YYYY
  displayFormat?: string; // default: 'MM/dd/yyyy'
  className?: string; // wrapper
  triggerClassName?: string; // button-look trigger
  contentClassName?: string; // popover panel
  disabled?: boolean;
  required?: boolean;
  error?: string;

  /** min/max selectable dates (inclusive) */
  fromDate?: Date;
  toDate?: Date;

  /** quick helpers */
  disablePast?: boolean; // ignores fromDate if set
  disableFuture?: boolean; // ignores toDate if set

  /** render a small clear (x) button inside the trigger */
  clearable?: boolean;
  /** optional aria-label for the trigger */
  ariaLabel?: string;
};

export function DatePicker({
  value,
  onChange,
  onBlur,
  placeholder = 'MM/DD/YYYY',
  displayFormat = 'MM/dd/yyyy',
  className,
  triggerClassName,
  contentClassName,
  disabled,
  required,
  error,
  fromDate,
  toDate,
  disablePast,
  disableFuture,
  clearable = true,
  ariaLabel,
}: DatePicker) {
  const [open, setOpen] = React.useState(false);

  // derive final from/to based on helpers
  const today = React.useMemo(() => new Date(), []);
  const finalFrom = React.useMemo(
    () => (disablePast ? startOfDay(today) : fromDate),
    [disablePast, fromDate, today],
  );
  const finalTo = React.useMemo(
    () => (disableFuture ? endOfDay(today) : toDate),
    [disableFuture, toDate, today],
  );

  function handleSelect(d?: Date) {
    // Shadcn Calendar sends undefined when clicking the selected date again
    onChange(d ?? null);
    // keep the popover open to allow quick corrections
    // if you want to auto-close:
    setOpen(false);
  }

  function clear(e: React.MouseEvent) {
    e.stopPropagation();
    onChange(null);
  }

  return (
    <div className={cn('w-full', className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label={ariaLabel}
            disabled={disabled}
            data-empty={!value}
            className={cn(
              // Input-look trigger
              'relative flex h-10 w-full items-center gap-2 rounded-md border px-3 text-left text-sm',
              'border-neutral-200 bg-white text-neutral-900',
              'dark:border-neutral-700 dark:bg-neutral-700 dark:text-neutral-100',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400',
              'data-[empty=true]:text-neutral-500 dark:data-[empty=true]:text-neutral-400',
              disabled && 'opacity-60',
              triggerClassName,
            )}>
            <CalendarIcon className="h-4 w-4 shrink-0 opacity-70" />
            <span className="truncate">
              {value ? format(value, displayFormat) : placeholder}
            </span>

            {clearable && value && !disabled ? (
              <span className="ml-auto flex items-center">
                <X
                  className="h-4 w-4 opacity-60 hover:opacity-90"
                  onClick={clear}
                  aria-hidden
                />
              </span>
            ) : null}
          </button>
        </PopoverTrigger>

        <PopoverContent
          className={cn('w-auto p-0', contentClassName)}
          align="start"
          side="bottom">
          <Calendar
            mode="single"
            selected={value ?? undefined}
            onSelect={handleSelect}
            onDayBlur={onBlur ? onBlur : () => {}}
            // Disable out-of-range dates
            fromDate={finalFrom}
            toDate={finalTo}
            // Disabled match (optional)
            disabled={(date) => {
              if (finalFrom && date < startOfDay(finalFrom)) return true;
              if (finalTo && date > endOfDay(finalTo)) return true;
              return false;
            }}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      {/* error/helper */}
      {error ? (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** utils */
function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
function endOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}
