#!/usr/bin/env node
/**
 * Wave 142 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #115 (commercial-continuous-cold-gaseous-ozone-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,467+ pages, 115 consumer tools, 215 guides x 5 = 1,075 articles)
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
  if (content.includes("slug: 'commercial-continuous-cold-gaseous-ozone-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-retort-autoclave-botulinum-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-cold-gaseous-ozone-modeler',
    isNew: true,
    badge: 'FDA 21 CFR 173.368 · OSHA · NIOSH',
    badgeClass: 'bg-cyan-700 text-white',
    title: 'Continuous Cold Gaseous Ozone (O₃) Spore Modeler',
    desc: 'Model 50–250 ppm conveyor ozone CT kinetics, >80% RH activation, Hopcalite destruction & OSHA/NIOSH/ACGIH limits.',
    cta: 'Model Ozone Tunnel',
    ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
  },
  {
    slug: 'commercial-retort-autoclave-botulinum-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  if ((content.match(/slug: 'commercial-continuous-cold-gaseous-ozone-modeler'/g) || []).length === 3) return content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',
        isNew: true,
        badge: 'FDA 21 CFR 173.368 · OSHA · NIOSH',
        badgeClass: 'bg-cyan-700 text-white',
        title: 'Simulador de Ozono Gaseoso Frío (O₃) en Cinta',
        desc: 'Modele CT (50–250 ppm), HR >80%, destrucción Hopcalita y límites OSHA/NIOSH/ACGIH.',
        cta: 'Modelar Ozono',
        ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
      },
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',
        isNew: true,
        badge: 'FDA 21 CFR 173.368 · OSHA · NIOSH',
        badgeClass: 'bg-cyan-700 text-white',
        title: '连续低温气态臭氧 (O₃) 输送带灭菌模拟器',
        desc: '量化 50–250 ppm CT、>80% RH、霍普卡莱特分解及 OSHA/NIOSH/ACGIH 限值。',
        cta: '模拟臭氧隧道',
        ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
      },
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',
        isNew: true,
        badge: 'FDA 21 CFR 173.368 · OSHA · NIOSH',
        badgeClass: 'bg-cyan-700 text-white',
        title: '連続低温気体オゾン (O₃) コンベア殺菌モデル',
        desc: '50〜250 ppm CT・>80% RH・ホプカライト分解・OSHA/NIOSH/ACGIH を解析。',
        cta: 'オゾンを診断',
        ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
      },
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',`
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
  if (!out.includes("| 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRetortAutoclave'",
      "  | 'commercialColdGaseousOzone'\n  | 'commercialRetortAutoclave'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-retort-autoclave|retort-autoclave-botulinum)/.test(toolMatchSlug)) {',
      `if (/(commercial-cold-gaseous-ozone|cold-gaseous-ozone-osha)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdGaseousOzone';
} else if (/(eu-rasff-2026-7759|eu-rasff-2026-8008)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-retort-autoclave|retort-autoclave-botulinum)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdGaseousOzone: {')) {
    out = replaceOnce(
      out,
      '  commercialRetortAutoclave: {',
      `  commercialColdGaseousOzone: {
    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',
    icon: '💨',
    title: 'Continuous Cold Gaseous Ozone (O₃) Conveyor Modeler',
    description: 'Model 50–250 ppm gaseous ozone CT kinetics, >80% RH spore activation, Hopcalite MnO₂-CuO destruction & OSHA/NIOSH/ACGIH limits.',
    cta: 'Model Ozone Tunnel'
  },
  commercialRetortAutoclave: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRetortAutoclave'",
      "  | 'commercialColdGaseousOzone'\n  | 'commercialRetortAutoclave'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-retort-autoclave|retort-autoclave-botulinum)/.test(toolMatchSlug)) {',
      `if (/(commercial-cold-gaseous-ozone|cold-gaseous-ozone-osha)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdGaseousOzone';
} else if (/(eu-rasff-2026-7759|eu-rasff-2026-8008)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-retort-autoclave|retort-autoclave-botulinum)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdGaseousOzone: {')) {
    out = replaceOnce(
      out,
      '  commercialRetortAutoclave: {',
      `  commercialColdGaseousOzone: {
    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',
    icon: '💨',
    title: isEs ? 'Simulador de Ozono Gaseoso Frío (O₃)' :
           isPt ? 'Simulador de Ozônio Gasoso Frio (O₃)' :
           isZh ? '连续气态臭氧 (O₃) 输送带模拟器' :
           '連続気体オゾン (O₃) コンベアモデル',
    description: isEs ? 'Modele CT (50–250 ppm), HR >80%, Hopcalita y OSHA/NIOSH/ACGIH.' :
                 isPt ? 'Modele CT (50–250 ppm), UR >80%, Hopcalite e OSHA/NIOSH/ACGIH.' :
                 isZh ? '量化 50–250 ppm CT、>80% RH、霍普卡莱特分解及 OSHA 限值。' :
                 '50〜250 ppm CT・>80% RH・ホプカライト・OSHA 限度を解析。',
    cta: isEs ? 'Modelar Ozono' : isPt ? 'Modelar Ozônio' : isZh ? '模拟臭氧隧道' : 'オゾンを診断'
  },
  commercialRetortAutoclave: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRetortAutoclave'",
      "  | 'commercialColdGaseousOzone'\n  | 'commercialRetortAutoclave'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      'if (/(saturated-steam-retort-vs-water-immersion-spray-retort|tinplate-steel-can-vs-aluminum-can-double-seam|glass-lug-jar-vs-foil-retort-pouch-closure|pressure-canner-vs-boiling-water-bath-canning|retort-autoclave|retort-pouch|double-seam|low-acid-canning)/.test(toolMatchSlug)) {',
      `if (/(gaseous-ozone|hopcalite|ozone-conveyor)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdGaseousOzone';
} else if (/(saturated-steam-retort-vs-water-immersion-spray-retort|tinplate-steel-can-vs-aluminum-can-double-seam|glass-lug-jar-vs-foil-retort-pouch-closure|pressure-canner-vs-boiling-water-bath-canning|retort-autoclave|retort-pouch|double-seam|low-acid-canning)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdGaseousOzone: {')) {
    out = replaceOnce(
      out,
      '  commercialRetortAutoclave: {',
      `  commercialColdGaseousOzone: {
    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',
    icon: '💨',
    title: 'Continuous Cold Gaseous Ozone (O₃) Conveyor Modeler',
    description: 'Model 50–250 ppm gaseous ozone CT kinetics, >80% RH spore activation, Hopcalite MnO₂-CuO destruction & OSHA/NIOSH/ACGIH limits.',
    cta: 'Model Ozone Tunnel'
  },
  commercialRetortAutoclave: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      "  | 'commercialRetortAutoclave'",
      "  | 'commercialColdGaseousOzone'\n  | 'commercialRetortAutoclave'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialColdGaseousOzone'")) {
    out = replaceOnce(
      out,
      'if (/(saturated-steam-retort-vs-water-immersion-spray-retort|tinplate-steel-can-vs-aluminum-can-double-seam|glass-lug-jar-vs-foil-retort-pouch-closure|pressure-canner-vs-boiling-water-bath-canning|retort-autoclave|retort-pouch|double-seam|low-acid-canning)/.test(toolMatchSlug)) {',
      `if (/(gaseous-ozone|hopcalite|ozone-conveyor)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialColdGaseousOzone';
} else if (/(saturated-steam-retort-vs-water-immersion-spray-retort|tinplate-steel-can-vs-aluminum-can-double-seam|glass-lug-jar-vs-foil-retort-pouch-closure|pressure-canner-vs-boiling-water-bath-canning|retort-autoclave|retort-pouch|double-seam|low-acid-canning)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialColdGaseousOzone: {')) {
    out = replaceOnce(
      out,
      '  commercialRetortAutoclave: {',
      `  commercialColdGaseousOzone: {
    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',
    icon: '💨',
    title: isEs ? 'Simulador de Ozono Gaseoso Frío (O₃)' :
           isPt ? 'Simulador de Ozônio Gasoso Frio (O₃)' :
           isZh ? '连续气态臭氧 (O₃) 输送带模拟器' :
           '連続気体オゾン (O₃) コンベアモデル',
    description: isEs ? 'Modele CT (50–250 ppm), HR >80%, Hopcalita y OSHA/NIOSH/ACGIH.' :
                 isPt ? 'Modele CT (50–250 ppm), UR >80%, Hopcalite e OSHA/NIOSH/ACGIH.' :
                 isZh ? '量化 50–250 ppm CT、>80% RH、霍普卡莱特分解及 OSHA 限值。' :
                 '50〜250 ppm CT・>80% RH・ホプカライト・OSHA 限度を解析。',
    cta: isEs ? 'Modelar Ozono' : isPt ? 'Modelar Ozônio' : isZh ? '模拟臭氧隧道' : 'オゾンを診断'
  },
  commercialRetortAutoclave: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',",
    `  {
    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',
    title: 'Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler',
    description: 'Model 50–250 ppm gaseous ozone CT kinetics, >80% RH endospore hydration, Hopcalite MnO₂-CuO destruction, FDA 21 CFR § 173.368, OSHA 0.10 ppm TWA, NIOSH (IDLH 5 ppm) & ACGIH TLVs.',
    date: '2026-12-28'
  },
  {
    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13452+ static pages**', '**13467+ static pages**')
    .replace('**114 Google-indexed everyday consumer tools**', '**115 Google-indexed everyday consumer tools**')
    .replace('**212 evergreen guides per language** (1,060 localized articles)', '**215 evergreen guides per language** (1,075 localized articles)')
    .replace('All **114 Google-indexed everyday consumer diagnostic tools**', 'All **115 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Retort Autoclave Safety Guide: FDA 21 CFR 113, 9 CFR 431 & ASME UG-35.2](https://isitkitchensafe.com/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/):',
      `- [Commercial Cold Gaseous Ozone Safety Guide: FDA 21 CFR 173.368, OSHA, NIOSH & ACGIH](https://isitkitchensafe.com/blog/commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide/): Covers cGMP gaseous/aqueous ozone food use, OSHA 0.10 ppm TWA, NIOSH 0.10 ppm C / 5 ppm IDLH, ACGIH workload TLVs, Hopcalite MnO₂-CuO destruction, and ozone-resistant belting.
- [EU RASFF #2026.7759 Silicone Loaf Pan VOC Alert: BfR Recommendation XV (0.5%) Guide](https://isitkitchensafe.com/blog/eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide/): Sep 2, 2026 Slovakia notification (origin China, via Poland) on volatile organic constituents in silicone loaf pans under BfR Rec. XV, CoE ResAP(2004)5 & Reg. (EC) 1935/2004.
- [EU RASFF #2026.8008 Canned Bamboo Shoots BPA Alert: Reg. (EU) 2024/3190 Guide](https://isitkitchensafe.com/blog/eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide/): Sep 10, 2026 Germany notification (origin China, via Netherlands) on BPA migration in canned bamboo shoots alongside Jul 20, 2026 & Jan 20, 2028 EU transition dates.
- [Commercial Retort Autoclave Safety Guide: FDA 21 CFR 113, 9 CFR 431 & ASME UG-35.2](https://isitkitchensafe.com/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-continuous-cold-gaseous-ozone-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler](https://isitkitchensafe.com/tools/commercial-retort-autoclave-botulinum-modeler/):',
      `- [Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-gaseous-ozone-modeler/): Model 50–250 ppm conveyor ozone CT kinetics, >80% RH hydration, Hopcalite destruction, FDA 21 CFR § 173.368, OSHA/NIOSH/ACGIH limits in 5 languages.
- [Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler](https://isitkitchensafe.com/tools/commercial-retort-autoclave-botulinum-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13452\+ static pages\*\*/g, '**13467+ static pages**')
    .replace(/\*\*13,452\+ Static Pages\*\*/g, '**13,467+ Static Pages**')
    .replace(/\*\*114 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**115 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(114 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (115 Google-Indexed Tools)')
    .replace(/\*\*114 Home Kitchen Safety\*\* \+ \*\*96 Commercial & Industrial Engineering Lab\*\*/g, '**115 Home Kitchen Safety** + **95 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*114 Home Kitchen Safety\*\* \+ \*\*96 Commercial Engineering\*\*/g, '**115 Home Kitchen Safety** + **95 Commercial Engineering**')
    .replace(/\*\*114 Google-indexed Consumer Utilities\*\*/g, '**115 Google-indexed Consumer Utilities**')
    .replace(/\*\*114 high-utility consumer tools\*\*/g, '**115 high-utility consumer tools**')
    .replace(/\*\*212 evergreen guides × 5 languages = 1,060 localized articles\*\*/g, '**215 evergreen guides × 5 languages = 1,075 localized articles**')
    .replace(/\*\*212 Evergreen Guides × 5 Languages = 1,060 Articles\*\*/g, '**215 Evergreen Guides × 5 Languages = 1,075 Articles**')
    .replace(/\*\*212 Evergreen Multilingual Blog Guides\*\*/g, '**215 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-continuous-cold-gaseous-ozone-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler** (`commercial-retort-autoclave-botulinum-modeler`)',
      `- **Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler** (\`commercial-continuous-cold-gaseous-ozone-modeler\`)
- **Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler** (\`commercial-retort-autoclave-botulinum-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 142 elevation & cross-linking complete.');
