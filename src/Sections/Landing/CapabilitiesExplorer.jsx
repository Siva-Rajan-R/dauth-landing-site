import { useState } from 'react';
import {
  CheckIcon,
  OneTimeLinkIcon,
  OAuthNodesIcon,
  PalettePortalIcon,
  ShieldLockIcon,
  TerminalApiIcon,
  OtpEnvelopeIcon,
} from './LandingIcons';

const pillars = [
  {
    id: 'session',
    tabLabel: 'Hosted authentication',
    title: 'Create a template and start a session',
    subtitle: 'Sign-in and sign-up URLs',
    description: 'Create a named authentication template in the console, then use its ID and your account client secret to start a session from your backend.',
    highlights: [
      'Open the sign-in or sign-up URL returned by DAuth',
      'Choose the destination for completed sign-ins in your template',
      'Redeem the callback code once to receive a signed JWT',
      'Attach application context when starting the session',
    ],
    specTitle: 'Authentication API',
    specRows: [
      { key: 'Start a session', value: 'POST /auth' },
      { key: 'Exchange the code', value: 'POST /auth/authenticated-user' },
      { key: 'User records', value: 'Stored and managed by your application' },
    ],
    Icon: OneTimeLinkIcon,
  },
  {
    id: 'providers',
    tabLabel: 'Sign-in methods',
    title: 'Choose how people sign in',
    subtitle: 'Social login, passwords, and OTP',
    description: 'Set the methods available in each authentication template. Configure your own supported OAuth apps or use the DAuth defaults.',
    highlights: [
      'Enable Google, GitHub, Facebook, and Microsoft independently',
      'Use your application’s verification webhook for password sign-in',
      'Offer email or mobile OTP with per-template resend settings',
    ],
    specTitle: 'OAuth and OTP setup',
    specRows: [
      { key: 'Social login', value: 'Google, GitHub, Facebook, Microsoft' },
      { key: 'Email OTP', value: 'DAuth default or your selected template' },
      { key: 'Hosted mobile OTP', value: 'Prepaid SMS OTP credits' },
    ],
    Icon: OAuthNodesIcon,
  },
  {
    id: 'branding',
    tabLabel: 'Branding and signup fields',
    title: 'Make hosted sign-in match your app',
    subtitle: 'Themes, logos, and form fields',
    description: 'Customize the hosted experience and preview it as you work. Use separate settings for sign-in and sign-up when the flows need different designs.',
    highlights: [
      'Customize logos, colors, typography, backgrounds, and approved CSS options',
      'Add signup fields for details like company or workspace',
      'Preview sign-in and sign-up in desktop and mobile views',
    ],
    specTitle: 'Template controls',
    specRows: [
      { key: 'Appearance', value: 'Preset themes and custom styling' },
      { key: 'Signup form', value: 'Custom fields, subject to plan limits' },
      { key: 'Output', value: 'Custom fields in the authentication response claims' },
    ],
    Icon: PalettePortalIcon,
  },
  {
    id: 'email',
    tabLabel: 'Email automation',
    title: 'Create and send personalized emails',
    subtitle: 'Reusable HTML and plain-text templates',
    description: 'Write the subject and body once, then pass recipient-specific values when your application triggers an email.',
    highlights: [
      'Use named or numbered variables in the subject and body',
      'Preview messages with sample values and send a test email',
      'Choose DAuth’s default sender or your own verified sender',
      'Review accepted and failed dispatches in Email Analytics',
    ],
    specTitle: 'Email API',
    specRows: [
      { key: 'Send', value: 'POST /email/send' },
      { key: 'Request', value: 'Recipient, template name, and variables' },
      { key: 'Use cases', value: 'Welcome emails, receipts, and account notifications' },
    ],
    Icon: OtpEnvelopeIcon,
  },
  {
    id: 'sms',
    tabLabel: 'SMS automation',
    title: 'Send a text when something happens in your app',
    subtitle: 'Transactional SMS through Twilio',
    description: 'Connect your Twilio account and send a custom message body from your backend or serverless function.',
    highlights: [
      'Trigger appointment reminders, status updates, and confirmations from application events',
      'Send to phone numbers in international E.164 format',
      'Use the provider message ID to track delivery through Twilio',
    ],
    specTitle: 'SMS API',
    specRows: [
      { key: 'Send', value: 'POST /sms/send' },
      { key: 'Request', value: 'Recipient phone number and custom message text' },
      { key: 'Delivery and billing', value: 'Your connected Twilio account' },
    ],
    Icon: TerminalApiIcon,
  },
  {
    id: 'security',
    tabLabel: 'Location and two-factor authentication',
    title: 'Configure additional authentication checks',
    subtitle: 'Location rules and authenticator codes',
    description: 'Set location policies where available and use TOTP endpoints to enroll and verify an authenticator app.',
    highlights: [
      'Configure geographic access rules for the authentication template',
      'Create an enrollment QR code for the user’s authenticator app',
      'Validate the six-digit code from your backend',
    ],
    specTitle: 'TOTP API',
    specRows: [
      { key: 'Enroll', value: 'POST /auth/2fa/setup' },
      { key: 'Confirm enrollment', value: 'POST /auth/2fa/setup/verify' },
      { key: 'Verify a code', value: 'POST /auth/2fa/verify' },
    ],
    Icon: ShieldLockIcon,
  },
];

export const CapabilitiesExplorer = () => {
  const [activeId, setActiveId] = useState('session');
  const active = pillars.find((p) => p.id === activeId) || pillars[0];
  const ActiveIcon = active.Icon;

  return (
    <section id="capabilities" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
              Configure DAuth for your app
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Explore what you can configure in the console and what your application sends through the API.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail Selector */}
          <div className="lg:col-span-4 space-y-2.5">
            {pillars.map((pillar) => {
              const isSelected = pillar.id === active.id;
              const Icon = pillar.Icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'border-brand bg-brand-soft/60 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-brand-canvas/60'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? 'border-brand bg-brand-action text-white'
                        : 'border-slate-200 bg-brand-canvas text-slate-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-slate-900 block mt-0.5">
                      {pillar.tabLabel}
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5 line-clamp-1">
                      {pillar.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Capability Specification Panel */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-brand-canvas/50 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line bg-white text-brand-action">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                    {active.title}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-6 text-[15px] text-slate-600 leading-relaxed">
              {active.description}
            </p>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 mb-4">
                  What you can configure
                </h4>
                <ul className="space-y-3">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-slate-700 leading-snug"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 mb-4">
                    {active.specTitle}
                  </h4>
                  <dl className="divide-y divide-slate-100">
                    {active.specRows.map((row) => (
                      <div key={row.key} className="py-2.5 first:pt-0 last:pb-0">
                        <dt className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                          {row.key}
                        </dt>
                        <dd className="mt-0.5 text-[13px] font-medium text-slate-800">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
