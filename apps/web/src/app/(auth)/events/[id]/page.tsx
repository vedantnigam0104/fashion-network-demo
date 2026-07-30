'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, MapPin, Calendar, Users } from 'lucide-react';
import { landingService, type FashionEvent } from '@/src/services/landingService';

export default function PublicEventDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<FashionEvent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    landingService.getEvents().then((all) => {
      setEvent(all.find((e) => e.id === params?.id) ?? null);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl animate-pulse px-4 py-24"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;
  }

  if (!event) {
    return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-sm text-neutral-500">Event not found.</div>;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <button type="button" onClick={() => router.back()} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
          <Image src={event.image} alt={event.name} fill className="object-cover" />
        </div>
        <div className="p-6">
          <h1 className="text-2xl font-semibold text-neutral-900">{event.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-neutral-500">
              <Calendar size={14} /> {new Date(event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1 text-neutral-500"><MapPin size={14} /> {event.location}</span>
            <span className="flex items-center gap-1 text-neutral-500"><Users size={14} /> {event.attendees.toLocaleString()} attending</span>
          </div>
        </div>
      </div>
    </div>
  );
}