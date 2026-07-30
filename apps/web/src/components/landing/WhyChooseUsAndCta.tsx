'use client';

import { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Globe2,
  TrendingUp,
  Users2,
} from 'lucide-react';
import DemoAuthModal from './DemoAuthModal';

const REASONS = [
  {
    icon: Sparkles,
    title: 'Built for creatives',
    desc: 'Portfolio-first profiles designed to showcase your best work, not just a resume.',
  },
  {
    icon: Zap,
    title: 'Fast castings',
    desc: 'Post a role or apply to one in minutes — no back-and-forth emails.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified professionals',
    desc: 'Badges, reviews, and real booking history keep the network trustworthy.',
  },
  {
    icon: Globe2,
    title: 'Global reach',
    desc: 'Connect with talent, brands, and venues across 64+ countries.',
  },
  {
    icon: TrendingUp,
    title: 'Grow your career',
    desc: 'Analytics on profile views, booking rates, and audience growth.',
  },
  {
    icon: Users2,
    title: 'A real community',
    desc: 'Follow, message, and collaborate — not just a listings directory.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Why creatives choose Trendsapio
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl border border-neutral-200/70 p-6 transition-shadow hover:shadow-md dark:border-neutral-800">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#a8862a]">
              <Icon className="h-5 w-5" />
            </div>
            <div className="text-sm font-semibold">{title}</div>
            <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const [authOpen, setAuthOpen] = useState(false);
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-20 text-center text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 0%, rgba(212,175,55,0.30) 0%, rgba(212,175,55,0) 70%)',
        }}
      />
      <div className="relative mx-auto max-w-2xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your next opportunity is on Trendsapio
        </h2>
        <p className="mt-3 text-white/70">
          Join thousands of designers, models, producers, and vendors
          already building their careers here.
        </p>
        <button
          type="button"
          onClick={() => setAuthOpen(true)}
          className="mt-8 rounded-full bg-[#D4AF37] px-8 py-3.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030]">
          Create your free profile
        </button>
      </div>

      {authOpen && (
        <DemoAuthModal
          open
          mode="signup"
          onClose={() => setAuthOpen(false)}
          onSwitchMode={() => {}}
        />
      )}
    </section>
  );
}
