#!/usr/bin/env node
/**
 * Wave 118 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #103 (commercial-dishwasher-rinse-aid-modeler) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-dishwasher-rinse-aid-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-cookware-nsf-inspector',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-dishwasher-rinse-aid-modeler',
    isNew: true,
    badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
    badgeClass: 'bg-rose-600 text-white',
    title: 'Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler',
    desc: 'Model alcohol ethoxylate surfactant carryover against Ogulur et al. (2023, JACI 151(2):469–484) organoid thresholds (1:20,000–1:40,000), claudin-1/ZO-1 tight junction stress, and TEER loss across dishware substrates.',
    cta: 'Model Rinse-Aid Exposure',
    ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
  },
  {
    slug: 'commercial-cookware-nsf-inspector',`,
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
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2 y 51 · FDA § 4-101.11',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: 'Modelador de Abrillantador de Lavavajillas Comercial y Barrera Intestinal',
        desc: 'Modele residuos de etoxilados de alcohol frente a Ogulur et al. (2023, JACI), diluciones de 1:20.000–1:40.000, claudina-1/ZO-1 y caída de TEER por material y perfil clínico.',
        cta: 'Simular Exposición',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2 y 51 · FDA § 4-101.11',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2 & 51 · FDA § 4-101.11',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: '商业洗碗机漂洗剂残留与肠屏障损伤评估模型',
        desc: '对标 Ogulur 等（2023，JACI）1:20,000–1:40,000 类器官阈值，量化脂肪醇聚氧乙烯醚残留、Claudin-1/ZO-1 紧密连接应激与 TEER 衰减。',
        cta: '评估漂洗剂残留',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2 & 51 · FDA § 4-101.11',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2・51 · FDA § 4-101.11',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-dishwasher-rinse-aid-modeler',
        isNew: true,
        badge: 'JACI 2023 · PMID: 36464527 · NSF/ANSI 3',
        badgeClass: 'bg-rose-600 text-white',
        title: '業務用食洗機リンス剤残留＆腸管バリア破壊モデラー',
        desc: 'Ogulur ら（2023年・JACI）の 1:20,000〜1:40,000 オルガノイド閾値に基づき、アルコールエトキシレート残留・Claudin-1/ZO-1・TEER 低下を診断。',
        cta: '残留リスクを診断',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2・51 · FDA § 4-101.11',`
    }
  ];

  for (const r of replacements) {
    if (!out.includes(r.target)) {
      if ((out.match(/slug: 'commercial-dishwasher-rinse-aid-modeler'/g) || []).length === 3) {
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
  if (!out.includes("| 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCookwareNsf'",
      "  | 'commercialDishwasherRinseAid'\n  | 'commercialCookwareNsf'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "if (/(nsf-2-51-fda-food-code|commercial-cookware-nsf)/.test(toolMatchSlug)) {",
      `if (/(rinse-aid-alcohol-ethoxylates|commercial-dishwasher-rinse-aid|alcohol-ethoxylates-gut-barrier)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherRinseAid';
} else if (/(ceramic-plates-lead-cadmium-rasff-2026-6316|town-food-service-aluminum-saucepan-lead-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(nsf-2-51-fda-food-code|commercial-cookware-nsf)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherRinseAid: {')) {
    out = replaceOnce(
      out,
      '  commercialCookwareNsf: {',
      `  commercialDishwasherRinseAid: {
    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',
    icon: '🧫',
    title: 'Commercial Dishwasher Rinse Aid & Gut Barrier Modeler',
    description: 'Model alcohol ethoxylate surfactant carryover against Ogulur et al. (2023, JACI / PMID: 36464527) organoid thresholds, tight junctions, and TEER loss.',
    cta: 'Model Rinse-Aid Exposure'
  },
  commercialCookwareNsf: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCookwareNsf'",
      "  | 'commercialDishwasherRinseAid'\n  | 'commercialCookwareNsf'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "if (/(nsf-2-51-fda-food-code|commercial-cookware-nsf)/.test(toolMatchSlug)) {",
      `if (/(rinse-aid-alcohol-ethoxylates|commercial-dishwasher-rinse-aid|alcohol-ethoxylates-gut-barrier)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherRinseAid';
} else if (/(ceramic-plates-lead-cadmium-rasff-2026-6316|town-food-service-aluminum-saucepan-lead-recall)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(nsf-2-51-fda-food-code|commercial-cookware-nsf)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherRinseAid: {')) {
    out = replaceOnce(
      out,
      '  commercialCookwareNsf: {',
      `  commercialDishwasherRinseAid: {
    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',
    icon: '🧫',
    title: isEs ? 'Modelador de Abrillantador Comercial y Barrera Intestinal' :
           isPt ? 'Modelador de Secante Comercial e Barreira Intestinal' :
           isZh ? '商业洗碗机漂洗剂残留与肠屏障评估模型' :
           '業務用食洗機リンス剤残留＆腸管バリア破壊モデラー',
    description: isEs ? 'Modele residuos de etoxilados de alcohol frente a JACI 2023 (PMID: 36464527), claudina-1/ZO-1 y pérdida TEER.' :
                 isPt ? 'Modele resíduos de etoxilados de álcool conforme JACI 2023 (PMID: 36464527), claudina-1/ZO-1 e perda TEER.' :
                 isZh ? '对标 JACI 2023 (PMID: 36464527) 测算醇醚表面活性剂残留、Claudin-1/ZO-1 应激与 TEER 衰减。' :
                 'JACI 2023（PMID: 36464527）に基づきアルコールエトキシレート残留・Claudin-1/ZO-1・TEER低下を算出します。',
    cta: isEs ? 'Simular Exposición' : isPt ? 'Simular Exposição' : isZh ? '评估漂洗剂残留' : '残留リスクを診断'
  },
  commercialCookwareNsf: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCookwareNsf'",
      "  | 'commercialDishwasherRinseAid'\n  | 'commercialCookwareNsf'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "if (/(nsf-2|nsf-51|commercial-cookware-nsf|food-code-sanitation|hdpe-vs-hard-maple-commercial-cutting-board|commercial-high-temp-vs-chemical-sanitizing-dishwasher|polycarbonate-vs-stainless-steel-hotel-pan)/.test(toolMatchSlug)) {",
      `if (/(rinse-aid|alcohol-ethoxylate|dishwasher-surfactant)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherRinseAid';
} else if (/(nsf-2|nsf-51|commercial-cookware-nsf|food-code-sanitation|hdpe-vs-hard-maple-commercial-cutting-board|commercial-high-temp-vs-chemical-sanitizing-dishwasher|polycarbonate-vs-stainless-steel-hotel-pan)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherRinseAid: {')) {
    out = replaceOnce(
      out,
      '  commercialCookwareNsf: {',
      `  commercialDishwasherRinseAid: {
    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',
    icon: '🧫',
    title: 'Commercial Dishwasher Rinse Aid & Gut Barrier Modeler',
    description: 'Model alcohol ethoxylate surfactant carryover against Ogulur et al. (2023, JACI / PMID: 36464527) organoid thresholds, tight junctions, and TEER loss.',
    cta: 'Model Rinse-Aid Exposure'
  },
  commercialCookwareNsf: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "  | 'commercialCookwareNsf'",
      "  | 'commercialDishwasherRinseAid'\n  | 'commercialCookwareNsf'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialDishwasherRinseAid'")) {
    out = replaceOnce(
      out,
      "if (/(nsf-2|nsf-51|commercial-cookware-nsf|food-code-sanitation|hdpe-vs-hard-maple-commercial-cutting-board|commercial-high-temp-vs-chemical-sanitizing-dishwasher|polycarbonate-vs-stainless-steel-hotel-pan)/.test(toolMatchSlug)) {",
      `if (/(rinse-aid|alcohol-ethoxylate|dishwasher-surfactant)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialDishwasherRinseAid';
} else if (/(nsf-2|nsf-51|commercial-cookware-nsf|food-code-sanitation|hdpe-vs-hard-maple-commercial-cutting-board|commercial-high-temp-vs-chemical-sanitizing-dishwasher|polycarbonate-vs-stainless-steel-hotel-pan)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialDishwasherRinseAid: {')) {
    out = replaceOnce(
      out,
      '  commercialCookwareNsf: {',
      `  commercialDishwasherRinseAid: {
    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',
    icon: '🧫',
    title: isEs ? 'Modelador de Abrillantador Comercial y Barrera Intestinal' :
           isPt ? 'Modelador de Secante Comercial e Barreira Intestinal' :
           isZh ? '商业洗碗机漂洗剂残留与肠屏障评估模型' :
           '業務用食洗機リンス剤残留＆腸管バリア破壊モデラー',
    description: isEs ? 'Modele residuos de etoxilados de alcohol frente a JACI 2023 (PMID: 36464527), claudina-1/ZO-1 y pérdida TEER.' :
                 isPt ? 'Modele resíduos de etoxilados de álcool conforme JACI 2023 (PMID: 36464527), claudina-1/ZO-1 e perda TEER.' :
                 isZh ? '对标 JACI 2023 (PMID: 36464527) 测算醇醚表面活性剂残留、Claudin-1/ZO-1 应激与 TEER 衰减。' :
                 'JACI 2023（PMID: 36464527）に基づきアルコールエトキシレート残留・Claudin-1/ZO-1・TEER低下を算出します。',
    cta: isEs ? 'Simular Exposición' : isPt ? 'Simular Exposição' : isZh ? '评估漂洗剂残留' : '残留リスクを診断'
  },
  commercialCookwareNsf: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-dishwasher-rinse-aid-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-cookware-nsf-inspector/',",
    `  {
    path: '/tools/commercial-dishwasher-rinse-aid-modeler/',
    title: 'Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler',
    description: 'Model alcohol ethoxylate surfactant carryover against Ogulur et al. (2023, JACI / PMID: 36464527) organoid thresholds, claudin-1/ZO-1 tight junctions, and TEER loss across dishware materials.',
    date: '2026-12-19'
  },
  {
    path: '/tools/commercial-cookware-nsf-inspector/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**12972+ static pages**', '**12987+ static pages**')
    .replace('**102 Google-indexed everyday consumer tools**', '**103 Google-indexed everyday consumer tools**')
    .replace('**176 evergreen guides per language** (880 localized articles)', '**179 evergreen guides per language** (895 localized articles)')
    .replace('All **102 Google-indexed everyday consumer diagnostic tools**', 'All **103 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide')) {
    out = replaceOnce(
      out,
      '- [Nylon Spatula MDA Migration (RASFF 2026.10256) & Polypropylene Plates (2026.3522): 2026 EU Rules](https://isitkitchensafe.com/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/): Covers France\'s Nov 2026 RASFF alert 2026.10256 (4,4\'-methylenedianiline from a nylon spatula, 0.01 mg/kg PAA limit), Italy\'s Apr 2026 border rejection 2026.3522 (PP plates), Reg. (EU) 2026/245 (6 new substances in 10/2011), and BPA corrigendum 2026/250.',
      `- [Nylon Spatula MDA Migration (RASFF 2026.10256) & Polypropylene Plates (2026.3522): 2026 EU Rules](https://isitkitchensafe.com/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/): Covers France's Nov 2026 RASFF alert 2026.10256 (4,4'-methylenedianiline from a nylon spatula, 0.01 mg/kg PAA limit), Italy's Apr 2026 border rejection 2026.3522 (PP plates), Reg. (EU) 2026/245 (6 new substances in 10/2011), and BPA corrigendum 2026/250.
- [Commercial Dishwasher Rinse Aid, Alcohol Ethoxylates & Gut Barrier Safety Guide (JACI 2023)](https://isitkitchensafe.com/blog/commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide/): Evidence-based review of Ogulur et al. (2023, JACI 151(2):469–484, PMID: 36464527) on 1:20,000–1:40,000 alcohol ethoxylate organoid disruption, NSF/ANSI 3 rapid warewashing, FDA 21 CFR § 178.1010, and EU Regulation (EC) No 648/2004.
- [Ceramic Plates Lead & Cadmium Alerts: EU RASFF 2026.6316 & 2026.4680 (84/500/EEC Guide)](https://isitkitchensafe.com/blog/ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide/): Analysis of Germany's July 2026 cadmium alert (2026.6316) and Poland's serious-risk lead & cadmium alert (2026.4680, 11+ EU states) alongside Directive 84/500/EEC & 2005/31/EC limits.
- [Town Food Service Aluminum Saucepan Lead Recall (FDA Dec 2025): SKUs & Commercial Swap Guide](https://isitkitchensafe.com/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/): FDA Dec 12, 2025 recall breakdown for Items 35400–35403 (SKUs 843784003559–843784003580) across 34 U.S. states, Puerto Rico, and Quebec City, with NSF 304 stainless steel swaps.`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-dishwasher-rinse-aid-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector](https://isitkitchensafe.com/tools/commercial-cookware-nsf-inspector/):',
      `- [Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler](https://isitkitchensafe.com/tools/commercial-dishwasher-rinse-aid-modeler/): Model alcohol ethoxylate surfactant carryover against Ogulur et al. (2023, JACI 151(2):469–484, PMID: 36464527) organoid thresholds, claudin-1/ZO-1 tight junction stress, and TEER loss across dishware materials in 5 languages.
- [Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector](https://isitkitchensafe.com/tools/commercial-cookware-nsf-inspector/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*12972\+ static pages\*\*/g, '**12987+ static pages**')
    .replace(/\*\*12,972\+ Static Pages\*\*/g, '**12,987+ Static Pages**')
    .replace(/\*\*102 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**103 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(102 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (103 Google-Indexed Tools)')
    .replace(/\*\*102 Home Kitchen Safety\*\* \+ \*\*108 Commercial & Industrial Engineering Lab\*\*/g, '**103 Home Kitchen Safety** + **107 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*102 Home Kitchen Safety\*\* \+ \*\*108 Commercial Engineering\*\*/g, '**103 Home Kitchen Safety** + **107 Commercial Engineering**')
    .replace(/\*\*102 high-utility consumer tools\*\*/g, '**103 high-utility consumer tools**')
    .replace(/\*\*102 Google-indexed Consumer Utilities\*\*/g, '**103 Google-indexed Consumer Utilities**')
    .replace(/\*\*176 evergreen guides × 5 languages = 880 localized articles\*\*/g, '**179 evergreen guides × 5 languages = 895 localized articles**')
    .replace(/\*\*176 Evergreen Multilingual Blog Guides\*\*/g, '**179 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*176 Evergreen Guides × 5 Languages = 880 Articles\*\*/g, '**179 Evergreen Guides × 5 Languages = 895 Articles**')
    .replace(/\*\*303 Comparisons × 5 Languages = 1,515 Pages\*\*/g, '**308 Comparisons × 5 Languages = 1,540 Pages**');

  if (!out.includes('(`commercial-dishwasher-rinse-aid-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector** (`commercial-cookware-nsf-inspector`)',
      `- **Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler** (\`commercial-dishwasher-rinse-aid-modeler\`)
- **Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector** (\`commercial-cookware-nsf-inspector\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 118 elevation & cross-linking complete.');
