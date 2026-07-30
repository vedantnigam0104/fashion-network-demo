import NetworkPageShell from '@/src/components/network/NetworkPageShell';
import NoDataFound from '@/src/components/network/NoDataFound';

// Same situation as Contacts — Angular's groups.component.html is a
// permanent "no data found" placeholder, not a working feature.
export default function GroupsPage() {
  return (
    <NetworkPageShell>
      <NoDataFound
        title="Create group or discover"
        subtitle="Find other trusted communities that share and support your goals."
      />
    </NetworkPageShell>
  );
}
