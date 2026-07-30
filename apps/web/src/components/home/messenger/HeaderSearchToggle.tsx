'use client';

import React, { Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import { Input } from '@shared/ui';
import SearchBox from '../Searchbox';
import { ChevronLeft } from 'lucide-react';
import { User } from '../../../../../../packages/api';
import { IconButton } from '@shared/ui';

type Props = {
  contactName?: string | null;
  searchOpen: boolean;
  setSearchOpen: Dispatch<SetStateAction<boolean>>;
  conversationQuery: string;
  setConversationQuery: Dispatch<SetStateAction<string>>;
  onBackToSidebar?: () => void;
  onSelectFromSearch?: (u: User) => void;
  onSearchOpenChange?: (open: boolean) => void;
};

const HeaderSearchToggle: React.FC<Props> = ({
  contactName,
  searchOpen,
  setSearchOpen,
  conversationQuery,
  setConversationQuery,
  onBackToSidebar,
  onSelectFromSearch,
  onSearchOpenChange,
}) => {
  return (
    <div className="-mb-1 flex w-full items-center justify-between bg-white px-6 py-3 shadow-lg dark:border-gray-800 dark:bg-neutral-800">
      {!searchOpen ? (
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <IconButton
              onClick={() => onBackToSidebar?.()}
              variant="ghost"
              className="mr-1 lg:hidden"
              ariaLabel="Back to contacts">
              <ChevronLeft className="h-5 w-5" />
            </IconButton>

            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-gray-100 dark:bg-neutral-900">
              <Image
                src="/images/common-avatar.png"
                alt="contact"
                fill
                sizes="40px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <p className="font-semibold">
              {contactName ?? 'Select a conversation'}
            </p>
          </div>

          <div className="ml-6">
            <Input
              value={conversationQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setConversationQuery(e.target.value)
              }
              className="w-72 rounded-full px-3 py-2 text-sm dark:bg-neutral-700 md:w-96"
              placeholder="Search conversation"
            />
          </div>
        </div>
      ) : (
        <div className="w-full max-w-lg">
          <SearchBox
            defaultType="ALL"
            openSearch={searchOpen}
            setOpenSearch={setSearchOpen}
            placeholder="Find user to send new message"
            onSelectFromSearch={onSelectFromSearch}
            onOpenChange={onSearchOpenChange}
            isMessengerPath
          />
        </div>
      )}
    </div>
  );
};

export default HeaderSearchToggle;
