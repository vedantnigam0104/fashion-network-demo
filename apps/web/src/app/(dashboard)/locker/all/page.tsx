'use client';

/**
 * All Files
 *
 * React port of Angular's `locker/all-files/all-files.component.ts`.
 * Angular hardcodes a 5-item `lockerItems` array with zero persistence
 * or upload logic. This version is genuinely functional: real file
 * upload (via the existing generic upload endpoint), real folder
 * creation, and real star/archive/trash actions — all persisted
 * client-side via `useLockerStore` since no backend exists for this
 * domain yet (see `lib/lockerStore.ts` for why).
 */

import { toast } from 'sonner';
import { useAuth } from '@/src/context/auth-context';
import { useLockerStore } from '@/src/lib/lockerStore';
import LockerPageShell from '@/src/components/locker/LockerPageShell';
import LockerToolbar from '@/src/components/locker/LockerToolbar';
import LockerGrid from '@/src/components/locker/LockerGrid';

export default function AllFilesPage() {
  const { userToken } = useAuth();
  const userKey = userToken?.result?.userId;
  const {
    items,
    hydrated,
    addFile,
    addFolder,
    toggleStar,
    toggleArchive,
    moveToTrash,
  } = useLockerStore(userKey);

  const visible = items.filter((i) => !i.trashed && !i.folderId);
  const usedBytes = items
    .filter((i) => !i.trashed)
    .reduce((sum, i) => sum + (i.size ?? 0), 0);

  return (
    <LockerPageShell title="All Files" usedBytes={usedBytes}>
      <LockerToolbar
        folderId={null}
        onFileAdded={addFile}
        onFolderAdded={addFolder}
      />
      {!hydrated ? (
        <div className="text-sm text-muted-foreground">Loading…</div>
      ) : (
        <LockerGrid
          items={visible}
          mode="browse"
          onStar={toggleStar}
          onArchive={(id) => {
            toggleArchive(id);
            toast('Moved to Archives');
          }}
          onTrash={(id) => {
            moveToTrash(id);
            toast('Moved to Trash');
          }}
        />
      )}
    </LockerPageShell>
  );
}
