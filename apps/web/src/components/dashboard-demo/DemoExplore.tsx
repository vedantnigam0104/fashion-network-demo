'use client';

/**
 * Explore -- expanded to cover multiple categories (Creators, Vendors,
 * Venues) instead of only people, each backed by its own known-good
 * mock data source. Previously this only ever queried
 * creator-profiles.json, so anything else a person expected to browse
 * here (vendors, venues) had nothing to show.
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Search, TrendingUp, MapPin, Star, Users } from 'lucide-react';
import { exploreService, type ExploreEntry } from '@/src/services/demoModuleServices';
import { landingService, type Vendor } from '@/src/services/landingService';
import { venueService, type Venue } from '@/src/services/venueCastingService';

type Category = 'creators' | 'vendors' | 'venues';

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'creators', label: 'Creators' },
  { key: 'vendors', label: 'Vendors' },
  { key: 'venues', label: 'Venues' },
];

export default function DemoExplore() {
  const [category, setCategory] = useState<Category>('creators');
  const [query, setQuery] = useState('');

  const [creators, setCreators] = useState<ExploreEntry[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  // Load all three sources once up front -- each has its own
  // known-working service, so a failure in one never blanks out the
  // others.
  useEffect(() => {
    Promise.allSettled([
      exploreService.search(''),
      landingService.getVendors(),
      venueService.getVenues(),
    ]).then(([c, v, ve]) => {
      if (c.status === 'fulfilled') setCreators(c.value);
      if (v.status === 'fulfilled') setVendors(v.value);
      if (ve.status === 'fulfilled') setVenues(ve.value);
      setLoading(false);
    });
  }, []);

  const q = query.trim().toLowerCase();

  const filteredCreators = creators.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q),
  );
  const filteredVendors = vendors.filter(
    (v) => !q || v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q) || v.location.toLowerCase().includes(q),
  );
  const filteredVenues = venues.filter(
    (v) => !q || v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q) || v.city.toLowerCase().includes(q),
  );

  const activeCount =
    category === 'creators' ? filteredCreators.length : category === 'vendors' ? filteredVendors.length : filteredVenues.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Explore</h1>
      <p className="mb-6 max-w-2xl text-base text-neutral-500">
        Discover creators, vendors, and venues across Trendsapio.
      </p>

      <div className="mb-6 flex gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === c.key ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="mb-8 max-w-2xl">
        <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-3 transition-shadow focus-within:ring-2 focus-within:ring-[#D4AF37]/30">
          <Search className="h-4 w-4 shrink-0 text-neutral-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${category}...`}
            className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
          />
        </div>
      </div>

      <div className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500">
        <TrendingUp className="h-4 w-4 text-[#D4AF37]" />
        {query ? `${activeCount} result${activeCount !== 1 ? 's' : ''} for "${query}"` : `Trending ${category}`}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {category === 'creators' && (
            <motion.div key="creators" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {filteredCreators.length === 0 ? (
                <p className="py-12 text-center text-sm text-neutral-500">No creators found for &quot;{query}&quot;.</p>
              ) : (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                  {filteredCreators.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ y: -4 }}
                      className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
                      <Link href={`/creator/${p.id}`}>
                        <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
                          <Image src={p.avatar} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="p-4">
                          <div className="truncate text-sm font-semibold text-neutral-900">{p.name}</div>
                          <div className="truncate text-xs capitalize text-neutral-500">{p.title}</div>
                          <div className="mt-2 flex items-center gap-1 text-xs text-neutral-400">
                            <MapPin className="h-3 w-3" /> {p.location}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {category === 'vendors' && (
            <motion.div key="vendors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {filteredVendors.length === 0 ? (
                <p className="py-12 text-center text-sm text-neutral-500">No vendors found for &quot;{query}&quot;.</p>
              ) : (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                  {filteredVendors.map((v, i) => (
                    <motion.div
                      key={v.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ y: -4 }}
                      className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
                      <Link href="/business-portal-describe-business">
                        <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
                          <Image src={v.avatar} alt={v.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="p-4">
                          <div className="truncate text-sm font-semibold text-neutral-900">{v.name}</div>
                          <div className="truncate text-xs text-neutral-500">{v.category}</div>
                          <div className="mt-2 flex items-center justify-between text-xs text-neutral-400">
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {v.location}</span>
                            <span className="flex items-center gap-1 font-medium text-neutral-700">
                              <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" /> {v.rating}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {category === 'venues' && (
            <motion.div key="venues" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {filteredVenues.length === 0 ? (
                <p className="py-12 text-center text-sm text-neutral-500">No venues found for &quot;{query}&quot;.</p>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredVenues.map((v, i) => (
                    <motion.div
                      key={v.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ y: -4 }}
                      className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
                      <Link href={`/venues/venue-detail/${v.id}`}>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                          <Image src={v.image} alt={v.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                        <div className="p-4">
                          <div className="truncate text-sm font-semibold text-neutral-900">{v.name}</div>
                          <div className="mt-1 flex items-center justify-between text-xs text-neutral-400">
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {v.city}</span>
                            <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {v.capacity}</span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
