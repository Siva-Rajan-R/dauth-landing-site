import { DAuthAntigravityField } from './DAuthAntigravityField';
import { ArrowRightIcon } from './LandingIcons';
import { consoleUrl, DAUTH_LOGO_URL, landingUrl } from '../../config';

import { version } from '../../../package.json';

export const LandingFooter = () => {

  return (
    <>
      <section className="landing-cta-background relative overflow-hidden border-b border-brand-code-line py-20 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-15"><DAuthAntigravityField /></div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-code-text block mb-3">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-brand-surface">
            Set up authentication and messaging
          </h2>
          <p className="mt-4 text-base text-brand-code-text max-w-xl mx-auto leading-relaxed">
            Create your first authentication template, set up an email sender, and connect messaging to your application.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a href={consoleUrl('/sign-in')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-brand-surface px-6 text-sm font-semibold text-brand-action hover:bg-brand-tint transition-colors cursor-pointer"
            >
              <span>Start building free</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href={consoleUrl('/docs')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-lg border border-brand-line/70 px-6 text-sm font-medium text-brand-code-text hover:bg-brand-code-line transition-colors"
            >
              Read documentation
            </a>
          </div>
        </div>
      </section>

      {/* Structured Light-Mode Footer */}
      <footer className="landing-footer-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-200">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3.5">
                <img
                  src={DAUTH_LOGO_URL}
                  alt="DAuth icon"
                  className="h-7 w-7 object-contain shrink-0"
                />
                <span className="text-lg font-semibold tracking-tight text-slate-900">
                  DAuth
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                Hosted authentication, customizable email templates, and SMS APIs from Debuggers Technologies.
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Platform
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href={landingUrl('/#platform')} className="hover:text-slate-900">Overview</a></li>
                <li><a href={landingUrl('/#capabilities')} className="hover:text-slate-900">One-Time URLs</a></li>
                <li><a href={consoleUrl('/docs#authentication')} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">Authentication</a></li>
                <li><a href={consoleUrl('/docs#email')} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">Email templates</a></li>
                <li><a href={consoleUrl('/docs#sms')} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">SMS sending</a></li>
                <li><a href={landingUrl('/#pricing')} className="hover:text-slate-900">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Developers
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href={consoleUrl('/docs')} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">Documentation</a></li>
                <li><a href={consoleUrl('/sign-in')} className="hover:text-slate-900">Console Portal</a></li>
                <li><a href={landingUrl('/#architecture')} className="hover:text-slate-900">Architecture</a></li>
                <li><a href={landingUrl('/#use-cases')} className="hover:text-slate-900">Use Cases</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href={landingUrl('/contact')} className="hover:text-slate-900">Contact Sales</a></li>
                <li><a href={consoleUrl('/privacy')} className="hover:text-slate-900">Privacy Policy</a></li>
                <li><a href={consoleUrl('/account-deletion')} className="hover:text-slate-900">Account Deletion</a></li>
                <li><a href={consoleUrl('/terms')} className="hover:text-slate-900">Terms of Service</a></li>
                <li><a href={landingUrl('/#faq')} className="hover:text-slate-900">Technical FAQ</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} DAuth ·{' '}
              <a
                href="https://debuggerstechnologies.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-700 hover:text-slate-900"
              >
                Debuggers Technologies
              </a>
              . All rights reserved. <span className="whitespace-nowrap">v{version}</span>
            </p>
            <div className="flex items-center gap-6">
              <a href={consoleUrl('/terms')} className="hover:text-slate-900">Terms</a>
              <a href={consoleUrl('/privacy')} className="hover:text-slate-900">Privacy</a>
              <a href={consoleUrl('/account-deletion')} className="hover:text-slate-900">Account Deletion</a>
              <a href={landingUrl('/#architecture')} className="hover:text-slate-900">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
