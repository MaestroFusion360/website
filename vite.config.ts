import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { playwright } from '@vitest/browser-playwright';

const base = '/website';

export default defineConfig(({ isPreview }) => {
  if (isPreview) {
    return {
      base,
      appType: 'mpa',
      build: { outDir: 'build' },
      preview: { host: '127.0.0.1' },
      plugins: [
        {
          name: 'website-preview-trailing-slash',
          configurePreviewServer({ middlewares }) {
            middlewares.use((request, response, next) => {
              const url = new URL(request.url ?? '/', 'http://localhost');
              if (url.pathname !== base) return next();

              response.writeHead(307, { Location: `${base}/${url.search}` }).end();
            });
          }
        }
      ]
    };
  }

  const enableBrowserTests = process.env.VITEST_BROWSER === '1';
  const isVitest = Boolean(process.env.VITEST);

  return {
    server: { host: '127.0.0.1' },
    resolve: isVitest
      ? {
          conditions: ['browser']
        }
      : undefined,
    ssr: isVitest
      ? {
          resolve: {
            conditions: ['browser']
          }
        }
      : undefined,
    plugins: [
      tailwindcss(),
      sveltekit({
        adapter: adapter(),
        paths: { base },
        inspector: isVitest
          ? false
          : {
              toggleKeyCombo: 'alt-x',
              showToggleButton: 'always',
              toggleButtonPos: 'top-right'
            }
      })
    ],
    test: {
      expect: { requireAssertions: true },

      projects: [
        {
          extends: './vite.config.ts',
          test: {
            name: 'dom',
            environment: 'jsdom',
            include: ['src/lib/__tests__/**/*.{test,spec}.{js,ts}']
          }
        },
        ...(enableBrowserTests
          ? [
              {
                extends: './vite.config.ts',
                test: {
                  name: 'browser',
                  browser: {
                    enabled: true,
                    headless: true,
                    provider: playwright({
                      launchOptions: { channel: process.env.PLAYWRIGHT_CHANNEL }
                    }),
                    instances: [{ browser: 'chromium' as const }]
                  },
                  include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
                  exclude: ['src/lib/server/**']
                }
              }
            ]
          : []),
        {
          extends: './vite.config.ts',
          test: {
            name: 'node',
            environment: 'node',
            include: ['src/**/*.{test,spec}.{js,ts}'],
            exclude: ['src/lib/__tests__/**', 'src/**/*.svelte.{test,spec}.{js,ts}']
          }
        }
      ]
    }
  };
});
