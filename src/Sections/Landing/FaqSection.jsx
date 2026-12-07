import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon } from './LandingIcons';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const faqs = [
  {
    q: 'Does DAuth store or lock in my application’s user database?',
    a: 'No. DAuth is non-custodial by design. After a user authenticates via social OAuth, OTP, or passkeys, DAuth returns a signed JWT containing verified identity claims and your custom additional_infos so your backend stores and owns every user record.',
  },
  {
    q: 'How do one-time login URLs protect against replay attacks?',
    a: 'Each POST /auth call generates a short-lived, single-use signin_url and signup_url bound to your API key. Once the user completes sign-in and your backend exchanges the returned token_id with your client_secret, the session cannot be replayed.',
  },
  {
    q: 'Which authentication providers and 2FA methods are supported out of the box?',
    a: 'DAuth supports Google, GitHub, Microsoft, and Facebook OAuth 2.0, Email & Password, Email OTP, Mobile SMS OTP, WebAuthn Passkeys, and product-scoped TOTP 2FA via dedicated /auth/2fa/setup and /auth/2fa/verify endpoints.',
  },
  {
    q: 'Can we customize the hosted login UI and signup fields?',
    a: 'Yes. From the DAuth Console you can configure your brand name, logo, accent color, card theme, and custom signup fields (up to 2 on Community, 6 on Growth, 12 on Scale, and unlimited on Enterprise) with a live preview.',
  },
  {
    q: 'How does Location-Based Access Control work?',
    a: 'On Growth plans and above, you can restrict authentication requests by geographic region directly from the Location Auth panel, blocking unauthorized regions before a session token is issued.',
  },
  {
    q: 'How is authentication usage counted for billing?',
    a: 'Only successfully completed logins count toward your monthly quota. Login portal page views, generated one-time URLs, failed passwords, and expired or cancelled OTP attempts are never billed.',
  },
];

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="border-b border-slate-200 bg-brand-canvas/70 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
              FAQ
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-slate-900">
              How sign-in works with DAuth.
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Find out where user data lives, how one-time links expire, and which logins count toward your bill.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="group w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-lg"
                  >
                    <span
                      className={`text-[15px] font-semibold transition-colors duration-200 ${
                        isOpen
                          ? 'text-brand-action'
                          : 'text-slate-900 group-hover:text-brand-action'
                      }`}
                    >
                      {item.q}
                    </span>
                    <MotionSpan
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? 'border-brand-line bg-brand-soft text-brand-action'
                          : 'border-slate-200 bg-white text-slate-500 group-hover:border-brand-line group-hover:text-brand-action'
                      }`}
                    >
                      <ChevronDownIcon className="w-3.5 h-3.5" />
                    </MotionSpan>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <MotionDiv
                        key="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                          transition: {
                            height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.24, delay: 0.05 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.26, ease: [0.4, 0, 0.2, 1] },
                            opacity: { duration: 0.16 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <MotionDiv
                          initial={{ y: -6 }}
                          animate={{ y: 0 }}
                          exit={{ y: -4 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="pb-5 pr-10 text-sm text-slate-600 leading-relaxed"
                        >
                          {item.a}
                        </MotionDiv>
                      </MotionDiv>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
