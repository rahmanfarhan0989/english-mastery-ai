import React from 'react';
import { Check } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
import { useApp } from '../../context/AppContext';
import type { PlanTier } from '../../types/domain';

const TIERS: Array<{
  id: PlanTier;
  name: string;
  price: string;
  features: string[];
}> = [
  {
    id: 'free',
    name: 'Free',
    price: '৳0 / month',
    features: [
      'Foundation (A0–A1) lessons',
      'Daily quiz & 15-min Placement Test',
      'Streak, XP & Spaced Repetition',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '৳399 / month',
    features: [
      'All levels (A0 to B2 + Career Skills)',
      'AI Speaking & Writing feedback (daily limit)',
      'Offline lesson downloads (App)',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '৳899 / month',
    features: [
      'Everything in Premium',
      'Full IELTS Mock Tests (Estimated Band)',
      'Human teacher feedback & certificates',
    ],
  },
];

export const PricingPage: React.FC = () => {
  const { profile, setPlanTier } = useApp();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 space-y-8">
      <SeoHead
        title="Pricing — Free, Premium & Pro | English Mastery AI"
        description="Affordable plans via bKash, Nagad, and Card. Start free with Foundation lessons and daily quizzes."
      />
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Simple, Transparent Pricing
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Web payment via bKash, Nagad &amp; Card · Daily AI usage caps keep costs sustainable.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {TIERS.map((tier) => {
          const active = profile.plan === tier.id;
          return (
            <div
              key={tier.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between ${
                tier.id === 'premium'
                  ? 'border-emerald-500 bg-emerald-500/5'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{tier.name}</h2>
                <p className="mt-2 text-2xl font-extrabold text-emerald-600">{tier.price}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => void setPlanTier(tier.id)}
                className={`mt-6 w-full rounded-xl py-2.5 text-sm font-bold transition ${
                  active
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-default'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                }`}
              >
                {active ? 'Current Plan (Demo)' : `Switch to ${tier.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
