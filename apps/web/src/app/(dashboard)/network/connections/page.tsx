'use client';
import DemoNetworkList from '@/src/components/dashboard-demo/DemoNetworkList';
import { networkService } from '@/src/services/eventsCollabsNetworkService';
export default function ConnectionsPage() {
  return <DemoNetworkList title="Connections" loader={networkService.getConnections} />;
}
