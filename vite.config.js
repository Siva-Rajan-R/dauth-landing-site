import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const manifest = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const buildTime = Date.now()
const releaseManifest = {
  name: 'release-manifest',
  apply: 'build',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'version.json',
      source: JSON.stringify({ version: manifest.version, buildTime, builtAt: new Date(buildTime).toISOString() }),
    })
  },
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    base: '/dauth/',
    plugins: [react(), tailwindcss(), releaseManifest],
    server: {
      proxy: {
        '/dauth/api/contact/enquiry': {
          target: env.VITE_BACKEND_URL || env.VITE_CONTACT_API_URL || 'http://127.0.0.1:8000',
          changeOrigin: true,
          rewrite: () => '/contact/enquiry',
        },
      },
    },
  };
});
