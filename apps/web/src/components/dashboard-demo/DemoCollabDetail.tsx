'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { ArrowLeft, MapPin, Users, MessageSquare } from 'lucide-react';
import { collabMockService, type CollabItem } from '@/src/services/eventsCollabsNetworkService';

export default function DemoCollabDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [collab, setCollab] = useState<CollabItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    collabMockService.getCollabById(params.id).then((c) => {
      setCollab(c);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl animate-pulse px-4 py-8">
        <div className="h-64 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  if (!collab) {
    return <div className="mx-auto max-w-2xl px-4 py-10 text-sm text-neutral-500">Collaboration not found.</div>;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <button
        type="button"
        onClick={() => router.push('/collabs/collab-dashboard')}
        className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back to Collaborations
      </button>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="relative aspect-[16/8] overflow-hidden bg-neutral-100">
          <Image src={collab.image} alt={collab.title} fill className="object-cover" />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-full">
              <Image src={collab.author.avatar} alt={collab.author.name} fill className="object-cover" />
            </div>
            <span className="text-sm text-neutral-600">Posted by {collab.author.name}</span>
          </div>
          <h1 className="mt-3 text-2xl font-semibold text-neutral-900">{collab.title}</h1>

          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#a8862a]">{collab.type}</span>
            {collab.location && (
              <span className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
                <MapPin size={13} /> {collab.location}
              </span>
            )}
            {collab.remote && (
              <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">Remote</span>
            )}
          </div>

          <p className="mt-4 text-base leading-relaxed text-neutral-700">{collab.description}</p>

          {collab.roles.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
                <Users size={14} /> Roles Needed
              </h2>
              <div className="flex flex-wrap gap-2">
                {collab.roles.map((r) => (
                  <span key={r} className="rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-600">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3 border-t border-neutral-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setApplied(true);
                toast('Interest sent to the collaborator.');
              }}
              disabled={applied}
              className="flex-1 rounded-full bg-[#D4AF37] py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.01] hover:bg-[#c4a030] active:scale-[0.98] disabled:opacity-60">
              {applied ? 'Interest Sent' : "I'm Interested"}
            </button>
            <button
              type="button"
              onClick={() => router.push('/messenger/messenger-dashboard')}
              className="flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium">
              <MessageSquare size={15} /> Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
