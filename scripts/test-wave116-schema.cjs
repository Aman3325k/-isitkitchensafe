#!/usr/bin/env node
/**
 * Wave 116 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave116-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave116-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE116_GUIDE_SLUGS = [
  'commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide',
  'cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide',
  'nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide'
];

const LATEX_RE = /\$\$|\\frac\{|\\times\s|\\alpha|\\beta|\\mu(?![a-z])|\\sigma|\\theta|\\Delta/;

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

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function readJson(rel) {
  return JSON.parse(readText(rel));
}

// 1. Consumer tools allowlist (102 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 102, `allowlist has 102 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 102, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-cookware-nsf-inspector'), 'allowlist contains commercial-cookware-nsf-inspector');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(
  utilsTs.includes("'tools/commercial-cookware-nsf-inspector'"),
  "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-cookware-nsf-inspector'"
);

// 3. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-cookware-nsf-inspector.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-cookware-nsf-inspector.astro');
const toolComp = readText('src/components/CommercialCookwareNsfInspector.astro');

assert(enToolPage.includes('application/ld+json'), 'EN NSF tool page injects application/ld+json');
assert(
  enToolPage.includes('"WebApplication"') && enToolPage.includes('"FAQPage"') && enToolPage.includes('"BreadcrumbList"'),
  'EN NSF tool page includes WebApplication, FAQPage & BreadcrumbList'
);
assert(
  enToolPage.includes('excludeArticleSchema={true}') && enToolPage.includes('excludeFaqSchema={true}') && enToolPage.includes('excludeBreadcrumbSchema={true}'),
  'EN NSF tool page excludes duplicate Layout schemas'
);

assert(langToolPage.includes('application/ld+json'), '[lang] NSF tool page injects application/ld+json');
assert(
  langToolPage.includes('"WebApplication"') && langToolPage.includes('"FAQPage"') && langToolPage.includes('"BreadcrumbList"'),
  '[lang] NSF tool page includes WebApplication, FAQPage & BreadcrumbList'
);
assert(
  langToolPage.includes('excludeArticleSchema={true}') && langToolPage.includes('excludeFaqSchema={true}') && langToolPage.includes('excludeBreadcrumbSchema={true}'),
  '[lang] NSF tool page excludes duplicate Layout schemas'
);

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialCookwareNsfInspector has ITEM_I18N and JS_STATUS_I18N');
assert(!LATEX_RE.test(toolComp), 'CommercialCookwareNsfInspector contains zero raw LaTeX expressions');
assert(
  (toolComp.match(/food-contact-migration-predictor|toxic-leaching-scorecard|plasticizer-microplastic-burden-estimator|material-swap-calculator|pan-scratch-inspector|commercial-steam-jacket-kettle-modeler/g) || []).length >= 6,
  'CommercialCookwareNsfInspector has 6 allowlisted tool cross-links'
);

// 4. Guides across all 5 languages (176 per language = 880 total)
const blogEn = readJson('src/data/blog.json');
assert(blogEn.length === 176, `blog.json has 176 guides (got ${blogEn.length})`);

for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 176, `${file} has 176 entries (got ${data.length})`);

  const slugSet = new Set(data.map((item) => item.slug));
  assert(slugSet.size === 176, `${file} has 176 unique slugs`);

  for (const slug of WAVE116_GUIDE_SLUGS) {
    const entry = data.find((g) => g.slug === slug);
    assert(Boolean(entry), `${file} contains ${slug}`);
    if (entry) {
      assert(entry.date === '2026-12-19', `${file} ${slug} date === 2026-12-19`);
      assert(Array.isArray(entry.sections) && entry.sections.length === 6, `${file} ${slug} has 6 sections`);
      assert(Array.isArray(entry.faqs) && entry.faqs.length === 5, `${file} ${slug} has 5 FAQs`);
      assert(Array.isArray(entry.relatedTools) && entry.relatedTools.length === 3, `${file} ${slug} has 3 relatedTools`);
      const serialized = JSON.stringify(entry);
      assert(!LATEX_RE.test(serialized), `${file} ${slug} has zero raw LaTeX`);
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
assert(enToolsHub.includes("slug: 'commercial-cookware-nsf-inspector'"), 'EN tools hub spotlights commercial-cookware-nsf-inspector');
assert((langToolsHub.match(/slug: 'commercial-cookware-nsf-inspector'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for NSF inspector');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  const txt = readText(rel);
  assert(txt.includes('commercialCookwareNsf'), `${rel} defines/wires commercialCookwareNsf`);
}

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro']) {
  const txt = readText(rel);
  assert(txt.includes('nylon-spatula-mda-rasff-2026-10256'), `${rel} routes RASFF 2026.10256 MDA guide`);
  assert(txt.includes('nsf-2-51-fda-food-code'), `${rel} routes NSF 2/51 sanitation guide`);
}

const rss = readText('src/pages/rss.xml.ts');
assert(rss.includes("'/tools/commercial-cookware-nsf-inspector/'"), 'rss.xml.ts lists commercial-cookware-nsf-inspector');

const llms = readText('public/llms.txt');
assert(llms.includes('12947+ static pages'), 'public/llms.txt shows 12947+ static pages');
assert(llms.includes('102 Google-indexed everyday consumer tools') && llms.includes('102 Google-indexed everyday consumer diagnostic tools'), 'public/llms.txt shows 102 Google-indexed consumer tools');
assert(llms.includes('176 evergreen guides per language** (880 localized articles)'), 'public/llms.txt shows 176 guides / 880 articles');
assert(llms.includes('https://isitkitchensafe.com/tools/commercial-cookware-nsf-inspector/'), 'public/llms.txt lists NSF inspector');
for (const slug of WAVE116_GUIDE_SLUGS) {
  assert(llms.includes(`https://isitkitchensafe.com/blog/${slug}/`), `public/llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('12947+ static pages') && readme.includes('12,947+ Static Pages'), 'README.md shows 12,947+ static pages');
assert(readme.includes('102 Home Kitchen Safety') && readme.includes('108 Commercial'), 'README.md shows 102 Home + 108 Commercial split');
assert(readme.includes('176 evergreen guides') && readme.includes('880 localized articles'), 'README.md shows 176 guides / 880 articles');
assert(readme.includes('(`commercial-cookware-nsf-inspector`)'), 'README.md lists NSF inspector');

// 6. Optional dist/ audit after npm run build
if (CHECK_DIST) {
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(distDir), 'dist/ directory exists');

  const toolPaths = [
    'tools/commercial-cookware-nsf-inspector/index.html',
    'es/tools/commercial-cookware-nsf-inspector/index.html',
    'pt/tools/commercial-cookware-nsf-inspector/index.html',
    'zh-cn/tools/commercial-cookware-nsf-inspector/index.html',
    'ja/tools/commercial-cookware-nsf-inspector/index.html'
  ];

  for (const rel of toolPaths) {
    const p = path.join(distDir, rel);
    assert(fs.existsSync(p), `dist/${rel} exists`);
    if (fs.existsSync(p)) {
      const html = fs.readFileSync(p, 'utf8');
      assert(!/<meta\s+name="robots"\s+content="noindex/i.test(html), `dist/${rel} is indexable (no noindex meta)`);
      assert(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `dist/${rel} has WebApplication JSON-LD`);
      assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `dist/${rel} has FAQPage JSON-LD`);
      assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `dist/${rel} has BreadcrumbList JSON-LD`);
      assert(html.includes('hreflang="en"') && html.includes('hreflang="ja"'), `dist/${rel} has hreflang tags`);
    }
  }

  for (const lang of LANGS) {
    for (const slug of WAVE116_GUIDE_SLUGS) {
      const rel = lang === 'en' ? `blog/${slug}/index.html` : `${lang}/blog/${slug}/index.html`;
      const p = path.join(distDir, rel);
      assert(fs.existsSync(p), `dist/${rel} exists`);
      if (fs.existsSync(p)) {
        const html = fs.readFileSync(p, 'utf8');
        assert(html.includes('"@type":"BlogPosting"') || html.includes('"@type": "BlogPosting"') || html.includes('"@type":"Article"') || html.includes('"@type": "Article"'), `dist/${rel} has Article/BlogPosting JSON-LD`);
        assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `dist/${rel} has FAQPage JSON-LD`);
        assert(html.includes('hreflang="en"') && html.includes('hreflang="ja"'), `dist/${rel} has hreflang tags`);
      }
    }
  }

  const sitemapPath = path.join(distDir, 'sitemap-0.xml');
  if (fs.existsSync(sitemapPath)) {
    const sm = fs.readFileSync(sitemapPath, 'utf8');
    for (const lang of LANGS) {
      const url = lang === 'en'
        ? 'https://isitkitchensafe.com/tools/commercial-cookware-nsf-inspector/'
        : `https://isitkitchensafe.com/${lang}/tools/commercial-cookware-nsf-inspector/`;
      assert(sm.includes(url), `sitemap-0.xml includes ${url}`);
    }
    for (const slug of WAVE116_GUIDE_SLUGS) {
      assert(sm.includes(`https://isitkitchensafe.com/blog/${slug}/`), `sitemap-0.xml includes /blog/${slug}/`);
      assert(sm.includes(`https://isitkitchensafe.com/es/blog/${slug}/`), `sitemap-0.xml includes /es/blog/${slug}/`);
    }
  } else {
    assert(false, 'dist/sitemap-0.xml exists');
  }
}

console.log(`\nAudit Summary: ${passed} passed, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
