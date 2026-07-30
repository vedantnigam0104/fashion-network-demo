import React from 'react';
import { Heart, Share2 } from 'lucide-react';

export type VenueInfo = {
  id: string;
  title: string;
  subtitle: string;
};

export function InfoGrid({ v }: { v: VenueInfo }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-9">
        <h1 className="text-lg font-semibold leading-tight text-foreground md:text-[22px]">
          {v.title}
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-100">
          {v.subtitle}
        </p>
      </div>

      <div className="flex items-start justify-end gap-3 text-sm md:col-span-3 md:-me-2">
        <div className="flex items-center gap-2">
          <button
            aria-label="share"
            className="flex items-center gap-[6px] rounded-md p-1 hover:bg-muted md:p-2">
            <Share2 size={16} /> Share
          </button>
          <button
            aria-label="save"
            className="flex items-center gap-[6px] rounded-md p-1 hover:bg-muted md:p-2">
            <Heart size={16} /> Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default InfoGrid;
