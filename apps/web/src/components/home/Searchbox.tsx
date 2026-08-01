'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

import { Button, Input } from '@shared/ui';
import { useSearchUsers } from '@/src/services/mockSearchHooks';
import { type User } from '../../../../../packages/api';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@shared/ui';
import Image from 'next/image';
import { MEDIA_DOMAIN } from '../../../../../packages/api/src/env';

export function useDebounced<T>(value: T, delay = 250) {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const id = setTimeout(() => setV(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return v;
}

interface Props {
  defaultType?: string;
  showMobileSearch?: boolean;
  setShowMobileSearch?: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenSearch: React.Dispatch<React.SetStateAction<boolean>>;
  openSearch: boolean;
  placeholder?: string;
  onSelectFromSearch?: (u: User) => void;
  onOpenChange?: (open: boolean) => void;
  isMessengerPath: boolean;
  containerClassName?: string;
  wrapperClassName?: string;
}

export default function SearchBox({
  defaultType = 'ALL',
  showMobileSearch,
  setShowMobileSearch,
  openSearch,
  setOpenSearch,
  onSelectFromSearch,
  onOpenChange,
  placeholder = 'Search THREADWIRE',
  isMessengerPath = false,
  containerClassName = '',
  wrapperClassName=''
}: Props) {
  const router = useRouter();

  const [value, setValue] = React.useState('');
  const [localResults, setLocalResults] = React.useState<User[]>([]);
  const debounced = useDebounced(value, 250);

  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const activeRef = React.useRef(0);
  const lastReqIdRef = React.useRef(0);

  const { mutate, isPending } = useSearchUsers();

  React.useEffect(() => {
    onOpenChange?.(openSearch);
    if (!openSearch) setShowMobileSearch ? setShowMobileSearch(false) : null;
  }, [openSearch, onOpenChange, setShowMobileSearch]);

  React.useEffect(() => {
    if (!debounced.trim()) {
      setLocalResults([]);
      return;
    }
    const reqId = ++lastReqIdRef.current;
    mutate(
      { query: { searchString: debounced, type: defaultType } },
      {
        onSuccess: (resp) => {
          if (reqId === lastReqIdRef.current) {
            setLocalResults(resp.result ?? []);
            setOpenSearch(true);
            onOpenChange?.(true);
          }
        },
      },
    );
  }, [debounced, defaultType, mutate, setOpenSearch, onOpenChange]);

  const selectUser = (u: User) => {
    if (isMessengerPath && onSelectFromSearch) {
      setValue('');
      setLocalResults([]);
      onSelectFromSearch(u);
      return;
    }

    setOpenSearch(false);
    setValue('');
    setLocalResults([]);
    router.push(`/${u.userId}`);
  };

  const handleClear = () => {
    setValue('');
    setLocalResults([]);
    setOpenSearch(false);
    setShowMobileSearch ? setShowMobileSearch(false) : null;
    onOpenChange?.(false);
  };

  return (
    <div
      ref={wrapRef}
      className={`relative w-full max-w-[400px] ${showMobileSearch ? 'flex' : 'hidden'} lg:flex ${wrapperClassName}`}
      role="combobox"
      aria-expanded={openSearch}
      aria-haspopup="listbox">
      <Popover
        open={openSearch}
        onOpenChange={(o) => {
          setOpenSearch(o);
          onOpenChange?.(o);
        }}
        modal={false}>
        <PopoverTrigger asChild>
          <div className={`flex w-full items-center rounded-full bg-neutral-100 px-4 py-1 ring-1 ring-transparent transition focus-within:ring-neutral-300 dark:bg-neutral-800 dark:focus-within:ring-neutral-600 ${containerClassName}`}>
            <Search className="mr-2 h-4 w-4 text-neutral-400 dark:text-neutral-400" />
            <Input
              ref={inputRef}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                activeRef.current = 0;
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (openSearch && localResults[activeRef.current]) {
                    e.preventDefault();
                    selectUser(localResults[activeRef.current]!);
                  } else if (value.trim()) {
                    e.preventDefault();
                    router.push(`/search?q=${encodeURIComponent(value.trim())}`);
                    setOpenSearch(false);
                  }
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  activeRef.current = Math.min(
                    activeRef.current + 1,
                    Math.max(0, localResults.length - 1),
                  );
                  setOpenSearch(true);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  activeRef.current = Math.max(activeRef.current - 1, 0);
                }
              }}
              placeholder={placeholder}
              className="mr-2 h-8 w-full border-0 bg-transparent p-0 text-sm text-neutral-800 placeholder:text-neutral-400 focus-visible:ring-0 dark:text-neutral-100 dark:placeholder:text-neutral-500"
            />
            {value || showMobileSearch ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="h-6 w-6 rounded-full text-neutral-400 hover:bg-neutral-200 hover:text-neutral-600 dark:hover:bg-neutral-700 dark:hover:text-neutral-200"
                aria-label="Clear">
                <X className="h-4 w-4" />
              </Button>
            ) : null}
          </div>
        </PopoverTrigger>

        <PopoverContent
          className="z-[120] w-[var(--radix-popover-trigger-width)] p-0 shadow-lg"
          side="bottom"
          align="start"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            inputRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => e.preventDefault()}>
          <Command className="w-full">
            <CommandEmpty className="px-4 py-3 text-sm text-neutral-500 dark:text-neutral-400">
              {isPending ? 'Searching…' : 'No users found'}
            </CommandEmpty>

            {localResults.length > 0 && (
              <CommandGroup className="max-h-80 overflow-y-auto">
                {localResults.map((u, i) => {
                  const name =
                    u.displayName ||
                    `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim() ||
                    u.emailId ||
                    'User';
                  const username = u.userId;
                  const active = i === activeRef.current;

                  if (isMessengerPath) {
                    const profileURL = u.pictureURL?.includes('common-avatar')
                      ? '/images/common-avatar.png'
                      : `${MEDIA_DOMAIN}1080x1080/${u.pictureURL}`;
                    return (
                      <CommandItem
                        key={`${u.userId}-${i}`}
                        value={name}
                        onSelect={() => {
                          selectUser(u);
                        }}
                        className={
                          active ? 'bg-neutral-100 dark:bg-neutral-800' : ''
                        }>
                        <div className="w-full">
                          <div className="flex items-center gap-3">
                            <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full bg-neutral-100">
                              <Image
                                src={profileURL}
                                alt={name}
                                fill
                                style={{ objectFit: 'cover' }}
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium">
                                {name}
                              </div>
                              {username ? (
                                <div className="mt-0.5 truncate text-xs text-neutral-500">
                                  @{username}
                                </div>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </CommandItem>
                    );
                  }

                  return (
                    <CommandItem
                      key={`${u.userId}-${i}`}
                      value={name}
                      onSelect={() => selectUser(u)}
                      className={
                        active ? 'bg-neutral-100 dark:bg-neutral-800' : ''
                      }>
                      <div className="w-full">
                        <div className="truncate text-sm font-medium">
                          {name}
                        </div>
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}
            {value.trim() && (
              <CommandGroup>
                <CommandItem
                  value="__view-all__"
                  onSelect={() => {
                    router.push(`/search?q=${encodeURIComponent(value.trim())}`);
                    setOpenSearch(false);
                  }}
                  className="justify-center text-sm font-medium text-blue-600 dark:text-blue-400">
                  View all results for &quot;{value.trim()}&quot;
                </CommandItem>
              </CommandGroup>
            )}
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
