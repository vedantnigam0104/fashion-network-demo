import { redirect } from 'next/navigation';

// Angular's locker module routes `path: ''` to AllFilesWrapperComponent —
// same default here.
export default function LockerIndexPage() {
  redirect('/locker/all');
}
