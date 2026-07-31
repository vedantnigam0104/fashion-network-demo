// src/components/events/EventLoader.tsx
'use client';

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useFormContext } from '@/src/context/event-context';
import { mapEventApiToForm } from '@/src/lib/error-mapper';
import { useGetEventById } from '@/src/services/mockEventHooks';

export default function EventLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const router = useRouter();
  const idParam = params?.id ?? params?.eventId ?? null;
  const id = Number(idParam);
  const { data, isLoading, isError, refetch } = useGetEventById(id);
  const { hydrate } = useFormContext();

  useEffect(() => {
    if (data && data.result) {
      const mapped = mapEventApiToForm(data);
      hydrate(mapped);
    }
  }, [data]);

  if (!id) {
    router.push('/events/create');
    // no id in route — redirect to create root (optional)
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        No event id.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading event details…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <p className="text-sm text-destructive">Failed to load event data.</p>
        <div className="flex gap-2">
          <button
            onClick={() => refetch()}
            className="rounded bg-muted px-3 py-1 text-sm text-white">
            Retry
          </button>
          <button
            onClick={() => router.push('/events/create')}
            className="rounded border px-3 py-1 text-sm">
            Create new
          </button>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
