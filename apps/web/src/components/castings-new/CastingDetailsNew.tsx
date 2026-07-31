'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, MapPin, Clock, Heart, Users, Pencil, Trash2 } from 'lucide-react';
import { castingNewService, type Casting } from '@/src/services/castingNewService';

export default function CastingDetailsNew() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [casting, setCasting] = useState<Casting | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBusiness, setIsBusiness] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [saved, setSaved] = useState(false);
  const [showMoreDesc, setShowMoreDesc] = useState(false);
  const [showMoreRole, setShowMoreRole] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!params?.id) return;
    setIsBusiness(typeof window !== 'undefined' && !!localStorage.getItem('isBusinessView'));
    castingNewService.getCastingById(params.id).then((c) => {
      setCasting(c);
      setLoading(false);
    });
    setSaved(castingNewService.getSavedIds().includes(params.id));
  }, [params?.id]);

  const handleToggleSave = () => {
    if (!casting) return;
    const next = castingNewService.toggleSave(casting.id);
    setSaved(next.includes(casting.id));
  };

  const handleApply = () => {
    if (!selectedRoleId) {
      toast('Select a role to apply');
      return;
    }
    router.push(`/castings/apply-casting/${casting?.id}/${selectedRoleId}`);
  };

  const handleDelete = () => {
    toast('Casting removed');
    router.push('/castings/list');
  };

  if (loading) {
    return <div className="mx-auto max-w-5xl animate-pulse px-4 py-10"><div className="h-72 rounded-2xl bg-neutral-100" /></div>;
  }
  if (!casting) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Casting not found.</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{casting.productionType}</span>
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{casting.compensationBudgetDetailsType}</span>
            {casting.unionMembershipStatus.map((u) => (
              <span key={u} className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{u}</span>
            ))}
          </div>
          <h1 className="mt-3 text-2xl font-semibold text-neutral-900 md:text-3xl">{casting.projectTitle}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
            <span className="flex items-center gap-1.5"><Clock size={14} /> Posted {new Date(casting.listingPostDateStr).toLocaleDateString(undefined, { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}</span>
            <span className="flex items-center gap-1.5"><MapPin size={14} /> {casting.location}</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!isBusiness ? (
            <>
              <select value={selectedRoleId} onChange={(e) => setSelectedRoleId(e.target.value)} className="rounded-full border border-neutral-300 px-4 py-2.5 text-sm">
                <option value="">Select Role to Apply</option>
                {casting.roles.map((r) => <option key={r.id} value={r.id}>{r.roleTitle}</option>)}
              </select>
              <button type="button" onClick={handleApply} className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
                Apply
              </button>
              <button type="button" onClick={handleToggleSave} aria-label="Save" className="rounded-full border border-neutral-300 p-2.5 text-neutral-500 hover:border-neutral-900">
                <Heart size={18} className={saved ? 'fill-red-500 text-red-500' : ''} />
              </button>
            </>
          ) : (
            <>
              <Link href={`/castings/view-applicants/${casting.id}`} className="rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:border-neutral-900">
                Manage Applicants
              </Link>
              <button type="button" className="rounded-full border border-neutral-300 p-2.5 text-neutral-500 hover:border-neutral-900" aria-label="Edit"><Pencil size={16} /></button>
              <button type="button" onClick={handleDelete} className="rounded-full border border-neutral-300 p-2.5 text-neutral-500 hover:border-neutral-900" aria-label="Delete"><Trash2 size={16} /></button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 pt-6 lg:grid-cols-[1fr_280px]">
        <div>
          {/* Image gallery */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {casting.images.map((img, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                <Image src={img} alt="" fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Genres/Skills + Description */}
          <div className="mt-6">
            <h3 className="mb-2 text-sm font-semibold text-neutral-900">Genres/Skills</h3>
            <div className="flex flex-wrap gap-2">
              {casting.genresType.map((g) => <span key={g} className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#a8862a]">{g}</span>)}
            </div>
            <h3 className="mb-2 mt-5 text-sm font-semibold text-neutral-900">Project Description</h3>
            <p className="text-sm leading-relaxed text-neutral-600">
              {showMoreDesc ? casting.projectDescription : `${casting.projectDescription.slice(0, 300)}${casting.projectDescription.length > 300 ? '…' : ''}`}
              {casting.projectDescription.length > 300 && (
                <button type="button" onClick={() => setShowMoreDesc((v) => !v)} className="ml-1 font-medium text-neutral-900 underline">
                  {showMoreDesc ? 'Show Less' : 'Show More'}
                </button>
              )}
            </p>
          </div>
        </div>

        {/* Company widget */}
        <div className="h-fit rounded-2xl border border-neutral-200 p-5">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
              <Image src={casting.companyLogo} alt={casting.productionCompanyName} fill className="object-cover" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900">{casting.productionCompanyName}</h3>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <div>
              <div className="text-xs text-neutral-400">Production Type</div>
              <div className="text-neutral-900">{casting.productionType}</div>
            </div>
            <div>
              <div className="text-xs text-neutral-400">Date Posted</div>
              <div className="text-neutral-900">{new Date(casting.listingPostDateStr).toLocaleDateString(undefined, { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}</div>
            </div>
            <div>
              <div className="text-xs text-neutral-400">Expires On</div>
              <div className="text-neutral-900">{new Date(casting.listingExpirationDateStr).toLocaleDateString(undefined, { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}</div>
            </div>
          </div>
        </div>

        {/* Associated Job Roles */}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-lg font-semibold text-neutral-900">Associated Job Roles</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {casting.roles.map((role) => (
              <div key={role.id} className="rounded-2xl border border-neutral-200 p-5">
                <p className="font-semibold text-neutral-900">{role.roleTitle}</p>
                <p className="text-xs text-neutral-500">{role.roleTitleType}, {role.gender}, {role.ageRangeFrom}-{role.ageRangeTo}</p>
                <p className="mt-3 text-sm text-neutral-600">
                  {showMoreRole[role.id] ? role.roleDescription : `${role.roleDescription.slice(0, 80)}${role.roleDescription.length > 80 ? '…' : ''}`}
                  {role.roleDescription.length > 80 && (
                    <button type="button" onClick={() => setShowMoreRole((p) => ({ ...p, [role.id]: !p[role.id] }))} className="ml-1 font-medium text-neutral-900 underline">
                      {showMoreRole[role.id] ? 'Show Less' : 'Show More'}
                    </button>
                  )}
                </p>
                <div className="mt-3">
                  <p className="text-xs font-medium text-neutral-400">Skill Required</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {role.roleSkillsGenres.map((s) => <span key={s} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] text-neutral-700">{s}</span>)}
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-xs font-medium text-neutral-400">Languages Required</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {role.languages.map((l) => <span key={l.language} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] text-neutral-700">{l.language} ({l.proficiency})</span>)}
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-neutral-100 pt-4 text-xs">
                  <div><span className="text-neutral-400">Fixed Rate</span><p className="font-medium text-neutral-900">{role.fixedRate}</p></div>
                  <div><span className="text-neutral-400">Estimated Time</span><p className="font-medium text-neutral-900">{role.estimatedTime}</p></div>
                  <div><span className="text-neutral-400">Required Media</span><p className="font-medium text-neutral-900">{role.requiredMedia}</p></div>
                  <div><span className="text-neutral-400">Ethnicity</span><p className="font-medium text-neutral-900">{role.ethnicity}</p></div>
                  <div><span className="text-neutral-400">Accent</span><p className="font-medium text-neutral-900">{role.accentDialect}</p></div>
                  <div><span className="text-neutral-400">Nudity</span><p className="font-medium text-neutral-900">{role.nudity}</p></div>
                </div>
                <div className="mt-3 border-t border-neutral-100 pt-3 text-xs">
                  <span className="text-neutral-400">Other Benefits</span>
                  <p className="text-neutral-900">{role.otherBenefits}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-neutral-200 p-5">
            <p className="mb-1 text-sm font-semibold text-neutral-900">Additional compensation benefits</p>
            <p className="text-sm text-neutral-600">{casting.compensationDetails}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
