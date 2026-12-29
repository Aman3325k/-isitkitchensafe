#!/usr/bin/env node
/**
 * Wave 146 Verification & Schema Test Suite
 * Validates:
 *  - Consumer tools allowlist (117 entries, includes commercial-continuous-cold-atmospheric-plasma-activated-water-modeler)
 *  - Tool #117 verified physics/regulatory hygiene (no blanket FSIS 7120.1 approval, no PAA 220 ppm under § 173.315, exact SSR=JS defaults, dataset.initialized, data-i18n, 5 locales, zero kanji typo)
 *  - 3 new Wave 146 blog guides across all 5 languages (221 each, 1,105 total)
 *  - With --dist: built HTML pages, JSON-LD graphs, hreflang alternates, sitemap inclusion, zero raw LaTeX
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const TOOL_SLUG = 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler';
const BLOG_SLUGS = [
  'commercial-plasma-activated-water-paw-fda-fsis-safety-guide',
  'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide',
  'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide'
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
check(allow.length === 117, `Allowlist length === 117 (got ${allow.length})`);
check(allow.includes(TOOL_SLUG), `Allowlist contains ${TOOL_SLUG}`);

// 2. Data file hygiene
const pawDataRaw = fs.readFileSync(path.join(ROOT, 'src/data/plasma-activated-water-paw-data.json'), 'utf8');
check(!/Approved Physical Process|Approved Physical Treatment/.test(pawDataRaw), 'paw-data has no false blanket FSIS/FDA approval claim');
check(!/No rinse required at < 220 ppm/.test(pawDataRaw), 'paw-data removed false 21 CFR § 173.315 220 ppm claim');
check(pawDataRaw.includes('≤ 80 ppm'), 'paw-data states accurate 21 CFR § 173.315 ≤ 80 ppm produce wash cap');
check(pawDataRaw.includes('2015/2283'), 'paw-data cites EU Novel Food Reg. 2015/2283');
check(pawDataRaw.includes('0.55'), 'paw-data states ONOOH t½ ≈ 0.55 s at 25°C');

// 3. Component & page hygiene
const compRaw = fs.readFileSync(path.join(ROOT, 'src/components/CommercialContinuousColdAtmosphericPlasmaActivatedWaterModeler.astro'), 'utf8');
check(compRaw.includes('data-i18n='), 'Component passes JS_I18N via data-i18n');
check(compRaw.includes("dataset.initialized === 'true'"), 'Component has dataset.initialized guard');
check(compRaw.includes('BADGE_CLASSES'), 'Component uses static Tailwind class maps');
check(!/大気/.test(compRaw.split("ja: {")[0]), 'Component zh-cn has no Japanese kanji 大気 typo');
check(compRaw.includes('+542 mV'), 'Component SSR default ORP = +542 mV');
check(compRaw.includes('4.61 pH'), 'Component SSR default pH = 4.61 pH');
check(compRaw.includes('15.0 kJ/L'), 'Component SSR default SEI = 15.0 kJ/L');
check(compRaw.includes('1.71-log'), 'Component SSR default log = 1.71-log');
for (const l of LANGS) {
  check(compRaw.includes(l === 'zh-cn' ? "'zh-cn':" : `${l}:`), `Component covers ${l}`);
}
const langToolRaw = fs.readFileSync(path.join(ROOT, `src/pages/[lang]/tools/${TOOL_SLUG}.astro`), 'utf8');
check(langToolRaw.includes('Fragment slot="head"'), '[lang] tool injects JSON-LD in head');
check(langToolRaw.includes('{c.faqHeading}'), '[lang] tool localizes FAQ heading');
check(!/大気/.test(langToolRaw.split("ja: {")[0]), '[lang] tool zh-cn has no 大気 typo');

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
  check(arr.length === 221, `${BLOG_FILES[l]} has 221 guides (got ${arr.length})`);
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
      check(html.includes('+542 mV'), `${l} tool SSR renders +542 mV`);
      check(html.includes('4.61 pH'), `${l} tool SSR renders 4.61 pH`);
      check(html.includes('15.0 kJ/L'), `${l} tool SSR renders 15.0 kJ/L`);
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

console.log(`\nWave 146 Schema Suite${CHECK_DIST ? ' (--dist)' : ''}: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
