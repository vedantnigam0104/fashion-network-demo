'use client';

/**
 * Portfolio Tab
 *
 * Previously: rendered skeleton-loading rows AND the empty state at the
 * same time, unconditionally — no data fetch of any kind (confirmed in
 * the Angular→React audit). This wires it to the real album list via
 * `useUserAlbums`, mirroring Angular's `UserPortfolioComponent` /
 * `SingleAlbumComponent` grid, and links each card to the new album
 * detail page.
 */

import CustomCard, {
  CardBody as CustomCardBody,
} from '@shared/ui/CustomCard/CustomCard';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Eye } from 'lucide-react';
import { useUserAlbums } from '@shared/query';
import SubTab from './SubTab';

const PortfolioTab = () => {
  const [subTab, setSubTab] = useState<'all' | 'drafts' | 'collab'>('all');
  const { data, isLoading } = useUserAlbums();

  const albums = useMemo(() => data?.result ?? [], [data]);

  const filtered = useMemo(() => {
    if (subTab === 'drafts') return albums.filter((a) => a.status === 'DRAFT');
    if (subTab === 'collab')
      return albums.filter((a) => (a.collaborators?.length ?? 0) > 0);
    return albums;
  }, [albums, subTab]);

  return (
    <CustomCard>
      <div className="border-b border-neutral-200 px-4 pt-2 dark:border-neutral-800">
        <div className="flex items-center gap-8">
          <SubTab active={subTab === 'all'} onClick={() => setSubTab('all')}>
            All Projects
          </SubTab>
          <SubTab
            active={subTab === 'drafts'}
            onClick={() => setSubTab('drafts')}>
            Drafts
          </SubTab>
          <SubTab
            active={subTab === 'collab'}
            onClick={() => setSubTab('collab')}>
            Collaborations
          </SubTab>
        </div>
      </div>
      <CustomCardBody>
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-6 w-full rounded bg-neutral-100 dark:bg-neutral-800/60"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 flex flex-col items-center">
            <div className="text-xl font-semibold text-neutral-800 dark:text-neutral-100">
              No items to show in portfolio
            </div>
            <Link
              href="/portfolio/create_album"
              className="mt-6 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
              Create your first project now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {filtered.map((album) => (
              <Link
                key={String(album.albumId)}
                href={`/portfolio/album/${album.albumId}`}
                className="group overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
                <div className="relative aspect-square w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  {album.coverImage ? (
                    <Image
                      src={album.coverImage}
                      alt={album.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
                      No image
                    </div>
                  )}
                  {album.status === 'DRAFT' && (
                    <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white">
                      Draft
                    </span>
                  )}
                </div>
                <div className="p-2">
                  <div className="truncate text-sm font-medium">
                    {album.title}
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3 w-3" /> {album.likes ?? 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {album.views ?? 0}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CustomCardBody>
    </CustomCard>
  );
};

export default PortfolioTab;
