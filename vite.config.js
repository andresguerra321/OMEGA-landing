import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function resolveSiteUrl(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  const raw = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (process.env.NODE_ENV === 'production' && (!raw || !raw.startsWith('https://'))) {
    throw new Error(
      'En NODE_ENV=production debes definir VITE_SITE_URL empezando por https://',
    );
  }
  return raw || 'http://localhost:4175';
}

export default defineConfig(({ mode }) => {
  const siteUrl = resolveSiteUrl(mode);

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'omega-site-url-html',
        transformIndexHtml(html) {
          return html.replaceAll('%VITE_SITE_URL%', siteUrl);
        },
      },
    ],
    server: {
      port: 4175,
      strictPort: true,
      host: '127.0.0.1',
    },
    preview: {
      port: 4175,
      strictPort: true,
      host: '127.0.0.1',
    },
  };
});
