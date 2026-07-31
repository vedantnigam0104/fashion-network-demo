// FILE: src/components/form/steps/event-info/EventMediaSection.tsx
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useFormContext } from '@/src/context/event-context';
import { Label, Separator } from '@shared/ui';
import { DropzoneImage } from '@shared/ui/DropzoneImage';
import { ImageIcon, Trash2, Star } from 'lucide-react';
import { useAddUserMedia } from '@/src/services/mockEventHooks';
import { MEDIA_DOMAIN } from '../../../../../../../packages/api/src/env';

type MediaItem = {
  id: number; // server id if available, else 0
  file?: File | undefined;
  url?: string;
  name?: string;
  size?: number;
  coverImage?: boolean;
  uploading?: boolean;
  error?: string | null;
  mediaCategory?: 'BANNER' | 'DESCRIPTION';
  mediaType?: 'IMAGE' | 'VIDEO';
};

export default function EventMediaSection() {
  const { form, setField, setTouched, setError, errors } = useFormContext();

  // local mirror of media for immediate UI updates
  const [mediaList, setMediaList] = useState<MediaItem[]>(
    () =>
      (Array.isArray(form.media)
        ? (form.media as MediaItem[])
        : []) as MediaItem[],
  );

  // selected preview index (preferred is coverImage index)
  const initialSelected = (() => {
    const list = Array.isArray(form.media) ? (form.media as MediaItem[]) : [];
    const coverIdx = list.findIndex((m) => m.coverImage);
    if (coverIdx >= 0) return coverIdx;
    return list.length > 0 ? 0 : -1;
  })();
  const [selectedIndex, setSelectedIndex] = useState<number>(initialSelected);

  // keep local mirror in sync if context changes externally
  useEffect(() => {
    const ctx = Array.isArray(form.media) ? (form.media as MediaItem[]) : [];
    // quick equality check by length + urls to avoid needless updates
    const same =
      ctx.length === mediaList.length &&
      ctx.every((m, i) => {
        const a = mediaList[i];
        return (
          (a?.url ?? '') === (m?.url ?? '') && (a?.id ?? 0) === (m?.id ?? 0)
        );
      });
    if (!same) {
      setMediaList(ctx);
    }
  }, [form.media]);

  // ensure selected index always valid
  useEffect(() => {
    if (mediaList.length === 0) {
      setSelectedIndex(-1);
      return;
    }
    if (selectedIndex < 0 || selectedIndex >= mediaList.length) {
      const coverIdx = mediaList.findIndex((m) => m.coverImage);
      setSelectedIndex(coverIdx >= 0 ? coverIdx : 0);
    }
  }, [mediaList, selectedIndex]);

  // object URLs to revoke later
  const objectUrlsRef = useRef<string[]>([]);
  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          /* ignore */
        }
      });
      objectUrlsRef.current = [];
    };
  }, []);

  // Dropzone remount key (to clear internal state)
  const [dropzoneKey, setDropzoneKey] = useState(0);

  const addUserMedia = useAddUserMedia();

  const buildFullUrl = useCallback((maybeRelative?: string | null) => {
    if (!maybeRelative) return '';
    const rel = String(maybeRelative).replace(/^\/+/, '');
    // If it's already a full url from server (contains domain), return as-is
    const uploadedURL = rel.split('800x800/');
    const url = uploadedURL ? uploadedURL[uploadedURL.length - 1] : rel;

    if (rel.includes('gs.media.stg')) {
      return rel;
    } else {
      return `${MEDIA_DOMAIN}800x800/${url}`;
    }
  }, []);

  // Helpers to persist to context and local mirror consistently
  const persistMedia = useCallback(
    (next: MediaItem[]) => {
      // write to context (form.media)
      setField('media', next as any);
      // update local mirror
      setMediaList(next);
    },
    [setField],
  );

  // Append optimistic preview (blob url) and return that item
  const appendLocalPreview = useCallback(
    (file: File) => {
      if (!file) return null;
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);

      const item: MediaItem = {
        id: 0, // new item (server will return mediaId if available)
        file,
        url,
        name: file.name,
        size: file.size,
        coverImage: false, // default false; we'll enforce at least one cover later
        uploading: true,
        error: null,
        mediaCategory: 'BANNER',
        mediaType: 'IMAGE',
      };

      // merge preserving existing non-BANNER items (though this section is banner)
      const existing = Array.isArray(form.media)
        ? ([...(form.media as MediaItem[])] as MediaItem[])
        : [];
      const next = [...existing, item];
      persistMedia(next);
      setTouched('media', true);
      setError('media', undefined);
      setDropzoneKey((k) => k + 1);

      // ensure selection points to the newly added item
      const idx = next.findIndex((m) => m.url === url);
      setSelectedIndex(idx >= 0 ? idx : next.length - 1);

      return item;
    },
    [form.media, persistMedia, setTouched, setError],
  );

  // Upload file and reconcile result by matching blob url
  const appendFileAndUpload = useCallback(
    async (file: File) => {
      if (!file) return;
      const localItem = appendLocalPreview(file);
      if (!localItem) return;

      try {
        const res: any = await addUserMedia.mutateAsync({
          file,
          mediaType: file.type || 'image/png',
          path: 'Events',
        });

        const origSrc = res?.result?.mediaDetails?.urls?.origSrc ?? null;
        const originalName =
          res?.result?.mediaDetails?.originalMediaName ?? localItem.name;
        const mediaId = res?.result?.mediaDetails?.mediaId ?? 0;
        const mediaType =
          res?.result?.mediaDetails?.mediaType ?? file.type ?? 'image/png';

        // Build a current list (use latest form.media to avoid closure staleness)
        const current = Array.isArray(form.media)
          ? ([...(form.media as MediaItem[])] as MediaItem[])
          : [];

        // If the local item isn't yet in current (race), push it
        if (!current.some((m) => m.url === localItem.url)) {
          current.push(localItem);
        }

        // Replace matching item (by blob url) with server-backed version (keep id=mediaId or 0)
        const updated = current.map((m) =>
          m.url === localItem.url
            ? {
                id: typeof mediaId === 'number' ? mediaId : 0,
                file: undefined,
                url: origSrc ?? localItem.url,
                name: originalName,
                size: localItem.size,
                coverImage: m.coverImage ?? false,
                uploading: false,
                error: null,
                mediaCategory: 'BANNER',
                mediaType:
                  mediaType && mediaType.startsWith('image')
                    ? 'IMAGE'
                    : 'IMAGE',
              }
            : m,
        );

        // Ensure at least one cover image exists (if none set, mark the first)
        if (!updated.some((x) => x.coverImage) && updated.length > 0) {
          updated[0].coverImage = true;
        }

        persistMedia(updated as MediaItem[]);

        // set selection to the uploaded item
        const idx = updated.findIndex(
          (mi) => mi.url === (origSrc ?? localItem.url),
        );
        setSelectedIndex(idx >= 0 ? idx : 0);
      } catch (err: any) {
        const message =
          err?.response?.data?.message || err?.message || 'Upload failed';
        // mark errored for the matching blob url
        const current = Array.isArray(form.media)
          ? ([...(form.media as MediaItem[])] as MediaItem[])
          : [];
        if (!current.some((m) => m.url === localItem.url)) {
          current.push(localItem);
        }
        const errored = current.map((m) =>
          m.url === localItem.url
            ? { ...m, uploading: false, error: message }
            : m,
        );
        persistMedia(errored);
        setError('media', message);
      }
    },
    [appendLocalPreview, addUserMedia, form.media, persistMedia, setError],
  );

  // Remove item at index
  const removeAtIndex = useCallback(
    (idx: number) => {
      const current = Array.isArray(form.media)
        ? ([...(form.media as MediaItem[])] as MediaItem[])
        : [];
      if (idx < 0 || idx >= current.length) return;
      const removed = current[idx];
      const next = current.filter((_, i) => i !== idx);

      // revoke blob URL if present
      if (removed?.url && removed.url.startsWith('blob:')) {
        try {
          URL.revokeObjectURL(removed.url);
          objectUrlsRef.current = objectUrlsRef.current.filter(
            (u) => u !== removed.url,
          );
        } catch {}
      }

      // If removed was coverImage, ensure another becomes cover (banner only)
      let normalized = next;
      if (removed?.coverImage) {
        // choose first banner item as cover
        if (normalized.length > 0) {
          normalized = normalized.map((m, i) => ({
            ...m,
            coverImage: i === 0,
          }));
        }
      }

      persistMedia(normalized);
      setSelectedIndex(normalized.length > 0 ? 0 : -1);
    },
    [form.media, persistMedia],
  );

  // set as cover (banner)
  const setAsCover = useCallback(
    (idx: number) => {
      const current = Array.isArray(form.media)
        ? ([...(form.media as MediaItem[])] as MediaItem[])
        : [];
      if (idx < 0 || idx >= current.length) return;
      const updated = current.map((m, i) => ({ ...m, coverImage: i === idx }));
      persistMedia(updated);
      setSelectedIndex(idx);
    },
    [form.media, persistMedia],
  );

  // Main selected item
  const selected = mediaList[selectedIndex] ?? null;

  // handlers for DropzoneImage (top)
  const onDropzoneTop = useCallback(
    (file: File | null) => {
      if (!file) return;
      appendFileAndUpload(file);
    },
    [appendFileAndUpload],
  );

  const onDropzoneThumb = useCallback(
    (file: File | null) => {
      if (!file) return;
      appendFileAndUpload(file);
    },
    [appendFileAndUpload],
  );

  // helper for list key (use url if available)
  const keyFor = (m: MediaItem, i: number) => {
    if (m.url) return m.url;
    if (m.name) return `${m.name}-${i}`;
    return `media-${i}`;
  };

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Event media</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Incorporate photos that depict the essence of your event. You have
            the option to upload a maximum of 10 images.
          </p>
        </div>
        <ImageIcon size={40} color="gray" />
      </div>

      <Separator />

      <div>
        <Label>Add Event Media</Label>

        {/* main preview / dropzone */}
        <div className="mt-3">
          {selected ? (
            <div className="relative overflow-hidden rounded-md bg-black/5">
              <div className="relative h-[320px] w-full">
                {selected.url ? (
                  <Image
                    src={buildFullUrl(selected.url)}
                    alt={selected.name ?? 'preview'}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gray-800 text-sm text-muted-foreground">
                    No preview
                  </div>
                )}
              </div>

              {/* Cover badge or make-cover action */}
              {selected.coverImage ? (
                <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-xs text-white">
                  <Star size={14} /> Cover image
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAsCover(selectedIndex)}
                  className="absolute right-2 top-2 rounded bg-white/20 px-3 py-1 text-sm text-white">
                  Make cover
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-md">
              <DropzoneImage
                key={`top-${dropzoneKey}`}
                value={null}
                onChange={(f) => f && onDropzoneTop(f)}
              />
            </div>
          )}
        </div>

        {/* thumbnails row */}
        <div className="mt-3 flex items-center gap-3">
          {/* when a selected preview exists, show a Dropzone in the left slot for quick adds */}
          {selected !== null && (
            <div className="h-28 w-32 flex-shrink-0 rounded-md">
              <div
                className="flex h-full w-full items-center justify-center p-1"
                key={`thumb-drop-${dropzoneKey}`}>
                <DropzoneImage
                  value={null}
                  className="h-full w-full"
                  showSubtext={false}
                  onChange={(f) => f && onDropzoneThumb(f)}
                />
              </div>
            </div>
          )}

          <div className="flex gap-2 overflow-x-auto">
            {mediaList.map((m, i) => (
              <div
                key={keyFor(m, i)}
                onClick={() => setSelectedIndex(i)}
                className={`relative h-28 w-32 flex-shrink-0 overflow-hidden rounded-md border ${i === selectedIndex ? 'ring-2 ring-white/40' : 'border-neutral-700'}`}>
                {m.url ? (
                  <Image
                    src={buildFullUrl(m.url)}
                    alt={m.name ?? 'thumb'}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gray-800 text-xs text-muted-foreground">
                    No preview
                  </div>
                )}

                {m.coverImage && (
                  <div className="absolute left-1 top-1 rounded bg-black/60 px-1 py-0.5 text-xs text-white">
                    Cover
                  </div>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAtIndex(i);
                  }}
                  className="absolute right-1 top-1 rounded bg-black/60 p-1 text-white">
                  <Trash2 size={14} />
                </button>

                {/* uploading overlay */}
                {m.uploading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm text-white">
                    Uploading...
                  </div>
                )}

                {/* error overlay */}
                {m.error && (
                  <div className="absolute inset-0 flex items-center justify-center bg-red-600/60 p-2 text-sm text-white">
                    {m.error}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-8 list-disc pl-5 text-sm text-muted-foreground">
          <li>Recommended image size: 2160 × 1080px</li>
          <li>Maximum file size: 10 MB</li>
          <li>Supported formats: JPEG or PNG</li>
        </ul>

        {errors.media && (
          <p className="mt-1 text-sm text-red-500">{errors.media}</p>
        )}
      </div>
    </section>
  );
}
