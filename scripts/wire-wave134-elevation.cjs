#!/usr/bin/env node
/**
 * Wave 134 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #111 (commercial-pressure-steamer-gasket-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,307+ pages, 111 consumer tools, 203 guides x 5 = 1,015 articles!)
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
  if (content.includes("slug: 'commercial-pressure-steamer-gasket-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-smoker-pah-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-pressure-steamer-gasket-modeler',
    isNew: true,
    badge: 'ASME VIII · NSF 4 · OSHA',
    badgeClass: 'bg-amber-600 text-white',
    title: 'Commercial Pressure Steamer Gasket & Scald Jet Modeler',
    desc: 'Model VMQ/EPDM gasket hydrolysis, choked sonic steam jets (k = 1.30, 0.546), 8,640–9,375 lbf door thrust & OSHA 1910.212 interlocks.',
    cta: 'Model Steamer Gasket Risk',
    ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
  },
  {
    slug: 'commercial-conveyor-smoker-pah-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  if ((content.match(/slug: 'commercial-pressure-steamer-gasket-modeler'/g) || []).length === 3) return content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',
        isNew: true,
        badge: 'ASME VIII · NSF 4 · OSHA',
        badgeClass: 'bg-amber-600 text-white',
        title: 'Simulador de Juntas de Vaporizador a Presión',
        desc: 'Modele hidrólisis VMQ/EPDM, chorro sónico (k = 1.30, 0.546), empuje de 38–42 kN y enclavamientos OSHA 1910.212.',
        cta: 'Modelar Juntas de Vapor',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',
        isNew: true,
        badge: 'ASME VIII · NSF 4 · OSHA',
        badgeClass: 'bg-amber-600 text-white',
        title: '商用压力蒸柜密封垫与射流模拟器',
        desc: '模拟 VMQ/EPDM 水解老化、声速蒸汽射流（k = 1.30，0.546）、38–42 kN 推力与 OSHA 1910.212 联锁。',
        cta: '模拟蒸柜密封风险',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-pressure-steamer-gasket-modeler',
        isNew: true,
        badge: 'ASME VIII · NSF 4 · OSHA',
        badgeClass: 'bg-amber-600 text-white',
        title: '業務用圧力スチーマー パッキンモデラー',
        desc: 'VMQ/EPDM加水分解、音速ジェット（k = 1.30、0.546）、38–42 kN推力、OSHA 1910.212連動を診断。',
        cta: 'パッキンを診断',
        ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white'
      },
      {
        slug: 'commercial-conveyor-smoker-pah-modeler',`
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
  if (!out.includes("| 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorSmokerPah'",
      "  | 'commercialPressureSteamerGasket'\n  | 'commercialConveyorSmokerPah'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-conveyor-smoker-pah|conveyor-smoker-pah-nfpa-96)/.test(toolMatchSlug)) {',
      `if (/(commercial-pressure-steamer-gasket|pressure-steamer-gasket-asme-osha)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPressureSteamerGasket';
} else if (/(ambiano-electric-pressure-cooker-cpsc-recall-26-007|brazier-grill-arsenic-manganese-rasff-2026-10716)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-smoker-pah|conveyor-smoker-pah-nfpa-96)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialPressureSteamerGasket: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorSmokerPah: {',
      `  commercialPressureSteamerGasket: {
    path: '/tools/commercial-pressure-steamer-gasket-modeler/',
    icon: '💨',
    title: 'Commercial Pressure Steamer Gasket & Scald Jet Modeler',
    description: 'Model VMQ/EPDM gasket hydrolysis, Saint-Venant choked jets (k = 1.30, 0.546), ASME Sec. VIII door thrust, and OSHA 1910.212 interlocks.',
    cta: 'Model Steamer Gasket Risk'
  },
  commercialConveyorSmokerPah: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorSmokerPah'",
      "  | 'commercialPressureSteamerGasket'\n  | 'commercialConveyorSmokerPah'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-conveyor-smoker-pah|conveyor-smoker-pah-nfpa-96)/.test(toolMatchSlug)) {',
      `if (/(commercial-pressure-steamer-gasket|pressure-steamer-gasket-asme-osha)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPressureSteamerGasket';
} else if (/(ambiano-electric-pressure-cooker-cpsc-recall-26-007|brazier-grill-arsenic-manganese-rasff-2026-10716)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-smoker-pah|conveyor-smoker-pah-nfpa-96)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialPressureSteamerGasket: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorSmokerPah: {',
      `  commercialPressureSteamerGasket: {
    path: '/tools/commercial-pressure-steamer-gasket-modeler/',
    icon: '💨',
    title: isEs ? 'Simulador de Juntas de Vaporizador a Presión' :
           isPt ? 'Simulador de Gaxetas de Forno a Vapor' :
           isZh ? '商用压力蒸柜密封垫与射流模拟器' :
           '業務用圧力スチーマー パッキンモデラー',
    description: isEs ? 'Modele hidrólisis VMQ/EPDM, chorro sónico (0.546), ASME Sec. VIII y OSHA 1910.212.' :
                 isPt ? 'Modele hidrólise VMQ/EPDM, jato sônico (0.546), ASME Sec. VIII e OSHA 1910.212.' :
                 isZh ? '模拟 VMQ/EPDM 水解、声速射流（0.546）、ASME 第VIII卷与 OSHA 1910.212。' :
                 'VMQ/EPDM加水分解、音速ジェット（0.546）、ASME第VIII巻、OSHA 1910.212を解析。',
    cta: isEs ? 'Modelar Juntas' : isPt ? 'Modelar Gaxetas' : isZh ? '模拟蒸柜风险' : 'パッキンを診断'
  },
  commercialConveyorSmokerPah: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorSmokerPah'",
      "  | 'commercialPressureSteamerGasket'\n  | 'commercialConveyorSmokerPah'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      'if (/(pellet-conveyor-smoker-vs-electric-smoker-pah|dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker|conveyor.*smoker|pellet.*smoker.*pah|smoking-meat.*creosote)/.test(toolMatchSlug)) {',
      `if (/(pressure-steamer.*gasket|steamer-door.*gasket|commercial.*steamer.*scald)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPressureSteamerGasket';
} else if (/(pellet-conveyor-smoker-vs-electric-smoker-pah|dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker|conveyor.*smoker|pellet.*smoker.*pah|smoking-meat.*creosote)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialPressureSteamerGasket: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorSmokerPah: {',
      `  commercialPressureSteamerGasket: {
    path: '/tools/commercial-pressure-steamer-gasket-modeler/',
    icon: '💨',
    title: 'Commercial Pressure Steamer Gasket & Scald Jet Modeler',
    description: 'Model VMQ/EPDM gasket hydrolysis, Saint-Venant choked jets (k = 1.30, 0.546), ASME Sec. VIII door thrust, and OSHA 1910.212 interlocks.',
    cta: 'Model Steamer Gasket Risk'
  },
  commercialConveyorSmokerPah: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorSmokerPah'",
      "  | 'commercialPressureSteamerGasket'\n  | 'commercialConveyorSmokerPah'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPressureSteamerGasket'")) {
    out = replaceOnce(
      out,
      'if (/(pellet-conveyor-smoker-vs-electric-smoker-pah|dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker|conveyor.*smoker|pellet.*smoker.*pah|smoking-meat.*creosote)/.test(toolMatchSlug)) {',
      `if (/(pressure-steamer.*gasket|steamer-door.*gasket|commercial.*steamer.*scald)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPressureSteamerGasket';
} else if (/(pellet-conveyor-smoker-vs-electric-smoker-pah|dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker|conveyor.*smoker|pellet.*smoker.*pah|smoking-meat.*creosote)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialPressureSteamerGasket: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorSmokerPah: {',
      `  commercialPressureSteamerGasket: {
    path: '/tools/commercial-pressure-steamer-gasket-modeler/',
    icon: '💨',
    title: isEs ? 'Simulador de Juntas de Vaporizador a Presión' :
           isPt ? 'Simulador de Gaxetas de Forno a Vapor' :
           isZh ? '商用压力蒸柜密封垫与射流模拟器' :
           '業務用圧力スチーマー パッキンモデラー',
    description: isEs ? 'Modele hidrólisis VMQ/EPDM, chorro sónico (0.546), ASME Sec. VIII y OSHA 1910.212.' :
                 isPt ? 'Modele hidrólise VMQ/EPDM, jato sônico (0.546), ASME Sec. VIII e OSHA 1910.212.' :
                 isZh ? '模拟 VMQ/EPDM 水解、声速射流（0.546）、ASME 第VIII卷与 OSHA 1910.212。' :
                 'VMQ/EPDM加水分解、音速ジェット（0.546）、ASME第VIII巻、OSHA 1910.212を解析。',
    cta: isEs ? 'Modelar Juntas' : isPt ? 'Modelar Gaxetas' : isZh ? '模拟蒸柜风险' : 'パッキンを診断'
  },
  commercialConveyorSmokerPah: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-pressure-steamer-gasket-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-conveyor-smoker-pah-modeler/',",
    `  {
    path: '/tools/commercial-pressure-steamer-gasket-modeler/',
    title: 'Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler',
    description: 'Model VMQ/EPDM door gasket thermal embrittlement, Saint-Venant choked sonic jets (k = 1.30, critical ratio 0.546), ASME BPVC Sec. VIII door thrust, FDA 21 CFR § 177.2600 seals, NSF/ANSI 4 interlocks, and OSHA 29 CFR 1910.212 safety.',
    date: '2026-12-25'
  },
  {
    path: '/tools/commercial-conveyor-smoker-pah-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13292+ static pages**', '**13307+ static pages**')
    .replace('**110 Google-indexed everyday consumer tools**', '**111 Google-indexed everyday consumer tools**')
    .replace('**200 evergreen guides per language** (1,000 localized articles)', '**203 evergreen guides per language** (1,015 localized articles)')
    .replace('All **110 Google-indexed everyday consumer diagnostic tools**', 'All **111 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-pressure-steamer-gasket-asme-osha-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Smoker PAH Limits (EU 2023/915), HACA Pyrolysis & NFPA 96 Chapter 15 Safety](https://isitkitchensafe.com/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/):',
      `- [Commercial Pressure Steamer Gasket Failure: ASME Section VIII, Choked Steam Jets & OSHA 1910.212 Guide](https://isitkitchensafe.com/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/): Covers 5–15 PSI VMQ/EPDM hydrolysis, Saint-Venant choked sonic jets (k = 1.30, critical ratio 0.546), 8,640–9,375 lbf door thrust, FDA 21 CFR § 177.2600, NSF/ANSI 4 (<0.05 PSI interlock), and OSHA 29 CFR 1910.212.
- [Ambiano Electric Pressure Cooker Recall (CPSC #26-007): ALDI Models 93550, 96775 & 98527 Refund Guide](https://isitkitchensafe.com/blog/ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide/): Official CPSC Recall #26-007 (Oct 9, 2025) covering ~46,660 Ambiano 6-qt/8-qt cookers sold at ALDI (11 incidents, 8 severe burns) with full refund instructions via ALDI or serviceusa@tempo.org.
- [EU RASFF Dec 2026 Food-Contact Alerts: Brazier Grill Fe/Mn/As (#2026.10716), BPA Twine (#2026.10313) & Rusty Knives (#2026.10719)](https://isitkitchensafe.com/blog/brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide/): Summarizes France's Dec 2, 2026 brazier metal migration alert (EDQM 2024 SRLs: Fe 40, Mn 0.55, As 0.002 mg/kg), Nov 19, 2026 BPA polyester twine recall (Reg. (EU) 2024/3190), and Croatia's Dec 2, 2026 rusty knife rejection.
- [Commercial Conveyor Smoker PAH Limits (EU 2023/915), HACA Pyrolysis & NFPA 96 Chapter 15 Safety](https://isitkitchensafe.com/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-pressure-steamer-gasket-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-smoker-pah-modeler/):',
      `- [Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler](https://isitkitchensafe.com/tools/commercial-pressure-steamer-gasket-modeler/): Model silicone/EPDM hydrolysis, Saint-Venant choked sonic jets (k = 1.30, critical ratio 0.546), ASME BPVC Sec. VIII door thrust, FDA 21 CFR § 177.2600 seals, NSF/ANSI 4 interlocks, and OSHA 29 CFR 1910.212 in 5 languages.
- [Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-smoker-pah-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13292\+ static pages\*\*/g, '**13307+ static pages**')
    .replace(/\*\*13,292\+ Static Pages\*\*/g, '**13,307+ Static Pages**')
    .replace(/\*\*110 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**111 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(110 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (111 Google-Indexed Tools)')
    .replace(/\*\*110 Home Kitchen Safety\*\* \+ \*\*100 Commercial & Industrial Engineering Lab\*\*/g, '**111 Home Kitchen Safety** + **99 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*110 Home Kitchen Safety\*\* \+ \*\*100 Commercial Engineering\*\*/g, '**111 Home Kitchen Safety** + **99 Commercial Engineering**')
    .replace(/\*\*110 Google-indexed Consumer Utilities\*\*/g, '**111 Google-indexed Consumer Utilities**')
    .replace(/\*\*110 high-utility consumer tools\*\*/g, '**111 high-utility consumer tools**')
    .replace(/\*\*200 evergreen guides × 5 languages = 1,000 localized articles\*\*/g, '**203 evergreen guides × 5 languages = 1,015 localized articles**')
    .replace(/\*\*200 Evergreen Guides × 5 Languages = 1,000 Articles\*\*/g, '**203 Evergreen Guides × 5 Languages = 1,015 Articles**')
    .replace(/\*\*200 Evergreen Multilingual Blog Guides\*\*/g, '**203 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-pressure-steamer-gasket-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler** (`commercial-conveyor-smoker-pah-modeler`)',
      `- **Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler** (\`commercial-pressure-steamer-gasket-modeler\`)
- **Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler** (\`commercial-conveyor-smoker-pah-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 134 elevation & cross-linking complete.');
