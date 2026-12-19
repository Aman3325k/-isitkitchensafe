'use strict';

const fs = require('fs');
const path = require('path');
const { wave117Slugs } = require('./generate-wave117-comparisons.cjs');

console.log('================================================================');
console.log('WAVE 117 COMPARISONS (303 -> 308 / 5 LANGS) INTEGRITY AUDIT');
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
  assert(data.length === 308, `[${locale}] comparisons count is exactly 308 (got: ${data.length})`);

  // Enforce zero empty/malformed FAQ keys across ALL 308 entries
  const badFaqs = data.filter(
    (c) => !Array.isArray(c.faqs) || c.faqs.some((f) => !f || typeof f.question !== 'string' || !f.question.trim() || typeof f.answer !== 'string' || !f.answer.trim())
  );
  assert(badFaqs.length === 0, `[${locale}] all 308 comparisons have valid non-empty {question, answer} FAQs (bad=${badFaqs.length})`);
}

const enSlugs = loadedData.en.map((c) => c.slug);
assert(new Set(enSlugs).size === 308, 'All 308 English slugs are strictly unique');

for (const locale of ['es', 'pt', 'zh-cn', 'ja']) {
  const locSlugs = loadedData[locale].map((c) => c.slug);
  const diff1 = enSlugs.filter((s) => !locSlugs.includes(s));
  const diff2 = locSlugs.filter((s) => !enSlugs.includes(s));
  assert(diff1.length === 0 && diff2.length === 0, `[${locale}] 100% slug parity with English`);
}

const compareSpecs = require('../src/data/specs/compare.cjs');
for (const slug of wave117Slugs) {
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
      assert(comp.faqs.every((f) => f.question && f.answer && f.question.length > 8 && f.answer.length > 20), `[${locale}] '${slug}' FAQ schema keys populated`);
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
  const sitemapPath = path.join(distDir, 'sitemap-0.xml');
  const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';

  for (const slug of wave117Slugs) {
    for (const locale of locales) {
      const htmlPath =
        locale === 'en'
          ? path.join(distDir, 'compare', slug, 'index.html')
          : path.join(distDir, locale, 'compare', slug, 'index.html');
      assert(fs.existsSync(htmlPath), `Built HTML exists: ${htmlPath}`);
      if (fs.existsSync(htmlPath)) {
        const html = fs.readFileSync(htmlPath, 'utf8');
        const faqMatch = html.match(/<script type="application\/ld\+json"[^>]*>(\{[^<]*"FAQPage"[^<]*\})<\/script>/);
        assert(!!faqMatch, `[${locale}] '${slug}' has FAQPage JSON-LD script`);
        if (faqMatch) {
          const parsed = JSON.parse(faqMatch[1]);
          assert(
            Array.isArray(parsed.mainEntity) &&
              parsed.mainEntity.length === 3 &&
              parsed.mainEntity.every((q) => typeof q.name === 'string' && q.name.length > 8 && typeof q.acceptedAnswer?.text === 'string' && q.acceptedAnswer.text.length > 20),
            `[${locale}] '${slug}' FAQPage JSON-LD has 3 populated Questions & Answers`
          );
        }
        assert(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `[${locale}] '${slug}' has BreadcrumbList JSON-LD`);
        assert(html.includes('"@type":"Article"') || html.includes('"@type": "Article"'), `[${locale}] '${slug}' has Article JSON-LD`);
        assert(html.includes('"@type":"WebPage"') || html.includes('"@type": "WebPage"'), `[${locale}] '${slug}' has WebPage JSON-LD`);
        assert(
          html.includes('hreflang="en"') &&
            html.includes('hreflang="es"') &&
            html.includes('hreflang="pt"') &&
            html.includes('hreflang="zh-CN"') &&
            html.includes('hreflang="ja"'),
          `[${locale}] '${slug}' has 5-lang hreflang tags`
        );
        assert(!hasRawLatex(html), `[${locale}] '${slug}' built HTML has zero raw LaTeX`);
        const expectedLoc = locale === 'en' ? `/compare/${slug}/` : `/${locale}/compare/${slug}/`;
        assert(sitemapXml.includes(expectedLoc), `[${locale}] '${slug}' present in sitemap-0.xml`);
      }
    }
  }

  // Also verify repaired Wave 113 & 115 FAQPage JSON-LD are now populated
  for (const repairedSlug of [
    'steam-kettle-prv-vs-vacuum-breaker-safety',
    'copper-water-bottle-vs-stainless-steel-water-bottle',
    'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
  ]) {
    const htmlPath = path.join(distDir, 'compare', repairedSlug, 'index.html');
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf8');
      const m = html.match(/<script type="application\/ld\+json"[^>]*>(\{[^<]*"FAQPage"[^<]*\})<\/script>/);
      const parsed = m ? JSON.parse(m[1]) : null;
      assert(
        parsed && parsed.mainEntity.every((q) => q.name && q.acceptedAnswer?.text),
        `[repair check] '${repairedSlug}' FAQPage JSON-LD populated`
      );
    }
  }
}

console.log(`Audit Summary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);
