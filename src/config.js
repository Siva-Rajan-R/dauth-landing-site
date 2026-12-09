export const landingUrl = (path = '/') => import.meta.env.BASE_URL + path.replace(/^\/+/, '');

export const DAUTH_LOGO_URL = `${import.meta.env.BASE_URL}dauth_logo.png`;

const cleanValue = (val) => {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim().replace(/^['"]|['"]$/g, '');
  if (!trimmed || trimmed.startsWith('$') || trimmed === 'undefined' || trimmed === 'null') {
    return '';
  }
  return trimmed;
};

const normalizeBase = (raw) => {
  const cleaned = cleanValue(raw);
  if (!cleaned) return '';
  if (/^https?:\/\//i.test(cleaned)) {
    return cleaned.replace(/\/+$/, '');
  }
  if (cleaned.startsWith('/')) {
    if (typeof window !== 'undefined' && window.location?.origin) {
      return `${window.location.origin}${cleaned.replace(/\/+$/, '')}`;
    }
    return '';
  }
  return `https://${cleaned.replace(/\/+$/, '')}`;
};

const consoleOrigin =
  normalizeBase(typeof window !== 'undefined' ? window.APP_CONFIG?.VITE_CONSOLE_URL : '') ||
  normalizeBase(import.meta.env.VITE_CONSOLE_URL) ||
  'http://localhost:5175';

export const consoleUrl = (path = '') => {
  const cleanPath = String(path).startsWith('/') ? path : `/${path}`;
  try {
    return new URL(`${consoleOrigin}${cleanPath}`).href;
  } catch {
    return cleanPath;
  }
};

const backendOrigin =
  normalizeBase(typeof window !== 'undefined' ? window.APP_CONFIG?.VITE_BACKEND_URL : '') ||
  normalizeBase(import.meta.env.VITE_BACKEND_URL) ||
  normalizeBase(import.meta.env.VITE_CONTACT_API_URL);

export const backendUrl = (path = '') => {
  const cleanPath = String(path).startsWith('/') ? path : `/${path}`;
  if (!backendOrigin) {
    return landingUrl(`/api${cleanPath}`);
  }
  try {
    return new URL(`${backendOrigin}${cleanPath}`).href;
  } catch {
    return cleanPath;
  }
};
