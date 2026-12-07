import { DAuthAntigravityField } from './DAuthAntigravityField';
import { ArrowRightIcon } from './LandingIcons';
import { consoleUrl } from '../../config';

const heroMetrics = [
  { label: 'Auth Providers', value: '8+ Built-in' },
  { label: 'Session Links', value: 'One-Time URL' },
  { label: 'User Ownership', value: 'Non-Custodial' },
  { label: 'Integration', value: 'Pure REST / JWT' },
];

export const LandingHero = () => {

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-brand-border bg-linear-to-b from-brand-soft via-brand-canvas to-white min-h-[calc(100svh-4rem)] flex items-center"
    >
      <DAuthAntigravityField />
      <div className="relative z-10 w-full mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
        <div className="space-y-7">
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-[-0.03em] text-slate-900 leading-[1.06] mx-auto max-w-3xl">
            Ship sign-in fast. <span className="text-brand-ink">Keep your user data.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Add social sign-in, email and SMS codes, passkeys, two-factor authentication, location-based access, and branded login pages through one REST API. Your user records stay in your database.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2">
            <a href={consoleUrl('/sign-in')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-action px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-hover transition-colors disabled:opacity-60 cursor-pointer"
            >
              <span>Start building free</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href="#capabilities"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-medium text-slate-800 hover:bg-brand-canvas hover:border-slate-400 transition-colors"
            >
              See what you can build
            </a>
          </div>

          <div className="pt-8 mt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {heroMetrics.map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
                  {item.label}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
