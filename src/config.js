const consoleOrigin = import.meta.env.VITE_CONSOLE_URL || 'http://localhost:5175';

export const consoleUrl = (path) => new URL(path, consoleOrigin).href;
