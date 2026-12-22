#!/usr/bin/env node
/**
 * Wave 126 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave126-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave126-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE126_GUIDE_SLUGS = [
  'commercial-ventless-hood-esp-ul-710b-ozone-safety-guide',
  'built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide',
  'nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide'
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

// 1. Consumer tools allowlist (107 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 107, `allowlist has 107 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 107, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-ventless-hood-esp-modeler'), 'allowlist contains commercial-ventless-hood-esp-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-ventless-hood-esp-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-ventless-hood-esp-modeler'");

// 3. Tool EN + [lang] wrappers + component + data checks
const enToolPage = readText('src/pages/tools/commercial-ventless-hood-esp-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-ventless-hood-esp-modeler.astro');
const toolComp = readText('src/components/CommercialVentlessHoodEspModeler.astro');
const hoodData = readJson('src/data/ventless-hood-esp-data.json');

assert(hoodData.hoodConfigurations.every((h) => h.collectorPlateAreaSqFt >= 100), 'ventless-hood-esp-data.json plate areas calibrated >=100 sq ft');
assert(hoodData.applianceEffluents.every((a) => a.greaseEmissionRateLbHr <= 1.0), 'ventless-hood-esp-data.json aerosol emission rates calibrated <=1.0 lb/hr');
assert(JSON.stringify(hoodData).includes('NFPA 96 Chapter 14') && JSON.stringify(hoodData).includes('ACGIH'), 'ventless-hood-esp-data.json cites NFPA 96 Chapter 14 and ACGIH');
assert(!JSON.stringify(hoodData).includes('roof roof'), 'ventless-hood-esp-data.json fixed duplicate word typo');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} ventless tool page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} ventless tool page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} ventless tool page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} ventless tool page renders visible FAQ accordion`);
  for (const slug of WAVE126_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} ventless tool page links companion guide ${slug}`);
  }
  assert(txt.includes('UL 710B') && txt.includes('NFPA 96') && txt.includes('ACGIH'), `${label} ventless tool page references UL 710B, NFPA 96, and ACGIH`);
  assert(!LATEX_RE.test(txt), `${label} ventless tool page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialVentlessHoodEspModeler has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'CommercialVentlessHoodEspModeler guards against duplicate init');
assert(toolComp.includes('toolPrefix'), 'CommercialVentlessHoodEspModeler uses locale-aware toolPrefix links');
assert(!LATEX_RE.test(toolComp), 'CommercialVentlessHoodEspModeler has zero raw LaTeX');
for (const slug of [
  'range-hood-extraction-efficiency-modeler',
  'commercial-conveyor-pizza-oven-modeler',
  'commercial-charbroiler-pah-modeler',
  'gas-stove-benzene-no2-calculator',
  'air-fryer-pah-resuspension-modeler',
  'kitchen-fire-emergency-guide'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `CommercialVentlessHoodEspModeler cross-links allowlisted tool ${slug}`);
}

// 4. Guides across all 5 languages (191 per language = 955 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 191, `${file} has 191 entries (got ${data.length})`);
  assert(new Set(data.map((i) => i.slug)).size === 191, `${file} has 191 unique slugs`);

  for (const slug of WAVE126_GUIDE_SLUGS) {
    const entry = data.find((g) => g.slug === slug);
    assert(Boolean(entry), `${file} contains ${slug}`);
    if (entry) {
      assert(entry.date === '2026-12-22', `${file} ${slug} date === 2026-12-22`);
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

// 5. Hub, routing, RSS, llms.txt & README wiring
const enToolsHub = readText('src/pages/tools/index.astro');
const langToolsHub = readText('src/pages/[lang]/tools/index.astro');
assert(enToolsHub.includes("slug: 'commercial-ventless-hood-esp-modeler'"), 'EN tools hub spotlights commercial-ventless-hood-esp-modeler');
assert((langToolsHub.match(/slug: 'commercial-ventless-hood-esp-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for ventless hood modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  assert(readText(rel).includes('commercialVentlessHoodEsp'), `${rel} defines/wires commercialVentlessHoodEsp`);
}

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro']) {
  const txt = readText(rel);
  assert(txt.includes('commercial-ventless-hood-esp'), `${rel} routes ventless hood guide`);
  assert(txt.includes('built-luum-light-up-tumbler-cpsc-recall'), `${rel} routes BUILT LUUM recall guide`);
  assert(txt.includes('rasff-2026-4172-aluminium-bottle-2026-4141'), `${rel} routes RASFF 2026.4172/4141 guide`);
}

assert(readText('src/pages/rss.xml.ts').includes("'/tools/commercial-ventless-hood-esp-modeler/'"), 'rss.xml.ts lists commercial-ventless-hood-esp-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('13147+ static pages'), 'public/llms.txt shows 13147+ static pages');
assert(llms.includes('107 Google-indexed everyday consumer tools') && llms.includes('107 Google-indexed everyday consumer diagnostic tools'), 'public/llms.txt shows 107 Google-indexed consumer tools');
assert(llms.includes('191 evergreen guides per language** (955 localized articles)'), 'public/llms.txt shows 191 guides / 955 articles');
assert(llms.includes('https://isitkitchensafe.com/tools/commercial-ventless-hood-esp-modeler/'), 'public/llms.txt lists ventless hood modeler');
for (const slug of WAVE126_GUIDE_SLUGS) {
  assert(llms.includes(`https://isitkitchensafe.com/blog/${slug}/`), `public/llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('13147+ static pages') || readme.includes('13,147+ Static Pages'), 'README.md shows 13,147+ static pages');
assert(readme.includes('107 Home Kitchen Safety') && readme.includes('103 Commercial'), 'README.md shows 107 Home + 103 Commercial split');
assert(readme.includes('191 evergreen guides') && readme.includes('955 localized articles'), 'README.md shows 191 guides / 955 articles');
assert(readme.includes('328 Comparisons × 5 Languages = 1,640 Pages'), 'README.md shows 328 comparisons / 1,640 pages');
assert(readme.includes('(`commercial-ventless-hood-esp-modeler`)'), 'README.md lists ventless hood modeler');

// 6. Optional dist/ audit after npm run build
if (CHECK_DIST) {
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(distDir), 'dist/ directory exists');

  const toolPaths = [
    'tools/commercial-ventless-hood-esp-modeler/index.html',
    'es/tools/commercial-ventless-hood-esp-modeler/index.html',
    'pt/tools/commercial-ventless-hood-esp-modeler/index.html',
    'zh-cn/tools/commercial-ventless-hood-esp-modeler/index.html',
    'ja/tools/commercial-ventless-hood-esp-modeler/index.html'
  ];

  for (const rel of toolPaths) {
    const p = path.join(distDir, rel);
    assert(fs.existsSync(p), `dist/${rel} exists`);
    if (fs.existsSync(p)) {
      const html = fs.readFileSync(p, 'utf8');
      assert(!/<meta\s+name="robots"\s+content="noindex/i.test(html), `dist/${rel} is indexable (no noindex meta)`);
      assert(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `dist/${rel} has WebApplication JSON-LD`);
      const ldScripts = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
      const faqMatch = ldScripts.find((s) => s.includes('"FAQPage"'));
      assert(Boolean(faqMatch), `dist/${rel} has FAQPage JSON-LD script`);
      if (faqMatch) {
        const parsed = JSON.parse(faqMatch);
        assert(Array.isArray(parsed.mainEntity) && parsed.mainEntity.length === 6 && parsed.mainEntity.every((q) => q.name && q.acceptedAnswer?.text), `dist/${rel} has 6 populated FAQPage items`);
      }
      assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `dist/${rel} has BreadcrumbList JSON-LD`);
      assert(html.includes('hreflang="en"') && html.includes('hreflang="ja"'), `dist/${rel} has hreflang tags`);
      assert(!LATEX_RE.test(html), `dist/${rel} has zero raw LaTeX`);
    }
  }

  for (const lang of LANGS) {
    for (const slug of WAVE126_GUIDE_SLUGS) {
      const rel = lang === 'en' ? `blog/${slug}/index.html` : `${lang}/blog/${slug}/index.html`;
      const p = path.join(distDir, rel);
      assert(fs.existsSync(p), `dist/${rel} exists`);
      if (fs.existsSync(p)) {
        const html = fs.readFileSync(p, 'utf8');
        assert(html.includes('"@type":"BlogPosting"') || html.includes('"@type": "BlogPosting"') || html.includes('"@type":"Article"') || html.includes('"@type": "Article"'), `dist/${rel} has Article/BlogPosting JSON-LD`);
        const ldScripts = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
        const faqMatch = ldScripts.find((s) => s.includes('"FAQPage"'));
        assert(Boolean(faqMatch), `dist/${rel} has FAQPage JSON-LD script`);
        if (faqMatch) {
          const parsed = JSON.parse(faqMatch);
          assert(Array.isArray(parsed.mainEntity) && parsed.mainEntity.length === 5 && parsed.mainEntity.every((q) => q.name && q.acceptedAnswer?.text), `dist/${rel} has 5 populated FAQPage items`);
        }
        assert(html.includes('hreflang="en"') && html.includes('hreflang="ja"'), `dist/${rel} has hreflang tags`);
        assert(!LATEX_RE.test(html), `dist/${rel} has zero raw LaTeX`);
      }
    }
  }

  const sitemapPath = path.join(distDir, 'sitemap-0.xml');
  if (fs.existsSync(sitemapPath)) {
    const sm = fs.readFileSync(sitemapPath, 'utf8');
    for (const lang of LANGS) {
      const url = lang === 'en'
        ? 'https://isitkitchensafe.com/tools/commercial-ventless-hood-esp-modeler/'
        : `https://isitkitchensafe.com/${lang}/tools/commercial-ventless-hood-esp-modeler/`;
      assert(sm.includes(url), `sitemap-0.xml includes ${url}`);
    }
    for (const slug of WAVE126_GUIDE_SLUGS) {
      assert(sm.includes(`https://isitkitchensafe.com/blog/${slug}/`), `sitemap-0.xml includes /blog/${slug}/`);
      assert(sm.includes(`https://isitkitchensafe.com/es/blog/${slug}/`), `sitemap-0.xml includes /es/blog/${slug}/`);
      assert(sm.includes(`https://isitkitchensafe.com/ja/blog/${slug}/`), `sitemap-0.xml includes /ja/blog/${slug}/`);
    }
  } else {
    assert(false, 'dist/sitemap-0.xml exists');
  }
}

console.log(`\nAudit Summary: ${passed} passed, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
