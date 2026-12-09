import { useState, useEffect, useRef } from 'react';
import { consoleUrl, DAUTH_LOGO_URL, landingUrl } from '../../config';
import {
  ArrowRightIcon,
  CloseIcon,
  GridMoreIcon,
  LayersIcon,
  OAuthNodesIcon,
  ShieldLockIcon,
  UsersPartnerIcon,
  KeySecretIcon,
  TerminalApiIcon,
} from './LandingIcons';

const navLinks = [
  { label: 'Platform', href: '#platform', Icon: LayersIcon },
  { label: 'Capabilities', href: '#capabilities', Icon: OAuthNodesIcon },
  { label: 'Architecture', href: '#architecture', Icon: ShieldLockIcon },
  { label: 'Use Cases', href: '#use-cases', Icon: UsersPartnerIcon },
  { label: 'Pricing', href: '#pricing', Icon: KeySecretIcon },
  { label: 'Docs', href: '/docs', isExternal: true, Icon: TerminalApiIcon },
];

export const LandingNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showMobileMore, setShowMobileMore] = useState(true);
  const [activeSection, setActiveSection] = useState(null);
  const headerRef = useRef(null);
  const mobileMoreRef = useRef(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMoreRef.current && !mobileMoreRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY || window.pageYOffset || 0);

    const sections = navLinks
      .filter((item) => !item.isExternal)
      .map(({ href }) => ({ href, element: document.getElementById(href.slice(1)) }))
      .filter(({ element }) => element);
    let frameId = null;
    let activeHref = null;

    const updateActiveSection = () => {
      // Allow for rounding when anchor scrolling lands at the sticky header.
      const activationLine = headerRef.current.getBoundingClientRect().bottom + 1;
      const current = sections.find(({ element }) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= activationLine && bottom > activationLine;
      });
      const nextHref = current?.href ?? null;
      if (activeHref !== nextHref) {
        activeHref = nextHref;
        setActiveSection(activeHref);
      }
    };

    const handleScroll = () => {
      frameId = null;
      updateActiveSection();
      const currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 40) {
        setShowMobileMore(true);
        lastScrollYRef.current = currentY;
      } else if (delta > 6) {
        setShowMobileMore(false);
        setMobileOpen(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setShowMobileMore(true);
        lastScrollYRef.current = currentY;
      }
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(handleScroll);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-center md:justify-between px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-2 group">
            <img
              src={DAUTH_LOGO_URL}
              alt="DAuth icon"
              className="h-8 w-8 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span className="text-[19px] font-semibold tracking-tight text-slate-900">
              DAuth
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-[13.5px] font-medium text-slate-600">
            {navLinks.map((item) =>
              item.isExternal ? (
                <a
                  key={item.href}
                  href={consoleUrl(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={activeSection === item.href ? 'location' : undefined}
                  className="hover:text-slate-900 transition-colors aria-[current=location]:text-slate-900 aria-[current=location]:underline decoration-2 decoration-brand-focus underline-offset-6"
                >
                  {item.label}
                </a>
              )
            )}
            <a href={landingUrl('/contact')} className="hover:text-slate-900 transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={consoleUrl('/sign-in')}
              className="px-3.5 py-2 text-[13.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign in
            </a>
            <a
              href={consoleUrl('/sign-in')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-action px-4 text-[13.5px] font-medium text-white shadow-xs hover:bg-brand-hover transition-colors"
            >
              <span>Get started</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom-Right Floating "More" Trigger + Popover Card */}
      <div
        ref={mobileMoreRef}
        aria-hidden={!showMobileMore}
        className={`md:hidden fixed bottom-5 right-4 z-50 transition-all duration-300 ease-out ${
          showMobileMore
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
        }`}
      >
        {mobileOpen && (
          <div className="absolute bottom-full right-0 mb-3 w-64 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md p-3 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.22)]">
            <div className="px-2 pb-2 mb-1.5 border-b border-slate-100 flex items-center justify-between">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-brand-action font-medium">
                Navigation
              </span>
              <span className="text-[11px] text-slate-400">DAuth</span>
            </div>

            <nav className="flex flex-col space-y-1">
              {navLinks.map((item) => {
                const Icon = item.Icon;
                return item.isExternal ? (
                  <a
                    key={item.href}
                    href={consoleUrl(item.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-brand-soft/70 hover:text-slate-900 transition-colors"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-brand-line bg-brand-soft text-brand-action">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={activeSection === item.href ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-brand-soft/70 hover:text-slate-900 transition-colors aria-[current=location]:text-slate-900"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-brand-line bg-brand-soft text-brand-action">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="group-aria-[current=location]:underline decoration-2 decoration-brand-focus underline-offset-4">
                      {item.label}
                    </span>
                  </a>
                );
              })}
              <a href={landingUrl('/contact')} onClick={() => setMobileOpen(false)} className="block rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-brand-soft">Contact</a>
            </nav>

            <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={consoleUrl('/sign-in')}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 items-center justify-center rounded-lg border border-slate-300 text-xs font-medium text-slate-800 hover:bg-brand-canvas"
                >
                  Sign in
                </a>
                <a
                  href={consoleUrl('/sign-in')}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 items-center justify-center gap-1 rounded-lg bg-brand-action text-xs font-medium text-white hover:bg-brand-hover"
                >
                  <span>Get started</span>
                  <ArrowRightIcon className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white/95 backdrop-blur-md px-4 py-2.5 text-sm font-medium text-brand-ink shadow-[0_8px_24px_-6px_rgba(15,23,42,0.2)] hover:border-brand-focus hover:bg-brand-soft aria-expanded:border-brand-focus aria-expanded:bg-brand-soft transition-colors cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-soft text-brand-action">
            {mobileOpen ? <CloseIcon className="w-3.5 h-3.5" /> : <GridMoreIcon className="w-3.5 h-3.5" />}
          </span>
          <span>More</span>
        </button>
      </div>
    </>
  );
};
