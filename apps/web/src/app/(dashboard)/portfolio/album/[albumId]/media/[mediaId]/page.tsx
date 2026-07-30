'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { ArrowLeft, Heart } from 'lucide-react';
import { profileService, type PortfolioItem } from '@/src/services/profileService';

export default function DemoMediaDetail() {
  const params = useParams<{ mediaId: string }>();
  const router = useRouter();
  const [item, setItem] = useState<PortfolioItem | null>(null);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    profileService.getProfileById('u1').then((p) => {
      const found = p?.portfolio.find((m) => m.id === params?.mediaId) ?? p?.portfolio[0] ?? null;
      setItem(found);
      setLikes(Math.floor(Math.random() * 300) + 40);
    });
  }, [params?.mediaId]);

  if (!item) return <div className="mx-auto max-w-3xl px-4 py-8 animate-pulse"><div className="h-96 rounded-2xl bg-neutral-100" /></div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="relative aspect-video overflow-hidden bg-neutral-100">
          <Image src={item.image} alt={item.title} fill className="object-cover" />
        </div>
        <div className="flex items-center justify-between p-4">
          <h1 className="text-lg font-semibold text-neutral-900">{item.title}</h1>
          <button
            type="button"
            onClick={() => {
              setLiked((v) => !v);
              setLikes((n) => n + (liked ? -1 : 1));
              if (!liked) toast('Liked');
            }}
            className="flex items-center gap-1.5 text-sm text-neutral-500">
            <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : ''} /> {likes}
          </button>
        </div>
      </div>
    </div>
  );
}
