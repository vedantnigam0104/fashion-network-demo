'use client';

/**
 * Collab Feed (home wall)
 *
 * React port of the collaboration-feed portion of Angular's real home
 * page — `user-wall/user-my-trends/user-my-trends.component.ts`
 * (`getAllCollabForUser`). Confirmed by reading the actual template
 * that this, not the "Runway Feed" / "All Trending Feeds" fetched
 * elsewhere in the wall-wrapper parent component, is what Angular's
 * home wall genuinely renders — `WallWrapperComponent`'s own template
 * is just a 7-line header wrapper with no visible content; the real
 * page content lives in this child route.
 *
 * Reuses the Collaborations backend built for the `/collabs` module —
 * same data, same "useAllCollabForUser" hook, surfaced here as a feed
 * instead of only in the dedicated dashboard.
 */

import Link from 'next/link';
import { MapPin, Users } from 'lucide-react';
import { Card, CardContent, Badge } from '@shared/ui';
import { useAllCollabForUser } from '@shared/query';

export default function CollabFeedList() {
  const { data, isLoading } = useAllCollabForUser(1, 6);
  const collabs = data?.result?.collabList ?? [];

  if (isLoading) {
    return (
      <div className="mb-8 space-y-3">
        <div className="h-5 w-40 animate-pulse rounded bg-neutral-200/60 dark:bg-neutral-800/60" />
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="h-24 animate-pulse rounded-lg bg-neutral-200/60 dark:bg-neutral-800/60"
          />
        ))}
      </div>
    );
  }

  if (collabs.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Collaborations</h2>
        <Link
          href="/collabs/collab-dashboard"
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
          See all
        </Link>
      </div>
      <div className="space-y-3">
        {collabs.map((collab) => (
          <Link key={collab.id} href={`/collabs/collab-details/${collab.id}`}>
            <Card>
              <CardContent className="p-4">
                <div className="font-medium">{collab.collabTitle}</div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {collab.collabDescription}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {collab.collabType && (
                    <Badge variant="secondary">{collab.collabType}</Badge>
                  )}
                  {collab.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {collab.location}
                    </span>
                  )}
                  {(collab.collabRoles?.length ?? 0) > 0 && (
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />{' '}
                      {collab.collabRoles.length} role
                      {collab.collabRoles.length > 1 ? 's' : ''} needed
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
