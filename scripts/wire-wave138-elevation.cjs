#!/usr/bin/env node
/**
 * Wave 138 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #113 (commercial-cold-plasma-decontamination-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,387+ pages, 113 consumer tools, 209 guides x 5 = 1,045 articles!)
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
  if (content.includes("slug: 'commercial-cold-plasma-decontamination-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-conveyor-toaster-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-cold-plasma-decontamination-modeler',
    isNew: true,
    badge: 'FDA 173.368 · OSHA · EU 2015/2283',
    badgeClass: 'bg-violet-600 text-white',
    title: 'Commercial Cold-Plasma Decontamination & RNS Modeler',
    desc: 'Model in-package ACP/DBD O3 & NOx (OSHA 0.1 ppm TWA, NIOSH 1.0 ppm STEL), TBARS rancidity & pinhole risk.',
    cta: 'Model Cold Plasma',
    ctaClass: 'bg-violet-600 hover:bg-violet-700 text-white'
  },
  {
    slug: 'commercial-conveyor-toaster-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  if ((content.match(/slug: 'commercial-cold-plasma-decontamination-modeler'/g) || []).length === 3) return content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-toaster-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',
        isNew: true,
        badge: 'FDA 173.368 · OSHA · EU 2015/2283',
        badgeClass: 'bg-violet-600 text-white',
        title: 'Simulador de Plasma Frío en Envase y RNS',
        desc: 'Modele O3/NOx (OSHA 0,1 ppm TWA, NIOSH 1,0 ppm STEL), rancidez TBARS y perforación del film.',
        cta: 'Modelar Plasma Frío',
        ctaClass: 'bg-violet-600 hover:bg-violet-700 text-white'
      },
      {
        slug: 'commercial-conveyor-toaster-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-toaster-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',
        isNew: true,
        badge: 'FDA 173.368 · OSHA · EU 2015/2283',
        badgeClass: 'bg-violet-600 text-white',
        title: '商用包装内低温等离子体与 RNS 模拟器',
        desc: '量化 O3/NOx（OSHA 0.1 ppm TWA，NIOSH 1.0 ppm STEL）、TBARS 酸败与穿孔风险。',
        cta: '模拟低温等离子体',
        ctaClass: 'bg-violet-600 hover:bg-violet-700 text-white'
      },
      {
        slug: 'commercial-conveyor-toaster-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-conveyor-toaster-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',
        isNew: true,
        badge: 'FDA 173.368 · OSHA · EU 2015/2283',
        badgeClass: 'bg-violet-600 text-white',
        title: '業務用包装内低温プラズマ＆RNSシミュレーター',
        desc: 'O3/NOx（OSHA 0.1 ppm TWA・NIOSH 1.0 ppm STEL）・TBARS・破断を解析。',
        cta: 'プラズマを診断',
        ctaClass: 'bg-violet-600 hover:bg-violet-700 text-white'
      },
      {
        slug: 'commercial-conveyor-toaster-modeler',`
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
  if (!out.includes("| 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorToaster'",
      "  | 'commercialColdPlasma'\n  | 'commercialConveyorToaster'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-conveyor-toaster|conveyor-toaster-nichrome-acrylamide)/.test(toolMatchSlug)) {',
      `if (/(commercial-cold-plasma|cold-plasma-ozone-no2)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdPlasma';
} else if (/(eu-rasff-2026-10791-dinner-plate-lead|quince-electric-salt-pepper-mills-cpsc-recall-27-121)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-toaster|conveyor-toaster-nichrome-acrylamide)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdPlasma: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorToaster: {',
      `  commercialColdPlasma: {
    path: '/tools/commercial-cold-plasma-decontamination-modeler/',
    icon: '⚡',
    title: 'Commercial Cold-Plasma Decontamination & RNS Modeler',
    description: 'Model in-package ACP/DBD O3 & NOx (OSHA 0.1 ppm TWA, NIOSH 1.0 ppm STEL), TBARS rancidity, dielectric pinhole risk, and FDA 21 CFR 173.368.',
    cta: 'Model Cold Plasma'
  },
  commercialConveyorToaster: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorToaster'",
      "  | 'commercialColdPlasma'\n  | 'commercialConveyorToaster'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-conveyor-toaster|conveyor-toaster-nichrome-acrylamide)/.test(toolMatchSlug)) {',
      `if (/(commercial-cold-plasma|cold-plasma-ozone-no2)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdPlasma';
} else if (/(eu-rasff-2026-10791-dinner-plate-lead|quince-electric-salt-pepper-mills-cpsc-recall-27-121)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-conveyor-toaster|conveyor-toaster-nichrome-acrylamide)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdPlasma: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorToaster: {',
      `  commercialColdPlasma: {
    path: '/tools/commercial-cold-plasma-decontamination-modeler/',
    icon: '⚡',
    title: isEs ? 'Simulador Plasma Frío en Envase y RNS' :
           isPt ? 'Simulador Plasma Frio em Embalagem e RNS' :
           isZh ? '商用包装内低温等离子体与 RNS 模拟器' :
           '業務用包装内低温プラズマ＆RNSシミュレーター',
    description: isEs ? 'Modele O3/NOx (OSHA 0,1 ppm TWA, NIOSH 1,0 ppm STEL), TBARS y FDA 21 CFR 173.368.' :
                 isPt ? 'Modele O3/NOx (OSHA 0,1 ppm TWA, NIOSH 1,0 ppm STEL), TBARS e FDA 21 CFR 173.368.' :
                 isZh ? '量化 O3/NOx（OSHA 0.1 ppm TWA，NIOSH 1.0 ppm STEL）、TBARS 与 FDA 21 CFR 173.368。' :
                 'O3/NOx（OSHA 0.1 ppm TWA・NIOSH 1.0 ppm STEL）・TBARS・FDA 21 CFR 173.368を解析。',
    cta: isEs ? 'Modelar Plasma Frío' : isPt ? 'Modelar Plasma Frio' : isZh ? '模拟低温等离子体' : 'プラズマを診断'
  },
  commercialConveyorToaster: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorToaster'",
      "  | 'commercialColdPlasma'\n  | 'commercialConveyorToaster'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      'if (/(bare-nichrome-vs-sheathed-quartz-conveyor-toaster|light-golden-toast-vs-dark-charred-toast-acrylamide|conveyor-toaster|nichrome.*toaster|commercial.*toaster)/.test(toolMatchSlug)) {',
      `if (/(cold-plasma|plasma-decontamination|dbd-plasma)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdPlasma';
} else if (/(bare-nichrome-vs-sheathed-quartz-conveyor-toaster|light-golden-toast-vs-dark-charred-toast-acrylamide|conveyor-toaster|nichrome.*toaster|commercial.*toaster)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdPlasma: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorToaster: {',
      `  commercialColdPlasma: {
    path: '/tools/commercial-cold-plasma-decontamination-modeler/',
    icon: '⚡',
    title: 'Commercial Cold-Plasma Decontamination & RNS Modeler',
    description: 'Model in-package ACP/DBD O3 & NOx (OSHA 0.1 ppm TWA, NIOSH 1.0 ppm STEL), TBARS rancidity, dielectric pinhole risk, and FDA 21 CFR 173.368.',
    cta: 'Model Cold Plasma'
  },
  commercialConveyorToaster: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      "  | 'commercialConveyorToaster'",
      "  | 'commercialColdPlasma'\n  | 'commercialConveyorToaster'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdPlasma'")) {
    out = replaceOnce(
      out,
      'if (/(bare-nichrome-vs-sheathed-quartz-conveyor-toaster|light-golden-toast-vs-dark-charred-toast-acrylamide|conveyor-toaster|nichrome.*toaster|commercial.*toaster)/.test(toolMatchSlug)) {',
      `if (/(cold-plasma|plasma-decontamination|dbd-plasma)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdPlasma';
} else if (/(bare-nichrome-vs-sheathed-quartz-conveyor-toaster|light-golden-toast-vs-dark-charred-toast-acrylamide|conveyor-toaster|nichrome.*toaster|commercial.*toaster)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdPlasma: {')) {
    out = replaceOnce(
      out,
      '  commercialConveyorToaster: {',
      `  commercialColdPlasma: {
    path: '/tools/commercial-cold-plasma-decontamination-modeler/',
    icon: '⚡',
    title: isEs ? 'Simulador Plasma Frío en Envase y RNS' :
           isPt ? 'Simulador Plasma Frio em Embalagem e RNS' :
           isZh ? '商用包装内低温等离子体与 RNS 模拟器' :
           '業務用包装内低温プラズマ＆RNSシミュレーター',
    description: isEs ? 'Modele O3/NOx (OSHA 0,1 ppm TWA, NIOSH 1,0 ppm STEL), TBARS y FDA 21 CFR 173.368.' :
                 isPt ? 'Modele O3/NOx (OSHA 0,1 ppm TWA, NIOSH 1,0 ppm STEL), TBARS e FDA 21 CFR 173.368.' :
                 isZh ? '量化 O3/NOx（OSHA 0.1 ppm TWA，NIOSH 1.0 ppm STEL）、TBARS 与 FDA 21 CFR 173.368。' :
                 'O3/NOx（OSHA 0.1 ppm TWA・NIOSH 1.0 ppm STEL）・TBARS・FDA 21 CFR 173.368を解析。',
    cta: isEs ? 'Modelar Plasma Frío' : isPt ? 'Modelar Plasma Frio' : isZh ? '模拟低温等离子体' : 'プラズマを診断'
  },
  commercialConveyorToaster: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-cold-plasma-decontamination-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-conveyor-toaster-modeler/',",
    `  {
    path: '/tools/commercial-cold-plasma-decontamination-modeler/',
    title: 'Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler',
    description: 'Model in-package ACP/DBD O3 & NOx (OSHA 0.1 ppm TWA, NIOSH 1.0 ppm STEL), TBARS lipid oxidation, barrier film breakdown, FDA 21 CFR 173.368 & EU 2015/2283.',
    date: '2026-12-28'
  },
  {
    path: '/tools/commercial-conveyor-toaster-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13372+ static pages**', '**13387+ static pages**')
    .replace('**112 Google-indexed everyday consumer tools**', '**113 Google-indexed everyday consumer tools**')
    .replace('**206 evergreen guides per language** (1,030 localized articles)', '**209 evergreen guides per language** (1,045 localized articles)')
    .replace('All **112 Google-indexed everyday consumer diagnostic tools**', 'All **113 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-cold-plasma-ozone-no2-fda-osha-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Toaster Safety Guide: EU 2017/2158 (50 µg/kg Soft Bread), OSHA Cr(VI) & NFPA 96](https://isitkitchensafe.com/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/):',
      `- [Commercial Cold Plasma Safety Guide: FDA 21 CFR 173.368, OSHA Ozone, NIOSH NO2 & EU 2015/2283](https://isitkitchensafe.com/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/): Corrects ozone classification to secondary direct food additive (21 CFR 173.368), OSHA 0.1 ppm 8-hr TWA ozone, NIOSH 1.0 ppm STEL NO2, removes misattributed EFSA 7958 citation & covers Regulation (EU) 2015/2283 Novel Foods.
- [EU RASFF #2026.10791 Ceramic Dinner Plate Lead Alert (3.44 vs 0.8 mg/dm²)](https://isitkitchensafe.com/blog/eu-rasff-2026-10791-dinner-plate-lead-migration-guide/): Dec 4, 2026 Poland alert on ceramic plates from China (4.3× EU Directive 84/500/EEC limit across PL, CZ, EE, LT, SK) + Directive 2005/31/EC DoC & U.S. FDA CPG 7117.07 (3.0 µg/mL flatware).
- [Quince Electric Salt & Pepper Mills Recall (CPSC #27-121): Refund Guide](https://isitkitchensafe.com/blog/quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide/): Official CPSC Recall #27-121 (Dec 10, 2026: ~9,235 units sold exclusively on Quince.com Jan 2025 – Oct 2026, 18 overheating reports, full refund via 888-658-8875 or Quince.com/recalls).
- [Commercial Conveyor Toaster Safety Guide: EU 2017/2158 (50 µg/kg Soft Bread), OSHA Cr(VI) & NFPA 96](https://isitkitchensafe.com/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-cold-plasma-decontamination-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-toaster-modeler/):',
      `- [Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler](https://isitkitchensafe.com/tools/commercial-cold-plasma-decontamination-modeler/): Model in-package ACP/DBD O3 & NOx (OSHA 0.1 ppm TWA, NIOSH 1.0 ppm STEL), TBARS rancidity, dielectric pinhole breakdown, FDA 21 CFR 173.368 & EU 2015/2283 in 5 languages.
- [Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler](https://isitkitchensafe.com/tools/commercial-conveyor-toaster-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13372\+ static pages\*\*/g, '**13387+ static pages**')
    .replace(/\*\*13,372\+ Static Pages\*\*/g, '**13,387+ Static Pages**')
    .replace(/\*\*112 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**113 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(112 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (113 Google-Indexed Tools)')
    .replace(/\*\*112 Home Kitchen Safety\*\* \+ \*\*98 Commercial & Industrial Engineering Lab\*\*/g, '**113 Home Kitchen Safety** + **97 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*112 Home Kitchen Safety\*\* \+ \*\*98 Commercial Engineering\*\*/g, '**113 Home Kitchen Safety** + **97 Commercial Engineering**')
    .replace(/\*\*112 Google-indexed Consumer Utilities\*\*/g, '**113 Google-indexed Consumer Utilities**')
    .replace(/\*\*112 high-utility consumer tools\*\*/g, '**113 high-utility consumer tools**')
    .replace(/\*\*206 evergreen guides × 5 languages = 1,030 localized articles\*\*/g, '**209 evergreen guides × 5 languages = 1,045 localized articles**')
    .replace(/\*\*206 Evergreen Guides × 5 Languages = 1,030 Articles\*\*/g, '**209 Evergreen Guides × 5 Languages = 1,045 Articles**')
    .replace(/\*\*206 Evergreen Multilingual Blog Guides\*\*/g, '**209 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-cold-plasma-decontamination-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler** (`commercial-conveyor-toaster-modeler`)',
      `- **Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler** (\`commercial-cold-plasma-decontamination-modeler\`)
- **Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler** (\`commercial-conveyor-toaster-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 138 elevation & cross-linking complete.');
