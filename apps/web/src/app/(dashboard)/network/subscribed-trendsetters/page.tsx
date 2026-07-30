'use client';
import DemoNetworkList from '@/src/components/dashboard-demo/DemoNetworkList';
import { networkService } from '@/src/services/eventsCollabsNetworkService';
export default function SubscribedTrendsettersPage() {
  return <DemoNetworkList title="Subscribed Trendsetters" loader={networkService.getSubscribers} />;
}
