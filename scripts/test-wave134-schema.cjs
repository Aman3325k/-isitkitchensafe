#!/usr/bin/env node
/**
 * Wave 134 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave134-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave134-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE134_GUIDE_SLUGS = [
  'commercial-pressure-steamer-gasket-asme-osha-safety-guide',
  'ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide',
  'brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide'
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

// 1. Consumer tools allowlist (111 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 111, `allowlist has 111 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 111, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-pressure-steamer-gasket-modeler'), 'allowlist contains commercial-pressure-steamer-gasket-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-pressure-steamer-gasket-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-pressure-steamer-gasket-modeler'");

// 3. Data accuracy check
const steamerData = readJson('src/data/pressure-steamer-gasket-data.json');
assert(steamerData.physicsBenchmarks.criticalPressureRatioK130 === 0.546, 'pressure-steamer-gasket-data.json criticalPressureRatioK130 === 0.546');
assert(steamerData.physicsBenchmarks.latentHeatOfSteamAt121CKjPerKg === 2200.0, 'pressure-steamer-gasket-data.json latentHeatOfSteamAt121CKjPerKg === 2200');
assert(steamerData.physicsBenchmarks.nsf4MaxDoorReleasePressurePsi === 0.05, 'pressure-steamer-gasket-data.json nsf4MaxDoorReleasePressurePsi === 0.05');

// 4. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-pressure-steamer-gasket-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-pressure-steamer-gasket-modeler.astro');
const toolComp = readText('src/components/CommercialPressureSteamerGasketModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} steamer page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} steamer page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} steamer page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} steamer page renders visible FAQ accordion`);
  for (const slug of WAVE134_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} steamer page links companion guide ${slug}`);
  }
  assert(txt.includes('0.546') && txt.includes('ASME') && txt.includes('177.2600') && txt.includes('1910.212'), `${label} steamer page references 0.546, ASME, 177.2600 & 1910.212`);
  assert(!LATEX_RE.test(txt), `${label} steamer page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialPressureSteamerGasketModeler has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'CommercialPressureSteamerGasketModeler guards against duplicate init');
assert(toolComp.includes('toolPrefix'), 'CommercialPressureSteamerGasketModeler uses locale-aware toolPrefix links');
assert(toolComp.includes('BADGE_CLASSES') && !toolComp.includes('bg-${'), 'CommercialPressureSteamerGasketModeler uses static Tailwind classes');
assert(!toolComp.includes('0.577') && toolComp.includes('0.546'), 'CommercialPressureSteamerGasketModeler fixed 0.577 -> 0.546 critical ratio');
assert(!LATEX_RE.test(toolComp), 'CommercialPressureSteamerGasketModeler has zero raw LaTeX');
for (const slug of [
  'commercial-steam-jacket-kettle-modeler',
  'commercial-tilting-braising-pan-modeler',
  'commercial-combi-oven-descaling-modeler',
  'pressure-cooker-instant-pot-safety-simulator',
  'instant-pot-pressure-release-checker',
  'kitchen-fire-emergency-guide'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `CommercialPressureSteamerGasketModeler cross-links allowlisted tool ${slug}`);
}

// 5. Guides across all 5 languages (203 per language = 1,015 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 203, `${file} has 203 entries (got ${data.length})`);
  assert(new Set(data.map((i) => i.slug)).size === 203, `${file} has 203 unique slugs`);

  for (const slug of WAVE134_GUIDE_SLUGS) {
    const entry = data.find((g) => g.slug === slug);
    assert(Boolean(entry), `${file} contains ${slug}`);
    if (entry) {
      assert(entry.date === '2026-12-25', `${file} ${slug} date === 2026-12-25`);
      assert(Array.isArray(entry.sections) && entry.sections.length === 6, `${file} ${slug} has 6 sections`);
      assert(Array.isArray(entry.faqs) && entry.faqs.length === 5, `${file} ${slug} has 5 FAQs`);
      assert(entry.faqs.every((f) => f.question && f.answer && f.question.length > 8 && f.answer.length > 15), `${file} ${slug} FAQs use valid {question,answer}`);
      assert(Array.isArray(entry.relatedTools) && entry.relatedTools.length === 3, `${file} ${slug} has 3 relatedTools`);
      assert(!LATEX_RE.test(JSON.stringify(entry)), `${file} ${slug} has zero raw LaTeX`);
      for (const rt of entry.relatedTools || []) {
        const expectedPrefix = lang === 'en' ? '/tools/' : `/${lang}/tools/`;
        assert(rt.url.startsWith(expectedPrefix), `${file} ${slug} relatedTool ${rt.url} uses ${expectedPrefix}`);
        const cleanSlug = rt.url.split('/').filter(Boolean).pop();
        assert(allowlist.includes(cleanSlug), `${file} ${slug} relatedTool ${cleanSlug} is in consumer allowlist`);
      }
    }
  }
}

// 6. Hub, routing, RSS, llms.txt & README wiring
const enToolsHub = readText('src/pages/tools/index.astro');
const langToolsHub = readText('src/pages/[lang]/tools/index.astro');
assert(enToolsHub.includes("slug: 'commercial-pressure-steamer-gasket-modeler'"), 'EN tools hub spotlights commercial-pressure-steamer-gasket-modeler');
assert((langToolsHub.match(/slug: 'commercial-pressure-steamer-gasket-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for pressure steamer gasket modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  const txt = readText(rel);
  assert(txt.includes('commercialPressureSteamerGasket'), `${rel} wires commercialPressureSteamerGasket`);
}

assert(readText('src/pages/rss.xml.ts').includes("path: '/tools/commercial-pressure-steamer-gasket-modeler/'"), 'rss.xml.ts includes commercial-pressure-steamer-gasket-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('13307+') && llms.includes('111 Google-indexed everyday consumer tools') && llms.includes('203 evergreen guides'), 'llms.txt updated to 13307+ / 111 / 203');
assert(llms.includes('commercial-pressure-steamer-gasket-modeler'), 'llms.txt lists commercial-pressure-steamer-gasket-modeler');
for (const slug of WAVE134_GUIDE_SLUGS) {
  assert(llms.includes(slug), `llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('13307+') && readme.includes('111 Google-indexed') && readme.includes('203 evergreen guides'), 'README.md updated to 13307+ / 111 / 203');
assert(readme.includes('`commercial-pressure-steamer-gasket-modeler`'), 'README.md lists commercial-pressure-steamer-gasket-modeler');

// 7. Optional dist/ audit
if (CHECK_DIST) {
  const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
  assert(fs.existsSync(sitemapPath), 'dist/sitemap-0.xml exists');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';

  for (const lang of LANGS) {
    const prefix = lang === 'en' ? '' : `${lang}/`;
    const toolUrl = `https://isitkitchensafe.com/${prefix}tools/commercial-pressure-steamer-gasket-modeler/`;
    const toolHtmlPath = path.join(ROOT, 'dist', prefix, 'tools/commercial-pressure-steamer-gasket-modeler/index.html');
    assert(fs.existsSync(toolHtmlPath), `dist tool exists: ${prefix}tools/commercial-pressure-steamer-gasket-modeler/index.html`);
    assert(sitemap.includes(toolUrl), `sitemap includes ${toolUrl}`);
    if (fs.existsSync(toolHtmlPath)) {
      const html = fs.readFileSync(toolHtmlPath, 'utf8');
      assert(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `${prefix} tool HTML has WebApplication JSON-LD`);
      assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `${prefix} tool HTML has FAQPage JSON-LD`);
      assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `${prefix} tool HTML has BreadcrumbList JSON-LD`);
      assert((html.match(/<details/g) || []).length >= 6, `${prefix} tool HTML has >=6 <details> FAQs`);
      assert(html.includes('hreflang='), `${prefix} tool HTML has hreflang tags`);
      assert(!html.includes('noindex'), `${prefix} tool HTML is indexable (no noindex)`);
    }

    for (const slug of WAVE134_GUIDE_SLUGS) {
      const guideUrl = `https://isitkitchensafe.com/${prefix}blog/${slug}/`;
      const guideHtmlPath = path.join(ROOT, 'dist', prefix, `blog/${slug}/index.html`);
      assert(fs.existsSync(guideHtmlPath), `dist guide exists: ${prefix}blog/${slug}/index.html`);
      assert(sitemap.includes(guideUrl), `sitemap includes ${guideUrl}`);
      if (fs.existsSync(guideHtmlPath)) {
        const html = fs.readFileSync(guideHtmlPath, 'utf8');
        assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `${prefix} guide ${slug} has FAQPage JSON-LD`);
        assert(html.includes('hreflang='), `${prefix} guide ${slug} has hreflang tags`);
      }
    }
  }
}

console.log(`\nWave 134 Schema Audit: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
