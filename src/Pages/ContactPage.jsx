import { useEffect, useRef, useState } from 'react';
import { consoleUrl, landingUrl, backendUrl, DAUTH_LOGO_URL } from '../config';
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, LocationPinIcon, OtpEnvelopeIcon, TerminalApiIcon } from '../Sections/Landing/LandingIcons';

const COUNTRIES = [
  'India', 'United States', 'United Arab Emirates', 'United Kingdom',
  'Singapore', 'Australia', 'Canada', 'Germany', 'Saudi Arabia', 'Qatar',
  'Oman', 'Kuwait', 'Malaysia', 'Other Country'
];

// Indian States
const INDIAN_STATES = [
  'Tamil Nadu', 'Karnataka', 'Maharashtra', 'Telangana', 'Delhi',
  'Kerala', 'Gujarat', 'Uttar Pradesh', 'West Bengal', 'Rajasthan',
  'Andhra Pradesh', 'Madhya Pradesh', 'Punjab', 'Haryana', 'Bihar',
  'Odisha', 'Goa', 'Assam', 'Other State'
];

// District mapping for key states
const STATE_DISTRICTS = {
  'Tamil Nadu': [
    'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli (Trichy)', 'Salem',
    'Tirunelveli', 'Erode', 'Tiruppur', 'Vellore', 'Thanjavur', 'Dindigul',
    'Chengalpattu', 'Kanchipuram', 'Virudhunagar', 'Tenkasi', 'Kanyakumari',
    'Other District'
  ],
  'Karnataka': [
    'Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Mangaluru', 'Hubballi-Dharwad',
    'Belagavi', 'Kalaburagi', 'Udupi', 'Shivamogga', 'Tumakuru', 'Other District'
  ],
  'Maharashtra': [
    'Mumbai City', 'Mumbai Suburban', 'Pune', 'Nagpur', 'Thane', 'Nashik',
    'Navi Mumbai', 'Chhatrapati Sambhajinagar', 'Kolhapur', 'Other District'
  ],
  'Telangana': [
    'Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar', 'Rangareddy',
    'Medchal-Malkajgiri', 'Other District'
  ],
  'Delhi': [
    'Central Delhi', 'New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Other District'
  ],
  'Kerala': [
    'Kochi / Ernakulam', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kollam',
    'Palakkad', 'Kannur', 'Alappuzha', 'Kottayam', 'Other District'
  ],
  'Gujarat': [
    'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar', 'Bhavnagar', 'Other District'
  ],
  'Uttar Pradesh': [
    'Noida / Gautam Buddha Nagar', 'Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Ghaziabad', 'Other District'
  ],
  'West Bengal': [
    'Kolkata', 'Howrah', 'North 24 Parganas', 'South 24 Parganas', 'Siliguri', 'Other District'
  ],
  'Andhra Pradesh': [
    'Visakhapatnam', 'Vijayawada / NTR', 'Guntur', 'Tirupati', 'Nellore', 'Kurnool', 'Other District'
  ]
};

const emptyEnquiry = {
  name: '',
  phone: '',
  email: '',
  businessName: '',
  country: 'India',
  state: 'Tamil Nadu',
  district: 'Chennai',
  customDistrict: '',
  enquiryType: 'Book a Demo',
  issueCategory: '',
  message: '',
};

const enquiryTypes = ['Book a Demo', 'Enterprise & High Volume', 'Custom Webhooks', 'General Enquiry', 'Report an Issue'];
const issueCategories = ['Account or sign-in issue', 'OTP or email delivery issue', 'API or integration issue', 'OAuth or webhook issue', 'Subscription or billing issue', 'Other issue'];
const enquiryPresentation = {
  'Book a Demo': { label: 'Demo', title: 'Request a demo', action: 'Request demo' },
  'Enterprise & High Volume': { label: 'Enterprise', title: 'Talk about enterprise plans', action: 'Send enterprise enquiry' },
  'Custom Webhooks': { label: 'Webhooks', title: 'Discuss an integration', action: 'Send integration enquiry' },
  'General Enquiry': { label: 'General enquiry', title: 'How can we help?', action: 'Send enquiry' },
  'Report an Issue': { label: 'Report an issue', title: 'Get help with a DAuth issue', action: 'Send issue report' },
};
const supportEmail = 'debuggerstechs@gmail.com';
const companyWebsite = 'https://debuggerstechnologies.com/';
const fieldGrid = 'grid gap-4 sm:grid-cols-2';
const outline = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus';
const inputClass = 'min-h-11 w-full rounded-lg border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] px-3 py-2 text-base placeholder:text-[var(--text-muted)] focus:border-brand-focus sm:text-sm';
const secondaryLink = 'inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[var(--color-brand-border)] px-3 py-2 text-sm font-semibold hover:bg-brand-soft ' + outline;
const accentLink = 'font-semibold text-brand-ink underline-offset-4 hover:underline ' + outline;
const primaryAction = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-action px-5 py-2.5 text-sm font-semibold text-brand-on-action hover:bg-brand-hover disabled:opacity-60 ' + outline;

