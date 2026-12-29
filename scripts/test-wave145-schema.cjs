'use strict';

const fs = require('fs');
const path = require('path');
const { wave145Slugs } = require('./generate-wave145-comparisons.cjs');

console.log('================================================================');
console.log('WAVE 145 COMPARISONS (373 -> 378 / 5 LANGS) INTEGRITY AUDIT');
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

const allowlist = new Set(
  JSON.parse(fs.readFileSync(path.resolve(__dirname, '../src/data/consumer-tools-allowlist.json'), 'utf8'))
);

const loadedData = {};
for (const locale of locales) {
  const filePath = path.resolve(__dirname, '..', files[locale]);
  assert(fs.existsSync(filePath), `${files[locale]} exists on disk`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  loadedData[locale] = data;
  assert(data.length === 378, `[${locale}] comparisons count is exactly 378 (got: ${data.length})`);

  const badFaqs = data.filter(
    (c) =>
      !Array.isArray(c.faqs) ||
      c.faqs.some(
        (f) => !f || typeof f.question !== 'string' || !f.question.trim() || typeof f.answer !== 'string' || !f.answer.trim()
      )
  );
  assert(badFaqs.length === 0, `[${locale}] all 378 comparisons have valid non-empty {question, answer} FAQs (bad=${badFaqs.length})`);
}

const enSlugs = loadedData.en.map((c) => c.slug);
assert(new Set(enSlugs).size === 378, 'All 378 English slugs are strictly unique');

for (const locale of ['es', 'pt', 'zh-cn', 'ja']) {
  const locSlugs = loadedData[locale].map((c) => c.slug);
  const diff1 = enSlugs.filter((s) => !locSlugs.includes(s));
  const diff2 = locSlugs.filter((s) => !enSlugs.includes(s));
  assert(diff1.length === 0 && diff2.length === 0, `[${locale}] 100% slug parity with English`);
}

const compareSpecs = require('../src/data/specs/compare.cjs');
assert(Object.keys(compareSpecs).length === 378, `src/data/specs/compare.cjs has exactly 378 keys (got: ${Object.keys(compareSpecs).length})`);

for (const slug of wave145Slugs) {
  assert(!!compareSpecs[slug], `[compare.cjs] canonical technicalSpecs exists for '${slug}'`);
  for (const locale of locales) {
    const comp = loadedData[locale].find((c) => c.slug === slug);
    assert(!!comp, `[${locale}] '${slug}' exists in dataset`);
    if (comp) {
      assert(VALID_CATEGORIES.includes(comp.category), `[${locale}] '${slug}' category '${comp.category}' is valid`);
      assert(
        typeof comp.verdict === 'string' && comp.verdict.length > 90,
        `[${locale}] '${slug}' has comprehensive verdict (len=${comp.verdict.length})`
      );
      assert(Array.isArray(comp.table) && comp.table.length >= 5, `[${locale}] '${slug}' table >= 5 rows`);
      assert(comp.table.every((r) => r.aspect && r.item1Value && r.item2Value), `[${locale}] '${slug}' table row shape valid`);
      assert(Array.isArray(comp.item1Pros) && comp.item1Pros.length >= 2, `[${locale}] '${slug}' item1Pros >= 2`);
      assert(Array.isArray(comp.item2Pros) && comp.item2Pros.length >= 2, `[${locale}] '${slug}' item2Pros >= 2`);
      assert(Array.isArray(comp.useCases) && comp.useCases.length >= 3, `[${locale}] '${slug}' useCases >= 3`);
      assert(Array.isArray(comp.safetyNotes) && comp.safetyNotes.length >= 3, `[${locale}] '${slug}' safetyNotes >= 3`);
      assert(Array.isArray(comp.faqs) && comp.faqs.length === 3, `[${locale}] '${slug}' faqs === 3`);
      assert(
        comp.faqs.every((f) => f.question && f.answer && f.question.length > 8 && f.answer.length > 20),
        `[${locale}] '${slug}' FAQ schema keys populated`
      );
      const ts = comp.technicalSpecs;
      assert(
        ts && !Array.isArray(ts) && ts.materialThermal?.threshold && ts.safetyStandard?.standard && ts.applianceSpecs?.guideline,
        `[${locale}] '${slug}' technicalSpecs matches schema`
      );
      if (Array.isArray(comp.relatedComparisons)) {
        const missingRelated = comp.relatedComparisons.filter((s) => !enSlugs.includes(s));
        assert(missingRelated.length === 0, `[${locale}] '${slug}' relatedComparisons valid (missing=${missingRelated.join(',')})`);
      }
      if (Array.isArray(comp.relatedItems)) {
        const invalidItems = comp.relatedItems.filter((p) => {
          const m = String(p).match(/^\/tools\/([^/]+)\/?$/);
          return !m || !allowlist.has(m[1]) || !fs.existsSync(path.resolve(__dirname, `../src/pages/tools/${m[1]}.astro`));
        });
        assert(
          invalidItems.length === 0,
          `[${locale}] '${slug}' relatedItems valid & allowlisted (bad=${invalidItems.join(',')})`
        );
      }
      const rawJson = JSON.stringify(comp);
      assert(!hasRawLatex(rawJson), `[${locale}] '${slug}' has zero raw LaTeX`);
      assert(!/7958/.test(rawJson), `[${locale}] '${slug}' has zero misattributed EFSA 7958 citation`);
      assert(!/NSF\s*\/?\s*ANSI\s*50|NSF\s*50\b/i.test(rawJson), `[${locale}] '${slug}' has zero misattributed NSF 50 citation`);
      assert(!/炭疽|anthrax/i.test(rawJson), `[${locale}] '${slug}' has zero anthrax mistranslation`);
      // Verify 3-A 54-02 only appears with explicit diaphragm-valve clarification
      if (/54-02/.test(rawJson)) {
        assert(
          /diaphragm|diafragma|隔膜|ダイヤフラム/i.test(rawJson),
          `[${locale}] '${slug}' only cites 3-A 54-02 with explicit diaphragm-valve clarification`
        );
      }
    }
  }
}

for (const tpl of ['src/pages/compare/[slug].astro', 'src/pages/[lang]/compare/[slug].astro']) {
  const src = fs.readFileSync(path.resolve(__dirname, '..', tpl), 'utf8');
  for (const s of wave145Slugs) {
    assert(src.includes(s), `[${tpl}] routes '${s}'`);
  }
}

const llms = fs.readFileSync(path.resolve(__dirname, '../public/llms.txt'), 'utf8');
const readme = fs.readFileSync(path.resolve(__dirname, '../README.md'), 'utf8');
assert(llms.includes('378 comparisons'), 'public/llms.txt reflects 378 comparisons');
assert(llms.includes('1,890 localized pages'), 'public/llms.txt reflects 1,890 localized pages');
assert(llms.includes('13532+'), 'public/llms.txt reflects 13532+ static pages');
assert(llms.includes('116 Google-indexed everyday consumer tools'), 'public/llms.txt reflects 116 consumer tools');
assert(llms.includes('218 evergreen guides'), 'public/llms.txt reflects 218 evergreen guides');
assert(readme.includes('378 comparisons'), 'README.md overview reflects 378 comparisons');
assert(readme.includes('378 High-Intent Brand & Material Comparisons'), 'README.md verticals section reflects 378 comparisons');
assert(readme.includes('378 Comparisons × 5 Languages = 1,890 Pages'), 'README.md Scale & Metrics reflects 378 comparisons');
assert(readme.includes('13532+ static pages'), 'README.md overview reflects 13532+ static pages');
assert(readme.includes('13,532+ Static Pages'), 'README.md Scale & Metrics reflects 13,532+ Static Pages');
assert(readme.includes('218 evergreen guides × 5 languages = 1,090 localized articles'), 'README.md overview reflects 218 guides / 1,090 articles');
assert(readme.includes('116 Google-indexed Everyday Consumer Kitchen Safety Tools'), 'README.md reflects 116 consumer tools');
for (const s of wave145Slugs) {
  assert(llms.includes(s), `public/llms.txt lists '${s}'`);
}

if (process.argv.includes('--dist')) {
  const distDir = path.resolve(__dirname, '../dist');
  const sitemapPath = path.join(distDir, 'sitemap-0.xml');
  const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';

  for (const slug of wave145Slugs) {
    for (const locale of locales) {
      const htmlPath =
        locale === 'en'
          ? path.join(distDir, 'compare', slug, 'index.html')
          : path.join(distDir, locale, 'compare', slug, 'index.html');
      assert(fs.existsSync(htmlPath), `Built HTML exists: ${htmlPath}`);
      if (fs.existsSync(htmlPath)) {
        const html = fs.readFileSync(htmlPath, 'utf8');
        const ldBlocks = [];
        const re = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
        let m;
        while ((m = re.exec(html)) !== null) {
          try {
            ldBlocks.push(JSON.parse(m[1]));
          } catch (e) {
            assert(false, `[${locale}] '${slug}' valid JSON-LD parse (${e.message})`);
          }
        }
        const faqObj = ldBlocks.find((b) => b && b['@type'] === 'FAQPage');
        assert(!!faqObj, `[${locale}] '${slug}' has FAQPage JSON-LD script`);
        if (faqObj) {
          assert(
            Array.isArray(faqObj.mainEntity) &&
              faqObj.mainEntity.length === 3 &&
              faqObj.mainEntity.every(
                (q) =>
                  typeof q.name === 'string' &&
                  q.name.length > 8 &&
                  typeof q.acceptedAnswer?.text === 'string' &&
                  q.acceptedAnswer.text.length > 20
              ),
            `[${locale}] '${slug}' FAQPage JSON-LD has 3 populated Questions & Answers`
          );
        }
        assert(ldBlocks.some((b) => b && b['@type'] === 'BreadcrumbList'), `[${locale}] '${slug}' has BreadcrumbList JSON-LD`);
        assert(ldBlocks.some((b) => b && b['@type'] === 'Article'), `[${locale}] '${slug}' has Article JSON-LD`);
        assert(ldBlocks.some((b) => b && b['@type'] === 'WebPage'), `[${locale}] '${slug}' has WebPage JSON-LD`);
        assert(
          html.includes('hreflang="en"') &&
            html.includes('hreflang="es"') &&
            html.includes('hreflang="pt"') &&
            html.includes('hreflang="zh-CN"') &&
            html.includes('hreflang="ja"'),
          `[${locale}] '${slug}' has 5-lang hreflang tags`
        );
        assert(!hasRawLatex(html), `[${locale}] '${slug}' built HTML has zero raw LaTeX`);
        assert(
          !/EFSA Journal 2023;21\(4\):7958|7958/.test(html.replace(/https?:\/\/[^\s"'<>]+/g, '')),
          `[${locale}] '${slug}' built HTML has zero EFSA 7958 reference`
        );
        assert(
          !/NSF\s*\/?\s*ANSI\s*50|NSF\s*50\b/i.test(html.replace(/https?:\/\/[^\s"'<>]+/g, '')),
          `[${locale}] '${slug}' built HTML has zero NSF 50 reference`
        );
        assert(!/炭疽|anthrax/i.test(html), `[${locale}] '${slug}' built HTML has zero anthrax mistranslation`);
        const expectedLoc = locale === 'en' ? `/compare/${slug}/` : `/${locale}/compare/${slug}/`;
        assert(sitemapXml.includes(expectedLoc), `[${locale}] '${slug}' present in sitemap-0.xml`);
      }
    }
  }
}

console.log(`Audit Summary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);
