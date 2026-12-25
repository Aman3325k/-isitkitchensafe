#!/usr/bin/env node
/**
 * Wave 130 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave130-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave130-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE130_GUIDE_SLUGS = [
  'commercial-rotisserie-creosote-nfpa-96-safety-guide',
  'nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide',
  'gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide'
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

// 1. Consumer tools allowlist (109 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 109, `allowlist has 109 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 109, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-rotisserie-creosote-modeler'), 'allowlist contains commercial-rotisserie-creosote-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-rotisserie-creosote-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-rotisserie-creosote-modeler'");

// 3. Data accuracy check
const rotData = readText('src/data/rotisserie-creosote-data.json');
assert(!rotData.includes('Planetary Planetary'), 'rotisserie-creosote-data.json fixed duplicate word typo');
assert(rotData.includes('2023/915') && rotData.includes('0.078 in') && rotData.includes('4-301.14'), 'rotisserie-creosote-data.json uses EU 2023/915, 0.078 in trigger, and FDA § 4-301.14');
assert(!rotData.includes('4-204.110'), 'rotisserie-creosote-data.json removed invalid § 4-204.110');

// 4. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-rotisserie-creosote-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-rotisserie-creosote-modeler.astro');
const toolComp = readText('src/components/CommercialRotisserieCreosoteModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} rotisserie page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} rotisserie page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} rotisserie page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} rotisserie page renders visible FAQ accordion`);
  for (const slug of WAVE130_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} rotisserie page links companion guide ${slug}`);
  }
  assert(txt.includes('2023/915') && txt.includes('NFPA 96') && txt.includes('ACGIH'), `${label} rotisserie page references EU 2023/915, NFPA 96, and ACGIH`);
  assert(!txt.includes('4-204.110'), `${label} rotisserie page removed invalid FDA § 4-204.110`);
  assert(!LATEX_RE.test(txt), `${label} rotisserie page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialRotisserieCreosoteModeler has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'CommercialRotisserieCreosoteModeler guards against duplicate init');
assert(toolComp.includes('toolPrefix'), 'CommercialRotisserieCreosoteModeler uses locale-aware toolPrefix links');
assert(toolComp.includes('creosoteMmMonth >= 2.0'), 'CommercialRotisserieCreosoteModeler uses accurate 2.0 mm (0.078 in / 2,000 µm) NFPA 96 trigger');
assert(!toolComp.includes('4-204.110'), 'CommercialRotisserieCreosoteModeler removed invalid FDA § 4-204.110');
assert(!LATEX_RE.test(toolComp), 'CommercialRotisserieCreosoteModeler has zero raw LaTeX');
for (const slug of [
  'commercial-conveyor-broiler-catalytic-modeler',
  'commercial-charbroiler-pah-modeler',
  'commercial-ventless-hood-esp-modeler',
  'commercial-conveyor-pizza-oven-modeler',
  'range-hood-extraction-efficiency-modeler',
  'kitchen-fire-emergency-guide'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `CommercialRotisserieCreosoteModeler cross-links allowlisted tool ${slug}`);
}

// 5. Guides across all 5 languages (197 per language = 985 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 197, `${file} has 197 entries (got ${data.length})`);
  assert(new Set(data.map((i) => i.slug)).size === 197, `${file} has 197 unique slugs`);

  for (const slug of WAVE130_GUIDE_SLUGS) {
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
assert(enToolsHub.includes("slug: 'commercial-rotisserie-creosote-modeler'"), 'EN tools hub spotlights commercial-rotisserie-creosote-modeler');
assert((langToolsHub.match(/slug: 'commercial-rotisserie-creosote-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for rotisserie creosote modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  const txt = readText(rel);
  assert(txt.includes("commercialRotisserieCreosote"), `${rel} wires commercialRotisserieCreosote`);
}

assert(readText('src/pages/rss.xml.ts').includes("path: '/tools/commercial-rotisserie-creosote-modeler/'"), 'rss.xml.ts includes commercial-rotisserie-creosote-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('13227+') && llms.includes('109 Google-indexed everyday consumer tools') && llms.includes('197 evergreen guides'), 'llms.txt updated to 13227+ / 109 / 197');
assert(llms.includes('commercial-rotisserie-creosote-modeler'), 'llms.txt lists commercial-rotisserie-creosote-modeler');
for (const slug of WAVE130_GUIDE_SLUGS) {
  assert(llms.includes(slug), `llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('13227+') && readme.includes('109 Google-indexed') && readme.includes('197 evergreen guides'), 'README.md updated to 13227+ / 109 / 197');
assert(readme.includes('`commercial-rotisserie-creosote-modeler`'), 'README.md lists commercial-rotisserie-creosote-modeler');

// 7. Optional dist/ audit
if (CHECK_DIST) {
  const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
  assert(fs.existsSync(sitemapPath), 'dist/sitemap-0.xml exists');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';

  for (const lang of LANGS) {
    const prefix = lang === 'en' ? '' : `${lang}/`;
    const toolUrl = `https://isitkitchensafe.com/${prefix}tools/commercial-rotisserie-creosote-modeler/`;
    const toolHtmlPath = path.join(ROOT, 'dist', prefix, 'tools/commercial-rotisserie-creosote-modeler/index.html');
    assert(fs.existsSync(toolHtmlPath), `dist tool exists: ${prefix}tools/commercial-rotisserie-creosote-modeler/index.html`);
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

    for (const slug of WAVE130_GUIDE_SLUGS) {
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

console.log(`\nWave 130 Schema Audit: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
