'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { X } from 'lucide-react';

const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

export default function EditPortalInfoModal({
  companyTagline,
  companyDesc,
  onClose,
  onSave,
}: {
  companyTagline: string;
  companyDesc: string;
  onClose: () => void;
  onSave: (tagline: string, desc: string) => void;
}) {
  const [tagline, setTagline] = useState(companyTagline);
  const [desc, setDesc] = useState(companyDesc);

  const handleSave = () => {
    if (!tagline.trim() || !desc.trim()) {
      toast('Tagline and Business Description are required.');
      return;
    }
    onSave(tagline.trim(), desc.trim());
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Edit Portal Info</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Tagline *</label>
            <textarea value={tagline} onChange={(e) => setTagline(e.target.value)} rows={2} placeholder="Add tagline here..." className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Business Description *</label>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} placeholder="Add description here..." className={inputClass} />
          </div>
        </div>

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          <button type="button" onClick={handleSave} className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">Save</button>
        </div>
      </div>
    </div>
  );
}
