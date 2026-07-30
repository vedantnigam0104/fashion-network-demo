'use client';

import React, { Dispatch, SetStateAction, useMemo } from 'react';
import Image from 'next/image';
import { CheckCheck, SquarePen, ChevronLeft } from 'lucide-react';
import { useUserContacts } from '@shared/query';
import TrendtalkLogo from '@/src/assets/svg/TrendTalkLogo';
import { Button, Input, IconButton } from '@shared/ui';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@shared/ui/Tooltip/tooltip';
import { useRouter } from 'next/navigation';
import { MEDIA_DOMAIN } from '../../../../../../packages/api/src/env';

export type Contact = {
  userContactId: number;
  contactName: string;
  pictureUrl?: string | null;
  messageDisplay?: {
    message: string;
    displayTime?: string;
    messageStatus?: 'DELIVERED' | 'SEEN' | string;
  };
};

type SidebarContactsProps = {
  selectedId?: number | null;
  onSelect: (contactId: number) => void;
  query: string;
  onQueryChange: (q: string) => void;
  searchOpen: boolean;
  setSearchOpen: Dispatch<SetStateAction<boolean>>;
  onBack?: () => void;
};

const ContactRow: React.FC<{
  contact: Contact;
  active: boolean;
  onClick: () => void;
}> = ({ contact, active, onClick }) => {
  const src = contact.pictureUrl?.includes('common-avatar')
    ? '/images/common-avatar.png'
    : `${MEDIA_DOMAIN}1080x1080/${contact.pictureUrl}`;

  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-none border-b px-4 py-3 text-left last:border-b-0 ${
        active
          ? 'bg-white dark:bg-gray-800'
          : 'hover:bg-gray-50 dark:hover:bg-gray-900'
      }`}>
      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
        <Image
          src={src}
          alt={contact.contactName}
          fill
          sizes="40px"
          style={{ objectFit: 'cover' }}
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <div className="truncate text-sm font-medium">
            {contact.contactName}
          </div>
          <div className="text-xs text-gray-400">
            {contact.messageDisplay?.displayTime}
          </div>
        </div>
        <div className="mt-2 flex justify-between">
          <div className="truncate text-xs text-gray-500">
            {contact.messageDisplay?.message}
          </div>
          <div className="flex items-start pl-2">
            {contact.messageDisplay?.messageStatus === 'SEEN' ? (
              <></>
            ) : contact.messageDisplay?.messageStatus === 'DELIVERED' ? (
              <CheckCheck className="h-4 w-4 text-gray-400" />
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
    </Button>
  );
};

const SidebarContacts: React.FC<SidebarContactsProps> = ({
  selectedId,
  onSelect,
  query,
  onQueryChange,
  searchOpen,
  setSearchOpen,
  onBack,
}) => {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useUserContacts();

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = (query || '').trim().toLowerCase();
    if (!q) return data;
    return data.filter(
      (c) =>
        c.contactName.toLowerCase().includes(q) ||
        (c.messageDisplay?.message ?? '').toLowerCase().includes(q),
    );
  }, [data, query]);

  const handleBack = () => {
    if (onBack) return onBack();
    router.back();
  };

  return (
    <aside className="flex h-[inherit] w-full flex-col gap-3 border-r-2 border-gray-200 dark:border-gray-800 lg:w-[400px]">
      <div className="flex items-center justify-between p-3 pb-0">
        <div className="flex items-center gap-3">
          <IconButton
            onClick={handleBack}
            ariaLabel="Back"
            variant="ghost"
            className="mr-2 lg:hidden">
            <ChevronLeft className="h-5 w-5" />
          </IconButton>

          <div className="flex items-center">
            <TrendtalkLogo />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Tooltip delayDuration={200}>
            <TooltipTrigger asChild>
              <IconButton
                onClick={() => setSearchOpen(!searchOpen)}
                variant="ghost"
                ariaLabel="Toggle search"
                className="rounded p-2">
                <SquarePen className="h-5 w-5" />
              </IconButton>
            </TooltipTrigger>
            <TooltipContent>Search for new user</TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="px-4">
        <Input
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onQueryChange(e.target.value)
          }
          placeholder="Search Contacts"
          className="w-full rounded-full bg-white text-sm dark:bg-neutral-700"
        />
      </div>

      <div className="h-[calc(100vh_-_168px)] overflow-y-auto">
        {isLoading && (
          <div className="p-4 text-sm text-gray-500">Loading...</div>
        )}
        {isError && (
          <div className="p-4 text-sm text-red-500">
            Failed to load.{' '}
            <button onClick={() => refetch()} className="underline">
              Retry
            </button>
          </div>
        )}

        <div className="divide-y mb-12 lg:mb-1">
          {filtered.map((c) => (
            <ContactRow
              key={c.userContactId}
              contact={c as Contact}
              active={selectedId === c.userContactId}
              onClick={() => onSelect(c.userContactId)}
            />
          ))}
          {filtered.length === 0 && !isLoading && (
            <div className="p-4 text-sm text-gray-500">No contacts</div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default SidebarContacts;
