#!/usr/bin/env node
/**
 * Wave 142 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave142-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave142-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const TOOL_SLUG = 'commercial-continuous-cold-gaseous-ozone-modeler';

const WAVE142_GUIDE_SLUGS = [
  'commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide',
  'eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide',
  'eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide'
];

const LATEX_RE = /\$\$|\\frac\{|\\times\s|\\alpha|\\beta|\\mu(?![a-z])|\\sigma|\\theta|\\Delta/;

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) passed++;
  else {
    failed++;
    console.error(`❌ FAIL: ${msg}`);
  }
}

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function readJson(rel) {
  return JSON.parse(readText(rel));
}

// 1. Consumer tools allowlist (115 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 115, `allowlist has 115 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 115, 'allowlist slugs are all unique');
assert(allowlist.includes(TOOL_SLUG), `allowlist contains ${TOOL_SLUG}`);

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes(`'tools/${TOOL_SLUG}'`), `SPECIAL_PAGES contains 'tools/${TOOL_SLUG}'`);

// 3. Data accuracy check (fixed NSF 50 -> 173.368 cGMP, OSHA/NIOSH/ACGIH)
const rawData = readText('src/data/cold-gaseous-ozone-data.json');
assert(!rawData.includes('NSF / ANSI Standard 50'), 'data JSON removed wrong NSF 50 swimming-pool citation');
assert(rawData.includes('173.368'), 'data JSON cites FDA 21 CFR § 173.368');
assert(rawData.includes('IDLH 5 ppm'), 'data JSON cites NIOSH IDLH 5 ppm');
assert(rawData.includes('1910.1000'), 'data JSON cites OSHA 29 CFR § 1910.1000');

// 4. Tool EN + [lang] wrappers + component checks
const enToolPage = readText(`src/pages/tools/${TOOL_SLUG}.astro`);
const langToolPage = readText(`src/pages/[lang]/tools/${TOOL_SLUG}.astro`);
const toolComp = readText('src/components/CommercialColdGaseousOzoneModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('Fragment slot="head"'), `${label} page injects JSON-LD via Fragment slot="head"`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} page renders visible FAQ accordion`);
  for (const slug of WAVE142_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} page links companion guide ${slug}`);
  }
  assert(txt.includes('173.368') && txt.includes('1910.1000') && txt.includes('IDLH'), `${label} page cites 173.368, 1910.1000 & IDLH`);
  assert(!txt.includes('炭疽芽孢'), `${label} page fixed anthrax mistranslation`);
  assert(!LATEX_RE.test(txt), `${label} page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'component has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'component guards duplicate init');
assert(toolComp.includes('toolPrefix'), 'component uses locale-aware toolPrefix links');
assert(toolComp.includes('BADGE_CLASSES') && !toolComp.includes('bg-${'), 'component uses static Tailwind classes');
assert(toolComp.includes("const mitigationActionLabel = document.getElementById('label-mitigation-action')"), 'component fixes mitigationActionLabel ReferenceError');
assert(toolComp.includes('1.63 log₁₀') && toolComp.includes('0.93x') && toolComp.includes('0.011 ppm'), 'component SSR matches JS default calculation');
assert(!toolComp.includes('ambient ambient'), 'component fixed duplicate word typo');
assert(!toolComp.includes('炭疽芽孢'), 'component fixed zh-cn anthrax mistranslation');
assert(!LATEX_RE.test(toolComp), 'component has zero raw LaTeX');

for (const slug of [
  'commercial-cold-plasma-decontamination-modeler',
  'commercial-retort-autoclave-botulinum-modeler',
  'commercial-conveyor-smoker-pah-modeler',
  'commercial-ventless-hood-esp-modeler',
  'product-recalls-scanner',
  'kitchen-hazard-emergency-triage'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `component cross-links allowlisted tool ${slug}`);
}

// 5. Guides across all 5 languages (215 per language = 1,075 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 215, `${file} has 215 guides (got ${data.length})`);
  assert(new Set(data.map((g) => g.slug)).size === 215, `${file} has 215 unique slugs`);

  for (const slug of WAVE142_GUIDE_SLUGS) {
    const g = data.find((x) => x.slug === slug);
    assert(Boolean(g), `${file} contains ${slug}`);
    if (!g) continue;
    assert(Array.isArray(g.sections) && g.sections.length === 6, `${lang}:${slug} has 6 sections`);
    assert(Array.isArray(g.faqs) && g.faqs.length === 5, `${lang}:${slug} has 5 FAQs`);
    assert(Array.isArray(g.relatedTools) && g.relatedTools.length === 3, `${lang}:${slug} has 3 relatedTools`);
    assert(!LATEX_RE.test(JSON.stringify(g)), `${lang}:${slug} has zero raw LaTeX`);
    for (const rt of g.relatedTools || []) {
      const m = rt.url.match(/\/tools\/([^/]+)\//);
      assert(m && allowlist.includes(m[1]), `${lang}:${slug} relatedTool ${rt.url} is allowlisted`);
    }
  }
}

// 6. Hubs, routing, RSS, llms.txt & README
const enToolsHub = readText('src/pages/tools/index.astro');
const langToolsHub = readText('src/pages/[lang]/tools/index.astro');
const rss = readText('src/pages/rss.xml.ts');
const llms = readText('public/llms.txt');
const readme = readText('README.md');

assert(enToolsHub.includes(`slug: '${TOOL_SLUG}'`), 'EN Tools Hub spotlights ozone tool');
assert((langToolsHub.match(new RegExp(`slug: '${TOOL_SLUG}'`, 'g')) || []).length === 3, '[lang] Tools Hub spotlights ozone tool in ES/ZH-CN/JA');
assert(rss.includes(`path: '/tools/${TOOL_SLUG}/'`), 'RSS includes ozone tool');
assert(llms.includes('13467+ static pages') && llms.includes('115 Google-indexed') && llms.includes('215 evergreen guides'), 'llms.txt synced to Wave 142 metrics');
assert(readme.includes('13467+ static pages') && readme.includes('115 Home Kitchen Safety') && readme.includes('215 evergreen guides'), 'README.md synced to Wave 142 metrics');

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro', 'src/pages/compare/[slug].astro', 'src/pages/[lang]/compare/[slug].astro']) {
  assert(readText(rel).includes('commercialColdGaseousOzone'), `${rel} routes commercialColdGaseousOzone`);
}

// 7. Dist checks (--dist)
if (CHECK_DIST) {
  const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
  assert(sitemap.length > 0, 'dist/sitemap-0.xml exists and is non-empty');

  const pathsToAudit = [];
  for (const lang of LANGS) {
    const prefix = lang === 'en' ? '' : `${lang}/`;
    pathsToAudit.push({ rel: `${prefix}tools/${TOOL_SLUG}/index.html`, type: 'tool', lang });
    for (const slug of WAVE142_GUIDE_SLUGS) {
      pathsToAudit.push({ rel: `${prefix}blog/${slug}/index.html`, type: 'guide', lang });
    }
  }

  for (const item of pathsToAudit) {
    const full = path.join(ROOT, 'dist', item.rel);
    assert(fs.existsSync(full), `dist/${item.rel} exists`);
    if (!fs.existsSync(full)) continue;
    const html = fs.readFileSync(full, 'utf8');
    const urlPath = '/' + item.rel.replace(/index\.html$/, '');
    assert(sitemap.includes(`https://isitkitchensafe.com${urlPath}`), `sitemap contains ${urlPath}`);
    assert(!/<meta[^>]+noindex/i.test(html), `${item.rel} is indexable (no noindex)`);
    assert(html.includes('hreflang="en"') && html.includes('hreflang="es"') && html.includes('hreflang="pt"') && html.includes('hreflang="zh-CN"') && html.includes('hreflang="ja"'), `${item.rel} has all 5 hreflang tags`);

    const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    const types = new Set();
    let parseOk = true;
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        const collect = (node) => {
          if (!node || typeof node !== 'object') return;
          if (Array.isArray(node['@graph'])) node['@graph'].forEach(collect);
          if (node['@type']) types.add(node['@type']);
        };
        collect(parsed);
      } catch {
        parseOk = false;
      }
    }
    assert(parseOk && ldMatches.length > 0, `${item.rel} JSON-LD parses cleanly`);
    assert(types.has('FAQPage') && types.has('BreadcrumbList'), `${item.rel} has FAQPage & BreadcrumbList JSON-LD`);
    if (item.type === 'tool') {
      assert(types.has('WebApplication'), `${item.rel} has WebApplication JSON-LD`);
    }
  }
}

console.log(`\nWave 142 schema verification: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
