// FILE: src/components/events/EventCardMenu.tsx
'use client';

import React, { useState } from 'react';
import { MoreVertical, Copy, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function EventCardMenu({ eventId }: { eventId?: number }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const copyUrl = async () => {
    try {
      const url = `${window.location.origin}/event-details/${eventId}`;
      await navigator.clipboard.writeText(url);
      // use toast if available, else fallback
      // if (typeof toast === 'function') toast.success('Copied URL to clipboard');
      // else alert('Copied URL to clipboard');
      setOpen(false);
    } catch {
      // if (typeof toast === 'function') toast.error('Unable to copy');
      // else alert('Unable to copy');
    }
  };

  const onDelete = () => {
    // static for now - no API call
    // You wanted delete to be immediate (no confirm) in earlier messages; but here we'll show static placeholder.
    // Implement actual deletion via mutation when ready.
    // if (typeof toast === 'function') {
    //   toast.info('Delete action — implement API');
    // } else alert('Delete action — implement API');
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="rounded p-2 hover:bg-white/5"
        aria-label="menu">
        <MoreVertical size={18} />
      </button>

      {open && (
        <div className="absolute right-0 top-10 z-30 w-44 rounded border bg-[#111] p-2 shadow-lg">
          <button
            onClick={copyUrl}
            className="hover:bg-white/2 flex w-full items-center gap-2 rounded px-3 py-2 text-sm">
            <Copy size={14} /> Copy URL
          </button>

          <button
            onClick={() => onDelete()}
            className="hover:bg-white/2 mt-1 flex w-full items-center gap-2 rounded px-3 py-2 text-sm text-destructive">
            <Trash2 size={14} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
