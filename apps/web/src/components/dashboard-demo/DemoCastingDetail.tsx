'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, MapPin, Clock, Users, Check, Bookmark } from 'lucide-react';
import { castingService, type Casting } from '@/src/services/venueCastingService';

export default function DemoCastingDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [casting, setCasting] = useState<Casting | null>(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    castingService.getCastingById(params.id).then((c) => {
      setCasting(c);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse px-4 py-8">
        <div className="h-64 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  if (!casting) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-sm text-neutral-500">
        Casting not found.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back to Castings
      </button>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="relative aspect-[16/8] overflow-hidden bg-neutral-100">
          <Image src={casting.image} alt={casting.title} fill className="object-cover" />
        </div>
        <div className="p-6">
          <div className="flex items-start gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
              <Image src={casting.companyLogo} alt={casting.company} fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-neutral-900 md:text-2xl">
                {casting.title}
              </h1>
              <p className="text-sm text-neutral-500">{casting.company}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
              <MapPin size={13} /> {casting.remote ? 'Remote' : casting.location}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
              <Users size={13} /> {casting.applicants} applicants
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
              <Clock size={13} /> Deadline {new Date(casting.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-neutral-700">
            {casting.description}
          </p>

          <div className="mt-6">
            <h2 className="mb-2 text-sm font-semibold text-neutral-900">Requirements</h2>
            <ul className="space-y-1.5">
              {casting.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-neutral-600">
                  <Check size={14} className="mt-0.5 shrink-0 text-[#D4AF37]" /> {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
            <span className="text-lg font-semibold text-neutral-900">
              {casting.compensation}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSaved((v) => !v)}
                className="rounded-full border border-neutral-300 p-2.5 text-neutral-600 transition-colors hover:border-neutral-900"
                aria-label="Save casting">
                <Bookmark size={16} className={saved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''} />
              </button>
              <Link
                href={`/castings/view-applicants/${casting.id}`}
                className="flex items-center rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-900">
                View Applicants
              </Link>
              <button
                type="button"
                onClick={() => {
                  setApplied(true);
                  toast('Application submitted successfully.');
                }}
                disabled={applied}
                className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-60">
                {applied ? 'Applied' : 'Apply Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
