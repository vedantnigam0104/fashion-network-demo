'use client';

import React, { useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@shared/ui';
import { Clock, MapPin, EllipsisVertical, Copy, Trash } from 'lucide-react';
import { MEDIA_DOMAIN } from '../../../../../../packages/api/src/env';

type Props = {
  event: any;
};

function buildMediaUrl(value?: string | null) {
  if (!value) return '';
  const rel = String(value).replace(/^\/+/, '');
  return `${MEDIA_DOMAIN}/200x200/${rel}`;
}

export default function EventCard({ event }: Props) {
  const router = useRouter();

  const bannerRel =
    event?.bannerUrl ??
    event?.mediaUrl ??
    event?.eventMedia?.mediaDetails?.[0]?.url;
  const bannerUrl = bannerRel ? buildMediaUrl(bannerRel) : null;

  const available = !!event.available;
  const title = event.title ?? event.eventTitle ?? 'Untitled event';
  const startDateText = event.startDate ?? '';
  const timeText =
    `${event.startTime ?? ''} ${event.timeZone ? ' ' + event.timeZone : ''}`.trim();
  const locationParts = [
    event?.locations?.city ?? event?.location?.city ?? '',
    event?.locations?.state ?? event?.location?.state ?? '',
    event?.locations?.country ?? event?.location?.country ?? '',
  ].filter(Boolean);
  const locationText = locationParts.join(', ') || 'Location not specified';

  const handleCopyUrl = useCallback(() => {
    try {
      const url = `${window.location.origin}/event-details/${event.id}`;
      navigator.clipboard.writeText(url);
      // small feedback could be added (toast)
    } catch (e) {
      // ignore
    }
  }, [event]);
  console.log({ event });

  return (
    <div className="flex w-full gap-4 rounded-md border bg-muted/30 p-4">
      <div className="relative h-[80px] w-[140px] shrink-0 overflow-hidden rounded bg-gray-800">
        {bannerUrl ? (
          <Image
            src={bannerUrl}
            alt={title}
            fill
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            No image
          </div>
        )}
      </div>

      <div className="w-full flex flex-col justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {!available && (
              <span className="rounded-full bg-gray-700 px-2 py-0.5 text-xs font-medium">
                Inactive
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Clock size={14} /> {startDateText}{' '}
            {timeText ? `at ${timeText}` : ''}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} /> {locationText}
          </span>
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/event-details/${event.id}`)}>
            View
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/events/create/${event.id}`)}>
            Edit
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="Actions">
                <EllipsisVertical size={18} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={handleCopyUrl}
                className="flex items-center gap-2">
                <Copy size={14} /> Copy URL
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => {
                  /* static for now - delete */
                }}
                className="flex items-center gap-2">
                <Trash size={14} /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
