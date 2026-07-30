'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import DemoAuthModal from './DemoAuthModal';
import { landingService, type Faq } from '@/src/services/landingService';

const PLANS = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Build your profile and get discovered.',
    features: ['Public portfolio', 'Apply to castings', 'Basic messaging', 'Community access'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$24',
    period: '/mo',
    description: 'For working professionals who book regularly.',
    features: [
      'Everything in Starter',
      'Priority in search results',
      'Advanced portfolio analytics',
      'Unlimited saved lists',
      'Verified badge',
    ],
    highlighted: true,
  },
  {
    name: 'Studio',
    price: '$79',
    period: '/mo',
    description: 'For agencies, producers, and businesses.',
    features: [
      'Everything in Pro',
      'Multi-user business portal',
      'Bulk casting management',
      'Dedicated account support',
      'Custom branding',
    ],
    highlighted: false,
  },
];

export function PremiumMembershipSection() {
  const [authOpen, setAuthOpen] = useState<'login' | 'signup' | null>(null);
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Membership built for every stage of your career
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Start free. Upgrade when you&apos;re ready to grow faster.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border p-6 ${
              plan.highlighted
                ? 'border-[#D4AF37] bg-neutral-900 text-white shadow-xl'
                : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900'
            }`}>
            {plan.highlighted && (
              <div className="mb-3 inline-flex items-center rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-neutral-900">
                Most Popular
              </div>
            )}
            <div className="text-sm font-medium">{plan.name}</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl font-semibold">{plan.price}</span>
              {plan.period && (
                <span className="text-sm opacity-70">{plan.period}</span>
              )}
            </div>
            <p
              className={`mt-2 text-xs ${plan.highlighted ? 'opacity-80' : 'text-muted-foreground'}`}>
              {plan.description}
            </p>
            <ul className="mt-5 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setAuthOpen('signup')}
              className={`mt-6 w-full rounded-full py-2.5 text-sm font-semibold transition-colors ${
                plan.highlighted
                  ? 'bg-[#D4AF37] text-neutral-900 hover:bg-[#c4a030]'
                  : 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900'
              }`}>
              Get Started
            </button>
          </div>
        ))}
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

export function FAQSection() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    landingService.getStatsAndFaqs().then((d) => setFaqs(d.faqs));
  }, []);

  return (
    <section className="bg-neutral-50 py-16 dark:bg-neutral-900/40 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium">
                {f.q}
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${open === i ? 'rotate-180 text-[#D4AF37]' : ''}`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-sm text-muted-foreground">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
