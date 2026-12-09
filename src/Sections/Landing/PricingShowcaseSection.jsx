import { useState } from 'react';
import { DAuthAntigravityField } from './DAuthAntigravityField';
import { ArrowRightIcon, CheckIcon, InfoIcon } from './LandingIcons';
import { consoleUrl, landingUrl } from '../../config';

const freePlan = {
  name: 'Community',
  automatedEmailAllowance: '500',
  price: 'Free',
  period: '',
  desc: 'For developers, prototypes, and personal applications starting with zero friction.',
  cta: 'Start free',
  features: [
    '1 Project',
    '2,100 successful auth requests / mo',
    'All authentication providers',
    'Up to 2 custom signup fields',
    'Email OTP included',
    'Pay-as-you-go Mobile OTP',
  ],
};

const paidPlans = [
  {
    name: 'Growth',
    automatedEmailAllowance: '5,000',
    price: '₹499',
    period: '/ 30 days',
    desc: 'For startups and growing production apps.',
    popular: false,
    cta: 'Start Growth',
    features: [
      'Up to 2 Projects',
      '13,500 successful auth requests / mo',
      'UI theme & brand logo customization',
      'Up to 6 custom signup fields',
      'Location-Based Access Control',
      'Email OTP included · hosted SMS OTP uses credits',
    ],
  },
  {
    name: 'Scale',
    automatedEmailAllowance: '15,000',
    price: '₹999',
    period: '/ 30 days',
    desc: 'For production workloads and multi-app teams.',
    popular: true,
    badge: 'MOST POPULAR',
    cta: 'Start Scaling',
    features: [
      'Up to 3 Projects',
      '40,500 successful auth requests / mo',
      'Full brand UI customization',
      'Up to 12 custom signup fields',
      'Location-Based Access Control',
      'Priority engineering support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For organizations with custom volume and SLAs.',
    popular: false,
    cta: 'Contact sales',
    features: [
      'Custom project & request limits',
      'Unlimited custom signup fields',
      'Advanced access & compliance policies',
      'Custom integrations & SLA',
      'Partner agency white-label terms',
      'Dedicated onboarding support',
    ],
  },
];

function AutomatedEmailAllowance({ amount }) {
  return (
    <details className="min-w-0">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-sm font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-action [&::-webkit-details-marker]:hidden">
        <span>{amount ? amount + ' automated emails / month' : 'Custom automated email allowance'}</span>
        <InfoIcon className="h-3.5 w-3.5 shrink-0 text-brand-action" />
      </summary>
      <p className="mt-2 rounded-md border border-brand-line bg-brand-soft px-3 py-2 text-xs leading-relaxed text-slate-700">
        Includes template emails like welcome messages and notifications. Authentication OTP emails are excluded.
      </p>
    </details>
  );
}

export const PricingShowcaseSection = () => {
  const [selectedPlan, setSelectedPlan] = useState('Scale');

  return (
    <section
      id="pricing"
      className="landing-pricing-background relative overflow-hidden border-b border-slate-200 py-20 lg:py-28"
    >
      <DAuthAntigravityField />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] text-slate-900 leading-[1.1]">
            Authentication plans and <span className="text-brand-action">messaging allowances</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Compare completed-login quotas and automated email allowances. Hosted SMS OTP uses prepaid credits. Transactional SMS through Twilio is billed by Twilio.
          </p>
        </div>

        {/* Main Showcase Card */}
        <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-xs shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)] overflow-hidden">
          {/* Symmetrical 3-Column Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-b border-slate-200 bg-brand-canvas/70 text-center">
            <div className="px-6 py-5">
              <div className="text-2xl sm:text-3xl font-semibold text-brand-action tabular-nums">
                2,100
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Free Successful Logins / Mo
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="text-2xl sm:text-3xl font-semibold text-slate-900">
                ₹0 <span className="text-sm font-medium text-slate-500">/ month</span>
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Community Starter Plan
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                ₹0.40 <span className="text-sm font-medium text-slate-500">/ SMS</span>
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                India Mobile OTP Usage Rate
              </div>
            </div>
          </div>

          {/* Separated Free vs Paid Plans Layout */}
          <div className="landing-pricing-plans p-6 sm:p-8 lg:p-10 border-b border-slate-200 space-y-8">
            {/* Standalone Free Plan Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="rounded border border-slate-200 bg-brand-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-600">
                      Free Tier
                    </span>
                    <span className="font-mono text-xs text-brand-action font-medium">
                      No credit card required
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900">
                      {freePlan.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                      {freePlan.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-semibold tracking-tight text-slate-900">
                        {freePlan.price}
                      </span>
                      <span className="text-sm font-medium text-slate-500">forever</span>
                    </div>

                    <a href={consoleUrl('/sign-in')}
                      className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-medium text-slate-800 hover:bg-brand-canvas transition-colors cursor-pointer"
                    >
                      {freePlan.cta}
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-8">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3.5">
                    Included in Community Free
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5 leading-snug">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <AutomatedEmailAllowance amount={freePlan.automatedEmailAllowance} />
                    </li>
                    {freePlan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 leading-snug">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                          <CheckIcon className="w-3 h-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Visual Divider Between Free & Paid Plans */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-action">
                  Paid &amp; Production Plans
                </span>
              </div>
              <span className="text-xs sm:text-sm text-slate-500">
                Unlock custom brand themes, location-based access control &amp; higher monthly quotas
              </span>
            </div>

            {/* Spacious 3-Column Paid Plans Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {paidPlans.map((plan) => {
                const isSelected = selectedPlan === plan.name;
                return (
                  <div
                    key={plan.name}
                    onMouseEnter={() => setSelectedPlan(plan.name)}
                    className={`rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                      plan.popular
                        ? 'border-2 border-brand bg-brand-soft/45 shadow-sm'
                        : isSelected
                        ? 'border border-slate-300 bg-white shadow-xs'
                        : 'border border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h3 className="text-xl font-semibold text-slate-900">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                          <span className="rounded bg-brand-action px-2.5 py-1 font-mono text-[10.5px] font-medium text-white">
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-slate-500 min-h-[42px] leading-relaxed">
                        {plan.desc}
                      </p>

                      <div className="mt-5 mb-6 flex items-baseline gap-1.5">
                        <span className="text-4xl font-semibold tracking-tight text-slate-900">
                          {plan.price}
                        </span>
                        {plan.period && (
                          <span className="text-sm font-medium text-slate-500">
                            {plan.period}
                          </span>
                        )}
                      </div>

                      <a href={plan.name === 'Enterprise' ? landingUrl('/contact') : consoleUrl('/sign-in')}
                        className={`flex w-full h-11 items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          plan.popular
                            ? 'relative overflow-hidden bg-brand-action text-white hover:bg-brand-hover shadow-xs'
                            : 'border border-slate-300 bg-white text-slate-800 hover:bg-brand-canvas'
                        }`}
                      >
                        <span className="relative z-10">{plan.cta}</span>
                        {plan.popular && <span aria-hidden="true" className="animate-sheen pointer-events-none absolute inset-0" />}
                      </a>

                      <ul className="mt-7 pt-6 border-t border-slate-200/80 space-y-3 text-sm text-slate-700">
                        <li className="flex items-start gap-2.5 leading-snug">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                            <CheckIcon className="w-3 h-3" />
                          </span>
                          <AutomatedEmailAllowance amount={plan.automatedEmailAllowance} />
                        </li>
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 leading-snug">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                              <CheckIcon className="w-3 h-3" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fair Pricing Definition Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-brand-canvas/50 text-xs">
            <div className="px-6 py-4 flex items-start gap-2.5">
              <span className="mt-0.5 rounded bg-brand-soft border border-brand-line px-1.5 py-0.5 font-mono text-[10px] font-medium text-brand-action shrink-0">
                COUNTED
              </span>
              <p className="text-slate-600 leading-relaxed">
                <strong className="font-semibold text-slate-900">1 Request = 1 Completed Login:</strong>{' '}
                Completed sign-ins through your enabled authentication methods count toward the login quota.
              </p>
            </div>
            <div className="px-6 py-4 flex items-start gap-2.5">
              <span className="mt-0.5 rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-700 shrink-0">
                LOGIN QUOTA
              </span>
              <p className="text-slate-600 leading-relaxed">
                <strong className="font-semibold text-slate-900">Excluded from the login quota</strong>{' '}
                Page views, session creation, failed sign-ins, and expired or cancelled attempts.
              </p>
            </div>
          </div>

          {/* Centered CTA Footer */}
          <div className="px-6 py-6 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              Authentication email OTP is separate from automated emails. Accepted hosted SMS OTP sends and resends use prepaid credits on metered accounts.
            </p>
            <a href={consoleUrl('/sign-in')}
              className="group relative overflow-hidden inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-action px-6 text-xs font-medium text-white shadow-xs hover:bg-brand-hover transition-colors cursor-pointer"
            >
              <span className="relative z-10">
                Start with Community
              </span>
              <ArrowRightIcon className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              <span aria-hidden="true" className="animate-sheen pointer-events-none absolute inset-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
