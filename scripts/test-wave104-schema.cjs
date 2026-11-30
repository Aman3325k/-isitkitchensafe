#!/usr/bin/env node
/**
 * Wave 104 Validation Suite — TOOL-CONSUMER-131
 * Verifies:
 *   1. Tool #96 (`commercial-blast-chiller-spore-modeler`) allowlist elevation (96 tools total)
 *   2. 5-language component localization (ITEM_I18N, JS_STATUS_I18N, localizedData), cross-links, FDA 3-501.14 / UK ECFA 90-min citations
 *   3. Standalone tool page JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList`; NO `Article` schema; 0 `noindex`; 0 raw LaTeX)
 *   4. 3 new evergreen blog guides across all 5 languages (`155 -> 158`, 790 articles total, 100% slug parity, 5 FAQs, 0 raw LaTeX)
 *   5. Contextual interactive tool routing in EN + [lang] blog/compare routes, EN + [lang] Tools Hubs (`es`, `zh-cn`, `ja`), `rss.xml.ts`, `public/llms.txt`, and `README.md`
 *   6. When `--dist` is passed: verifies built HTML for all 5 tool pages, all 15 blog pages (3 guides x 5 langs), contextual tool CTA links, `rss.xml`, `llms.txt`, and sitemap inclusion.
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

const TOOL_SLUG = 'commercial-blast-chiller-spore-modeler';
const WAVE104_GUIDES = [
  {
    slug: 'cooling-hot-food-fridge-fda-3-501-14-clostridium-perfringens-guide',
    expectedToolPath: '/tools/commercial-blast-chiller-spore-modeler/',
  },
  {
    slug: 'blast-chiller-evaporator-frost-defrost-listeria-aerosol-safety-guide',
    expectedToolPath: '/tools/commercial-blast-chiller-spore-modeler/',
  },
  {
    slug: 'cooluli-mini-fridge-cpsc-recall-26-685-thermoelectric-food-safety-guide',
    expectedToolPath: '/tools/product-recalls-scanner/',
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

console.log('=== Wave 104 Static & Schema Audit (TOOL-CONSUMER-131) ===\n');

// 1. Allowlist check
const allowlist = JSON.parse(read('src/data/consumer-tools-allowlist.json'));
assert(Array.isArray(allowlist), 'consumer-tools-allowlist.json must be a JSON array');
assert(allowlist.length === 96, `Expected 96 allowlisted consumer tools, got ${allowlist.length}`);
assert(allowlist.includes(TOOL_SLUG), `${TOOL_SLUG} must be included in consumer-tools-allowlist.json`);

// 2. Data file check
const toolDataRaw = read('src/data/blast-chiller-spore-data.json');
assert(toolDataRaw.includes('3-501.14'), 'blast-chiller-spore-data.json missing FDA 3-501.14');
assert(toolDataRaw.includes('ECFA 90-Minute Rule'), 'blast-chiller-spore-data.json missing UK ECFA 90-Minute Rule');
assert(toolDataRaw.includes('Clostridium perfringens'), 'blast-chiller-spore-data.json missing Clostridium perfringens');

// 3. Component check
const comp = read('src/components/CommercialBlastChillerSporeModeler.astro');
assert(comp.includes('const ITEM_I18N'), 'CommercialBlastChillerSporeModeler.astro missing ITEM_I18N');
assert(comp.includes('const JS_STATUS_I18N'), 'CommercialBlastChillerSporeModeler.astro missing JS_STATUS_I18N');
assert(comp.includes('const localizedData = {'), 'CommercialBlastChillerSporeModeler.astro missing localizedData');
assert(!comp.includes('defaultStatusPill: "{d.'), 'CommercialBlastChillerSporeModeler.astro has corrupted dictionary placeholder');
for (const loc of LOCALES) {
  const key = loc === 'zh-cn' ? "'zh-cn':" : `${loc}:`;
  assert(comp.includes(key), `CommercialBlastChillerSporeModeler.astro missing locale block ${key}`);
}
assert(!hasRawLatex(comp), 'CommercialBlastChillerSporeModeler.astro contains raw LaTeX delimiters');
assert(comp.includes('/tools/commercial-soft-serve-listeria-modeler/'), 'Component missing cross-link to commercial-soft-serve-listeria-modeler');
assert(comp.includes('/tools/commercial-ice-machine-biofilm-modeler/'), 'Component missing cross-link to commercial-ice-machine-biofilm-modeler');
assert(comp.includes('/tools/refrigerator-cross-contamination-modeler/'), 'Component missing cross-link to refrigerator-cross-contamination-modeler');
assert(comp.includes('/tools/refrigerator-defrost-safety-modeler/'), 'Component missing cross-link to refrigerator-defrost-safety-modeler');
assert(comp.includes('/tools/freezer-burn-sublimation-modeler/'), 'Component missing cross-link to freezer-burn-sublimation-modeler');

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

// 5. Blog JSON datasets (158 guides × 5 = 790, 100% slug parity)
const blogsByLang = {};
for (const loc of LOCALES) {
  const posts = JSON.parse(read(BLOG_FILES[loc]));
  blogsByLang[loc] = posts;
  assert(posts.length === 158, `Expected 158 guides in ${BLOG_FILES[loc]}, got ${posts.length}`);
  const slugs = new Set(posts.map((p) => p.slug));
  assert(slugs.size === 158, `Duplicate slug detected in ${BLOG_FILES[loc]}`);
}

const enSlugs = blogsByLang.en.map((p) => p.slug);
for (const loc of LOCALES.slice(1)) {
  const locSlugs = blogsByLang[loc].map((p) => p.slug);
  const sameOrderAndSet =
    enSlugs.length === locSlugs.length && enSlugs.every((s, idx) => s === locSlugs[idx]);
  assert(sameOrderAndSet, `100% slug parity mismatch between en and ${loc}`);
}

for (const guide of WAVE104_GUIDES) {
  for (const loc of LOCALES) {
    const entry = blogsByLang[loc].find((p) => p.slug === guide.slug);
    assert(Boolean(entry), `Missing guide ${guide.slug} in ${loc}`);
    if (!entry) continue;
    assert(Array.isArray(entry.sections) && entry.sections.length >= 6, `Guide ${guide.slug} (${loc}) expected >=6 sections`);
    assert(Array.isArray(entry.faqs) && entry.faqs.length === 5, `Guide ${guide.slug} (${loc}) expected 5 FAQs`);
    assert(Array.isArray(entry.relatedTools) && entry.relatedTools.length === 3, `Guide ${guide.slug} (${loc}) expected 3 relatedTools`);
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
  assert(src.includes(`'commercialBlastChiller'`), `${label} missing commercialBlastChiller key`);
  assert(src.includes(`/tools/${TOOL_SLUG}/`), `${label} missing tool path /tools/${TOOL_SLUG}/`);
}
for (const [label, src] of [
  ['blog/[slug].astro', blogRouteEn],
  ['[lang]/blog/[slug].astro', blogRouteLang],
]) {
  assert(src.includes('cooling-hot-food-fridge-fda'), `${label} missing cooling-hot-food-fridge-fda matcher`);
  assert(src.includes('blast-chiller-evaporator-frost'), `${label} missing blast-chiller-evaporator-frost matcher`);
  assert(src.includes('cooluli-mini-fridge'), `${label} missing cooluli-mini-fridge matcher`);
}

const toolsHubEn = read('src/pages/tools/index.astro');
const toolsHubLang = read('src/pages/[lang]/tools/index.astro');
assert(toolsHubEn.includes(`slug: '${TOOL_SLUG}'`), 'tools/index.astro missing elevated tool in featuredHeroTools');
const hubMatches = (toolsHubLang.match(new RegExp(`slug:\\s*'${TOOL_SLUG}'`, 'g')) || []).length;
assert(hubMatches === 3, `Expected 3 heroTools entries (es, zh-cn, ja) in [lang]/tools/index.astro, got ${hubMatches}`);

const rssSrc = read('src/pages/rss.xml.ts');
assert(rssSrc.includes(`/tools/${TOOL_SLUG}/`), 'rss.xml.ts missing elevated tool entry');

const llmsTxt = read('public/llms.txt');
assert(llmsTxt.includes('**96 Google-indexed everyday consumer'), 'llms.txt missing updated 96 consumer tools count');
assert(llmsTxt.includes('**158 evergreen guides'), 'llms.txt missing updated 158 guides count');
assert(llmsTxt.includes(`/tools/${TOOL_SLUG}/`), 'llms.txt missing elevated tool link');
for (const guide of WAVE104_GUIDES) {
  assert(llmsTxt.includes(`/blog/${guide.slug}/`), `llms.txt missing Wave 104 guide ${guide.slug}`);
}

const readme = read('README.md');
assert(readme.includes('**96 Google-indexed Everyday Consumer'), 'README.md missing updated 96 consumer tools count');
assert(readme.includes('**158 evergreen guides'), 'README.md missing updated 158 guides count');
assert(readme.includes(TOOL_SLUG), `${TOOL_SLUG} missing in README.md`);

// 7. Built Distribution Checks (--dist)
if (CHECK_DIST) {
  console.log('\n--- Checking Built HTML in dist/ ---');
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(distDir), 'dist/ directory must exist');

  // 7a. Elevated tool HTML pages (5 languages)
  const toolHtmlPaths = [
    `tools/${TOOL_SLUG}/index.html`,
    `es/tools/${TOOL_SLUG}/index.html`,
    `pt/tools/${TOOL_SLUG}/index.html`,
    `zh-cn/tools/${TOOL_SLUG}/index.html`,
    `ja/tools/${TOOL_SLUG}/index.html`,
  ];
  for (const rel of toolHtmlPaths) {
    const full = path.join(distDir, rel);
    assert(fs.existsSync(full), `Missing built tool HTML: dist/${rel}`);
    if (!fs.existsSync(full)) continue;
    const html = fs.readFileSync(full, 'utf8');
    assert(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `dist/${rel} missing WebApplication schema`);
    assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `dist/${rel} missing FAQPage schema`);
    assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `dist/${rel} missing BreadcrumbList schema`);
    assert(!html.includes('noindex'), `dist/${rel} unexpectedly contains noindex`);
    assert(!hasRawLatex(html), `dist/${rel} contains raw LaTeX`);
  }

  // 7b. Blog guide HTML pages (3 guides x 5 langs = 15 pages)
  for (const guide of WAVE104_GUIDES) {
    for (const loc of LOCALES) {
      const rel = loc === 'en' ? `blog/${guide.slug}/index.html` : `${loc}/blog/${guide.slug}/index.html`;
      const full = path.join(distDir, rel);
      assert(fs.existsSync(full), `Missing built blog HTML: dist/${rel}`);
      if (!fs.existsSync(full)) continue;
      const html = fs.readFileSync(full, 'utf8');
      assert(
        html.includes('"@type":"BlogPosting"') ||
        html.includes('"@type": "BlogPosting"') ||
        html.includes('"@type":"Article"') ||
        html.includes('"@type": "Article"'),
        `dist/${rel} missing BlogPosting/Article schema`
      );
      assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `dist/${rel} missing FAQPage schema`);
      assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `dist/${rel} missing BreadcrumbList schema`);
      const expectedLocPath = loc === 'en' ? guide.expectedToolPath : `/${loc}${guide.expectedToolPath}`;
      assert(html.includes(expectedLocPath), `dist/${rel} missing expected contextual tool path ${expectedLocPath}`);
      assert(!html.includes('noindex'), `dist/${rel} unexpectedly contains noindex`);
      assert(!hasRawLatex(html), `dist/${rel} contains raw LaTeX`);
    }
  }

  // 7c. Syndication, sitemap & meta assets
  const distRss = path.join(distDir, 'rss.xml');
  assert(fs.existsSync(distRss), 'dist/rss.xml must exist');
  if (fs.existsSync(distRss)) {
    const rssContent = fs.readFileSync(distRss, 'utf8');
    assert(rssContent.includes(`/tools/${TOOL_SLUG}/`), 'dist/rss.xml missing elevated tool entry');
    for (const guide of WAVE104_GUIDES) {
      assert(rssContent.includes(`/blog/${guide.slug}/`), `dist/rss.xml missing guide ${guide.slug}`);
    }
  }

  const distLlms = path.join(distDir, 'llms.txt');
  assert(fs.existsSync(distLlms), 'dist/llms.txt must exist');
  if (fs.existsSync(distLlms)) {
    const llmsContent = fs.readFileSync(distLlms, 'utf8');
    assert(llmsContent.includes(`/tools/${TOOL_SLUG}/`), 'dist/llms.txt missing elevated tool link');
  }

  const sitemapFiles = fs.readdirSync(distDir).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  assert(sitemapFiles.length > 0, 'dist/ must contain numbered sitemap XML files');
  const combinedSitemaps = sitemapFiles.map((f) => fs.readFileSync(path.join(distDir, f), 'utf8')).join('\n');
  assert(combinedSitemaps.includes(`/tools/${TOOL_SLUG}/`), 'Built sitemaps missing newly allowlisted tool URL');
  for (const guide of WAVE104_GUIDES) {
    assert(combinedSitemaps.includes(`/blog/${guide.slug}/`), `Built sitemaps missing guide ${guide.slug}`);
  }
}

console.log(`\n========================================`);
console.log(`Wave 104 Schema Suite: ${passed} PASSED, ${failed} FAILED`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
