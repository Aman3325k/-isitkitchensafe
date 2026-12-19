#!/usr/bin/env node
/**
 * Wave 118 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave118-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave118-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE118_GUIDE_SLUGS = [
  'commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide',
  'ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide',
  'town-food-service-aluminum-saucepan-lead-recall-safety-guide'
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

// 1. Consumer tools allowlist (103 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 103, `allowlist has 103 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 103, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-dishwasher-rinse-aid-modeler'), 'allowlist contains commercial-dishwasher-rinse-aid-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-dishwasher-rinse-aid-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-dishwasher-rinse-aid-modeler'");

// 3. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-dishwasher-rinse-aid-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-dishwasher-rinse-aid-modeler.astro');
const toolComp = readText('src/components/CommercialDishwasherRinseAidModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} rinse-aid tool page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} rinse-aid tool page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} rinse-aid tool page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} rinse-aid tool page renders visible FAQ accordion`);
  assert(!LATEX_RE.test(txt), `${label} rinse-aid tool page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialDishwasherRinseAidModeler has ITEM_I18N and JS_STATUS_I18N');
assert(!LATEX_RE.test(toolComp), 'CommercialDishwasherRinseAidModeler contains zero raw LaTeX expressions');
assert(
  (toolComp.match(/dishwasher-thermal-sanitize-calculator|dishwasher-melamine-leaching-simulator|commercial-cookware-nsf-inspector|toxic-leaching-scorecard|plasticizer-microplastic-burden-estimator|food-contact-migration-predictor/g) || []).length >= 6,
  'CommercialDishwasherRinseAidModeler has 6 allowlisted tool cross-links'
);
assert(toolComp.includes('toolPrefix'), 'CommercialDishwasherRinseAidModeler uses locale-aware toolPrefix links');

// 4. Guides across all 5 languages (179 per language = 895 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 179, `${file} has 179 entries (got ${data.length})`);
  assert(new Set(data.map((i) => i.slug)).size === 179, `${file} has 179 unique slugs`);

  for (const slug of WAVE118_GUIDE_SLUGS) {
    const entry = data.find((g) => g.slug === slug);
    assert(Boolean(entry), `${file} contains ${slug}`);
    if (entry) {
      assert(entry.date === '2026-12-19', `${file} ${slug} date === 2026-12-19`);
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
assert(enToolsHub.includes("slug: 'commercial-dishwasher-rinse-aid-modeler'"), 'EN tools hub spotlights commercial-dishwasher-rinse-aid-modeler');
assert((langToolsHub.match(/slug: 'commercial-dishwasher-rinse-aid-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for rinse-aid modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  assert(readText(rel).includes('commercialDishwasherRinseAid'), `${rel} defines/wires commercialDishwasherRinseAid`);
}

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro']) {
  const txt = readText(rel);
  assert(txt.includes('rinse-aid-alcohol-ethoxylates'), `${rel} routes rinse-aid guide`);
  assert(txt.includes('ceramic-plates-lead-cadmium-rasff-2026-6316'), `${rel} routes ceramic RASFF guide`);
  assert(txt.includes('town-food-service-aluminum-saucepan-lead-recall'), `${rel} routes Town Food Service recall guide`);
}

assert(readText('src/pages/rss.xml.ts').includes("'/tools/commercial-dishwasher-rinse-aid-modeler/'"), 'rss.xml.ts lists commercial-dishwasher-rinse-aid-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('12987+ static pages'), 'public/llms.txt shows 12987+ static pages');
assert(llms.includes('103 Google-indexed everyday consumer tools') && llms.includes('103 Google-indexed everyday consumer diagnostic tools'), 'public/llms.txt shows 103 Google-indexed consumer tools');
assert(llms.includes('179 evergreen guides per language** (895 localized articles)'), 'public/llms.txt shows 179 guides / 895 articles');
assert(llms.includes('https://isitkitchensafe.com/tools/commercial-dishwasher-rinse-aid-modeler/'), 'public/llms.txt lists rinse-aid modeler');
for (const slug of WAVE118_GUIDE_SLUGS) {
  assert(llms.includes(`https://isitkitchensafe.com/blog/${slug}/`), `public/llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('12987+ static pages') || readme.includes('12,987+ Static Pages'), 'README.md shows 12,987+ static pages');
assert(readme.includes('103 Home Kitchen Safety') && readme.includes('107 Commercial'), 'README.md shows 103 Home + 107 Commercial split');
assert(readme.includes('179 evergreen guides') && readme.includes('895 localized articles'), 'README.md shows 179 guides / 895 articles');
assert(readme.includes('(`commercial-dishwasher-rinse-aid-modeler`)'), 'README.md lists rinse-aid modeler');

// 6. Optional dist/ audit after npm run build
if (CHECK_DIST) {
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(distDir), 'dist/ directory exists');

  const toolPaths = [
    'tools/commercial-dishwasher-rinse-aid-modeler/index.html',
    'es/tools/commercial-dishwasher-rinse-aid-modeler/index.html',
    'pt/tools/commercial-dishwasher-rinse-aid-modeler/index.html',
    'zh-cn/tools/commercial-dishwasher-rinse-aid-modeler/index.html',
    'ja/tools/commercial-dishwasher-rinse-aid-modeler/index.html'
  ];

  for (const rel of toolPaths) {
    const p = path.join(distDir, rel);
    assert(fs.existsSync(p), `dist/${rel} exists`);
    if (fs.existsSync(p)) {
      const html = fs.readFileSync(p, 'utf8');
      assert(!/<meta\s+name="robots"\s+content="noindex/i.test(html), `dist/${rel} is indexable (no noindex meta)`);
      assert(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `dist/${rel} has WebApplication JSON-LD`);
      const faqMatch = html.match(/<script type="application\/ld\+json"[^>]*>(\{[^<]*"FAQPage"[^<]*\})<\/script>/);
      assert(Boolean(faqMatch), `dist/${rel} has FAQPage JSON-LD script`);
      if (faqMatch) {
        const parsed = JSON.parse(faqMatch[1]);
        assert(Array.isArray(parsed.mainEntity) && parsed.mainEntity.length === 6 && parsed.mainEntity.every((q) => q.name && q.acceptedAnswer?.text), `dist/${rel} has 6 populated FAQPage items`);
      }
      assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `dist/${rel} has BreadcrumbList JSON-LD`);
      assert(html.includes('hreflang="en"') && html.includes('hreflang="ja"'), `dist/${rel} has hreflang tags`);
      assert(!LATEX_RE.test(html), `dist/${rel} has zero raw LaTeX`);
    }
  }

  for (const lang of LANGS) {
    for (const slug of WAVE118_GUIDE_SLUGS) {
      const rel = lang === 'en' ? `blog/${slug}/index.html` : `${lang}/blog/${slug}/index.html`;
      const p = path.join(distDir, rel);
      assert(fs.existsSync(p), `dist/${rel} exists`);
      if (fs.existsSync(p)) {
        const html = fs.readFileSync(p, 'utf8');
        assert(html.includes('"@type":"BlogPosting"') || html.includes('"@type": "BlogPosting"') || html.includes('"@type":"Article"') || html.includes('"@type": "Article"'), `dist/${rel} has Article/BlogPosting JSON-LD`);
        const faqMatch = html.match(/<script type="application\/ld\+json"[^>]*>(\{[^<]*"FAQPage"[^<]*\})<\/script>/);
        assert(Boolean(faqMatch), `dist/${rel} has FAQPage JSON-LD script`);
        if (faqMatch) {
          const parsed = JSON.parse(faqMatch[1]);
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
        ? 'https://isitkitchensafe.com/tools/commercial-dishwasher-rinse-aid-modeler/'
        : `https://isitkitchensafe.com/${lang}/tools/commercial-dishwasher-rinse-aid-modeler/`;
      assert(sm.includes(url), `sitemap-0.xml includes ${url}`);
    }
    for (const slug of WAVE118_GUIDE_SLUGS) {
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
