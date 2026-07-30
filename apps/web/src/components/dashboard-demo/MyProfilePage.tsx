'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { Camera, MapPin, Pencil, Plus, X } from 'lucide-react';
import { myProfileService, type MyProfile } from '@/src/services/myProfileService';
import { profileService, type CreatorProfile } from '@/src/services/profileService';

/**
 * "My Profile" -- the current user's own editable profile. Distinct
 * from /creator/[id] (viewing other people's profiles): this one adds
 * an Edit Profile modal and a working "Add Project" entry point into
 * the mock portfolio-creation flow. Same ThreadWire visual language
 * (cover + overlapping avatar, gold accents, rounded-2xl cards).
 */
export default function MyProfilePage() {
  const [profile, setProfile] = useState<MyProfile | null>(null);
  const [portfolio, setPortfolio] = useState<CreatorProfile['portfolio']>([]);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [tab, setTab] = useState<'portfolio' | 'about'>('portfolio');

  useEffect(() => {
    Promise.all([
      myProfileService.getProfile(),
      profileService.getProfileById('u1'), // reuse an existing rich portfolio as sample content
    ]).then(([p, sample]) => {
      setProfile(p);
      setPortfolio(sample?.portfolio ?? []);
      setLoading(false);
    });
  }, []);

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
          onClick={() => toast('Cover photo updated (mock)')}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-black/70">
          <Camera size={14} /> Edit Cover
        </button>
      </div>

      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="relative -mt-14 flex flex-col gap-4 md:-mt-16 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-white md:h-28 md:w-28">
              <Image src={profile.avatar} alt={profile.name} fill className="object-cover" />
            </div>
            <div className="pb-2">
              <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
                {profile.name}
              </h1>
              <p className="text-sm text-neutral-500">{profile.title}</p>
              <div className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                <MapPin size={14} /> {profile.location}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditOpen(true)}
            className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]">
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

        <div className="sticky top-[57px] z-30 mt-6 flex gap-1 border-b border-neutral-200 bg-white/95">
          {[
            { key: 'portfolio' as const, label: 'Portfolio' },
            { key: 'about' as const, label: 'About' },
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

        {tab === 'portfolio' ? (
          <div className="mt-6 grid grid-cols-2 gap-4 pb-16 sm:grid-cols-3">
            <Link
              href="/portfolio/create_album"
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-neutral-300 text-neutral-400 transition-colors hover:border-[#D4AF37] hover:text-[#a8862a]">
              <Plus size={24} />
              <span className="text-xs font-medium">Add Project</span>
            </Link>
            {portfolio.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-xs font-medium text-white">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-6 pb-16">
            <p className="text-base leading-relaxed text-neutral-700">{profile.about}</p>
            <div>
              <div className="mb-2 text-sm font-semibold text-neutral-900">Skills</div>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <span key={s} className="rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-600">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {editOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSave={(updated) => {
            setProfile(updated);
            setEditOpen(false);
            toast('Profile updated');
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

  const handleSave = async () => {
    setSaving(true);
    const saved = await myProfileService.saveProfile(form);
    setSaving(false);
    onSave(saved);
  };

  const addSkill = () => {
    const v = skillInput.trim();
    if (v && !form.skills.includes(v)) {
      setForm((prev) => ({ ...prev, skills: [...prev.skills, v] }));
    }
    setSkillInput('');
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Edit Profile</h2>
          <button type="button" onClick={onClose}>
            <X className="h-5 w-5 text-neutral-400" />
          </button>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Name', key: 'name' as const },
            { label: 'Title', key: 'title' as const },
            { label: 'Location', key: 'location' as const },
          ].map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-sm font-medium text-neutral-700">{f.label}</label>
              <input
                value={form[f.key]}
                onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37]"
              />
            </div>
          ))}
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">About</label>
            <textarea
              rows={3}
              value={form.about}
              onChange={(e) => setForm((prev) => ({ ...prev, about: e.target.value }))}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Skills</label>
            <div className="flex gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                className="flex-1 rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37]"
              />
              <button type="button" onClick={addSkill} className="rounded-full border border-neutral-300 px-4 text-sm">
                Add
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {form.skills.map((s) => (
                <span key={s} className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs">
                  {s}
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, skills: prev.skills.filter((x) => x !== s) }))}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="mt-6 w-full rounded-full bg-[#D4AF37] py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030] disabled:opacity-60">
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
