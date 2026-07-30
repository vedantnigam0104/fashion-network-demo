'use client';

/**
 * Locker store
 *
 * IMPORTANT — why this file exists and works the way it does:
 * Angular's entire Locker module (`all-files`, `shared-files`,
 * `starred-files`, `archives-files`, `trash-files`, `folder`,
 * `storage-box`) was confirmed in the audit to have ZERO HttpClient
 * calls anywhere — every component hardcodes its own fake
 * `lockerItems` array. There is no `LockerService`, no endpoint
 * constants for this domain in `endpoints.ts` on either the Angular or
 * React side. Unlike every other domain migrated so far (which all had
 * a real, unused backend contract sitting in `endpoints.ts` waiting to
 * be wired up), Locker has genuinely nothing to port — it needs a real
 * backend from scratch.
 *
 * Rather than ship another static mockup, this builds real, working
 * functionality now:
 *  - File **uploads are real** — routed through the existing
 *    `useUploadBanner` mutation (the same generic upload endpoint used
 *    for Venue/Casting/Portfolio images), so files genuinely upload and
 *    get real, working URLs.
 *  - Folder structure, starring, archiving, and trash state are
 *    persisted in `localStorage` under the current user's id, since
 *    there is no backend endpoint to persist them against yet.
 *
 * When a real Locker backend exists, replace the localStorage read/write
 * calls in this file with real API calls — the hook's public shape
 * (`useLockerStore()` returning items + the same action methods) is
 * designed so pages don't need to change, only this file does.
 */

import * as React from 'react';

export type LockerItemType = 'folder' | 'image' | 'video' | 'audio' | 'zip' | 'document';

export interface LockerItem {
  id: string;
  name: string;
  type: LockerItemType;
  src?: string;
  folderId: string | null;
  starred: boolean;
  archived: boolean;
  trashed: boolean;
  createdAt: string;
  trashedAt?: string;
  size?: number;
}

const STORAGE_KEY_PREFIX = 'locker:v1:';

function loadItems(userKey: string): LockerItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFIX + userKey);
    return raw ? (JSON.parse(raw) as LockerItem[]) : [];
  } catch {
    return [];
  }
}

function saveItems(userKey: string, items: LockerItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY_PREFIX + userKey,
      JSON.stringify(items),
    );
  } catch {
    // localStorage full or unavailable — fail silently, in-memory state
    // still works for the current session.
  }
}

export function useLockerStore(userKey: string | undefined) {
  const key = userKey || 'anonymous';
  const [items, setItems] = React.useState<LockerItem[]>([]);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setItems(loadItems(key));
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const persist = React.useCallback(
    (next: LockerItem[]) => {
      setItems(next);
      saveItems(key, next);
    },
    [key],
  );

  const addFolder = React.useCallback(
    (name: string, folderId: string | null = null) => {
      const newFolder: LockerItem = {
        id: `folder-${Date.now()}`,
        name,
        type: 'folder',
        folderId,
        starred: false,
        archived: false,
        trashed: false,
        createdAt: new Date().toISOString(),
      };
      persist([newFolder, ...items]);
      return newFolder;
    },
    [items, persist],
  );

  const addFile = React.useCallback(
    (file: {
      name: string;
      type: LockerItemType;
      src: string;
      size?: number;
      folderId?: string | null;
    }) => {
      const newFile: LockerItem = {
        id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        type: file.type,
        src: file.src,
        size: file.size,
        folderId: file.folderId ?? null,
        starred: false,
        archived: false,
        trashed: false,
        createdAt: new Date().toISOString(),
      };
      persist([newFile, ...items]);
      return newFile;
    },
    [items, persist],
  );

  const toggleStar = React.useCallback(
    (id: string) => {
      persist(
        items.map((i) => (i.id === id ? { ...i, starred: !i.starred } : i)),
      );
    },
    [items, persist],
  );

  const toggleArchive = React.useCallback(
    (id: string) => {
      persist(
        items.map((i) => (i.id === id ? { ...i, archived: !i.archived } : i)),
      );
    },
    [items, persist],
  );

  const moveToTrash = React.useCallback(
    (id: string) => {
      persist(
        items.map((i) =>
          i.id === id
            ? { ...i, trashed: true, trashedAt: new Date().toISOString() }
            : i,
        ),
      );
    },
    [items, persist],
  );

  const restoreFromTrash = React.useCallback(
    (id: string) => {
      persist(
        items.map((i) =>
          i.id === id ? { ...i, trashed: false, trashedAt: undefined } : i,
        ),
      );
    },
    [items, persist],
  );

  const permanentlyDelete = React.useCallback(
    (id: string) => {
      persist(items.filter((i) => i.id !== id));
    },
    [items, persist],
  );

  const renameItem = React.useCallback(
    (id: string, name: string) => {
      persist(items.map((i) => (i.id === id ? { ...i, name } : i)));
    },
    [items, persist],
  );

  return {
    items,
    hydrated,
    addFolder,
    addFile,
    toggleStar,
    toggleArchive,
    moveToTrash,
    restoreFromTrash,
    permanentlyDelete,
    renameItem,
  };
}

/**
 * Groups items into Angular's exact date buckets
 * ("Today" / "Last week" / "Last month" / "Older"), matching
 * `all-files.component.ts`'s `categorizeItems()` logic exactly.
 */
export function groupByDate(items: LockerItem[]) {
  const groups: Record<string, LockerItem[]> = {};
  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;

  items.forEach((item) => {
    const diffDays = (now - new Date(item.createdAt).getTime()) / oneDay;
    const bucket =
      diffDays < 1
        ? 'Today'
        : diffDays < 7
          ? 'Last week'
          : diffDays < 30
            ? 'Last month'
            : 'Older';
    if (!groups[bucket]) groups[bucket] = [];
    groups[bucket].push(item);
  });

  return groups;
}
