#!/usr/bin/env node
/**
 * Wave 138 Schema, Allowlist, Content, Wiring & Build Output Verification Test
 * Usage:
 *   node scripts/test-wave138-schema.cjs         # source & data integrity checks
 *   node scripts/test-wave138-schema.cjs --dist  # also audits built dist/ HTML, JSON-LD & sitemaps
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];

const WAVE138_GUIDE_SLUGS = [
  'commercial-cold-plasma-ozone-no2-fda-osha-safety-guide',
  'eu-rasff-2026-10791-dinner-plate-lead-migration-guide',
  'quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide'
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

// 1. Consumer tools allowlist (113 items)
const allowlist = readJson('src/data/consumer-tools-allowlist.json');
assert(Array.isArray(allowlist) && allowlist.length === 113, `allowlist has 113 items (got ${allowlist.length})`);
assert(new Set(allowlist).size === 113, 'allowlist slugs are all unique');
assert(allowlist.includes('commercial-cold-plasma-decontamination-modeler'), 'allowlist contains commercial-cold-plasma-decontamination-modeler');

// 2. SPECIAL_PAGES in src/i18n/utils.ts
const utilsTs = readText('src/i18n/utils.ts');
assert(utilsTs.includes("'tools/commercial-cold-plasma-decontamination-modeler'"), "src/i18n/utils.ts SPECIAL_PAGES contains 'tools/commercial-cold-plasma-decontamination-modeler'");

// 3. Data accuracy check (FDA 173.368, OSHA TWA 0.1 ppm, NIOSH NO2 STEL 1.0 ppm, no false EFSA 7958 citation)
const cpRaw = readText('src/data/cold-plasma-decontamination-data.json');
const cpData = JSON.parse(cpRaw);
assert(cpData.standardsAndLimits.oshaOzonePelPpm8HrTwa === 0.1, 'oshaOzonePelPpm8HrTwa === 0.1');
assert(cpData.standardsAndLimits.oshaNo2CeilingPpm === 5.0, 'oshaNo2CeilingPpm === 5.0');
assert(cpData.standardsAndLimits.nioshNo2StelPpm === 1.0, 'nioshNo2StelPpm === 1.0');
assert(cpData.standardsAndLimits.acgihNo2TlvPpm === 0.2, 'acgihNo2TlvPpm === 0.2');
assert(cpData.standardsAndLimits.fdaOzoneCfr === '21 CFR 173.368', 'fdaOzoneCfr === 21 CFR 173.368');
assert(cpData.standardsAndLimits.euNovelFoodReg === 'Regulation (EU) 2015/2283', 'euNovelFoodReg === Regulation (EU) 2015/2283');
assert(!cpRaw.includes('7958'), 'removed misattributed EFSA 7958 citation from cold-plasma data JSON');
assert(!/recognized as GRAS/i.test(cpRaw), 'removed inaccurate "recognized as GRAS" wording from cold-plasma data JSON');

// 4. Tool EN + [lang] wrappers + component checks
const enToolPage = readText('src/pages/tools/commercial-cold-plasma-decontamination-modeler.astro');
const langToolPage = readText('src/pages/[lang]/tools/commercial-cold-plasma-decontamination-modeler.astro');
const toolComp = readText('src/components/CommercialColdPlasmaModeler.astro');

for (const [label, txt] of [['EN', enToolPage], ['[lang]', langToolPage]]) {
  assert(txt.includes('application/ld+json'), `${label} cold-plasma page injects application/ld+json`);
  assert(txt.includes('"WebApplication"') && txt.includes('"FAQPage"') && txt.includes('"BreadcrumbList"'), `${label} cold-plasma page includes WebApplication, FAQPage & BreadcrumbList`);
  assert(txt.includes('excludeArticleSchema={true}') && txt.includes('excludeFaqSchema={true}') && txt.includes('excludeBreadcrumbSchema={true}'), `${label} cold-plasma page excludes duplicate Layout schemas`);
  assert(txt.includes('<details'), `${label} cold-plasma page renders visible FAQ accordion`);
  for (const slug of WAVE138_GUIDE_SLUGS) {
    assert(txt.includes(slug), `${label} cold-plasma page links companion guide ${slug}`);
  }
  assert(txt.includes('173.368') && txt.includes('2015/2283') && txt.includes('0.1 ppm') && txt.includes('1.0 ppm') || (txt.includes('0,1 ppm') && txt.includes('1,0 ppm')), `${label} cold-plasma page cites 173.368, 2015/2283, 0.1/1.0 ppm`);
  assert(!txt.includes('7958'), `${label} cold-plasma page does not cite EFSA 7958`);
  assert(!LATEX_RE.test(txt), `${label} cold-plasma page has zero raw LaTeX`);
}

assert(toolComp.includes('ITEM_I18N') && toolComp.includes('JS_STATUS_I18N'), 'CommercialColdPlasmaModeler has ITEM_I18N and JS_STATUS_I18N');
assert(toolComp.includes('dataset.initialized'), 'CommercialColdPlasmaModeler guards against duplicate init');
assert(toolComp.includes('toolPrefix'), 'CommercialColdPlasmaModeler uses locale-aware toolPrefix links');
assert(toolComp.includes('BADGE_CLASSES') && !toolComp.includes('bg-${'), 'CommercialColdPlasmaModeler uses static Tailwind classes');
assert(toolComp.includes('id="cp-voltage-slider" min="15" max="100"'), 'CommercialColdPlasmaModeler slider max=100 matches arc preset v=98');
assert(!toolComp.includes('7958'), 'CommercialColdPlasmaModeler does not cite EFSA 7958');
assert(!LATEX_RE.test(toolComp), 'CommercialColdPlasmaModeler has zero raw LaTeX');
for (const slug of [
  'food-contact-migration-predictor',
  'plastic-code-checker',
  'kitchen-plastic-leaching-checker',
  'gas-stove-benzene-no2-calculator',
  'range-hood-extraction-efficiency-modeler',
  'product-recalls-scanner'
]) {
  assert(toolComp.includes(slug) && allowlist.includes(slug), `CommercialColdPlasmaModeler cross-links allowlisted tool ${slug}`);
}

// 5. Guides across all 5 languages (209 per language = 1,045 total)
for (const lang of LANGS) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const data = readJson(file);
  assert(data.length === 209, `${file} has 209 guides (got ${data.length})`);
  const slugSet = new Set(data.map((g) => g.slug));
  assert(slugSet.size === 209, `${file} has 209 unique slugs`);

  for (const slug of WAVE138_GUIDE_SLUGS) {
    const g = data.find((x) => x.slug === slug);
    assert(Boolean(g), `${file} contains ${slug}`);
    if (!g) continue;
    assert(Array.isArray(g.sections) && g.sections.length === 6, `${lang}:${slug} has 6 sections`);
    assert(Array.isArray(g.faqs) && g.faqs.length === 5, `${lang}:${slug} has 5 FAQs`);
    assert(Array.isArray(g.relatedTools) && g.relatedTools.length === 3, `${lang}:${slug} has 3 relatedTools`);
    assert(!LATEX_RE.test(JSON.stringify(g)), `${lang}:${slug} has zero raw LaTeX`);
    for (const rt of g.relatedTools || []) {
      const m = rt.url.match(/\/tools\/([^/]+)\//);
      assert(m && allowlist.includes(m[1]), `${lang}:${slug} relatedTool ${rt.url} is allowlisted`);
    }
  }
}

// 6. Hubs, routing, RSS, llms.txt & README
const enToolsHub = readText('src/pages/tools/index.astro');
const langToolsHub = readText('src/pages/[lang]/tools/index.astro');
const rss = readText('src/pages/rss.xml.ts');
const llms = readText('public/llms.txt');
const readme = readText('README.md');

assert(enToolsHub.includes("slug: 'commercial-cold-plasma-decontamination-modeler'"), 'EN Tools Hub spotlights cold-plasma tool');
assert((langToolsHub.match(/slug: 'commercial-cold-plasma-decontamination-modeler'/g) || []).length === 3, '[lang] Tools Hub spotlights cold-plasma tool in ES/ZH-CN/JA');
assert(rss.includes("path: '/tools/commercial-cold-plasma-decontamination-modeler/'"), 'RSS includes cold-plasma tool');
assert(llms.includes('13387+ static pages') && llms.includes('113 Google-indexed') && llms.includes('209 evergreen guides'), 'llms.txt synced to Wave 138 metrics');
assert(readme.includes('13387+ static pages') && readme.includes('113 Home Kitchen Safety') && readme.includes('209 evergreen guides'), 'README.md synced to Wave 138 metrics');

for (const rel of ['src/pages/blog/[slug].astro', 'src/pages/[lang]/blog/[slug].astro', 'src/pages/compare/[slug].astro', 'src/pages/[lang]/compare/[slug].astro']) {
  const txt = readText(rel);
  assert(txt.includes('commercialColdPlasma'), `${rel} routes commercialColdPlasma`);
}

// 7. Dist checks (--dist)
if (CHECK_DIST) {
  const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
  assert(sitemap.length > 0, 'dist/sitemap-0.xml exists and is non-empty');

  const pathsToAudit = [];
  for (const lang of LANGS) {
    const prefix = lang === 'en' ? '' : `${lang}/`;
    pathsToAudit.push({ rel: `${prefix}tools/commercial-cold-plasma-decontamination-modeler/index.html`, type: 'tool', lang });
    for (const slug of WAVE138_GUIDE_SLUGS) {
      pathsToAudit.push({ rel: `${prefix}blog/${slug}/index.html`, type: 'guide', lang });
    }
  }

  for (const item of pathsToAudit) {
    const full = path.join(ROOT, 'dist', item.rel);
    assert(fs.existsSync(full), `dist/${item.rel} exists`);
    if (!fs.existsSync(full)) continue;
    const html = fs.readFileSync(full, 'utf8');
    const urlPath = '/' + item.rel.replace(/index\.html$/, '');
    assert(sitemap.includes(`https://isitkitchensafe.com${urlPath}`), `sitemap contains ${urlPath}`);
    assert(!/<meta[^>]+noindex/i.test(html), `${item.rel} is indexable (no noindex)`);
    assert(html.includes('hreflang="en"') && html.includes('hreflang="es"') && html.includes('hreflang="pt"') && html.includes('hreflang="zh-CN"') && html.includes('hreflang="ja"'), `${item.rel} has all 5 hreflang tags`);

    const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    const types = new Set();
    let parseOk = true;
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        const collect = (node) => {
          if (!node || typeof node !== 'object') return;
          if (Array.isArray(node['@graph'])) node['@graph'].forEach(collect);
          if (node['@type']) types.add(node['@type']);
        };
        collect(parsed);
      } catch {
        parseOk = false;
      }
    }
    assert(parseOk && ldMatches.length > 0, `${item.rel} JSON-LD parses cleanly`);
    assert(types.has('FAQPage') && types.has('BreadcrumbList'), `${item.rel} has FAQPage & BreadcrumbList JSON-LD`);
    if (item.type === 'tool') {
      assert(types.has('WebApplication'), `${item.rel} has WebApplication JSON-LD`);
      assert(!html.includes('7958'), `${item.rel} dist HTML has no EFSA 7958`);
    }
  }
}

console.log(`\nWave 138 schema verification: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
