'use client';

/**
 * Rebuilt to match Angular's real my-collab-list.component.html:
 * exactly 2 tabs (Posted / Past Collaboration), each card with a
 * 3-dot menu (Edit/Delete/Deactivate), title, truncated description,
 * View button, and a footer showing type | category + a Remote tag.
 * "Post a Collab" uses a freshly built PostCollabModal (the original
 * CreateCollabDialog component existed in the codebase but was fully
 * orphaned, used a different CollabItem type, and called a real API
 * hook -- reusing it would have reintroduced a backend dependency).
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { toast } from 'sonner';
import { MoreHorizontal, Plus } from 'lucide-react';
import { collabMockService, type CollabItem } from '@/src/services/eventsCollabsNetworkService';
import PostCollabModal from '@/src/components/collaborations/PostCollabModal';

type Tab = 'posted' | 'past';

export default function DemoCollabsList() {
  const [collabs, setCollabs] = useState<CollabItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('posted');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editingCollab, setEditingCollab] = useState<CollabItem | null>(null);

  const load = () => {
    collabMockService.getCollabs().then((data) => {
      setCollabs(data);
      setLoading(false);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const visible = collabs.filter((c) => (tab === 'posted' ? c.status === 'PUBLISH' : c.status === 'PAST_COLLAB'));

  const handleDelete = (id: string) => {
    collabMockService.deleteCollab(id);
    setCollabs((prev) => prev.filter((c) => c.id !== id));
    setOpenMenuId(null);
    toast('Collaboration deleted');
  };

  const handleDeactivate = (id: string) => {
    collabMockService.deactivateCollab(id);
    setCollabs((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'PAST_COLLAB' } : c)));
    setOpenMenuId(null);
    toast('Collaboration deactivated');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Collaborations</h1>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
          <Plus size={16} /> Post a Collab
        </button>
      </div>

      <div className="mb-6 flex gap-1 border-b border-neutral-200">
        <TabBtn active={tab === 'posted'} onClick={() => setTab('posted')}>Posted</TabBtn>
        <TabBtn active={tab === 'past'} onClick={() => setTab('past')}>Past Collaboration</TabBtn>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-56 animate-pulse rounded-2xl bg-neutral-100" />)}
        </div>
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center">
          <h2 className="text-lg font-semibold text-neutral-900">No Collab Found</h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((collab, i) => (
            <motion.div key={collab.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 transition-shadow hover:shadow-lg">
              <div className="absolute right-4 top-4">
                <button type="button" onClick={() => setOpenMenuId(openMenuId === collab.id ? null : collab.id)} aria-label="Options" className="text-neutral-400 hover:text-neutral-900">
                  <MoreHorizontal size={18} />
                </button>
                {openMenuId === collab.id && (
                  <div className="absolute right-0 top-6 z-10 w-36 rounded-xl border border-neutral-200 bg-white py-1 shadow-lg">
                    <button type="button" onClick={() => { setOpenMenuId(null); setEditingCollab(collab); }} className="block w-full px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50">Edit</button>
                    <button type="button" onClick={() => handleDelete(collab.id)} className="block w-full px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50">Delete</button>
                    <button type="button" onClick={() => handleDeactivate(collab.id)} className="block w-full px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50">Deactivate</button>
                  </div>
                )}
              </div>

              <h2 className="pr-8 text-base font-semibold text-neutral-900">{collab.title}</h2>
              <p className="mt-2 text-sm text-neutral-500">
                {collab.description.length > 90 ? `${collab.description.slice(0, 90)}...` : collab.description}
              </p>
              <Link href={`/collabs/collab-details/${collab.id}`} className="mt-3 inline-block rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-900">
                View
              </Link>

              <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-400">
                <span>{collab.type} | {collab.category}</span>
                {collab.remote && <span className="rounded-full bg-neutral-100 px-2.5 py-1 font-medium text-neutral-700">Remote</span>}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {(createOpen || editingCollab) && (
        <PostCollabModal
          editingCollab={editingCollab}
          onClose={() => { setCreateOpen(false); setEditingCollab(null); }}
          onSubmit={(collab) => {
            if (editingCollab) {
              collabMockService.updateCollab(collab);
              toast('Collaboration updated');
            } else {
              collabMockService.publishCollab(collab);
              toast('Collaboration posted');
            }
            setCreateOpen(false);
            setEditingCollab(null);
            load();
          }}
        />
      )}
    </div>
  );
}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${active ? 'border-[#D4AF37] text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-900'}`}>
      {children}
    </button>
  );
}