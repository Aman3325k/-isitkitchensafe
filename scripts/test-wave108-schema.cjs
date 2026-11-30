'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TOOL_SLUG = 'commercial-heated-holding-cabinet-modeler';
const LOCALES = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const BLOG_SLUGS = [
  'heated-holding-cabinet-warming-drawer-staph-enterotoxin-safety-guide',
  'color-changing-baby-spoons-bpaf-rasff-2026-9592-safety-guide',
  'coated-aluminum-cookware-rasff-2026-5909-migration-safety-guide',
];
const BLOG_FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json',
};

const LATEX_REGEX = /\$\$|\\frac\{|\\times\s|\\alpha|\\beta|\\mu(?![a-z])|\\sigma|\\theta|\\Delta/;

let passed = 0;
let failed = 0;

function check(cond, msg) {
  if (cond) {
    passed++;
    console.log(`PASS: ${msg}`);
  } else {
    failed++;
    console.error(`FAIL: ${msg}`);
  }
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function runSourceChecks() {
  // 1. Allowlist & SPECIAL_PAGES
  const allowlist = JSON.parse(read('src/data/consumer-tools-allowlist.json'));
  check(Array.isArray(allowlist), 'consumer-tools-allowlist.json is an array');
  check(allowlist.length === 98, `consumer-tools-allowlist.json has 98 items (got ${allowlist.length})`);
  check(new Set(allowlist).size === 98, 'consumer-tools-allowlist.json has 98 unique slugs');
  check(allowlist.includes(TOOL_SLUG), `allowlist contains ${TOOL_SLUG}`);

  const i18nUtils = read('src/i18n/utils.ts');
  check(i18nUtils.includes(`'tools/${TOOL_SLUG}'`) || i18nUtils.includes(`"tools/${TOOL_SLUG}"`), `SPECIAL_PAGES includes tools/${TOOL_SLUG}`);

  // 2. Component parity
  const comp = read('src/components/CommercialHoldingCabinetModeler.astro');
  for (const sym of [
    'ITEM_I18N',
    'JS_STATUS_I18N',
    'localizedData',
    'Related Hot-Holding, Desiccation & Pathogen Safety Tools',
    'toolUrl',
    '{d.defaultSetpointVal}',
    '{d.defaultDurationVal}',
    '{d.defaultDoorOpensVal}',
    '{d.defaultAmbientRhVal}',
    '{d.defaultCoreBadge}',
    '{d.defaultPathogenBadge}',
    '{d.defaultComplianceBadge}',
    '{d.svgTitle}',
    '{d.svgHousingLabel}',
    '{d.svgWaterPanLabel}',
  ]) {
    check(comp.includes(sym), `Component contains ${sym}`);
  }
  check(!comp.includes('"{d.'), 'Component has zero corrupted "{d. placeholder strings');
  check(!comp.includes('F自定义'), 'Component has zero corrupted Spanish F自定义 strings');
  for (const langKey of ["'es'", "'pt'", "'zh-cn'", "'ja'"]) {
    check(comp.includes(langKey), `Component includes localized block ${langKey}`);
  }
  check(!LATEX_REGEX.test(comp), 'Component contains zero raw LaTeX delimiters');

  const toolLinks = [...comp.matchAll(/\$\{localePrefix\}\/tools\/([a-z0-9-]+)\//g)]
    .map((m) => m[1])
    .filter((slug) => slug !== TOOL_SLUG);
  check(toolLinks.length >= 5, `Component renders >=5 cross-links (found ${toolLinks.length})`);
  for (const slug of toolLinks) {
    check(
      fs.existsSync(path.join(ROOT, `src/pages/tools/${slug}.astro`)),
      `Cross-link target src/pages/tools/${slug}.astro exists`
    );
  }

  // 3. EN & [lang] Astro pages
  const enPage = read(`src/pages/tools/${TOOL_SLUG}.astro`);
  const langPage = read(`src/pages/[lang]/tools/${TOOL_SLUG}.astro`);
  for (const [name, content] of [['EN tool page', enPage], ['[lang] tool page', langPage]]) {
    check(content.includes('excludeArticleSchema={true}'), `${name} sets excludeArticleSchema={true}`);
    check(content.includes('excludeFaqSchema={true}'), `${name} sets excludeFaqSchema={true}`);
    check(content.includes('excludeBreadcrumbSchema={true}'), `${name} sets excludeBreadcrumbSchema={true}`);
    check(content.includes('slot="head"'), `${name} injects head slot JSON-LD`);
    check(content.includes('WebApplication'), `${name} injects WebApplication schema`);
    check(content.includes('FAQPage'), `${name} injects FAQPage schema`);
    check(content.includes('BreadcrumbList'), `${name} injects BreadcrumbList schema`);
    check(!/\bnoindex\b/i.test(content), `${name} has no noindex`);
    check(!LATEX_REGEX.test(content), `${name} has zero raw LaTeX delimiters`);
  }
  check(enPage.includes('lang="en"'), 'EN tool page passes lang="en"');
  check(langPage.includes('lang={lang}'), '[lang] tool page passes lang={lang}');

  // 4. Multilingual guides (164 x 5 = 820)
  const allowSet = new Set(allowlist);
  const enPosts = JSON.parse(read(BLOG_FILES.en));
  const enSlugs = new Set(enPosts.map((p) => p.slug));

  for (const lang of LOCALES) {
    const posts = JSON.parse(read(BLOG_FILES[lang]));
    check(posts.length === 164, `${BLOG_FILES[lang]} has 164 guides (got ${posts.length})`);
    const langSlugs = new Set(posts.map((p) => p.slug));
    check(langSlugs.size === 164, `${BLOG_FILES[lang]} has 164 unique slugs`);
    const missing = [...enSlugs].filter((s) => !langSlugs.has(s));
    check(missing.length === 0, `${BLOG_FILES[lang]} maintains 100% slug parity with EN`);

    for (const slug of BLOG_SLUGS) {
      const post = posts.find((p) => p.slug === slug);
      check(Boolean(post), `${lang}: guide ${slug} exists`);
      if (!post) continue;
      check(post.date === '2026-11-30', `${lang}/${slug}: date is 2026-11-30`);
      check(Array.isArray(post.sections) && post.sections.length === 6, `${lang}/${slug}: 6 sections`);
      check(Array.isArray(post.faqs) && post.faqs.length === 5, `${lang}/${slug}: 5 FAQs`);
      check(Array.isArray(post.relatedTools) && post.relatedTools.length === 3, `${lang}/${slug}: 3 relatedTools`);
      for (const rt of post.relatedTools || []) {
        const expectedPrefix = lang === 'en' ? '/tools/' : `/${lang}/tools/`;
        check(rt.url.startsWith(expectedPrefix), `${lang}/${slug}: relatedTool ${rt.url} uses ${expectedPrefix}`);
        const toolPart = rt.url.replace(/^\/(?:es|pt|zh-cn|ja)?\/?tools\//, '').replace(/\/$/, '');
        check(allowSet.has(toolPart), `${lang}/${slug}: relatedTool ${toolPart} is allowlisted`);
      }
      const serialized = JSON.stringify(post);
      check(!LATEX_REGEX.test(serialized), `${lang}/${slug}: 0 raw LaTeX delimiters`);
    }
  }

  // 5. Routing, Hubs, RSS, llms.txt, README.md
  const enHub = read('src/pages/tools/index.astro');
  check(enHub.includes(`slug: '${TOOL_SLUG}'`), 'EN Tools Hub featuredHeroTools contains tool');
  const langHub = read('src/pages/[lang]/tools/index.astro');
  const spotlightMatches = (langHub.match(/slug:\s*'commercial-heated-holding-cabinet-modeler'/g) || []).length;
  check(spotlightMatches === 3, `[lang] Tools Hub heroTools contains 3 spotlights (got ${spotlightMatches})`);

  for (const routeFile of [
    'src/pages/blog/[slug].astro',
    'src/pages/[lang]/blog/[slug].astro',
    'src/pages/compare/[slug].astro',
    'src/pages/[lang]/compare/[slug].astro',
  ]) {
    const content = read(routeFile);
    check(content.includes('commercialHoldingCabinet'), `${routeFile} includes commercialHoldingCabinet route & catalog`);
  }

  const rss = read('src/pages/rss.xml.ts');
  check(rss.includes(`/tools/${TOOL_SLUG}/`), 'src/pages/rss.xml.ts includes new tool');

  const llms = read('public/llms.txt');
  check(llms.includes('**12787+ static pages**'), 'llms.txt updated to 12787+ static pages');
  check(llms.includes('**98 Google-indexed everyday consumer tools**'), 'llms.txt updated to 98 consumer tools');
  check(llms.includes('**164 evergreen guides per language** (820 localized articles)'), 'llms.txt updated to 164 guides / 820 localized');
  check(llms.includes(`/tools/${TOOL_SLUG}/`), 'llms.txt includes elevated tool URL');
  for (const slug of BLOG_SLUGS) {
    check(llms.includes(`/blog/${slug}/`), `llms.txt includes /blog/${slug}/`);
  }

  const readme = read('README.md');
  check(readme.includes('12,787+ Static Pages') && readme.includes('12787+ static pages'), 'README.md updated to 12,787+ static pages');
  check(readme.includes('98 Home Kitchen Safety') && readme.includes('112 Commercial'), 'README.md updated to 98 Home Kitchen Safety + 112 Commercial');
  check(readme.includes('164 Evergreen') && readme.includes('820'), 'README.md updated to 164 guides / 820 articles');
  check(readme.includes(TOOL_SLUG), 'README.md lists elevated tool');
}

function runDistChecks() {
  const distDir = path.join(ROOT, 'dist');
  check(fs.existsSync(distDir), 'dist/ directory exists');

  for (const lang of LOCALES) {
    const expectedHtmlLang = lang === 'zh-cn' ? 'zh-CN' : lang;
    const relHtml = lang === 'en'
      ? `dist/tools/${TOOL_SLUG}/index.html`
      : `dist/${lang}/tools/${TOOL_SLUG}/index.html`;
    const absHtml = path.join(ROOT, relHtml);
    check(fs.existsSync(absHtml), `Built tool page exists: ${relHtml}`);
    if (!fs.existsSync(absHtml)) continue;
    const html = fs.readFileSync(absHtml, 'utf8');
    check(html.includes(`<html lang="${expectedHtmlLang}"`), `${relHtml} has <html lang="${expectedHtmlLang}"`);
    check(!/name="robots"[^>]*noindex/i.test(html), `${relHtml} is indexable (no noindex meta)`);
    check(html.includes('"@type":"WebApplication"') || html.includes('"@type": "WebApplication"'), `${relHtml} contains WebApplication schema`);
    check(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), `${relHtml} contains FAQPage schema`);
    check(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `${relHtml} contains BreadcrumbList schema`);
    check(!/"@type"\s*:\s*"(?:Article|BlogPosting)"/.test(html), `${relHtml} excludes Article/BlogPosting schema`);
    check(html.includes('hreflang="x-default"') && html.includes('hreflang="zh-CN"'), `${relHtml} contains hreflang alternates`);
    check(!html.includes('{d.'), `${relHtml} contains zero unresolved {d. placeholders`);

    const expectedBlogTools = {
      'heated-holding-cabinet-warming-drawer-staph-enterotoxin-safety-guide': '/tools/commercial-heated-holding-cabinet-modeler/',
      'color-changing-baby-spoons-bpaf-rasff-2026-9592-safety-guide': '/tools/baby-bottle-safety-checker/',
      'coated-aluminum-cookware-rasff-2026-5909-migration-safety-guide': '/tools/aluminum-foil-acidic-leaching-simulator/',
    };

    for (const slug of BLOG_SLUGS) {
      const blogRel = lang === 'en' ? `dist/blog/${slug}/index.html` : `dist/${lang}/blog/${slug}/index.html`;
      const blogAbs = path.join(ROOT, blogRel);
      check(fs.existsSync(blogAbs), `Built guide page exists: ${blogRel}`);
      if (!fs.existsSync(blogAbs)) continue;
      const blogHtml = fs.readFileSync(blogAbs, 'utf8');
      check(blogHtml.includes(`<html lang="${expectedHtmlLang}"`), `${blogRel} has <html lang="${expectedHtmlLang}"`);
      check(!/name="robots"[^>]*noindex/i.test(blogHtml), `${blogRel} is indexable (no noindex)`);
      check(blogHtml.includes('"@type":"FAQPage"') || blogHtml.includes('"@type": "FAQPage"'), `${blogRel} contains FAQPage schema`);
      check(blogHtml.includes('"@type":"BreadcrumbList"') || blogHtml.includes('"@type": "BreadcrumbList"'), `${blogRel} contains BreadcrumbList schema`);
      check(blogHtml.includes('"@type":"Article"') || blogHtml.includes('"@type":"BlogPosting"') || blogHtml.includes('"@type": "Article"') || blogHtml.includes('"@type": "BlogPosting"'), `${blogRel} contains Article/BlogPosting schema`);
      const expTool = lang === 'en' ? expectedBlogTools[slug] : `/${lang}${expectedBlogTools[slug]}`;
      check(blogHtml.includes(expTool), `${blogRel} contains contextual tool path ${expTool}`);
    }
  }

  const distRss = path.join(distDir, 'rss.xml');
  check(fs.existsSync(distRss), 'dist/rss.xml exists');
  if (fs.existsSync(distRss)) {
    const rssHtml = fs.readFileSync(distRss, 'utf8');
    check(rssHtml.includes(`/tools/${TOOL_SLUG}/`), 'dist/rss.xml includes elevated tool');
  }

  const distLlms = path.join(distDir, 'llms.txt');
  check(fs.existsSync(distLlms), 'dist/llms.txt exists');
  if (fs.existsSync(distLlms)) {
    const llmsOut = fs.readFileSync(distLlms, 'utf8');
    check(llmsOut.includes(`/tools/${TOOL_SLUG}/`), 'dist/llms.txt includes elevated tool');
  }

  const sitemapFiles = fs.readdirSync(distDir).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  check(sitemapFiles.length > 0, 'dist/ contains numbered sitemap XML files');
  const combinedSitemaps = sitemapFiles.map((f) => fs.readFileSync(path.join(distDir, f), 'utf8')).join('\n');
  check(combinedSitemaps.includes(`/tools/${TOOL_SLUG}/`), 'Built sitemaps include newly allowlisted tool URL');
  for (const slug of BLOG_SLUGS) {
    check(combinedSitemaps.includes(`/blog/${slug}/`), `Built sitemaps include guide ${slug}`);
  }
}

runSourceChecks();
if (process.argv.includes('--dist')) {
  runDistChecks();
}

console.log(`\nSUMMARY: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}
