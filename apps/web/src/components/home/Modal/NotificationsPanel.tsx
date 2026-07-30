'use client';

/**
 * Notifications Panel
 *
 * Previously: pure display, no accept/decline, no mark-read, no unread
 * badge logic anywhere (confirmed in the audit). Ports Angular's real
 * `notifications.component.ts` (322 lines) — same two accept/decline
 * paths (regular connection requests vs. credit co-owner requests,
 * branched on the notification's message text, exactly as Angular does
 * it), same mark-read-on-click behavior, and a real "mark all as read"
 * action.
 */

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Command, CommandGroup, CommandItem, CommandEmpty } from '@shared/ui';
import { Popover, PopoverTrigger, PopoverContent } from '@shared/ui';
import { Button } from '@shared/ui';
import { Check, X } from 'lucide-react';
import {
  useMarkNotificationsStatus,
  useAcceptDenyCreditCoOwner,
  useRespondToConnectionRequest,
} from '@shared/query';

type Props = {
  data: any[];
  open: boolean;
  setOpen: (v: boolean) => void;
  trigger: React.ReactNode;
};

// Matches Angular's exact string-matching branch: any of these words in
// the notification message means it's a credit co-owner request, routed
// to the acceptURL/rejectURL flow instead of the regular connect flow.
function isCreditCoOwnerNotification(message?: string): boolean {
  if (!message) return false;
  return (
    message.includes('owner') ||
    message.includes('Co-owner') ||
    message.includes('Credit') ||
    message.includes('collaborator')
  );
}

export default function NotificationsPanel({
  data,
  open,
  setOpen,
  trigger,
}: Props) {
  const router = useRouter();
  const markStatusMutation = useMarkNotificationsStatus();
  const acceptDenyCreditMutation = useAcceptDenyCreditCoOwner();
  const respondMutation = useRespondToConnectionRequest();

  const notifications = data ?? [];

  const markRead = (notificationId: number) => {
    markStatusMutation.mutate([{ notificationId, status: 'READ' }]);
  };

  const handleMarkAllRead = () => {
    const items = notifications
      .filter(
        (n) =>
          n.notificationStatus === 'UNREAD' ||
          n.notificationStatus === 'VIEWED',
      )
      .map((n) => ({ notificationId: n.notificationId, status: 'READ' as const }));
    if (items.length === 0) return;
    markStatusMutation.mutate(items, {
      onSuccess: () => setOpen(false),
    });
  };

  const handleAccept = async (n: any) => {
    markRead(n.notificationId);
    try {
      if (isCreditCoOwnerNotification(n.message)) {
        if (!n.acceptURL) return;
        await acceptDenyCreditMutation.mutateAsync(n.acceptURL);
      } else {
        await respondMutation.mutateAsync({
          action: 'accepted',
          userId: n.fromUserId,
        });
      }
      toast('Request Accepted!');
    } catch {
      toast('Something went wrong. Please try again!');
    }
  };

  const handleDecline = async (n: any) => {
    markRead(n.notificationId);
    try {
      if (isCreditCoOwnerNotification(n.message)) {
        if (!n.rejectURL) return;
        await acceptDenyCreditMutation.mutateAsync(n.rejectURL);
      } else {
        await respondMutation.mutateAsync({
          action: 'declined',
          userId: n.fromUserId,
        });
      }
      toast('Request Declined!');
    } catch {
      toast('Something went wrong. Please try again!');
    }
  };

  const handleSelect = (n: any) => {
    if (n.notificationActionType === 'REDIRECT') {
      markRead(n.notificationId);
    }
    if (n.redirectURL) {
      router.push(n.redirectURL);
    } else if (n.fromUserIdStr) {
      router.push(n.fromUserIdStr);
    }
    setOpen(false);
  };

  // A notification is a "request" needing Accept/Decline if it carries
  // an explicit request-type action (regular connect/subscribe request,
  // or a credit co-owner request with accept/reject URLs) — matches
  // Angular's own conditions for showing those buttons.
  const isActionableRequest = (n: any) =>
    n.notificationActionType === 'REQUEST' || Boolean(n.acceptURL || n.rejectURL);

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
      }}
      modal={false}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="end"
        className="z-[200] w-[360px] max-w-full rounded-2xl bg-white p-0 shadow-lg ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/5">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 pt-4">
          <h3 className="text-sm font-semibold">Notifications</h3>
          {notifications.length > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={markStatusMutation.isPending}
              className="text-xs font-medium text-neutral-500 hover:text-foreground">
              Mark all as read
            </button>
          )}
        </div>

        <div className="h-px bg-neutral-100 dark:bg-neutral-800" />

        <div className="p-3">
          <Command>
            {!notifications || notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-8">
                <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-neutral-50 dark:bg-neutral-800">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-neutral-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5">
                    <path
                      d="M13 16h-1v-4h-1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M12 8h.01" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="text-center">
                  <div className="text-lg font-medium">No New Notification</div>
                  <div className="mt-1 text-sm text-neutral-500">
                    You&apos;re all caught up — notifications will appear here.
                  </div>
                </div>
              </div>
            ) : (
              <CommandGroup>
                <ul className="max-h-96 overflow-auto">
                  {notifications.map((n, idx) => {
                    const unread = n.notificationStatus === 'UNREAD';
                    return (
                      <li key={n.notificationId ?? idx}>
                        <CommandItem
                          value={String(n.notificationId ?? idx)}
                          onSelect={() => handleSelect(n)}
                          className={`px-3 py-2 ${unread ? 'bg-neutral-50 dark:bg-neutral-800/60' : ''}`}>
                          <div className="flex w-full items-start gap-3">
                            <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                              {n.profileURl || n.fromUserPictureUrl ? (
                                <Image
                                  src={n.profileURl || n.fromUserPictureUrl}
                                  alt="avatar"
                                  fill
                                  style={{ objectFit: 'cover' }}
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-neutral-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5">
                                    <path d="M12 12v.01" />
                                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                </div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-3">
                                <div className="truncate text-sm font-medium">
                                  {n.title ?? n.message ?? 'Notification'}
                                </div>
                                {unread && (
                                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red-500" />
                                )}
                              </div>
                              {n.description && (
                                <div className="mt-1 truncate text-xs text-neutral-500">
                                  {n.description}
                                </div>
                              )}

                              {isActionableRequest(n) && (
                                <div className="mt-2 flex gap-2">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="primary"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAccept(n);
                                    }}>
                                    <Check className="h-3.5 w-3.5" /> Accept
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDecline(n);
                                    }}>
                                    <X className="h-3.5 w-3.5" /> Decline
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        </CommandItem>
                      </li>
                    );
                  })}
                </ul>
              </CommandGroup>
            )}

            <CommandEmpty className="px-4 py-3 text-sm text-neutral-500 dark:text-neutral-400">
              No results
            </CommandEmpty>
          </Command>
        </div>
      </PopoverContent>
    </Popover>
  );
}
