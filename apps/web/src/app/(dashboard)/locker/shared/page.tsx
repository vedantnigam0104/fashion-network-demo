import LockerPageShell from '@/src/components/locker/LockerPageShell';

/**
 * Shared with me
 *
 * NOTE on scope: Angular's `share-item.component.ts` (the dialog behind
 * this feature) has zero service calls or HttpClient usage — sharing a
 * locker item was never actually wired to a backend in Angular either.
 * There's no real "shared item" concept anywhere in the API layer to
 * build a working version against. Honest placeholder, same treatment
 * as Network's Contacts/Groups/Events.
 */
export default function SharedWithMePage() {
  return (
    <LockerPageShell title="Shared with me" usedBytes={0}>
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 px-6 py-16 text-center dark:border-neutral-700">
        <h3 className="text-lg font-semibold">Nothing shared with you yet</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Files and folders other people share with you will show up here.
        </p>
      </div>
    </LockerPageShell>
  );
}
