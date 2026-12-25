#!/usr/bin/env node
/**
 * Wave 130 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #109 (commercial-rotisserie-creosote-modeler) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-rotisserie-creosote-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-broiler-catalytic-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-rotisserie-creosote-modeler',
    isNew: true,
    badge: 'NFPA 96 · OSHA · EU 2023/915',
    badgeClass: 'bg-amber-600 text-white',
    title: 'Commercial Rotisserie Creosote & Flare-Up Modeler',
    desc: 'Model ceramic burner grease spatter autoignition, exhaust duct creosote deposition vs. 0.078 in (2,000 µm) NFPA 96 trigger, and EU 2023/915 PAH rates.',
    cta: 'Model Rotisserie Risk',
    ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
  },
  {
    slug: 'commercial-conveyor-broiler-catalytic-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-rotisserie-creosote-modeler'/g) || []).length === 3) return out;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-rotisserie-creosote-modeler',
        isNew: true,
        badge: 'NFPA 96 · OSHA · UE 2023/915',
        badgeClass: 'bg-amber-600 text-white',
        title: 'Simulador de Asadores y Creosota',
        desc: 'Modele llamaradas en quemadores cerámicos, creosota frente al umbral 2.000 µm de NFPA 96 y tasas de HAP UE 2023/915.',
        cta: 'Modelar Asador',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-rotisserie-creosote-modeler',
        isNew: true,
        badge: 'NFPA 96 · OSHA · EU 2023/915',
        badgeClass: 'bg-amber-600 text-white',
        title: '商用烤鸡炉油焦与爆燃模拟器',
        desc: '模拟陶瓷燃烧器油脂爆燃、烟道杂酚油沉积（NFPA 96 2,000 µm 红线）与 EU 2023/915 多环芳烃生成速率。',
        cta: '模拟烤鸡炉风险',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-rotisserie-creosote-modeler',
        isNew: true,
        badge: 'NFPA 96 · OSHA · EU 2023/915',
        badgeClass: 'bg-amber-600 text-white',
        title: '業務用ロティサリー油煙モデラー',
        desc: 'セラミックバーナー油脂発火、NFPA 96（2,000 µm）ダクト油煙堆積、EU 2023/915 PAH 生成速度を診断。',
        cta: 'ロティサリーを診断',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-conveyor-broiler-catalytic-modeler',`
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
  if (!out.includes("| 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorBroilerCatalytic'",
      "  | 'commercialRotisserieCreosote'\n  | 'commercialConveyorBroilerCatalytic'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-conveyor-broiler-catalytic|conveyor-broiler-catalytic)/.test(toolMatchSlug)) {',
      `if (/(commercial-rotisserie-creosote|rotisserie-creosote-nfpa-96)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRotisserieCreosote';
} else if (/(nutribullet-600-900-blender-cpsc-recall|gourmia-9-slice-air-fryer-oven-cpsc-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-broiler-catalytic|conveyor-broiler-catalytic)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialRotisserieCreosote: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorBroilerCatalytic: {',
      `  commercialRotisserieCreosote: {
    path: '/tools/commercial-rotisserie-creosote-modeler/',
    icon: '🔥',
    title: 'Commercial Rotisserie Creosote & Flare-Up Modeler',
    description: 'Model ceramic burner grease spatter autoignition, duct creosote vs. 0.078 in (2,000 µm) NFPA 96 trigger, and EU 2023/915 PAH rates.',
    cta: 'Model Rotisserie Risk'
  },
  commercialConveyorBroilerCatalytic: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorBroilerCatalytic'",
      "  | 'commercialRotisserieCreosote'\n  | 'commercialConveyorBroilerCatalytic'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-conveyor-broiler-catalytic|conveyor-broiler-catalytic)/.test(toolMatchSlug)) {',
      `if (/(commercial-rotisserie-creosote|rotisserie-creosote-nfpa-96)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRotisserieCreosote';
} else if (/(nutribullet-600-900-blender-cpsc-recall|gourmia-9-slice-air-fryer-oven-cpsc-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-broiler-catalytic|conveyor-broiler-catalytic)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialRotisserieCreosote: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorBroilerCatalytic: {',
      `  commercialRotisserieCreosote: {
    path: '/tools/commercial-rotisserie-creosote-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador de Asadores y Creosota' :
           isPt ? 'Simulador de Frangueiras e Creosoto' :
           isZh ? '商用烤鸡炉油焦与爆燃模拟器' :
           '業務用ロティサリー油煙モデラー',
    description: isEs ? 'Modele llamaradas cerámicas, umbral 2.000 µm de NFPA 96 y tasas de HAP UE 2023/915.' :
                 isPt ? 'Modele labaredas cerâmicas, gatilho 2.000 µm da NFPA 96 e taxas de HAP UE 2023/915.' :
                 isZh ? '模拟陶瓷燃烧器爆燃、NFPA 96 2,000 µm 烟道油焦红线与 EU 2023/915 PAH 速率。' :
                 'セラミック発火・NFPA 96（2,000 µm）ダクト油煙・EU 2023/915 PAH 生成速度を診断。',
    cta: isEs ? 'Modelar Asador' : isPt ? 'Modelar Frangueira' : isZh ? '模拟烤鸡炉风险' : 'ロティサリーを診断'
  },
  commercialConveyorBroilerCatalytic: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorBroilerCatalytic'",
      "  | 'commercialRotisserieCreosote'\n  | 'commercialConveyorBroilerCatalytic'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      'if (/(catalytic-conveyor-broiler-vs-traditional-chain-broiler|conveyor-broiler.*catalytic|catalytic.*broiler|charbroiler.*catalytic)/.test(toolMatchSlug)) {',
      `if (/(rotisserie.*creosote|rotisserie.*burner|rotisserie.*duct)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRotisserieCreosote';
} else if (/(catalytic-conveyor-broiler-vs-traditional-chain-broiler|conveyor-broiler.*catalytic|catalytic.*broiler|charbroiler.*catalytic)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialRotisserieCreosote: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorBroilerCatalytic: {',
      `  commercialRotisserieCreosote: {
    path: '/tools/commercial-rotisserie-creosote-modeler/',
    icon: '🔥',
    title: 'Commercial Rotisserie Creosote & Flare-Up Modeler',
    description: 'Model ceramic burner grease spatter autoignition, duct creosote vs. 0.078 in (2,000 µm) NFPA 96 trigger, and EU 2023/915 PAH rates.',
    cta: 'Model Rotisserie Risk'
  },
  commercialConveyorBroilerCatalytic: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorBroilerCatalytic'",
      "  | 'commercialRotisserieCreosote'\n  | 'commercialConveyorBroilerCatalytic'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRotisserieCreosote'")) {
    out = replaceOnce(
      out,
      'if (/(catalytic-conveyor-broiler-vs-traditional-chain-broiler|conveyor-broiler.*catalytic|catalytic.*broiler|charbroiler.*catalytic)/.test(toolMatchSlug)) {',
      `if (/(rotisserie.*creosote|rotisserie.*burner|rotisserie.*duct)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRotisserieCreosote';
} else if (/(catalytic-conveyor-broiler-vs-traditional-chain-broiler|conveyor-broiler.*catalytic|catalytic.*broiler|charbroiler.*catalytic)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialRotisserieCreosote: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorBroilerCatalytic: {',
      `  commercialRotisserieCreosote: {
    path: '/tools/commercial-rotisserie-creosote-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador de Asadores y Creosota' :
           isPt ? 'Simulador de Frangueiras e Creosoto' :
           isZh ? '商用烤鸡炉油焦与爆燃模拟器' :
           '業務用ロティサリー油煙モデラー',
    description: isEs ? 'Modele llamaradas cerámicas, umbral 2.000 µm de NFPA 96 y tasas de HAP UE 2023/915.' :
                 isPt ? 'Modele labaredas cerâmicas, gatilho 2.000 µm da NFPA 96 e taxas de HAP UE 2023/915.' :
                 isZh ? '模拟陶瓷燃烧器爆燃、NFPA 96 2,000 µm 烟道油焦红线与 EU 2023/915 PAH 速率。' :
                 'セラミック発火・NFPA 96（2,000 µm）ダクト油煙・EU 2023/915 PAH 生成速度を診断。',
    cta: isEs ? 'Modelar Asador' : isPt ? 'Modelar Frangueira' : isZh ? '模拟烤鸡炉风险' : 'ロティサリーを診断'
  },
  commercialConveyorBroilerCatalytic: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-rotisserie-creosote-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',",
    `  {
    path: '/tools/commercial-rotisserie-creosote-modeler/',
    title: 'Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler',
    description: 'Model ceramic burner grease spatter autoignition, exhaust duct creosote deposition vs. 0.078 in (2,000 µm) NFPA 96 trigger, OSHA/NIOSH/ACGIH limits, and EU 2023/915 PAH ceilings.',
    date: '2026-12-25'
  },
  {
    path: '/tools/commercial-conveyor-broiler-catalytic-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13212+ static pages**', '**13227+ static pages**')
    .replace('**108 Google-indexed everyday consumer tools**', '**109 Google-indexed everyday consumer tools**')
    .replace('**194 evergreen guides per language** (970 localized articles)', '**197 evergreen guides per language** (985 localized articles)')
    .replace('All **108 Google-indexed everyday consumer diagnostic tools**', 'All **109 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-rotisserie-creosote-nfpa-96-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Broiler Catalytic Safety: Pt/Pd Choke, Grease Autoignition & NFPA 96](https://isitkitchensafe.com/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/):',
      `- [Commercial Rotisserie Creosote Safety: NFPA 96 (2024), EU 2023/915 PAHs & OSHA Limits](https://isitkitchensafe.com/blog/commercial-rotisserie-creosote-nfpa-96-safety-guide/): Fire-engineering guide covering NFPA 96 (2024 Table 12.4) schedules, 0.078 in (2,000 µm) duct trigger, 50 µm post-clean limit, EU 2023/915 PAH limits (2.0/12.0 µg/kg vs. 5.0/30.0 µg/kg derogation), FDA Food Code § 4-301.14 & § 4-204.11, and OSHA/NIOSH/ACGIH limits.
- [Nutribullet 600 & 900 Blender Recall (CPSC #27-122): ~31.5M Units & Cup Rim Remedy](https://isitkitchensafe.com/blog/nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide/): Official CPSC Recall #27-122 (Dec 10, 2026) covering ~31.5M U.S. Nutribullet 600W/900W personal blenders (1,350+ reports, 330+ injuries), damaged cup rim over-pressurization, photo-upload free replacement cup remedy, and 1-minute blend rule.
- [Gourmia 9-Slice Air Fryer Oven Recall (CPSC #27-069): Model GTF7530 Door Burn Remedy](https://isitkitchensafe.com/blog/gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide/): Official CPSC Recall #27-069 (Nov 2026) covering ~176,000 Target-exclusive Gourmia GTF7530 ovens (UPC 810002862779, 57 reports, 40 burn injuries) and free mail-in doorstop repair kit.
- [Commercial Conveyor Broiler Catalytic Safety: Pt/Pd Choke, Grease Autoignition & NFPA 96](https://isitkitchensafe.com/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-rotisserie-creosote-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-broiler-catalytic-modeler/):',
      `- [Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler](https://isitkitchensafe.com/tools/commercial-rotisserie-creosote-modeler/): Model ceramic burner grease spatter autoignition, exhaust duct creosote deposition vs. 0.078 in (2,000 µm) NFPA 96 trigger, OSHA/NIOSH/ACGIH limits, and EU 2023/915 PAH ceilings in 5 languages.
- [Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-broiler-catalytic-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13212\+ static pages\*\*/g, '**13227+ static pages**')
    .replace(/\*\*13,212\+ Static Pages\*\*/g, '**13,227+ Static Pages**')
    .replace(/\*\*108 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**109 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(108 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (109 Google-Indexed Tools)')
    .replace(/\*\*108 Home Kitchen Safety\*\* \+ \*\*102 Commercial & Industrial Engineering Lab\*\*/g, '**109 Home Kitchen Safety** + **101 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*108 Home Kitchen Safety\*\* \+ \*\*102 Commercial Engineering\*\*/g, '**109 Home Kitchen Safety** + **101 Commercial Engineering**')
    .replace(/\*\*108 high-utility consumer tools\*\*/g, '**109 high-utility consumer tools**')
    .replace(/\*\*108 Google-indexed Consumer Utilities\*\*/g, '**109 Google-indexed Consumer Utilities**')
    .replace(/\*\*194 evergreen guides × 5 languages = 970 localized articles\*\*/g, '**197 evergreen guides × 5 languages = 985 localized articles**')
    .replace(/\*\*194 Evergreen Multilingual Blog Guides\*\*/g, '**197 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*194 Evergreen Guides × 5 Languages = 970 Articles\*\*/g, '**197 Evergreen Guides × 5 Languages = 985 Articles**');

  if (!out.includes('(`commercial-rotisserie-creosote-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler** (`commercial-conveyor-broiler-catalytic-modeler`)',
      `- **Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler** (\`commercial-rotisserie-creosote-modeler\`)
- **Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler** (\`commercial-conveyor-broiler-catalytic-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 130 elevation & cross-linking complete.');
