'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';
import { castingNewService, type Casting, type Applicant } from '@/src/services/castingNewService';

export default function ViewApplicantsNew() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [casting, setCasting] = useState<Casting | null>(null);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [activeRoleId, setActiveRoleId] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;
    castingNewService.getCastingById(params.id).then((c) => {
      setCasting(c);
      if (c) {
        setApplicants(castingNewService.getApplicantsForCasting(c));
        setActiveRoleId(c.roles[0]?.id ?? '');
      }
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return <div className="mx-auto max-w-4xl animate-pulse px-4 py-10"><div className="h-72 rounded-2xl bg-neutral-100" /></div>;
  }
  if (!casting) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Casting not found.</div>;
  }

  const roleApplicants = applicants.filter((a) => a.roleId === activeRoleId);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{casting.productionType}</span>
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{casting.compensationBudgetDetailsType}</span>
          </div>
          <h1 className="mt-3 text-2xl font-semibold text-neutral-900">{casting.projectTitle}</h1>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-neutral-500">
            <MapPin size={14} /> {casting.location}
          </div>
          <p className="mt-2 text-xs text-neutral-400">
            Expires On: {new Date(casting.listingExpirationDateStr).toLocaleDateString(undefined, { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
          </p>
        </div>
        <button type="button" onClick={() => router.push(`/castings/casting-details/${casting.id}`)} className="shrink-0 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 hover:border-neutral-900">
          View Casting
        </button>
      </div>

      <h2 className="mb-3 mt-6 text-base font-semibold text-neutral-900">{roleApplicants.length} Applicants</h2>

      <div className="mb-5 flex gap-1 border-b border-neutral-200">
        {casting.roles.map((role) => (
          <button key={role.id} type="button" onClick={() => setActiveRoleId(role.id)}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${activeRoleId === role.id ? 'border-[#D4AF37] text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-900'}`}>
            {role.roleTitle}
          </button>
        ))}
      </div>

      {roleApplicants.length === 0 ? (
        <p className="py-10 text-center text-sm text-neutral-500">No applicants for this role yet.</p>
      ) : (
        <div className="space-y-3">
          {roleApplicants.map((user) => (
            <div key={user.id} className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 p-4">
              <Link href={`/creator/${user.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                  <Image src={user.profilePicture} alt={user.displayName} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-neutral-900 hover:underline">{user.displayName}</p>
                  <p className="text-xs text-neutral-400">@{user.userId}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-neutral-500"><MapPin size={11} /> {user.location}, {user.country}</p>
                  <p className="text-xs text-neutral-500">{user.professionalTitle}</p>
                </div>
              </Link>
              <div className="flex shrink-0 items-center gap-2">
                <Link href={`/creator/${user.id}`} className="rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-900">View Profile</Link>
                <Link href="/messenger/messenger-dashboard" className="rounded-full bg-neutral-100 px-4 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-200">Contact</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
