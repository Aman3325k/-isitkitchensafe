import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import fs from 'node:fs';
import path from 'node:path';

function getBuildLastmod() {
  const dataDir = path.resolve(process.cwd(), 'src/data');
  let maxTime = 0;
  try {
    if (fs.existsSync(dataDir)) {
      const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && !f.includes('redirects'));
      files.forEach(file => {
        try {
          const stats = fs.statSync(path.join(dataDir, file));
          if (stats.mtimeMs > maxTime) maxTime = stats.mtimeMs;
        } catch {}
      });
    }
  } catch {}
  return maxTime > 0 ? new Date(maxTime).toISOString() : new Date().toISOString();
}

const dataLastmod = getBuildLastmod();

function getRedirectSourceSet() {
  const sources = new Set();
  const redirectsFile = path.resolve(process.cwd(), 'redirects.json');
  try {
    if (fs.existsSync(redirectsFile)) {
      const list = JSON.parse(fs.readFileSync(redirectsFile, 'utf8'));
      for (const item of list) {
        if (item.source && item.target) {
          const cleanSrc = item.source.trim().replace(/\/+$/, '').toLowerCase();
          const cleanTgt = item.target.trim().replace(/\/+$/, '').toLowerCase();
          // Exclude if it redirects to a different target (not just a trailing slash normalization)
          if (cleanSrc && cleanSrc !== cleanTgt) {
            sources.add(cleanSrc);
            sources.add(`${cleanSrc}/`);
          }
        }
      }
    }
  } catch {}
  return sources;
}

const redirectSourceSet = getRedirectSourceSet();

function getWhatHappensNoindexSet() {
  const slugs = new Set();
  const file = path.resolve(process.cwd(), 'src/data/whatHappensNoindex.json');
  try {
    if (fs.existsSync(file)) {
      const list = JSON.parse(fs.readFileSync(file, 'utf8'));
      for (const s of list) {
        slugs.add(s.toLowerCase().trim());
      }
    }
  } catch {}
  return slugs;
}

const whatHappensNoindexSet = getWhatHappensNoindexSet();

function getConsumerToolsAllowlistSet() {
  const slugs = new Set();
  const file = path.resolve(process.cwd(), 'src/data/consumer-tools-allowlist.json');
  try {
    if (fs.existsSync(file)) {
      const list = JSON.parse(fs.readFileSync(file, 'utf8'));
      for (const s of list) {
        slugs.add(s.toLowerCase().trim());
      }
    }
  } catch {}
  return slugs;
}

const consumerToolsAllowlistSet = getConsumerToolsAllowlistSet();

// https://astro.build/config
export default defineConfig({
  site: 'https://isitkitchensafe.com',
  output: 'static',
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    inlineStylesheets: 'auto',
    concurrency: 1,
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'pt', 'zh-cn', 'ja'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter(page) {
        try {
          const pathname = new URL(page).pathname.toLowerCase();
          if (redirectSourceSet.has(pathname)) return false;
          const cleanPath = pathname.replace(/\/+$/, '');
          if (cleanPath && redirectSourceSet.has(cleanPath)) return false;

          // Exclude consolidated near-duplicate singular/plural/-bottle item pages
          // and Wave 149 industrial cavitation reactor comparisons (consumer focus for AdSense)
          const dupItemSet = new Set([
            'dishwasher/mason-jar',
            'dishwasher/copper-mugs',
            'dishwasher/paper-plate',
            'microwave/grapes',
            'oven/paper-plate',
            'dishwasher/owala-freesip',
            'compare/cold-hydrodynamic-cavitation-vs-htst-hph-pasteurization',
            'compare/rotor-stator-spr-vs-multi-orifice-venturi-cavitation-reactor',
          ]);
          const strippedLocale = cleanPath.replace(/^\/(?:es|pt|zh-cn|ja)(?=\/)/, '').replace(/^\//, '');
          if (dupItemSet.has(strippedLocale)) return false;

          // Exclude noindexed what-happens scenarios for en, es, pt (ja/zh are exempt)
          const match = pathname.match(/^(?:\/(?:es|pt))?\/what-happens\/([^/]+)\/?$/);
          if (match && whatHappensNoindexSet.has(match[1])) {
            return false;
          }

          // Include /tools/ hub and allowlisted consumer tools across en, es, pt, zh-cn, ja; exclude non-allowlisted tools
          const toolsMatch = pathname.match(/^(?:\/(?:es|pt|zh-cn|ja))?\/tools(?:\/(.*))?$/);
          if (toolsMatch) {
            const subPath = (toolsMatch[1] || '').replace(/\/+$/, '');
            if (!subPath) {
              return true;
            }
            const toolSlug = subPath.split('/')[0];
            return consumerToolsAllowlistSet.has(toolSlug);
          }

          // Exclude washing-machine and dryer from search sitemap to focus Google on core kitchen safety
          if (
            pathname === '/washing-machine' || pathname.startsWith('/washing-machine/') ||
            pathname.match(/^\/(?:es|pt|zh-cn|ja)\/washing-machine(?:\/|$)/) ||
            pathname === '/dryer' || pathname.startsWith('/dryer/') ||
            pathname.match(/^\/(?:es|pt|zh-cn|ja)\/dryer(?:\/|$)/)
          ) {
            return false;
          }
        } catch {}
        return true;
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          pt: 'pt',
          'zh-cn': 'zh-CN',
          ja: 'ja',
        },
      },
      serialize(item) {
        item.lastmod = dataLastmod;
        return item;
      },
    }),
    {
      name: 'copy-sitemap-index',
      hooks: {
        'astro:build:done': async () => {
          const sitemapIndex = path.resolve(process.cwd(), 'dist/sitemap-index.xml');
          const sitemap = path.resolve(process.cwd(), 'dist/sitemap.xml');
          try {
            if (fs.existsSync(sitemapIndex)) {
              fs.copyFileSync(sitemapIndex, sitemap);
            }
          } catch {}
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
