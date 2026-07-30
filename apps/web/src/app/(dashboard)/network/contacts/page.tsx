import NetworkPageShell from '@/src/components/network/NetworkPageShell';
import NoDataFound from '@/src/components/network/NoDataFound';

// Angular's contacts.component.html is a permanent "no data found" state —
// "Sync your contacts" was never built as a real feature there either.
// Ported faithfully rather than treated as a gap to fill.
export default function ContactsPage() {
  return (
    <NetworkPageShell>
      <NoDataFound
        title="Sync your contacts"
        subtitle="Syncing your contacts is the fastest way to grow your network"
        content="This feature isn't available yet."
      />
    </NetworkPageShell>
  );
}
