#!/usr/bin/env node
/**
 * Wave 98 Validation Suite — TOOL-CONSUMER-125
 * Verifies:
 *   1. Tool #93 (`commercial-immersion-circulator-modeler`) allowlist elevation (93 tools total)
 *   2. 5-language component localization (ITEM_I18N, JS_STATUS_I18N, localizedData), cross-links & corrected FDA Food Code § 3-502.12 / § 3-501.14 / BAM Ch. 17 citations (0 stale § 3-501.13)
 *   3. Standalone tool page JSON-LD (`WebApplication`, `FAQPage` x6, `BreadcrumbList`; NO `Article` schema; 0 `noindex` on elevated tool; 0 raw LaTeX)
 *   4. 3 new evergreen blog guides across all 5 languages (`146 -> 149`, 745 articles total, 100% slug parity, 5 sections, 5 FAQs, 0 raw LaTeX)
 *   5. Contextual interactive tool routing in EN + [lang] blog/compare routes, EN + [lang] Tools Hubs (`es`, `zh-cn`, `ja`), `rss.xml.ts`, `public/llms.txt`, and `README.md`
 *   6. When `--dist` is passed: verifies built HTML for all 5 tool pages, all 15 blog pages (3 guides x 5 langs), all 5 compare pages for `stainless-steel-vs-plastic-sous-vide-container`, `rss.xml`, `llms.txt`, and `sitemap-index.xml`/sitemaps.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');

const LOCALES = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const BLOG_FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json',
};

const TOOL_SLUG = 'commercial-immersion-circulator-modeler';
const WAVE98_GUIDES = [
  {
    slug: 'sous-vide-water-bath-circulation-limescale-clostridium-safety',
    expectedToolPath: '/tools/commercial-immersion-circulator-modeler/',
  },
  {
    slug: 'expert-grill-wire-bristle-brush-cpsc-recall-2026-safety-guide',
    expectedToolPath: '/tools/product-recalls-scanner/',
  },
  {
    slug: 'microwave-superheated-water-coffee-explosion-fda-safety-guide',
    expectedToolPath: '/tools/microwave-steam-splash-simulator/',
  },
];

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error(`❌ FAIL: ${msg}`);
  }
}

function read(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function hasRawLatex(str) {
  return /\$\$|\\frac\{|\\times\s|\\alpha|\\beta|\\mu(?![a-z])|\\sigma|\\theta|\\Delta/.test(str);
}

console.log('=== Wave 98 Static & Schema Audit (TOOL-CONSUMER-125) ===\n');

// 1. Allowlist check
const allowlist = JSON.parse(read('src/data/consumer-tools-allowlist.json'));
assert(Array.isArray(allowlist), 'consumer-tools-allowlist.json must be a JSON array');
assert(allowlist.length === 93, `Expected 93 allowlisted consumer tools, got ${allowlist.length}`);
assert(allowlist.includes(TOOL_SLUG), `${TOOL_SLUG} must be included in consumer-tools-allowlist.json`);

// 2. Data file & zero stale § 3-501.13 / BAM Ch. 10
const toolDataRaw = read('src/data/immersion-circulator-data.json');
assert(!toolDataRaw.includes('3-501.13'), 'immersion-circulator-data.json contains stale FDA § 3-501.13');
assert(!toolDataRaw.includes('BAM Chapter 10'), 'immersion-circulator-data.json contains stale BAM Chapter 10');
assert(toolDataRaw.includes('3-502.12'), 'immersion-circulator-data.json missing FDA § 3-502.12');
assert(toolDataRaw.includes('3-501.14'), 'immersion-circulator-data.json missing FDA § 3-501.14');
assert(toolDataRaw.includes('Chapter 17'), 'immersion-circulator-data.json missing FDA BAM Chapter 17');

// 3. Component check
const comp = read('src/components/CommercialImmersionCirculatorModeler.astro');
assert(comp.includes('const ITEM_I18N'), 'CommercialImmersionCirculatorModeler.astro missing ITEM_I18N');
assert(comp.includes('const JS_STATUS_I18N'), 'CommercialImmersionCirculatorModeler.astro missing JS_STATUS_I18N');
assert(comp.includes('const localizedData = {'), 'CommercialImmersionCirculatorModeler.astro missing localizedData');
for (const loc of LOCALES) {
  const key = loc === 'zh-cn' ? "'zh-cn':" : `${loc}:`;
  assert(comp.includes(key), `CommercialImmersionCirculatorModeler.astro missing locale block ${key}`);
}
assert(!comp.includes('3-501.13'), 'CommercialImmersionCirculatorModeler.astro contains stale § 3-501.13');
assert(!hasRawLatex(comp), 'CommercialImmersionCirculatorModeler.astro contains raw LaTeX delimiters');
assert(comp.includes('/tools/sous-vide-pouch-delamination-modeler/'), 'Component missing cross-link to sous-vide-pouch-delamination-modeler');
assert(comp.includes('/tools/sous-vide-plastic-microbial-modeler/'), 'Component missing cross-link to sous-vide-plastic-microbial-modeler');
assert(comp.includes('/tools/appliance-descaling-calculator/'), 'Component missing cross-link to appliance-descaling-calculator');
assert(comp.includes('/tools/internal-cooking-temp-chart/'), 'Component missing cross-link to internal-cooking-temp-chart');

// 4. English + [lang] tool pages check
const enToolPage = read(`src/pages/tools/${TOOL_SLUG}.astro`);
const langToolPage = read(`src/pages/[lang]/tools/${TOOL_SLUG}.astro`);

for (const [label, src] of [
  ['EN tool page', enToolPage],
  ['[lang] tool page', langToolPage],
]) {
  assert(src.includes('"@type": "WebApplication"'), `${label} missing WebApplication JSON-LD`);
  assert(src.includes('"@type": "FAQPage"'), `${label} missing FAQPage JSON-LD`);
  assert(src.includes('"@type": "BreadcrumbList"'), `${label} missing BreadcrumbList JSON-LD`);
  assert(src.includes('excludeArticleSchema={true}'), `${label} missing excludeArticleSchema={true}`);
  assert(src.includes('excludeFaqSchema={true}'), `${label} missing excludeFaqSchema={true}`);
  assert(src.includes('excludeBreadcrumbSchema={true}'), `${label} missing excludeBreadcrumbSchema={true}`);
  assert(!src.includes('noindex'), `${label} contains unexpected noindex directive`);
  assert(!src.includes('3-501.13'), `${label} contains stale FDA § 3-501.13`);
  assert(!hasRawLatex(src), `${label} contains raw LaTeX delimiters`);
}
for (const loc of ['es', 'pt', 'zh-cn', 'ja']) {
  const key = loc === 'zh-cn' ? "'zh-cn'" : loc;
  assert(langToolPage.includes(key), `[lang] tool page missing locale ${loc}`);
}

// 5. Blog JSON datasets (149 guides × 5 = 745, 100% slug parity)
const blogsByLang = {};
for (const loc of LOCALES) {
  const posts = JSON.parse(read(BLOG_FILES[loc]));
  blogsByLang[loc] = posts;
  assert(posts.length === 149, `Expected 149 guides in ${BLOG_FILES[loc]}, got ${posts.length}`);
  const slugs = new Set(posts.map((p) => p.slug));
  assert(slugs.size === 149, `Duplicate slug detected in ${BLOG_FILES[loc]}`);
}

const enSlugs = blogsByLang.en.map((p) => p.slug);
for (const loc of LOCALES.slice(1)) {
  const locSlugs = blogsByLang[loc].map((p) => p.slug);
  const sameOrderAndSet =
    enSlugs.length === locSlugs.length && enSlugs.every((s, idx) => s === locSlugs[idx]);
  assert(sameOrderAndSet, `100% slug parity mismatch between en and ${loc}`);
}

for (const guide of WAVE98_GUIDES) {
  for (const loc of LOCALES) {
    const entry = blogsByLang[loc].find((p) => p.slug === guide.slug);
    assert(Boolean(entry), `Missing guide ${guide.slug} in ${loc}`);
    if (!entry) continue;
    assert(Array.isArray(entry.sections) && entry.sections.length === 5, `Guide ${guide.slug} (${loc}) expected 5 sections`);
    assert(Array.isArray(entry.faqs) && entry.faqs.length === 5, `Guide ${guide.slug} (${loc}) expected 5 FAQs`);
    const serialized = JSON.stringify(entry);
    assert(!hasRawLatex(serialized), `Guide ${guide.slug} (${loc}) contains raw LaTeX`);
    assert(!serialized.includes('3-501.13'), `Guide ${guide.slug} (${loc}) contains stale FDA § 3-501.13`);
  }
}

// 6. Contextual Routing + Hubs + RSS + Docs
const blogRouteEn = read('src/pages/blog/[slug].astro');
const blogRouteLang = read('src/pages/[lang]/blog/[slug].astro');
const compareRouteEn = read('src/pages/compare/[slug].astro');
const compareRouteLang = read('src/pages/[lang]/compare/[slug].astro');

for (const [label, src] of [
  ['blog/[slug].astro', blogRouteEn],
  ['[lang]/blog/[slug].astro', blogRouteLang],
  ['compare/[slug].astro', compareRouteEn],
  ['[lang]/compare/[slug].astro', compareRouteLang],
]) {
  assert(src.includes(`'commercialImmersionCirculator'`), `${label} missing commercialImmersionCirculator key`);
  assert(src.includes(`/tools/${TOOL_SLUG}/`), `${label} missing tool path /tools/${TOOL_SLUG}/`);
}
for (const [label, src] of [
  ['blog/[slug].astro', blogRouteEn],
  ['[lang]/blog/[slug].astro', blogRouteLang],
]) {
  assert(src.includes('sous-vide-water-bath-circulation'), `${label} missing sous-vide-water-bath-circulation matcher`);
  assert(src.includes('microwave-superheated-water-coffee-explosion'), `${label} missing microwave-superheated-water-coffee-explosion matcher`);
  assert(src.includes('expert-grill-wire-bristle-brush-cpsc-recall'), `${label} missing expert-grill-wire-bristle-brush-cpsc-recall matcher`);
}
for (const [label, src] of [
  ['compare/[slug].astro', compareRouteEn],
  ['[lang]/compare/[slug].astro', compareRouteLang],
]) {
  assert(src.includes('stainless-steel-vs-plastic-sous-vide-container'), `${label} missing stainless-steel-vs-plastic-sous-vide-container matcher`);
  assert(src.includes('pa-pe-vacuum-pouch-vs-ldpe-zipper-bag-sous-vide'), `${label} must retain Wave 94 pouch delamination matcher`);
}

const toolsHubEn = read('src/pages/tools/index.astro');
const toolsHubLang = read('src/pages/[lang]/tools/index.astro');
assert(!toolsHubEn.includes('3-501.13'), 'tools/index.astro contains stale FDA § 3-501.13');
assert(!toolsHubLang.includes('3-501.13'), '[lang]/tools/index.astro contains stale FDA § 3-501.13');
assert(toolsHubEn.includes(`slug: '${TOOL_SLUG}'`), 'tools/index.astro missing elevated tool in featuredHeroTools');
const hubMatches = (toolsHubLang.match(new RegExp(`slug:\\s*'${TOOL_SLUG}'`, 'g')) || []).length;
assert(hubMatches === 3, `Expected 3 heroTools entries (es, zh-cn, ja) in [lang]/tools/index.astro, got ${hubMatches}`);

const rssSrc = read('src/pages/rss.xml.ts');
assert(rssSrc.includes(`/tools/${TOOL_SLUG}/`), 'rss.xml.ts missing elevated tool entry');

const llmsTxt = read('public/llms.txt');
assert(llmsTxt.includes('**93 Google-indexed everyday consumer'), 'llms.txt missing updated 93 consumer tools count');
assert(llmsTxt.includes('**149 evergreen guides'), 'llms.txt missing updated 149 guides count');
assert(llmsTxt.includes(`/tools/${TOOL_SLUG}/`), 'llms.txt missing elevated tool link');
for (const g of WAVE98_GUIDES) {
  assert(llmsTxt.includes(`/blog/${g.slug}/`), `llms.txt missing Wave 98 guide ${g.slug}`);
}

const readme = read('README.md');
assert(readme.includes('93 Google-indexed'), 'README.md missing updated 93 consumer tools count');
assert(readme.includes('149 Evergreen'), 'README.md missing updated 149 guides count');
assert(readme.includes('745'), 'README.md missing updated 745 localized articles count');
assert(readme.includes(TOOL_SLUG), 'README.md missing elevated tool slug');

// 7. Built HTML & Output Verification (`--dist`)
if (CHECK_DIST) {
  console.log('\n--- Checking built dist/ artifacts (--dist) ---');

  const extractJsonLd = (html) => {
    const blocks = [];
    const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = re.exec(html)) !== null) {
      try {
        const parsed = JSON.parse(m[1]);
        if (Array.isArray(parsed)) blocks.push(...parsed);
        else blocks.push(parsed);
      } catch (e) {
        assert(false, `Invalid JSON-LD block found: ${e.message}`);
      }
    }
    return blocks;
  };

  // Tool pages across all 5 locales
  for (const loc of LOCALES) {
    const distRel = loc === 'en'
      ? `dist/tools/${TOOL_SLUG}/index.html`
      : `dist/${loc}/tools/${TOOL_SLUG}/index.html`;
    assert(fs.existsSync(path.join(ROOT, distRel)), `Missing built tool file ${distRel}`);
    if (!fs.existsSync(path.join(ROOT, distRel))) continue;
    const html = read(distRel);
    const schemas = extractJsonLd(html);
    const types = schemas.map((s) => s['@type']).flat();
    assert(types.includes('WebApplication'), `${distRel} missing WebApplication schema`);
    assert(types.includes('FAQPage'), `${distRel} missing FAQPage schema`);
    assert(types.includes('BreadcrumbList'), `${distRel} missing BreadcrumbList schema`);
    assert(!types.includes('Article') && !types.includes('BlogPosting'), `${distRel} must NOT contain Article/BlogPosting schema`);
    const faqObj = schemas.find((s) => s['@type'] === 'FAQPage');
    assert(faqObj && Array.isArray(faqObj.mainEntity) && faqObj.mainEntity.length === 6, `${distRel} FAQPage must have 6 questions`);
    assert(!html.includes('noindex'), `${distRel} contains unexpected noindex`);
    assert(!html.includes('3-501.13'), `${distRel} contains stale FDA § 3-501.13`);
    assert(!hasRawLatex(html), `${distRel} contains raw LaTeX`);
    for (const hLoc of LOCALES) {
      const expectedHref = hLoc === 'en'
        ? `https://isitkitchensafe.com/tools/${TOOL_SLUG}/`
        : `https://isitkitchensafe.com/${hLoc}/tools/${TOOL_SLUG}/`;
      assert(html.includes(expectedHref), `${distRel} missing hreflang/link ${expectedHref}`);
    }
  }

  // 3 Wave 98 guides x 5 locales = 15 HTML files
  for (const guide of WAVE98_GUIDES) {
    for (const loc of LOCALES) {
      const distRel = loc === 'en'
        ? `dist/blog/${guide.slug}/index.html`
        : `dist/${loc}/blog/${guide.slug}/index.html`;
      assert(fs.existsSync(path.join(ROOT, distRel)), `Missing built guide ${distRel}`);
      if (!fs.existsSync(path.join(ROOT, distRel))) continue;
      const html = read(distRel);
      const schemas = extractJsonLd(html);
      const types = schemas.map((s) => s['@type']).flat();
      assert(types.includes('BlogPosting'), `${distRel} missing BlogPosting schema`);
      assert(types.includes('FAQPage'), `${distRel} missing FAQPage schema`);
      assert(types.includes('BreadcrumbList'), `${distRel} missing BreadcrumbList schema`);
      const faqObj = schemas.find((s) => s['@type'] === 'FAQPage');
      assert(faqObj && Array.isArray(faqObj.mainEntity) && faqObj.mainEntity.length === 5, `${distRel} FAQPage must have 5 questions`);
      const expectedCtaPrefix = loc === 'en' ? guide.expectedToolPath : `/${loc}${guide.expectedToolPath}`;
      assert(html.includes(expectedCtaPrefix), `${distRel} missing expected tool CTA ${expectedCtaPrefix}`);
      assert(!hasRawLatex(html), `${distRel} contains raw LaTeX`);
    }
  }

  // Compare routing verification for stainless-steel-vs-plastic-sous-vide-container
  for (const loc of LOCALES) {
    const distRel = loc === 'en'
      ? 'dist/compare/stainless-steel-vs-plastic-sous-vide-container/index.html'
      : `dist/${loc}/compare/stainless-steel-vs-plastic-sous-vide-container/index.html`;
    assert(fs.existsSync(path.join(ROOT, distRel)), `Missing built compare page ${distRel}`);
    if (!fs.existsSync(path.join(ROOT, distRel))) continue;
    const html = read(distRel);
    const expectedCtaPrefix = loc === 'en' ? `/tools/${TOOL_SLUG}/` : `/${loc}/tools/${TOOL_SLUG}/`;
    assert(html.includes(expectedCtaPrefix), `${distRel} missing elevated tool CTA ${expectedCtaPrefix}`);
  }

  // RSS & llms.txt & sitemap verification
  const distRss = read('dist/rss.xml');
  assert(distRss.includes(`/tools/${TOOL_SLUG}/`), 'dist/rss.xml missing elevated tool URL');
  for (const g of WAVE98_GUIDES) {
    assert(distRss.includes(`/blog/${g.slug}/`), `dist/rss.xml missing guide ${g.slug}`);
  }

  const distLlms = read('dist/llms.txt');
  assert(distLlms.includes(`/tools/${TOOL_SLUG}/`), 'dist/llms.txt missing elevated tool URL');

  const sitemapFiles = fs.readdirSync(path.join(ROOT, 'dist')).filter((f) => f.startsWith('sitemap') && f.endsWith('.xml'));
  const combinedSitemaps = sitemapFiles.map((f) => read(path.join('dist', f))).join('\n');
  for (const loc of LOCALES) {
    const expectedUrl = loc === 'en'
      ? `https://isitkitchensafe.com/tools/${TOOL_SLUG}/`
      : `https://isitkitchensafe.com/${loc}/tools/${TOOL_SLUG}/`;
    assert(combinedSitemaps.includes(expectedUrl), `Sitemap missing allowlisted tool URL ${expectedUrl}`);
  }
}

console.log(`\n=== Summary: ${passed} PASSED, ${failed} FAILED ===`);
process.exit(failed > 0 ? 1 : 0);
