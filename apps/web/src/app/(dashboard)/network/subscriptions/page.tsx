'use client';
import DemoNetworkList from '@/src/components/dashboard-demo/DemoNetworkList';
import { networkService } from '@/src/services/eventsCollabsNetworkService';
export default function SubscriptionsPage() {
  return <DemoNetworkList title="Subscriptions" loader={networkService.getSuggestions} />;
}
