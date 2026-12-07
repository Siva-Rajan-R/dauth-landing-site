import {
  LayersIcon,
  OtpEnvelopeIcon,
  UsersPartnerIcon,
  TerminalApiIcon,
} from './LandingIcons';

const deployments = [
  {
    sector: 'SaaS onboarding',
    headline: 'Sign users up and welcome them by email',
    description: 'Configure a branded signup page with the fields you need. After your app creates the account, send a welcome template with the user’s name and workspace.',
    stack: ['Authentication templates', 'Custom signup fields', 'Welcome email'],
    Icon: LayersIcon,
  },
  {
    sector: 'Customer notifications',
    headline: 'Send a message when an order or booking changes',
    description: 'Have your backend trigger a personalized confirmation email or send an SMS reminder through your Twilio connection.',
    stack: ['Template variables', 'Transactional SMS'],
    Icon: OtpEnvelopeIcon,
  },
  {
    sector: 'Agencies and product teams',
    headline: 'Give each app its own sign-in experience',
    description: 'Manage multiple authentication templates from one console. Set each app’s branding, OAuth credentials, and email OTP template.',
    stack: ['Per-template branding', 'Custom OAuth', 'Email OTP'],
    Icon: UsersPartnerIcon,
  },
  {
    sector: 'Backend and serverless apps',
    headline: 'Trigger authentication and messages from your own code',
    description: 'Call DAuth over HTTP from a backend or serverless function. Your app decides when to start a session or send a message.',
    stack: ['REST APIs', 'Server-side credentials'],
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
            How teams use DAuth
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
