import Link from 'next/link';
import { Check, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    description: 'Perfect for individuals and small projects.',
    words: '5,000',
    features: [
      '5,000 words / month',
      'AI translation only',
      '10 languages',
      'API access (100 req/day)',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Get started free',
    href: '/signup',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    period: 'month',
    description: 'For growing teams that need more power.',
    words: '50,000',
    features: [
      '50,000 words / month',
      'AI + Human Review',
      '100+ languages',
      'Unlimited API access',
      'Translation Memory',
      'Custom Glossary',
      'Webhook notifications',
      'Priority support',
    ],
    cta: 'Start Pro trial',
    href: '/signup?plan=pro',
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 199,
    period: 'month',
    description: 'For organizations with serious localization needs.',
    words: '250,000',
    features: [
      '250,000 words / month',
      'AI + Human Review',
      '100+ languages',
      'Advanced analytics',
      'Dedicated account manager',
      'SLA guarantee',
      'Custom integrations',
      'SSO / SAML',
      '24/7 phone support',
    ],
    cta: 'Start Business trial',
    href: '/signup?plan=business',
    popular: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    period: 'month',
    description: 'Custom solutions for large enterprises.',
    words: 'Unlimited',
    features: [
      'Unlimited words',
      'Human expert translators',
      'Custom workflow automation',
      'On-premise deployment option',
      'Dedicated infrastructure',
      '99.99% uptime SLA',
      'Custom pricing',
      'White-label options',
    ],
    cta: 'Contact Sales',
    href: '/contact?type=enterprise',
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-sm font-medium mb-4">
            Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Start free and scale as you grow. No hidden fees, no surprises.
            Cancel anytime.
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                plan.popular
                  ? 'border-brand-500 bg-brand-600 text-white shadow-xl shadow-brand-500/20 ring-1 ring-brand-500 scale-[1.02]'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-3 py-1 bg-amber-400 text-amber-900 rounded-full text-xs font-bold shadow-sm">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-5">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    plan.popular ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {plan.description}
                </p>

                <div className="flex items-baseline gap-1">
                  {plan.price !== null ? (
                    <>
                      <span
                        className={`text-4xl font-bold ${
                          plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        ${plan.price}
                      </span>
                      <span
                        className={`text-sm ${
                          plan.popular ? 'text-indigo-200' : 'text-slate-500'
                        }`}
                      >
                        /month
                      </span>
                    </>
                  ) : (
                    <span
                      className={`text-3xl font-bold ${
                        plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      Custom
                    </span>
                  )}
                </div>

                <p
                  className={`text-xs mt-1 ${
                    plan.popular ? 'text-indigo-200' : 'text-slate-400'
                  }`}
                >
                  {plan.words} words/month
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'text-indigo-200' : 'text-green-500'
                      }`}
                    />
                    <span
                      className={
                        plan.popular
                          ? 'text-indigo-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href={plan.href}>
                <Button
                  variant={plan.popular ? 'secondary' : plan.id === 'enterprise' ? 'outline' : 'primary'}
                  size="md"
                  className={`w-full ${
                    plan.popular
                      ? 'bg-white text-brand-700 hover:bg-indigo-50 font-semibold'
                      : ''
                  }`}
                >
                  {plan.cta}
                  {plan.id !== 'enterprise' && (
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  )}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ nudge */}
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-10">
          All plans include a 14-day free trial. No credit card required for Free plan.{' '}
          <Link href="/faq" className="text-brand-600 hover:text-brand-700 font-medium">
            See FAQ →
          </Link>
        </p>
      </div>
    </section>
  );
}
