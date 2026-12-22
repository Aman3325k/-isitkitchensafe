#!/usr/bin/env node
/**
 * Wave 122 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave122-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave122-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE122_GUIDE_SLUGS = [
  'commercial-charbroiler-pah-nfpa-96-osha-safety-guide',
  'nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide',
  'sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide'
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

// 1. Consumer tools allowlist (105 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 105, `allowlist has 105 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 105, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-charbroiler-pah-modeler'), 'allowlist contains commercial-charbroiler-pah-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-charbroiler-pah-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-charbroiler-pah-modeler'");

// 3. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-charbroiler-pah-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-charbroiler-pah-modeler.astro');
const toolComp = readText('src/components/CommercialCharbroilerPahModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} charbroiler tool page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} charbroiler tool page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} charbroiler tool page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} charbroiler tool page renders visible FAQ accordion`);
  assert(txt.includes('commercial-charbroiler-pah-nfpa-96-osha-safety-guide'), `${label} charbroiler tool page links companion guide`);
  assert(txt.includes('2023/915'), `${label} charbroiler tool page references EU Regulation 2023/915`);
  assert(!LATEX_RE.test(txt), `${label} charbroiler tool page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialCharbroilerPahModeler has ITEM_I18N and JS_STATUS_I18N');
assert(!LATEX_RE.test(toolComp), 'CommercialCharbroilerPahModeler contains zero raw LaTeX expressions');
assert(toolComp.includes('toolPrefix'), 'CommercialCharbroilerPahModeler uses locale-aware toolPrefix links');
assert(!toolComp.includes("calculatedBaP = ("), 'CommercialCharbroilerPahModeler fixed string-math BaP bug');
for (const slug of [
  'charcoal-gas-grill-pah-hca-modeler',
  'outdoor-grill-bbq-safety-checker',
  'range-hood-extraction-efficiency-modeler',
  'gas-stove-benzene-no2-calculator',
  'kitchen-fire-emergency-guide',
  'culinary-oil-smoke-point-simulator'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `CommercialCharbroilerPahModeler cross-links allowlisted tool ${slug}`);
}

// 4. Guides across all 5 languages (185 per language = 925 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 185, `${file} has 185 entries (got ${data.length})`);
  assert(new Set(data.map((i) => i.slug)).size === 185, `${file} has 185 unique slugs`);

  for (const slug of WAVE122_GUIDE_SLUGS) {
    const entry = data.find((g) => g.slug === slug);
    assert(Boolean(entry), `${file} contains ${slug}`);
    if (entry) {
      assert(entry.date === '2026-12-22', `${file} ${slug} date === 2026-12-22`);
      assert(Array.isArray(entry.sections) && entry.sections.length === 6, `${file} ${slug} has 6 sections`);
      assert(Array.isArray(entry.faqs) && entry.faqs.length === 5, `${file} ${slug} has 5 FAQs`);
      assert(entry.faqs.every((f) => f.question && f.answer && f.question.length > 8 && f.answer.length > 20), `${file} ${slug} FAQs use valid {question,answer}`);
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
assert(enToolsHub.includes("slug: 'commercial-charbroiler-pah-modeler'"), 'EN tools hub spotlights commercial-charbroiler-pah-modeler');
assert((langToolsHub.match(/slug: 'commercial-charbroiler-pah-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for charbroiler PAH modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  assert(readText(rel).includes('commercialCharbroilerPah'), `${rel} defines/wires commercialCharbroilerPah`);
}

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro']) {
  const txt = readText(rel);
  assert(txt.includes('commercial-charbroiler-pah-nfpa-96'), `${rel} routes charbroiler PAH guide`);
  assert(txt.includes('nexgrill-cuisinart-wire-grill-brush-cpsc-recall'), `${rel} routes grill brush recall guide`);
  assert(txt.includes('sonex-silver-horse-chef-brand-fda-lead'), `${rel} routes FDA lead cookware recall guide`);
}

assert(readText('src/pages/rss.xml.ts').includes("'/tools/commercial-charbroiler-pah-modeler/'"), 'rss.xml.ts lists commercial-charbroiler-pah-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('13067+ static pages'), 'public/llms.txt shows 13067+ static pages');
assert(llms.includes('105 Google-indexed everyday consumer tools') && llms.includes('105 Google-indexed everyday consumer diagnostic tools'), 'public/llms.txt shows 105 Google-indexed consumer tools');
assert(llms.includes('185 evergreen guides per language** (925 localized articles)'), 'public/llms.txt shows 185 guides / 925 articles');
assert(llms.includes('https://isitkitchensafe.com/tools/commercial-charbroiler-pah-modeler/'), 'public/llms.txt lists charbroiler PAH modeler');
for (const slug of WAVE122_GUIDE_SLUGS) {
  assert(llms.includes(`https://isitkitchensafe.com/blog/${slug}/`), `public/llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('13067+ static pages') || readme.includes('13,067+ Static Pages'), 'README.md shows 13,067+ static pages');
assert(readme.includes('105 Home Kitchen Safety') && readme.includes('105 Commercial'), 'README.md shows 105 Home + 105 Commercial split');
assert(readme.includes('185 evergreen guides') && readme.includes('925 localized articles'), 'README.md shows 185 guides / 925 articles');
assert(readme.includes('318 High-Intent Brand & Material Comparisons') && readme.includes('1,590 localized pages'), 'README.md shows 318 comparisons / 1,590 pages');
assert(readme.includes('(`commercial-charbroiler-pah-modeler`)'), 'README.md lists charbroiler PAH modeler');

// 6. Optional dist/ audit after npm run build
if (CHECK_DIST) {
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(distDir), 'dist/ directory exists');

  const toolPaths = [
    'tools/commercial-charbroiler-pah-modeler/index.html',
    'es/tools/commercial-charbroiler-pah-modeler/index.html',
    'pt/tools/commercial-charbroiler-pah-modeler/index.html',
    'zh-cn/tools/commercial-charbroiler-pah-modeler/index.html',
    'ja/tools/commercial-charbroiler-pah-modeler/index.html'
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
    for (const slug of WAVE122_GUIDE_SLUGS) {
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
        ? 'https://isitkitchensafe.com/tools/commercial-charbroiler-pah-modeler/'
        : `https://isitkitchensafe.com/${lang}/tools/commercial-charbroiler-pah-modeler/`;
      assert(sm.includes(url), `sitemap-0.xml includes ${url}`);
    }
    for (const slug of WAVE122_GUIDE_SLUGS) {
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
