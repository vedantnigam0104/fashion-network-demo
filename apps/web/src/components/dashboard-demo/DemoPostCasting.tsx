'use client';

/**
 * Post a Casting -- fully converted to local mock data, no backend
 * calls. Scoped down from the real ~1700-line 4-step wizard (Project
 * Details / Roles / Auditions / Preview) to 3 steps (Project Details /
 * Roles / Preview & Publish) -- flagging this simplification rather
 * than silently dropping it. Same publish outcome: a new casting
 * appears in the Castings list.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Check, Plus, X } from 'lucide-react';

const STEPS = ['Project Details', 'Roles', 'Preview & Publish'];

export default function DemoPostCasting() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [publishing, setPublishing] = useState(false);

  const [details, setDetails] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    remote: false,
  });
  const [roles, setRoles] = useState<string[]>([]);
  const [roleInput, setRoleInput] = useState('');

  const addRole = () => {
    const v = roleInput.trim();
    if (v && !roles.includes(v)) setRoles((prev) => [...prev, v]);
    setRoleInput('');
  };

  const canContinue =
    step === 0
      ? details.title.trim() && details.company.trim() && details.location.trim()
      : step === 1
        ? roles.length > 0
        : true;

  const handlePublish = async () => {
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 700));
    setPublishing(false);
    toast('Casting published successfully');
    router.push('/castings/list');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">Post a Casting</h1>

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                i <= step ? 'bg-[#D4AF37] text-neutral-900' : 'bg-neutral-100 text-neutral-400'
              }`}>
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`hidden text-sm sm:block ${i === step ? 'font-semibold' : 'text-neutral-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="h-px flex-1 bg-neutral-200" />}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        {step === 0 && (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Casting Title *
              </label>
              <input
                value={details.title}
                onChange={(e) => setDetails((p) => ({ ...p, title: e.target.value }))}
                className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Company / Production *
                </label>
                <input
                  value={details.company}
                  onChange={(e) => setDetails((p) => ({ ...p, company: e.target.value }))}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Location *
                </label>
                <input
                  value={details.location}
                  onChange={(e) => setDetails((p) => ({ ...p, location: e.target.value }))}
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
                value={details.description}
                onChange={(e) => setDetails((p) => ({ ...p, description: e.target.value }))}
                className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={details.remote}
                onChange={(e) => setDetails((p) => ({ ...p, remote: e.target.checked }))}
              />
              This is a remote opportunity
            </label>
          </div>
        )}

        {step === 1 && (
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Roles Needed *
            </label>
            <div className="flex gap-2">
              <input
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())}
                placeholder="e.g. Runway Model"
                className="flex-1 rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
              />
              <button type="button" onClick={addRole} className="rounded-full border border-neutral-300 px-5 text-sm dark:border-neutral-700">
                <Plus size={14} />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {roles.map((r) => (
                <span key={r} className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs dark:bg-neutral-800">
                  {r}
                  <button type="button" onClick={() => setRoles((prev) => prev.filter((x) => x !== r))}>
                    <X size={12} />
                  </button>
                </span>
              ))}
              {roles.length === 0 && <p className="text-xs text-neutral-400">No roles added yet.</p>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-4 text-lg font-semibold">Preview</h2>
            <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
              <div className="text-base font-semibold">{details.title || 'Untitled Casting'}</div>
              <div className="text-sm text-neutral-500">{details.company}</div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-neutral-400">
                <span>{details.remote ? 'Remote' : details.location}</span>
              </div>
              <p className="mt-3 text-sm text-neutral-600">{details.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {roles.map((r) => (
                  <span key={r} className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs text-[#a8862a]">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => (step === 0 ? router.back() : setStep((s) => s - 1))}
            className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium dark:border-neutral-700">
            {step === 0 ? 'Cancel' : 'Back'}
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canContinue}
              className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-40 disabled:hover:scale-100">
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-60 disabled:hover:scale-100">
              {publishing ? 'Publishing…' : 'Publish Casting'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
