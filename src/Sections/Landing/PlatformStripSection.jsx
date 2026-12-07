import {
  OneTimeLinkIcon,
  OAuthNodesIcon,
  OtpEnvelopeIcon,
  PasskeyFingerprintIcon,
  PalettePortalIcon,
  LocationPinIcon,
  KeySecretIcon,
  LayersIcon,
} from './LandingIcons';

const modules = [
  {
    index: '01',
    title: 'One-Time Login URLs',
    detail:
      'Generate single-use, short-lived sign-in and sign-up links per API request to block replay attacks and session hijacking.',
    replaces: 'Replaces static login redirects',
    Icon: OneTimeLinkIcon,
  },
  {
    index: '02',
    title: 'Social OAuth 2.0 Flows',
    detail:
      'Enable Google, GitHub, Microsoft, and Facebook logins through one unified redirect and token exchange pipeline.',
    replaces: 'Replaces separate OAuth clients',
    Icon: OAuthNodesIcon,
  },
  {
    index: '03',
    title: 'Email & Mobile OTP',
    detail:
      'Built-in passwordless Email OTP on every tier paired with usage-based Mobile SMS OTP verification for rapid onboarding.',
    replaces: 'Replaces custom OTP pipelines',
    Icon: OtpEnvelopeIcon,
  },
  {
    index: '04',
    title: 'TOTP 2FA & Passkeys',
    detail:
      'Scoped authenticator QR setup and code verification alongside passwordless WebAuthn device passkeys.',
    replaces: 'Replaces standalone MFA tools',
    Icon: PasskeyFingerprintIcon,
  },
  {
    index: '05',
    title: 'Branded Login Portals',
    detail:
      'Customize brand name, logo, colors, card themes, and up to 12 custom signup fields directly from your dashboard.',
    replaces: 'Replaces rigid hosted screens',
    Icon: PalettePortalIcon,
  },
  {
    index: '06',
    title: 'Location-Based Access',
    detail:
      'Enforce geographic region restrictions and compliance access rules at the edge before tokens are ever issued.',
    replaces: 'Replaces manual geo-blocking',
    Icon: LocationPinIcon,
  },
  {
    index: '07',
    title: 'Non-Custodial JWT Swap',
    detail:
      'Exchange short-lived token_id and client_secret server-side for signed JWTs containing user profile and custom metadata.',
    replaces: 'Replaces custodial user silos',
    Icon: KeySecretIcon,
  },
  {
    index: '08',
    title: 'Multi-App & Partner Keys',
    detail:
      'Provision isolated API keys, redirect URI whitelists, and client secrets across multiple products or agency clients.',
    replaces: 'Replaces fragmented auth tenants',
    Icon: LayersIcon,
  },
];

export const PlatformStripSection = () => {
  return (
    <section id="platform" className="border-b border-slate-200 bg-brand-canvas/70 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
            Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
            One API for your entire sign-in stack.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Connect OAuth, one-time codes, passkeys, and branded login pages through the same stateless REST interface.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
          {modules.map((mod) => {
            const Icon = mod.Icon;
            return (
              <div
                key={mod.index}
                className="border-r border-b border-slate-200 p-6 flex flex-col justify-between hover:bg-brand-canvas/80 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line bg-brand-soft text-brand-action">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {mod.index}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed">
                    {mod.detail}
                  </p>
                </div>
                <div className="mt-6 pt-3.5 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                  {mod.replaces}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
