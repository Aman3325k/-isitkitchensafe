#!/usr/bin/env node
/**
 * Wave 132 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #110 (commercial-conveyor-smoker-pah-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,267+ pages, 110 consumer tools, 200 guides × 5 = 1,000 articles!)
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
  let out = content;
  if (!out.includes("slug: 'commercial-conveyor-smoker-pah-modeler'")) {
    out = replaceOnce(
      out,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-rotisserie-creosote-modeler',`,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-smoker-pah-modeler',
    isNew: true,
    badge: 'EU 2023/915 · NFPA 96 · OSHA',
    badgeClass: 'bg-rose-600 text-white',
    title: 'Commercial Conveyor Smoker PAH & Creosote Modeler',
    desc: 'Model hardwood pellet HACA pyrolysis, BaP & PAH4 ceilings (EU 2023/915), NFPA 96 (2024 Ch. 15 / Table 12.4) creosote, and OSHA/NIOSH CTPV limits.',
    cta: 'Model Smoker PAH Risk',
    ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
  },
  {
    slug: 'commercial-rotisserie-creosote-modeler',`,
      'src/pages/tools/index.astro'
    );
  }
  out = out.replace(
    '<span class="text-muted">NFPA 96 Ch 14:</span>',
    '<span class="text-muted">NFPA 96 (2024) Ch. 15:</span>'
  );
  return out;
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-conveyor-smoker-pah-modeler'/g) || []).length === 3) return out;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-rotisserie-creosote-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',
        isNew: true,
        badge: 'UE 2023/915 · NFPA 96 · OSHA',
        badgeClass: 'bg-rose-600 text-white',
        title: 'Simulador HAP de Ahumadores Continuos',
        desc: 'Modele pirólisis de pellets HACA, límites BaP/PAH4 (UE 2023/915), creosota NFPA 96 (2024 Cap. 15 / Tabla 12.4) y CTPV.',
        cta: 'Modelar Ahumador',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-rotisserie-creosote-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-rotisserie-creosote-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',
        isNew: true,
        badge: 'EU 2023/915 · NFPA 96 · OSHA',
        badgeClass: 'bg-rose-600 text-white',
        title: '商用连续烟熏炉 PAH 与焦油模拟器',
        desc: '模拟木颗粒 HACA 热解、EU 2023/915 BaP/PAH4 上限、NFPA 96 (2024 第15章/表12.4) 焦油与 CTPV。',
        cta: '模拟烟熏炉风险',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-rotisserie-creosote-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-rotisserie-creosote-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',
        isNew: true,
        badge: 'EU 2023/915 · NFPA 96 · OSHA',
        badgeClass: 'bg-rose-600 text-white',
        title: '業務用連続スモーカーPAHモデラー',
        desc: 'ペレットHACA熱分解、EU 2023/915 BaP/PAH4上限、NFPA 96 (2024 第15章・表12.4) タールとCTPVを診断。',
        cta: 'スモーカーを診断',
        ctaClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      },
      {
        slug: 'commercial-rotisserie-creosote-modeler',`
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
  if (!out.includes("| 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRotisserieCreosote'",
      "  | 'commercialConveyorSmokerPah'\n  | 'commercialRotisserieCreosote'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-rotisserie-creosote|rotisserie-creosote-nfpa-96)/.test(toolMatchSlug)) {',
      `if (/(commercial-conveyor-smoker-pah|conveyor-smoker-pah-nfpa-96)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorSmokerPah';
} else if (/(tristar-power-quick-pot-y6d-36-cpsc-warning|bamboo-melamine-bowl-rasff-2026-2152)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-rotisserie-creosote|rotisserie-creosote-nfpa-96)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorSmokerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialRotisserieCreosote: {',
      `  commercialConveyorSmokerPah: {
    path: '/tools/commercial-conveyor-smoker-pah-modeler/',
    icon: '🔥',
    title: 'Commercial Conveyor Smoker PAH & Creosote Modeler',
    description: 'Model hardwood pellet HACA pyrolysis, EU 2023/915 BaP/PAH4 ceilings, NFPA 96 (2024 Ch. 15 / Table 12.4) creosote, and OSHA/NIOSH CTPV limits.',
    cta: 'Model Smoker PAH Risk'
  },
  commercialRotisserieCreosote: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRotisserieCreosote'",
      "  | 'commercialConveyorSmokerPah'\n  | 'commercialRotisserieCreosote'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-rotisserie-creosote|rotisserie-creosote-nfpa-96)/.test(toolMatchSlug)) {',
      `if (/(commercial-conveyor-smoker-pah|conveyor-smoker-pah-nfpa-96)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorSmokerPah';
} else if (/(tristar-power-quick-pot-y6d-36-cpsc-warning|bamboo-melamine-bowl-rasff-2026-2152)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-rotisserie-creosote|rotisserie-creosote-nfpa-96)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorSmokerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialRotisserieCreosote: {',
      `  commercialConveyorSmokerPah: {
    path: '/tools/commercial-conveyor-smoker-pah-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador HAP de Ahumadores Continuos' :
           isPt ? 'Simulador HAP de Defumadores Contínuos' :
           isZh ? '商用连续烟熏炉 PAH 与焦油模拟器' :
           '業務用連続スモーカーPAHモデラー',
    description: isEs ? 'Modele pirólisis HACA, límites UE 2023/915, NFPA 96 (2024 Cap. 15 / Tabla 12.4) y CTPV.' :
                 isPt ? 'Modele pirólise HACA, limites UE 2023/915, NFPA 96 (2024 Cap. 15 / Tabela 12.4) e CTPV.' :
                 isZh ? '模拟木颗粒 HACA 热解、EU 2023/915 上限、NFPA 96 (2024 第15章/表12.4) 与 CTPV。' :
                 'ペレットHACA熱分解、EU 2023/915上限、NFPA 96 (2024 第15章・表12.4)、CTPVを診断。',
    cta: isEs ? 'Modelar Ahumador' : isPt ? 'Modelar Defumador' : isZh ? '模拟烟熏炉风险' : 'スモーカーを診断'
  },
  commercialRotisserieCreosote: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRotisserieCreosote'",
      "  | 'commercialConveyorSmokerPah'\n  | 'commercialRotisserieCreosote'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      'if (/(gas-rotisserie-oven-vs-electric-rotisserie-oven-pah|water-bath-grease-trough-vs-dry-drip-pan-rotisserie|rotisserie.*creosote|rotisserie.*burner|rotisserie.*duct)/.test(toolMatchSlug)) {',
      `if (/(conveyor.*smoker|pellet.*smoker.*pah|smoking-meat.*creosote)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorSmokerPah';
} else if (/(gas-rotisserie-oven-vs-electric-rotisserie-oven-pah|water-bath-grease-trough-vs-dry-drip-pan-rotisserie|rotisserie.*creosote|rotisserie.*burner|rotisserie.*duct)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorSmokerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialRotisserieCreosote: {',
      `  commercialConveyorSmokerPah: {
    path: '/tools/commercial-conveyor-smoker-pah-modeler/',
    icon: '🔥',
    title: 'Commercial Conveyor Smoker PAH & Creosote Modeler',
    description: 'Model hardwood pellet HACA pyrolysis, EU 2023/915 BaP/PAH4 ceilings, NFPA 96 (2024 Ch. 15 / Table 12.4) creosote, and OSHA/NIOSH CTPV limits.',
    cta: 'Model Smoker PAH Risk'
  },
  commercialRotisserieCreosote: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRotisserieCreosote'",
      "  | 'commercialConveyorSmokerPah'\n  | 'commercialRotisserieCreosote'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialConveyorSmokerPah'")) {
    out = replaceOnce(
      out,
      'if (/(gas-rotisserie-oven-vs-electric-rotisserie-oven-pah|water-bath-grease-trough-vs-dry-drip-pan-rotisserie|rotisserie.*creosote|rotisserie.*burner|rotisserie.*duct)/.test(toolMatchSlug)) {',
      `if (/(conveyor.*smoker|pellet.*smoker.*pah|smoking-meat.*creosote)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialConveyorSmokerPah';
} else if (/(gas-rotisserie-oven-vs-electric-rotisserie-oven-pah|water-bath-grease-trough-vs-dry-drip-pan-rotisserie|rotisserie.*creosote|rotisserie.*burner|rotisserie.*duct)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialConveyorSmokerPah: {')) {
    out = replaceOnce(
      out,
      '  commercialRotisserieCreosote: {',
      `  commercialConveyorSmokerPah: {
    path: '/tools/commercial-conveyor-smoker-pah-modeler/',
    icon: '🔥',
    title: isEs ? 'Simulador HAP de Ahumadores Continuos' :
           isPt ? 'Simulador HAP de Defumadores Contínuos' :
           isZh ? '商用连续烟熏炉 PAH 与焦油模拟器' :
           '業務用連続スモーカーPAHモデラー',
    description: isEs ? 'Modele pirólisis HACA, límites UE 2023/915, NFPA 96 (2024 Cap. 15 / Tabla 12.4) y CTPV.' :
                 isPt ? 'Modele pirólise HACA, limites UE 2023/915, NFPA 96 (2024 Cap. 15 / Tabela 12.4) e CTPV.' :
                 isZh ? '模拟木颗粒 HACA 热解、EU 2023/915 上限、NFPA 96 (2024 第15章/表12.4) 与 CTPV。' :
                 'ペレットHACA熱分解、EU 2023/915上限、NFPA 96 (2024 第15章・表12.4)、CTPVを診断。',
    cta: isEs ? 'Modelar Ahumador' : isPt ? 'Modelar Defumador' : isZh ? '模拟烟熏炉风险' : 'スモーカーを診断'
  },
  commercialRotisserieCreosote: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-conveyor-smoker-pah-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-rotisserie-creosote-modeler/',",
    `  {
    path: '/tools/commercial-conveyor-smoker-pah-modeler/',
    title: 'Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler',
    description: 'Model hardwood pellet HACA pyrolysis, Benzo[a]pyrene & PAH4 deposition under Regulation (EU) 2023/915, NFPA 96 (2024 Ch. 15 & Table 12.4) creosote, and OSHA/NIOSH/ACGIH CTPV limits.',
    date: '2026-12-25'
  },
  {
    path: '/tools/commercial-rotisserie-creosote-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13252+ static pages**', '**13267+ static pages**')
    .replace('**109 Google-indexed everyday consumer tools**', '**110 Google-indexed everyday consumer tools**')
    .replace('**197 evergreen guides per language** (985 localized articles)', '**200 evergreen guides per language** (1,000 localized articles)')
    .replace('All **109 Google-indexed everyday consumer diagnostic tools**', 'All **110 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-conveyor-smoker-pah-nfpa-96-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Rotisserie Creosote Safety: NFPA 96 (2024), EU 2023/915 PAHs & OSHA Limits](https://isitkitchensafe.com/blog/commercial-rotisserie-creosote-nfpa-96-safety-guide/):',
      `- [Commercial Conveyor Smoker PAH Limits (EU 2023/915), HACA Pyrolysis & NFPA 96 Chapter 15 Safety](https://isitkitchensafe.com/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/): Engineering guide covering HACA pellet pyrolysis, EU 2023/915 BaP/PAH4 ceilings (2.0/12.0 µg/kg std., 5.0/30.0 µg/kg traditional derogation), NFPA 96 (2024 Ch. 15 / Table 12.4) monthly solid-fuel inspections, 2,000 µm duct trigger, and OSHA/NIOSH/ACGIH CTPV limits.
- [Power Quick Pot Y6D-36 CPSC Warning #27-030: 393,000 Pressure Cookers Flagged Without a Recall](https://isitkitchensafe.com/blog/tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide/): Urgent CPSC Warning #27-030 (Oct 15, 2026) covering ~393,000 Tristar 6-quart Power Quick Pot Model Y6D-36 units (24 serious burn injuries, no recall remedy, immediate disposal directive).
- [Bamboo-Melamine Bowls (RASFF #2026.2152) & EU PPWR PFAS Packaging Ban (2025/40): 2026 Guide](https://isitkitchensafe.com/blog/bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide/): Switzerland March 13, 2026 RASFF #2026.2152 melamine migration alert in bamboo bowls alongside Regulation (EU) 2025/40 Article 5(5) PFAS limits (25 ppb / 250 ppb / 50 ppm) effective August 12, 2026.
- [Commercial Rotisserie Creosote Safety: NFPA 96 (2024), EU 2023/915 PAHs & OSHA Limits](https://isitkitchensafe.com/blog/commercial-rotisserie-creosote-nfpa-96-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-conveyor-smoker-pah-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler](https://isitkitchensafe.com/tools/commercial-rotisserie-creosote-modeler/):',
      `- [Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-smoker-pah-modeler/): Model hardwood pellet HACA pyrolysis, Benzo[a]pyrene & PAH4 deposition under Regulation (EU) 2023/915, NFPA 96 (2024 Ch. 15 & Table 12.4) creosote, and OSHA/NIOSH/ACGIH CTPV limits in 5 languages.
- [Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler](https://isitkitchensafe.com/tools/commercial-rotisserie-creosote-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13252\+ static pages\*\*/g, '**13267+ static pages**')
    .replace(/\*\*13,252\+ Static Pages\*\*/g, '**13,267+ Static Pages**')
    .replace(/\*\*109 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**110 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(109 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (110 Google-Indexed Tools)')
    .replace(/\*\*109 Home Kitchen Safety\*\* \+ \*\*101 Commercial & Industrial Engineering Lab\*\*/g, '**110 Home Kitchen Safety** + **100 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*109 high-utility consumer tools\*\*/g, '**110 high-utility consumer tools**')
    .replace(/\*\*197 evergreen guides × 5 languages = 985 localized articles\*\*/g, '**200 evergreen guides × 5 languages = 1,000 localized articles**')
    .replace(/\*\*197 Evergreen Multilingual Blog Guides\*\*/g, '**200 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-conveyor-smoker-pah-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler** (`commercial-rotisserie-creosote-modeler`)',
      `- **Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler** (\`commercial-conveyor-smoker-pah-modeler\`)
- **Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler** (\`commercial-rotisserie-creosote-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 132 elevation & cross-linking complete.');
