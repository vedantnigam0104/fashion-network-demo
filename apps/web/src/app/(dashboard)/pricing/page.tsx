'use client';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';

const PLANS = [
  { name: 'Starter', price: 'Free', features: ['Public portfolio', 'Apply to castings', 'Basic messaging'], highlighted: false },
  { name: 'Pro', price: '$24', period: '/mo', features: ['Everything in Starter', 'Priority in search', 'Advanced analytics', 'Verified badge'], highlighted: true },
  { name: 'Studio', price: '$79', period: '/mo', features: ['Everything in Pro', 'Multi-user business portal', 'Bulk casting management'], highlighted: false },
];

export default function PricingPage() {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-2 text-center text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Membership Plans</h1>
      <p className="mb-10 text-center text-neutral-500">Start free. Upgrade when you&apos;re ready to grow faster.</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {PLANS.map((plan) => (
          <div key={plan.name} className={`rounded-2xl border p-6 ${plan.highlighted ? 'border-[#D4AF37] bg-neutral-900 text-white shadow-xl' : 'border-neutral-200 bg-white'}`}>
            {plan.highlighted && <div className="mb-3 inline-flex items-center rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-neutral-900">Most Popular</div>}
            <div className="text-sm font-medium">{plan.name}</div>
            <div className="mt-2 flex items-baseline gap-1"><span className="text-3xl font-semibold">{plan.price}</span>{plan.period && <span className="text-sm opacity-70">{plan.period}</span>}</div>
            <ul className="mt-5 space-y-2.5">
              {plan.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0" /> {f}</li>)}
            </ul>
            <button type="button" onClick={() => router.push('/settings-privacy')}
              className={`mt-6 w-full rounded-full py-2.5 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.97] ${plan.highlighted ? 'bg-[#D4AF37] text-neutral-900 hover:bg-[#c4a030]' : 'bg-neutral-900 text-white hover:bg-neutral-800'}`}>
              {plan.name === 'Starter' ? 'Current Plan' : 'Upgrade'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
