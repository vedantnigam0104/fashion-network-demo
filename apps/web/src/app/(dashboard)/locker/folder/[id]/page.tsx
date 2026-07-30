'use client';

import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/src/context/auth-context';
import { useLockerStore } from '@/src/lib/lockerStore';
import LockerPageShell from '@/src/components/locker/LockerPageShell';
import LockerToolbar from '@/src/components/locker/LockerToolbar';
import LockerGrid from '@/src/components/locker/LockerGrid';

export default function FolderPage() {
  const params = useParams<{ id: string }>();
  const folderId = params?.id;
  const router = useRouter();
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

  const folder = items.find((i) => i.id === folderId && i.type === 'folder');
  const visible = items.filter((i) => !i.trashed && i.folderId === folderId);
  const usedBytes = items
    .filter((i) => !i.trashed)
    .reduce((sum, i) => sum + (i.size ?? 0), 0);

  return (
    <LockerPageShell title={folder?.name ?? 'Folder'} usedBytes={usedBytes}>
      <button
        type="button"
        onClick={() => router.push('/locker/all')}
        className="mb-4 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to All Files
      </button>
      <LockerToolbar
        folderId={folderId ?? null}
        onFileAdded={addFile}
        onFolderAdded={(name) => addFolder(name, folderId ?? null)}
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
