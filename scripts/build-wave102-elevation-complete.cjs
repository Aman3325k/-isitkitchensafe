'use strict';
/**
 * Wave 102 Elevation Script: Completes all elevation requirements for
 * Tool #95 (commercial-soft-serve-listeria-modeler) and related routes.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// ─── 1. Fix src/pages/tools/index.astro spotlight ─────────────────────────────
const enHubPath = path.join(ROOT, 'src/pages/tools/index.astro');
let enHub = fs.readFileSync(enHubPath, 'utf8');
const TOOL_SLUG = 'commercial-soft-serve-listeria-modeler';

const NEW_SPOTLIGHT_EN = `  {
    slug: 'commercial-soft-serve-listeria-modeler',
    isNew: true,
    badge: 'FDA 2022 § 4-402.12 · 150°F/30 min · Listeria D-Value',
    badgeClass: 'bg-amber-700 text-white',
    title: 'Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler',
    desc: 'Model overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes sessile biofilm D-value shift (0.2 → 2.8 min at 65.6°C), Delrin scraper micro-groove harborage, and FDA Food Code 2022 § 4-402.12 dispensing-lockout compliance.',
    cta: 'Model Soft-Serve Safety',
    ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'
  },
`;

if (!enHub.includes(`slug: '${TOOL_SLUG}'`)) {
  const anchorRegex = /(const featuredHeroTools:\s*SpotlightTool\[\]\s*=\s*\[\r?\n)/;
  if (anchorRegex.test(enHub)) {
    enHub = enHub.replace(anchorRegex, `$1${NEW_SPOTLIGHT_EN}`);
    fs.writeFileSync(enHubPath, enHub, 'utf8');
    console.log('✅ Injected spotlight in src/pages/tools/index.astro');
  } else {
    console.error('❌ featuredHeroTools anchor not found in src/pages/tools/index.astro');
  }
} else {
  console.log('ℹ️ Spotlight already present in src/pages/tools/index.astro');
}

// ─── 2. Fix src/pages/[lang]/tools/index.astro spotlights (es, zh-cn, ja) ─────
const i18nHubPath = path.join(ROOT, 'src/pages/[lang]/tools/index.astro');
let i18nHub = fs.readFileSync(i18nHubPath, 'utf8');

const SPOTLIGHT_ES = `      {
        slug: 'commercial-soft-serve-listeria-modeler',
        isNew: true,
        badge: 'FDA 2022 § 4-402.12 · 150°F/30 min · D-Value de Listeria',
        badgeClass: 'bg-amber-700 text-white',
        title: 'Modelador de Ciclo Térmico y Persistencia de Listeria en Máquinas de Helado Suave',
        desc: 'Modele la cinética de fallos en la pasteurización nocturna, la resistencia de biopelículas de Listeria monocytogenes, el refugio en microranuras de cuchillas Delrin y el bloqueo de dispensado bajo FDA Food Code 2022 § 4-402.12.',
        cta: 'Modelar Máquina de Helado Suave',
        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'
      },
`;

const SPOTLIGHT_ZH = `      {
        slug: 'commercial-soft-serve-listeria-modeler',
        isNew: true,
        badge: 'FDA 2022 § 4-402.12 · 150°F/30分钟 · 李斯特菌D值',
        badgeClass: 'bg-amber-700 text-white',
        title: '商用软冰淇淋机热处理循环与李斯特菌持久性模拟器',
        desc: '模拟夜间巴氏杀菌失效动力学、耐冷单核细胞增生李斯特菌生物膜D值突变（65.6°C下0.2→2.8分钟）、Delrin刮刀微缝隙菌群潜伏及FDA食品法典2022年§ 4-402.12锁定合规。',
        cta: '模拟软冰淇淋机安全',
        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'
      },
`;

const SPOTLIGHT_JA = `      {
        slug: 'commercial-soft-serve-listeria-modeler',
        isNew: true,
        badge: 'FDA 2022 § 4-402.12 · 150°F/30分 · リステリアD値',
        badgeClass: 'bg-amber-700 text-white',
        title: '商用ソフトクリームフリーザー加熱殺菌＆リステリア菌残存モデラー',
        desc: '夜間低温殺菌サイクルの不全キネティクス、好冷性リステリア・モノサイトゲネスのバイオフィルム耐性変化、Delrinスクレーパーブレード微細亀裂潜伏、およびFDA Food Code 2022 § 4-402.12準拠性をモデル化。',
        cta: 'ソフトクリーム機の安全性を診断',
        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'
      },
`;

// Clean up any previously botched partial insertion in es
i18nHub = i18nHub.replace(
  /\s*\{\s*slug:\s*'commercial-soft-serve-listeria-modeler'[\s\S]*?ctaClass:\s*'bg-amber-700 hover:bg-amber-800 text-white'\s*\},?/g,
  ''
);

// Now insert into es, zh-cn, and ja heroTools arrays right before commercial-ice-machine-biofilm-modeler
const ICE_SLUG_PATTERN = /([ \t]*\{\s*\r?\n\s*slug:\s*'commercial-ice-machine-biofilm-modeler',)/g;
let matchCount = 0;
i18nHub = i18nHub.replace(ICE_SLUG_PATTERN, (match) => {
  matchCount++;
  if (matchCount === 1) {
    return SPOTLIGHT_ES + match;
  } else if (matchCount === 2) {
    return SPOTLIGHT_ZH + match;
  } else if (matchCount === 3) {
    return SPOTLIGHT_JA + match;
  }
  return match;
});

fs.writeFileSync(i18nHubPath, i18nHub, 'utf8');
console.log(`✅ Injected 3 localized spotlights into src/pages/[lang]/tools/index.astro (matched ${matchCount} blocks)`);

// ─── 3. Upgrade src/pages/tools/commercial-soft-serve-listeria-modeler.astro ──
const enToolPagePath = path.join(ROOT, 'src/pages/tools/commercial-soft-serve-listeria-modeler.astro');
let enToolPage = fs.readFileSync(enToolPagePath, 'utf8');

if (!enToolPage.includes('"@type": "WebApplication"')) {
  // Replace the frontmatter end and Layout opening
  const schemasCode = `
const canonicalUrl = "https://isitkitchensafe.com/tools/commercial-soft-serve-listeria-modeler/";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://isitkitchensafe.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tools",
      "item": "https://isitkitchensafe.com/tools/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Soft-Serve Listeria Modeler",
      "item": canonicalUrl
    }
  ]
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler",
  "url": canonicalUrl,
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "description": pageDescription,
  "inLanguage": "en",
  "isAccessibleForFree": true,
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "publisher": {
    "@type": "Organization",
    "name": "IsItKitchenSafe",
    "url": "https://isitkitchensafe.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://isitkitchensafe.com/favicon.svg"
    }
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};
`;

  enToolPage = enToolPage.replace(/(\n---\r?\n\r?\n<Layout title=\{pageTitle\} description=\{pageDescription\} faqs=\{faqs\} availableLocales=\{.+?\}>)/, (m) => {
    return schemasCode + `\n---\n\n<Layout\n  title={pageTitle}\n  description={pageDescription}\n  faqs={faqs}\n  excludeArticleSchema={true}\n  excludeFaqSchema={true}\n  excludeBreadcrumbSchema={true}\n  availableLocales={['en', 'es', 'pt', 'zh-cn', 'ja']}\n  lang="en"\n>\n  <Fragment slot="head">\n    <script type="application/ld+json" is:inline set:html={JSON.stringify(webAppSchema)} />\n    <script type="application/ld+json" is:inline set:html={JSON.stringify(faqSchema)} />\n    <script type="application/ld+json" is:inline set:html={JSON.stringify(breadcrumbSchema)} />\n  </Fragment>`;
  });

  fs.writeFileSync(enToolPagePath, enToolPage, 'utf8');
  console.log('✅ Added WebApplication/FAQPage/BreadcrumbList schemas to src/pages/tools/commercial-soft-serve-listeria-modeler.astro');
}

// ─── 4. Upgrade src/pages/[lang]/tools/commercial-soft-serve-listeria-modeler.astro ──
const langToolPagePath = path.join(ROOT, 'src/pages/[lang]/tools/commercial-soft-serve-listeria-modeler.astro');
let langToolPage = fs.readFileSync(langToolPagePath, 'utf8');

if (!langToolPage.includes('"@type": "WebApplication"')) {
  const langSchemasCode = `
const c = CONTENT[lang];
const localizedOrigin = 'https://isitkitchensafe.com';
const localizedToolUrl = \`\${localizedOrigin}/\${lang}/tools/commercial-soft-serve-listeria-modeler/\`;

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": c.breadcrumbs[0]?.label || "Home",
      "item": \`\${localizedOrigin}/\${lang}/\`
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": c.breadcrumbs[1]?.label || "Tools",
      "item": \`\${localizedOrigin}/\${lang}/tools/\`
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": c.breadcrumbs[2]?.label || c.monoTitle,
      "item": localizedToolUrl
    }
  ]
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": c.monoTitle,
  "url": localizedToolUrl,
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "description": c.pageDescription,
  "inLanguage": lang === 'zh-cn' ? 'zh-CN' : lang,
  "isAccessibleForFree": true,
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "publisher": {
    "@type": "Organization",
    "name": "IsItKitchenSafe",
    "url": localizedOrigin,
    "logo": {
      "@type": "ImageObject",
      "url": \`\${localizedOrigin}/favicon.svg\`
    }
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": c.faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};
`;

  // Insert before the closing `---` of frontmatter
  const lastFrontmatterIdx = langToolPage.lastIndexOf('\n---');
  langToolPage = langToolPage.slice(0, lastFrontmatterIdx) + langSchemasCode + langToolPage.slice(lastFrontmatterIdx);

  // Update <Layout> invocation
  langToolPage = langToolPage.replace(
    /<Layout title=\{c\.pageTitle\} description=\{c\.pageDescription\} faqs=\{c\.faqs\} availableLocales=\{availableLocales\}>/,
    `<Layout
  title={c.pageTitle}
  description={c.pageDescription}
  faqs={c.faqs}
  excludeArticleSchema={true}
  excludeFaqSchema={true}
  excludeBreadcrumbSchema={true}
  availableLocales={availableLocales}
  lang={lang}
>
  <Fragment slot="head">
    <script type="application/ld+json" is:inline set:html={JSON.stringify(webAppSchema)} />
    <script type="application/ld+json" is:inline set:html={JSON.stringify(faqSchema)} />
    <script type="application/ld+json" is:inline set:html={JSON.stringify(breadcrumbSchema)} />
  </Fragment>`
  );

  fs.writeFileSync(langToolPagePath, langToolPage, 'utf8');
  console.log('✅ Added WebApplication/FAQPage/BreadcrumbList schemas to src/pages/[lang]/tools/commercial-soft-serve-listeria-modeler.astro');
}

// ─── 5. Wire blog/[slug].astro & [lang]/blog/[slug].astro ──────────────────────
const blogEnPath = path.join(ROOT, 'src/pages/blog/[slug].astro');
let blogEn = fs.readFileSync(blogEnPath, 'utf8');

if (!blogEn.includes("'commercialSoftServe'")) {
  blogEn = blogEn.replace(
    /(\| 'commercialIceMachine'\r?\n)/,
    `$1  | 'commercialSoftServe'\n`
  );
  blogEn = blogEn.replace(
    /if \(\/\(ice-machine-pink-slime\|ice-machine-biofilm\)\/\.test\(toolMatchSlug\)\)/,
    `if (/(soft-serve-listeria|soft-serve.*heat-treatment|listeria-heat-treatment)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialSoftServe';\n} else if (/(refrigerator-door-gasket|raw-meat-refrigerator-drip)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'refrigeratorCrossContamination';\n} else if (/(ice-machine-pink-slime|ice-machine-biofilm)/.test(toolMatchSlug))`
  );
  blogEn = blogEn.replace(
    /(commercialIceMachine:\s*\{[\s\S]*?cta:\s*'Model Ice Machine Safety'\r?\n\s*\},)/,
    `commercialSoftServe: {
    path: '/tools/commercial-soft-serve-listeria-modeler/',
    icon: '🍦',
    title: 'Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler',
    description: 'Model overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes sessile biofilm D-value shift, Delrin scraper micro-grooves, and FDA Food Code 2022 § 4-402.12 compliance.',
    cta: 'Model Soft-Serve Safety'
  },
  $1`
  );
  fs.writeFileSync(blogEnPath, blogEn, 'utf8');
  console.log('✅ Wired commercialSoftServe in src/pages/blog/[slug].astro');
}

const blogLangPath = path.join(ROOT, 'src/pages/[lang]/blog/[slug].astro');
let blogLang = fs.readFileSync(blogLangPath, 'utf8');

if (!blogLang.includes("'commercialSoftServe'")) {
  blogLang = blogLang.replace(
    /(\| 'commercialIceMachine'\r?\n)/,
    `$1  | 'commercialSoftServe'\n`
  );
  blogLang = blogLang.replace(
    /if \(\/\(ice-machine-pink-slime\|ice-machine-biofilm\)\/\.test\(toolMatchSlug\)\)/,
    `if (/(soft-serve-listeria|soft-serve.*heat-treatment|listeria-heat-treatment)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialSoftServe';\n} else if (/(refrigerator-door-gasket|raw-meat-refrigerator-drip)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'refrigeratorCrossContamination';\n} else if (/(ice-machine-pink-slime|ice-machine-biofilm)/.test(toolMatchSlug))`
  );
  // Add commercialSoftServe to all language catalog blocks in [lang]/blog/[slug].astro
  // es
  blogLang = blogLang.replace(
    /(es:\s*\{[\s\S]*?commercialIceMachine:\s*\{[\s\S]*?cta:\s*'Modelar Máquina de Hielo'\r?\n\s*\},)/,
    (m, p1) => {
      const entry = `commercialSoftServe: {
      path: '/es/tools/commercial-soft-serve-listeria-modeler/',
      icon: '🍦',
      title: 'Modelador de Ciclo Térmico y Persistencia de Listeria en Máquinas de Helado Suave',
      description: 'Modele la cinética de fallos en la pasteurización nocturna, la resistencia de biopelículas de Listeria monocytogenes, el refugio en microranuras de cuchillas Delrin y el bloqueo bajo FDA Food Code § 4-402.12.',
      cta: 'Modelar Máquina de Helado Suave'
    },\n    `;
      return p1.replace('commercialIceMachine:', entry + 'commercialIceMachine:');
    }
  );
  // pt
  blogLang = blogLang.replace(
    /(pt:\s*\{[\s\S]*?commercialIceMachine:\s*\{[\s\S]*?cta:\s*'Modelar Máquina de Gelo'\r?\n\s*\},)/,
    (m, p1) => {
      const entry = `commercialSoftServe: {
      path: '/pt/tools/commercial-soft-serve-listeria-modeler/',
      icon: '🍦',
      title: 'Modelador de Ciclo Térmico e Persistência de Listeria em Máquinas de Sorvete Soft',
      description: 'Modele a cinética de falhas na pasteurização noturna, a resistência de biofilmes de Listeria monocytogenes, o abrigo em microranhuras de lâminas Delrin e o bloqueio sob FDA § 4-402.12.',
      cta: 'Modelar Máquina de Sorvete Soft'
    },\n    `;
      return p1.replace('commercialIceMachine:', entry + 'commercialIceMachine:');
    }
  );
  // zh-cn
  blogLang = blogLang.replace(
    /('zh-cn':\s*\{[\s\S]*?commercialIceMachine:\s*\{[\s\S]*?cta:\s*'模拟制冰机微生物安全'\r?\n\s*\},)/,
    (m, p1) => {
      const entry = `commercialSoftServe: {
      path: '/zh-cn/tools/commercial-soft-serve-listeria-modeler/',
      icon: '🍦',
      title: '商用软冰淇淋机热处理循环与李斯特菌持久性模拟器',
      description: '模拟夜间巴氏杀菌失效动力学、单核细胞增生李斯特菌生物膜抗性、Delrin刮板微缝隙病原潜伏及FDA食品法典§ 4-402.12合规。',
      cta: '模拟软冰淇淋机安全'
    },\n    `;
      return p1.replace('commercialIceMachine:', entry + 'commercialIceMachine:');
    }
  );
  // ja
  blogLang = blogLang.replace(
    /(ja:\s*\{[\s\S]*?commercialIceMachine:\s*\{[\s\S]*?cta:\s*'製氷機の安全性を診断'\r?\n\s*\},)/,
    (m, p1) => {
      const entry = `commercialSoftServe: {
      path: '/ja/tools/commercial-soft-serve-listeria-modeler/',
      icon: '🍦',
      title: '商用ソフトクリームフリーザー加熱殺菌＆リステリア菌残存モデラー',
      description: '夜間低温殺菌サイクルの不全キネティクス、リステリア菌バイオフィルム耐性、Delrinスクレーパーブレード微細亀裂潜伏、およびFDA Food Code § 4-402.12準拠性をモデル化。',
      cta: 'ソフトクリーム機の安全性を診断'
    },\n    `;
      return p1.replace('commercialIceMachine:', entry + 'commercialIceMachine:');
    }
  );

  fs.writeFileSync(blogLangPath, blogLang, 'utf8');
  console.log('✅ Wired commercialSoftServe in src/pages/[lang]/blog/[slug].astro');
}

// ─── 6. Wire compare/[slug].astro & [lang]/compare/[slug].astro ────────────────
const compareEnPath = path.join(ROOT, 'src/pages/compare/[slug].astro');
let compareEn = fs.readFileSync(compareEnPath, 'utf8');

if (!compareEn.includes("'commercialSoftServe'")) {
  compareEn = compareEn.replace(
    /(\| 'commercialIceMachine'\r?\n)/,
    `$1  | 'commercialSoftServe'\n`
  );
  compareEn = compareEn.replace(
    /if \(\/\(ice-machine\|ice-maker\|ice-biofilm\)\/\.test\(toolMatchSlug\)\)/,
    `if (/(soft-serve|ice-cream-machine|listeria-pasteurization)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialSoftServe';\n} else if (/(ice-machine|ice-maker|ice-biofilm)/.test(toolMatchSlug))`
  );
  compareEn = compareEn.replace(
    /(commercialIceMachine:\s*\{[\s\S]*?cta:\s*'Model Ice Machine Safety'\r?\n\s*\},)/,
    `commercialSoftServe: {
    path: '/tools/commercial-soft-serve-listeria-modeler/',
    icon: '🍦',
    title: 'Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler',
    description: 'Model overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes sessile biofilm D-value shift, Delrin scraper micro-grooves, and FDA Food Code 2022 § 4-402.12 compliance.',
    cta: 'Model Soft-Serve Safety'
  },
  $1`
  );
  fs.writeFileSync(compareEnPath, compareEn, 'utf8');
  console.log('✅ Wired commercialSoftServe in src/pages/compare/[slug].astro');
}

const compareLangPath = path.join(ROOT, 'src/pages/[lang]/compare/[slug].astro');
let compareLang = fs.readFileSync(compareLangPath, 'utf8');

if (!compareLang.includes("'commercialSoftServe'")) {
  compareLang = compareLang.replace(
    /(\| 'commercialIceMachine'\r?\n)/,
    `$1  | 'commercialSoftServe'\n`
  );
  compareLang = compareLang.replace(
    /if \(\/\(ice-machine\|ice-maker\|ice-biofilm\)\/\.test\(toolMatchSlug\)\)/,
    `if (/(soft-serve|ice-cream-machine|listeria-pasteurization)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialSoftServe';\n} else if (/(ice-machine|ice-maker|ice-biofilm)/.test(toolMatchSlug))`
  );
  compareLang = compareLang.replace(
    /(commercialIceMachine:\s*\{[\s\S]*?cta:\s*'Modelar Máquina de Hielo'\r?\n\s*\},)/,
    `commercialSoftServe: {
    path: '/es/tools/commercial-soft-serve-listeria-modeler/',
    icon: '🍦',
    title: 'Modelador de Ciclo Térmico y Persistencia de Listeria en Máquinas de Helado Suave',
    description: 'Modele la cinética de fallos en la pasteurización nocturna, la resistencia de biopelículas de Listeria monocytogenes, el refugio en microranuras de cuchillas Delrin y el bloqueo bajo FDA Food Code § 4-402.12.',
    cta: 'Modelar Máquina de Helado Suave'
  },
  $1`
  );
  fs.writeFileSync(compareLangPath, compareLang, 'utf8');
  console.log('✅ Wired commercialSoftServe in src/pages/[lang]/compare/[slug].astro');
}

// ─── 7. Wire src/pages/rss.xml.ts ─────────────────────────────────────────────
const rssPath = path.join(ROOT, 'src/pages/rss.xml.ts');
let rssSrc = fs.readFileSync(rssPath, 'utf8');

if (!rssSrc.includes('/tools/commercial-soft-serve-listeria-modeler/')) {
  const rssEntry = `  {
    path: '/tools/commercial-soft-serve-listeria-modeler/',
    title: 'Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler',
    description: 'Model overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes biofilm recalcitrance in stainless freeze cylinders, Delrin scraper micro-grooves, and FDA Food Code 2022 § 4-402.12 compliance.',
    date: '2026-11-29'
  },
`;
  rssSrc = rssSrc.replace(/(const curatedTools: Array<[\s\S]*?=\s*\[\r?\n)/, `$1${rssEntry}`);
  fs.writeFileSync(rssPath, rssSrc, 'utf8');
  console.log('✅ Added commercial-soft-serve-listeria-modeler to src/pages/rss.xml.ts');
}

// ─── 8. Update public/llms.txt & README.md ────────────────────────────────────
const llmsPath = path.join(ROOT, 'public/llms.txt');
let llms = fs.readFileSync(llmsPath, 'utf8');

llms = llms.replace(/\*\*12652\+ static pages\*\*/g, '**12667+ static pages**');
llms = llms.replace(/\*\*94 Google-indexed everyday consumer/g, '**95 Google-indexed everyday consumer');
llms = llms.replace(/\*\*152 evergreen guides/g, '**155 evergreen guides');
llms = llms.replace(/760 localized articles/g, '775 localized articles');

