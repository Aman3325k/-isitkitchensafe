#!/usr/bin/env node
/**
 * Wave 114 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave114-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave114-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE114_GUIDE_SLUGS = [
  'commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide',
  'aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide',
  'pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide'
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

// 1. Consumer tools allowlist (101 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 101, `allowlist has 101 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 101, 'allowlist slugs are all unique');
assert(
  allowlist.includes('commercial-steam-jacket-kettle-modeler'),
  'allowlist contains commercial-steam-jacket-kettle-modeler'
);

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(
  utilsTs.includes("'tools/commercial-steam-jacket-kettle-modeler'"),
  "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-steam-jacket-kettle-modeler'"
);

// 3. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-steam-jacket-kettle-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-steam-jacket-kettle-modeler.astro');
const toolComp = readText('src/components/CommercialSteamJacketKettleModeler.astro');

assert(enToolPage.includes('application/ld+json'), 'EN kettle tool page injects application/ld+json');
assert(enToolPage.includes('"WebApplication"') && enToolPage.includes('"FAQPage"') && enToolPage.includes('"BreadcrumbList"'), 'EN kettle tool page includes WebApplication, FAQPage & BreadcrumbList');
assert(enToolPage.includes('excludeArticleSchema={true}') && enToolPage.includes('excludeFaqSchema={true}'), 'EN kettle tool page excludes duplicate Layout schemas');

assert(langToolPage.includes('application/ld+json'), '[lang] kettle tool page injects application/ld+json');
assert(langToolPage.includes('"WebApplication"') && langToolPage.includes('"FAQPage"') && langToolPage.includes('"BreadcrumbList"'), '[lang] kettle tool page includes WebApplication, FAQPage & BreadcrumbList');
assert(langToolPage.includes('excludeArticleSchema={true}') && langToolPage.includes('excludeFaqSchema={true}'), '[lang] kettle tool page excludes duplicate Layout schemas');

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialSteamJacketKettleModeler has ITEM_I18N and JS_STATUS_I18N');
assert(!LATEX_RE.test(toolComp), 'CommercialSteamJacketKettleModeler contains zero raw LaTeX expressions');
assert((toolComp.match(/\/tools\/[a-z0-9-]+\//g) || []).length >= 5, 'CommercialSteamJacketKettleModeler has >= 5 allowlisted tool cross-links');

// 4. Guides across all 5 languages (173 per language = 865 total)
const blogEn = readJson('src/data/blog.json');
assert(blogEn.length === 173, `blog.json has 173 guides (got ${blogEn.length})`);

for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 173, `${file} has 173 entries (got ${data.length})`);

  const slugSet = new Set(data.map((item) => item.slug));
  assert(slugSet.size === 173, `${file} has 173 unique slugs`);

  for (const slug of WAVE114_GUIDE_SLUGS) {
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
        const toolSlug = rt.url.replace(/^\/(?:es|pt|zh-cn|ja\/)?tools\//, '').replace(/\/$/, '').replace(/^ja\//, '');
        const cleanSlug = rt.url.split('/').filter(Boolean).pop();
        assert(allowlist.includes(cleanSlug), `${file} ${slug} relatedTool ${cleanSlug} is in consumer allowlist`);
      }
    }
  }
}

// 5. Hub, routing, RSS, llms.txt & README wiring
const enToolsHub = readText('src/pages/tools/index.astro');
const langToolsHub = readText('src/pages/[lang]/tools/index.astro');
assert(enToolsHub.includes("slug: 'commercial-steam-jacket-kettle-modeler'"), 'EN tools hub spotlights commercial-steam-jacket-kettle-modeler');
assert((langToolsHub.match(/slug: 'commercial-steam-jacket-kettle-modeler'/g) || []).length === 3, '[lang] tools hub has 3 heroTools entries for kettle modeler');

for (const rel of [
  'src/pages/blog/[slug].astro',
  'src/pages/[lang]/blog/[slug].astro',
  'src/pages/compare/[slug].astro',
  'src/pages/[lang]/compare/[slug].astro'
]) {
  const txt = readText(rel);
  assert(txt.includes('commercialSteamJacketKettle'), `${rel} defines/wires commercialSteamJacketKettle`);
}

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro']) {
  const txt = readText(rel);
  assert(txt.includes('aga-la-cornue-insignia-gas-range'), `${rel} routes CPSC range recall guide`);
  assert(txt.includes('pizza-box-lead-phthalates-rasff-2026-11025'), `${rel} routes RASFF pizza box/bamboo guide`);
}

const rss = readText('src/pages/rss.xml.ts');
assert(rss.includes("'/tools/commercial-steam-jacket-kettle-modeler/'"), 'rss.xml.ts lists commercial-steam-jacket-kettle-modeler');

const llms = readText('public/llms.txt');
assert(llms.includes('12907+ static pages'), 'public/llms.txt shows 12907+ static pages');
assert(llms.includes('101 Google-indexed everyday consumer tools') && llms.includes('101 Google-indexed everyday consumer diagnostic tools'), 'public/llms.txt shows 101 Google-indexed consumer tools');
assert(llms.includes('173 evergreen guides per language** (865 localized articles)'), 'public/llms.txt shows 173 guides / 865 articles');
assert(llms.includes('https://isitkitchensafe.com/tools/commercial-steam-jacket-kettle-modeler/'), 'public/llms.txt lists kettle modeler');
for (const slug of WAVE114_GUIDE_SLUGS) {
  assert(llms.includes(`https://isitkitchensafe.com/blog/${slug}/`), `public/llms.txt lists ${slug}`);
}

const readme = readText('README.md');
assert(readme.includes('12907+ static pages') && readme.includes('12,907+ Static Pages'), 'README.md shows 12,907+ static pages');
assert(readme.includes('101 Home Kitchen Safety') && readme.includes('109 Commercial'), 'README.md shows 101 Home + 109 Commercial split');
assert(readme.includes('173 evergreen guides') && readme.includes('865 localized articles'), 'README.md shows 173 guides / 865 articles');
assert(readme.includes('(`commercial-steam-jacket-kettle-modeler`)'), 'README.md lists kettle modeler');

// 6. Optional dist/ audit after npm run build
if (CHECK_DIST) {
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(distDir), 'dist/ directory exists');

  const toolPaths = [
    'tools/commercial-steam-jacket-kettle-modeler/index.html',
    'es/tools/commercial-steam-jacket-kettle-modeler/index.html',
    'pt/tools/commercial-steam-jacket-kettle-modeler/index.html',
    'zh-cn/tools/commercial-steam-jacket-kettle-modeler/index.html',
    'ja/tools/commercial-steam-jacket-kettle-modeler/index.html'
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
    }
  }

  for (const lang of LANGS) {
    for (const slug of WAVE114_GUIDE_SLUGS) {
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
    assert(sm.includes('https://isitkitchensafe.com/tools/commercial-steam-jacket-kettle-modeler/'), 'sitemap-0.xml includes EN kettle modeler');
    assert(sm.includes('https://isitkitchensafe.com/ja/tools/commercial-steam-jacket-kettle-modeler/'), 'sitemap-0.xml includes JA kettle modeler');
    for (const slug of WAVE114_GUIDE_SLUGS) {
      assert(sm.includes(`https://isitkitchensafe.com/blog/${slug}/`), `sitemap-0.xml includes /blog/${slug}/`);
      assert(sm.includes(`https://isitkitchensafe.com/es/blog/${slug}/`), `sitemap-0.xml includes /es/blog/${slug}/`);
    }
  } else {
    assert(false, 'dist/sitemap-0.xml exists');
  }
}

console.log(`\nAudit Summary: ${passed} passed, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
