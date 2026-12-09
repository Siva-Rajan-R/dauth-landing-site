import { OtpEnvelopeIcon, PalettePortalIcon, TerminalApiIcon, ShieldLockIcon, OAuthNodesIcon, KeySecretIcon } from './LandingIcons';
import { consoleUrl } from '../../config';

const modules = [
  {
    title: 'Authentication templates',
    detail: 'Create your own hosted sign-in and sign-up flows. Set the branding, signup fields, and enabled sign-in methods for each template.',
    topic: 'authentication',
    Icon: PalettePortalIcon,
  },
  {
    title: 'Custom email templates',
    detail: 'Write HTML or plain-text templates with variables. Use DAuth’s default sender or connect your own verified address and delivery provider.',
    topic: 'email',
    Icon: OtpEnvelopeIcon,
  },
  {
    title: 'Transactional SMS',
    detail: 'Send your own message text from a backend or serverless function through your connected Twilio account. Trigger reminders, alerts, or confirmations from app events.',
    topic: 'sms',
    Icon: TerminalApiIcon,
  },
  {
    title: 'Email and mobile OTP',
    detail: 'Enable email or SMS codes per authentication template. Configure resend limits, choose an email OTP template, and fund prepaid credits for hosted SMS OTP.',
    topic: 'authentication',
    Icon: KeySecretIcon,
  },
  {
    title: 'Social sign-in',
    detail: 'Enable Google, GitHub, Facebook, and Microsoft. Use DAuth’s default OAuth configuration or register your own OAuth apps for a template.',
    topic: 'oauth',
    Icon: OAuthNodesIcon,
  },
  {
    title: 'Verification and 2FA',
    detail: 'Use your application’s verification webhook when needed, add authenticator-app codes, and review authentication activity in the console.',
    topic: 'endpoints-2fa',
    Icon: ShieldLockIcon,
  },
];

export const PlatformStripSection = () => (
  <section id="platform" className="border-b border-slate-200 bg-brand-canvas/70 py-20 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="mb-8 max-w-3xl text-3xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-4xl">
        What you can build with DAuth
      </h2>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(({ title, detail, topic, Icon }) => (
          <article key={title} className="flex flex-col items-start bg-white p-6">
            <div className="mb-4 grid size-9 place-items-center rounded-lg border border-brand-line bg-brand-soft text-brand-action">
              <Icon className="size-4" />
            </div>
            <h3 className="mb-2 font-semibold text-slate-900">{title}</h3>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">{detail}</p>
            <a href={consoleUrl('/docs#' + topic)} target="_blank" rel="noopener noreferrer" aria-label={title + ' documentation'} className="text-sm font-semibold text-brand-ink underline-offset-4 hover:underline">
              Read the guide
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);
