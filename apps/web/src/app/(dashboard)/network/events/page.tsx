import NetworkPageShell from '@/src/components/network/NetworkPageShell';
import NoDataFound from '@/src/components/network/NoDataFound';

// Same situation as Contacts/Groups — Angular's events.component.html is
// a permanent "no events found" placeholder, not a working feature.
export default function NetworkEventsPage() {
  return (
    <NetworkPageShell>
      <NoDataFound
        title="No events found"
        subtitle="Looks like you are not attending any events."
      />
    </NetworkPageShell>
  );
}
