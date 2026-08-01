'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { X } from 'lucide-react';

const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EditContactDetailsModal({
  email,
  phoneNumber,
  website,
  onClose,
  onSave,
}: {
  email: string;
  phoneNumber: string;
  website: string;
  onClose: () => void;
  onSave: (email: string, phoneNumber: string, website: string) => void;
}) {
  const [emailVal, setEmailVal] = useState(email);
  const [phone, setPhone] = useState(phoneNumber);
  const [site, setSite] = useState(website);

  const handleSave = () => {
    if (!emailVal.trim() || !EMAIL_RE.test(emailVal.trim())) {
      toast('Please enter a valid email address.');
      return;
    }
    if (phone && !/^[0-9()+\-\s]{7,15}$/.test(phone)) {
      toast('Phone number should be in numbers only.');
      return;
    }
    onSave(emailVal.trim(), phone.trim(), site.trim());
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Edit Contact Details</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Email *</label>
            <input value={emailVal} onChange={(e) => setEmailVal(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={15} placeholder="(987) 654-321" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Website</label>
            <input value={site} onChange={(e) => setSite(e.target.value)} placeholder="Enter website here" className={inputClass} />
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
