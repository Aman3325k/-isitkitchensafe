#!/usr/bin/env node
/**
 * Wave 136 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave136-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave136-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE136_GUIDE_SLUGS = [
  'commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide',
  'eu-rasff-2026-10974-iron-migration-metal-food-contact-guide',
  'granitestone-diamond-pro-cpsc-recall-26-377-refund-guide'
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

// 1. Consumer tools allowlist (112 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 112, `allowlist has 112 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 112, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-conveyor-toaster-modeler'), 'allowlist contains commercial-conveyor-toaster-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-conveyor-toaster-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-conveyor-toaster-modeler'");

// 3. Data accuracy check (EU 2017/2158 bug fix: 400 -> 50 wheat soft bread)
const toasterData = readJson('src/data/commercial-conveyor-toaster-data.json');
assert(toasterData.standardsAndLimits.acrylamideEuBenchmarkWheatUgKg === 50, 'acrylamideEuBenchmarkWheatUgKg === 50');
assert(toasterData.standardsAndLimits.acrylamideEuBenchmarkOtherSoftBreadUgKg === 100, 'acrylamideEuBenchmarkOtherSoftBreadUgKg === 100');
assert(toasterData.standardsAndLimits.acrylamideEuBenchmarkCrackersUgKg === 400, 'acrylamideEuBenchmarkCrackersUgKg === 400');
assert(toasterData.standardsAndLimits.acrylamideEuBenchmarkRoastCoffeeUgKg === 400, 'acrylamideEuBenchmarkRoastCoffeeUgKg === 400');
assert(toasterData.standardsAndLimits.oshaCr6PelUgM3 === 5.0, 'oshaCr6PelUgM3 === 5.0');
assert(toasterData.standardsAndLimits.oshaCr6ActionLevelUgM3 === 2.5, 'oshaCr6ActionLevelUgM3 === 2.5');
assert(toasterData.standardsAndLimits.epaCr6MistRfcUgM3 === 0.008, 'epaCr6MistRfcUgM3 === 0.008');

// 4. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-conveyor-toaster-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-conveyor-toaster-modeler.astro');
const toolComp = readText('src/components/CommercialConveyorToasterModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} toaster page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} toaster page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} toaster page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} toaster page renders visible FAQ accordion`);
  for (const slug of WAVE136_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} toaster page links companion guide ${slug}`);
  }
  assert(txt.includes('50 µg/kg') && txt.includes('100 µg/kg') && txt.includes('2017/2158') && txt.includes('1910.1026'), `${label} toaster page references 50/100 µg/kg, 2017/2158 & 1910.1026`);
  assert(!LATEX_RE.test(txt), `${label} toaster page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialConveyorToasterModeler has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'CommercialConveyorToasterModeler guards against duplicate init');
assert(toolComp.includes('toolPrefix'), 'CommercialConveyorToasterModeler uses locale-aware toolPrefix links');
assert(toolComp.includes('BADGE_CLASSES') && !toolComp.includes('bg-${'), 'CommercialConveyorToasterModeler uses static Tailwind classes');
assert(!toolComp.includes('高峰rush'), 'CommercialConveyorToasterModeler has no stray English typo in zh-cn');
assert(toolComp.includes('50 µg/kg') && toolComp.includes('2017/2158'), 'CommercialConveyorToasterModeler references EU 2017/2158 50 µg/kg');
assert(!LATEX_RE.test(toolComp), 'CommercialConveyorToasterModeler has zero raw LaTeX');
for (const slug of [
  'toaster-element-acrylamide-safety-simulator',
  'air-fryer-acrylamide-calculator',
  'range-hood-extraction-efficiency-modeler',
  'commercial-conveyor-broiler-catalytic-modeler',
  'commercial-cookware-nsf-inspector',
  'kitchen-fire-emergency-guide'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `CommercialConveyorToasterModeler cross-links allowlisted tool ${slug}`);
}

// 5. Guides across all 5 languages (206 per language = 1,030 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 206, `${file} has 206 entries (got ${data.length})`);
  assert(new Set(data.map((i) => i.slug)).size === 206, `${file} has 206 unique slugs`);

  for (const slug of WAVE136_GUIDE_SLUGS) {
    const entry = data.find((g) => g.slug === slug);
    assert(Boolean(entry), `${file} contains ${slug}`);
    if (entry) {
      assert(entry.date === '2026-12-28', `${file} ${slug} date === 2026-12-28`);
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
assert(enToolsHub.includes("slug: 'commercial-conveyor-toaster-modeler'"), 'EN tools hub spotlights commercial-conveyor-toaster-modeler');
assert((langToolsHub.match(/slug: 'commercial-conveyor-toaster-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for conveyor toaster modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  const txt = readText(rel);
  assert(txt.includes('commercialConveyorToaster'), `${rel} wires commercialConveyorToaster`);
}

assert(readText('src/pages/rss.xml.ts').includes("path: '/tools/commercial-conveyor-toaster-modeler/'"), 'rss.xml.ts includes commercial-conveyor-toaster-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('13347+') && llms.includes('112 Google-indexed everyday consumer tools') && llms.includes('206 evergreen guides'), 'llms.txt updated to 13347+ / 112 / 206');
assert(llms.includes('commercial-conveyor-toaster-modeler'), 'llms.txt lists commercial-conveyor-toaster-modeler');
for (const slug of WAVE136_GUIDE_SLUGS) {
  assert(llms.includes(slug), `llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('13347+') && readme.includes('112 Google-indexed') && readme.includes('206 evergreen guides'), 'README.md updated to 13347+ / 112 / 206');
assert(readme.includes('`commercial-conveyor-toaster-modeler`'), 'README.md lists commercial-conveyor-toaster-modeler');

// 7. Optional dist/ audit
if (CHECK_DIST) {
  const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
  assert(fs.existsSync(sitemapPath), 'dist/sitemap-0.xml exists');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';

  for (const lang of LANGS) {
    const prefix = lang === 'en' ? '' : `${lang}/`;
    const toolUrl = `https://isitkitchensafe.com/${prefix}tools/commercial-conveyor-toaster-modeler/`;
    const toolHtmlPath = path.join(ROOT, 'dist', prefix, 'tools/commercial-conveyor-toaster-modeler/index.html');
    assert(fs.existsSync(toolHtmlPath), `dist tool exists: ${prefix}tools/commercial-conveyor-toaster-modeler/index.html`);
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

    for (const slug of WAVE136_GUIDE_SLUGS) {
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

console.log(`\nWave 136 Schema Audit: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
