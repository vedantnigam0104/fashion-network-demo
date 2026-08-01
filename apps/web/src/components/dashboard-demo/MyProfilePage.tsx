'use client';

/**
 * Rebuilt to match Angular's real profile module structure, which was
 * significantly richer than the previous single-page version:
 * PublicProfileComponent's sidebar widgets (Basic Details, Work
 * Preferences, Appearance, Body Measurements) on the main Profile tab,
 * a full Work Credits tab (UserBioComponent -- education/employment,
 * achievements, and a real credits list with add/edit), plus the
 * existing Portfolio tab. Angular's Jobs/Contact Details/Bucket
 * List/Public View sub-routes were confirmed commented out (dead) in
 * the real routing module, so they were intentionally not rebuilt.
 */

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { Camera, MapPin, Pencil, Plus, X } from 'lucide-react';
import { myProfileService, getMonthName, type MyProfile, type WorkCredit, type PendingCredit } from '@/src/services/myProfileService';
import { profileService, type CreatorProfile } from '@/src/services/profileService';
import GiveCreditModal from './GiveCreditModal';
import NetworkTab from './NetworkTab';
import PictureUploadModal from './PictureUploadModal';
import {
  BasicDetailsWidget,
  WorkPreferencesWidget,
  AppearanceWidget,
  BodyMeasurementsWidget,
  EducationEmploymentWidget,
  AchievementsWidget,
} from './ProfileWidgets';

type Tab = 'profile' | 'credits' | 'network' | 'portfolio';

