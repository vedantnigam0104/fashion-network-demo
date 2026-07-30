'use client';

/**
 * Business -- this page never existed at all (only /business/edit did,
 * gated behind the dashboard auth layout), which is why clicking
 * "Business" in the public navbar had nowhere real to go and fell back
 * to Home. Built as a genuine public landing page for business
 * accounts, using the same mock vendor/business data shown elsewhere,
 * and reachable by both logged-out visitors and authenticated users.
 */

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Sparkles,
  MapPin,
  Star,
  ArrowRight,
  Briefcase,
  Users,
  TrendingUp,
} from 'lucide-react';

import DemoAuthModal from '@/src/components/landing/DemoAuthModal';
import {
  landingService,
  type Vendor,
} from '@/src/services/landingService';

export default function BusinessPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState<'login' | 'signup' | null>(null);

  useEffect(() => {
    landingService.getVendors().then((data) => {
      setVendors(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="w-full">
      {/* Hero */}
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
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs text-white/80 backdrop-blur"
          >
            <Sparkles size={14} className="text-[#D4AF37]" />
            9,400+ vendors and studios on Trendsapio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl"
          >
            Grow your business{' '}
            <span className="font-serif-accent italic text-[#D4AF37]">
              on Trendsapio
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl text-base text-white/70"
          >
            List your studio, agency, or vendor business, get discovered by
            producers and creatives, and manage bookings — all in one portal.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            type="button"
            onClick={() => setAuthOpen('signup')}
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]"
          >
            Create a Business Portal
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        </div>
      </section>

      {/* Why list your business */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              icon: Users,
              title: 'Reach the right clients',
              desc: 'Get discovered by producers, stylists, and creatives actively booking for real projects.',
            },
            {
              icon: Briefcase,
              title: 'Manage everything in one place',
              desc: 'Portfolio, pricing, availability, and inquiries — all inside your business portal.',
            },
            {
              icon: TrendingUp,
              title: 'Grow with real reviews',
              desc: 'Build a rating and review history that brings in repeat bookings.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-neutral-200/70 p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#a8862a]">
                <Icon className="h-5 w-5" />
              </div>

              <div className="text-sm font-semibold text-neutral-900">
                {title}
              </div>

              <p className="mt-1.5 text-sm text-neutral-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured businesses */}
      <section className="bg-neutral-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
            Featured businesses
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-2xl bg-neutral-200/60"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {vendors.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg"
                >
                  <Link
                    href={`/vendors/${v.id}`}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                      <Image
                        src={v.avatar}
                        alt={v.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="p-4">
                      <div className="truncate text-sm font-semibold text-neutral-900">
                        {v.name}
                      </div>

                      <div className="truncate text-xs text-neutral-500">
                        {v.category}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-xs text-neutral-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {v.location}
                        </span>

                        <span className="flex items-center gap-1 font-medium text-neutral-700">
                          <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" />
                          {v.rating} ({v.reviews})
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-neutral-900 py-16 text-center text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(50% 50% at 50% 0%, rgba(212,175,55,0.30) 0%, rgba(212,175,55,0) 70%)',
          }}
        />

        <div className="relative mx-auto max-w-2xl px-6">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Ready to list your business?
          </h2>

          <p className="mt-3 text-white/70">
            Join thousands of vendors already booking clients through
            Trendsapio.
          </p>

          <button
            type="button"
            onClick={() => setAuthOpen('signup')}
            className="mt-8 rounded-full bg-[#D4AF37] px-8 py-3.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]"
          >
            Get Started
          </button>
        </div>
      </section>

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