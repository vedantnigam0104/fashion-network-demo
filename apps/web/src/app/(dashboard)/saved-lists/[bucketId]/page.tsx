'use client';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function DemoSavedListDetail() {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button type="button" onClick={() => router.push('/saved-lists')} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back to Saved Lists
      </button>
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center">
        <p className="text-sm text-neutral-500">This list is empty. Save media or albums from your portfolio to add them here.</p>
      </div>
    </div>
  );
}
