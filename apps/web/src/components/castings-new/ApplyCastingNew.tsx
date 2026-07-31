'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { ArrowLeft, MapPin, Info } from 'lucide-react';
import { castingNewService, type Casting, type CastingRole } from '@/src/services/castingNewService';

export default function ApplyCastingNew() {
  const params = useParams<{ id: string; roleId: string }>();
  const router = useRouter();
  const [casting, setCasting] = useState<Casting | null>(null);
  const [role, setRole] = useState<CastingRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    castingNewService.getCastingById(params.id).then((c) => {
      setCasting(c);
      if (c) setRole(castingNewService.getRole(c, params.roleId));
      setLoading(false);
    });
    setApplied(castingNewService.getAppliedRoleIds().includes(params.roleId));
  }, [params?.id, params?.roleId]);

  const handleSubmit = () => {
    if (!role) return;
    castingNewService.markApplied(role.id);
    setApplied(true);
    toast('Application submitted successfully.');
  };

  if (loading) {
    return <div className="mx-auto max-w-4xl animate-pulse px-4 py-10"><div className="h-72 rounded-2xl bg-neutral-100" /></div>;
  }
  if (!casting || !role) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Role not found.</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="text-sm text-neutral-500">Applying for:</h4>
          <h1 className="mt-1 text-xl font-semibold text-neutral-900 md:text-2xl">
            {casting.projectTitle}: <span className="font-bold">&quot;{role.roleTitle}&quot;</span>
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {applied && <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-700">Already applied</span>}
          <button type="button" onClick={() => router.push(`/castings/casting-details/${casting.id}`)} className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-900">
            <ArrowLeft size={15} /> Back
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 pt-6 lg:grid-cols-[1fr_300px]">
        <div>
          {/* Applicant profile summary (mock) */}
          <div className="rounded-2xl border border-neutral-200 p-5">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                <Image src="/images/about-us/about-us-2.jpg" alt="Your profile" fill className="object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-neutral-900">Alex Morgan</h3>
                <p className="flex items-center gap-1 text-sm text-neutral-500"><MapPin size={13} /> New York, US</p>
              </div>
              <a href="/profile" className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-900">View Profile</a>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-neutral-500">
              <Info size={13} /> Your application automatically includes your profile.
            </p>
          </div>

          {/* Basic Details */}
          <div className="mt-4 rounded-2xl border border-neutral-200 p-5">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Basic Details</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div><span className="block text-xs text-neutral-400">Name</span> Alex Morgan</div>
              <div><span className="block text-xs text-neutral-400">Gender</span> Prefer not to say</div>
              <div><span className="block text-xs text-neutral-400">Age Range</span> 25-32</div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="mt-4 rounded-2xl border border-neutral-200 p-5">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Contact Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="block text-xs text-neutral-400">Email</span> alex.morgan@example.com</div>
              <div><span className="block text-xs text-neutral-400">Phone</span> +1 (555) 123-4567</div>
            </div>
          </div>

          {/* Body Measurements */}
          <div className="mt-4 rounded-2xl border border-neutral-200 p-5">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Body Measurements</h3>
            <div className="grid grid-cols-3 gap-4 text-sm sm:grid-cols-4">
              <div><span className="block text-xs text-neutral-400">Height</span> 5&apos;9&quot;</div>
              <div><span className="block text-xs text-neutral-400">Dress</span> US 6</div>
              <div><span className="block text-xs text-neutral-400">Shoes</span> US 8</div>
              <div><span className="block text-xs text-neutral-400">Inseam</span> 32&quot;</div>
            </div>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-neutral-400">
            By submitting this application you grant permission to the use of your image and likeness as
            photographed or recorded in connection with this casting, without additional payment or
            consideration, and acknowledge that materials may be edited, published, or distributed as part
            of the production.
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={applied}
              className="rounded-full bg-[#D4AF37] px-8 py-3 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-60 disabled:hover:scale-100">
              {applied ? 'Already Applied' : 'Submit'}
            </button>
          </div>
        </div>

        {/* Role details sidebar */}
        <div className="h-fit rounded-2xl border border-neutral-200 p-5">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-neutral-900">{role.roleTitleType}</h3>
            {role.remoteOpportunity && <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">Remote</span>}
          </div>
          <p className="text-sm text-neutral-500">{role.gender} : {role.ageRangeFrom}-{role.ageRangeTo} years</p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">{role.roleDescription}</p>
          <ul className="mt-4 space-y-3 text-xs">
            <li><span className="block text-neutral-400">Skills</span>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {role.roleSkillsGenres.map((s) => <span key={s} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-neutral-700">{s}</span>)}
              </div>
            </li>
            <li><span className="text-neutral-400">Ethnicity</span> <span className="ml-1 text-neutral-900">{role.ethnicity}</span></li>
            <li><span className="text-neutral-400">Language</span> <span className="ml-1 text-neutral-900">{role.languages.map((l) => `${l.language} (${l.proficiency})`).join(', ')}</span></li>
            <li><span className="text-neutral-400">Accent/Dialect</span> <span className="ml-1 text-neutral-900">{role.accentDialect}</span></li>
            <li><span className="text-neutral-400">Nudity</span> <span className="ml-1 text-neutral-900">{role.nudity}</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
