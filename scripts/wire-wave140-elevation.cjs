#!/usr/bin/env node
/**
 * Wave 140 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #114 (commercial-retort-autoclave-botulinum-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,427+ pages, 114 consumer tools, 212 guides x 5 = 1,060 articles!)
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
  if (content.includes("slug: 'commercial-retort-autoclave-botulinum-modeler'")) return content;
  return replaceOnce(
    content,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-cold-plasma-decontamination-modeler',`,
    `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-retort-autoclave-botulinum-modeler',
    isNew: true,
    badge: 'FDA 21 CFR 113 · 9 CFR 431 · ASME',
    badgeClass: 'bg-rose-700 text-white',
    title: 'Commercial Retort Autoclave F0 & Can Seam Stress Modeler',
    desc: 'Model 12-D F0 thermal sterilization, air venting, overpressure & cooling-lag buckling under UG-35.2.',
    cta: 'Model Retort F0',
    ctaClass: 'bg-rose-700 hover:bg-rose-800 text-white'
  },
  {
    slug: 'commercial-cold-plasma-decontamination-modeler',`,
    'src/pages/tools/index.astro'
  );
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  if ((content.match(/slug: 'commercial-retort-autoclave-botulinum-modeler'/g) || []).length === 3) return content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',
        isNew: true,
        badge: 'FDA 21 CFR 113 · 9 CFR 431 · ASME',
        badgeClass: 'bg-rose-700 text-white',
        title: 'Simulador de Autoclave Retorta F0 y Cierres',
        desc: 'Modele F0 12-D, purga de aire, sobrepresión y pandeo por enfriamiento bajo UG-35.2.',
        cta: 'Modelar Retorta F0',
        ctaClass: 'bg-rose-700 hover:bg-rose-800 text-white'
      },
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',
        isNew: true,
        badge: 'FDA 21 CFR 113 · 9 CFR 431 · ASME',
        badgeClass: 'bg-rose-700 text-white',
        title: '商用高压杀菌釜 F0 与卷封应力模拟器',
        desc: '量化 12-D F0、排气除空、空气反压、降温滞后压差与 UG-35.2 门联锁。',
        cta: '模拟杀菌釜 F0',
        ctaClass: 'bg-rose-700 hover:bg-rose-800 text-white'
      },
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-retort-autoclave-botulinum-modeler',
        isNew: true,
        badge: 'FDA 21 CFR 113 · 9 CFR 431 · ASME',
        badgeClass: 'bg-rose-700 text-white',
        title: '業務用高圧レトルト F0・巻締応力シミュレーター',
        desc: '12-D F0・排気・過圧・冷却圧降ラグ・UG-35.2 扉インターロックを解析。',
        cta: 'レトルトを診断',
        ctaClass: 'bg-rose-700 hover:bg-rose-800 text-white'
      },
      {
        slug: 'commercial-cold-plasma-decontamination-modeler',`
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
  if (!out.includes("| 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdPlasma'",
      "  | 'commercialRetortAutoclave'\n  | 'commercialColdPlasma'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-cold-plasma|cold-plasma-ozone-no2)/.test(toolMatchSlug)) {',
      `if (/(commercial-retort-autoclave|retort-autoclave-botulinum)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRetortAutoclave';
} else if (/(ballerina-farm-jar-seal|aldi-priano-tortelloni)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-cold-plasma|cold-plasma-ozone-no2)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialRetortAutoclave: {')) {
    out = replaceOnce(
      out,
      '  commercialColdPlasma: {',
      `  commercialRetortAutoclave: {
    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',
    icon: '🧪',
    title: 'Commercial Retort Autoclave F0 & Can Seam Stress Modeler',
    description: 'Model 12-D F0 thermal sterilization, steam venting, overpressure, cooling-lag buckling, FDA 21 CFR Part 113 & ASME UG-35.2 interlocks.',
    cta: 'Model Retort F0'
  },
  commercialColdPlasma: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdPlasma'",
      "  | 'commercialRetortAutoclave'\n  | 'commercialColdPlasma'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-cold-plasma|cold-plasma-ozone-no2)/.test(toolMatchSlug)) {',
      `if (/(commercial-retort-autoclave|retort-autoclave-botulinum)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRetortAutoclave';
} else if (/(ballerina-farm-jar-seal|aldi-priano-tortelloni)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-cold-plasma|cold-plasma-ozone-no2)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialRetortAutoclave: {')) {
    out = replaceOnce(
      out,
      '  commercialColdPlasma: {',
      `  commercialRetortAutoclave: {
    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',
    icon: '🧪',
    title: isEs ? 'Simulador Retorta Autoclave F0 y Cierres' :
           isPt ? 'Simulador Retorta Autoclave F0 e Recravação' :
           isZh ? '商用高压杀菌釜 F0 与卷封应力模拟器' :
           '業務用高圧レトルト F0・巻締応力シミュレーター',
    description: isEs ? 'Modele F0 12-D, purga, sobrepresión, lag y ASME UG-35.2.' :
                 isPt ? 'Modele F0 12-D, purga, contrapressão, lag e ASME UG-35.2.' :
                 isZh ? '量化 12-D F0、排气、反压、降温滞后与 ASME UG-35.2。' :
                 '12-D F0・排気・過圧・冷却ラグ・ASME UG-35.2 を解析。',
    cta: isEs ? 'Modelar Retorta F0' : isPt ? 'Modelar Retorta F0' : isZh ? '模拟杀菌釜 F0' : 'レトルトを診断'
  },
  commercialColdPlasma: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdPlasma'",
      "  | 'commercialRetortAutoclave'\n  | 'commercialColdPlasma'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      'if (/(cold-plasma-vs-uv-c-thermal-sanitation|pet-ldpe-laminate-vs-thin-ldpe-plasma-barrier|high-oxygen-map-vs-nitrogen-enriched-map-food-safety|cold-plasma|plasma-decontamination|dbd-plasma)/.test(toolMatchSlug)) {',
      `if (/(retort-autoclave|retort-pouch|double-seam|low-acid-canning)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRetortAutoclave';
} else if (/(cold-plasma-vs-uv-c-thermal-sanitation|pet-ldpe-laminate-vs-thin-ldpe-plasma-barrier|high-oxygen-map-vs-nitrogen-enriched-map-food-safety|cold-plasma|plasma-decontamination|dbd-plasma)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialRetortAutoclave: {')) {
    out = replaceOnce(
      out,
      '  commercialColdPlasma: {',
      `  commercialRetortAutoclave: {
    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',
    icon: '🧪',
    title: 'Commercial Retort Autoclave F0 & Can Seam Stress Modeler',
    description: 'Model 12-D F0 thermal sterilization, steam venting, overpressure, cooling-lag buckling, FDA 21 CFR Part 113 & ASME UG-35.2 interlocks.',
    cta: 'Model Retort F0'
  },
  commercialColdPlasma: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdPlasma'",
      "  | 'commercialRetortAutoclave'\n  | 'commercialColdPlasma'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialRetortAutoclave'")) {
    out = replaceOnce(
      out,
      'if (/(cold-plasma-vs-uv-c-thermal-sanitation|pet-ldpe-laminate-vs-thin-ldpe-plasma-barrier|high-oxygen-map-vs-nitrogen-enriched-map-food-safety|cold-plasma|plasma-decontamination|dbd-plasma)/.test(toolMatchSlug)) {',
      `if (/(retort-autoclave|retort-pouch|double-seam|low-acid-canning)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialRetortAutoclave';
} else if (/(cold-plasma-vs-uv-c-thermal-sanitation|pet-ldpe-laminate-vs-thin-ldpe-plasma-barrier|high-oxygen-map-vs-nitrogen-enriched-map-food-safety|cold-plasma|plasma-decontamination|dbd-plasma)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialRetortAutoclave: {')) {
    out = replaceOnce(
      out,
      '  commercialColdPlasma: {',
      `  commercialRetortAutoclave: {
    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',
    icon: '🧪',
    title: isEs ? 'Simulador Retorta Autoclave F0 y Cierres' :
           isPt ? 'Simulador Retorta Autoclave F0 e Recravação' :
           isZh ? '商用高压杀菌釜 F0 与卷封应力模拟器' :
           '業務用高圧レトルト F0・巻締応力シミュレーター',
    description: isEs ? 'Modele F0 12-D, purga, sobrepresión, lag y ASME UG-35.2.' :
                 isPt ? 'Modele F0 12-D, purga, contrapressão, lag e ASME UG-35.2.' :
                 isZh ? '量化 12-D F0、排气、反压、降温滞后与 ASME UG-35.2。' :
                 '12-D F0・排気・過圧・冷却ラグ・ASME UG-35.2 を解析。',
    cta: isEs ? 'Modelar Retorta F0' : isPt ? 'Modelar Retorta F0' : isZh ? '模拟杀菌釜 F0' : 'レトルトを診断'
  },
  commercialColdPlasma: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-retort-autoclave-botulinum-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-cold-plasma-decontamination-modeler/',",
    `  {
    path: '/tools/commercial-retort-autoclave-botulinum-modeler/',
    title: 'Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler',
    description: 'Model 12-D F0 thermal sterilization, steam venting, water-immersion overpressure, cooling-lag buckling, FDA 21 CFR Part 113, USDA 9 CFR Part 431 & ASME UG-35.2.',
    date: '2026-12-28'
  },
  {
    path: '/tools/commercial-cold-plasma-decontamination-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13412+ static pages**', '**13427+ static pages**')
    .replace('**113 Google-indexed everyday consumer tools**', '**114 Google-indexed everyday consumer tools**')
    .replace('**209 evergreen guides per language** (1,045 localized articles)', '**212 evergreen guides per language** (1,060 localized articles)')
    .replace('All **113 Google-indexed everyday consumer diagnostic tools**', 'All **114 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-retort-autoclave-botulinum-f0-asme-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Cold Plasma Safety Guide: FDA 21 CFR 173.368, OSHA Ozone, NIOSH NO2 & EU 2015/2283](https://isitkitchensafe.com/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/):',
      `- [Commercial Retort Autoclave Safety Guide: FDA 21 CFR 113, 9 CFR 431 & ASME UG-35.2](https://isitkitchensafe.com/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/): Clarifies 21 CFR § 113.40(a)/(b)/(e)/(j), § 113.89 process deviations, USDA-FSIS 9 CFR Part 431 (replacing §§ 318.300/381.300), 12-D F0 kinetics, and ASME UG-35.2 door interlocks.
- [Ballerina Farm Jar Recall (Dec 24, 2026): Compromised Seals & FDA Guide](https://isitkitchensafe.com/blog/ballerina-farm-jar-seal-botulism-fda-recall-2026-guide/): Voluntary FDA-posted recall of 16 oz Tomato Relish (lot 120426) & Chunky Pear & Apple Sauce (lots 112026, 112526, 120426) in Utah, refund via 385-223-2009 / support@ballerinafarm.com, double-bag disposal.
- [ALDI Priano Tortelloni Recall (Nov 2026): Lot T9101926 & Cold-Chain Guide](https://isitkitchensafe.com/blog/aldi-priano-tortelloni-botulism-fda-recall-2026-guide/): FDA-posted Nov 16/17, 2026 recall (9 oz Carbonara & Herb & Cheese, AL/GA/NC/SC, Best By 12/18/2026, hotline 844-484-0332).
- [Commercial Cold Plasma Safety Guide: FDA 21 CFR 173.368, OSHA Ozone, NIOSH NO2 & EU 2015/2283](https://isitkitchensafe.com/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-retort-autoclave-botulinum-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler](https://isitkitchensafe.com/tools/commercial-cold-plasma-decontamination-modeler/):',
      `- [Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler](https://isitkitchensafe.com/tools/commercial-retort-autoclave-botulinum-modeler/): Model 12-D F0 thermal kinetics, steam venting, water-immersion overpressure, cooling-lag buckling, FDA 21 CFR Part 113, USDA 9 CFR Part 431 & ASME UG-35.2 in 5 languages.
- [Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler](https://isitkitchensafe.com/tools/commercial-cold-plasma-decontamination-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13412\+ static pages\*\*/g, '**13427+ static pages**')
    .replace(/\*\*13,412\+ Static Pages\*\*/g, '**13,427+ Static Pages**')
    .replace(/\*\*113 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**114 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(113 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (114 Google-Indexed Tools)')
    .replace(/\*\*113 Home Kitchen Safety\*\* \+ \*\*97 Commercial & Industrial Engineering Lab\*\*/g, '**114 Home Kitchen Safety** + **96 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*113 Home Kitchen Safety\*\* \+ \*\*97 Commercial Engineering\*\*/g, '**114 Home Kitchen Safety** + **96 Commercial Engineering**')
    .replace(/\*\*113 Google-indexed Consumer Utilities\*\*/g, '**114 Google-indexed Consumer Utilities**')
    .replace(/\*\*113 high-utility consumer tools\*\*/g, '**114 high-utility consumer tools**')
    .replace(/\*\*209 evergreen guides × 5 languages = 1,045 localized articles\*\*/g, '**212 evergreen guides × 5 languages = 1,060 localized articles**')
    .replace(/\*\*209 Evergreen Guides × 5 Languages = 1,045 Articles\*\*/g, '**212 Evergreen Guides × 5 Languages = 1,060 Articles**')
    .replace(/\*\*209 Evergreen Multilingual Blog Guides\*\*/g, '**212 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-retort-autoclave-botulinum-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler** (`commercial-cold-plasma-decontamination-modeler`)',
      `- **Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler** (\`commercial-retort-autoclave-botulinum-modeler\`)
- **Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler** (\`commercial-cold-plasma-decontamination-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 140 elevation & cross-linking complete.');
