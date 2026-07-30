'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, MapPin, Ruler, Briefcase } from 'lucide-react';
import { landingService, type Model } from '@/src/services/landingService';

export default function ModelDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [model, setModel] = useState<Model | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    landingService.getModels().then((all) => {
      setModel(all.find((m) => m.id === params?.id) ?? null);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl animate-pulse px-4 py-24"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;
  }

  if (!model) {
    return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-sm text-neutral-500">Model not found.</div>;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <button type="button" onClick={() => router.back()} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-neutral-100">
            <Image src={model.avatar} alt={model.name} fill className="object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-neutral-900">{model.name}</h1>
            <p className="text-sm capitalize text-neutral-500">{model.category}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 divide-x divide-neutral-100 rounded-xl bg-neutral-50 py-4 text-center">
          <div>
            <div className="flex items-center justify-center gap-1 text-xs text-neutral-400"><MapPin size={12} /> Location</div>
            <div className="mt-0.5 text-sm font-semibold text-neutral-900">{model.location}</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-xs text-neutral-400"><Ruler size={12} /> Height</div>
            <div className="mt-0.5 text-sm font-semibold text-neutral-900">{model.height}</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-xs text-neutral-400"><Briefcase size={12} /> Agency</div>
            <div className="mt-0.5 text-sm font-semibold text-neutral-900">{model.agency}</div>
          </div>
        </div>
      </div>
    </div>
  );
}