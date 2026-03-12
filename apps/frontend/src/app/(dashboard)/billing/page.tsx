'use client';

import { useState } from 'react';
import { useAuthContext } from '@/context/AuthContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Modal } from '@/components/ui/modal';
import { Check, CreditCard, Zap, ArrowRight, Receipt } from 'lucide-react';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    words: 5000,
    features: [
      '5,000 words / month',
      'AI translation only',
      '10 languages',
      'API access (100 req/day)',
      'Email support',
    ],
    color: 'slate',
    cta: 'Current Plan',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    period: 'month',
    words: 50000,
    features: [
      '50,000 words / month',
      'AI + Human Review',
      '100+ languages',
      'Unlimited API access',
      'Translation Memory',
      'Custom Glossary',
      'Priority support',
    ],
    color: 'brand',
    cta: 'Upgrade to Pro',
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 199,
    period: 'month',
    words: 250000,
    features: [
      '250,000 words / month',
      'AI + Human Review',
      '100+ languages',
      'Dedicated account manager',
      'Advanced analytics',
      'SLA guarantee',
      'Custom integrations',
      'SSO / SAML',
    ],
    color: 'violet',
    cta: 'Upgrade to Business',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    period: 'month',
    words: null,
    features: [
      'Unlimited words',
      'Human expert translators',
      'Custom workflow',
      'On-premise deployment',
      'Dedicated infrastructure',
      'SLA 99.99%',
      '24/7 phone support',
    ],
    color: 'amber',
    cta: 'Contact Sales',
  },
] as const;

const MOCK_INVOICES = [
  { id: 'INV-001', date: '2025-06-01', amount: 49, status: 'paid' },
  { id: 'INV-002', date: '2025-05-01', amount: 49, status: 'paid' },
  { id: 'INV-003', date: '2025-04-01', amount: 49, status: 'paid' },
];

export default function BillingPage() {
  const { user } = useAuthContext();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const currentPlan = 'pro';
  const wordsUsed = 28560;
  const wordLimit = 50000;
  const usagePct = Math.round((wordsUsed / wordLimit) * 100);

  const handleSelectPlan = (planId: string) => {
    if (planId === currentPlan) return;
    setSelectedPlan(planId);
    setShowUpgradeModal(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Billing</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Manage your subscription and payment details.
        </p>
      </div>

      {/* Current plan summary */}
      <div className="bg-gradient-to-r from-brand-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-indigo-200" />
              <span className="text-indigo-200 text-sm font-medium">Current Plan</span>
            </div>
            <h2 className="text-2xl font-bold">Pro Plan</h2>
            <p className="text-indigo-200 text-sm mt-1">
              $49/month · Renews on July 1, 2025
            </p>
          </div>
          <div className="text-right">
            <p className="text-indigo-200 text-sm mb-1">Monthly Usage</p>
            <p className="text-3xl font-bold">
              {wordsUsed.toLocaleString()}
              <span className="text-lg text-indigo-200 font-normal">
                /{wordLimit.toLocaleString()}
              </span>
            </p>
            <div className="mt-2 h-2 bg-white/20 rounded-full w-48 overflow-hidden ml-auto">
              <div
                className="h-full bg-white rounded-full"
                style={{ width: `${usagePct}%` }}
              />
            </div>
            <p className="text-indigo-200 text-xs mt-1">{usagePct}% used</p>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Payment Method
          </h2>
          <Button variant="outline" size="sm">
            Update
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Visa ending in 4242
            </p>
            <p className="text-xs text-slate-500">Expires 12/2026</p>
          </div>
          <Badge variant="success" className="ml-auto">
            Default
          </Badge>
        </div>
      </div>

      {/* Plans */}
      <div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          Choose a Plan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {PLANS.map((plan) => {
            const isCurrentPlan = plan.id === currentPlan;
            return (
              <div
                key={plan.id}
                className={`relative bg-white dark:bg-slate-800 rounded-2xl border p-5 flex flex-col ${
                  plan.popular
                    ? 'border-brand-500 ring-1 ring-brand-500'
                    : isCurrentPlan
                    ? 'border-brand-200 dark:border-brand-800'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="bg-brand-600 text-white text-xs px-3">
                      Most Popular
                    </Badge>
                  </div>
                )}
                {isCurrentPlan && !plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="success" className="text-xs px-3">
                      Current
                    </Badge>
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-lg">
                    {plan.name}
                  </h3>
                  <div className="mt-2">
                    {plan.price !== null ? (
                      <span className="text-3xl font-bold text-slate-900 dark:text-white">
                        ${plan.price}
                        <span className="text-base font-normal text-slate-500">/mo</span>
                      </span>
                    ) : (
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">
                        Custom
                      </span>
                    )}
                  </div>
                  {plan.words && (
                    <p className="text-xs text-slate-500 mt-1">
                      {plan.words.toLocaleString()} words/month
                    </p>
                  )}
                </div>

                <ul className="space-y-2 flex-1 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={isCurrentPlan ? 'outline' : plan.popular ? 'primary' : 'outline'}
                  size="sm"
                  className="w-full"
                  disabled={isCurrentPlan}
                  onClick={() => handleSelectPlan(plan.id)}
                >
                  {isCurrentPlan ? 'Current Plan' : plan.cta}
                  {!isCurrentPlan && <ArrowRight className="w-3.5 h-3.5 ml-1.5" />}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Invoices */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Invoice History
          </h2>
          <Button variant="outline" size="sm">
            <Receipt className="w-3.5 h-3.5 mr-1.5" />
            Download All
          </Button>
        </div>
        <div className="space-y-2">
          {MOCK_INVOICES.map((inv) => (
            <div
              key={inv.id}
              className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0"
            >
              <div className="flex items-center gap-3">
                <Receipt className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {inv.id}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(inv.date).toLocaleDateString('en-US', { dateStyle: 'long' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  ${inv.amount.toFixed(2)}
                </span>
                <Badge variant="success" className="text-xs">
                  Paid
                </Badge>
                <Button variant="ghost" size="sm" className="text-xs">
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade Modal */}
      <Modal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        title="Upgrade Plan"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            You&apos;re about to upgrade to the{' '}
            <span className="font-semibold capitalize">{selectedPlan}</span> plan.
            You&apos;ll be charged immediately on a pro-rated basis.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="md" onClick={() => setShowUpgradeModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="md" onClick={() => setShowUpgradeModal(false)}>
              Confirm Upgrade
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
