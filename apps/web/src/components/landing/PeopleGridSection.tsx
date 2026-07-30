'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star } from 'lucide-react';
import { landingService } from '@/src/services/landingService';

interface PersonCard {
  id: string;
  name: string;
  title?: string;
  category?: string;
  location: string;
  avatar: string;
  cover?: string;
  rating?: number;
  followers?: number;
  tags?: string[];
}

const LOADERS = {
  designers: landingService.getDesigners,
  models: landingService.getModels,
} as const;

function VerifiedBadge() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" className="inline-block shrink-0" aria-label="Verified">
      <path d="M12 2l2.4 1.8 3 .3.3 3L19.5 9.6 21 12l-1.5 2.4.6 3-3 .3-2.4 1.8L12 21l-2.7-1.5-3-.3-.3-3L4.5 14.4 3 12l1.5-2.4-.3-3 3-.3L9.3 4.5z" fill="#D4AF37" />
      <path d="M9 12l2 2 4-4" stroke="white" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Rebuilt to match Project A's (ThreadWire) ProfileCard exactly: cover
 * image with gradient overlay, avatar pulled up over the cover with a
 * white ring, verified badge, meta row, gold-accent skill badges.
 */
export default function PeopleGridSection({
  title,
  subtitle,
  dataType,
}: {
  title: string;
  subtitle: string;
  dataType: keyof typeof LOADERS;
}) {
  const [people, setPeople] = useState<PersonCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    LOADERS[dataType]().then((data) => {
      if (mounted) {
        setPeople(data as PersonCard[]);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataType]);

  return (
    <section id={dataType} className="mx-auto max-w-7xl px-6 py-16 scroll-mt-24">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white md:text-3xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? [...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl bg-neutral-100 dark:bg-neutral-800/60"
              />
            ))
          : people.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
                <Link href={`/${dataType}/${p.id}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <Image
                      src={p.cover ?? p.avatar}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="relative px-5 pb-5">
                    <div className="-mt-8 mb-3 flex items-end justify-between">
                      <div className="relative h-16 w-16 overflow-hidden rounded-full ring-4 ring-white dark:ring-neutral-900">
                        <Image src={p.avatar} alt={p.name} fill className="object-cover" />
                      </div>
                      <VerifiedBadge />
                    </div>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                      {p.name}
                    </h3>
                    <p className="text-sm capitalize text-neutral-500">
                      {p.title ?? p.category}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {p.location}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      {p.rating && (
                        <span className="flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-300">
                          <Star size={13} className="fill-[#D4AF37] text-[#D4AF37]" />
                          {p.rating}
                        </span>
                      )}
                      {p.followers && (
                        <span className="text-xs text-neutral-400">
                          {p.followers.toLocaleString()} followers
                        </span>
                      )}
                    </div>
                    {p.tags && p.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-xs font-medium text-[#a8862a]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  );
}