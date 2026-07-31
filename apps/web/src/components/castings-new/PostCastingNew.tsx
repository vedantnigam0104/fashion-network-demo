'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Check, Plus, X } from 'lucide-react';
import { castingNewService, type Casting, type CastingRole } from '@/src/services/castingNewService';

const STEPS = ['Project Details', 'Roles & Requirements', 'Settings', 'Preview & Post'];

const EMPTY_ROLE: Omit<CastingRole, 'id'> = {
  roleTitle: '',
  roleTitleType: 'Model',
  gender: 'Any',
  ageRangeFrom: 18,
  ageRangeTo: 35,
  roleDescription: '',
  roleSkillsGenres: [],
  languages: [{ language: 'English', proficiency: 'Fluent' }],
  fixedRate: '',
  estimatedTime: '',
  requiredMedia: '',
  ethnicity: 'Open',
  accentDialect: 'Any',
  nudity: 'None',
  otherBenefits: '',
  remoteOpportunity: false,
};

export default function PostCastingNew() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [publishing, setPublishing] = useState(false);

  // Step 1 -- Project Details
  const [projectTitle, setProjectTitle] = useState('');
  const [productionType, setProductionType] = useState('Runway Show');
  const [productionCompanyName, setProductionCompanyName] = useState('');
  const [location, setLocation] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [genresType, setGenresType] = useState<string[]>([]);
  const [genreInput, setGenreInput] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  // Step 2 -- Roles & Requirements
  const [roles, setRoles] = useState<Omit<CastingRole, 'id'>[]>([]);
  const [roleDraft, setRoleDraft] = useState({ ...EMPTY_ROLE });

  // Step 3 -- Settings
  const [compensationBudgetDetailsType, setCompensationBudgetDetailsType] = useState('Paid');
  const [unionMembershipStatus, setUnionMembershipStatus] = useState('Non-Union');
  const [remoteOpportunity, setRemoteOpportunity] = useState(false);
  const [visibility, setVisibility] = useState<'public' | 'invite'>('public');

  const addGenre = () => {
    const v = genreInput.trim();
    if (v && !genresType.includes(v)) setGenresType((prev) => [...prev, v]);
    setGenreInput('');
  };

  const addRole = () => {
    if (!roleDraft.roleTitle.trim()) {
      toast('Give the role a title first');
      return;
    }
    setRoles((prev) => [...prev, { ...roleDraft }]);
    setRoleDraft({ ...EMPTY_ROLE });
    toast('Role added');
  };

  const removeRole = (idx: number) => setRoles((prev) => prev.filter((_, i) => i !== idx));

  const canContinue =
    step === 0 ? projectTitle.trim() && productionCompanyName.trim() && location.trim() :
    step === 1 ? roles.length > 0 :
    true;

  const buildCasting = (isDraft: boolean): Casting => ({
    id: `local-${Date.now()}`,
    projectTitle,
    productionType,
    compensationBudgetDetailsType,
    unionMembershipStatus: [unionMembershipStatus],
    images: ['/images/castings/castings-banner.png'],
    genresType,
    projectDescription,
    productionCompanyName,
    companyLogo: '/images/business/portal-thumbnail.jpg',
    location,
    remoteOpportunity,
    listingPostDateStr: new Date().toISOString(),
    listingExpirationDateStr: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    isExpired: false,
    compensationDetails: '',
    roles: roles.map((r, i) => ({ ...r, id: `local-role-${Date.now()}-${i}` })),
    ...(isDraft ? { isDraft: true } : {}),
  } as Casting);

  const handleSaveDraft = () => {
    castingNewService.saveDraft(buildCasting(true));
    toast('Saved as draft');
    router.push('/castings/list');
  };

  const handlePublish = async () => {
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 700));
    castingNewService.publishCasting(buildCasting(false));
    setPublishing(false);
    toast('Casting published successfully');
    router.push('/castings/list');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Post a Casting</h1>

      <div className="mb-8 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${i <= step ? 'bg-[#D4AF37] text-neutral-900' : 'bg-neutral-100 text-neutral-400'}`}>
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`hidden text-xs sm:block ${i === step ? 'font-semibold text-neutral-900' : 'text-neutral-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="h-px flex-1 bg-neutral-200" />}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        {/* Step 1: Project Details */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-neutral-900">Add Project Details</h2>
            <Field label="Project Title *"><input value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} className={inputClass} /></Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Production Type">
                <select value={productionType} onChange={(e) => setProductionType(e.target.value)} className={inputClass}>
                  {['Runway Show', 'Editorial', 'Fitting', 'Content Production', 'Commercial'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Production Company Name *"><input value={productionCompanyName} onChange={(e) => setProductionCompanyName(e.target.value)} className={inputClass} /></Field>
            </div>
            <Field label="Location *"><input value={location} onChange={(e) => setLocation(e.target.value)} className={inputClass} /></Field>
            <Field label="Project Description">
              <textarea rows={4} value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} className={inputClass} />
            </Field>
            <Field label="Genres / Skills">
              <div className="flex gap-2">
                <input value={genreInput} onChange={(e) => setGenreInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addGenre())} className={inputClass} />
                <button type="button" onClick={addGenre} className="rounded-full border border-neutral-300 px-4 text-sm"><Plus size={14} /></button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {genresType.map((g) => (
                  <span key={g} className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs">{g}
                    <button type="button" onClick={() => setGenresType((p) => p.filter((x) => x !== g))}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </Field>
            <Field label="Contact Information (email)"><input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className={inputClass} /></Field>
          </div>
        )}

        {/* Step 2: Roles & Requirements */}
        {step === 1 && (
          <div>
            <h2 className="mb-1 text-lg font-semibold text-neutral-900">Add Job Roles For Your Project</h2>
            <p className="mb-4 text-xs text-neutral-400">(Add at least one role)</p>

            {roles.length > 0 && (
              <div className="mb-5 space-y-2">
                {roles.map((r, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-neutral-200 p-3 text-sm">
                    <span className="font-medium text-neutral-900">{r.roleTitle} <span className="font-normal text-neutral-400">— {r.roleTitleType}, {r.gender}, {r.ageRangeFrom}-{r.ageRangeTo}</span></span>
                    <button type="button" onClick={() => removeRole(i)} className="text-neutral-400 hover:text-neutral-900"><X size={15} /></button>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-4 rounded-xl border border-dashed border-neutral-300 p-4">
              <Field label="Role Title"><input value={roleDraft.roleTitle} onChange={(e) => setRoleDraft((p) => ({ ...p, roleTitle: e.target.value }))} className={inputClass} placeholder="e.g. Runway Model — Lead" /></Field>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Field label="Type"><input value={roleDraft.roleTitleType} onChange={(e) => setRoleDraft((p) => ({ ...p, roleTitleType: e.target.value }))} className={inputClass} /></Field>
                <Field label="Gender">
                  <select value={roleDraft.gender} onChange={(e) => setRoleDraft((p) => ({ ...p, gender: e.target.value }))} className={inputClass}>
                    {['Any', 'Female', 'Male'].map((g) => <option key={g}>{g}</option>)}
                  </select>
                </Field>
                <Field label="Age From"><input type="number" value={roleDraft.ageRangeFrom} onChange={(e) => setRoleDraft((p) => ({ ...p, ageRangeFrom: Number(e.target.value) }))} className={inputClass} /></Field>
                <Field label="Age To"><input type="number" value={roleDraft.ageRangeTo} onChange={(e) => setRoleDraft((p) => ({ ...p, ageRangeTo: Number(e.target.value) }))} className={inputClass} /></Field>
              </div>
              <Field label="Role Description"><textarea rows={3} value={roleDraft.roleDescription} onChange={(e) => setRoleDraft((p) => ({ ...p, roleDescription: e.target.value }))} className={inputClass} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Fixed Rate"><input value={roleDraft.fixedRate} onChange={(e) => setRoleDraft((p) => ({ ...p, fixedRate: e.target.value }))} className={inputClass} placeholder="e.g. $1,200/day" /></Field>
                <Field label="Estimated Time"><input value={roleDraft.estimatedTime} onChange={(e) => setRoleDraft((p) => ({ ...p, estimatedTime: e.target.value }))} className={inputClass} placeholder="e.g. 2 days" /></Field>
              </div>
              <button type="button" onClick={addRole} className="flex items-center gap-1.5 rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white hover:bg-neutral-800">
                <Plus size={14} /> Add Role
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Settings */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-neutral-900">Manage casting visibility settings</h2>
            <Field label="Compensation Type">
              <select value={compensationBudgetDetailsType} onChange={(e) => setCompensationBudgetDetailsType(e.target.value)} className={inputClass}>
                {['Paid', 'Unpaid', 'Trade'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Union Membership Status">
              <select value={unionMembershipStatus} onChange={(e) => setUnionMembershipStatus(e.target.value)} className={inputClass}>
                {['Union', 'Non-Union'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <label className="flex items-center gap-2 text-sm text-neutral-700">
              <input type="checkbox" checked={remoteOpportunity} onChange={(e) => setRemoteOpportunity(e.target.checked)} /> This is a remote opportunity
            </label>
            <Field label="Visibility">
              <div className="flex gap-2">
                {(['public', 'invite'] as const).map((v) => (
                  <button key={v} type="button" onClick={() => setVisibility(v)}
                    className={`rounded-full border px-4 py-2 text-sm capitalize ${visibility === v ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 text-neutral-600'}`}>
                    {v === 'public' ? 'Public' : 'Invite Only'}
                  </button>
                ))}
              </div>
            </Field>
          </div>
        )}

        {/* Step 4: Preview & Post */}
        {step === 3 && (
          <div>
            <h2 className="mb-4 text-lg font-semibold text-neutral-900">Preview</h2>
            <div className="rounded-xl border border-neutral-200 p-5">
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px]">{productionType}</span>
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px]">{compensationBudgetDetailsType}</span>
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px]">{unionMembershipStatus}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-neutral-900">{projectTitle || 'Untitled Casting'}</h3>
              <p className="text-sm text-neutral-500">{productionCompanyName} · {location}</p>
              <p className="mt-3 text-sm text-neutral-600">{projectDescription}</p>
              {genresType.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {genresType.map((g) => <span key={g} className="rounded-full bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] text-[#a8862a]">{g}</span>)}
                </div>
              )}
              <h4 className="mb-2 mt-5 text-sm font-semibold text-neutral-900">Associated Job Roles</h4>
              <div className="space-y-2">
                {roles.map((r, i) => (
                  <div key={i} className="rounded-lg bg-neutral-50 p-3 text-sm">
                    <span className="font-medium text-neutral-900">{r.roleTitle}</span>
                    <span className="text-neutral-400"> — {r.roleTitleType}, {r.gender}, {r.ageRangeFrom}-{r.ageRangeTo} · {r.fixedRate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={() => (step === 0 ? router.back() : setStep((s) => s - 1))} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">
            {step === 0 ? 'Cancel' : 'Back'}
          </button>
          <div className="flex gap-2">
            {step === STEPS.length - 1 && (
              <button type="button" onClick={handleSaveDraft} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Save as Draft</button>
            )}
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={() => setStep((s) => s + 1)} disabled={!canContinue}
                className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-40 disabled:hover:scale-100">
                Continue
              </button>
            ) : (
              <button type="button" onClick={handlePublish} disabled={publishing}
                className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-60">
                {publishing ? 'Publishing…' : 'Publish Casting'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-neutral-700">{label}</label>
      {children}
    </div>
  );
}
