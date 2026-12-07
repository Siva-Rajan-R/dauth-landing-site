import {
  LayersIcon,
  ShieldLockIcon,
  UsersPartnerIcon,
  TerminalApiIcon,
} from './LandingIcons';

const deployments = [
  {
    sector: 'SaaS & Multi-Tenant Platforms',
    headline: 'Keep every tenant user record inside your own application database.',
    description:
      'Pass tenant_id and role context inside additional_infos when initiating auth. DAuth authenticates users via OAuth, OTP, or passkeys and returns signed claims straight to your backend.',
    stack: ['Non-Custodial DB', 'additional_infos', 'Signed JWT', 'Custom Fields'],
    Icon: LayersIcon,
  },
  {
    sector: 'FinTech, Healthcare & Compliance',
    headline: 'Enforce geo-fenced logins, TOTP 2FA, and zero-replay one-time URLs.',
    description:
      'Lock authentication to approved geographic locations, provision product-scoped TOTP 2FA via QR code endpoints, and protect every callback with single-use token_id verification.',
    stack: ['Location Auth', 'TOTP 2FA', 'One-Time URL', 'Redirect Whitelist'],
    Icon: ShieldLockIcon,
  },
  {
    sector: 'Software Agencies & Dev Shops',
    headline: 'Provision branded authentication across every client product you ship.',
    description:
      'Manage isolated API keys, custom branding, and social OAuth configurations per client project from a single console — packaging managed authentication as a recurring service.',
    stack: ['Multi-Project Keys', 'White-Label UI', 'Per-Client Secrets', 'Partner Ready'],
    Icon: UsersPartnerIcon,
  },
  {
    sector: 'Web, Mobile & API Backends',
    headline: 'Integrate once over pure HTTP without heavy client-side SDK bloat.',
    description:
      'Connect React, Next.js, Flutter/Dart, Python FastAPI, or backend microservices using three clean REST calls. Works identically across web portals and mobile apps.',
    stack: ['Pure REST API', 'JS / Python / Dart', 'Passkeys (WebAuthn)', 'Email & SMS OTP'],
    Icon: TerminalApiIcon,
  },
];

export const UseCasesSection = () => {
  return (
    <section id="use-cases" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
            Use Cases
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
            From customer logins to partner access.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deployments.map((item) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.sector}
                className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line bg-brand-soft text-brand-action">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                      {item.sector}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 mb-3">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-7">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                  {item.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-brand-canvas px-2.5 py-1 font-mono text-[11px] text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
