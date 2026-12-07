import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon } from './LandingIcons';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const faqs = [
  {
    q: 'Where do my application’s user records live?',
    a: 'Your application stores and manages its user records. DAuth hosts the sign-in flow and returns signed identity claims for your backend to use.',
  },
  {
    q: 'Can I customize both sign-in and sign-up?',
    a: 'Yes. Create an authentication template, set its branding and sign-in methods, and add the signup fields your app needs. You can configure sign-in and sign-up separately and preview both in the console.',
  },
  {
    q: 'How do I automate emails from my application?',
    a: 'Create an HTML or plain-text template with variables, select a sender, and call the email API when your app needs to send a message. You can use DAuth’s default sender or connect your own verified address.',
  },
  {
    q: 'Can I send my own SMS message?',
    a: 'Yes. With a Twilio connection configured for your DAuth account, call the SMS API with a recipient and your message text. Your application decides when to send it, and Twilio handles delivery and billing.',
  },
  {
    q: 'How are message sends different from authentication OTPs?',
    a: 'Automated emails are template messages such as welcome emails and notifications. Authentication email OTP is separate. Hosted SMS OTP uses the DAuth credit balance on metered accounts, while transactional SMS uses your Twilio account.',
  },
  {
    q: 'Do I need a backend?',
    a: 'Use a backend or serverless function to make authenticated API calls and exchange sign-in callback codes. Keep your account client secret on that server.',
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
              Authentication and messaging questions
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Learn how to customize sign-in, trigger messages, and connect your application securely.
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