if (!llms.includes('/tools/commercial-soft-serve-listeria-modeler/')) {
  const toolBullet = `- [Commercial Soft-Serve Listeria Persistence Modeler](https://isitkitchensafe.com/tools/commercial-soft-serve-listeria-modeler/): Model overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes biofilm recalcitrance in stainless freeze cylinders, and FDA Food Code 2022 § 4-402.12 compliance.\n`;
  llms = llms.replace(
    /(- \[Commercial & Countertop Ice Machine Biofilm, Mold & Legionella Modeler\]\(https:\/\/isitkitchensafe\.com\/tools\/commercial-ice-machine-biofilm-modeler\/\):[^\n]*\n)/,
    `${toolBullet}$1`
  );
}
fs.writeFileSync(llmsPath, llms, 'utf8');
console.log('✅ Synchronized public/llms.txt (95 tools, 155 guides, 12,667+ pages)');

const readmePath = path.join(ROOT, 'README.md');
let readme = fs.readFileSync(readmePath, 'utf8');

readme = readme.replace(/\*\*12652\+ static pages\*\*/g, '**12667+ static pages**');
readme = readme.replace(/\*\*94 Google-indexed Everyday Consumer/g, '**95 Google-indexed Everyday Consumer');
readme = readme.replace(/\*\*94 high-utility consumer tools\*\*/g, '**95 high-utility consumer tools**');
readme = readme.replace(/\*\*94 Home Kitchen Safety\*\*/g, '**95 Home Kitchen Safety**');
readme = readme.replace(/\*\*116 Commercial & Industrial Engineering Lab\*\*/g, '**115 Commercial & Industrial Engineering Lab**');
readme = readme.replace(/\*\*152 evergreen guides × 5 languages = 760 localized articles\*\*/g, '**155 evergreen guides × 5 languages = 775 localized articles**');

if (!readme.includes('/tools/commercial-soft-serve-listeria-modeler/')) {
  const readmeBullet = `- [Commercial Soft-Serve Listeria Persistence Modeler](/tools/commercial-soft-serve-listeria-modeler/): Overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes sessile biofilm D-value shifts, Delrin scraper micro-grooves, and FDA Food Code 2022 § 4-402.12 compliance.\n`;
  readme = readme.replace(
    /(- \[Commercial & Countertop Ice Machine Biofilm, Mold & Legionella Modeler\]\(\/tools\/commercial-ice-machine-biofilm-modeler\/\):[^\n]*\n)/,
    `${readmeBullet}$1`
  );
}
fs.writeFileSync(readmePath, readme, 'utf8');
console.log('✅ Synchronized README.md (95 tools, 155 guides, 12,667+ pages)');

console.log('\n🎉 Wave 102 Elevation Script Complete.');
