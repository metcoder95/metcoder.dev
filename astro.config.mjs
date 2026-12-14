// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { codeThemes } from './src/lib/code-theme.mjs';

// Latin subset of the installed Fontsource variable fonts (covers English, Spanish and Western European text).
// Astro preloads them and generates metric-matched fallbacks, so text doesn't shift when fonts load.
/**
 * @param {string} pkg e.g. 'inter'
 * @param {string} weight variable weight range
 * @param {Array<'normal' | 'italic'>} styles
 */
const variants = (pkg, weight, styles) =>
  styles.map((style) => ({
    src: [`@fontsource-variable/${pkg}/files/${pkg}-latin-wght-${style}.woff2`],
    weight,
    style,
  }));

// https://astro.build/config
export default defineConfig({
  site: 'https://metcoder.dev',
  env: {
    schema: {
      // Cloudflare Web Analytics site token, injected at build time (see deploy.yml).
      // Public by nature (it ends up in the page HTML); when unset, no analytics script is rendered.
      CLOUDFLARE_ANALYTICS_TOKEN: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
    },
  },
  integrations: [mdx(), sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      options: { variants: /** @type {any} */ (variants('inter', '100 900', ['normal'])) },
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      options: {
        variants: /** @type {any} */ (variants('newsreader', '200 800', ['normal', 'italic'])),
      },
      fallbacks: ['serif'],
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      options: { variants: /** @type {any} */ (variants('jetbrains-mono', '100 800', ['normal'])) },
      fallbacks: ['monospace'],
    },
  ],
  markdown: {
    shikiConfig: {
      themes: codeThemes,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
