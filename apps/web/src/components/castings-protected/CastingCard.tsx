import { type Casting } from '@/src/types/castings';
import { Button, Chip } from '@shared/ui';
import { CalendarDays, MapPin } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

function CastingCard({ data }: { data: Casting }) {
  // Guard against bad/legacy dates to avoid "Invalid Date"
  const d = isNaN(new Date(data.dateISO).getTime())
    ? new Date()
    : new Date(data.dateISO);

  const dateText = d.toLocaleDateString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  // Resolve relative asset from API or fallback
  const imgSrc =
    data.imageUrl && data.imageUrl.trim() ? data.imageUrl : '/placeholder.svg';

  // Some API rows may have empty/undefined badges; keep UI stable
  const badges = Array.isArray(data.badges) ? data.badges.filter(Boolean) : [];

  // Prefer city + country if present (match existing UI exactly)
  const locCity = (data.city ?? '').trim();
  const locCountry = (data.country ?? '').trim();

  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-800">
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={data.title}
            className="h-[200px] w-[180px] object-cover"
          />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            {badges.map((b) => (
              <Chip
                key={String(b)}
                size="xs"
                variant="soft"
                className="px-3 py-2">
                {b}
              </Chip>
            ))}
          </div>

          <h3 className="mt-3 text-lg font-semibold">{data.title}</h3>

          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
              <CalendarDays className="h-4 w-4" />
              <span>{dateText}</span>
              {data.expired && (
                <span className="ml-2 text-xs text-neutral-400">(Expired)</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
              <MapPin className="h-4 w-4" />
              <span>
                {locCity ? `${locCity}, ` : ''}
                {locCountry}
              </span>
            </div>
          </div>

          <div className="mt-6">
            {/* Use API-provided id (string or number). No UI change. */}
            <ViewCastingButton castingId={data.id} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ViewCastingButton({
  castingId,
}: {
  castingId: string | number;
}) {
  return (
    <div className="mt-6">
      <Link href={`/castings/casting-details/${String(castingId)}`} passHref>
        <Button className="px-5" variant="black" size="sm">
          View Casting
        </Button>
      </Link>
    </div>
  );
}

export default CastingCard;