const questions = [
  ['Do I need to migrate my users?', 'You keep your users in your own database. DAuth provides the hosted authentication flow and can call your verification webhook.'],
  ['How do I start an integration?', 'Use the API documentation to connect your backend to the hosted sign-in flow and exchange the callback code.'],
  ['Can I customize the sign-in page?', 'You can change the branding, colors, fonts, and form styles in the authentication template editor.'],
];

function ContactField({ label, optional, children }) {
  return (
    <label className="grid min-w-0 content-start gap-1.5 text-sm font-medium">
      <span>{label}{optional && <span className="ml-1.5 font-normal text-[var(--text-muted)]">(optional)</span>}</span>
      {children}
    </label>
  );
}

function LocationField({ label, inputId, options, value, onChange }) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium">{label}</label>
      <select id={inputId} className={inputClass} value={value} onChange={event => onChange(event.target.value)}>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </div>
  );
}

function SupportDetails() {
  return (
    <aside aria-labelledby="contact-support" className="min-w-0 space-y-5 lg:col-start-1 lg:row-start-2">
      <div>
        <h2 id="contact-support" className="text-lg font-semibold">Prefer to reach us directly?</h2>
        <div className="mt-3 divide-y divide-[var(--color-brand-border)] border-y border-[var(--color-brand-border)]">
          <div className="flex items-start gap-3 py-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-ink"><OtpEnvelopeIcon className="size-4" /></span>
            <div className="min-w-0 space-y-0.5 text-sm">
              <h3 className="font-semibold">Email</h3>
              <a className={accentLink + ' break-all'} href={'mailto:' + supportEmail}>{supportEmail}</a>
            </div>
          </div>
          <div className="flex items-start gap-3 py-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-ink"><span aria-hidden="true">☎</span></span>
            <div className="min-w-0 space-y-1 text-sm">
              <h3 className="font-semibold">Phone and WhatsApp</h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a className={accentLink} href="tel:+918248692839">+91 8248692839</a>
                <a className={accentLink + ' inline-flex items-center gap-1'} href="https://wa.me/918248692839?text=Hi%20DAuth%20Team,%20I%20would%20like%20to%20learn%20more%20about%20DAuth."
                  target="_blank" rel="noopener noreferrer">
                  WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">Monday to Saturday, 9:00 AM–7:00 PM IST</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-ink"><LocationPinIcon className="size-4" /></span>
            <div className="min-w-0 space-y-1 text-sm">
              <h3 className="font-semibold">Registered office</h3>
              <a href={companyWebsite} className={accentLink + ' inline-flex items-center gap-1'}>
                Debuggers Technologies <span aria-hidden="true">↗</span>
              </a>
              <address className="text-sm leading-relaxed text-[var(--text-muted)] not-italic">
                2/483-D Shai Harni Towers, Vasugi Nagar Murugan kovil street, Perungudi, Madurai 625022, Tamil Nadu, India.
              </address>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="contact-next" className="border-l-2 border-[var(--color-brand-border)] pl-4">
        <h2 id="contact-next" className="font-semibold">After you submit</h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">We’ll review your enquiry and follow up by email or phone. For demo requests, we’ll get in touch to arrange a walkthrough.</p>
      </section>
    </aside>
  );
}

