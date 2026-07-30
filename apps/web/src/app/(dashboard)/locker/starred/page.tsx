'use client';

import { useAuth } from '@/src/context/auth-context';
import { useLockerStore } from '@/src/lib/lockerStore';
import LockerPageShell from '@/src/components/locker/LockerPageShell';
import LockerGrid from '@/src/components/locker/LockerGrid';

export default function StarredFilesPage() {
  const { userToken } = useAuth();
  const userKey = userToken?.result?.userId;
  const { items, hydrated, toggleStar, toggleArchive, moveToTrash } =
    useLockerStore(userKey);

  const visible = items.filter((i) => i.starred && !i.trashed);
  const usedBytes = items
    .filter((i) => !i.trashed)
    .reduce((sum, i) => sum + (i.size ?? 0), 0);

  return (
    <LockerPageShell title="Starred" usedBytes={usedBytes}>
      {!hydrated ? (
        <div className="text-sm text-muted-foreground">Loading…</div>
      ) : (
        <LockerGrid
          items={visible}
          mode="browse"
          onStar={toggleStar}
          onArchive={toggleArchive}
          onTrash={moveToTrash}
        />
      )}
    </LockerPageShell>
  );
}
