'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FileText, Trash2 } from 'lucide-react';
import { useFormContext } from '@/src/context/event-context';
import { Label, Button, Separator } from '@shared/ui';
import Tiptap from '@/src/components/common/Tiptap';
import { useAddUserMedia } from '@/src/services/mockEventHooks';

type MediaItem = {
  id: number; // server id if available, else 0
  file?: File | undefined;
  url?: string;
  name?: string;
  size?: number;
  coverImage?: boolean; // will remain false for DESCRIPTION per your request
  mediaCategory?: 'BANNER' | 'DESCRIPTION';
  mediaType?: 'IMAGE' | 'VIDEO';
  uploading?: boolean;
  error?: string | null;
};

const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 10 * 1024 * 1024;

export default function DescriptionSection() {
  const { form, setField, setTouched, setError, errors } = useFormContext();
  const addUserMedia = useAddUserMedia();

  // initial description HTML (Tiptap)
  const initial = typeof form.description === 'string' ? form.description : '';

  // file input ref
  const inputRef = useRef<HTMLInputElement | null>(null);

  // keep track of created object URLs to revoke them later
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

  // Helper to read current description items from form.media
  const getDescriptionMedia = (): MediaItem[] => {
    const all = Array.isArray(form.media) ? (form.media as MediaItem[]) : [];
    return all.filter((m) => (m.mediaCategory ?? 'BANNER') === 'DESCRIPTION');
  };

  // state for UI: selected preview index for description images
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const desc = getDescriptionMedia();
    if (desc.length === 0) setSelectedIndex(0);
    else if (selectedIndex >= desc.length) setSelectedIndex(desc.length - 1);
  }, [form.media]); // re-evaluate when global media changes

  // validate file
  const validateFile = (f: File) => {
    if (!ACCEPT.includes(f.type)) return 'Unsupported file type';
    if (f.size > MAX_BYTES) return 'File too large (max 10 MB)';
    return '';
  };

  // Append a description media item to form.media (optimistic)
  const appendDescriptionMedia = useCallback(
    (item: MediaItem) => {
      const existing = Array.isArray(form.media)
        ? (form.media as MediaItem[])
        : [];
      // keep non-description items, then append description ones
      const nonDesc = existing.filter(
        (m) => (m.mediaCategory ?? 'BANNER') !== 'DESCRIPTION',
      );
      const desc = existing.filter(
        (m) => (m.mediaCategory ?? 'BANNER') === 'DESCRIPTION',
      );
      const next = [...nonDesc, ...desc, item];
      setField('media', next as any);
      setTouched('media', true);
    },
    [form.media, setField, setTouched],
  );

  // Replace an existing description item (match by url which will be blob url initially)
  const replaceDescriptionItemByUrl = useCallback(
    (oldUrl: string, replacement: Partial<MediaItem>) => {
      const existing = Array.isArray(form.media)
        ? (form.media as MediaItem[])
        : [];
      const next = existing.map((m) => {
        if ((m.mediaCategory ?? 'BANNER') !== 'DESCRIPTION') return m;
        if (m.url === oldUrl) {
          return { ...m, ...replacement };
        }
        return m;
      });
      setField('media', next as any);
    },
    [form.media, setField],
  );

  // Remove a description media item by url (or index)
  const removeDescriptionItem = useCallback(
    (url?: string, index?: number) => {
      const existing = Array.isArray(form.media)
        ? (form.media as MediaItem[])
        : [];
      const desc = existing.filter(
        (m) => (m.mediaCategory ?? 'BANNER') === 'DESCRIPTION',
      );
      const nonDesc = existing.filter(
        (m) => (m.mediaCategory ?? 'BANNER') !== 'DESCRIPTION',
      );

      let nextDesc: MediaItem[] = [];
      if (typeof index === 'number') {
        nextDesc = desc.filter((_, i) => i !== index);
      } else if (typeof url === 'string') {
        nextDesc = desc.filter((d) => d.url !== url);
      } else {
        nextDesc = desc;
      }

      // revoke blob URL if present in removed items
      if (url && url.startsWith('blob:')) {
        try {
          URL.revokeObjectURL(url);
          objectUrlsRef.current = objectUrlsRef.current.filter(
            (u) => u !== url,
          );
        } catch {}
      }

      const merged = [...nonDesc, ...nextDesc];
      setField('media', merged as any);
    },
    [form.media, setField],
  );

  // Upload handler: append blob preview item then upload and replace with server origSrc when done
  const handleFileUpload = useCallback(
    async (file: File | null) => {
      if (!file) return;
      const msg = validateFile(file);
      if (msg) {
        setError('descriptionMedia', msg);
        return;
      }
      setError('descriptionMedia', undefined);

      const blobUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(blobUrl);

      // optimistic item: id = 0 (per your rules), uploading true
      const optimistic: MediaItem = {
        id: 0,
        file,
        url: blobUrl,
        name: file.name,
        size: file.size,
        coverImage: false, // DESCRIPTION should never have coverImage true
        mediaCategory: 'DESCRIPTION',
        mediaType: 'IMAGE',
        uploading: true,
        error: null,
      };

      // append optimistically
      appendDescriptionMedia(optimistic);

      try {
        const res: any = await addUserMedia.mutateAsync({
          file,
          mediaType: file.type || 'image/png',
          path: 'Events',
        });

        // server returned origSrc and maybe mediaId
        const origSrc = res?.result?.mediaDetails?.urls?.origSrc ?? null;
        const mediaId = res?.result?.mediaDetails?.mediaId ?? 0;
        const originalName =
          res?.result?.mediaDetails?.originalMediaName ?? optimistic.name;

        // replace where url === blobUrl
        replaceDescriptionItemByUrl(blobUrl, {
          id: mediaId ?? 0,
          url: origSrc ?? blobUrl,
          name: originalName,
          uploading: false,
          error: null,
        });
      } catch (err: any) {
        const message =
          err?.response?.data?.message || err?.message || 'Upload failed';
        // mark item errored
        replaceDescriptionItemByUrl(blobUrl, {
          uploading: false,
          error: message,
        });
        setError('descriptionMedia', message);
      }
    },
    [
      addUserMedia,
      appendDescriptionMedia,
      replaceDescriptionItemByUrl,
      setError,
    ],
  );

  // file input handler
  const onFileChange = useCallback(
    (files: FileList | null) => {
      const f = files?.[0];
      if (!f) return;
      handleFileUpload(f);
      // reset input to allow uploading same file again
      if (inputRef.current) inputRef.current.value = '';
    },
    [handleFileUpload],
  );

  // ---------------- videos logic ----------------
  // local video inputs (drafts)
  const existingVideos = (() => {
    const all = Array.isArray(form.media) ? (form.media as MediaItem[]) : [];
    return all.filter(
      (m) =>
        (m.mediaCategory ?? 'BANNER') === 'DESCRIPTION' &&
        (m.mediaType ?? 'IMAGE') === 'VIDEO',
    );
  })();

  const [videoDrafts, setVideoDrafts] = useState<string[]>(() =>
    existingVideos.map((v) => v.url ?? ''),
  );

  // sync with form.media if server / other updates come in
  useEffect(() => {
    const vids = existingVideos.map((v) => v.url ?? '');
    // simple deep-equality check
    const same =
      vids.length === videoDrafts.length &&
      vids.every((u, i) => u === videoDrafts[i]);
    if (!same) setVideoDrafts(vids);
  }, [form.media]);

  const validateUrl = useCallback((value: string) => {
    if (!value || value.trim().length === 0) return 'Please enter a valid URL';
    try {
      // basic URL validation
      // allow any valid absolute URL
      new URL(value);
      return '';
    } catch {
      return 'Please enter a valid URL';
    }
  }, []);

  const addVideoDraft = useCallback(() => {
    setVideoDrafts((s) => [...s, '']);
  }, []);

  const removeVideoDraft = useCallback(
    (index: number) => {
      setVideoDrafts((s) => s.filter((_, i) => i !== index));
      // remove corresponding item from form.media if present (match by url)
      const all = Array.isArray(form.media) ? (form.media as MediaItem[]) : [];
      const nonDesc = all.filter(
        (m) => (m.mediaCategory ?? 'BANNER') !== 'DESCRIPTION',
      );
      const desc = all.filter(
        (m) => (m.mediaCategory ?? 'BANNER') === 'DESCRIPTION',
      );
      // remove first matching video by index (note: if multiple identical urls exist, this picks first)
      const videoItems = desc.filter(
        (d) => (d.mediaType ?? 'IMAGE') === 'VIDEO',
      );
      const target = videoItems[index];
      const nextDesc = desc.filter((d) => d !== target);
      setField('media', [...nonDesc, ...nextDesc] as any);
    },
    [form.media, setField],
  );

  const updateVideoDraft = useCallback((index: number, value: string) => {
    setVideoDrafts((s) => s.map((v, i) => (i === index ? value : v)));
  }, []);

  const commitVideoDraft = useCallback(
    (index: number) => {
      const val = videoDrafts[index] ?? '';
      const err = validateUrl(val);
      if (err) {
        setError('descriptionMedia', err);
        return;
      }
      setError('descriptionMedia', undefined);

      // append to form.media (id:0)
      const videoItem: MediaItem = {
        id: 0,
        url: val,
        name: val,
        mediaCategory: 'DESCRIPTION',
        mediaType: 'VIDEO',
        coverImage: false,
        uploading: false,
        error: null,
      };

      appendDescriptionMedia(videoItem);

      // keep draft list as-is (user can add more), but set value to committed value
      setVideoDrafts((s) => s.map((v, i) => (i === index ? v : v)));
    },
    [videoDrafts, validateUrl, appendDescriptionMedia, setError],
  );

  // ---------------- rendering helpers ----------------
  const descriptionMedia = getDescriptionMedia();

  // selected preview item (prefer selectedIndex; clamp)
  const selected =
    descriptionMedia.length > 0
      ? descriptionMedia[
          Math.max(0, Math.min(selectedIndex, descriptionMedia.length - 1))
        ]
      : null;

  // helper key for list rendering (no localKey): use url if available (blob or server), fallback to name+index
  const keyFor = (m: MediaItem, i: number) => {
    if (m.url) return m.url;
    if (m.name) return `${m.name}-${i}`;
    return `desc-${i}`;
  };

  // ---------------- render ----------------
  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Description</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Include additional information about your event, such as the
            schedule, sponsors, or featured guests.
          </p>
        </div>
        <div className="mt-1">
          <FileText size={40} color="gray" />
        </div>
      </div>

      <Separator />

      <div>
        <Label>Add description *</Label>

        <div className="mt-2">
          <Tiptap
            value={initial}
            onChange={(html) => {
              setField('description', html);
              setError('description', undefined);
            }}
            onBlur={() => {
              setTouched('description', true);
            }}
            placeholder="Enter description"
            className="w-full bg-white"
          />
        </div>

        {errors.description ? (
          <p className="mt-1 text-sm text-red-500">{errors.description}</p>
        ) : null}

        <div className="mt-3 flex gap-2">
          {descriptionMedia.length === 0 ? (
            <>
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPT.join(',')}
                className="hidden"
                onChange={(e) => onFileChange(e.target.files)}
              />
              <Button
                height="35px"
                variant="outline"
                onClick={() => inputRef.current?.click()}>
                Add Images
              </Button>
            </>
          ) : (
            <div />
          )}

          <Button
            height="35px"
            variant="outline"
            onClick={() => {
              if (videoDrafts.length === 0) addVideoDraft();
            }}>
            Add Videos
          </Button>
        </div>

        <div className="mt-4">
          {selected ? (
            <div className="relative overflow-hidden rounded-md bg-black/5">
              <div style={{ height: 320 }} className="relative w-full">
                {selected.url ? (
                  // selected.url can be a blob: URL or server path; using next/image for server paths is fine if domain allowed; otherwise fallback to <img>
                  // here we use <img> when url starts with 'blob:' to avoid next/image optimization issues
                  selected.url.startsWith('blob:') ? (
                    // blob preview
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selected.url}
                      alt={selected.name ?? 'preview'}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={selected.url}
                      alt={selected.name ?? 'preview'}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  )
                ) : (
                  <div className="flex h-full items-center justify-center bg-gray-800 text-sm text-muted-foreground">
                    No preview
                  </div>
                )}
              </div>

              <div className="absolute right-2 top-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    // remove selected by url
                    if (selected?.url) removeDescriptionItem(selected.url);
                  }}
                  className="rounded bg-black/60 p-2 text-white">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ) : null}

          <div className="mt-3 flex items-center gap-3">
            {/* plus thumbnail to add more */}
            {descriptionMedia.length > 0 ? (
              <div
                className="flex h-20 w-28 flex-shrink-0 cursor-pointer items-center justify-center rounded-md border border-dashed border-neutral-700"
                onClick={() => inputRef.current?.click()}
                role="button">
                <div className="text-xl text-muted-foreground">+</div>
              </div>
            ) : null}

            <div className="flex gap-2 overflow-x-auto">
              {descriptionMedia.map((m, i) => (
                <button
                  key={keyFor(m, i)}
                  onClick={() => setSelectedIndex(i)}
                  className={`relative h-20 w-28 flex-shrink-0 overflow-hidden rounded-md border ${i === selectedIndex ? 'ring-2 ring-white/40' : 'border-neutral-700'}`}>
                  {m.url ? (
                    m.url.startsWith('blob:') ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={m.url}
                        alt={m.name ?? 'thumb'}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={m.url}
                        alt={m.name ?? 'thumb'}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    )
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gray-800 text-xs text-muted-foreground">
                      No preview
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeDescriptionItem(m.url);
                    }}
                    className="absolute right-1 top-1 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
                    <Trash2 size={14} />
                  </button>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Videos area */}
        <div className="mt-6">
          {videoDrafts.map((v, idx) => (
            <div key={`${v}-${idx}`} className="mb-3">
              <div className="flex items-center gap-3">
                <input
                  className="flex-1 rounded bg-muted px-3 py-2 text-sm"
                  placeholder="https://example.com/video"
                  value={v}
                  onChange={(e) => updateVideoDraft(idx, e.target.value)}
                  onBlur={() => commitVideoDraft(idx)}
                />
                {v ? (
                  <button
                    type="button"
                    className="text-sm text-muted-foreground"
                    onClick={() => {
                      // clear the draft input and remove from form.media by url
                      const currVal = videoDrafts[idx];
                      setVideoDrafts((s) =>
                        s.map((x, i) => (i === idx ? '' : x)),
                      );
                      if (currVal) {
                        const all = Array.isArray(form.media)
                          ? (form.media as MediaItem[])
                          : [];
                        const next = all.filter(
                          (m) =>
                            m.url !== currVal ||
                            m.mediaType !== 'VIDEO' ||
                            m.mediaCategory !== 'DESCRIPTION',
                        );
                        setField('media', next as any);
                      }
                    }}>
                    clear
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => removeVideoDraft(idx)}
                  className="rounded bg-black/10 px-2 py-1 text-sm">
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div>
            <button
              type="button"
              className="text-sm text-accent underline"
              onClick={addVideoDraft}>
              Add More
            </button>
          </div>
        </div>

        {errors.descriptionMedia ? (
          <p className="mt-1 text-sm text-red-500">{errors.descriptionMedia}</p>
        ) : null}

        <div className="mt-6" />
      </div>
    </section>
  );
}
