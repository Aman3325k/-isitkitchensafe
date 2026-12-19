'use strict';

const fs = require('fs');
const path = require('path');
const { wave115Slugs } = require('./generate-wave115-comparisons.cjs');

console.log('================================================================');
console.log('WAVE 115 COMPARISONS (298 -> 303 / 5 LANGS) INTEGRITY AUDIT');
console.log('================================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    passCount++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failCount++;
  }
}

function hasRawLatex(str) {
  return /\$\$|\\frac\{|\\times\s|\\alpha|\\beta|\\mu(?![a-z])|\\sigma|\\theta|\\Delta/.test(str);
}

const VALID_CATEGORIES = ['cooking-method', 'container-material', 'food-storage', 'appliance-safety'];
const locales = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const files = {
  en: 'src/data/comparisons.json',
  es: 'src/data/comparisons.es.json',
  pt: 'src/data/comparisons.pt.json',
  'zh-cn': 'src/data/comparisons.zh-cn.json',
  ja: 'src/data/comparisons.ja.json',
};

const loadedData = {};
for (const locale of locales) {
  const filePath = path.resolve(__dirname, '..', files[locale]);
  assert(fs.existsSync(filePath), `${files[locale]} exists on disk`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  loadedData[locale] = data;
  assert(data.length === 303, `[${locale}] comparisons count is exactly 303 (got: ${data.length})`);
}

const enSlugs = loadedData.en.map((c) => c.slug);
assert(new Set(enSlugs).size === 303, 'All 303 English slugs are strictly unique');

for (const locale of ['es', 'pt', 'zh-cn', 'ja']) {
  const locSlugs = loadedData[locale].map((c) => c.slug);
  const diff1 = enSlugs.filter((s) => !locSlugs.includes(s));
  const diff2 = locSlugs.filter((s) => !enSlugs.includes(s));
  assert(diff1.length === 0 && diff2.length === 0, `[${locale}] 100% slug parity with English`);
}

const compareSpecs = require('../src/data/specs/compare.cjs');
for (const slug of wave115Slugs) {
  assert(!!compareSpecs[slug], `[compare.cjs] canonical technicalSpecs exists for '${slug}'`);
  for (const locale of locales) {
    const comp = loadedData[locale].find((c) => c.slug === slug);
    assert(!!comp, `[${locale}] '${slug}' exists in dataset`);
    if (comp) {
      assert(VALID_CATEGORIES.includes(comp.category), `[${locale}] '${slug}' category '${comp.category}' is valid`);
      assert(typeof comp.verdict === 'string' && comp.verdict.length > 100, `[${locale}] '${slug}' has comprehensive verdict`);
      assert(Array.isArray(comp.table) && comp.table.length >= 5, `[${locale}] '${slug}' table >= 5 rows`);
      assert(comp.table.every((r) => r.aspect && r.item1Value && r.item2Value), `[${locale}] '${slug}' table row shape valid`);
      assert(Array.isArray(comp.item1Pros) && comp.item1Pros.length >= 3, `[${locale}] '${slug}' item1Pros >= 3`);
      assert(Array.isArray(comp.item2Pros) && comp.item2Pros.length >= 3, `[${locale}] '${slug}' item2Pros >= 3`);
      assert(Array.isArray(comp.useCases) && comp.useCases.length >= 3, `[${locale}] '${slug}' useCases >= 3`);
      assert(Array.isArray(comp.safetyNotes) && comp.safetyNotes.length >= 3, `[${locale}] '${slug}' safetyNotes >= 3`);
      assert(Array.isArray(comp.faqs) && comp.faqs.length === 3, `[${locale}] '${slug}' faqs === 3`);
      const ts = comp.technicalSpecs;
      assert(
        ts && !Array.isArray(ts) && ts.materialThermal?.threshold && ts.safetyStandard?.standard && ts.applianceSpecs?.guideline,
        `[${locale}] '${slug}' technicalSpecs matches schema`
      );
      if (Array.isArray(comp.relatedComparisons)) {
        const missingRelated = comp.relatedComparisons.filter((s) => !enSlugs.includes(s));
        assert(missingRelated.length === 0, `[${locale}] '${slug}' relatedComparisons valid`);
      }
      if (Array.isArray(comp.relatedItems)) {
        const missingItems = comp.relatedItems.filter((p) => {
          const m = String(p).match(/^\/tools\/([^/]+)\/?$/);
          return !m || !fs.existsSync(path.resolve(__dirname, `../src/pages/tools/${m[1]}.astro`));
        });
        assert(missingItems.length === 0, `[${locale}] '${slug}' relatedItems valid`);
      }
      assert(!hasRawLatex(JSON.stringify(comp)), `[${locale}] '${slug}' has zero raw LaTeX`);
    }
  }
}

if (process.argv.includes('--dist')) {
  const distDir = path.resolve(__dirname, '../dist');
  for (const slug of wave115Slugs) {
    for (const locale of locales) {
      const htmlPath =
        locale === 'en'
          ? path.join(distDir, 'compare', slug, 'index.html')
          : path.join(distDir, locale, 'compare', slug, 'index.html');
      assert(fs.existsSync(htmlPath), `Built HTML exists: ${htmlPath}`);
      if (fs.existsSync(htmlPath)) {
        const html = fs.readFileSync(htmlPath, 'utf8');
        assert(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `[${locale}] '${slug}' has FAQPage JSON-LD`);
        assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `[${locale}] '${slug}' has BreadcrumbList JSON-LD`);
        assert(html.includes('"@type":"Article"') || html.includes('"@type": "Article"'), `[${locale}] '${slug}' has Article JSON-LD`);
        assert(html.includes('"@type":"WebPage"') || html.includes('"@type": "WebPage"'), `[${locale}] '${slug}' has WebPage JSON-LD`);
        assert(html.includes('hreflang="en"') && html.includes('hreflang="es"') && html.includes('hreflang="pt"') && html.includes('hreflang="zh-CN"') && html.includes('hreflang="ja"'), `[${locale}] '${slug}' has 5-lang hreflang tags`);
        assert(!hasRawLatex(html), `[${locale}] '${slug}' built HTML has zero raw LaTeX`);
      }
    }
  }
}

console.log(`Audit Summary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);
