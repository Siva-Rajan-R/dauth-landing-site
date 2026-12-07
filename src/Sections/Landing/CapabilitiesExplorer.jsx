import { useState } from 'react';
import {
  CheckIcon,
  OneTimeLinkIcon,
  OAuthNodesIcon,
  PalettePortalIcon,
  ShieldLockIcon,
  TerminalApiIcon,
} from './LandingIcons';

const pillars = [
  {
    id: 'session',
    code: 'PILLAR 01',
    tabLabel: 'One-Time URL & OAuth Flow',
    title: 'Single-Use Session Links & Backend Code Exchange',
    subtitle: 'Replay-Protected Login Initiation & JWT Issuance',
    description:
      'Every authentication session starts with a server-side POST /auth request carrying your API key and optional additional_infos. DAuth issues a short-lived, single-use URL and returns a verifiable token_id after sign-in.',
    highlights: [
      'One-time login and signup URLs expire rapidly and invalidate immediately after completion',
      'Pass custom additional_infos (role, tenant_id, metadata) securely into the signed JWT payload',
      'Strict redirect URI whitelist enforcement prevents open-redirect tampering',
      'Backend-to-backend /auth/authenticated-user swap validates client_id and client_secret',
    ],
    specTitle: 'Session Lifecycle Endpoints',
    specRows: [
      { key: 'Initiate URLs', value: 'POST /auth → signin_url · signup_url' },
      { key: 'Callback Param', value: '?token_id=short_lived_single_use_code' },
      { key: 'Token Swap', value: 'POST /auth/authenticated-user → JWT' },
      { key: 'Session Guard', value: 'One-time TTL · redirect whitelist · state check' },
    ],
    entities: ['POST /auth', 'OneTimeURL', 'token_id', 'SignedJWT'],
    Icon: OneTimeLinkIcon,
  },
  {
    id: 'providers',
    code: 'PILLAR 02',
    tabLabel: 'Social, OTP & Passkeys',
    title: 'Unified Multi-Provider Identity Verification',
    subtitle: 'OAuth 2.0, Passwordless OTP & WebAuthn Credentials',
    description:
      'Let users authenticate with Google, GitHub, Microsoft, Facebook, Email/Password, Email OTP, Mobile SMS OTP, or device Passkeys — all behind one consistent payload returned to your application.',
    highlights: [
      'Toggle Google, GitHub, Microsoft, and Facebook social providers independently per project',
      'Built-in Email OTP verification included across every plan with zero SMTP setup required',
      'Usage-based Mobile SMS OTP delivery at ₹0.40 per successful India OTP',
      'Passwordless WebAuthn / FIDO2 passkey support alongside traditional password recovery flows',
    ],
    specTitle: 'Supported Identity Methods',
    specRows: [
      { key: 'Social OAuth', value: 'Google · GitHub · Microsoft · Facebook' },
      { key: 'Passwordless', value: 'Email OTP · Mobile SMS OTP · Magic Links' },
      { key: 'Hardware / Bio', value: 'WebAuthn / FIDO2 Device Passkeys' },
      { key: 'Billing Basis', value: 'Completed logins only (failed attempts free)' },
    ],
    entities: ['OAuth2', 'EmailOTP', 'MobileOTP', 'Passkeys'],
    Icon: OAuthNodesIcon,
  },
  {
    id: 'branding',
    code: 'PILLAR 03',
    tabLabel: 'Custom Portal & Signup Fields',
    title: 'Branded Hosted Portals with Custom Signup Schemas',
    subtitle: 'Theme Engine, Logo Controls & Dynamic User Attributes',
    description:
      'Deliver a login and registration experience that matches your product identity. Configure brand names, logos, accent palettes, card styles, and custom registration fields directly from the live customizer.',
    highlights: [
      'Live Sign-In Customizer & Sign-Up Builder with instant visual preview in the console',
      'Upload custom brand logos, set accent colors, and match light card typography',
      'Collect structured attributes during signup (Company Name, Workspace, Referral, Employee ID)',
      'Up to 2 custom fields on Community, 6 on Growth, 12 on Scale, and unlimited on Enterprise',
    ],
    specTitle: 'Portal Customization Parameters',
    specRows: [
      { key: 'Brand Identity', value: 'Custom brand name · logo upload · accent color' },
      { key: 'Portal Routes', value: '/auth/request/:request_id/:flow_type' },
      { key: 'Signup Fields', value: '2 (Free) · 6 (Growth) · 12 (Scale) · Unlimited' },
      { key: 'Output Delivery', value: 'Custom fields bundled inside final JWT claims' },
    ],
    entities: ['SignInCustomizer', 'SignUpBuilder', 'CustomFields', 'LivePreview'],
    Icon: PalettePortalIcon,
  },
  {
    id: 'security',
    code: 'PILLAR 04',
    tabLabel: 'Location Auth & TOTP 2FA',
    title: 'Edge Location Controls & Product-Scoped 2FA',
    subtitle: 'Geo-Fenced Policies & QR Authenticator Verification',
    description:
      'Enforce compliance boundaries before user sessions complete. Restrict logins by allowed geographic locations and add product-scoped TOTP two-factor authentication via clean REST endpoints.',
    highlights: [
      'Location-Based Access Control restricts authentication to approved geographic zones',
      'POST /auth/2fa/setup generates secret keys, provisioning URIs, and base64 QR codes',
      'POST /auth/2fa/verify validates 6-digit TOTP codes scoped per product Client ID',
      'Zero replay risk with short-lived one-time codes and server-side secret verification',
    ],
    specTitle: 'Security & Compliance Pipeline',
    specRows: [
      { key: '2FA Setup', value: 'POST /auth/2fa/setup → secret + qr_code_base64' },
      { key: '2FA Verify', value: 'POST /auth/2fa/verify → TOTP validation' },
      { key: 'Geo Fencing', value: 'Location-Based Access panel per API project' },
      { key: 'Secret Scope', value: 'Client ID + Client Secret isolated per app' },
    ],
    entities: ['TOTP2FA', 'LocationAuth', 'QRSetup', 'ZeroReplay'],
    Icon: ShieldLockIcon,
  },
  {
    id: 'developer',
    code: 'PILLAR 05',
    tabLabel: 'Developer API & Partner Console',
    title: 'Pure HTTP REST Integration & Agency Multi-Tenancy',
    subtitle: 'Zero SDK Lock-in & Centralized Partner Provisioning',
    description:
      'Integrate DAuth in JavaScript, Python, Dart, or cURL with predictable JSON endpoints. Agencies and dev shops can manage multiple client projects, keys, and branding from one centralized console.',
    highlights: [
      'Zero heavy frontend SDK required — pure HTTP calls compatible with any stack',
      'Copy-ready code snippets for JavaScript, Python, Dart, and cURL in Auth Docs',
      'Manage multiple Client IDs, Client Secrets, and Redirect URLs per organization',
      'Partner-ready multi-project structure lets agencies deliver white-label auth at scale',
    ],
    specTitle: 'Developer & Agency Architecture',
    specRows: [
      { key: 'SDK Overhead', value: 'Zero — standard HTTP + JSON REST endpoints' },
      { key: 'Code Examples', value: 'JavaScript · Python · Dart · cURL' },
      { key: 'Data Ownership', value: '100% Non-Custodial (stored in your own DB)' },
      { key: 'Partner Model', value: 'Multi-client project provisioning & white-label UI' },
    ],
    entities: ['REST API', 'ClientKeys', 'RedirectURLs', 'PartnerPortal'],
    Icon: TerminalApiIcon,
  },
];

