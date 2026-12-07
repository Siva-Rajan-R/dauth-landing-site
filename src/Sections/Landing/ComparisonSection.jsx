import { CheckIcon } from './LandingIcons';

const comparisonRows = [
  {
    capability: 'Hosted authentication',
    dauth: 'Hosts branded sign-in and sign-up and returns a callback code',
    application: 'Supplies the template ID, exchanges the code, and manages user records',
  },
  {
    capability: 'Automated email',
    dauth: 'Renders the selected template and submits it to the configured sender',
    application: 'Chooses when to send and supplies the recipient and template variables',
  },
  {
    capability: 'Transactional SMS',
    dauth: 'Submits the message through your connected Twilio account',
    application: 'Chooses when to send and supplies the phone number and message text',
  },
  {
    capability: 'Authentication OTP',
    dauth: 'Sends and verifies codes during hosted authentication',
    application: 'Enables OTP channels, sets resend rules, and funds hosted SMS OTP credits where applicable',
  },
];

export const ComparisonSection = () => {
  return (
    <section id="comparison" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
              Integration responsibilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
              What DAuth handles and what your app controls
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Configure authentication and delivery in DAuth, then call the relevant API from your backend.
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
                    DAuth
                  </th>
                  <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Your application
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
                      {row.application}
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
