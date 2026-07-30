'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function DemoCreateEvent() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', date: '', location: '', description: '' });
  const [publishing, setPublishing] = useState(false);

  const handlePublish = async () => {
    if (!form.name.trim() || !form.date || !form.location.trim()) {
      toast('Please fill in the required fields.');
      return;
    }
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 600));
    setPublishing(false);
    toast('Event published successfully');
    router.push('/events');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">Create Event</h1>

      <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Event Name *
          </label>
          <input
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Date *
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Location *
            </label>
            <input
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Description
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium dark:border-neutral-700">
            Cancel
          </button>
          <button
            type="button"
            onClick={handlePublish}
            disabled={publishing}
            className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-60 disabled:hover:scale-100">
            {publishing ? 'Publishing…' : 'Publish Event'}
          </button>
        </div>
      </div>
    </div>
  );
}
