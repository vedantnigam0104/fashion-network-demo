'use client';
import * as React from 'react';
import { Chip } from '../Chip';
import { Input } from '../Input';
import { cn } from '../lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';

export type Option = { label: string; value: string };

export interface MultiSelectProps {
  options: Option[];
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  className?: string; // styles the trigger
  contentClassName?: string; // styles the dropdown
  disabled?: boolean;
  maxDropdownHeight?: number;
  maxItems?: number; // cap selected items

  /** Optional async loader (debounced). If provided, component will call it with the debounced query. */
  loadOptions?: (query: string) => Promise<Option[]>;
  debounceMs?: number;

  /** Fixed helper text rendered inside the field (under chips/placeholder). */
  fixedHelperText?: string;

  /** Allow adding custom values by pressing Enter or comma */
  allowCustomValues?: boolean;

  /** Hide dropdown when no results found (useful for async loaders like Google Places) */
  hideDropdownOnNoResults?: boolean;
}

/** Tiny local debounce hook (keeps file self-contained). */
function useDebouncedValue<T>(value: T, delay = 300) {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Select…',
  className,
  contentClassName,
  disabled,
  maxDropdownHeight = 240,
  maxItems,
  loadOptions,
  debounceMs = 300,
  fixedHelperText,
  allowCustomValues = false,
  hideDropdownOnNoResults = false,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const [selectedChipIndex, setSelectedChipIndex] = React.useState<
    number | null
  >(null);

  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);

  // Async options (opt-in)
  const [remote, setRemote] = React.useState<Option[] | null>(null);
  const [loadingRemote, setLoadingRemote] = React.useState(false);
  const debounced = useDebouncedValue(search, debounceMs);

  React.useEffect(() => {
    if (!loadOptions) return;
    let ignore = false;
    const run = async () => {
      setLoadingRemote(true);
      try {
        const res = await loadOptions(debounced.trim());
        if (!ignore) setRemote(Array.isArray(res) ? res : []);
      } catch {
        if (!ignore) setRemote([]);
      } finally {
        if (!ignore) setLoadingRemote(false);
      }
    };
    run(); // call even for empty query
    return () => {
      ignore = true;
    };
  }, [debounced, loadOptions]);

  const effectiveOptions = React.useMemo<Option[]>(() => {
    const baseOptions = loadOptions ? (remote ?? []) : options;

    if (!allowCustomValues) {
      return baseOptions;
    }

    // Add custom values that aren't already in the options
    const existingValues = new Set(baseOptions.map((o) => o.value));
    const customOptions = value
      .filter((v) => !existingValues.has(v))
      .map((v) => ({ label: v, value: v }));

    return [...baseOptions, ...customOptions];
  }, [loadOptions, remote, options, allowCustomValues, value]);

  const byValue = React.useMemo(
    () => new Map(effectiveOptions.map((o) => [o.value, o] as const)),
    [effectiveOptions],
  );

  const selected = React.useMemo(
    () => value.map((v) => byValue.get(v)).filter(Boolean) as Option[],
    [value, byValue],
  );

  const available = React.useMemo(
    () => effectiveOptions.filter((o) => !value.includes(o.value)),
    [effectiveOptions, value],
  );

  // Local filter only for static mode; async mode assumes server-side filtering
  const filtered = React.useMemo(() => {
    if (loadOptions) return available;
    const term = search.trim().toLowerCase();
    if (!term) return available;
    return available.filter(
      (o) =>
        o.label.toLowerCase().includes(term) ||
        o.value.toLowerCase().includes(term),
    );
  }, [available, search, loadOptions]);

  const canAddMore = maxItems ? value.length < maxItems : true;

  // Auto-close dropdown when no results and hideDropdownOnNoResults is true
  React.useEffect(() => {
    if (
      hideDropdownOnNoResults &&
      open &&
      !loadingRemote &&
      filtered.length === 0
    ) {
      setOpen(false);
    }
  }, [hideDropdownOnNoResults, open, loadingRemote, filtered.length]);

  const add = (val: string) => {
    if (!canAddMore || value.includes(val)) return;
    onChange([...value, val]);
    setSearch('');
    setSelectedChipIndex(null);
  };

  const addCustomValue = () => {
    if (!allowCustomValues || !search.trim()) return false;
    const trimmed = search.trim();
    if (value.includes(trimmed)) {
      setSearch('');
      return false;
    }
    if (!canAddMore) return false;

    onChange([...value, trimmed]);
    setSearch('');
    setSelectedChipIndex(null);
    return true;
  };

  const remove = (val: string) => {
    onChange(value.filter((v) => v !== val));
    setSelectedChipIndex(null);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  // Focus input when opening (we also disable Radix auto-focus to avoid close-on-first-click)
  React.useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  // Keep selection index valid
  React.useEffect(() => {
    if (selectedChipIndex != null && selectedChipIndex >= value.length) {
      setSelectedChipIndex(null);
    }
  }, [value.length, selectedChipIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle custom value addition
    if (allowCustomValues && (e.key === 'Enter' || e.key === ',')) {
      e.preventDefault();
      if (addCustomValue()) {
        return;
      }
    }

    if (e.key === 'Backspace' && search === '') {
      e.preventDefault();
      if (value.length === 0) return;
      if (selectedChipIndex == null) {
        setSelectedChipIndex(value.length - 1);
        return;
      }
      const idx = selectedChipIndex;
      const val = value[idx];
      if (val) remove(val);
      return;
    }
    if (selectedChipIndex != null && e.key.length === 1) {
      setSelectedChipIndex(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedChipIndex != null) setSelectedChipIndex(null);
    setSearch(e.target.value);
  };

  // ---- SCROLL FIX HELPERS ----
  const stopWheelIfScrollable = (e: React.WheelEvent) => {
    const el = listRef.current;
    if (!el) return;
    const dy = (e as unknown as WheelEvent).deltaY ?? 0;
    const atTop = el.scrollTop <= 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    // If we can scroll further inside the list, don't let the page scroll
    if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) {
      e.stopPropagation();
      // Not preventing default keeps momentum smooth while still capturing the wheel at this layer
    }
  };

  return (
    // modal={false} avoids focus trapping and reduces outside-dismiss edge cases during initial click
    <Popover open={open} onOpenChange={setOpen} modal={false}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          data-ms-trigger="true"
          className={cn(
            'min-h-10 w-full rounded-md bg-gray-100 px-3 text-left text-sm dark:bg-neutral-700 dark:text-neutral-100',
            'focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:focus:ring-neutral-600',
            disabled && 'opacity-60',
            selected.length > 0 || fixedHelperText ? 'py-2' : '',
            className,
          )}
          aria-haspopup="listbox"
          aria-expanded={open}>
          {/* Chips + inline search input */}
          <div
            className={cn(
              'flex w-full flex-wrap items-center gap-2',
              selected.length === 0 &&
                !search &&
                !fixedHelperText &&
                'text-neutral-500 dark:text-neutral-300/70',
            )}>
            {selected.length > 0 ? (
              <>
                {selected.map((opt, i) => (
                  <Chip
                    key={opt.value}
                    size="md"
                    variant="soft"
                    selected={i === selectedChipIndex}
                    aria-selected={i === selectedChipIndex}
                    onClick={() => setSelectedChipIndex(i)}
                    onRemove={() => remove(opt.value)}>
                    {opt.label}
                  </Chip>
                ))}
                <div className="min-w-[120px] flex-1">
                  <Input
                    ref={inputRef}
                    value={search}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setOpen(true)}
                    appearance="ghost"
                    placeholder=""
                  />
                </div>
              </>
            ) : (
              <div className="flex w-full items-center">
                <Input
                  ref={inputRef}
                  value={search}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setOpen(true)}
                  appearance="ghost"
                  placeholder={placeholder}
                />
              </div>
            )}
          </div>

          {fixedHelperText ? (
            <div className="mt-1 w-full text-xs text-neutral-500 dark:text-neutral-400">
              {fixedHelperText}
            </div>
          ) : null}
        </button>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="start"
        className={cn(
          'z-[999] w-[var(--radix-popover-trigger-width)] rounded-md border p-0 shadow-2xl',
          'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-800',
          contentClassName,
        )}
        // Some browsers treat scrollbar drags as outside pointer downs; guard them.
        onPointerDownOutside={(e) => {
          const t = e.target as HTMLElement | null;
          if (
            t?.closest('[data-ms-trigger="true"]') ||
            t?.closest('[data-ms-listbox="true"]')
          ) {
            e.preventDefault();
          }
        }}
        // Stop wheel bubbling at the content wrapper level too (extra safety)
        onWheelCapture={(e) => {
          stopWheelIfScrollable(e);
        }}
        // Mobile/touch: allow vertical panning inside the popover
        style={{ touchAction: 'pan-y' }}>
        <div
          ref={listRef}
          data-ms-listbox="true"
          role="listbox"
          aria-multiselectable="true"
          className="max-h-[var(--ms-height)] overflow-y-auto overscroll-contain py-1"
          style={{ ['--ms-height' as any]: `${maxDropdownHeight}px` }}
          // Stop wheel bubbling when the list can continue scrolling
          onWheelCapture={stopWheelIfScrollable}
          // Prevent key events from escaping and closing the popover
          onKeyDownCapture={(e) => {
            // Keep arrow/page/home/end navigation inside the list
            if (
              [
                'ArrowDown',
                'ArrowUp',
                'PageDown',
                'PageUp',
                'Home',
                'End',
              ].includes(e.key)
            ) {
              e.stopPropagation();
            }
          }}>
          {loadingRemote ? (
            <div className="px-3 py-3 text-sm text-gray-500 dark:text-neutral-400">
              Searching…
            </div>
          ) : filtered.length > 0 ? (
            filtered.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={value.includes(opt.value)}
                onClick={() => add(opt.value)}
                className={cn(
                  'w-full cursor-pointer px-3 py-4 text-left text-sm transition',
                  'text-neutral-500 hover:bg-gray-50 dark:text-neutral-300/70 dark:hover:bg-neutral-700',
                  !canAddMore && 'cursor-not-allowed opacity-60',
                )}
                disabled={!canAddMore}>
                {opt.label}
              </button>
            ))
          ) : !hideDropdownOnNoResults ? (
            <div className="px-3 py-2 text-sm text-gray-500 dark:text-neutral-400">
              {search && allowCustomValues && canAddMore
                ? `No results found. Press Enter to add "${search}"`
                : search || loadOptions
                  ? 'No results found'
                  : 'No more options available'}
            </div>
          ) : null}
        </div>
      </PopoverContent>
    </Popover>
  );
}
