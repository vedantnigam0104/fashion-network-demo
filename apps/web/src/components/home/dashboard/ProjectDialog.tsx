'use client';

import Image from 'next/image';
import { Button, IconButton } from '@shared/ui';
import { Heart, Share2, Bookmark, Grid3x2, Rows3 } from 'lucide-react';
import {
  type ProjectDetailsResponse,
  type Project,
} from '../../../../../../packages/api/src/model/types';
import { useGetProjectDetails } from '@shared/query';
import { MEDIA_DOMAIN } from '../../../../../../packages/api/src/env';
import { Dialog, DialogContent } from '@shared/ui/ThemedDialog';
import { useState } from 'react';

interface ProjectDialogProps {
  project: Project | null; // only used for albumId
  onClose: () => void;
}

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || 'U';

const GRID = 'GRID';
const LIST = 'LIST';

export default function ProjectDialog({
  project,
  onClose,
}: ProjectDialogProps) {
  const albumId = project?.albumId;
  const { data, isLoading, isError } = useGetProjectDetails(albumId);
  const [view, setView] = useState<'LIST' | 'GRID'>(GRID);

  if (!project) {
    return null;
  }

  const LoadingOrError = (msg: string) => (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent
        className="z-[90] flex h-[88vh] w-full max-w-[95vw] items-center justify-center rounded-2xl bg-white p-4 text-neutral-800 shadow-2xl dark:bg-neutral-900 dark:text-neutral-200 sm:max-w-[90vw] sm:p-6 lg:max-w-7xl"
        showClose={true}>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{msg}</p>
      </DialogContent>
    </Dialog>
  );

  if (isLoading) {
    return LoadingOrError('Loading project…');
  }
  if (isError || !data) {
    return LoadingOrError('Failed to load project details.');
  }

  const projectDetails = data.result;

  // --- media counters (like old UI header row) ---
  const counts = projectDetails.media.reduce(
    (acc, m) => {
      acc[m.mediaType as keyof typeof acc] =
        (acc[m.mediaType as keyof typeof acc] ?? 0) + 1;
      return acc;
    },
    {} as Record<
      'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT' | 'EMBEDDED_CODE',
      number
    >,
  );

  const coOwners = projectDetails.albumDetails?.coOwners ?? [];
  const maxVisible = 6;
  const visibleCos = coOwners.slice(0, maxVisible);
  const remainingCo = coOwners.length - visibleCos.length;

  const tags =
    projectDetails.genre ??
    projectDetails.category ??
    projectDetails.albumDetails?.caption ??
    [];
  const tools =
    projectDetails.toolsTechnologies ??
    projectDetails.albumDetails?.credits ??
    [];

  const renderMedia = (media: ProjectDetailsResponse['result']['media'][0]) => {
    const { mediaType, mediaSrc, mediaDetails } = media;
    const raw =
      mediaSrc?.origSrc || mediaDetails?.urls?.origSrc || mediaDetails?.origSrc;
    if (!raw) {
      return null;
    }
    const src = `${MEDIA_DOMAIN}${raw}`;

    switch (mediaType) {
      case 'IMAGE':
        return (
          <Image
            key={media.id}
            src={src}
            alt={mediaDetails?.originalMediaName || 'Project image'}
            width={1200}
            height={900}
            className="h-auto w-full rounded-lg bg-neutral-50 object-contain dark:bg-neutral-800"
            priority
          />
        );
      case 'VIDEO':
        return (
          <video
            key={media.id}
            src={src}
            controls
            className="h-auto max-h-[60vh] w-full rounded-lg bg-neutral-50 object-contain dark:bg-neutral-800"
          />
        );
      case 'AUDIO':
        return (
          <audio
            key={media.id}
            controls
            className="w-full rounded-lg bg-neutral-50 p-1 dark:bg-neutral-800">
            <source src={src} />
            Your browser does not support the audio element.
          </audio>
        );
      case 'DOCUMENT':
        return (
          <iframe
            key={media.id}
            src={src}
            className="h-[60vh] w-full rounded-lg bg-neutral-50 dark:bg-neutral-800"
          />
        );
      case 'EMBEDDED_CODE':
        return (
          <iframe
            key={media.id}
            src={raw} // embedded URLs are already absolute; do not prefix
            className="h-[60vh] w-full rounded-lg bg-neutral-50 dark:bg-neutral-800"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent
        className="z-[90] h-[88vh] w-full max-w-[95vw] overflow-hidden rounded-2xl bg-white text-neutral-800 shadow-2xl dark:bg-neutral-900 dark:text-neutral-200 sm:max-w-[90vw] lg:max-w-[110rem]"
        showClose={true}>
        {/* HEADER — matches old dialog layout */}
        <div className="flex flex-col gap-3 px-4 pt-4 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:pt-6">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold leading-tight">
              {projectDetails.albumTitle}
            </h2>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                {projectDetails.user.displayName}
              </span>
              <Button
                variant="ghost"
                className="h-7 rounded-full px-3 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30">
                Subscribe
              </Button>
            </div>

            {/* Counters + grid icon (old UI second row) */}
            <div className="mt-4 flex w-full items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
              <span>{counts.IMAGE ?? 0} Images</span>
              <span>• {counts.VIDEO ?? 0} Video</span>
              <span>• {counts.DOCUMENT ?? 0} Document</span>
              <span>• {counts.AUDIO ?? 0} Audio</span>
              <span>• {counts.EMBEDDED_CODE ?? 0} Embedded</span>
            </div>
          </div>
          <div className="flex gap-3 self-end">
            <IconButton
              onClick={() => setView(GRID)}
              ariaLabel="split-view"
              className={`${view === GRID ? '' : 'border-none bg-transparent'}`}>
              <Grid3x2 size={18} />
            </IconButton>
            <IconButton
              onClick={() => setView(LIST)}
              ariaLabel="list-view"
              className={`${view === LIST ? '' : 'border-none bg-transparent'}`}>
              <Rows3 size={18} />
            </IconButton>
          </div>

          {/* Right-top: Collaborators (title on the right like old UI) */}
          <div className="shrink-0 pr-12 lg:pr-16">
            <div className="mb-2 text-right text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
              Collaborators
            </div>
            <div className="flex items-center justify-end gap-2">
              {visibleCos.map(({ id, user }) => {
                const name =
                  user?.displayName ||
                  `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim() ||
                  'User';
                const avatarRaw = user?.pictureURL || '';
                const avatarSrc = avatarRaw
                  ? `${MEDIA_DOMAIN}${avatarRaw}`
                  : null;
                const initials = getInitials(name);
                return (
                  <div
                    key={id}
                    title={name}
                    className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-white dark:ring-neutral-900">
                    {avatarSrc ? (
                      <Image
                        src={avatarSrc}
                        alt={name}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-[10px] font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                        {initials}
                      </div>
                    )}
                  </div>
                );
              })}
              {remainingCo > 0 && (
                <div
                  title={coOwners
                    .slice(maxVisible)
                    .map((c) => c.user.displayName)
                    .filter(Boolean)
                    .join(', ')}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-xs font-medium text-neutral-700 ring-2 ring-white dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-900">
                  +{remainingCo}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BODY — two columns like old UI */}
        <div className="mt-4 flex h-[calc(88vh-140px)] flex-col gap-6 px-4 pb-4 lg:flex-row lg:px-6 lg:pb-6">
          {/* LEFT: media grid (scrollable) */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            <div
              className={`grid grid-cols-1 gap-4 ${view === LIST ? 'md:grid-cols-1' : 'md:grid-cols-2'}`}>
              {projectDetails.media.length > 0 ? (
                projectDetails.media.map(renderMedia)
              ) : (
                <p className="text-neutral-500 dark:text-neutral-400">
                  No media available
                </p>
              )}
            </div>

            {/* Description below grid like old UI */}
          </div>

          {/* RIGHT: actions + meta sidebar (fixed width, scrolls independently if needed) */}
          <aside className="flex w-full shrink-0 flex-col lg:w-[360px] xl:w-[400px]">
            <div className="text-right text-xs text-neutral-500 dark:text-neutral-400">
              Published on:{' '}
              {new Date(projectDetails.created).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </div>

            {/* Vertical actions (heart/share/save) like old UI right side */}
            <p className="mt-6 text-sm text-neutral-700 dark:text-neutral-300">
              {projectDetails.albumDetails?.albumDesc ||
                `This is a project description for ${projectDetails.albumTitle}.`}
            </p>
            <div className="mt-4 flex items-center justify-end gap-3">
              <Button
                variant="black"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-black dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                aria-label="Like">
                <Heart className="h-5 w-5" />
              </Button>
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {projectDetails.likes?.length || 0}
              </span>

              <Button
                variant="black"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-black dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                aria-label="Share">
                <Share2 className="h-5 w-5" />
              </Button>

              <Button
                variant="black"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-black dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                aria-label="Save">
                <Bookmark className="h-5 w-5" />
              </Button>
            </div>

            {/* Divider */}
            <div className="my-6 border-t border-neutral-200 dark:border-neutral-800" />

            {/* Tags from genre (fallbacks included) */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                Tags
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {Array.isArray(tags) && tags.length > 0 ? (
                  tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    No tags
                  </span>
                )}
              </div>
            </div>

            {/* Tools from toolsTechnologies */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                Tools
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {Array.isArray(tools) && tools.length > 0 ? (
                  tools.map((tool: string) => (
                    <span
                      key={tool}
                      className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                      {tool}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    —
                  </span>
                )}
              </div>
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}
