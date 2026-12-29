#!/usr/bin/env node
/**
 * Wave 148 Verification & Schema Test Suite
 * Validates:
 *  - Consumer tools allowlist (118 entries, includes commercial-continuous-cold-hydrodynamic-cavitation-modeler)
 *  - Tool #118 verified physics/regulatory hygiene (Ra <= 0.8 um baseline, no blanket FDA PMO approval, exact SSR=JS defaults, dataset.initialized, data-i18n, 5 locales, mass flow fix)
 *  - 3 new Wave 148 blog guides across all 5 languages (224 each, 1,120 total)
 *  - With --dist: built HTML pages, JSON-LD graphs, hreflang alternates, sitemap inclusion, zero raw LaTeX
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const TOOL_SLUG = 'commercial-continuous-cold-hydrodynamic-cavitation-modeler';
const BLOG_SLUGS = [
  'commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide',
  'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide',
  'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide'
];

let passed = 0;
let failed = 0;
function check(cond, msg) {
  if (cond) passed++;
  else {
    failed++;
    console.error(`❌ FAIL: ${msg}`);
  }
}

// 1. Allowlist
const allow = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/consumer-tools-allowlist.json'), 'utf8'));
check(allow.length === 118, `Allowlist length === 118 (got ${allow.length})`);
check(allow.includes(TOOL_SLUG), `Allowlist contains ${TOOL_SLUG}`);

// 2. Data file hygiene
const chcRaw = fs.readFileSync(path.join(ROOT, 'src/data/cold-hydrodynamic-cavitation-data.json'), 'utf8');
check(chcRaw.includes('Ra ≤ 0.8 µm'), 'chc-data states accurate 3-A 04-05/04-06 Ra ≤ 0.8 µm baseline');
check(chcRaw.includes('NOT a validated FDA Grade'), 'chc-data includes explicit FDA PMO disclaimer');
check(!/FULL_COMPLIANCE \(3-A/.test(chcRaw), 'chc-data removed false blanket FULL_COMPLIANCE claim');
check(chcRaw.includes('"rotorShearHeatKW": 12'), 'chc-data defines 12 kW rotor shear power');
check(chcRaw.includes('1910.95'), 'chc-data cites OSHA 29 CFR § 1910.95 noise standard');

// 3. Component & page hygiene
const compRaw = fs.readFileSync(path.join(ROOT, 'src/components/CommercialColdHydrodynamicCavitationModeler.astro'), 'utf8');
check(compRaw.includes('data-i18n='), 'Component passes JS_I18N via data-i18n');
check(compRaw.includes("dataset.initialized === 'true'"), 'Component has dataset.initialized guard');
check(compRaw.includes('BADGE_CLASSES'), 'Component uses static Tailwind class maps');
check(compRaw.includes('TAG_CLASSES'), 'Component uses static TAG_CLASSES map');
check(compRaw.includes('(flowLh / 3600.0) * f.densityGPerCm3'), 'Component uses correct kg/s mass flow formula');
check(compRaw.includes('>0.24<'), 'Component SSR default sigma = 0.24');
check(compRaw.includes('>2,400<'), 'Component SSR default P_shock = 2,400');
check(compRaw.includes('>13.3<'), 'Component SSR default OH flux = 13.3');
check(compRaw.includes('>3.53<'), 'Component SSR default log10 = 3.53');
check(compRaw.includes('>164<'), 'Component SSR default D4,3 = 164 nm');
check(compRaw.includes('>+2.76<'), 'Component SSR default total ΔT = +2.76 °C');
check(compRaw.includes('>78<'), 'Component SSR default SPL = 78 dBA');
check(compRaw.includes('>0.032<'), 'Component SSR default P_v = 0.032 bar');
for (const l of LANGS) {
  check(compRaw.includes(l === 'zh-cn' ? "'zh-cn':" : `${l}:`), `Component covers ${l}`);
}
const enToolRaw = fs.readFileSync(path.join(ROOT, `src/pages/tools/${TOOL_SLUG}.astro`), 'utf8');
const langToolRaw = fs.readFileSync(path.join(ROOT, `src/pages/[lang]/tools/${TOOL_SLUG}.astro`), 'utf8');
check(enToolRaw.includes('Fragment slot="head"'), 'EN tool injects JSON-LD in head');
check(langToolRaw.includes('Fragment slot="head"'), '[lang] tool injects JSON-LD in head');
check(langToolRaw.includes('{c.faqHeading}'), '[lang] tool localizes FAQ heading');

// 4. 5-language blog datasets
const BLOG_FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json'
};
for (const l of LANGS) {
  const arr = JSON.parse(fs.readFileSync(path.join(ROOT, BLOG_FILES[l]), 'utf8'));
  check(arr.length === 224, `${BLOG_FILES[l]} has 224 guides (got ${arr.length})`);
  for (const slug of BLOG_SLUGS) {
    const entry = arr.find(x => x.slug === slug);
    check(Boolean(entry), `${l} contains ${slug}`);
    if (entry) {
      check(entry.sections.length === 6, `${l}/${slug} has 6 sections`);
      check(entry.faqs.length === 5, `${l}/${slug} has 5 FAQs`);
      check(entry.relatedTools.length === 3, `${l}/${slug} has 3 relatedTools`);
      const text = JSON.stringify(entry);
      check(!/\$\$|\\frac|\\text\{/.test(text), `${l}/${slug} has zero raw LaTeX`);
      for (const t of entry.relatedTools) {
        const ts = t.url.replace(/^\/(?:es|pt|zh-cn|ja)/, '').replace(/^\/tools\//, '').replace(/\/$/, '');
        check(allow.includes(ts), `${l}/${slug} related tool allowlisted: ${ts}`);
      }
    }
  }
}

// 5. Built dist checks
if (CHECK_DIST) {
  const sitemapPath = path.join(ROOT, 'dist/sitemap-0.xml');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
  check(sitemap.length > 0, 'dist/sitemap-0.xml exists');

  for (const l of LANGS) {
    const prefix = l === 'en' ? '' : `${l}/`;
    const toolFile = path.join(ROOT, `dist/${prefix}tools/${TOOL_SLUG}/index.html`);
    check(fs.existsSync(toolFile), `dist exists: ${prefix}tools/${TOOL_SLUG}/index.html`);
    if (fs.existsSync(toolFile)) {
      const html = fs.readFileSync(toolFile, 'utf8');
      check(html.includes('application/ld+json'), `${l} tool has JSON-LD`);
      check(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `${l} tool has WebApplication schema`);
      check(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `${l} tool has FAQPage schema`);
      check(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `${l} tool has BreadcrumbList schema`);
      check(html.includes('>+2.76<'), `${l} tool SSR renders +2.76`);
      check(html.includes('>0.24<'), `${l} tool SSR renders 0.24`);
      check(html.includes('>3.53<'), `${l} tool SSR renders 3.53`);
      check(html.includes('>0.032<'), `${l} tool SSR renders 0.032`);
      check(html.includes('hreflang='), `${l} tool includes hreflang links`);
      check(!/\$\$|\\frac/.test(html), `${l} tool has zero raw LaTeX`);
      check(sitemap.includes(`/${prefix}tools/${TOOL_SLUG}/`), `sitemap includes /${prefix}tools/${TOOL_SLUG}/`);
      const faqCount = (html.match(/<details\b/g) || []).length;
      check(faqCount >= 6, `${l} tool has ≥6 visible <details> FAQs (got ${faqCount})`);
    }
    for (const slug of BLOG_SLUGS) {
      const bFile = path.join(ROOT, `dist/${prefix}blog/${slug}/index.html`);
      check(fs.existsSync(bFile), `dist exists: ${prefix}blog/${slug}/index.html`);
      if (fs.existsSync(bFile)) {
        const html = fs.readFileSync(bFile, 'utf8');
        check(html.includes('BlogPosting') || html.includes('Article'), `${l}/${slug} has article JSON-LD`);
        check(html.includes('FAQPage'), `${l}/${slug} has FAQPage JSON-LD`);
        check(html.includes('BreadcrumbList'), `${l}/${slug} has BreadcrumbList JSON-LD`);
        check(html.includes('hreflang='), `${l}/${slug} has hreflang`);
        check(sitemap.includes(`/${prefix}blog/${slug}/`), `sitemap includes /${prefix}blog/${slug}/`);
      }
    }
  }
}

console.log(`\nWave 148 Schema Suite${CHECK_DIST ? ' (--dist)' : ''}: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
