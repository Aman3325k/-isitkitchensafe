#!/usr/bin/env node
/**
 * Wave 136 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #112 (commercial-conveyor-toaster-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,347+ pages, 112 consumer tools, 206 guides x 5 = 1,030 articles!)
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
  if (content.includes("slug: 'commercial-conveyor-toaster-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-pressure-steamer-gasket-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-toaster-modeler',
    isNew: true,
    badge: 'EU 2017/2158 · OSHA · NFPA 96',
    badgeClass: 'bg-orange-600 text-white',
    title: 'Commercial Conveyor Toaster Cr(VI) & Acrylamide Modeler',
    desc: 'Model bare NiCr 80/20 spallation (OSHA PEL 5.0 µg/m³), EU 2017/2158 soft-bread benchmarks (50/100 µg/kg) & crumb-tray pyrolysis.',
    cta: 'Model Toaster Risk',
    ctaClass: 'bg-orange-600 hover:bg-orange-700 text-white'
  },
  {
    slug: 'commercial-pressure-steamer-gasket-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  if ((content.match(/slug: 'commercial-conveyor-toaster-modeler'/g) || []).length === 3) return content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-toaster-modeler',
        isNew: true,
        badge: 'EU 2017/2158 · OSHA · NFPA 96',
        badgeClass: 'bg-orange-600 text-white',
        title: 'Simulador de Tostadora de Cinta Cr(VI) y Acrilamida',
        desc: 'Modele nicromio NiCr 80/20 (PEL 5,0 µg/m³), UE 2017/2158 pan blando (50/100 µg/kg) y pirólisis de migas.',
        cta: 'Modelar Tostadora',
        ctaClass: 'bg-orange-600 hover:bg-orange-700 text-white'
      },
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-toaster-modeler',
        isNew: true,
        badge: 'EU 2017/2158 · OSHA · NFPA 96',
        badgeClass: 'bg-orange-600 text-white',
        title: '商用履带多士炉 Cr(VI) 与丙烯酰胺模拟器',
        desc: '模拟裸露 NiCr 80/20 剥落（PEL 5.0 µg/m³）、欧盟软面包基准（50/100 µg/kg）与托盘热裂解。',
        cta: '模拟多士炉风险',
        ctaClass: 'bg-orange-600 hover:bg-orange-700 text-white'
      },
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-toaster-modeler',
        isNew: true,
        badge: 'EU 2017/2158 · OSHA · NFPA 96',
        badgeClass: 'bg-orange-600 text-white',
        title: '業務用コンベアトースター Cr(VI)・アクリルアミド',
        desc: '露出 NiCr 80/20（PEL 5.0 µg/m³）、EU 2017/2158 基準（50/100 µg/kg）、熱分解を診断。',
        cta: 'トースターを診断',
        ctaClass: 'bg-orange-600 hover:bg-orange-700 text-white'
      },
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',`
    }
  ];

  let out = content;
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
  if (!out.includes("| 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPressureSteamerGasket'",
      "  | 'commercialConveyorToaster'\n  | 'commercialPressureSteamerGasket'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-pressure-steamer-gasket|pressure-steamer-gasket-asme-osha)/.test(toolMatchSlug)) {',
      `if (/(commercial-conveyor-toaster|conveyor-toaster-nichrome-acrylamide)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorToaster';
} else if (/(granitestone-diamond-pro-cpsc-recall-26-377|eu-rasff-2026-10974-iron-migration)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-pressure-steamer-gasket|pressure-steamer-gasket-asme-osha)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorToaster: {')) {
    out = replaceOnce(
      out,
      '  commercialPressureSteamerGasket: {',
      `  commercialConveyorToaster: {
    path: '/tools/commercial-conveyor-toaster-modeler/',
    icon: '🍞',
    title: 'Commercial Conveyor Toaster Cr(VI) & Acrylamide Modeler',
    description: 'Model bare NiCr 80/20 spallation (OSHA PEL 5.0 µg/m³), EU 2017/2158 soft-bread benchmarks (50/100 µg/kg), and NFPA 96 crumb-tray pyrolysis.',
    cta: 'Model Toaster Risk'
  },
  commercialPressureSteamerGasket: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPressureSteamerGasket'",
      "  | 'commercialConveyorToaster'\n  | 'commercialPressureSteamerGasket'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-pressure-steamer-gasket|pressure-steamer-gasket-asme-osha)/.test(toolMatchSlug)) {',
      `if (/(commercial-conveyor-toaster|conveyor-toaster-nichrome-acrylamide)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorToaster';
} else if (/(granitestone-diamond-pro-cpsc-recall-26-377|eu-rasff-2026-10974-iron-migration)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-pressure-steamer-gasket|pressure-steamer-gasket-asme-osha)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorToaster: {')) {
    out = replaceOnce(
      out,
      '  commercialPressureSteamerGasket: {',
      `  commercialConveyorToaster: {
    path: '/tools/commercial-conveyor-toaster-modeler/',
    icon: '🍞',
    title: isEs ? 'Simulador Tostadora de Cinta Cr(VI) y Acrilamida' :
           isPt ? 'Simulador Torradeira de Esteira Cr(VI) e Acrilamida' :
           isZh ? '商用履带多士炉 Cr(VI) 与丙烯酰胺模拟器' :
           '業務用コンベアトースター Cr(VI)・アクリルアミド',
    description: isEs ? 'Modele NiCr 80/20 (PEL 5,0 µg/m³), UE 2017/2158 (50/100 µg/kg) y NFPA 96.' :
                 isPt ? 'Modele NiCr 80/20 (PEL 5,0 µg/m³), UE 2017/2158 (50/100 µg/kg) e NFPA 96.' :
                 isZh ? '模拟 NiCr 80/20 剥落（PEL 5.0 µg/m³）、欧盟软面包基准（50/100 µg/kg）与 NFPA 96。' :
                 'NiCr 80/20剥離（PEL 5.0 µg/m³）、EU 2017/2158（50/100 µg/kg）、NFPA 96を解析。',
    cta: isEs ? 'Modelar Tostadora' : isPt ? 'Modelar Torradeira' : isZh ? '模拟多士炉风险' : 'トースターを診断'
  },
  commercialPressureSteamerGasket: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPressureSteamerGasket'",
      "  | 'commercialConveyorToaster'\n  | 'commercialPressureSteamerGasket'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      'if (/(epdm-vs-silicone-pressure-steamer-gasket|pressure-steamer.*gasket|steamer-door.*gasket|commercial.*steamer.*scald)/.test(toolMatchSlug)) {',
      `if (/(conveyor-toaster|nichrome.*toaster|commercial.*toaster)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorToaster';
} else if (/(epdm-vs-silicone-pressure-steamer-gasket|pressure-steamer.*gasket|steamer-door.*gasket|commercial.*steamer.*scald)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorToaster: {')) {
    out = replaceOnce(
      out,
      '  commercialPressureSteamerGasket: {',
      `  commercialConveyorToaster: {
    path: '/tools/commercial-conveyor-toaster-modeler/',
    icon: '🍞',
    title: 'Commercial Conveyor Toaster Cr(VI) & Acrylamide Modeler',
    description: 'Model bare NiCr 80/20 spallation (OSHA PEL 5.0 µg/m³), EU 2017/2158 soft-bread benchmarks (50/100 µg/kg), and NFPA 96 crumb-tray pyrolysis.',
    cta: 'Model Toaster Risk'
  },
  commercialPressureSteamerGasket: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPressureSteamerGasket'",
      "  | 'commercialConveyorToaster'\n  | 'commercialPressureSteamerGasket'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorToaster'")) {
    out = replaceOnce(
      out,
      'if (/(epdm-vs-silicone-pressure-steamer-gasket|pressure-steamer.*gasket|steamer-door.*gasket|commercial.*steamer.*scald)/.test(toolMatchSlug)) {',
      `if (/(conveyor-toaster|nichrome.*toaster|commercial.*toaster)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorToaster';
} else if (/(epdm-vs-silicone-pressure-steamer-gasket|pressure-steamer.*gasket|steamer-door.*gasket|commercial.*steamer.*scald)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorToaster: {')) {
    out = replaceOnce(
      out,
      '  commercialPressureSteamerGasket: {',
      `  commercialConveyorToaster: {
    path: '/tools/commercial-conveyor-toaster-modeler/',
    icon: '🍞',
    title: isEs ? 'Simulador Tostadora de Cinta Cr(VI) y Acrilamida' :
           isPt ? 'Simulador Torradeira de Esteira Cr(VI) e Acrilamida' :
           isZh ? '商用履带多士炉 Cr(VI) 与丙烯酰胺模拟器' :
           '業務用コンベアトースター Cr(VI)・アクリルアミド',
    description: isEs ? 'Modele NiCr 80/20 (PEL 5,0 µg/m³), UE 2017/2158 (50/100 µg/kg) y NFPA 96.' :
                 isPt ? 'Modele NiCr 80/20 (PEL 5,0 µg/m³), UE 2017/2158 (50/100 µg/kg) e NFPA 96.' :
                 isZh ? '模拟 NiCr 80/20 剥落（PEL 5.0 µg/m³）、欧盟软面包基准（50/100 µg/kg）与 NFPA 96。' :
                 'NiCr 80/20剥離（PEL 5.0 µg/m³）、EU 2017/2158（50/100 µg/kg）、NFPA 96を解析。',
    cta: isEs ? 'Modelar Tostadora' : isPt ? 'Modelar Torradeira' : isZh ? '模拟多士炉风险' : 'トースターを診断'
  },
  commercialPressureSteamerGasket: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-conveyor-toaster-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-pressure-steamer-gasket-modeler/',",
    `  {
    path: '/tools/commercial-conveyor-toaster-modeler/',
    title: 'Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler',
    description: 'Model bare NiCr 80/20 oxide spallation (OSHA PEL 5.0 µg/m³), Maillard acrylamide vs. EU 2017/2158 soft-bread benchmarks (50/100 µg/kg), and NFPA 96 crumb-tray pyrolysis.',
    date: '2026-12-28'
  },
  {
    path: '/tools/commercial-pressure-steamer-gasket-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13332+ static pages**', '**13347+ static pages**')
    .replace('**111 Google-indexed everyday consumer tools**', '**112 Google-indexed everyday consumer tools**')
    .replace('**203 evergreen guides per language** (1,015 localized articles)', '**206 evergreen guides per language** (1,030 localized articles)')
    .replace('All **111 Google-indexed everyday consumer diagnostic tools**', 'All **112 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Pressure Steamer Gasket Failure: ASME Section VIII, Choked Steam Jets & OSHA 1910.212 Guide](https://isitkitchensafe.com/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/):',
      `- [Commercial Conveyor Toaster Safety Guide: EU 2017/2158 (50 µg/kg Soft Bread), OSHA Cr(VI) & NFPA 96](https://isitkitchensafe.com/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/): Corrects wheat soft-bread acrylamide benchmark to 50 µg/kg (100 µg/kg other soft breads; 400 µg/kg = crackers/roast coffee), covers OSHA Cr(VI) PEL 5.0 µg/m³ / AL 2.5 µg/m³, EPA IRIS RfC (0.008/0.1 µg/m³), Calrod/quartz upgrades & 2–4h crumb-tray cleaning.
- [EU RASFF #2026.10974 Iron Migration Alert (143.9 vs 40 mg/kg) & Recycled Pizza Box #2026.11025 Cross-Check](https://isitkitchensafe.com/blog/eu-rasff-2026-10974-iron-migration-metal-food-contact-guide/): Dec 9, 2026 France alert covering metal decorative balls from China (143.9 mg/kg Fe vs. 40 mg/kg EDQM limit across 10 markets), plus BfR XXXVI lead (≤10 µg/L) & Reg. (EU) 2023/1442 phthalate SMLs (DBP 0.12, DEHP 0.6 mg/kg).
- [Granitestone Diamond Pro Blue Sauté Pan Recall (CPSC #26-377): UPC 0-80313-08131-6 Refund Guide](https://isitkitchensafe.com/blog/granitestone-diamond-pro-cpsc-recall-26-377-refund-guide/): Official CPSC Recall #26-377 (Apr 2, 2026: ~740,000 2-piece 10"/11.5" sets, 98 screw-cap ejection reports, full refund via E Mishan & Sons 888-230-6698 or granitestone.com).
- [Commercial Pressure Steamer Gasket Failure: ASME Section VIII, Choked Steam Jets & OSHA 1910.212 Guide](https://isitkitchensafe.com/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-conveyor-toaster-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler](https://isitkitchensafe.com/tools/commercial-pressure-steamer-gasket-modeler/):',
      `- [Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-toaster-modeler/): Model bare NiCr 80/20 spallation (OSHA PEL 5.0 µg/m³), EU 2017/2158 soft-bread benchmarks (50/100 µg/kg), Calrod/quartz upgrades, and NFPA 96 crumb-tray pyrolysis in 5 languages.
- [Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler](https://isitkitchensafe.com/tools/commercial-pressure-steamer-gasket-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13332\+ static pages\*\*/g, '**13347+ static pages**')
    .replace(/\*\*13,332\+ Static Pages\*\*/g, '**13,347+ Static Pages**')
    .replace(/\*\*111 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**112 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(111 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (112 Google-Indexed Tools)')
    .replace(/\*\*111 Home Kitchen Safety\*\* \+ \*\*99 Commercial & Industrial Engineering Lab\*\*/g, '**112 Home Kitchen Safety** + **98 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*111 Home Kitchen Safety\*\* \+ \*\*99 Commercial Engineering\*\*/g, '**112 Home Kitchen Safety** + **98 Commercial Engineering**')
    .replace(/\*\*111 Google-indexed Consumer Utilities\*\*/g, '**112 Google-indexed Consumer Utilities**')
    .replace(/\*\*111 high-utility consumer tools\*\*/g, '**112 high-utility consumer tools**')
    .replace(/\*\*203 evergreen guides × 5 languages = 1,015 localized articles\*\*/g, '**206 evergreen guides × 5 languages = 1,030 localized articles**')
    .replace(/\*\*203 Evergreen Guides × 5 Languages = 1,015 Articles\*\*/g, '**206 Evergreen Guides × 5 Languages = 1,030 Articles**')
    .replace(/\*\*203 Evergreen Multilingual Blog Guides\*\*/g, '**206 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-conveyor-toaster-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler** (`commercial-pressure-steamer-gasket-modeler`)',
      `- **Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler** (\`commercial-conveyor-toaster-modeler\`)
- **Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler** (\`commercial-pressure-steamer-gasket-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 136 elevation & cross-linking complete.');
