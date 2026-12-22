#!/usr/bin/env node
/**
 * Wave 124 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #106 (commercial-conveyor-pizza-oven-modeler) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-conveyor-pizza-oven-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-charbroiler-pah-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-pizza-oven-modeler',
    isNew: true,
    badge: 'NFPA 96 · ANSI Z83.11 · OSHA CO',
    badgeClass: 'bg-amber-600 text-white',
    title: 'Commercial Conveyor Pizza Oven Thermal Plume & CO Modeler',
    desc: 'Model open-portal 450°C impingement plumes, incomplete combustion CO vs. OSHA 50 / NIOSH 35 / ACGIH 25 ppm, ANSI Z83.11 (800 ppm air-free), and flour PM2.5.',
    cta: 'Model CO & Plume',
    ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
  },
  {
    slug: 'commercial-charbroiler-pah-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-conveyor-pizza-oven-modeler'/g) || []).length === 3) return out;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-charbroiler-pah-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',
        isNew: true,
        badge: 'NFPA 96 · ANSI Z83.11 · CO OSHA',
        badgeClass: 'bg-amber-600 text-white',
        title: 'Simulador de Pluma Térmica y CO en Hornos de Cinta',
        desc: 'Modele penachos a 450°C, CO frente a OSHA 50 / NIOSH 35 / ACGIH 25 ppm, ANSI Z83.11 (800 ppm libre de aire) y PM2.5 de harina.',
        cta: 'Modelar CO',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-charbroiler-pah-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-charbroiler-pah-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',
        isNew: true,
        badge: 'NFPA 96 · ANSI Z83.11 · OSHA CO',
        badgeClass: 'bg-amber-600 text-white',
        title: '商用链式披萨烤炉热羽流与 CO 模拟器',
        desc: '模拟 450°C 开口热羽流、OSHA 50 / NIOSH 35 / ACGIH 25 ppm 限值、ANSI Z83.11（800 ppm 无空气）与面粉 PM2.5。',
        cta: '模拟 CO 风险',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-charbroiler-pah-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-charbroiler-pah-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-pizza-oven-modeler',
        isNew: true,
        badge: 'NFPA 96 · ANSI Z83.11 · OSHA CO',
        badgeClass: 'bg-amber-600 text-white',
        title: '業務用コンベアピザ炉 熱プルーム＆COモデラー',
        desc: '450°C 開口熱プルーム、OSHA 50 / NIOSH 35 / ACGIH 25 ppm、ANSI Z83.11（無空気800 ppm）、小麦粉PM2.5を解析。',
        cta: 'COを診断',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-charbroiler-pah-modeler',`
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
  if (!out.includes("| 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCharbroilerPah'",
      "  | 'commercialConveyorPizzaOven'\n  | 'commercialCharbroilerPah'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "if (/(commercial-charbroiler-pah-nfpa-96|charbroiler-pah)/.test(toolMatchSlug)) {",
      `if (/(commercial-conveyor-pizza-oven-co-nfpa-96|conveyor-pizza-oven)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorPizzaOven';
} else if (/(fisher-paykel-rgv3-gas-range-cpsc-recall|gourmia-gpc625-pressure-cooker-cpsc-warning)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-charbroiler-pah-nfpa-96|charbroiler-pah)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorPizzaOven: {')) {
    out = replaceOnce(
      out,
      '  commercialCharbroilerPah: {',
      `  commercialConveyorPizzaOven: {
    path: '/tools/commercial-conveyor-pizza-oven-modeler/',
    icon: '🍕',
    title: 'Commercial Conveyor Pizza Oven Thermal Plume & CO Modeler',
    description: 'Model open-portal 450°C plumes, CO vs. OSHA 50 / NIOSH 35 / ACGIH 25 ppm, ANSI Z83.11 (800 ppm air-free), and UL 710B limits.',
    cta: 'Model CO & Plume'
  },
  commercialCharbroilerPah: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCharbroilerPah'",
      "  | 'commercialConveyorPizzaOven'\n  | 'commercialCharbroilerPah'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "if (/(commercial-charbroiler-pah-nfpa-96|charbroiler-pah)/.test(toolMatchSlug)) {",
      `if (/(commercial-conveyor-pizza-oven-co-nfpa-96|conveyor-pizza-oven)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorPizzaOven';
} else if (/(fisher-paykel-rgv3-gas-range-cpsc-recall|gourmia-gpc625-pressure-cooker-cpsc-warning)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-charbroiler-pah-nfpa-96|charbroiler-pah)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorPizzaOven: {')) {
    out = replaceOnce(
      out,
      '  commercialCharbroilerPah: {',
      `  commercialConveyorPizzaOven: {
    path: '/tools/commercial-conveyor-pizza-oven-modeler/',
    icon: '🍕',
    title: isEs ? 'Simulador de Pluma Térmica y CO en Hornos de Cinta' :
           isPt ? 'Simulador de Pluma Térmica e CO em Fornos de Esteira' :
           isZh ? '商用链式披萨烤炉热羽流与 CO 模拟器' :
           '業務用コンベアピザ炉 熱プルーム＆COモデラー',
    description: isEs ? 'Modele penachos a 450°C, CO OSHA/NIOSH/ACGIH, ANSI Z83.11 (800 ppm) y UL 710B.' :
                 isPt ? 'Modele plumas a 450°C, CO OSHA/NIOSH/ACGIH, ANSI Z83.11 (800 ppm) e UL 710B.' :
                 isZh ? '模拟 450°C 热羽流、OSHA/NIOSH/ACGIH CO 限值、ANSI Z83.11（800 ppm）与 UL 710B。' :
                 '450°C 熱プルーム、OSHA/NIOSH/ACGIH CO基準、ANSI Z83.11（800 ppm）、UL 710Bを診断。',
    cta: isEs ? 'Modelar CO' : isPt ? 'Modelar CO' : isZh ? '模拟 CO 风险' : 'COを診断'
  },
  commercialCharbroilerPah: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCharbroilerPah'",
      "  | 'commercialConveyorPizzaOven'\n  | 'commercialCharbroilerPah'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "if (/(charbroiler|bbq-plate.*grill|grill-tray)/.test(toolMatchSlug)) {",
      `if (/(conveyor-pizza|pizza-oven.*vent|pizza-oven.*co)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorPizzaOven';
} else if (/(charbroiler|bbq-plate.*grill|grill-tray)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorPizzaOven: {')) {
    out = replaceOnce(
      out,
      '  commercialCharbroilerPah: {',
      `  commercialConveyorPizzaOven: {
    path: '/tools/commercial-conveyor-pizza-oven-modeler/',
    icon: '🍕',
    title: 'Commercial Conveyor Pizza Oven Thermal Plume & CO Modeler',
    description: 'Model open-portal 450°C plumes, CO vs. OSHA 50 / NIOSH 35 / ACGIH 25 ppm, ANSI Z83.11 (800 ppm air-free), and UL 710B limits.',
    cta: 'Model CO & Plume'
  },
  commercialCharbroilerPah: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCharbroilerPah'",
      "  | 'commercialConveyorPizzaOven'\n  | 'commercialCharbroilerPah'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorPizzaOven'")) {
    out = replaceOnce(
      out,
      "if (/(charbroiler|bbq-plate.*grill|grill-tray)/.test(toolMatchSlug)) {",
      `if (/(conveyor-pizza|pizza-oven.*vent|pizza-oven.*co)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorPizzaOven';
} else if (/(charbroiler|bbq-plate.*grill|grill-tray)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorPizzaOven: {')) {
    out = replaceOnce(
      out,
      '  commercialCharbroilerPah: {',
      `  commercialConveyorPizzaOven: {
    path: '/tools/commercial-conveyor-pizza-oven-modeler/',
    icon: '🍕',
    title: isEs ? 'Simulador de Pluma Térmica y CO en Hornos de Cinta' :
           isPt ? 'Simulador de Pluma Térmica e CO em Fornos de Esteira' :
           isZh ? '商用链式披萨烤炉热羽流与 CO 模拟器' :
           '業務用コンベアピザ炉 熱プルーム＆COモデラー',
    description: isEs ? 'Modele penachos a 450°C, CO OSHA/NIOSH/ACGIH, ANSI Z83.11 (800 ppm) y UL 710B.' :
                 isPt ? 'Modele plumas a 450°C, CO OSHA/NIOSH/ACGIH, ANSI Z83.11 (800 ppm) e UL 710B.' :
                 isZh ? '模拟 450°C 热羽流、OSHA/NIOSH/ACGIH CO 限值、ANSI Z83.11（800 ppm）与 UL 710B。' :
                 '450°C 熱プルーム、OSHA/NIOSH/ACGIH CO基準、ANSI Z83.11（800 ppm）、UL 710Bを診断。',
    cta: isEs ? 'Modelar CO' : isPt ? 'Modelar CO' : isZh ? '模拟 CO 风险' : 'COを診断'
  },
  commercialCharbroilerPah: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-conveyor-pizza-oven-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-charbroiler-pah-modeler/',",
    `  {
    path: '/tools/commercial-conveyor-pizza-oven-modeler/',
    title: 'Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler',
    description: 'Model open-portal 450°C impingement plumes, incomplete combustion CO vs. OSHA 50 / NIOSH 35 / ACGIH 25 ppm, ANSI Z83.11 (800 ppm air-free), and UL 710B / EPA Method 202.',
    date: '2026-12-22'
  },
  {
    path: '/tools/commercial-charbroiler-pah-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13092+ static pages**', '**13107+ static pages**')
    .replace('**105 Google-indexed everyday consumer tools**', '**106 Google-indexed everyday consumer tools**')
    .replace('**185 evergreen guides per language** (925 localized articles)', '**188 evergreen guides per language** (940 localized articles)')
    .replace('All **105 Google-indexed everyday consumer diagnostic tools**', 'All **106 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Charbroiler PAH Safety: NFPA 96 Ventilation, OSHA 0.20 mg/m³ PEL & EU 2023/915 BaP Limits](https://isitkitchensafe.com/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/):',
      `- [Commercial Conveyor Pizza Oven Safety: CO Limits (OSHA/NIOSH/ACGIH), NFPA 96 Hoods & ANSI Z83.11](https://isitkitchensafe.com/blog/commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide/): Ventilation and combustion safety guide covering open-portal impingement plumes, OSHA 50 ppm PEL, NIOSH 35 ppm REL, ACGIH 25 ppm TLV, ANSI Z83.11 (800 ppm air-free CO), UL 710B / EPA Method 202, and flour pyrolysis PM2.5.
- [Fisher & Paykel RGV3 Gas Range Recall (CPSC #26-419): Delayed Ignition, Affected Serials & Free Repair](https://isitkitchensafe.com/blog/fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide/): Official CPSC Recall #26-419 lookup for ~433 U.S. (+70 Canada) 30"/36"/48" RGV3 gas ranges (EEV/ERV/EAV/EYV/EUV/ELV/RFV serial prefixes) with free in-home ignitor repair.
- [Gourmia Pressure Cooker Safety Warning (CPSC #26-280): Model GPC625 Lid-Opening Burn Hazard & Disposal](https://isitkitchensafe.com/blog/gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide/): Unilateral CPSC Safety Warning #26-280 covering ~43,500 Gourmia 6-qt GPC625 digital pressure cookers (Best Buy, 2017–2020) with concealed float valve and immediate disposal guidance.
- [Commercial Charbroiler PAH Safety: NFPA 96 Ventilation, OSHA 0.20 mg/m³ PEL & EU 2023/915 BaP Limits](https://isitkitchensafe.com/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-conveyor-pizza-oven-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Charbroiler Radiant Heat Flare-Up & PAH Emission Modeler](https://isitkitchensafe.com/tools/commercial-charbroiler-pah-modeler/):',
      `- [Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-pizza-oven-modeler/): Model open-portal 450°C impingement plumes, incomplete combustion CO vs. OSHA 50 / NIOSH 35 / ACGIH 25 ppm, ANSI Z83.11 (800 ppm air-free), and UL 710B / EPA Method 202 limits in 5 languages.
- [Commercial Charbroiler Radiant Heat Flare-Up & PAH Emission Modeler](https://isitkitchensafe.com/tools/commercial-charbroiler-pah-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13092\+ static pages\*\*/g, '**13107+ static pages**')
    .replace(/\*\*13,092\+ Static Pages\*\*/g, '**13,107+ Static Pages**')
    .replace(/\*\*105 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**106 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(105 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (106 Google-Indexed Tools)')
    .replace(/\*\*105 Home Kitchen Safety\*\* \+ \*\*105 Commercial & Industrial Engineering Lab\*\*/g, '**106 Home Kitchen Safety** + **104 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*105 Home Kitchen Safety\*\* \+ \*\*105 Commercial Engineering\*\*/g, '**106 Home Kitchen Safety** + **104 Commercial Engineering**')
    .replace(/\*\*105 high-utility consumer tools\*\*/g, '**106 high-utility consumer tools**')
    .replace(/\*\*105 Google-indexed Consumer Utilities\*\*/g, '**106 Google-indexed Consumer Utilities**')
    .replace(/\*\*185 evergreen guides × 5 languages = 925 localized articles\*\*/g, '**188 evergreen guides × 5 languages = 940 localized articles**')
    .replace(/\*\*185 Evergreen Multilingual Blog Guides\*\*/g, '**188 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*185 Evergreen Guides × 5 Languages = 925 Articles\*\*/g, '**188 Evergreen Guides × 5 Languages = 940 Articles**');

  if (!out.includes('(`commercial-conveyor-pizza-oven-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Charbroiler Radiant Heat Flare-Up & Polycyclic Aromatic Hydrocarbon (PAH) Emission Modeler** (`commercial-charbroiler-pah-modeler`)',
      `- **Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler** (\`commercial-conveyor-pizza-oven-modeler\`)
- **Commercial Charbroiler Radiant Heat Flare-Up & Polycyclic Aromatic Hydrocarbon (PAH) Emission Modeler** (\`commercial-charbroiler-pah-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 124 elevation & cross-linking complete.');
