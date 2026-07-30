'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Heart } from 'lucide-react';
import { profileService, type PortfolioItem } from '@/src/services/profileService';

export default function DemoAlbumDetail() {
  const params = useParams<{ albumId: string }>();
  const router = useRouter();
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    profileService.getProfileById('u1').then((p) => {
      setItems(p?.portfolio ?? []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <h1 className="mb-6 text-2xl font-semibold text-neutral-900">Project Gallery</h1>
      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[...Array(6)].map((_, i) => <div key={i} className="aspect-square animate-pulse rounded-xl bg-neutral-100" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <Link key={item.id} href={`/portfolio/album/${params?.albumId}/media/${item.id}`} className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
              <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
