'use client';

/**
 * Rebuilt to match Angular's real collab-details.component.html:
 * image carousel + Description + Tag Roles on the left, a sidebar with
 * Collaboration type / Category / Insta Collab Posted (date) / Location
 * on the right, and Edit/Delete actions.
 */

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { collabMockService, type CollabItem } from '@/src/services/eventsCollabsNetworkService';
import PostCollabModal from '@/src/components/collaborations/PostCollabModal';

export default function DemoCollabDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [collab, setCollab] = useState<CollabItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!params?.id) return;
    collabMockService.getCollabById(params.id).then((c) => {
      setCollab(c);
      setLoading(false);
    });
  }, [params?.id]);

  const handleDelete = () => {
    if (!collab) return;
    collabMockService.deleteCollab(collab.id);
    toast('Collaboration deleted');
    router.push('/collabs/collab-dashboard');
  };

  if (loading) return <div className="mx-auto max-w-4xl animate-pulse px-4 py-10"><div className="h-72 rounded-2xl bg-neutral-100" /></div>;
  if (!collab) return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Collaboration not found.</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="mb-5 flex items-center justify-between border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-semibold text-neutral-900">{collab.title}</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_260px]">
        <div>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-100">
            <Image src={collab.images[activeImage] ?? collab.image} alt={collab.title} fill className="object-cover" />
            {collab.images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {collab.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`Image ${i + 1}`}
                    className={`h-2 w-2 rounded-full transition-colors ${i === activeImage ? 'bg-white' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-5">
            <h4 className="mb-2 text-sm font-semibold text-neutral-900">Description</h4>
            <p className="text-sm leading-relaxed text-neutral-700">{collab.description}</p>
          </div>

          {collab.roles.length > 0 && (
            <div className="mt-5">
              <h4 className="mb-2 text-sm font-semibold text-neutral-900">Tag Roles</h4>
              <div className="flex flex-wrap gap-2">
                {collab.roles.map((r) => <span key={r} className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">{r}</span>)}
              </div>
            </div>
          )}
        </div>

        <div className="h-fit rounded-2xl border border-neutral-200 p-5">
          <ul className="space-y-3 text-sm">
            <li><span className="block text-xs text-neutral-400">Collaboration type</span><strong className="text-neutral-900">{collab.type}</strong></li>
            <li><span className="block text-xs text-neutral-400">Category</span><strong className="text-neutral-900">{collab.category}</strong></li>
            <li><span className="block text-xs text-neutral-400">Insta Collab Posted</span><strong className="text-neutral-900">{new Date(collab.postDate).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}</strong></li>
            <li><span className="block text-xs text-neutral-400">Location</span><strong className="text-neutral-900">{collab.location}</strong></li>
          </ul>

          <div className="mt-5 flex gap-2 border-t border-neutral-100 pt-4">
            <button type="button" onClick={() => setEditOpen(true)} className="flex-1 rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium hover:border-neutral-900">Edit</button>
            <button type="button" onClick={handleDelete} className="flex-1 rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium hover:border-neutral-900">Delete</button>
          </div>
        </div>
      </div>

      {editOpen && (
        <PostCollabModal
          editingCollab={collab}
          onClose={() => setEditOpen(false)}
          onSubmit={(updated) => {
            collabMockService.updateCollab(updated);
            setCollab(updated);
            setEditOpen(false);
            toast('Collaboration updated');
          }}
        />
      )}
    </div>
  );
}