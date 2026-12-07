import Lottie from 'lottie-react';
import { useEffect, useRef } from 'react';
import WorkFlowLottie from '../../assets/lotties/Artboard 1.json';
import { ShieldLockIcon, LayersIcon, OneTimeLinkIcon, KeySecretIcon } from './LandingIcons';

const architecturePillars = [
  {
    title: 'Your application owns user records',
    desc: 'DAuth hosts the authentication flow and returns signed identity claims for your backend to use with your own user records.',
    Icon: LayersIcon,
  },
  {
    title: 'Short-lived authentication sessions',
    desc: 'Your backend starts a session. After sign-in, exchange the callback code once to receive a signed JWT.',
    Icon: OneTimeLinkIcon,
  },
  {
    title: 'Callback URLs and account secrets',
    desc: 'Choose success URLs in the authentication template. Keep the account client secret on your server for session creation and callback exchange.',
    Icon: ShieldLockIcon,
  },
  {
    title: 'Settings per template',
    desc: 'Set social providers, signup fields, location rules, and authenticator-app verification for the app that uses the template.',
    Icon: KeySecretIcon,
  },
];

export const AuthArchitectureSection = () => {
  const stageRef = useRef(null);
  const lottieRef = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isVisible = false;
    const updatePlayback = () => {
      if (isVisible && !preference.matches) lottieRef.current?.play();
      else lottieRef.current?.pause();
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(stageRef.current);
    preference.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updatePlayback);
    };
  }, []);

  return (
    <section id="architecture" className="border-b border-slate-200 bg-brand-canvas/70 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Security & Infrastructure Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
                Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
                How hosted authentication works
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                Start a session from your backend, open the hosted sign-in or sign-up URL, then exchange the callback code on your server.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {architecturePillars.map((item) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line bg-brand-soft text-brand-action">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 5-Step Workflow Lottie */}
          <div ref={stageRef} className="lg:col-span-6 flex items-center justify-center">
            <Lottie
              lottieRef={lottieRef}
              animationData={WorkFlowLottie}
              loop={true}
              autoplay={false}
              className="w-full max-w-[540px] lg:max-w-[580px] h-auto mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
