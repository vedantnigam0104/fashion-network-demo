import { redirect } from 'next/navigation';

// Angular's network module routes `path: ''` to SubscribersComponent —
// same default here.
export default function NetworkIndexPage() {
  redirect('/network/subscribers');
}
