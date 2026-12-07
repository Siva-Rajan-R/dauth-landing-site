import Lottie from 'lottie-react';
import { useEffect, useRef } from 'react';
import WorkFlowLottie from '../../assets/lotties/Artboard 1.json';
import { ShieldLockIcon, LayersIcon, OneTimeLinkIcon, KeySecretIcon } from './LandingIcons';

const architecturePillars = [
  {
    title: 'Non-Custodial Identity Ownership',
    desc: 'Your application stores and governs its own user records. DAuth handles verification without locking user data into a third-party silo.',
    Icon: LayersIcon,
  },
  {
    title: 'One-Time Session Isolation',
    desc: 'Every login request spawns a short-lived, single-use URL and authorization code invalidated immediately upon token exchange.',
    Icon: OneTimeLinkIcon,
  },
  {
    title: 'Strict Redirect & Secret Verification',
    desc: 'All callback URLs are checked against project whitelists, and token swaps require backend client_id + client_secret proof.',
    Icon: ShieldLockIcon,
  },
  {
    title: 'Per-Project Policy & 2FA Scoping',
    desc: 'Configure social providers, custom signup fields, geo-fencing rules, and TOTP 2FA issuers independently per Client ID.',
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
                A one-time link for every sign-in.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                DAuth issues a single-use session link, validates the redirect origin, and verifies the request server to server. Your backend handles the user record.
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
