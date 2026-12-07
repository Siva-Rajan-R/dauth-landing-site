import { CheckIcon } from './LandingIcons';

const comparisonRows = [
  {
    capability: 'Application owns user database',
    dauth: 'Core Non-Custodial Model',
    traditional: 'Vendor-hosted user silo',
  },
  {
    capability: 'Billing measurement',
    dauth: 'Completed Logins Only',
    traditional: 'MAU / Total Stored Users',
  },
  {
    capability: 'One-time session URLs',
    dauth: 'Built-in per auth request',
    traditional: 'Standard static redirects',
  },
  {
    capability: 'Social, Email OTP, TOTP 2FA & Passkeys',
    dauth: 'Included across plans',
    traditional: 'Often tiered add-ons',
  },
  {
    capability: 'Custom login UI & dynamic signup fields',
    dauth: 'No-code Brand Customizer',
    traditional: 'Rigid templates or custom CSS',
  },
  {
    capability: 'Location-based access control',
    dauth: 'Built-in Edge Geo Rules',
    traditional: 'Enterprise-only add-on',
  },
  {
    capability: 'Partner / Agency multi-client model',
    dauth: 'Centralized Multi-Project Console',
    traditional: 'Separate billing per tenant',
  },
];

export const ComparisonSection = () => {
  return (
    <section id="comparison" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
              Compare DAuth
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
              See how DAuth handles users, sessions, and billing.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            DAuth is engineered around non-custodial data ownership, single-use session security, and fair usage billing.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 bg-brand-canvas/90">
                  <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Capability
                  </th>
                  <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-brand-action font-medium bg-brand-soft/60 border-x border-brand-line/70">
                    DAuth Platform
                  </th>
                  <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Traditional Custodial Auth
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.capability} className="hover:bg-brand-canvas/50 transition-colors">
                    <td className="py-4 px-6 font-medium text-slate-800">
                      {row.capability}
                    </td>
                    <td className="py-4 px-6 font-semibold text-brand-action bg-brand-soft/35 border-x border-brand-line/50">
                      <span className="inline-flex items-center gap-2">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-action text-white">
                          <CheckIcon className="w-2.5 h-2.5" />
                        </span>
                        <span>{row.dauth}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {row.traditional}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
