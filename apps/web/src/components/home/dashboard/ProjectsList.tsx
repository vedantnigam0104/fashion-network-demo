'use client';

import { useEffect, useState, useMemo } from 'react';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { Card, CardContent } from '@shared/ui';
import { type Project } from '../../../../../../packages/api/src/model/types';
import { useInfiniteProjects } from '@shared/query';
import ProjectDialog from './ProjectDialog';
import { Eye, Heart } from 'lucide-react';
import { MEDIA_DOMAIN } from '../../../../../../packages/api/src/env';
import LogoLoader from '../../LogoLoader';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type LookupChip } from './ProjectLookupChips';

export default function ProjectsList({
  userToken,
  selectedLookups = ['All'],
}: {
  userToken: Record<string, any> | undefined;
  selectedLookups?: LookupChip[];
}) {
  const pathname = usePathname();
  const isDiscover = useMemo(() => pathname.includes('discover'), [pathname]);

  const pageSize = 10;
  const userId = userToken?.result?.id ?? undefined;
  const { ref, inView } = useInView();

  const [loaderKey, setLoaderKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const params = useMemo(() => {
    const lookUpIds = selectedLookups.length ? selectedLookups : ['All'];
    const recommendations = !isDiscover;

    return {
      pageSize,
      lookUpIds,
      recommendations,
      // Ensure userId is always a string to satisfy GetProjectsParams
      userId: userId ?? '',
    };
  }, [pageSize, selectedLookups, isDiscover, userId]);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProjects(params);

  useEffect(() => setLoaderKey((k) => k + 1), [hasNextPage]);

  // infinite load
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const pages = data?.pages ?? [];

  return (
    <div className="p-2 sm:p-4">
      <h2 className="mb-4 text-xl font-semibold">
        {isDiscover ? 'Trending Projects' : 'For You'}
      </h2>

      {isLoading && <LogoLoader keyProp={loaderKey} />}
      {isError && (
        <div className="text-sm text-destructive">Failed to load.</div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pages.map((page) =>
          page.albumsList.map((item) => {
            const cover = item.mediaSrc.origSrc ?? '';
            const professions = item.professions.join(' • ') ?? '';

            return (
              <Card
                key={item.albumId}
                className="cursor-pointer rounded-t-lg transition hover:shadow-lg"
                onClick={() => setSelectedProject(item)}>
                {/* Cover image */}
                <div className="group relative h-64 w-full overflow-hidden rounded-t-lg sm:h-72">
                  <Image
                    src={`${MEDIA_DOMAIN}1080x1080/${cover}`}
                    alt={item.projectTitle || item.userDisplayName || 'project'}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw,
                           (max-width: 1024px) 50vw,
                           25vw"
                  />
                  <div className="absolute inset-0 flex items-end bg-black/40 opacity-0 transition group-hover:opacity-100">
                    <p className="p-4 text-lg font-semibold text-white">
                      {item.projectTitle}
                    </p>
                  </div>
                </div>

                <CardContent className="p-3">
                  <Link
                    href={`/${item.userId}`}
                    onClick={(e) => e.stopPropagation()}>
                    <div className="mb-1 flex items-center gap-2">
                      <div className="relative h-6 w-6 overflow-hidden rounded-lg">
                        <Image
                          src={
                            item.profilePicture
                              ? `${MEDIA_DOMAIN}1080x1080/${item.profilePicture}`
                              : '/images/common-avatar.png'
                          }
                          alt="avatar"
                          fill
                          className="object-cover"
                          sizes="24px"
                        />
                      </div>
                      <div className="text-inter truncate text-sm font-medium dark:text-white">
                        {item.userDisplayName}
                      </div>
                    </div>
                  </Link>

                  <div className="text-inter truncate text-xs text-muted-foreground">
                    {professions}
                  </div>

                  <div className="mt-2 flex justify-between text-xs">
                    <span className="flex items-center gap-1">
                      <Eye size={16} /> {item.totalViews}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart size={16} /> {item.totalLike}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          }),
        )}
      </div>

      <div className="mt-4 flex w-full justify-center">
        {hasNextPage && <LogoLoader keyProp={loaderKey} />}
      </div>
      <div ref={ref} className="h-1 w-full" />

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
