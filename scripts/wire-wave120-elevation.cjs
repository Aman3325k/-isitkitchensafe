#!/usr/bin/env node
/**
 * Wave 120 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #104 (commercial-dishwasher-acidic-descaler-modeler) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-dishwasher-acidic-descaler-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-dishwasher-rinse-aid-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-dishwasher-acidic-descaler-modeler',
    isNew: true,
    badge: 'OSHA 1910.1000 · NIOSH · NSF/ANSI 3',
    badgeClass: 'bg-amber-600 text-white',
    title: 'Commercial Dishwasher Acidic Descaler Vapor & Cavitation Modeler',
    desc: 'Model phosphoric and sulfamic acid mist aerosolization, CO₂ pump cavitation, NBR vs. FKM Viton seal embrittlement, and OSHA/NIOSH respiratory thresholds under NSF/ANSI 3.',
    cta: 'Model Descaler Risk',
    ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
  },
  {
    slug: 'commercial-dishwasher-rinse-aid-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: 'Modelador de Abrillantador de Lavavajillas Comercial y Barrera Intestinal',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',
        isNew: true,
        badge: 'OSHA 1910.1000 · NIOSH · NSF/ANSI 3',
        badgeClass: 'bg-amber-600 text-white',
        title: 'Simulador de Descalcificadores Ácidos en Lavavajillas Industriales',
        desc: 'Modele nieblas de ácido fosfórico y sulfámico, cavitación por CO₂, sellos FKM vs. NBR y límites OSHA/NIOSH bajo NSF/ANSI 3.',
        cta: 'Modelar Riesgo',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: 'Modelador de Abrillantador de Lavavajillas Comercial y Barrera Intestinal',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: '商业洗碗机漂洗剂残留与肠屏障损伤评估模型',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',
        isNew: true,
        badge: 'OSHA 1910.1000 · NIOSH · NSF/ANSI 3',
        badgeClass: 'bg-amber-600 text-white',
        title: '商用洗碗机酸性除垢剂蒸汽与泵体气蚀模拟器',
        desc: '模拟磷酸与氨基磺酸酸雾挥发、CO₂ 气蚀、FKM 与 NBR 密封老化，并对标 OSHA/NIOSH 与 NSF/ANSI 3 限值。',
        cta: '模拟除垢风险',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: '商业洗碗机漂洗剂残留与肠屏障损伤评估模型',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: '業務用食洗機リンス剤残留＆腸管バリア破壊モデラー',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-dishwasher-acidic-descaler-modeler',
        isNew: true,
        badge: 'OSHA 1910.1000 · NIOSH · NSF/ANSI 3',
        badgeClass: 'bg-amber-600 text-white',
        title: '業務用食洗機 酸性デスケーラー蒸気＆キャビテーション',
        desc: 'リン酸・スルファミン酸ミスト気散、CO₂キャビテーション、FKM対NBRシール劣化とOSHA/NIOSH基準を解析。',
        cta: 'リスクを診断',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: '業務用食洗機リンス剤残留＆腸管バリア破壊モデラー',`
    }
  ];

  for (const r of replacements) {
    if (!out.includes(r.target)) {
      if ((out.match(/slug: 'commercial-dishwasher-acidic-descaler-modeler'/g) || []).length === 3) {
        return out;
      }
      throw new Error(`Missing anchor in [lang]/tools/index.astro (${r.label})`);
    }
    out = out.replace(r.target, r.replacement);
  }
  return out;
});

// 3. src/pages/blog/[slug].astro
updateFile('src/pages/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherRinseAid'",
      "  | 'commercialDishwasherDescaler'\n  | 'commercialDishwasherRinseAid'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "if (/(rinse-aid-alcohol-ethoxylates|commercial-dishwasher-rinse-aid|alcohol-ethoxylates-gut-barrier)/.test(toolMatchSlug)) {",
      `if (/(commercial-dishwasher-acidic-descaler|dishwasher-acidic-descaler-osha)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherDescaler';
} else if (/(serving-spoon-aluminium-nickel-rasff-2026-7016|ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(rinse-aid-alcohol-ethoxylates|commercial-dishwasher-rinse-aid|alcohol-ethoxylates-gut-barrier)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherDescaler: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherRinseAid: {',
      `  commercialDishwasherDescaler: {
    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',
    icon: '⚗️',
    title: 'Commercial Dishwasher Acidic Descaler & Vapor Modeler',
    description: 'Model phosphoric & sulfamic acid mist aerosolization, CO₂ pump cavitation, NBR vs. FKM seals, and OSHA 29 CFR 1910.1000 limits.',
    cta: 'Model Descaler Safety'
  },
  commercialDishwasherRinseAid: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherRinseAid'",
      "  | 'commercialDishwasherDescaler'\n  | 'commercialDishwasherRinseAid'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "if (/(rinse-aid-alcohol-ethoxylates|commercial-dishwasher-rinse-aid|alcohol-ethoxylates-gut-barrier)/.test(toolMatchSlug)) {",
      `if (/(commercial-dishwasher-acidic-descaler|dishwasher-acidic-descaler-osha)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherDescaler';
} else if (/(serving-spoon-aluminium-nickel-rasff-2026-7016|ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(rinse-aid-alcohol-ethoxylates|commercial-dishwasher-rinse-aid|alcohol-ethoxylates-gut-barrier)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherDescaler: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherRinseAid: {',
      `  commercialDishwasherDescaler: {
    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',
    icon: '⚗️',
    title: isEs ? 'Simulador de Descalcificadores Ácidos en Lavavajillas' :
           isPt ? 'Simulador de Desincrustantes Ácidos em Lava-Louças' :
           isZh ? '商用洗碗机酸性除垢与蒸汽模拟器' :
           '業務用食洗機 酸性デスケーラーモデラー',
    description: isEs ? 'Modele nieblas de ácido fosfórico y sulfámico, cavitación por CO₂, sellos FKM y límites OSHA 1910.1000.' :
                 isPt ? 'Modele névoas de ácido fosfórico e sulfâmico, cavitação por CO₂, selos FKM e limites OSHA 1910.1000.' :
                 isZh ? '模拟磷酸与氨基磺酸酸雾、CO₂ 气蚀、FKM 密封及 OSHA 1910.1000 限值。' :
                 'リン酸・スルファミン酸ミスト、CO₂キャビテーション、FKMシールとOSHA 1910.1000基準を診断。',
    cta: isEs ? 'Modelar Riesgo' : isPt ? 'Modelar Risco' : isZh ? '模拟除垢风险' : 'リスクを診断'
  },
  commercialDishwasherRinseAid: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherRinseAid'",
      "  | 'commercialDishwasherDescaler'\n  | 'commercialDishwasherRinseAid'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "if (/(rinse-aid|alcohol-ethoxylate|dishwasher-surfactant)/.test(toolMatchSlug)) {",
      `if (/(dishwasher-descal|acidic-descaler|phosphoric.*dishwasher)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherDescaler';
} else if (/(rinse-aid|alcohol-ethoxylate|dishwasher-surfactant)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherDescaler: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherRinseAid: {',
      `  commercialDishwasherDescaler: {
    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',
    icon: '⚗️',
    title: 'Commercial Dishwasher Acidic Descaler & Vapor Modeler',
    description: 'Model phosphoric & sulfamic acid mist aerosolization, CO₂ pump cavitation, NBR vs. FKM seals, and OSHA 29 CFR 1910.1000 limits.',
    cta: 'Model Descaler Safety'
  },
  commercialDishwasherRinseAid: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "  | 'commercialDishwasherRinseAid'",
      "  | 'commercialDishwasherDescaler'\n  | 'commercialDishwasherRinseAid'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherDescaler'")) {
    out = replaceOnce(
      out,
      "if (/(rinse-aid|alcohol-ethoxylate|dishwasher-surfactant)/.test(toolMatchSlug)) {",
      `if (/(dishwasher-descal|acidic-descaler|phosphoric.*dishwasher)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherDescaler';
} else if (/(rinse-aid|alcohol-ethoxylate|dishwasher-surfactant)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherDescaler: {')) {
    out = replaceOnce(
      out,
      '  commercialDishwasherRinseAid: {',
      `  commercialDishwasherDescaler: {
    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',
    icon: '⚗️',
    title: isEs ? 'Simulador de Descalcificadores Ácidos en Lavavajillas' :
           isPt ? 'Simulador de Desincrustantes Ácidos em Lava-Louças' :
           isZh ? '商用洗碗机酸性除垢与蒸汽模拟器' :
           '業務用食洗機 酸性デスケーラーモデラー',
    description: isEs ? 'Modele nieblas de ácido fosfórico y sulfámico, cavitación por CO₂, sellos FKM y límites OSHA 1910.1000.' :
                 isPt ? 'Modele névoas de ácido fosfórico e sulfâmico, cavitação por CO₂, selos FKM e limites OSHA 1910.1000.' :
                 isZh ? '模拟磷酸与氨基磺酸酸雾、CO₂ 气蚀、FKM 密封及 OSHA 1910.1000 限值。' :
                 'リン酸・スルファミン酸ミスト、CO₂キャビテーション、FKMシールとOSHA 1910.1000基準を診断。',
    cta: isEs ? 'Modelar Riesgo' : isPt ? 'Modelar Risco' : isZh ? '模拟除垢风险' : 'リスクを診断'
  },
  commercialDishwasherRinseAid: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-dishwasher-acidic-descaler-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',",
    `  {
    path: '/tools/commercial-dishwasher-acidic-descaler-modeler/',
    title: 'Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler',
    description: 'Model phosphoric and sulfamic acid mist aerosolization, CO₂ pump cavitation, NBR vs. FKM Viton seals, and OSHA 29 CFR 1910.1000 / NIOSH / NSF/ANSI 3 limits.',
    date: '2026-12-22'
  },
  {
    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13012+ static pages**', '**13027+ static pages**')
    .replace('**103 Google-indexed everyday consumer tools**', '**104 Google-indexed everyday consumer tools**')
    .replace('**179 evergreen guides per language** (895 localized articles)', '**182 evergreen guides per language** (910 localized articles)')
    .replace('All **103 Google-indexed everyday consumer diagnostic tools**', 'All **104 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Town Food Service Aluminum Saucepan Lead Recall (FDA Dec 2025): SKUs & Commercial Swap Guide](https://isitkitchensafe.com/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/): FDA Dec 12, 2025 recall breakdown for Items 35400–35403 (SKUs 843784003559–843784003580) across 34 U.S. states, Puerto Rico, and Quebec City, with NSF 304 stainless steel swaps.',
      `- [Town Food Service Aluminum Saucepan Lead Recall (FDA Dec 2025): SKUs & Commercial Swap Guide](https://isitkitchensafe.com/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/): FDA Dec 12, 2025 recall breakdown for Items 35400–35403 (SKUs 843784003559–843784003580) across 34 U.S. states, Puerto Rico, and Quebec City, with NSF 304 stainless steel swaps.
- [Commercial Dishwasher Acidic Descaler Safety: OSHA 1910.1000 Vapor Limits, CO₂ Cavitation & NSF/ANSI 3](https://isitkitchensafe.com/blog/commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide/): Engineering guide covering phosphoric acid (1 mg/m³ TWA, NIOSH 3 mg/m³ STEL), hydrogen chloride (5 ppm ceiling, prohibited on 304/316 steel), sulfamic acid SDS mist hygiene, FKM vs. NBR seals, and keeping tank heaters off (50°C–55°C).
- [Serving Spoon & BBQ Plate Metal Migration: EU RASFF 2026.7016 & 2026.3907 (EDQM 2024 SRL Guide)](https://isitkitchensafe.com/blog/serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide/): Breakdown of Slovakia's Aug 2026 alert 2026.7016 (aluminium & nickel in serving spoons) and Belgium's May 2026 alert 2026.3907 (aluminium BBQ plates), plus EDQM 2nd Ed. (2024) / CM/Res(2020)9 SRLs (Al 5, Ni 0.14, Cr(III) 1, Mn 0.55 mg/kg).
- [Ceramic Baking Dish Arsenic, Lead & Aluminium Alert: EU RASFF 2026.6556 & 84/500/EEC Guide](https://isitkitchensafe.com/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/): Analysis of Germany's July 23, 2026 notification 2026.6556 involving Portuguese ceramic baking dishes distributed via the Netherlands, plus EU Directive 84/500/EEC & (EC) No 1935/2004 compliance.`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-dishwasher-acidic-descaler-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler](https://isitkitchensafe.com/tools/commercial-dishwasher-rinse-aid-modeler/):',
      `- [Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler](https://isitkitchensafe.com/tools/commercial-dishwasher-acidic-descaler-modeler/): Model phosphoric and sulfamic acid mist aerosolization, CO₂ pump cavitation, NBR vs. FKM Viton seals, and OSHA 29 CFR 1910.1000 / NIOSH / NSF/ANSI 3 limits in 5 languages.
- [Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler](https://isitkitchensafe.com/tools/commercial-dishwasher-rinse-aid-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13012\+ static pages\*\*/g, '**13027+ static pages**')
    .replace(/\*\*13,012\+ Static Pages\*\*/g, '**13,027+ Static Pages**')
    .replace(/\*\*103 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**104 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(103 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (104 Google-Indexed Tools)')
    .replace(/\*\*103 Home Kitchen Safety\*\* \+ \*\*107 Commercial & Industrial Engineering Lab\*\*/g, '**104 Home Kitchen Safety** + **106 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*103 Home Kitchen Safety\*\* \+ \*\*107 Commercial Engineering\*\*/g, '**104 Home Kitchen Safety** + **106 Commercial Engineering**')
    .replace(/\*\*103 high-utility consumer tools\*\*/g, '**104 high-utility consumer tools**')
    .replace(/\*\*103 Google-indexed Consumer Utilities\*\*/g, '**104 Google-indexed Consumer Utilities**')
    .replace(/\*\*179 evergreen guides × 5 languages = 895 localized articles\*\*/g, '**182 evergreen guides × 5 languages = 910 localized articles**')
    .replace(/\*\*179 Evergreen Multilingual Blog Guides\*\*/g, '**182 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*179 Evergreen Guides × 5 Languages = 895 Articles\*\*/g, '**182 Evergreen Guides × 5 Languages = 910 Articles**');

  if (!out.includes('(`commercial-dishwasher-acidic-descaler-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler** (`commercial-dishwasher-rinse-aid-modeler`)',
      `- **Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler** (\`commercial-dishwasher-acidic-descaler-modeler\`)
- **Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler** (\`commercial-dishwasher-rinse-aid-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 120 elevation & cross-linking complete.');
