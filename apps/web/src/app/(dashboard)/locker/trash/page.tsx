'use client';

import { toast } from 'sonner';
import { useAuth } from '@/src/context/auth-context';
import { useLockerStore } from '@/src/lib/lockerStore';
import LockerPageShell from '@/src/components/locker/LockerPageShell';
import LockerGrid from '@/src/components/locker/LockerGrid';

export default function TrashPage() {
  const { userToken } = useAuth();
  const userKey = userToken?.result?.userId;
  const { items, hydrated, restoreFromTrash, permanentlyDelete } =
    useLockerStore(userKey);

  const visible = items.filter((i) => i.trashed);
  const usedBytes = items
    .filter((i) => !i.trashed)
    .reduce((sum, i) => sum + (i.size ?? 0), 0);

  return (
    <LockerPageShell title="Trash" usedBytes={usedBytes}>
      {!hydrated ? (
        <div className="text-sm text-muted-foreground">Loading…</div>
      ) : (
        <LockerGrid
          items={visible}
          mode="trash"
          onRestore={(id) => {
            restoreFromTrash(id);
            toast('Restored');
          }}
          onDeleteForever={(id) => {
            if (confirm('Permanently delete this item? This cannot be undone.')) {
              permanentlyDelete(id);
              toast('Deleted permanently');
            }
          }}
        />
      )}
    </LockerPageShell>
  );
}
