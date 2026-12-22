#!/usr/bin/env node
/**
 * Wave 128 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #108 (commercial-conveyor-broiler-catalytic-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function updateFile(relPath, transform) {
  const fullPath = path.join(ROOT, relPath);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const normalized = raw.replace(/\r\n/g, '\n');
  const next = transform(normalized);
  if (next === normalized) {
    console.log(`ℹ️ ${relPath}: already up to date`);
    return;
  }
  const output = eol === '\r\n' ? next.replace(/\n/g, '\r\n') : next;
  fs.writeFileSync(fullPath, output, 'utf8');
  console.log(`✅ Updated ${relPath}`);
}

function replaceOnce(content, target, replacement, label) {
  if (!content.includes(target)) {
    throw new Error(`Missing anchor in ${label}: ${target.slice(0, 120)}`);
  }
  return content.replace(target, replacement);
}

// 1. src/pages/tools/index.astro
updateFile('src/pages/tools/index.astro', (content) => {
  if (content.includes("slug: 'commercial-conveyor-broiler-catalytic-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-ventless-hood-esp-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-broiler-catalytic-modeler',
    isNew: true,
    badge: 'NFPA 96 · UL 197 · SCAQMD 1138',
    badgeClass: 'bg-rose-600 text-white',
    title: 'Commercial Conveyor Broiler Catalytic & Autoignition Modeler',
    desc: 'Model Pt/Pd honeycomb thermal choke (>0.18" w.g. Darcy-Weisbach backpressure), CO & acrolein spikes, >800°C sintering, and grease duct autoignition.',
    cta: 'Model Broiler Catalyst',
    ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
  },
  {
    slug: 'commercial-ventless-hood-esp-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-conveyor-broiler-catalytic-modeler'/g) || []).length === 3) return out;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-ventless-hood-esp-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',
        isNew: true,
        badge: 'NFPA 96 · UL 197 · SCAQMD 1138',
        badgeClass: 'bg-rose-600 text-white',
        title: 'Simulador Catalítico de Asador Continuo',
        desc: 'Modele colmatación Pt/Pd (>0.18" c.a. Darcy-Weisbach), picos de CO/acroleína, sinterización >800°C y autoignición de grasa.',
        cta: 'Modelar Catalizador',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-ventless-hood-esp-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-ventless-hood-esp-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',
        isNew: true,
        badge: 'NFPA 96 · UL 197 · SCAQMD 1138',
        badgeClass: 'bg-rose-600 text-white',
        title: '商用链式烤炉催化阻塞模拟器',
        desc: '模拟 Pt/Pd 蜂窝热阻塞（>0.18" w.g. 达西背压）、CO 与丙烯醛飙升、>800°C 烧结与烟道油脂自燃。',
        cta: '模拟催化阻塞',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-ventless-hood-esp-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-ventless-hood-esp-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',
        isNew: true,
        badge: 'NFPA 96 · UL 197 · SCAQMD 1138',
        badgeClass: 'bg-rose-600 text-white',
        title: 'コンベアブロイラー触媒熱閉塞モデラー',
        desc: 'Pt/Pd ハニカム閉塞（>0.18" w.g. ダルシー背圧）・CO/アクロレイン急増・800°C焼結・ダクト自然発火を診断。',
        cta: '触媒を診断',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-ventless-hood-esp-modeler',`
    }
  ];

  let searchFrom = 0;
  for (const r of replacements) {
    const idx = out.indexOf(r.target, searchFrom);
    if (idx === -1) {
      throw new Error(`Missing anchor in [lang]/tools/index.astro (${r.label})`);
    }
    out = out.slice(0, idx) + r.replacement + out.slice(idx + r.target.length);
    searchFrom = idx + r.replacement.length;
  }
  return out;
});

// 3. src/pages/blog/[slug].astro
updateFile('src/pages/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      "  | 'commercialVentlessHoodEsp'",
      "  | 'commercialConveyorBroilerCatalytic'\n  | 'commercialVentlessHoodEsp'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-ventless-hood-esp|ventless-hood-esp-ul-710b)/.test(toolMatchSlug)) {',
      `if (/(commercial-conveyor-broiler-catalytic|conveyor-broiler-catalytic)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorBroilerCatalytic';
} else if (/(boon-nursh-baby-bottle-cpsc-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'babyBottle';
} else if (/(analemma-glass-lined-water-bottle-cpsc-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-ventless-hood-esp|ventless-hood-esp-ul-710b)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorBroilerCatalytic: {')) {
    out = replaceOnce(
      out,
      '  commercialVentlessHoodEsp: {',
      `  commercialConveyorBroilerCatalytic: {
    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',
    icon: '🔥',
    title: 'Commercial Conveyor Broiler Catalytic & Autoignition Modeler',
    description: 'Model Pt/Pd honeycomb thermal choke (>0.18" w.g.), CO & acrolein spikes, >800°C sintering, and NFPA 96 grease duct autoignition.',
    cta: 'Model Broiler Catalyst'
  },
  commercialVentlessHoodEsp: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      "  | 'commercialVentlessHoodEsp'",
      "  | 'commercialConveyorBroilerCatalytic'\n  | 'commercialVentlessHoodEsp'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-ventless-hood-esp|ventless-hood-esp-ul-710b)/.test(toolMatchSlug)) {',
      `if (/(commercial-conveyor-broiler-catalytic|conveyor-broiler-catalytic)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorBroilerCatalytic';
} else if (/(boon-nursh-baby-bottle-cpsc-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'babyBottle';
} else if (/(analemma-glass-lined-water-bottle-cpsc-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-ventless-hood-esp|ventless-hood-esp-ul-710b)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorBroilerCatalytic: {')) {
    out = replaceOnce(
      out,
      '  commercialVentlessHoodEsp: {',
      `  commercialConveyorBroilerCatalytic: {
    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador Catalítico de Asador Continuo' :
           isPt ? 'Simulador Catalítico de Grelhador Contínuo' :
           isZh ? '商用链式烤炉催化阻塞模拟器' :
           'コンベアブロイラー触媒熱閉塞モデラー',
    description: isEs ? 'Modele colmatación Pt/Pd (>0.18" c.a.), CO/acroleína, sinterización >800°C y autoignición NFPA 96.' :
                 isPt ? 'Modele oclusão Pt/Pd (>0.18" c.a.), CO/acroleína, sinterização >800°C e autoignição NFPA 96.' :
                 isZh ? '模拟 Pt/Pd 蜂窝热阻塞（>0.18" w.g.）、CO/丙烯醛飙升与 NFPA 96 自燃临界点。' :
                 'Pt/Pd 触媒閉塞（>0.18" w.g.）・CO/アクロレイン・800°C焼結・NFPA 96 自然発火を診断。',
    cta: isEs ? 'Modelar Catalizador' : isPt ? 'Modelar Catalisador' : isZh ? '模拟催化阻塞' : '触媒を診断'
  },
  commercialVentlessHoodEsp: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      "  | 'commercialVentlessHoodEsp'",
      "  | 'commercialConveyorBroilerCatalytic'\n  | 'commercialVentlessHoodEsp'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      'if (/(esp-ventless-hood-vs-catalytic-ventless-hood|ventless-hood.*esp|electrostatic-precipitator.*hood|esp-hood-vs)/.test(toolMatchSlug)) {',
      `if (/(conveyor-broiler.*catalytic|catalytic.*broiler|charbroiler.*catalytic)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorBroilerCatalytic';
} else if (/(esp-ventless-hood-vs-catalytic-ventless-hood|ventless-hood.*esp|electrostatic-precipitator.*hood|esp-hood-vs)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorBroilerCatalytic: {')) {
    out = replaceOnce(
      out,
      '  commercialVentlessHoodEsp: {',
      `  commercialConveyorBroilerCatalytic: {
    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',
    icon: '🔥',
    title: 'Commercial Conveyor Broiler Catalytic & Autoignition Modeler',
    description: 'Model Pt/Pd honeycomb thermal choke (>0.18" w.g.), CO & acrolein spikes, >800°C sintering, and NFPA 96 grease duct autoignition.',
    cta: 'Model Broiler Catalyst'
  },
  commercialVentlessHoodEsp: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      "  | 'commercialVentlessHoodEsp'",
      "  | 'commercialConveyorBroilerCatalytic'\n  | 'commercialVentlessHoodEsp'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorBroilerCatalytic'")) {
    out = replaceOnce(
      out,
      'if (/(esp-ventless-hood-vs-catalytic-ventless-hood|ventless-hood.*esp|electrostatic-precipitator.*hood|esp-hood-vs)/.test(toolMatchSlug)) {',
      `if (/(conveyor-broiler.*catalytic|catalytic.*broiler|charbroiler.*catalytic)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorBroilerCatalytic';
} else if (/(esp-ventless-hood-vs-catalytic-ventless-hood|ventless-hood.*esp|electrostatic-precipitator.*hood|esp-hood-vs)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorBroilerCatalytic: {')) {
    out = replaceOnce(
      out,
      '  commercialVentlessHoodEsp: {',
      `  commercialConveyorBroilerCatalytic: {
    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador Catalítico de Asador Continuo' :
           isPt ? 'Simulador Catalítico de Grelhador Contínuo' :
           isZh ? '商用链式烤炉催化阻塞模拟器' :
           'コンベアブロイラー触媒熱閉塞モデラー',
    description: isEs ? 'Modele colmatación Pt/Pd (>0.18" c.a.), CO/acroleína, sinterización >800°C y autoignición NFPA 96.' :
                 isPt ? 'Modele oclusão Pt/Pd (>0.18" c.a.), CO/acroleína, sinterização >800°C e autoignição NFPA 96.' :
                 isZh ? '模拟 Pt/Pd 蜂窝热阻塞（>0.18" w.g.）、CO/丙烯醛飙升与 NFPA 96 自燃临界点。' :
                 'Pt/Pd 触媒閉塞（>0.18" w.g.）・CO/アクロレイン・800°C焼結・NFPA 96 自然発火を診断。',
    cta: isEs ? 'Modelar Catalizador' : isPt ? 'Modelar Catalisador' : isZh ? '模拟催化阻塞' : '触媒を診断'
  },
  commercialVentlessHoodEsp: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-conveyor-broiler-catalytic-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-ventless-hood-esp-modeler/',",
    `  {
    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',
    title: 'Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler',
    description: 'Model Pt/Pd honeycomb thermal choke (>0.18" w.g. Darcy-Weisbach backpressure), CO & acrolein spikes, >800°C sintering, and NFPA 96 Sec 10.2 grease duct autoignition.',
    date: '2026-12-22'
  },
  {
    path: '/tools/commercial-ventless-hood-esp-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13172+ static pages**', '**13187+ static pages**')
    .replace('**107 Google-indexed everyday consumer tools**', '**108 Google-indexed everyday consumer tools**')
    .replace('**191 evergreen guides per language** (955 localized articles)', '**194 evergreen guides per language** (970 localized articles)')
    .replace('All **107 Google-indexed everyday consumer diagnostic tools**', 'All **108 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Ventless Hood ESP Safety: UL 710B, NFPA 96 Ch. 14 & Ozone Limits (OSHA/NIOSH/ACGIH)](https://isitkitchensafe.com/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/):',
      `- [Commercial Conveyor Broiler Catalytic Safety: Pt/Pd Choke, Grease Autoignition & NFPA 96](https://isitkitchensafe.com/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/): Engineering safety guide covering Pt/Pd honeycomb oxidation, Darcy-Weisbach flue choking (>0.18 in. w.g.), OSHA/NIOSH/ACGIH CO & acrolein limits, >800°C thermal sintering, and NFPA 96 Sec 10.2 Ansul R-102 suppression.
- [Boon NURSH Baby Bottle Recall (CPSC #26-530): Peeling Outer Shell Choking Hazard & Remedy](https://isitkitchensafe.com/blog/boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide/): Official CPSC Recall #26-530 guide covering ~40,000 TOMY Boon NURSH 8 oz Pink Tie Dye 3-packs (Model B11654, UPC 669028116546) sold at Walmart with outer-shell peeling choking hazard and $22 credit/replacement steps.
- [Analemma Glass-Lined Water Bottle Recall (CPSC #26-475): Hidden Glass Breakage & Refund Guide](https://isitkitchensafe.com/blog/analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide/): Official CPSC Recall #26-475 guide covering ~800 Analemma 24 oz stainless bottles with internal glass liners (20 breakage reports, 1 oral injury) and full refund / mesh repair kit steps.
- [Commercial Ventless Hood ESP Safety: UL 710B, NFPA 96 Ch. 14 & Ozone Limits (OSHA/NIOSH/ACGIH)](https://isitkitchensafe.com/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-conveyor-broiler-catalytic-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler](https://isitkitchensafe.com/tools/commercial-ventless-hood-esp-modeler/):',
      `- [Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-broiler-catalytic-modeler/): Model Pt/Pd honeycomb smoke incinerator clogging, Darcy-Weisbach flue backpressure choking (>0.18" w.g.), CO & acrolein limits, >800°C thermal sintering, and NFPA 96 grease duct autoignition in 5 languages.
- [Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler](https://isitkitchensafe.com/tools/commercial-ventless-hood-esp-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13172\+ static pages\*\*/g, '**13187+ static pages**')
    .replace(/\*\*13,172\+ Static Pages\*\*/g, '**13,187+ Static Pages**')
    .replace(/\*\*107 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**108 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(107 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (108 Google-Indexed Tools)')
    .replace(/\*\*107 Home Kitchen Safety\*\* \+ \*\*103 Commercial & Industrial Engineering Lab\*\*/g, '**108 Home Kitchen Safety** + **102 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*107 Home Kitchen Safety\*\* \+ \*\*103 Commercial Engineering\*\*/g, '**108 Home Kitchen Safety** + **102 Commercial Engineering**')
    .replace(/\*\*107 high-utility consumer tools\*\*/g, '**108 high-utility consumer tools**')
    .replace(/\*\*107 Google-indexed Consumer Utilities\*\*/g, '**108 Google-indexed Consumer Utilities**')
    .replace(/\*\*191 evergreen guides × 5 languages = 955 localized articles\*\*/g, '**194 evergreen guides × 5 languages = 970 localized articles**')
    .replace(/\*\*191 Evergreen Multilingual Blog Guides\*\*/g, '**194 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*191 Evergreen Guides × 5 Languages = 955 Articles\*\*/g, '**194 Evergreen Guides × 5 Languages = 970 Articles**');

  if (!out.includes('(`commercial-conveyor-broiler-catalytic-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler** (`commercial-ventless-hood-esp-modeler`)',
      `- **Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler** (\`commercial-conveyor-broiler-catalytic-modeler\`)
- **Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler** (\`commercial-ventless-hood-esp-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 128 elevation & cross-linking complete.');
