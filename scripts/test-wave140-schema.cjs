#!/usr/bin/env node
/**
 * Wave 140 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave140-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave140-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const TOOL_SLUG = 'commercial-retort-autoclave-botulinum-modeler';

const WAVE140_GUIDE_SLUGS = [
  'commercial-retort-autoclave-botulinum-f0-asme-safety-guide',
  'ballerina-farm-jar-seal-botulism-fda-recall-2026-guide',
  'aldi-priano-tortelloni-botulism-fda-recall-2026-guide'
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

// 1. Consumer tools allowlist (114 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 114, `allowlist has 114 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 114, 'allowlist slugs are all unique');
assert(allowlist.includes(TOOL_SLUG), `allowlist contains ${TOOL_SLUG}`);

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes(`'tools/${TOOL_SLUG}'`), `SPECIAL_PAGES contains 'tools/${TOOL_SLUG}'`);

// 3. Data accuracy check (113.40(j), 113.89, 9 CFR Part 431, UG-35.2)
const rawData = readText('src/data/retort-autoclave-botulinum-data.json');
assert(rawData.includes('113.40(j)'), 'data JSON cites 113.40(j) for water spray retorts');
assert(rawData.includes('113.89'), 'data JSON cites 113.89 deviation handling');
assert(rawData.includes('9 CFR Part 431'), 'data JSON cites USDA-FSIS 9 CFR Part 431');
assert(rawData.includes('UG-35.2'), 'data JSON cites ASME UG-35.2');

// 4. Tool EN + [lang] wrappers + component checks
const enToolPage = readText(`src/pages/tools/${TOOL_SLUG}.astro`);
const langToolPage = readText(`src/pages/[lang]/tools/${TOOL_SLUG}.astro`);
const toolComp = readText('src/components/CommercialRetortAutoclaveModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} page renders visible FAQ accordion`);
  for (const slug of WAVE140_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} page links companion guide ${slug}`);
  }
  assert(txt.includes('113.40') && txt.includes('113.89') && txt.includes('431') && txt.includes('UG-35.2'), `${label} page cites 113.40, 113.89, 9 CFR 431, UG-35.2`);
  assert(!LATEX_RE.test(txt), `${label} page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'component has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'component guards duplicate init');
assert(toolComp.includes('toolPrefix'), 'component uses locale-aware toolPrefix links');
assert(toolComp.includes('BADGE_CLASSES') && !toolComp.includes('bg-${'), 'component uses static Tailwind classes');
assert(toolComp.includes('id="input-cooling-lag"'), 'component includes cooling-lag ΔP transient input');
assert(toolComp.includes('5.19621'), 'component uses calibrated Antoine steam constant');
assert(toolComp.includes('14.97') && toolComp.includes('71.3 Log'), 'component SSR matches JS default F0=14.97 / 71.3 Log');
assert(!LATEX_RE.test(toolComp), 'component has zero raw LaTeX');

for (const slug of [
  'pressure-cooker-instant-pot-safety-simulator',
  'commercial-pressure-steamer-gasket-modeler',
  'canned-food-bpa-leaching-modeler',
  'refrigerator-defrost-safety-modeler',
  'commercial-steam-table-spore-modeler',
  'product-recalls-scanner'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `component cross-links allowlisted tool ${slug}`);
}

// 5. Guides across all 5 languages (212 per language = 1,060 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 212, `${file} has 212 guides (got ${data.length})`);
  assert(new Set(data.map((g) => g.slug)).size === 212, `${file} has 212 unique slugs`);

  for (const slug of WAVE140_GUIDE_SLUGS) {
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

assert(enToolsHub.includes(`slug: '${TOOL_SLUG}'`), 'EN Tools Hub spotlights retort tool');
assert((langToolsHub.match(new RegExp(`slug: '${TOOL_SLUG}'`, 'g')) || []).length === 3, '[lang] Tools Hub spotlights retort tool in ES/ZH-CN/JA');
assert(rss.includes(`path: '/tools/${TOOL_SLUG}/'`), 'RSS includes retort tool');
assert(llms.includes('13427+ static pages') && llms.includes('114 Google-indexed') && llms.includes('212 evergreen guides'), 'llms.txt synced to Wave 140 metrics');
assert(readme.includes('13427+ static pages') && readme.includes('114 Home Kitchen Safety') && readme.includes('212 evergreen guides'), 'README.md synced to Wave 140 metrics');

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro', 'src/pages/compare/[slug].astro', 'src/pages/[lang]/compare/[slug].astro']) {
  assert(readText(rel).includes('commercialRetortAutoclave'), `${rel} routes commercialRetortAutoclave`);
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
    for (const slug of WAVE140_GUIDE_SLUGS) {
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

console.log(`\nWave 140 schema verification: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
