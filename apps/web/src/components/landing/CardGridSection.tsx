'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users, Star, Calendar } from 'lucide-react';

import { landingService } from '@/src/services/landingService';

interface BusinessCard {
  id: string;
  name: string;
  category?: string;
  location?: string;
  image?: string;
  avatar?: string;
  rating?: number;
  reviews?: number;
  priceFrom?: number;
  priceRange?: string;
  capacity?: number;
  date?: string;
  attendees?: number;
}

const LOADERS = {
  vendors: landingService.getVendors,
  venues: landingService.getVenues,
  events: landingService.getEvents,
} as const;

/**
 * Matches Project A's (ThreadWire) EventCard/VenueCard recipe: 16:10
 * cover, gold accent category badge, whileHover y:-4 lift + shadow-lg.
 */
export default function CardGridSection({
  title,
  subtitle,
  dataType,
  dark = false,
}: {
  title: string;
  subtitle: string;
  dataType: keyof typeof LOADERS;
  dark?: boolean;
}) {
  const [items, setItems] = useState<BusinessCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;
    LOADERS[dataType]()
      .then((data) => {
        if (mounted) {
          setItems(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setError(true);
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataType]);

  return (
    <section id={dataType} className={`${dark ? 'bg-neutral-900 text-white' : 'bg-neutral-50 dark:bg-neutral-950/40'} scroll-mt-24 py-16`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className={`mt-1 text-sm ${dark ? 'text-white/60' : 'text-neutral-500'}`}>
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {error ? (
            <p className={`col-span-full text-center text-sm ${dark ? 'text-white/50' : 'text-neutral-400'}`}>
              Couldn&apos;t load this section right now.
            </p>
          ) : loading
            ? [...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`h-64 animate-pulse rounded-2xl ${dark ? 'bg-white/5' : 'bg-neutral-200/60 dark:bg-neutral-800/60'}`}
                />
              ))
            : items.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className={`group overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg ${dark ? 'border-white/10 bg-white/5' : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900'}`}>
                  <Link href={`/${dataType}/${item.id}`}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                      <Image
                        src={item.image ?? item.avatar ?? '/images/events/events-banner-image.jpg'}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {item.category && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/90 px-2.5 py-1 text-xs font-medium text-neutral-900">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="truncate text-sm font-semibold">
                        {item.name}
                      </div>
                      <div
                        className={`mt-3 flex items-center gap-3 text-xs ${dark ? 'text-white/50' : 'text-neutral-400'}`}>
                        {item.location && (
                          <span className="flex items-center gap-1 truncate">
                            <MapPin className="h-3 w-3" /> {item.location}
                          </span>
                        )}
                        {item.rating && (
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" />
                            {item.rating} ({item.reviews})
                          </span>
                        )}
                        {item.capacity && (
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" /> {item.capacity}
                          </span>
                        )}
                        {item.date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(item.date).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        )}
                      </div>
                      {(item.priceFrom || item.priceRange) && (
                        <div className="mt-2 text-xs font-medium">
                          {item.priceFrom
                            ? `From $${item.priceFrom.toLocaleString()}`
                            : item.priceRange}
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}