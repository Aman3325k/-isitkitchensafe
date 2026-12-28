#!/usr/bin/env node
/**
 * Wave 144 Verification & Schema Test Suite
 * Validates:
 *  - Consumer tools allowlist (116 entries, includes commercial-continuous-puvc-disinfection-modeler)
 *  - Tool #116 SSR=JS parity, clean 3-A 74-07/63-04 citations (no misattributed 3-A 54-02 UV claim or NSF/ANSI 55 juice claim)
 *  - 3 new Wave 144 blog guides across all 5 languages (218 each, 1,090 total)
 *  - With --dist: built HTML pages, JSON-LD graphs, hreflang alternates, sitemap inclusion, zero raw LaTeX
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_DIST = process.argv.includes('--dist');
const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const TOOL_SLUG = 'commercial-continuous-puvc-disinfection-modeler';
const BLOG_SLUGS = [
  'commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide',
  'eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide',
  'eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide'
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
check(allow.length === 116, `Allowlist length === 116 (got ${allow.length})`);
check(allow.includes(TOOL_SLUG), `Allowlist contains ${TOOL_SLUG}`);

// 2. Data file hygiene
const puvcDataRaw = fs.readFileSync(path.join(ROOT, 'src/data/puvc-disinfection-data.json'), 'utf8');
check(!/3-A Sanitary Standard 54-02|3-A Sanitary 54-02/.test(puvcDataRaw), 'puvc-disinfection-data.json has no misattributed 3-A 54-02');
check(!/NSF\/ANSI 55 Class A/.test(puvcDataRaw), 'puvc-disinfection-data.json has no NSF/ANSI 55 Class A on juice/dairy reactors');
check(puvcDataRaw.includes('3-A 74-07'), 'puvc-disinfection-data.json references 3-A 74-07');
check(puvcDataRaw.includes('179.41'), 'puvc-disinfection-data.json references FDA 21 CFR § 179.41');

// 3. Component hygiene
const compRaw = fs.readFileSync(path.join(ROOT, 'src/components/CommercialPuvcDisinfectionModeler.astro'), 'utf8');
check(compRaw.includes('data-i18n='), 'Component passes JS_I18N via data-i18n');
check(compRaw.includes("dataset.initialized === 'true'"), 'Component has dataset.initialized guard');
check(compRaw.includes('10.0 / alpha254'), 'Component uses exact d_90 = 10 / alpha_254 mm');
check(!/alpha254 \* 23\.0/.test(compRaw), 'Component removed legacy 23.0 factor bug');
check(!/Cuazo/.test(compRaw), 'Component has no Spanish Cuazo typo');
check(compRaw.includes('BANNER_CLASSES'), 'Component uses static Tailwind class maps');
for (const l of LANGS) {
  check(compRaw.includes(l === 'zh-cn' ? "'zh-cn':" : `${l}:`), `Component DICT/ITEM_I18N covers ${l}`);
}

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
  check(arr.length === 218, `${BLOG_FILES[l]} has 218 guides (got ${arr.length})`);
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
      check(html.includes('75.5'), `${l} tool SSR renders exact 75.5 mJ/cm² default`);
      check(html.includes('8.40'), `${l} tool SSR renders exact 8.40 s residence time`);
      check(html.includes('92.5%'), `${l} tool SSR renders exact 92.5% transmittance`);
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

console.log(`\nWave 144 Schema Suite${CHECK_DIST ? ' (--dist)' : ''}: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
