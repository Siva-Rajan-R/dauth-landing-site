import { useEffect } from 'react';
import { LandingNavbar } from '../Sections/Landing/LandingNavbar';
import { LandingHero } from '../Sections/Landing/LandingHero';
import { PlatformStripSection } from '../Sections/Landing/PlatformStripSection';
import { CapabilitiesExplorer } from '../Sections/Landing/CapabilitiesExplorer';
import { AuthArchitectureSection } from '../Sections/Landing/AuthArchitectureSection';
import { UseCasesSection } from '../Sections/Landing/UseCasesSection';
import { PricingShowcaseSection } from '../Sections/Landing/PricingShowcaseSection';
import { ComparisonSection } from '../Sections/Landing/ComparisonSection';
import { FaqSection } from '../Sections/Landing/FaqSection';
import { LandingFooter } from '../Sections/Landing/LandingFooter';

export const HomePage = () => {
  useEffect(() => {
    // On a direct URL, the fragment target is rendered by React.
    const hash = window.location.hash;
    const section = document.getElementById(hash.slice(1));
    if (!section) return;

    section.scrollIntoView({ behavior: 'instant' });
    const initialScrollY = window.scrollY;
    let mounted = true;

    // If the web font changes section heights, correct the offset without
    // interrupting anyone who has already started scrolling.
    document.fonts.ready.then(() => {
      if (mounted && window.location.hash === hash && window.scrollY === initialScrollY) {
        section.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => { mounted = false; };
  }, []);

  return (
    <div className="dauth-landing min-h-screen flex flex-col bg-white text-slate-900 selection:bg-brand-tint selection:text-brand-ink">
      <LandingNavbar />
      <main className="flex-1">
        <LandingHero />
        <PlatformStripSection />
        <CapabilitiesExplorer />
        <AuthArchitectureSection />
        <UseCasesSection />
        <PricingShowcaseSection />
        <ComparisonSection />
        <FaqSection />
      </main>
      <LandingFooter />
    </div>
  );
};
