'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { toast } from 'sonner';
import { Search, Plus, X, UserPlus } from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  title: string;
}

interface AddedCredit {
  collaborator: Collaborator;
  creditType: string;
}

const CREDIT_ROLE_SUGGESTIONS = ['Director', 'Cameraman', 'Director of Photography', 'Stylist', 'Hair & Makeup', 'Model', 'Photographer', 'Editor'];

const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

/**
 * Matches Angular's give-credit.component.html: select a project, search
 * and add collaborators each with their own credit role, review as
 * "Credit Reels" cards, then "Request Verification" -- which in this
 * mock world adds a pending, awaiting-their-verification credit to each
 * added collaborator (simulated locally, since there's no second real
 * account to actually notify).
 */
export default function GiveCreditModal({
  projectOptions,
  onClose,
  onSubmit,
}: {
  projectOptions: string[];
  onClose: () => void;
  onSubmit: (projectName: string, credits: { name: string; creditType: string }[]) => void;
}) {
  const [projectName, setProjectName] = useState(projectOptions[0] ?? '');
  const [customProject, setCustomProject] = useState('');
  const [people, setPeople] = useState<Collaborator[]>([]);
  const [search, setSearch] = useState('');
  const [creditType, setCreditType] = useState('');
  const [selectedCollaborator, setSelectedCollaborator] = useState<Collaborator | null>(null);
  const [addedCredits, setAddedCredits] = useState<AddedCredit[]>([]);

  useEffect(() => {
    fetch('/assets/json/creator-profiles.json')
      .then((r) => r.json())
      .then((data) => {
        const list = Object.values(data as Record<string, any>)
          .filter((p: any) => p.id !== 'demo-user')
          .map((p: any) => ({ id: p.id, name: p.name, avatar: p.avatar, title: p.title }));
        setPeople(list);
      });
  }, []);

  const filteredPeople = search.trim()
    ? people.filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    : [];

  const handleAddCredit = () => {
    if (!selectedCollaborator || !creditType.trim()) {
      toast('Select a collaborator and enter a credit role.');
      return;
    }
    setAddedCredits((prev) => [...prev, { collaborator: selectedCollaborator, creditType: creditType.trim() }]);
    setSelectedCollaborator(null);
    setSearch('');
    setCreditType('');
  };

  const removeCredit = (idx: number) => setAddedCredits((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = () => {
    const finalProject = projectName === '__custom__' ? customProject.trim() : projectName;
    if (!finalProject) {
      toast('Select or enter a project.');
      return;
    }
    if (addedCredits.length === 0) {
      toast('Add at least one collaborator to credit.');
      return;
    }
    onSubmit(finalProject, addedCredits.map((c) => ({ name: c.collaborator.name, creditType: c.creditType })));
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Give Credit</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>

        <div className="mb-5">
          <label className="mb-1 block text-sm font-medium text-neutral-700">Select Project *</label>
          <select value={projectName} onChange={(e) => setProjectName(e.target.value)} className={inputClass}>
            {projectOptions.map((p) => <option key={p} value={p}>{p}</option>)}
            <option value="__custom__">Other project…</option>
          </select>
          {projectName === '__custom__' && (
            <input value={customProject} onChange={(e) => setCustomProject(e.target.value)} placeholder="Project name" className={`${inputClass} mt-2`} />
          )}
        </div>

        <div className="border-t border-neutral-100 pt-4">
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">Give Credits *</h3>

          <div className="relative mb-3">
            <label className="mb-1 block text-xs font-medium text-neutral-700">Collaborator</label>
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                value={selectedCollaborator ? selectedCollaborator.name : search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedCollaborator(null);
                }}
                placeholder="Search by name..."
                className={`${inputClass} pl-9`}
              />
            </div>
            {filteredPeople.length > 0 && !selectedCollaborator && (
              <div className="absolute z-10 mt-1 w-full rounded-xl border border-neutral-200 bg-white shadow-lg">
                {filteredPeople.slice(0, 5).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { setSelectedCollaborator(p); setSearch(''); }}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm hover:bg-neutral-50">
                    <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                      <Image src={p.avatar} alt={p.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-neutral-900">{p.name}</p>
                      <p className="truncate text-xs text-neutral-400">{p.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label className="mb-1 block text-xs font-medium text-neutral-700">Credit *</label>
            <input
              value={creditType}
              onChange={(e) => setCreditType(e.target.value)}
              list="credit-role-suggestions"
              placeholder="e.g. Cameraman, Director, Model..."
              className={inputClass}
            />
            <datalist id="credit-role-suggestions">
              {CREDIT_ROLE_SUGGESTIONS.map((r) => <option key={r} value={r} />)}
            </datalist>
          </div>

          <button
            type="button"
            onClick={handleAddCredit}
            className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-200">
            <Plus size={14} /> Credit Collaborator
          </button>
        </div>

        {addedCredits.length > 0 && (
          <div className="mt-5 border-t border-neutral-100 pt-4">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Credit Reels</h3>
            <div className="grid grid-cols-2 gap-3">
              {addedCredits.map((c, i) => (
                <div key={i} className="relative rounded-xl border border-neutral-200 p-3">
                  <button type="button" onClick={() => removeCredit(i)} className="absolute right-2 top-2 text-neutral-300 hover:text-neutral-900">
                    <X size={14} />
                  </button>
                  <div className="flex items-center gap-2">
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                      <Image src={c.collaborator.avatar} alt={c.collaborator.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-neutral-900">{c.collaborator.name}</p>
                      <p className="truncate text-xs text-[#a8862a]">{c.creditType}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          <button type="button" onClick={handleSubmit} className="flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
            <UserPlus size={15} /> Request Verification
          </button>
        </div>
      </div>
    </div>
  );
}
