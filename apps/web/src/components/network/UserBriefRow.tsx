'use client';

/**
 * UserBriefRow
 *
 * React port of Angular's `shared/user-breif-row/user-breif-row.component.ts`
 * — a compact user row with an avatar, name, and context-dependent action
 * button(s), used across the Network domain's Subscribers/Connections/
 * Subscriptions lists. This component didn't exist anywhere in React
 * before (confirmed absent in the full-codebase audit); it's built once
 * here and reused by all three list pages rather than duplicated.
 *
 * Action buttons follow Angular's exact behavior per context:
 * - 'subscribers' / 'subscriptions': Subscribe / Unsubscribe toggle
 * - 'connections' (tab = 'pending'): Accept / Decline
 * - 'connections' (tab = 'sent'): Cancel Request
 * - 'connections' (tab = 'all'): just a Message action
 */

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MessageCircle, Check, X } from 'lucide-react';
import { Button, Avatar, AvatarImage, AvatarFallback } from '@shared/ui';
import { toast } from 'sonner';
import {
  useSubscribeToUser,
  useUnsubscribeFromUser,
  useRespondToConnectionRequest,
} from '@shared/query';
import type { NetworkUser } from '@shared/api/src/user';

export type UserRowContext =
  | 'subscribers'
  | 'subscriptions'
  | 'connections-all'
  | 'connections-pending'
  | 'connections-sent';

export default function UserBriefRow({
  user,
  context,
}: {
  user: NetworkUser;
  context: UserRowContext;
}) {
  const router = useRouter();
  const subscribeMutation = useSubscribeToUser();
  const unsubscribeMutation = useUnsubscribeFromUser();
  const respondMutation = useRespondToConnectionRequest();

  const [isSubscribed, setIsSubscribed] = React.useState(
    user.action === 'connected',
  );

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ');
  const profileHref = `/${user.userId}`;

  const handleSubscribeToggle = async () => {
    try {
      if (isSubscribed) {
        await unsubscribeMutation.mutateAsync(user.id);
        setIsSubscribed(false);
        toast('Unsubscribed');
      } else {
        await subscribeMutation.mutateAsync(user.id);
        setIsSubscribed(true);
        toast('Subscribed');
      }
    } catch {
      toast('Something went wrong. Please try again.');
    }
  };

  const respond = async (action: 'accepted' | 'declined' | 'cancelled') => {
    try {
      await respondMutation.mutateAsync({ action, userId: user.id });
      toast(
        action === 'accepted'
          ? 'Request accepted'
          : action === 'declined'
            ? 'Request declined'
            : 'Request cancelled',
      );
    } catch {
      toast('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <Link
        href={profileHref}
        className="flex min-w-0 flex-1 items-center gap-3">
        <Avatar>
          {user.pictureURL && (
            <AvatarImage src={user.pictureURL} alt={fullName} />
          )}
          <AvatarFallback>
            {fullName.charAt(0).toUpperCase() || '?'}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="truncate font-medium">{fullName || user.userId}</div>
          {(user.profession || user.joiningAs) && (
            <div className="truncate text-sm text-muted-foreground">
              {user.profession || user.joiningAs}
              {user.professionLoc ? ` · ${user.professionLoc}` : ''}
            </div>
          )}
        </div>
      </Link>

      <div className="flex shrink-0 items-center gap-2">
        {context === 'connections-pending' && (
          <>
            <Button
              type="button"
              size="sm"
              variant="primary"
              disabled={respondMutation.isPending}
              onClick={() => respond('accepted')}>
              <Check className="h-4 w-4" /> Accept
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={respondMutation.isPending}
              onClick={() => respond('declined')}>
              <X className="h-4 w-4" /> Decline
            </Button>
          </>
        )}

        {context === 'connections-sent' && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={respondMutation.isPending}
            onClick={() => respond('cancelled')}>
            Cancel Request
          </Button>
        )}

        {(context === 'subscribers' || context === 'subscriptions') && (
          <Button
            type="button"
            size="sm"
            variant={isSubscribed ? 'outline' : 'secondary'}
            disabled={subscribeMutation.isPending || unsubscribeMutation.isPending}
            onClick={handleSubscribeToggle}>
            {isSubscribed ? 'Unsubscribe' : 'Subscribe'}
          </Button>
        )}

        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => router.push('/messenger/messenger-dashboard')}
          aria-label="Message">
          <MessageCircle className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
