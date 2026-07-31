'use client';

/**
 * Public Castings (pre-authentication) -- rebuilt to match the exact
 * same design system and data source as the authenticated
 * /castings/list page (DemoCastingsList), which previously used the old
 * <CastingList /> component with the old red/black hero styling and a
 * different data path entirely. Now both surfaces render identical
 * cards from the same castingService, so the UI and data are
 * consistent whether you're logged in or not.
 *
 * Since this page is reachable pre-authentication, casting cards and
 * "Post a Casting" open the sign-up modal instead of navigating to the
 * authenticated /castings/casting-details and /castings/post-casting
 * routes (which sit behind the dashboard auth gate) -- same pattern
 * already used by the landing page Hero's live search.
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, MapPin, Clock, Users, Bookmark, ArrowRight } from 'lucide-react';
import DemoAuthModal from '@/src/components/landing/DemoAuthModal';
import { castingNewService, type Casting } from '@/src/services/castingNewService';

export default function CastingsPage() {
  const [castings, setCastings] = useState<Casting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [authOpen, setAuthOpen] = useState<'login' | 'signup' | null>(null);

  useEffect(() => {
    castingNewService.getCastings().then((data) => {
      setCastings(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="w-full">
      {/* Hero -- matches the landing page PremiumHero's gold/neutral system exactly */}
      <section className="relative overflow-hidden bg-neutral-900 py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(60% 60% at 20% 15%, rgba(212,175,55,0.25) 0%, rgba(212,175,55,0) 60%), radial-gradient(50% 50% at 85% 10%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 60%)',
          }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs text-white/80 backdrop-blur">
            <Sparkles size={14} className="text-[#D4AF37]" />
            Open casting calls, updated daily
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
            Find castings and auditions{' '}
            <span className="font-serif-accent italic text-[#D4AF37]">near you</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl text-base text-white/70">
            Hire artists and creatives for your next production, or apply to roles from brands and studios across the network.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            type="button"
            onClick={() => setAuthOpen('signup')}
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]">
            Post a Casting
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        </div>
      </section>

      {/* Same card recipe and same data source as the authenticated /castings/list page */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-2 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
          Open Castings
        </h2>
        <p className="mb-8 max-w-2xl text-base text-neutral-500">
          Sign up to apply, save roles, and message casting directors directly.
        </p>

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
                className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg"
                onClick={() => setAuthOpen('signup')}>
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                  <Image
                    src={casting.images[0]}
                    alt={casting.projectTitle}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/90 px-2.5 py-1 text-xs font-medium capitalize text-neutral-900">
                      {casting.productionType}
                    </span>
                    {casting.remoteOpportunity && (
                      <span className="inline-flex items-center rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white">
                        Remote
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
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
                      <Image src={casting.productionCompanyName} alt={casting.productionCompanyName} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold text-neutral-900">
                        {casting.projectTitle}
                      </h3>
                      <p className="text-sm text-neutral-500">{casting.productionCompanyName}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {casting.remoteOpportunity ? 'Remote' : casting.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {casting.roles.length} role{casting.roles.length !== 1 ? 's' : ''}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> Expires {new Date(casting.listingExpirationDateStr).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-neutral-900">
                    {casting.compensationBudgetDetailsType}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {authOpen && (
        <DemoAuthModal
          open
          mode={authOpen}
          onClose={() => setAuthOpen(null)}
          onSwitchMode={(m) => setAuthOpen(m)}
        />
      )}
    </div>
  );
}
