'use client';

import { Pencil, GraduationCap, Briefcase, Award } from 'lucide-react';
import type { MyProfile } from '@/src/services/myProfileService';

function WidgetShell({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
        {onEdit && (
          <button type="button" onClick={onEdit} aria-label={`Edit ${title}`} className="text-neutral-400 hover:text-neutral-900">
            <Pencil size={14} />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

export function BasicDetailsWidget({ profile, onEdit }: { profile: MyProfile; onEdit: () => void }) {
  return (
    <WidgetShell title="Basic Details" onEdit={onEdit}>
      <dl className="space-y-2 text-sm">
        <Row label="Gender" value={profile.gender} />
        <Row label="Age" value={String(profile.age)} />
        <Row label="Location" value={profile.location} />
        <Row label="Member Since" value={profile.memberSince} />
      </dl>
    </WidgetShell>
  );
}

export function WorkPreferencesWidget({ profile, onEdit }: { profile: MyProfile; onEdit: () => void }) {
  return (
    <WidgetShell title="Work Preferences" onEdit={onEdit}>
      <div className="space-y-3 text-sm">
        <div>
          <p className="mb-1 text-xs text-neutral-400">Job Types</p>
          <div className="flex flex-wrap gap-1.5">
            {profile.jobTypes.map((j) => <span key={j} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-700">{j}</span>)}
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs text-neutral-400">Industries</p>
          <div className="flex flex-wrap gap-1.5">
            {profile.industries.map((j) => <span key={j} className="rounded-full bg-[#D4AF37]/10 px-2.5 py-0.5 text-xs text-[#a8862a]">{j}</span>)}
          </div>
        </div>
      </div>
    </WidgetShell>
  );
}

export function AppearanceWidget({ profile, onEdit }: { profile: MyProfile; onEdit: () => void }) {
  return (
    <WidgetShell title="Appearance" onEdit={onEdit}>
      <dl className="space-y-2 text-sm">
        <Row label="Height" value={profile.height} />
        <Row label="Hair Color" value={profile.hairColor} />
        <Row label="Eye Color" value={profile.eyeColor} />
        <Row label="Build" value={profile.build} />
      </dl>
    </WidgetShell>
  );
}

export function BodyMeasurementsWidget({ profile, onEdit }: { profile: MyProfile; onEdit: () => void }) {
  return (
    <WidgetShell title="Body Measurements" onEdit={onEdit}>
      <dl className="space-y-2 text-sm">
        <Row label="Bust" value={profile.bust} />
        <Row label="Waist" value={profile.waist} />
        <Row label="Hips" value={profile.hips} />
        <Row label="Shoe Size" value={profile.shoeSize} />
      </dl>
    </WidgetShell>
  );
}

export function EducationEmploymentWidget({ profile, onEdit }: { profile: MyProfile; onEdit: () => void }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-900">Education &amp; Employment</h3>
        <button type="button" onClick={onEdit} aria-label="Edit Education & Employment" className="text-neutral-400 hover:text-neutral-900">
          <Pencil size={14} />
        </button>
      </div>
      <div className="mb-3">
        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-neutral-500"><GraduationCap size={13} /> Education</p>
        {profile.education.length === 0 ? (
          <p className="text-xs text-neutral-400">Not added yet</p>
        ) : (
          profile.education.map((e) => (
            <div key={e.id} className="mb-2 text-sm">
              <p className="font-medium text-neutral-900">{e.school}</p>
              <p className="text-xs text-neutral-500">{e.degree} · {e.startYear}–{e.endYear ?? 'Present'}</p>
            </div>
          ))
        )}
      </div>
      <div>
        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-neutral-500"><Briefcase size={13} /> Employment</p>
        {profile.employment.length === 0 ? (
          <p className="text-xs text-neutral-400">Not added yet</p>
        ) : (
          profile.employment.map((e) => (
            <div key={e.id} className="mb-2 text-sm">
              <p className="font-medium text-neutral-900">{e.role}</p>
              <p className="text-xs text-neutral-500">{e.company} · {e.startYear}–{e.current ? 'Present' : e.endYear}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function AchievementsWidget({ profile, onEdit }: { profile: MyProfile; onEdit: () => void }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-neutral-900"><Award size={14} /> Achievements</h3>
        <button type="button" onClick={onEdit} aria-label="Edit Achievements" className="text-neutral-400 hover:text-neutral-900">
          <Pencil size={14} />
        </button>
      </div>
      {profile.achievements.length === 0 ? (
        <p className="text-xs text-neutral-400">Not added yet</p>
      ) : (
        profile.achievements.map((a) => (
          <div key={a.id} className="mb-2 text-sm">
            <p className="font-medium text-neutral-900">{a.title}</p>
            <p className="text-xs text-neutral-500">{a.issuer} · {a.year}</p>
          </div>
        ))
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-neutral-400">{label}</dt>
      <dd className="font-medium text-neutral-900">{value}</dd>
    </div>
  );
}
