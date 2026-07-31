import React, { useState } from 'react';
import { Avatar, AvatarFallback } from '@shared/ui';

export type VenueReview = {
  id: string;
  name: string;
  initials: string;
  date: string;
  meta: string;
  rating: number;
  bullets: string[];
};

export function ReviewCard({ review }: { review: VenueReview }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="py-4">
      <div className="flex items-start gap-4">
        <Avatar className="flex h-9 w-9 items-center justify-center bg-neutral-200 dark:bg-neutral-900">
          <AvatarFallback className="bg-transparent text-sm font-semibold">{review.initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-foreground">{review.name}</div>
              <div className="text-sm text-neutral-900 dark:text-neutral-100">
                {review.meta}
              </div>
            </div>
            <div className="ml-4">
              <div className="rounded-md rounded-es-none bg-neutral-900 px-2 py-1 text-sm font-medium text-neutral-100 dark:bg-neutral-200 dark:text-neutral-900">
                {review.rating}
              </div>
            </div>
          </div>

          <div className="-ms-8 mt-4 space-y-2 text-sm text-neutral-900 dark:text-neutral-100 md:ms-0 md:mt-3">
            {review.bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex h-5 w-full max-w-5 items-center justify-center rounded-sm bg-neutral-900 font-bold text-neutral-100 dark:bg-neutral-200 dark:text-neutral-900">
                  +
                </div>
                <div>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 border-t border-muted/40" />
    </div>
  );
}

export default ReviewCard;
