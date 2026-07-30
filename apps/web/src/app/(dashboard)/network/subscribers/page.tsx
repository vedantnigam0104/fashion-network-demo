'use client';
import DemoNetworkList from '@/src/components/dashboard-demo/DemoNetworkList';
import { networkService } from '@/src/services/eventsCollabsNetworkService';
export default function SubscribersPage() {
  return <DemoNetworkList title="Subscribers" loader={networkService.getSubscribers} />;
}
