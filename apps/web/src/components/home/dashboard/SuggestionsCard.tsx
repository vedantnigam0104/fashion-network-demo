import { type FC } from 'react';
import { Button } from '@shared/ui';
import { Avatar, AvatarImage } from '@shared/ui';
import { type UserProfile } from '../types';
import { MEDIA_DOMAIN } from '../../../../../../packages/api/src/env';
import Link from 'next/link';
import LogoLoader from '@/src/components/LogoLoader';
import { useSubscribeToUser } from '@shared/query';

export const SuggestionCard: FC<{ suggestion: UserProfile }> = ({
  suggestion,
}) => {
  const subscribeToUserMutation = useSubscribeToUser();

  const handleSubscribe = async () => {
    if (!suggestion.id) return;

    try {
      await subscribeToUserMutation.mutateAsync(suggestion.id);
    } catch (error) {
      console.error('Subscription error:', error);
    }
  };

  return subscribeToUserMutation.isPending ? (
    <LogoLoader />
  ) : (
    <div className="text-inter recommended-container relative w-full rounded-lg border border-neutral-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
      {/* Avatar */}
      <div className="absolute -top-1/2 left-4 z-10 flex translate-y-1/2 justify-center">
        <Link href={suggestion.userId}>
          <Avatar className="h-14 w-14 border-2 border-neutral-200 bg-white shadow-md dark:border-neutral-700 dark:bg-neutral-900">
            <AvatarImage
              src={
                suggestion.pictureURL
                  ? `${MEDIA_DOMAIN}200x200/${suggestion.pictureURL}`
                  : '/images/common-avatar.png'
              }
              alt={suggestion.displayName}
            />
          </Avatar>
        </Link>
      </div>

      {/* Subscribe button */}
      <div className="flex justify-end p-3">
        <Button
          size="sm"
          className="bg-red-600 text-white hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600"
          onClick={handleSubscribe}>
          Subscribe
        </Button>
      </div>

      {/* Details */}
      <div className="flex flex-col items-start pl-4">
        <Link href={suggestion.userId}>
          <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {suggestion.displayName}
          </div>
        </Link>
        <div className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
          {suggestion.joiningAs.join(' • ')}
        </div>
      </div>
    </div>
  );
};
