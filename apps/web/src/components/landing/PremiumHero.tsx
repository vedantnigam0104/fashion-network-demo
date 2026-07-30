'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, LogIn, ArrowRight, Search, MapPin } from 'lucide-react';
import DemoAuthModal from './DemoAuthModal';
import { landingService, type Designer, type Vendor } from '@/src/services/landingService';
import { venueService, type Venue } from '@/src/services/venueCastingService';
import { getCookie } from '@/src/context/cookieUtils';

const TRENDING_SEARCHES = [
  'Couture Designers',
  'Runway Models',
  'Photography Studios',
  'Bridal Ateliers',
  'Casting Calls',
];

type SearchResult = {
  id: string;
  name: string;
  meta: string;
  location: string;
  image: string;
  kind: 'Designer' | 'Vendor' | 'Venue';
};

/**
 * Hero — search is now a real, functional inline live-search (was
 * routing to '/search', a page gated behind the authenticated
 * dashboard layout — meaning a logged-out visitor searching from the
 * landing page got silently redirected away by the middleware and the
 * search appeared completely broken). Aggregates Designers, Vendors,
 * and Venues from the same mock data already used across the landing
 * page's Featured sections, so results always load.
 */
export default function PremiumHero() {
  const router = useRouter();
  const [authOpen, setAuthOpen] = useState<'login' | 'signup' | null>(null);
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [designers, setDesigners] = useState<Designer[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);

  useEffect(() => {
    setIsLoggedIn(Boolean(getCookie('UserToken')));
  }, []);

  useEffect(() => {
    Promise.allSettled([
      landingService.getDesigners(),
      landingService.getVendors(),
      venueService.getVenues(),
    ]).then(([d, v, ve]) => {
      if (d.status === 'fulfilled') setDesigners(d.value);
      if (v.status === 'fulfilled') setVendors(v.value);
      if (ve.status === 'fulfilled') setVenues(ve.value);
    });
  }, []);

  const q = query.trim().toLowerCase();

  const results: SearchResult[] = q
    ? [
        ...designers
          .filter((d) => d.name.toLowerCase().includes(q) || d.title.toLowerCase().includes(q) || d.location.toLowerCase().includes(q))
          .map((d) => ({ id: d.id, name: d.name, meta: d.title, location: d.location, image: d.avatar, kind: 'Designer' as const })),
        ...vendors
          .filter((v) => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q) || v.location.toLowerCase().includes(q))
          .map((v) => ({ id: v.id, name: v.name, meta: v.category, location: v.location, image: v.avatar, kind: 'Vendor' as const })),
        ...venues
          .filter((v) => v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q) || v.city.toLowerCase().includes(q))
          .map((v) => ({ id: v.id, name: v.name, meta: v.type, location: v.city, image: v.image, kind: 'Venue' as const })),
      ].slice(0, 6)
    : [];

  const handleTrendingClick = (s: string) => {
    setQuery(s);
    setFocused(true);
  };

  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-neutral-900 pt-16 md:pt-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(60% 60% at 20% 15%, rgba(212,175,55,0.25) 0%, rgba(212,175,55,0) 60%), radial-gradient(50% 50% at 85% 10%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 60%)',
        }}
      />
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-4 py-20 text-center md:px-6 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs text-white/80 backdrop-blur">
          <Sparkles size={14} className="text-[#D4AF37]" />
          128,000+ verified creative professionals, ready to book
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl">
          Where fashion&apos;s best talent
          <br />
          find their{' '}
          <span className="font-serif-accent italic text-[#D4AF37]">
            next opportunity
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
          Search, compare, and book verified designers, models, photographers,
          producers, vendors, and venues — with real portfolios, transparent
          pricing, and direct messaging.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mt-8 w-full max-w-2xl">
          <div className="flex items-center gap-2 rounded-full bg-white/95 px-5 py-4 shadow-xl">
            <Search className="h-5 w-5 shrink-0 text-neutral-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              placeholder="Search designers, vendors, venues, or cities..."
              className="w-full bg-transparent text-base text-neutral-900 outline-none placeholder:text-neutral-400"
            />
          </div>

          {/* Live results dropdown -- works pre-authentication, no gated route */}
          <AnimatePresence>
            {focused && q && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-white text-left shadow-2xl">
                {results.length === 0 ? (
                  <p className="px-5 py-4 text-sm text-neutral-500">No matches for &quot;{query}&quot;.</p>
                ) : (
                  <div className="max-h-80 overflow-y-auto py-2">
                    {results.map((r) => (
                      <button
                        key={`${r.kind}-${r.id}`}
                        type="button"
                        onClick={() => {
                          setFocused(false);
                          const anchorId =
                            r.kind === 'Designer' ? 'designers' : r.kind === 'Vendor' ? 'vendors' : 'venues';
                          document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="flex w-full items-center gap-3 px-5 py-2.5 text-left transition-colors hover:bg-neutral-50">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                          <Image src={r.image} alt={r.name} fill className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium text-neutral-900">{r.name}</div>
                          <div className="flex items-center gap-2 text-xs text-neutral-400">
                            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600">{r.kind}</span>
                            <span>{r.meta}</span>
                            <span className="flex items-center gap-0.5"><MapPin size={10} /> {r.location}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                <div className="border-t border-neutral-100 px-5 py-3 text-center text-xs text-neutral-400">
                  Click a result to see the full category below
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-white/50">Popular:</span>
            {TRENDING_SEARCHES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleTrendingClick(s)}
                className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70 transition-colors hover:border-[#D4AF37] hover:text-white">
                {s}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          {isLoggedIn ? (
            <button
              type="button"
              onClick={() => router.push('/home')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]">
              Go to Dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setAuthOpen('signup')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]">
                Join Trendsapio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => setAuthOpen('login')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:scale-[1.02] hover:bg-white/10 active:scale-[0.97]">
                <LogIn className="h-4 w-4" />
                Log In
              </button>
            </>
          )}
        </motion.div>
      </div>

      {authOpen && (
        <DemoAuthModal
          open
          mode={authOpen}
          onClose={() => setAuthOpen(null)}
          onSwitchMode={(m) => setAuthOpen(m)}
        />
      )}
    </section>
  );
}
