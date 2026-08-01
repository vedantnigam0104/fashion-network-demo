'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  MessageSquare,
  Bookmark,
  Share2,
  Calendar,
  Award,
  X,
} from 'lucide-react';
import {
  profileService,
  type CreatorProfile,
  type PortfolioItem,
} from '@/src/services/profileService';
import RequestCreditModal from '@/src/components/dashboard-demo/RequestCreditModal';
import { toast } from 'sonner';

function VerifiedBadge() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" className="inline-block shrink-0" aria-label="Verified">
      <path d="M12 2l2.4 1.8 3 .3.3 3L19.5 9.6 21 12l-1.5 2.4.6 3-3 .3-2.4 1.8L12 21l-2.7-1.5-3-.3-.3-3L4.5 14.4 3 12l1.5-2.4-.3-3 3-.3L9.3 4.5z" fill="#D4AF37" />
      <path d="M9 12l2 2 4-4" stroke="white" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Redesigned to match Project A's (ThreadWire) ProfilePage exactly:
 * hero banner with -mt overlap avatar (ring-4 ring-white), Follow /
 * Message / Save(gold bookmark) / Share button row, rating strip,
 * underline-style section tabs instead of pill tabs. Functionality
 * unchanged: Connect toggle, Message routes to messenger, Portfolio
 * grid with lightbox, About tab with skills.
 */
export default function CreatorProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [saved, setSaved] = useState(false);
  const [requestCreditOpen, setRequestCreditOpen] = useState(false);
  const [tab, setTab] = useState<'portfolio' | 'about'>('portfolio');
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    profileService.getProfileById(params.id).then((p) => {
      setProfile(p);
      setLoading(false);
    });
  }, [params?.id]);

  return (
    <div className="min-h-screen bg-white">
      {/* Minimal top bar -- self-contained, no real backend calls */}
      <div className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <Link href="/" className="text-sm font-semibold tracking-tight text-neutral-900">
            THREADWIRE
          </Link>
        </div>
      </div>

      {loading || !profile ? (
        <div className="mx-auto max-w-5xl animate-pulse px-4 py-8">
          <div className="h-52 w-full rounded-2xl bg-neutral-200" />
        </div>
      ) : (
        <div>
          {/* Hero banner */}
          <div className="relative h-48 overflow-hidden bg-neutral-200 md:h-72">
            <Image
              src={profile.cover}
              alt=""
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          <div className="mx-auto max-w-5xl px-4 md:px-6">
            {/* Profile header */}
            <div className="relative -mt-16 flex flex-col gap-4 md:-mt-20 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-white md:h-32 md:w-32">
                  <Image src={profile.avatar} alt={profile.name} fill className="object-cover" />
                </div>
                <div className="pb-2">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
                      {profile.name}
                    </h1>
                    <VerifiedBadge />
                  </div>
                  <p className="text-sm capitalize text-neutral-500">{profile.title}</p>
                  <div className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                    <MapPin size={14} /> {profile.location}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pb-2">
                <button
                  type="button"
                  onClick={() => setConnected((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-colors ${
                    connected
                      ? 'border border-neutral-300 text-neutral-900 hover:border-neutral-900'
                      : 'bg-neutral-900 text-white hover:bg-neutral-800'
                  }`}>
                  {connected ? 'Connected' : 'Follow'}
                </button>
                <Link
                  href="/messenger/messenger-dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-50">
                  <MessageSquare size={16} /> Message
                </Link>
                <button
                  type="button"
                  onClick={() => setSaved((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-50"
                  aria-label="Save profile">
                  <Bookmark size={16} className={saved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''} />
                </button>
                <button
                  type="button"
                  onClick={() => setRequestCreditOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-50">
                  <Award size={16} /> Request Credit
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100"
                  aria-label="Share profile">
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            {/* Stats strip */}
            <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl border border-neutral-200">
              {[
                { label: 'Projects', value: profile.projects },
                { label: 'Followers', value: profile.followers },
                { label: 'Following', value: profile.following },
              ].map((s) => (
                <div key={s.label} className="py-4 text-center">
                  <div className="text-lg font-semibold text-neutral-900">
                    {s.value.toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Underline section tabs -- matches ThreadWire's sticky section nav style */}
            <div className="sticky top-[57px] z-30 mt-6 flex gap-1 overflow-x-auto border-b border-neutral-200 bg-white/95 backdrop-blur">
              {[
                { key: 'portfolio' as const, label: 'Portfolio' },
                { key: 'about' as const, label: 'About' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    tab === t.key
                      ? 'border-[#D4AF37] text-neutral-900'
                      : 'border-transparent text-neutral-500 hover:text-neutral-900'
                  }`}>
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'portfolio' ? (
              profile.portfolio.length === 0 ? (
                <p className="py-10 text-center text-sm text-neutral-500">
                  No portfolio items yet.
                </p>
              ) : (
                <div className="mt-6 grid grid-cols-2 gap-4 pb-16 sm:grid-cols-3">
                  {profile.portfolio.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightbox(item)}
                      className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                        <span className="text-xs font-medium text-white">
                          {item.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )
            ) : (
              <div className="mt-6 space-y-6 pb-16">
                <p className="text-base leading-relaxed text-neutral-700">
                  {profile.about}
                </p>
                {profile.skills.length > 0 && (
                  <div>
                    <div className="mb-2 text-sm font-semibold text-neutral-900">Skills</div>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-600">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> Joined THREADWIRE
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1.5 text-white">
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-[70vh] w-full">
              <Image
                src={lightbox.image}
                alt={lightbox.title}
                fill
                className="object-contain bg-black"
              />
            </div>
            <div className="bg-white p-4 text-sm font-medium text-neutral-900">
              {lightbox.title}
            </div>
          </div>
        </div>
      )}

      {requestCreditOpen && profile && (
        <RequestCreditModal
          projectName={profile.portfolio[0]?.title ?? `${profile.name}'s latest project`}
          personName={profile.name}
          onClose={() => setRequestCreditOpen(false)}
          onSubmit={() => {
            setRequestCreditOpen(false);
            toast(`Credit request sent to ${profile.name}`);
          }}
        />
      )}
    </div>
  );
}
