import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { parse } from 'yaml';

// Empty on the real domain; `/elham-dolatabadi-site` while served from GitHub's project URL.
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');

// Old conference links (and printed poster QR codes) go to the main paper in the list.
const conf = parse(readFileSync(new URL('./content/conference.yaml', import.meta.url), 'utf8'));
const confTarget = conf?.presentations?.[0]?.paper ? `${base}/#${conf.presentations[0].paper}` : `${base}/#publications`;

export default defineConfig({
  site: 'https://www.elhamdolatabadi.com',
  base: base || '/',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  redirects: {
    '/neurips': confTarget,
    '/neurips2026': confTarget,
    '/neurips-2026': confTarget,
    '/publications': `${base}/#publications`,
    '/research': `${base}/#research`,
    '/about': `${base}/#about`,
    '/home': `${base}/`,
  },
});
