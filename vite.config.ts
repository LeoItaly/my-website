import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { work } from './src/data/work';

const SITE = 'https://leoitaly.github.io/my-website/';

interface RouteMeta {
  route: string;
  title: string;
  description: string;
  image: string;
}

// One real HTML page per shareable route, so GitHub Pages answers 200 with the right
// title and share image (LinkedIn, Slack and WhatsApp don't run the SPA's 404 fallback).
const routes: RouteMeta[] = [
  ...work.map((w) => ({
    route: `work/${w.slug}`,
    title: `${w.title} · Leonardo Rodovero`,
    description: w.tagline,
    image: `assets/og/${w.slug}.jpg`,
  })),
  {
    route: 'university',
    title: 'University archive · Leonardo Rodovero',
    description:
      'MSc research and coursework from DTU and HKUST: computer vision, diffusion models, network science and a thesis on 47 million grocery baskets.',
    image: 'assets/og/university.jpg',
  },
];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function withMeta(html: string, m: RouteMeta): string {
  const url = `${SITE}${m.route}/`;
  const image = `${SITE}${m.image}`;
  const title = esc(m.title);
  const description = esc(m.description);
  const swaps: [RegExp, string][] = [
    [/(<title>)[^<]*(<\/title>)/, title],
    [/(<meta name="description" content=")[^"]*(")/, description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta property="og:title" content=")[^"]*(")/, title],
    [/(<meta property="og:description" content=")[^"]*(")/, description],
    [/(<meta property="og:image" content=")[^"]*(")/, image],
    [/(<meta name="twitter:title" content=")[^"]*(")/, title],
    [/(<meta name="twitter:description" content=")[^"]*(")/, description],
    [/(<meta name="twitter:image" content=")[^"]*(")/, image],
  ];
  return swaps.reduce((out, [re, value]) => {
    if (!re.test(out)) throw new Error(`route-pages: no match for ${re} in index.html`);
    return out.replace(re, (_, open: string, close: string) => open + value + close);
  }, html);
}

function routePages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'route-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const m of routes) {
        const dir = path.join(outDir, m.route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), withMeta(html, m));
      }
      console.log(`route-pages: wrote ${routes.length} route pages`);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), routePages()],
  base: '/my-website/',
});
