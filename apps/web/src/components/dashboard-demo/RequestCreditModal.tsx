'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { X } from 'lucide-react';

const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

/**
 * Matches Angular's request-credit.component.html exactly: two fields
 * (did you contribute, what was your role), used when viewing another
 * creator's profile and asking them to credit you for a shared
 * project.
 */
export default function RequestCreditModal({
  projectName,
  personName,
  onClose,
  onSubmit,
}: {
  projectName: string;
  personName: string;
  onClose: () => void;
  onSubmit: (role: string) => void;
}) {
  const [contributed, setContributed] = useState<'yes' | 'no' | ''>('');
  const [role, setRole] = useState('');

  const handleSubmit = () => {
    if (!contributed) {
      toast('Please answer whether you contributed to this project.');
      return;
    }
    if (contributed === 'no') {
      toast("You can only request credit for projects you contributed to.");
      return;
    }
    if (!role.trim()) {
      toast('Please enter your role on this project.');
      return;
    }
    onSubmit(role.trim());
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Request Credit</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>

        <p className="mb-4 text-xs text-neutral-500">Requesting from {personName}</p>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-neutral-700">
            Did you contribute to this project — &apos;{projectName}&apos;? *
          </label>
          <div className="flex gap-4">
            {(['yes', 'no'] as const).map((v) => (
              <label key={v} className="flex items-center gap-1.5 text-sm text-neutral-700">
                <input type="radio" name="contributed" checked={contributed === v} onChange={() => setContributed(v)} /> {v === 'yes' ? 'Yes' : 'No'}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">What was your contribution to this project? *</label>
          <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Select your role title" className={inputClass} />
        </div>

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          <button type="button" onClick={handleSubmit} className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
            Request Credit
          </button>
        </div>
      </div>
    </div>
  );
}
