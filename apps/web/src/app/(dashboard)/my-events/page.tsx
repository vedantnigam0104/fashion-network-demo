'use client';
import DemoEventsList from '@/src/components/dashboard-demo/DemoEventsList';

/**
 * My Events -- reuses the same mock events list. In this single-identity
 * mock world, "my events" and "browse events" render the same data.
 */
export default function MyEventsPage() {
  return <DemoEventsList />;
}
