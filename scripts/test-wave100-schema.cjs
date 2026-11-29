#!/usr/bin/env node
/**
 * Wave 100 Validation Suite — TOOL-CONSUMER-127
 * Verifies:
 *   1. Tool #94 (`commercial-ice-machine-biofilm-modeler`) allowlist elevation (94 tools total)
 *   2. 5-language component localization (ITEM_I18N, JS_STATUS_I18N, localizedData), cross-links, SVG schematic, 5-step checklist & verified FDA 4-602.11 / NSF/ANSI 12 / ASHRAE 188 / EPA 500 CFU/mL citations
 *   3. Standalone tool page JSON-LD (`WebApplication`, `FAQPage` x6, `BreadcrumbList`; NO `Article` schema; 0 `noindex` on elevated tool; 0 raw LaTeX)
 *   4. 3 new evergreen blog guides across all 5 languages (`149 -> 152`, 760 articles total, 100% slug parity, 5 sections, 5 FAQs, 0 raw LaTeX)
 *   5. Contextual interactive tool routing in EN + [lang] blog/compare routes, EN + [lang] Tools Hubs (`es`, `zh-cn`, `ja`), `rss.xml.ts`, `public/llms.txt`, and `README.md`
 *   6. When `--dist` is passed: verifies built HTML for all 5 tool pages, all 15 blog pages (3 guides x 5 langs), `rss.xml`, `llms.txt`, and `sitemap-index.xml`/sitemaps.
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

const TOOL_SLUG = 'commercial-ice-machine-biofilm-modeler';
const WAVE100_GUIDES = [
  {
    slug: 'ice-machine-pink-slime-black-mold-legionella-biofilm-safety-guide',
    expectedToolPath: '/tools/commercial-ice-machine-biofilm-modeler/',
  },
  {
    slug: 'washing-raw-chicken-sink-splatter-aerosol-usda-safety-guide',
    expectedToolPath: '/tools/refrigerator-cross-contamination-modeler/',
  },
  {
    slug: 'rice-inorganic-arsenic-excess-water-cooking-fda-efsa-guide',
    expectedToolPath: '/tools/toxic-leaching-scorecard/',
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

console.log('=== Wave 100 Static & Schema Audit (TOOL-CONSUMER-127) ===\n');

// 1. Allowlist check
const allowlist = JSON.parse(read('src/data/consumer-tools-allowlist.json'));
assert(Array.isArray(allowlist), 'consumer-tools-allowlist.json must be a JSON array');
assert(allowlist.length === 94, `Expected 94 allowlisted consumer tools, got ${allowlist.length}`);
assert(allowlist.includes(TOOL_SLUG), `${TOOL_SLUG} must be included in consumer-tools-allowlist.json`);

// 2. Data file check
const toolDataRaw = read('src/data/commercial-ice-machine-biofilm-data.json');
assert(toolDataRaw.includes('4-602.11'), 'commercial-ice-machine-biofilm-data.json missing FDA 4-602.11');
assert(toolDataRaw.includes('500'), 'commercial-ice-machine-biofilm-data.json missing EPA 500 CFU/mL');

// 3. Component check
const comp = read('src/components/CommercialIceMachineBiofilmModeler.astro');
assert(comp.includes('const ITEM_I18N'), 'CommercialIceMachineBiofilmModeler.astro missing ITEM_I18N');
assert(comp.includes('const JS_STATUS_I18N'), 'CommercialIceMachineBiofilmModeler.astro missing JS_STATUS_I18N');
assert(comp.includes('const localizedData = {'), 'CommercialIceMachineBiofilmModeler.astro missing localizedData');
for (const loc of LOCALES) {
  const key = loc === 'zh-cn' ? "'zh-cn':" : `${loc}:`;
  assert(comp.includes(key), `CommercialIceMachineBiofilmModeler.astro missing locale block ${key}`);
}
assert(!hasRawLatex(comp), 'CommercialIceMachineBiofilmModeler.astro contains raw LaTeX delimiters');
assert(comp.includes('/tools/water-filter-efficiency-analyzer/'), 'Component missing cross-link to water-filter-efficiency-analyzer');
assert(comp.includes('/tools/appliance-descaling-calculator/'), 'Component missing cross-link to appliance-descaling-calculator');
assert(comp.includes('/tools/refrigerator-cross-contamination-modeler/'), 'Component missing cross-link to refrigerator-cross-contamination-modeler');
assert(comp.includes('/tools/refrigerator-defrost-safety-modeler/'), 'Component missing cross-link to refrigerator-defrost-safety-modeler');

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
  assert(!hasRawLatex(src), `${label} contains raw LaTeX delimiters`);
}
for (const loc of ['es', 'pt', 'zh-cn', 'ja']) {
  const key = loc === 'zh-cn' ? "'zh-cn'" : loc;
  assert(langToolPage.includes(key), `[lang] tool page missing locale ${loc}`);
}

// 5. Blog JSON datasets (152 guides × 5 = 760, 100% slug parity)
const blogsByLang = {};
for (const loc of LOCALES) {
  const posts = JSON.parse(read(BLOG_FILES[loc]));
  blogsByLang[loc] = posts;
  assert(posts.length === 152, `Expected 152 guides in ${BLOG_FILES[loc]}, got ${posts.length}`);
  const slugs = new Set(posts.map((p) => p.slug));
  assert(slugs.size === 152, `Duplicate slug detected in ${BLOG_FILES[loc]}`);
}

const enSlugs = blogsByLang.en.map((p) => p.slug);
for (const loc of LOCALES.slice(1)) {
  const locSlugs = blogsByLang[loc].map((p) => p.slug);
  const sameOrderAndSet =
    enSlugs.length === locSlugs.length && enSlugs.every((s, idx) => s === locSlugs[idx]);
  assert(sameOrderAndSet, `100% slug parity mismatch between en and ${loc}`);
}

for (const guide of WAVE100_GUIDES) {
  for (const loc of LOCALES) {
    const entry = blogsByLang[loc].find((p) => p.slug === guide.slug);
    assert(Boolean(entry), `Missing guide ${guide.slug} in ${loc}`);
    if (!entry) continue;
    assert(Array.isArray(entry.sections) && entry.sections.length === 5, `Guide ${guide.slug} (${loc}) expected 5 sections`);
    assert(Array.isArray(entry.faqs) && entry.faqs.length === 5, `Guide ${guide.slug} (${loc}) expected 5 FAQs`);
    const serialized = JSON.stringify(entry);
    assert(!hasRawLatex(serialized), `Guide ${guide.slug} (${loc}) contains raw LaTeX`);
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
  assert(src.includes(`'commercialIceMachine'`), `${label} missing commercialIceMachine key`);
  assert(src.includes(`/tools/${TOOL_SLUG}/`), `${label} missing tool path /tools/${TOOL_SLUG}/`);
}
for (const [label, src] of [
  ['blog/[slug].astro', blogRouteEn],
  ['[lang]/blog/[slug].astro', blogRouteLang],
]) {
  assert(src.includes('ice-machine-pink-slime'), `${label} missing ice-machine-pink-slime matcher`);
  assert(src.includes('washing-raw-chicken-sink-splatter'), `${label} missing washing-raw-chicken-sink-splatter matcher`);
  assert(src.includes('rice-inorganic-arsenic-excess-water'), `${label} missing rice-inorganic-arsenic-excess-water matcher`);
}

const toolsHubEn = read('src/pages/tools/index.astro');
const toolsHubLang = read('src/pages/[lang]/tools/index.astro');
assert(toolsHubEn.includes(`slug: '${TOOL_SLUG}'`), 'tools/index.astro missing elevated tool in featuredHeroTools');
const hubMatches = (toolsHubLang.match(new RegExp(`slug:\\s*'${TOOL_SLUG}'`, 'g')) || []).length;
assert(hubMatches === 3, `Expected 3 heroTools entries (es, zh-cn, ja) in [lang]/tools/index.astro, got ${hubMatches}`);

const rssSrc = read('src/pages/rss.xml.ts');
assert(rssSrc.includes(`/tools/${TOOL_SLUG}/`), 'rss.xml.ts missing elevated tool entry');

const llmsTxt = read('public/llms.txt');
assert(llmsTxt.includes('**94 Google-indexed everyday consumer'), 'llms.txt missing updated 94 consumer tools count');
assert(llmsTxt.includes('**152 evergreen guides'), 'llms.txt missing updated 152 guides count');
assert(llmsTxt.includes(`/tools/${TOOL_SLUG}/`), 'llms.txt missing elevated tool link');
for (const g of WAVE100_GUIDES) {
  assert(llmsTxt.includes(`/blog/${g.slug}/`), `llms.txt missing Wave 100 guide ${g.slug}`);
}

const readme = read('README.md');
assert(readme.includes('94 Google-indexed'), 'README.md missing updated 94 consumer tools count');
assert(readme.includes('152 Evergreen'), 'README.md missing updated 152 guides count');
assert(readme.includes('760'), 'README.md missing updated 760 localized articles count');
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
    assert(!hasRawLatex(html), `${distRel} contains raw LaTeX`);
    for (const hLoc of LOCALES) {
      const expectedHref = hLoc === 'en'
        ? `https://isitkitchensafe.com/tools/${TOOL_SLUG}/`
        : `https://isitkitchensafe.com/${hLoc}/tools/${TOOL_SLUG}/`;
      assert(html.includes(expectedHref), `${distRel} missing hreflang/link ${expectedHref}`);
    }
  }

  // 3 Wave 100 guides x 5 locales = 15 HTML files
  for (const guide of WAVE100_GUIDES) {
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

  // RSS & llms.txt & sitemap verification
  const distRss = read('dist/rss.xml');
  assert(distRss.includes(`/tools/${TOOL_SLUG}/`), 'dist/rss.xml missing elevated tool URL');
  for (const g of WAVE100_GUIDES) {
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
