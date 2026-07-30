'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Users, Bookmark } from 'lucide-react';
import { castingService, type Casting } from '@/src/services/venueCastingService';

export default function DemoCastingsList() {
  const [castings, setCastings] = useState<Casting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  useEffect(() => {
    castingService.getCastings().then((data) => {
      setCastings(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
        Castings
      </h1>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-2xl text-base text-neutral-500">
          Open casting calls from brands, studios, and productions across the
          network.
        </p>
        <Link
          href="/castings/post-casting"
          className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030]">
          Post a Casting
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-56 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {castings.map((casting) => (
            <motion.div
              key={casting.id}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
              <Link href={`/castings/casting-details/${casting.id}`}>
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                  <Image
                    src={casting.image}
                    alt={casting.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/90 px-2.5 py-1 text-xs font-medium capitalize text-neutral-900">
                      {casting.category}
                    </span>
                    {casting.remote && (
                      <span className="inline-flex items-center rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white">
                        Remote
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSaved((prev) => ({ ...prev, [casting.id]: !prev[casting.id] }));
                    }}
                    aria-label="Save casting"
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-neutral-600 backdrop-blur transition-colors hover:bg-white hover:text-neutral-900">
                    <Bookmark
                      size={15}
                      className={saved[casting.id] ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}
                    />
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      <Image src={casting.companyLogo} alt={casting.company} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold text-neutral-900">
                        {casting.title}
                      </h3>
                      <p className="text-sm text-neutral-500">{casting.company}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {casting.remote ? 'Remote' : casting.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {casting.applicants} applicants
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> Deadline {new Date(casting.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-neutral-900">
                    {casting.compensation}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