export const ContactPage = () => {
  const [formData, setFormData] = useState(emptyEnquiry);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const formHeading = useRef(null);
  const confirmationHeading = useRef(null);

  useEffect(() => {
    document.title = 'Contact DAuth | Demos & Support';
  }, []);

  useEffect(() => {
    if (submitted) confirmationHeading.current?.focus();
  }, [submitted]);

  const presentation = enquiryPresentation[formData.enquiryType];
  const reportingIssue = formData.enquiryType === 'Report an Issue';
  const domestic = formData.country === 'India';
  const currentDistricts = STATE_DISTRICTS[formData.state] || ['Other District'];

  function updateField(name, value) {
    setFormData(previous => ({ ...previous, [name]: value }));
  }

  function handleCountryChange(country) {
    setFormData(previous => {
      const state = country === 'India' ? previous.state || 'Tamil Nadu' : '';
      return { ...previous, country, state, district: state ? STATE_DISTRICTS[state]?.[0] || 'Chennai' : '', customDistrict: '' };
    });
  }

  function handleStateChange(state) {
    setFormData(previous => ({
      ...previous, state, district: STATE_DISTRICTS[state]?.[0] || 'Other District', customDistrict: '',
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg('');
    if (reportingIssue && (!issueCategories.includes(formData.issueCategory) || !formData.message.trim())) {
      setErrorMsg('Choose an issue category and describe what happened.');
      return;
    }
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim().toLowerCase();

    if (!name || !phone || !email) {
      setErrorMsg('Enter your name, phone number, and work email.');
      return;
    }

    const district = domestic
      ? (formData.district === 'Other District' ? formData.customDistrict.trim() || 'Other' : formData.district)
      : (formData.customDistrict.trim() || 'International');
    const payload = {
      name, phone, email, district,
      business_name: formData.businessName.trim(),
      country: formData.country,
      state: domestic ? formData.state : '',
      enquiry_type: reportingIssue ? formData.issueCategory : formData.enquiryType,
      message: formData.message.trim(),
    };

    setLoading(true);
    try {
      const response = await fetch(backendUrl('/contact/enquiry'), {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(typeof result?.detail === 'string' ? result.detail : 'Your enquiry could not be sent. Please check your details and try again.');
      }
      setSubmitted(true);
    } catch (error) {
      setErrorMsg(error instanceof TypeError ? 'Could not reach DAuth. Try again or contact us directly.' : error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setFormData(emptyEnquiry);
    setSubmitted(false);
    setErrorMsg('');
    requestAnimationFrame(() => formHeading.current?.focus());
  }

  return (
    <div className="flex-1 bg-[var(--bg-deep)] text-[var(--text-main)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-brand-border)] bg-[var(--color-brand-surface)]">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href={landingUrl('/')} className={'inline-flex shrink-0 items-center gap-2 rounded-md font-bold ' + outline}>
            <img src={DAUTH_LOGO_URL} alt="" width="30" height="30" />
            <span>DAuth</span>
          </a>
          <div className="flex items-center gap-2">
            <a href={consoleUrl('/docs')} target="_blank" rel="noopener noreferrer" className={secondaryLink}>
              <TerminalApiIcon className="size-4" /><span className="hidden sm:inline">Documentation</span><span className="sm:hidden">Docs</span>
            </a>
            <a href={consoleUrl('/sign-in')} className={primaryAction}>Console <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-12 pt-9 sm:px-7 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.83fr)_minmax(0,1.17fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-9 xl:gap-x-24">
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
            <p className="mb-4 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span aria-hidden="true" className="h-px w-6 bg-current" /> Contact DAuth
            </p>
            <h1 className="text-[clamp(2.45rem,4.6vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
              Let’s talk about <span className="block text-[#007383] [html[data-console-theme=dark]_&]:text-cyan-300">your sign-in flow.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Book a walkthrough, ask about enterprise authentication, or get help connecting DAuth to your app.
            </p>
          </div>

          <section aria-labelledby="enquiry-heading" className="min-w-0 rounded-2xl border border-[var(--color-brand-border)] bg-[var(--color-brand-surface)] lg:col-start-2 lg:row-start-1 lg:row-span-2">
            {submitted ? (
              <div className="flex min-h-72 flex-col items-start justify-center gap-4 p-5 sm:p-7">
                <CheckIcon className="size-8 text-emerald-700" />
                <div className="space-y-2">
                  <h2 id="enquiry-heading" ref={confirmationHeading} tabIndex={-1} className="text-2xl font-semibold">Enquiry received</h2>
                  <p role="status" className="text-sm leading-relaxed text-[var(--text-muted)] [overflow-wrap:anywhere]">
                    Thanks, {formData.name.trim()}. We’ll follow up at {formData.email.trim()} or {formData.phone.trim()}.
                  </p>
                </div>
                <button type="button" onClick={handleReset} className={secondaryLink}>Send another enquiry</button>
              </div>
            ) : (
              <>
                <header className="px-5 pt-5 sm:px-8 sm:pt-8">
                  <h2 id="enquiry-heading" ref={formHeading} tabIndex={-1} className="text-3xl font-semibold tracking-tight">{presentation.title}</h2>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">Tell us how to reach you and what you’d like help with.</p>
                </header>
                <form onSubmit={handleSubmit}>
                  <fieldset disabled={loading} className="min-w-0 space-y-5 p-5 disabled:pointer-events-none sm:px-8 sm:pb-8">
                    <fieldset className="min-w-0">
                      <legend className="mb-2 text-sm font-semibold">What can we help with?</legend>
                      <div className="grid grid-cols-2 gap-1 rounded-xl bg-[var(--color-brand-soft)] p-1 sm:grid-cols-3">
                        {enquiryTypes.map(type => (
                          <label key={type} className="relative cursor-pointer">
                            <input type="radio" name="enquiry-type" value={type} checked={formData.enquiryType === type}
                              onChange={() => updateField('enquiryType', type)} className="peer sr-only" />
                            <span className="flex min-h-11 items-center justify-center rounded-lg border border-transparent px-2 text-center text-xs font-medium hover:bg-brand-soft peer-checked:border-[var(--color-brand-border)] peer-checked:bg-[var(--color-brand-surface)] peer-checked:text-brand-ink peer-focus-visible:outline-2 peer-focus-visible:outline-brand-focus">{enquiryPresentation[type].label}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    {reportingIssue && <ContactField label="Issue category *">
                      <select className={inputClass} required value={formData.issueCategory} onChange={event => updateField('issueCategory', event.target.value)}>
                        <option value="" disabled>Select an issue category</option>
                        {issueCategories.map(category => <option key={category}>{category}</option>)}
                      </select>
                    </ContactField>}

                    <div className={fieldGrid}>
                      <ContactField label="Full name">
                        <input className={inputClass} value={formData.name} onChange={event => updateField('name', event.target.value)}
                          autoComplete="name" maxLength={150} required />
                      </ContactField>
                      <ContactField label="Work email">
                        <input type="email" className={inputClass} value={formData.email} onChange={event => updateField('email', event.target.value)}
                          autoComplete="email" required />
                      </ContactField>
                      <ContactField label="Phone number">
                        <input type="tel" className={inputClass} value={formData.phone} onChange={event => updateField('phone', event.target.value)}
                          autoComplete="tel" maxLength={40} required />
                      </ContactField>
                      <ContactField label="Company or app" optional>
                        <input className={inputClass} value={formData.businessName} onChange={event => updateField('businessName', event.target.value)}
                          autoComplete="organization" maxLength={150} />
                      </ContactField>
                    </div>

                    <fieldset className="min-w-0 border-t border-[var(--color-brand-border)] pt-4">
                      <legend className="pr-2 text-sm font-semibold">Location</legend>
                      <div className={fieldGrid}>
                        <LocationField label="Country" inputId="enquiry-country" options={COUNTRIES} value={formData.country} onChange={handleCountryChange} />
                        {domestic && <LocationField label="State" inputId="enquiry-state" options={INDIAN_STATES} value={formData.state} onChange={handleStateChange} />}
                        {domestic && <LocationField label="District or city" inputId="enquiry-district" options={currentDistricts} value={formData.district}
                          onChange={value => updateField('district', value)} />}
                        {(!domestic || formData.district === 'Other District') && (
                          <ContactField label={domestic ? 'Other district or city' : 'City or region'} optional={domestic}>
                            <input className={inputClass} value={formData.customDistrict} onChange={event => updateField('customDistrict', event.target.value)}
                              autoComplete="address-level2" maxLength={150} required={!domestic} />
                          </ContactField>
                        )}
                      </div>
                    </fieldset>

                    <ContactField label={reportingIssue ? "Describe the issue *" : "Message"} optional={!reportingIssue}>
                      <textarea className={inputClass + ' min-h-24 resize-y'} rows={3} maxLength={3000} value={formData.message} required={reportingIssue}
                        onChange={event => updateField('message', event.target.value)} placeholder={reportingIssue ? "What were you trying to do, and what happened?" : "Tell us what you’d like to discuss."} />
                    </ContactField>
                    {errorMsg && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{errorMsg}</p>}
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--color-brand-border)] pt-4">
                      <button type="submit" className={primaryAction} disabled={loading}>
                        <ArrowRightIcon className="size-4" /> {loading ? 'Sending…' : presentation.action}
                      </button>
                      <a href={consoleUrl('/privacy')} className={accentLink + ' text-sm'}>Privacy Policy</a>
                    </div>
                  </fieldset>
                </form>
              </>
            )}
          </section>
          <SupportDetails />
        </div>

        <section aria-labelledby="contact-faq" className="mt-10 border-t border-[var(--color-brand-border)] pt-7">
          <h2 id="contact-faq" className="mb-2 text-lg font-semibold">Frequently asked questions</h2>
          <div className="divide-y divide-[var(--color-brand-border)]">
            {questions.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className={'flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-3 text-sm font-semibold hover:text-brand-ink [&::-webkit-details-marker]:hidden ' + outline}>
                  {question}<ChevronDownIcon className="size-4 shrink-0 text-[var(--text-muted)] group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-3 text-sm leading-relaxed text-[var(--text-muted)]">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
