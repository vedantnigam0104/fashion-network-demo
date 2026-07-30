'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Mail, Phone, Globe, MessageSquare } from 'lucide-react';
import { businessPortalService, type BusinessPortal } from '@/src/services/businessPortalService';

/**
 * Public-facing view of a business portal -- mock data, no backend.
 * In this single-identity mock world, viewing any business profile
 * shows the first published portal from the mock business dataset.
 */
export default function ProfilePageClient({ userName: _userName }: { userName: string }) {
  const [portal, setPortal] = useState<BusinessPortal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    businessPortalService.getPortals().then((all) => {
      setPortal(all.find((p) => p.status === 'PUBLISH') ?? all[0] ?? null);
      setLoading(false);
    });
  }, []);

  if (loading || !portal) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse px-4 py-8">
        <div className="h-64 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="relative aspect-[16/7] overflow-hidden bg-neutral-100">
          <Image src={portal.cover} alt={portal.name} fill className="object-cover" />
        </div>
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="relative -mt-14 h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-neutral-100">
              <Image src={portal.logo} alt={portal.name} fill className="object-cover" />
            </div>
            <div className="pt-1">
              <h1 className="text-2xl font-semibold text-neutral-900">{portal.name}</h1>
              <p className="text-sm text-neutral-500">{portal.tagline}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
              <MapPin size={13} /> {portal.location}
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-neutral-700">
              <Star size={13} className="fill-[#D4AF37] text-[#D4AF37]" /> {portal.rating} ({portal.reviewCount})
            </span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-neutral-700">{portal.description}</p>

          {portal.gallery.length > 0 && (
            <div className="mt-6 grid grid-cols-3 gap-2">
              {portal.gallery.map((img, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                  <Image src={img} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-2 border-t border-neutral-100 pt-4 text-sm text-neutral-600 sm:grid-cols-3">
            <span className="flex items-center gap-2"><Mail size={14} /> {portal.email}</span>
            <span className="flex items-center gap-2"><Phone size={14} /> {portal.phone}</span>
            <span className="flex items-center gap-2"><Globe size={14} /> {portal.website}</span>
          </div>

          <Link
            href="/messenger/messenger-dashboard"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
            <MessageSquare size={15} /> Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
