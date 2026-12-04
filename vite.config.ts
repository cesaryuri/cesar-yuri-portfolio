import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteOrigin(): string {
  const env =
    (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env ?? {};
  const explicit = env.SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');
  const vercelProd = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  const vercelUrl = env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  return 'https://cesar-yuri-portfolio.vercel.app';
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-og-origin',
      transformIndexHtml(html) {
        return html.replace(/__SITE_ORIGIN__/g, resolveSiteOrigin());
      },
    },
  ],
});
