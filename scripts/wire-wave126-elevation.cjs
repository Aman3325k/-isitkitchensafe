#!/usr/bin/env node
/**
 * Wave 126 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #107 (commercial-ventless-hood-esp-modeler) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-ventless-hood-esp-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-pizza-oven-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-ventless-hood-esp-modeler',
    isNew: true,
    badge: 'UL 710B · NFPA 96 Ch. 14 · Ozone',
    badgeClass: 'bg-indigo-600 text-white',
    title: 'Commercial Ventless Hood ESP, Ozone & Grease Vapor Modeler',
    desc: 'Simulate 2-stage ESP corona wire fouling, Deutsch-Anderson capture (≤5.0 mg/m³ EPA Method 202), MnO2 ozone decomposition vs. OSHA / NIOSH / ACGIH limits.',
    cta: 'Model ESP & Ozone',
    ctaClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
  },
  {
    slug: 'commercial-conveyor-pizza-oven-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-ventless-hood-esp-modeler'/g) || []).length === 3) return out;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-ventless-hood-esp-modeler',
        isNew: true,
        badge: 'UL 710B · NFPA 96 Cap. 14 · Ozono',
        badgeClass: 'bg-indigo-600 text-white',
        title: 'Simulador ESP y Ozono en Campanas Sin Ventilación',
        desc: 'Simule colmatación corona, captura ≤5.0 mg/m³ EPA 202, catálisis MnO2 y límites OSHA / NIOSH / ACGIH de ozono.',
        cta: 'Modelar ESP',
        ctaClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
      },
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-ventless-hood-esp-modeler',
        isNew: true,
        badge: 'UL 710B · NFPA 96 第14章 · 臭氧',
        badgeClass: 'bg-indigo-600 text-white',
        title: '商用无管道油烟罩 ESP 与臭氧模拟器',
        desc: '模拟两段式 ESP 电晕结焦、≤5.0 mg/m³ EPA 202 捕集率与 MnO2 催化除臭氧。',
        cta: '模拟 ESP',
        ctaClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
      },
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-ventless-hood-esp-modeler',
        isNew: true,
        badge: 'UL 710B · NFPA 96 第14章 · オゾン',
        badgeClass: 'bg-indigo-600 text-white',
        title: '業務用無排気フード ESP＆オゾンモデラー',
        desc: '2段ESPコロナ線油垢・EPA 202 ≤5.0 mg/m³ 捕集・MnO2 触媒分解を診断。',
        cta: 'ESPを診断',
        ctaClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
      },
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',`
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
  if (!out.includes("| 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorPizzaOven'",
      "  | 'commercialVentlessHoodEsp'\n  | 'commercialConveyorPizzaOven'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "if (/(commercial-conveyor-pizza-oven-co-nfpa-96|conveyor-pizza-oven)/.test(toolMatchSlug)) {",
      `if (/(commercial-ventless-hood-esp|ventless-hood-esp-ul-710b)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialVentlessHoodEsp';
} else if (/(built-luum-light-up-tumbler-cpsc-recall|rasff-2026-4172-aluminium-bottle-2026-4141)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-pizza-oven-co-nfpa-96|conveyor-pizza-oven)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialVentlessHoodEsp: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorPizzaOven: {',
      `  commercialVentlessHoodEsp: {
    path: '/tools/commercial-ventless-hood-esp-modeler/',
    icon: '⚡',
    title: 'Commercial Ventless Hood ESP, Ozone & Grease Vapor Modeler',
    description: 'Simulate 2-stage ESP corona fouling, EPA Method 202 (≤5.0 mg/m³), MnO2 ozone decomposition vs. OSHA / NIOSH / ACGIH limits, and UL 710B interlocks.',
    cta: 'Model ESP & Ozone'
  },
  commercialConveyorPizzaOven: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorPizzaOven'",
      "  | 'commercialVentlessHoodEsp'\n  | 'commercialConveyorPizzaOven'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "if (/(commercial-conveyor-pizza-oven-co-nfpa-96|conveyor-pizza-oven)/.test(toolMatchSlug)) {",
      `if (/(commercial-ventless-hood-esp|ventless-hood-esp-ul-710b)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialVentlessHoodEsp';
} else if (/(built-luum-light-up-tumbler-cpsc-recall|rasff-2026-4172-aluminium-bottle-2026-4141)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-pizza-oven-co-nfpa-96|conveyor-pizza-oven)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialVentlessHoodEsp: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorPizzaOven: {',
      `  commercialVentlessHoodEsp: {
    path: '/tools/commercial-ventless-hood-esp-modeler/',
    icon: '⚡',
    title: isEs ? 'Simulador ESP y Ozono en Campanas Sin Ventilación' :
           isPt ? 'Simulador ESP e Ozônio em Coifas Sem Duto' :
           isZh ? '商用无管道油烟罩 ESP 与臭氧模拟器' :
           '業務用無排気フード ESP＆オゾンモデラー',
    description: isEs ? 'Simule captura ≤5.0 mg/m³ EPA 202, catálisis MnO2 y límites OSHA/NIOSH/ACGIH.' :
                 isPt ? 'Simule captura ≤5.0 mg/m³ EPA 202, catálise MnO2 e limites OSHA/NIOSH/ACGIH.' :
                 isZh ? '模拟 EPA 202 ≤5.0 mg/m³、MnO2 催化分解及 OSHA/NIOSH/ACGIH 臭氧限值。' :
                 'EPA 202 ≤5.0 mg/m³、MnO2 触媒分解、OSHA/NIOSH/ACGIH オゾン基準を診断。',
    cta: isEs ? 'Modelar ESP' : isPt ? 'Modelar ESP' : isZh ? '模拟 ESP' : 'ESPを診断'
  },
  commercialConveyorPizzaOven: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorPizzaOven'",
      "  | 'commercialVentlessHoodEsp'\n  | 'commercialConveyorPizzaOven'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "if (/(conveyor-pizza|pizza-oven.*vent|pizza-oven.*co|type-1-hood-vs-ventless-ul-710b-pizza-oven-hood)/.test(toolMatchSlug)) {",
      `if (/(ventless-hood.*esp|electrostatic-precipitator.*hood|esp-hood-vs)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialVentlessHoodEsp';
} else if (/(conveyor-pizza|pizza-oven.*vent|pizza-oven.*co|type-1-hood-vs-ventless-ul-710b-pizza-oven-hood)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialVentlessHoodEsp: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorPizzaOven: {',
      `  commercialVentlessHoodEsp: {
    path: '/tools/commercial-ventless-hood-esp-modeler/',
    icon: '⚡',
    title: 'Commercial Ventless Hood ESP, Ozone & Grease Vapor Modeler',
    description: 'Simulate 2-stage ESP corona fouling, EPA Method 202 (≤5.0 mg/m³), MnO2 ozone decomposition vs. OSHA / NIOSH / ACGIH limits, and UL 710B interlocks.',
    cta: 'Model ESP & Ozone'
  },
  commercialConveyorPizzaOven: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorPizzaOven'",
      "  | 'commercialVentlessHoodEsp'\n  | 'commercialConveyorPizzaOven'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialVentlessHoodEsp'")) {
    out = replaceOnce(
      out,
      "if (/(conveyor-pizza|pizza-oven.*vent|pizza-oven.*co|type-1-hood-vs-ventless-ul-710b-pizza-oven-hood)/.test(toolMatchSlug)) {",
      `if (/(ventless-hood.*esp|electrostatic-precipitator.*hood|esp-hood-vs)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialVentlessHoodEsp';
} else if (/(conveyor-pizza|pizza-oven.*vent|pizza-oven.*co|type-1-hood-vs-ventless-ul-710b-pizza-oven-hood)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialVentlessHoodEsp: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorPizzaOven: {',
      `  commercialVentlessHoodEsp: {
    path: '/tools/commercial-ventless-hood-esp-modeler/',
    icon: '⚡',
    title: isEs ? 'Simulador ESP y Ozono en Campanas Sin Ventilación' :
           isPt ? 'Simulador ESP e Ozônio em Coifas Sem Duto' :
           isZh ? '商用无管道油烟罩 ESP 与臭氧模拟器' :
           '業務用無排気フード ESP＆オゾンモデラー',
    description: isEs ? 'Simule captura ≤5.0 mg/m³ EPA 202, catálisis MnO2 y límites OSHA/NIOSH/ACGIH.' :
                 isPt ? 'Simule captura ≤5.0 mg/m³ EPA 202, catálise MnO2 e limites OSHA/NIOSH/ACGIH.' :
                 isZh ? '模拟 EPA 202 ≤5.0 mg/m³、MnO2 催化分解及 OSHA/NIOSH/ACGIH 臭氧限值。' :
                 'EPA 202 ≤5.0 mg/m³、MnO2 触媒分解、OSHA/NIOSH/ACGIH オゾン基準を診断。',
    cta: isEs ? 'Modelar ESP' : isPt ? 'Modelar ESP' : isZh ? '模拟 ESP' : 'ESPを診断'
  },
  commercialConveyorPizzaOven: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-ventless-hood-esp-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-conveyor-pizza-oven-modeler/',",
    `  {
    path: '/tools/commercial-ventless-hood-esp-modeler/',
    title: 'Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler',
    description: 'Model 2-stage ESP corona wire fouling, Deutsch-Anderson capture (≤5.0 mg/m³ EPA Method 202), MnO2 ozone decomposition vs. OSHA / NIOSH / ACGIH limits, and UL 710B / NFPA 96 Ch. 14 interlocks.',
    date: '2026-12-22'
  },
  {
    path: '/tools/commercial-conveyor-pizza-oven-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13132+ static pages**', '**13147+ static pages**')
    .replace('**106 Google-indexed everyday consumer tools**', '**107 Google-indexed everyday consumer tools**')
    .replace('**188 evergreen guides per language** (940 localized articles)', '**191 evergreen guides per language** (955 localized articles)')
    .replace('All **106 Google-indexed everyday consumer diagnostic tools**', 'All **107 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-ventless-hood-esp-ul-710b-ozone-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Pizza Oven Safety: CO Limits (OSHA/NIOSH/ACGIH), NFPA 96 Hoods & ANSI Z83.11](https://isitkitchensafe.com/blog/commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide/):',
      `- [Commercial Ventless Hood ESP Safety: UL 710B, NFPA 96 Ch. 14 & Ozone Limits (OSHA/NIOSH/ACGIH)](https://isitkitchensafe.com/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/): Engineering safety guide covering 2-stage ESP corona fouling, Deutsch-Anderson capture, EPA Method 202 (≤5.0 mg/m³), NFPA 96 Chapter 14 interlocks, and OSHA 0.10 / NIOSH 0.10 ceiling / ACGIH 0.05 ppm heavy-work ozone limits.
- [BUILT LUUM Light-Up Tumbler Recall (CPSC #26-331): Button Cell Battery Hazard & Refund Steps](https://isitkitchensafe.com/blog/built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide/): Official CPSC Recall #26-331 guide covering ~75,700 Lifetime Brands BUILT LUUM 16 oz & 18 oz light-up tumblers sold Oct 2024–Dec 2025 with battery ingestion hazard and refund steps.
- [EU RASFF Alerts #2026.4172 & #2026.4141: Primary Aromatic Amines in Nylon Utensils & Aluminium in Bottles](https://isitkitchensafe.com/blog/nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide/): Dual May 12, 2026 EU RASFF review covering PAA limits under EU 10/2011 (0.002 / 0.01 mg/kg) and Council of Europe CM/Res(2020)9 aluminium SRL (5 mg/kg).
- [Commercial Conveyor Pizza Oven Safety: CO Limits (OSHA/NIOSH/ACGIH), NFPA 96 Hoods & ANSI Z83.11](https://isitkitchensafe.com/blog/commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-ventless-hood-esp-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-pizza-oven-modeler/):',
      `- [Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler](https://isitkitchensafe.com/tools/commercial-ventless-hood-esp-modeler/): Simulate 2-stage ESP corona wire fouling, Deutsch-Anderson capture (≤5.0 mg/m³ EPA Method 202), MnO2 ozone decomposition vs. OSHA / NIOSH / ACGIH limits, and UL 710B / NFPA 96 Ch. 14 interlocks in 5 languages.
- [Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-pizza-oven-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13132\+ static pages\*\*/g, '**13147+ static pages**')
    .replace(/\*\*13,132\+ Static Pages\*\*/g, '**13,147+ Static Pages**')
    .replace(/\*\*106 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**107 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(106 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (107 Google-Indexed Tools)')
    .replace(/\*\*106 Home Kitchen Safety\*\* \+ \*\*104 Commercial & Industrial Engineering Lab\*\*/g, '**107 Home Kitchen Safety** + **103 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*106 Home Kitchen Safety\*\* \+ \*\*104 Commercial Engineering\*\*/g, '**107 Home Kitchen Safety** + **103 Commercial Engineering**')
    .replace(/\*\*106 high-utility consumer tools\*\*/g, '**107 high-utility consumer tools**')
    .replace(/\*\*106 Google-indexed Consumer Utilities\*\*/g, '**107 Google-indexed Consumer Utilities**')
    .replace(/\*\*188 evergreen guides × 5 languages = 940 localized articles\*\*/g, '**191 evergreen guides × 5 languages = 955 localized articles**')
    .replace(/\*\*188 Evergreen Multilingual Blog Guides\*\*/g, '**191 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*188 Evergreen Guides × 5 Languages = 940 Articles\*\*/g, '**191 Evergreen Guides × 5 Languages = 955 Articles**')
    .replace(/\*\*313 Comparisons × 5 Languages = 1,565 Pages\*\*/g, '**328 Comparisons × 5 Languages = 1,640 Pages**');

  if (!out.includes('(`commercial-ventless-hood-esp-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler** (`commercial-conveyor-pizza-oven-modeler`)',
      `- **Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler** (\`commercial-ventless-hood-esp-modeler\`)
- **Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler** (\`commercial-conveyor-pizza-oven-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 126 elevation & cross-linking complete.');
