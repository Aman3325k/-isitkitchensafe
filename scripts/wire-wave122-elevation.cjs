#!/usr/bin/env node
/**
 * Wave 122 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #105 (commercial-charbroiler-pah-modeler) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-charbroiler-pah-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-dishwasher-acidic-descaler-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-charbroiler-pah-modeler',
    isNew: true,
    badge: 'NFPA 96 · OSHA PEL · EU 2023/915',
    badgeClass: 'bg-rose-600 text-white',
    title: 'Commercial Charbroiler Flare-Up & PAH Emission Modeler',
    desc: 'Model open gas charbroiler grease flare-ups, convective plume capture, benzo[a]pyrene adsorption (EU 2023/915), and OSHA 0.20 / NIOSH 0.10 mg/m³ smoke limits.',
    cta: 'Model PAH Exposure',
    ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
  },
  {
    slug: 'commercial-dishwasher-acidic-descaler-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-charbroiler-pah-modeler'/g) || []).length === 3) return out;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-charbroiler-pah-modeler',
        isNew: true,
        badge: 'NFPA 96 · OSHA PEL · UE 2023/915',
        badgeClass: 'bg-rose-600 text-white',
        title: 'Simulador de HAP y Llamaradas en Parrillas Comerciales',
        desc: 'Modele llamaradas de grasa, captura de penachos, benzo[a]pireno (UE 2023/915) y límites OSHA 0,20 / NIOSH 0,10 mg/m³.',
        cta: 'Modelar HAP',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-charbroiler-pah-modeler',
        isNew: true,
        badge: 'NFPA 96 · OSHA PEL · 欧盟 2023/915',
        badgeClass: 'bg-rose-600 text-white',
        title: '商用炙烤炉油脂爆燃与 PAH 释放模拟器',
        desc: '模拟油脂滴落爆燃、热烟羽捕集率、苯并[a]芘吸附（欧盟 2023/915）及 OSHA 0.20 / NIOSH 0.10 mg/m³ 限值。',
        cta: '模拟 PAH 风险',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-charbroiler-pah-modeler',
        isNew: true,
        badge: 'NFPA 96 · OSHA PEL · EU 2023/915',
        badgeClass: 'bg-rose-600 text-white',
        title: '業務用チャーブロイラー PAH 放散モデラー',
        desc: '脂火災フレアアップ、熱プルーム捕集、ベンゾ[a]ピレン吸着（EU 2023/915）とOSHA/NIOSH基準を解析。',
        cta: 'PAHを診断',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',`
    }
  ];

  // Replace sequentially (first = es, second = zh-cn, third = ja)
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
  if (!out.includes("| 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherDescaler'",
      "  | 'commercialCharbroilerPah'\n  | 'commercialDishwasherDescaler'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "if (/(commercial-dishwasher-acidic-descaler|dishwasher-acidic-descaler-osha)/.test(toolMatchSlug)) {",
      `if (/(commercial-charbroiler-pah-nfpa-96|charbroiler-pah)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCharbroilerPah';
} else if (/(nexgrill-cuisinart-wire-grill-brush-cpsc-recall|sonex-silver-horse-chef-brand-fda-lead)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-dishwasher-acidic-descaler|dishwasher-acidic-descaler-osha)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialCharbroilerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherDescaler: {',
      `  commercialCharbroilerPah: {
    path: '/tools/commercial-charbroiler-pah-modeler/',
    icon: '🔥',
    title: 'Commercial Charbroiler Flare-Up & PAH Emission Modeler',
    description: 'Model grease flare-ups, convective plume capture, benzo[a]pyrene (EU 2023/915), and OSHA 0.20 / NIOSH 0.10 mg/m³ smoke limits.',
    cta: 'Model PAH Exposure'
  },
  commercialDishwasherDescaler: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherDescaler'",
      "  | 'commercialCharbroilerPah'\n  | 'commercialDishwasherDescaler'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "if (/(commercial-dishwasher-acidic-descaler|dishwasher-acidic-descaler-osha)/.test(toolMatchSlug)) {",
      `if (/(commercial-charbroiler-pah-nfpa-96|charbroiler-pah)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCharbroilerPah';
} else if (/(nexgrill-cuisinart-wire-grill-brush-cpsc-recall|sonex-silver-horse-chef-brand-fda-lead)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-dishwasher-acidic-descaler|dishwasher-acidic-descaler-osha)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialCharbroilerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherDescaler: {',
      `  commercialCharbroilerPah: {
    path: '/tools/commercial-charbroiler-pah-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador de HAP en Parrillas Comerciales' :
           isPt ? 'Simulador de HAP em Charbroilers' :
           isZh ? '商用炙烤炉 PAH 释放模拟器' :
           'チャーブロイラー PAH 放散モデラー',
    description: isEs ? 'Modele llamaradas, captura de penachos, benzo[a]pireno (UE 2023/915) y límites OSHA/NIOSH.' :
                 isPt ? 'Modele labaredas, captura de plumas, benzo[a]pireno (UE 2023/915) e limites OSHA/NIOSH.' :
                 isZh ? '模拟油脂爆燃、烟羽捕集、苯并[a]芘（欧盟 2023/915）及 OSHA/NIOSH 限值。' :
                 '脂火災、熱プルーム捕集、ベンゾ[a]ピレン（EU 2023/915）、OSHA/NIOSH基準を診断。',
    cta: isEs ? 'Modelar HAP' : isPt ? 'Modelar HAP' : isZh ? '模拟 PAH 风险' : 'PAHを診断'
  },
  commercialDishwasherDescaler: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherDescaler'",
      "  | 'commercialCharbroilerPah'\n  | 'commercialDishwasherDescaler'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "if (/(dishwasher-descal|acidic-descaler|phosphoric.*dishwasher)/.test(toolMatchSlug)) {",
      `if (/(charbroiler|bbq-plate.*grill|grill-tray)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCharbroilerPah';
} else if (/(dishwasher-descal|acidic-descaler|phosphoric.*dishwasher)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialCharbroilerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherDescaler: {',
      `  commercialCharbroilerPah: {
    path: '/tools/commercial-charbroiler-pah-modeler/',
    icon: '🔥',
    title: 'Commercial Charbroiler Flare-Up & PAH Emission Modeler',
    description: 'Model grease flare-ups, convective plume capture, benzo[a]pyrene (EU 2023/915), and OSHA 0.20 / NIOSH 0.10 mg/m³ smoke limits.',
    cta: 'Model PAH Exposure'
  },
  commercialDishwasherDescaler: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherDescaler'",
      "  | 'commercialCharbroilerPah'\n  | 'commercialDishwasherDescaler'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCharbroilerPah'")) {
    out = replaceOnce(
      out,
      "if (/(dishwasher-descal|acidic-descaler|phosphoric.*dishwasher)/.test(toolMatchSlug)) {",
      `if (/(charbroiler|bbq-plate.*grill|grill-tray)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCharbroilerPah';
} else if (/(dishwasher-descal|acidic-descaler|phosphoric.*dishwasher)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialCharbroilerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherDescaler: {',
      `  commercialCharbroilerPah: {
    path: '/tools/commercial-charbroiler-pah-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador de HAP en Parrillas Comerciales' :
           isPt ? 'Simulador de HAP em Charbroilers' :
           isZh ? '商用炙烤炉 PAH 释放模拟器' :
           'チャーブロイラー PAH 放散モデラー',
    description: isEs ? 'Modele llamaradas, captura de penachos, benzo[a]pireno (UE 2023/915) y límites OSHA/NIOSH.' :
                 isPt ? 'Modele labaredas, captura de plumas, benzo[a]pireno (UE 2023/915) e limites OSHA/NIOSH.' :
                 isZh ? '模拟油脂爆燃、烟羽捕集、苯并[a]芘（欧盟 2023/915）及 OSHA/NIOSH 限值。' :
                 '脂火災、熱プルーム捕集、ベンゾ[a]ピレン（EU 2023/915）、OSHA/NIOSH基準を診断。',
    cta: isEs ? 'Modelar HAP' : isPt ? 'Modelar HAP' : isZh ? '模拟 PAH 风险' : 'PAHを診断'
  },
  commercialDishwasherDescaler: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-charbroiler-pah-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',",
    `  {
    path: '/tools/commercial-charbroiler-pah-modeler/',
    title: 'Commercial Charbroiler Radiant Heat Flare-Up & PAH Emission Modeler',
    description: 'Model open gas charbroiler grease flare-ups, convective plume velocity, benzo[a]pyrene adsorption (EU 2023/915), NFPA 96 CFM capture, and OSHA 0.20 / NIOSH 0.10 mg/m³ limits.',
    date: '2026-12-22'
  },
  {
    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13052+ static pages**', '**13067+ static pages**')
    .replace('**104 Google-indexed everyday consumer tools**', '**105 Google-indexed everyday consumer tools**')
    .replace('**182 evergreen guides per language** (910 localized articles)', '**185 evergreen guides per language** (925 localized articles)')
    .replace('All **104 Google-indexed everyday consumer diagnostic tools**', 'All **105 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-charbroiler-pah-nfpa-96-osha-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Ceramic Baking Dish Arsenic, Lead & Aluminium Alert: EU RASFF 2026.6556 & 84/500/EEC Guide](https://isitkitchensafe.com/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/):',
      `- [Commercial Charbroiler PAH Safety: NFPA 96 Ventilation, OSHA 0.20 mg/m³ PEL & EU 2023/915 BaP Limits](https://isitkitchensafe.com/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/): Combustion safety guide covering lipid pyrolysis, Regulation (EU) 2023/915 (2.0/12.0 smoked vs. 5.0/30.0 grilled), OSHA 0.20 / NIOSH 0.10 mg/m³, NFPA 96 400–500+ CFM/ft hoods, and water-spray ban.
- [Nexgrill & Cuisinart Wire Grill Brush Recall (CPSC #26-339, #26-601 & #26-717): 13.8M Units & Safe Swaps](https://isitkitchensafe.com/blog/nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide/): Complete model list covering 10.2M Nexgrill (#26-339; 5 ingestions) and 3.6M Cuisinart/Conair (#26-601, #26-717; 3 ingestions) wire-bristle grill brushes plus bristle-free alternatives.
- [Sonex, Silver Horse, Chef Brand & IKM Lead Cookware Recalls (FDA 2025–2026): Full SKU Checklist](https://isitkitchensafe.com/blog/sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide/): FDA lead-leaching brand-by-brand recall list including IKM (UPC 7023672411878), Silver Horse (Caldero 28, Degda 24/20, Mathar Kadai 26), Sonex, and Chef Brand 24-cm milk pans.
- [Ceramic Baking Dish Arsenic, Lead & Aluminium Alert: EU RASFF 2026.6556 & 84/500/EEC Guide](https://isitkitchensafe.com/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-charbroiler-pah-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler](https://isitkitchensafe.com/tools/commercial-dishwasher-acidic-descaler-modeler/):',
      `- [Commercial Charbroiler Radiant Heat Flare-Up & PAH Emission Modeler](https://isitkitchensafe.com/tools/commercial-charbroiler-pah-modeler/): Model open gas charbroiler grease flare-ups, convective plume capture, benzo[a]pyrene adsorption (EU 2023/915), NFPA 96 CFM capture, and OSHA 0.20 / NIOSH 0.10 mg/m³ smoke limits in 5 languages.
- [Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler](https://isitkitchensafe.com/tools/commercial-dishwasher-acidic-descaler-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13052\+ static pages\*\*/g, '**13067+ static pages**')
    .replace(/\*\*13,052\+ Static Pages\*\*/g, '**13,067+ Static Pages**')
    .replace(/\*\*104 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**105 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(104 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (105 Google-Indexed Tools)')
    .replace(/\*\*104 Home Kitchen Safety\*\* \+ \*\*106 Commercial & Industrial Engineering Lab\*\*/g, '**105 Home Kitchen Safety** + **105 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*104 Home Kitchen Safety\*\* \+ \*\*106 Commercial Engineering\*\*/g, '**105 Home Kitchen Safety** + **105 Commercial Engineering**')
    .replace(/\*\*104 high-utility consumer tools\*\*/g, '**105 high-utility consumer tools**')
    .replace(/\*\*104 Google-indexed Consumer Utilities\*\*/g, '**105 Google-indexed Consumer Utilities**')
    .replace(/\*\*182 evergreen guides × 5 languages = 910 localized articles\*\*/g, '**185 evergreen guides × 5 languages = 925 localized articles**')
    .replace(/\*\*182 Evergreen Multilingual Blog Guides\*\*/g, '**185 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*182 Evergreen Guides × 5 Languages = 910 Articles\*\*/g, '**185 Evergreen Guides × 5 Languages = 925 Articles**')
    .replace('**313 High-Intent Brand & Material Comparisons** (`/compare/`, **313 comparisons × 5 languages = 1,565 localized pages**)', '**318 High-Intent Brand & Material Comparisons** (`/compare/`, **318 comparisons × 5 languages = 1,590 localized pages**)');

  if (!out.includes('(`commercial-charbroiler-pah-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler** (`commercial-dishwasher-acidic-descaler-modeler`)',
      `- **Commercial Charbroiler Radiant Heat Flare-Up & Polycyclic Aromatic Hydrocarbon (PAH) Emission Modeler** (\`commercial-charbroiler-pah-modeler\`)
- **Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler** (\`commercial-dishwasher-acidic-descaler-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 122 elevation & cross-linking complete.');
