'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, MapPin, Star, Users } from 'lucide-react';
import { landingService, type Designer } from '@/src/services/landingService';

export default function DesignerDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [designer, setDesigner] = useState<Designer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    landingService.getDesigners().then((all) => {
      setDesigner(all.find((d) => d.id === params?.id) ?? null);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl animate-pulse px-4 py-24"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;
  }

  if (!designer) {
    return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-sm text-neutral-500">Designer not found.</div>;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button type="button" onClick={() => router.back()} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="relative aspect-[16/7] w-full overflow-hidden bg-neutral-100">
          <Image src={designer.cover} alt={designer.name} fill className="object-cover" />
        </div>
        <div className="relative px-6 pb-6">
          <div className="relative -mt-14 h-24 w-24 overflow-hidden rounded-full ring-4 ring-white">
            <Image src={designer.avatar} alt={designer.name} fill className="object-cover" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-neutral-900">{designer.name}</h1>
          <p className="text-sm text-neutral-500">{designer.title}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-neutral-500"><MapPin size={14} /> {designer.location}</span>
            <span className="flex items-center gap-1 font-medium text-neutral-700"><Star size={14} className="fill-[#D4AF37] text-[#D4AF37]" /> {designer.rating}</span>
            <span className="flex items-center gap-1 text-neutral-500"><Users size={14} /> {designer.followers.toLocaleString()} followers</span>
          </div>
          {designer.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {designer.tags.map((t) => (
                <span key={t} className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#a8862a]">{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}