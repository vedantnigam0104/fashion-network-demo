'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, MessageCircle, Check, X } from 'lucide-react';
import { castingService, type Casting } from '@/src/services/venueCastingService';

interface Applicant {
  id: string;
  name: string;
  avatar: string;
  title: string;
  status: 'pending' | 'shortlisted' | 'declined';
}

const MOCK_APPLICANTS: Applicant[] = [
  { id: 'u1', name: 'Elena Voss', avatar: '/images/about-us/about-us-2.jpg', title: 'Avant-Garde Designer', status: 'pending' },
  { id: 'u3', name: 'Sofia Marchetti', avatar: '/images/about-us/our-vision-2.jpg', title: 'Bridal Couture Designer', status: 'pending' },
  { id: 'u5', name: 'Nadia Petrova', avatar: '/images/about-us/our-mission-2.jpg', title: 'Editorial Stylist', status: 'pending' },
  { id: 'u7', name: 'Kenji Watanabe', avatar: '/images/about-us/our-mission-2.jpg', title: 'Commercial Model', status: 'pending' },
];

export default function DemoViewApplicants() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [casting, setCasting] = useState<Casting | null>(null);
  const [applicants, setApplicants] = useState<Applicant[]>(MOCK_APPLICANTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;
    castingService.getCastingById(params.id).then((c) => {
      setCasting(c);
      setLoading(false);
    });
  }, [params?.id]);

  const updateStatus = (id: string, status: Applicant['status']) => {
    setApplicants((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    toast(status === 'shortlisted' ? 'Applicant shortlisted' : 'Applicant declined');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <h1 className="mb-1 text-2xl font-semibold text-neutral-900">
        {loading ? 'Loading…' : casting?.title ?? 'Casting'} — Applicants
      </h1>
      <p className="mb-6 text-sm text-neutral-500">{casting?.company}</p>

      <div className="space-y-3">
        {applicants.map((a) => (
          <div key={a.id} className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4">
            <Link href={`/creator/${a.id}`} className="flex min-w-0 flex-1 items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                <Image src={a.avatar} alt={a.name} fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-neutral-900">{a.name}</div>
                <div className="truncate text-xs text-neutral-500">{a.title}</div>
              </div>
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              {a.status === 'pending' ? (
                <>
                  <button
                    type="button"
                    onClick={() => updateStatus(a.id, 'shortlisted')}
                    className="flex items-center gap-1 rounded-full bg-[#D4AF37] px-3 py-1.5 text-xs font-medium text-neutral-900 transition-all hover:scale-105 hover:bg-[#c4a030] active:scale-95">
                    <Check size={13} /> Shortlist
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(a.id, 'declined')}
                    className="flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium hover:border-neutral-900">
                    <X size={13} /> Decline
                  </button>
                </>
              ) : (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    a.status === 'shortlisted' ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-400'
                  }`}>
                  {a.status === 'shortlisted' ? 'Shortlisted' : 'Declined'}
                </span>
              )}
              <button
                type="button"
                onClick={() => router.push('/messenger/messenger-dashboard')}
                aria-label="Message"
                className="rounded-full border border-neutral-200 p-2 text-neutral-500 hover:border-neutral-900">
                <MessageCircle size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
