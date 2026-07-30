'use client';

import Image from 'next/image';
import { Card, CardContent } from '@shared/ui';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { cn } from '@shared/ui/lib/utils';
import { type EventItem } from '../../../../../packages/api';
import { MEDIA_DOMAIN } from '../../../../../packages/api/src/env';

export default function EventCard({ ev }: { ev: EventItem }) {
  const hasImage = !!ev.bannerUrl;
  const imgSrc = hasImage ? `${MEDIA_DOMAIN}1080x1080/${ev.bannerUrl}` : '';

  return (
    <Card className="overflow-hidden bg-white shadow-sm dark:bg-neutral-900">
      {hasImage && (
        <div className="relative h-48 w-full">
          <Image
            src={imgSrc}
            alt={ev.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width:1024px) 50vw, 33vw"
          />
        </div>
      )}

      <CardContent className={cn('p-5', !hasImage && 'pt-5')}>
        <h3 className="mb-3 line-clamp-2 text-lg font-semibold">{ev.title}</h3>

        {/* Date */}
        <div className="mb-2 flex items-start gap-2 text-sm">
          <Calendar className="mt-[2px] h-4 w-4 text-neutral-500 dark:text-neutral-400" />
          <span className="text-neutral-800 dark:text-neutral-200">
            {ev.startDate}
          </span>
        </div>

        {/* Time */}
        {(ev.startTime || ev.endTime) && (
          <div className="mb-2 flex items-start gap-2 text-sm">
            <Clock className="mt-[2px] h-4 w-4 text-neutral-500 dark:text-neutral-400" />
            <span className="text-neutral-800 dark:text-neutral-200">
              {ev.startTime} {ev.startTime && ev.endTime && ' - '} {ev.endTime}
            </span>
          </div>
        )}

        {/* Location */}
        {(ev.location || ev.locations?.location) && (
          <div className="mb-3 flex items-start gap-2 text-sm">
            <MapPin className="mt-[2px] h-4 w-4 text-neutral-500 dark:text-neutral-400" />
            <span className="text-neutral-800 dark:text-neutral-200">
              {ev.location || ev.locations?.location}
            </span>
          </div>
        )}

        <button
          type="button"
          className="text-sm font-medium text-primary underline-offset-2 hover:underline">
          View Details
        </button>
      </CardContent>
    </Card>
  );
}
