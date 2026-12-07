import { DAuthAntigravityField } from './DAuthAntigravityField';
import { ArrowRightIcon } from './LandingIcons';
import { consoleUrl } from '../../config';

export const LandingFooter = () => {

  return (
    <>
      {/* Editorial Light-Mode CTA Band */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-20 lg:py-24">
        <DAuthAntigravityField />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-slate-900">
            Set up authentication and messaging
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Create your first authentication template, set up an email sender, and connect messaging to your application.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a href={consoleUrl('/sign-in')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-brand-action px-6 text-sm font-medium text-white hover:bg-brand-hover transition-colors cursor-pointer"
            >
              <span>Start building free</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href={consoleUrl('/docs')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-medium text-slate-800 hover:bg-brand-canvas transition-colors"
            >
              Read documentation
            </a>
          </div>
        </div>
      </section>

      {/* Structured Light-Mode Footer */}
      <footer className="bg-brand-canvas/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-200">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3.5">
                <img
                  src="/dauth_logo.png"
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
                <li><a href="#platform" className="hover:text-slate-900">Overview</a></li>
                <li><a href="#capabilities" className="hover:text-slate-900">One-Time URLs</a></li>
                <li><a href={consoleUrl('/docs#authentication')} className="hover:text-slate-900">Authentication</a></li>
                <li><a href={consoleUrl('/docs#email')} className="hover:text-slate-900">Email templates</a></li>
                <li><a href={consoleUrl('/docs#sms')} className="hover:text-slate-900">SMS sending</a></li>
                <li><a href="#pricing" className="hover:text-slate-900">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Developers
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href={consoleUrl('/docs')} className="hover:text-slate-900">Documentation</a></li>
                <li><a href={consoleUrl('/sign-in')} className="hover:text-slate-900">Console Portal</a></li>
                <li><a href="#architecture" className="hover:text-slate-900">Architecture</a></li>
                <li><a href="#use-cases" className="hover:text-slate-900">Use Cases</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href={consoleUrl('/contact')} className="hover:text-slate-900">Contact Sales</a></li>
                <li><a href={consoleUrl('/privacy')} className="hover:text-slate-900">Privacy Policy</a></li>
                <li><a href={consoleUrl('/account-deletion')} className="hover:text-slate-900">Account Deletion</a></li>
                <li><a href={consoleUrl('/terms')} className="hover:text-slate-900">Terms of Service</a></li>
                <li><a href="#faq" className="hover:text-slate-900">Technical FAQ</a></li>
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
              . All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href={consoleUrl('/terms')} className="hover:text-slate-900">Terms</a>
              <a href={consoleUrl('/privacy')} className="hover:text-slate-900">Privacy</a>
              <a href={consoleUrl('/account-deletion')} className="hover:text-slate-900">Account Deletion</a>
              <a href="#architecture" className="hover:text-slate-900">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