export default function MyProfilePage() {
  const [profile, setProfile] = useState<MyProfile | null>(null);
  const [portfolio, setPortfolio] = useState<CreatorProfile['portfolio']>([]);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [creditModalOpen, setCreditModalOpen] = useState<{ open: boolean; index: number | null }>({ open: false, index: null });
  const [giveCreditOpen, setGiveCreditOpen] = useState(false);
  const [uploadTarget, setUploadTarget] = useState<'cover' | 'avatar' | null>(null);
  const [tab, setTab] = useState<Tab>('profile');

  useEffect(() => {
    Promise.all([
      myProfileService.getProfile(),
      profileService.getProfileById('u1'),
    ]).then(([p, sample]) => {
      setProfile(p);
      setPortfolio(sample?.portfolio ?? []);
      setLoading(false);
    });
  }, []);

  const updateProfile = async (updated: MyProfile) => {
    const saved = await myProfileService.saveProfile(updated);
    setProfile(saved);
  };

  const handleVerifyCredit = (id: string, status: 'verified' | 'declined') => {
    if (!profile) return;
    const pending = profile.pendingCredits.find((p) => p.id === id);
    const nextPending = profile.pendingCredits.map((p) => (p.id === id ? { ...p, status } : p));
    let nextCredits = profile.credits;
    if (status === 'verified' && pending) {
      nextCredits = [
        { id: `local-credit-${Date.now()}`, role: pending.role, projectName: pending.projectName, startMonth: 1, startYear: new Date().getFullYear(), endMonth: null, endYear: null, present: true, projectUrl: '', description: '' },
        ...profile.credits,
      ];
    }
    updateProfile({ ...profile, pendingCredits: nextPending, credits: nextCredits });
    toast(status === 'verified' ? 'Credit verified and added to your Work Credits' : 'Credit declined');
  };

  const handleGiveCreditSubmit = (projectName: string, credits: { name: string; creditType: string }[]) => {
    if (!profile) return;
    const outgoing: PendingCredit[] = credits.map((c, i) => ({
      id: `local-pending-${Date.now()}-${i}`,
      direction: 'outgoing',
      status: 'pending',
      projectName,
      role: c.creditType,
      personId: `mock-${i}`,
      personName: c.name,
      personAvatar: '/images/about-us/about-us-2.jpg',
    }));
    updateProfile({ ...profile, pendingCredits: [...outgoing, ...profile.pendingCredits] });
    setGiveCreditOpen(false);
    toast(`Verification requested from ${credits.length} collaborator${credits.length > 1 ? 's' : ''}`);
  };

  const handleCreateNetwork = (name: string, type: string, visibility: string) => {
    if (!profile) return;
    updateProfile({
      ...profile,
      networks: [...profile.networks, { id: `local-net-${Date.now()}`, name, type, visibility, locations: 0, averageCredits: '--', members: [] }],
    });
    toast('Network created');
  };

  const handleRemoveNetworkMember = (networkId: string, memberId: string) => {
    if (!profile) return;
    updateProfile({
      ...profile,
      networks: profile.networks.map((n) => (n.id === networkId ? { ...n, members: n.members.filter((m) => m.id !== memberId) } : n)),
    });
    toast('Member removed from network');
  };

  if (loading || !profile) {
    return (
      <div className="mx-auto max-w-5xl animate-pulse px-4 py-8">
        <div className="h-64 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-48 overflow-hidden bg-neutral-200 md:h-64">
        <Image src={profile.cover} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <button
          type="button"
          onClick={() => setUploadTarget('cover')}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-black/70">
          <Camera size={14} /> Edit Cover
        </button>
      </div>

      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="relative -mt-14 flex flex-col gap-4 md:-mt-16 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end">
            <div className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-white md:h-28 md:w-28">
              <Image src={profile.avatar} alt={profile.name} fill className="object-cover" />
              <button
                type="button"
                onClick={() => setUploadTarget('avatar')}
                aria-label="Edit profile photo"
                className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Camera size={18} />
              </button>
            </div>
            <div className="pb-2">
              <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">{profile.name}</h1>
              <p className="text-sm text-neutral-500">{profile.title}</p>
              <div className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                <MapPin size={14} /> {profile.location}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditOpen(true)}
            className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
            <Pencil size={15} /> Edit Profile
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl border border-neutral-200">
          {[
            { label: 'Projects', value: portfolio.length },
            { label: 'Followers', value: profile.followers },
            { label: 'Following', value: profile.following },
          ].map((s) => (
            <div key={s.label} className="py-4 text-center">
              <div className="text-lg font-semibold text-neutral-900">{s.value.toLocaleString()}</div>
              <div className="text-xs text-neutral-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs -- matches Angular's real Profile / Work Credits routes, plus Portfolio */}
        <div className="sticky top-[57px] z-30 mt-6 flex gap-1 border-b border-neutral-200 bg-white/95">
          {[
            { key: 'profile' as const, label: 'Profile' },
            { key: 'credits' as const, label: 'Work Credits' },
            { key: 'network' as const, label: 'Network' },
            { key: 'portfolio' as const, label: 'Portfolio' },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                tab === t.key ? 'border-[#D4AF37] text-neutral-900' : 'border-transparent text-neutral-500'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-[260px_1fr]">
            <div className="space-y-4">
              <BasicDetailsWidget profile={profile} onEdit={() => setEditOpen(true)} />
              <WorkPreferencesWidget profile={profile} onEdit={() => setEditOpen(true)} />
              <AppearanceWidget profile={profile} onEdit={() => setEditOpen(true)} />
              <BodyMeasurementsWidget profile={profile} onEdit={() => setEditOpen(true)} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">{profile.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-700">{profile.about}</p>
              <div className="mt-5">
                <div className="mb-2 text-sm font-semibold text-neutral-900">Skills</div>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((s) => (
                    <span key={s} className="rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-600">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'credits' && (
          <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-[260px_1fr]">
            <div className="space-y-4">
              <EducationEmploymentWidget profile={profile} onEdit={() => setEditOpen(true)} />
              <AchievementsWidget profile={profile} onEdit={() => setEditOpen(true)} />
            </div>
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-neutral-900">Work Credits</h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setGiveCreditOpen(true)}
                    className="rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
                    Give Credit
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreditModalOpen({ open: true, index: null })}
                    className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-900">
                    New Credit
                  </button>
                </div>
              </div>

              {profile.pendingCredits.filter((p) => p.status === 'pending').length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-2 text-sm font-semibold text-neutral-900">Pending Verification</h3>
                  <div className="space-y-2">
                    {profile.pendingCredits.filter((p) => p.status === 'pending').map((pc) => (
                      <div key={pc.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/5 p-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                            <Image src={pc.personAvatar} alt={pc.personName} fill className="object-cover" />
                          </div>
                          <div className="min-w-0 text-sm">
                            {pc.direction === 'incoming' ? (
                              <p className="text-neutral-700"><span className="font-semibold text-neutral-900">{pc.personName}</span> credited you as <span className="font-medium">{pc.role}</span> on &apos;{pc.projectName}&apos;</p>
                            ) : (
                              <p className="text-neutral-700">Waiting on <span className="font-semibold text-neutral-900">{pc.personName}</span> to verify your <span className="font-medium">{pc.role}</span> credit on &apos;{pc.projectName}&apos;</p>
                            )}
                          </div>
                        </div>
                        {pc.direction === 'incoming' && (
                          <div className="flex shrink-0 gap-2">
                            <button type="button" onClick={() => handleVerifyCredit(pc.id, 'verified')} className="rounded-full bg-[#D4AF37] px-3 py-1.5 text-xs font-medium text-neutral-900 hover:bg-[#c4a030]">Verify</button>
                            <button type="button" onClick={() => handleVerifyCredit(pc.id, 'declined')} className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium hover:border-neutral-900">Decline</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {profile.credits.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center">
                  <h3 className="font-semibold text-neutral-900">Start adding your work credits</h3>
                  <p className="mt-1 text-sm text-neutral-500">List the work you&apos;ve done and get visibility for future projects.</p>
                  <button
                    type="button"
                    onClick={() => setCreditModalOpen({ open: true, index: null })}
                    className="mt-4 rounded-full bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
                    New Work Credit
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {profile.credits.map((credit, i) => (
                    <div key={credit.id} className="rounded-2xl border border-neutral-200 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-neutral-400">Role</p>
                          <p className="text-sm font-semibold text-neutral-900">{credit.role}</p>
                          <h3 className="mt-2 text-lg font-semibold text-neutral-900">{credit.projectName}</h3>
                          <p className="text-sm text-neutral-500">
                            {getMonthName(credit.startMonth)} {credit.startYear} to{' '}
                            {credit.present ? 'Present' : `${getMonthName(credit.endMonth ?? 1)} ${credit.endYear}`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCreditModalOpen({ open: true, index: i })}
                          aria-label="Edit credit"
                          className="shrink-0 rounded-full border border-neutral-200 p-2 text-neutral-500 hover:border-neutral-900">
                          <Pencil size={14} />
                        </button>
                      </div>
                      {credit.projectUrl && (
                        <div className="mt-3 text-sm">
                          <p className="text-xs text-neutral-400">Project URL</p>
                          <a href={credit.projectUrl} target="_blank" rel="noreferrer" className="text-neutral-900 underline">{credit.projectUrl}</a>
                        </div>
                      )}
                      {credit.description && (
                        <div className="mt-3 text-sm">
                          <p className="text-xs text-neutral-400">Project Description</p>
                          <p className="text-neutral-700">{credit.description}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'network' && (
          <NetworkTab
            networks={profile.networks}
            onCreateNetwork={handleCreateNetwork}
            onRemoveMember={handleRemoveNetworkMember}
          />
        )}

        {tab === 'portfolio' && (
          portfolio.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500">No portfolio items yet.</p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 pb-16 sm:grid-cols-3">
              <Link
                href="/portfolio/create_album"
                className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-neutral-300 text-neutral-400 transition-colors hover:border-[#D4AF37] hover:text-[#a8862a]">
                <Plus size={24} />
                <span className="text-xs font-medium">Add Project</span>
              </Link>
              {portfolio.map((item) => (
                <div key={item.id} className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="text-xs font-medium text-white">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {editOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSave={(updated) => {
            updateProfile(updated);
            setEditOpen(false);
            toast('Profile updated');
          }}
        />
      )}

      {creditModalOpen.open && (
        <WorkCreditModal
          credit={creditModalOpen.index !== null ? profile.credits[creditModalOpen.index] : null}
          onClose={() => setCreditModalOpen({ open: false, index: null })}
          onSave={(credit) => {
            const nextCredits = [...profile.credits];
            if (creditModalOpen.index !== null) {
              nextCredits[creditModalOpen.index] = credit;
            } else {
              nextCredits.unshift(credit);
            }
            updateProfile({ ...profile, credits: nextCredits });
            setCreditModalOpen({ open: false, index: null });
            toast(creditModalOpen.index !== null ? 'Credit updated' : 'Credit added');
          }}
        />
      )}

      {giveCreditOpen && (
        <GiveCreditModal
          projectOptions={profile.credits.map((c) => c.projectName)}
          onClose={() => setGiveCreditOpen(false)}
          onSubmit={handleGiveCreditSubmit}
        />
      )}

      {uploadTarget && (
        <PictureUploadModal
          title={uploadTarget === 'cover' ? 'Cover Photo' : 'Profile Photo'}
          aspect={uploadTarget === 'cover' ? 'wide' : 'square'}
          onClose={() => setUploadTarget(null)}
          onApply={(url) => {
            updateProfile({ ...profile, [uploadTarget === 'cover' ? 'cover' : 'avatar']: url });
            setUploadTarget(null);
          }}
        />
      )}
    </div>
  );
}

function EditProfileModal({
  profile,
  onClose,
  onSave,
}: {
  profile: MyProfile;
  onClose: () => void;
  onSave: (p: MyProfile) => void;
}) {
  const [form, setForm] = useState(profile);
  const [skillInput, setSkillInput] = useState('');
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof MyProfile>(key: K, value: MyProfile[K]) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 300));
    setSaving(false);
    onSave(form);
  };

  const addSkill = () => {
    const v = skillInput.trim();
    if (v && !form.skills.includes(v)) set('skills', [...form.skills, v]);
    setSkillInput('');
  };

  const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Edit Profile</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="mb-1 block text-xs font-medium text-neutral-700">Name</label><input value={form.name} onChange={(e) => set('name', e.target.value)} className={inputClass} /></div>
            <div><label className="mb-1 block text-xs font-medium text-neutral-700">Title</label><input value={form.title} onChange={(e) => set('title', e.target.value)} className={inputClass} /></div>
          </div>
          <div><label className="mb-1 block text-xs font-medium text-neutral-700">Location</label><input value={form.location} onChange={(e) => set('location', e.target.value)} className={inputClass} /></div>
          <div><label className="mb-1 block text-xs font-medium text-neutral-700">About</label><textarea rows={3} value={form.about} onChange={(e) => set('about', e.target.value)} className={inputClass} /></div>

          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-700">Skills</label>
            <div className="flex gap-2">
              <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())} className={inputClass} />
              <button type="button" onClick={addSkill} className="rounded-full border border-neutral-300 px-4 text-sm">Add</button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {form.skills.map((s) => (
                <span key={s} className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs">
                  {s}
                  <button type="button" onClick={() => set('skills', form.skills.filter((x) => x !== s))}><X size={12} /></button>
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-neutral-100 pt-4">
            <h3 className="mb-2 text-sm font-semibold text-neutral-900">Basic Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Gender</label><input value={form.gender} onChange={(e) => set('gender', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Age</label><input type="number" value={form.age} onChange={(e) => set('age', Number(e.target.value))} className={inputClass} /></div>
            </div>
          </div>

          <div className="border-t border-neutral-100 pt-4">
            <h3 className="mb-2 text-sm font-semibold text-neutral-900">Appearance</h3>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Height</label><input value={form.height} onChange={(e) => set('height', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Build</label><input value={form.build} onChange={(e) => set('build', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Hair Color</label><input value={form.hairColor} onChange={(e) => set('hairColor', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Eye Color</label><input value={form.eyeColor} onChange={(e) => set('eyeColor', e.target.value)} className={inputClass} /></div>
            </div>
          </div>

          <div className="border-t border-neutral-100 pt-4">
            <h3 className="mb-2 text-sm font-semibold text-neutral-900">Body Measurements</h3>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Bust</label><input value={form.bust} onChange={(e) => set('bust', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Waist</label><input value={form.waist} onChange={(e) => set('waist', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Hips</label><input value={form.hips} onChange={(e) => set('hips', e.target.value)} className={inputClass} /></div>
              <div><label className="mb-1 block text-xs font-medium text-neutral-700">Shoe Size</label><input value={form.shoeSize} onChange={(e) => set('shoeSize', e.target.value)} className={inputClass} /></div>
            </div>
          </div>
        </div>
        <button type="button" onClick={handleSave} disabled={saving} className="mt-6 w-full rounded-full bg-[#D4AF37] py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030] disabled:opacity-60">
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}

function WorkCreditModal({
  credit,
  onClose,
  onSave,
}: {
  credit: WorkCredit | null;
  onClose: () => void;
  onSave: (c: WorkCredit) => void;
}) {
  const [form, setForm] = useState<WorkCredit>(
    credit ?? {
      id: `local-credit-${Date.now()}`,
      role: '',
      projectName: '',
      startMonth: 1,
      startYear: new Date().getFullYear(),
      endMonth: 1,
      endYear: new Date().getFullYear(),
      present: false,
      projectUrl: '',
      description: '',
    },
  );

  const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

  const handleSubmit = () => {
    if (!form.role.trim() || !form.projectName.trim()) {
      toast('Please fill in the role and project name.');
      return;
    }
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{credit ? 'Edit Credit' : 'New Work Credit'}</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>
        <div className="space-y-3">
          <div><label className="mb-1 block text-xs font-medium text-neutral-700">Role</label><input value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))} className={inputClass} /></div>
          <div><label className="mb-1 block text-xs font-medium text-neutral-700">Project Name</label><input value={form.projectName} onChange={(e) => setForm((p) => ({ ...p, projectName: e.target.value }))} className={inputClass} /></div>
          <div><label className="mb-1 block text-xs font-medium text-neutral-700">Project URL</label><input value={form.projectUrl} onChange={(e) => setForm((p) => ({ ...p, projectUrl: e.target.value }))} className={inputClass} /></div>
          <div><label className="mb-1 block text-xs font-medium text-neutral-700">Description</label><textarea rows={3} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className={inputClass} /></div>
          <label className="flex items-center gap-2 text-sm text-neutral-700">
            <input type="checkbox" checked={form.present} onChange={(e) => setForm((p) => ({ ...p, present: e.target.checked }))} /> I currently work on this
          </label>
        </div>
        <button type="button" onClick={handleSubmit} className="mt-5 w-full rounded-full bg-[#D4AF37] py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
          Save Credit
        </button>
      </div>
    </div>
  );
}
