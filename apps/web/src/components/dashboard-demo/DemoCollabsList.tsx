'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { Plus, MapPin, Users, Trash2 } from 'lucide-react';
import { collabMockService, type CollabItem } from '@/src/services/eventsCollabsNetworkService';

export default function DemoCollabsList() {
  const [collabs, setCollabs] = useState<CollabItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'PUBLISH' | 'PAST_COLLAB'>('PUBLISH');
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState('');

  useEffect(() => {
    collabMockService.getCollabs().then((data) => {
      setCollabs(data);
      setLoading(false);
    });
  }, []);

  const visible = collabs.filter((c) => c.status === tab);

  const handleCreate = () => {
    if (!title.trim()) return;
    const newCollab: CollabItem = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      author: { id: 'demo-user', name: 'You', avatar: '/images/about-us/about-us-2.jpg' },
      image: '/images/about-us/about-banner.jpg',
      type: 'Collaboration',
      category: 'General',
      description: '',
      roles: [],
      location: '',
      remote: true,
      status: 'PUBLISH',
    };
    setCollabs((prev) => [newCollab, ...prev]);
    setTitle('');
    setCreateOpen(false);
    toast('Collaboration posted');
  };

  const handleDelete = (id: string) => {
    setCollabs((prev) => prev.filter((c) => c.id !== id));
    toast('Collaboration deleted');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Collaborations</h1>
          <p className="mt-1 text-sm text-neutral-500">Projects you&apos;re building with other creatives.</p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
          <Plus className="h-4 w-4" /> Post a Collaboration
        </button>
      </div>

      <div className="mb-6 flex gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
        {[
          { key: 'PUBLISH' as const, label: 'Active' },
          { key: 'PAST_COLLAB' as const, label: 'Past' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t.key ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <p className="text-sm text-neutral-500">Nothing here yet.</p>
      ) : (
        <div className="space-y-3">
          {visible.map((collab, i) => (
            <motion.div
              key={collab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-start gap-4 p-4">
                <Link href={`/collabs/collab-details/${collab.id}`} className="min-w-0 flex-1">
                  <div className="font-medium text-neutral-900 dark:text-white">{collab.title}</div>
                  <p className="mt-1 line-clamp-2 text-sm text-neutral-500">{collab.description}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                    <span className="rounded-full bg-[#D4AF37]/10 px-2.5 py-1 text-[#a8862a]">{collab.type}</span>
                    {collab.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {collab.location}
                      </span>
                    )}
                    {collab.roles.length > 0 && (
                      <span className="flex items-center gap-1">
                        <Users size={12} /> {collab.roles.length} role{collab.roles.length > 1 ? 's' : ''} needed
                      </span>
                    )}
                  </div>
                </Link>
                {tab === 'PUBLISH' && (
                  <button
                    type="button"
                    onClick={() => handleDelete(collab.id)}
                    aria-label="Delete"
                    className="rounded-full border border-neutral-200 p-2 text-neutral-500 hover:border-neutral-900 dark:border-neutral-700">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {createOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={() => setCreateOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-2xl bg-white p-6 dark:bg-neutral-900">
            <h3 className="mb-3 text-lg font-semibold">Post a Collaboration</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Collaboration title"
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setCreateOpen(false)} className="rounded-full border border-neutral-300 px-5 py-2 text-sm">
                Cancel
              </button>
              <button type="button" onClick={handleCreate} className="rounded-full bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.03] active:scale-[0.96]">
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
