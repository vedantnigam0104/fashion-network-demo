'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import Link from 'next/link';
import { Plus } from 'lucide-react';

const MOCK_LISTS = [
  { id: 'list1', title: 'Shoot Inspiration', description: 'Reference shots for the Spring campaign', items: 12 },
  { id: 'list2', title: 'Vendors to Contact', description: 'Shortlisted photographers and stylists', items: 5 },
];

export default function DemoSavedLists() {
  const [lists, setLists] = useState(MOCK_LISTS);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');

  const handleCreate = () => {
    if (!title.trim()) return;
    setLists((prev) => [{ id: `local-${Date.now()}`, title: title.trim(), description: '', items: 0 }, ...prev]);
    setTitle('');
    setOpen(false);
    toast('List created');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Saved Lists</h1>
        <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030] hover:scale-[1.02] active:scale-[0.97]">
          <Plus className="h-4 w-4" /> New List
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {lists.map((list) => (
          <Link key={list.id} href={`/saved-lists/${list.id}`} className="rounded-2xl border border-neutral-200 bg-white p-4 hover:shadow-md">
            <div className="font-medium text-neutral-900">{list.title}</div>
            {list.description && <div className="mt-1 truncate text-sm text-neutral-500">{list.description}</div>}
            <div className="mt-2 text-xs text-neutral-400">{list.items} items</div>
          </Link>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={() => setOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-2xl bg-white p-6">
            <h3 className="mb-3 text-lg font-semibold">New List</h3>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="List title" className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20" />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-neutral-300 px-5 py-2 text-sm">Cancel</button>
              <button type="button" onClick={handleCreate} className="rounded-full bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-neutral-900">Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
