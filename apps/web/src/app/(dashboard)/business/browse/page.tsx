'use client';

/**
 * Business (authenticated) -- the authenticated navbar's "Business"
 * link previously pointed to /business, which lives under the public
 * (auth) route group. Navigating there from inside the dashboard
 * exited the dashboard layout entirely, which is exactly why the
 * navbar reverted to the pre-authentication one and the spacing broke
 * (this route never inherited the dashboard's fixed-navbar content
 * offset). Fixed the same way Castings already does it: a separate
 * authenticated route (this page) instead of reusing the public one.
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Briefcase, Users, TrendingUp, MessageSquare } from 'lucide-react';
import { landingService, type Vendor } from '@/src/services/landingService';

export default function BusinessBrowsePage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    landingService.getVendors().then((data) => {
      setVendors(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Business</h1>
          <p className="mt-1 max-w-xl text-base text-neutral-500">
            Discover vendors and studios, or list your own business on THREADWIRE.
          </p>
        </div>
        <Link
          href="/business-portal-describe-business"
          className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97]">
          Create a Business Portal
        </Link>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { icon: Users, title: 'Reach the right clients', desc: 'Get discovered by producers and creatives actively booking.' },
          { icon: Briefcase, title: 'Manage everything in one place', desc: 'Portfolio, pricing, availability, and inquiries in one portal.' },
          { icon: TrendingUp, title: 'Grow with real reviews', desc: 'Build a rating history that brings in repeat bookings.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-neutral-200 p-5">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#a8862a]">
              <Icon className="h-4 w-4" />
            </div>
            <div className="text-sm font-semibold text-neutral-900">{title}</div>
            <p className="mt-1 text-xs text-neutral-500">{desc}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-5 text-xl font-semibold tracking-tight text-neutral-900">Featured businesses</h2>
      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vendors.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image src={v.avatar} alt={v.name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <div className="truncate text-sm font-semibold text-neutral-900">{v.name}</div>
                <div className="truncate text-xs text-neutral-500">{v.category}</div>
                <div className="mt-2 flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {v.location}</span>
                  <span className="flex items-center gap-1 font-medium text-neutral-700">
                    <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" /> {v.rating} ({v.reviews})
                  </span>
                </div>
                <Link
                  href="/messenger/messenger-dashboard"
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-900">
                  <MessageSquare className="h-3.5 w-3.5" /> Contact
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