export const CapabilitiesExplorer = () => {
  const [activeId, setActiveId] = useState('session');
  const active = pillars.find((p) => p.id === activeId) || pillars[0];
  const ActiveIcon = active.Icon;

  return (
    <section id="capabilities" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-action block mb-3">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
              Build the sign-in flow your app needs.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Pick a capability to see how DAuth starts a one-time session, verifies the user, and returns JWT claims to your backend.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail Selector */}
          <div className="lg:col-span-4 space-y-2.5">
            {pillars.map((pillar) => {
              const isSelected = pillar.id === active.id;
              const Icon = pillar.Icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'border-brand bg-brand-soft/60 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-brand-canvas/60'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? 'border-brand bg-brand-action text-white'
                        : 'border-slate-200 bg-brand-canvas text-slate-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider block ${
                        isSelected ? 'text-brand-action' : 'text-slate-400'
                      }`}
                    >
                      {pillar.code}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 block mt-0.5">
                      {pillar.tabLabel}
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5 line-clamp-1">
                      {pillar.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Capability Specification Panel */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-brand-canvas/50 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line bg-white text-brand-action">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-action block">
                    {active.code}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                    {active.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.entities.map((entity) => (
                  <span
                    key={entity}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600"
                  >
                    {entity}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[15px] text-slate-600 leading-relaxed">
              {active.description}
            </p>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 mb-4">
                  Operational Capabilities
                </h4>
                <ul className="space-y-3">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-slate-700 leading-snug"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 mb-4">
                    {active.specTitle}
                  </h4>
                  <dl className="divide-y divide-slate-100">
                    {active.specRows.map((row) => (
                      <div key={row.key} className="py-2.5 first:pt-0 last:pb-0">
                        <dt className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                          {row.key}
                        </dt>
                        <dd className="mt-0.5 text-[13px] font-medium text-slate-800">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
