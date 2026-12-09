import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { HomePage } from './Pages/Home';
import { LandingFooter } from './Sections/Landing/LandingFooter';
import { landingUrl } from './config';
import './index.css';

const ContactPage = lazy(() => import('./Pages/ContactPage').then(({ ContactPage }) => ({ default: ContactPage })));
const pathname = window.location.pathname.replace(/\/+$/, '');
const isContact = pathname === landingUrl('/contact') || pathname === '/contact';

createRoot(document.getElementById('root')).render(
  <div className="dauth-landing min-h-screen flex flex-col bg-white text-slate-900 selection:bg-brand-tint selection:text-brand-ink">
    <Suspense fallback={null}>{isContact ? <ContactPage /> : <HomePage />}</Suspense>
    <LandingFooter />
  </div>,
);
