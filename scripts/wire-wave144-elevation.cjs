#!/usr/bin/env node
/**
 * Wave 144 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #116 (commercial-continuous-puvc-disinfection-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Cleans hallucinated 3-A 54-02 / NSF/ANSI 55 labels from existing Tool 116 cards in EN + ES + PT + ZH-CN + JA
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,507+ pages, 116 consumer tools, 218 guides x 5 = 1,090 articles)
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
  if (!out.includes("slug: 'commercial-continuous-puvc-disinfection-modeler'")) {
    out = replaceOnce(
      out,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-puvc-disinfection-modeler',
    isNew: true,
    badge: 'FDA § 179.39 / § 179.41 · 3-A 74-07',
    badgeClass: 'bg-sky-700 text-white',
    title: 'Continuous Pulsed UV-C Fluid Disinfection Modeler',
    desc: 'Model Beer-Lambert d_90 (10/α), CPD photolysis, Re ≥ 2,200 flow, quartz fouling & accurate FDA/3-A scope.',
    cta: 'Model UV-C Reactor',
    ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
  },
  {
    slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`,
      'src/pages/tools/index.astro hero'
    );
  }
  out = out.replace(
    'FDA 21 CFR &sect; 179.39 &bull; 3-A 54-02 &bull; NSF/ANSI 55',
    'FDA § 179.39 / § 179.41 &bull; 3-A 74-07 &amp; 63-04'
  );
  out = out.replace(
    '3-A Sanitary 54-02 &bull; Suprasil 311 Quartz',
    '3-A 74-07 &amp; 63-04 &bull; Suprasil 311 Quartz'
  );
  return out;
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-continuous-puvc-disinfection-modeler'/g) || []).length < 3) {
    const replacements = [
      {
        label: 'es heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',
        isNew: true,
        badge: 'FDA § 179.39 / § 179.41 · 3-A 74-07',
        badgeClass: 'bg-sky-700 text-white',
        title: 'Simulador UV-C Pulsada de Fluidos',
        desc: 'Modele d_90 (10/α), dímeros CPD, flujo Re ≥ 2.200 y ensuciamiento de cuarzo.',
        cta: 'Modelar UV-C',
        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
      },
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`
      },
      {
        label: 'zh-cn heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',
        isNew: true,
        badge: 'FDA § 179.39 / § 179.41 · 3-A 74-07',
        badgeClass: 'bg-sky-700 text-white',
        title: '连续脉冲 UV-C 流体杀菌模拟器',
        desc: '解析 d_90 (10/α)、CPD 光解、Re ≥ 2,200 湍流与石英结垢。',
        cta: '模拟 UV-C',
        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
      },
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`
      },
      {
        label: 'ja heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',
        isNew: true,
        badge: 'FDA § 179.39 / § 179.41 · 3-A 74-07',
        badgeClass: 'bg-sky-700 text-white',
        title: '連続パルス UV-C 流体殺菌モデル',
        desc: 'd_90 (10/α)・CPD 光解・Re ≥ 2,200 乱流・石英汚れを解析。',
        cta: 'UV-C を診断',
        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
      },
      {
        slug: 'commercial-continuous-cold-gaseous-ozone-modeler',`
      }
    ];

    let searchFrom = 0;
    for (const r of replacements) {
      const idx = out.indexOf(r.target, searchFrom);
      if (idx === -1) throw new Error(`Missing anchor in [lang]/tools/index.astro (${r.label})`);
      out = out.slice(0, idx) + r.replacement + out.slice(idx + r.target.length);
      searchFrom = idx + r.replacement.length;
    }
  }

  // Fix legacy hallucinated 3-A 54-02 / NSF/ANSI 55 labels across ES/PT/ZH-CN/JA tool116 cards
  out = out.replaceAll(
    'tool116Sub: "FDA 21 CFR § 179.39 • 3-A 54-02 • NSF/ANSI 55",',
    'tool116Sub: "FDA § 179.39 / § 179.41 • 3-A 74-07 & 63-04",'
  );
  out = out.replaceAll('3-A 卫生标准 54-02 石英结垢防控', '3-A 74-07 / 63-04 与石英结垢防控');
  out = out.replaceAll('3-A サニタリー基準 54-02 石英ファウリング', '3-A 74-07・63-04・石英ファウリング');
  return out;
});

// 3. src/pages/blog/[slug].astro
updateFile('src/pages/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdGaseousOzone'",
      "  | 'commercialPuvcDisinfection'\n  | 'commercialColdGaseousOzone'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-cold-gaseous-ozone|cold-gaseous-ozone-osha)/.test(toolMatchSlug)) {',
      `if (/(commercial-puvc-fluid-disinfection|puvc-fluid-disinfection)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPuvcDisinfection';
} else if (/(eu-rasff-2026-9386|eu-rasff-2026-7582)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-cold-gaseous-ozone|cold-gaseous-ozone-osha)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialPuvcDisinfection: {')) {
    out = replaceOnce(
      out,
      '  commercialColdGaseousOzone: {',
      `  commercialPuvcDisinfection: {
    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',
    icon: '💡',
    title: 'Continuous Pulsed UV-C Fluid Disinfection Modeler',
    description: 'Model Beer-Lambert d_90 (10/α), CPD photolysis, FDA 21 CFR § 179.39 (Re ≥ 2,200) vs. § 179.41 & quartz fouling.',
    cta: 'Model UV-C Reactor'
  },
  commercialColdGaseousOzone: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdGaseousOzone'",
      "  | 'commercialPuvcDisinfection'\n  | 'commercialColdGaseousOzone'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-cold-gaseous-ozone|cold-gaseous-ozone-osha)/.test(toolMatchSlug)) {',
      `if (/(commercial-puvc-fluid-disinfection|puvc-fluid-disinfection)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPuvcDisinfection';
} else if (/(eu-rasff-2026-9386|eu-rasff-2026-7582)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(commercial-cold-gaseous-ozone|cold-gaseous-ozone-osha)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialPuvcDisinfection: {')) {
    out = replaceOnce(
      out,
      '  commercialColdGaseousOzone: {',
      `  commercialPuvcDisinfection: {
    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',
    icon: '💡',
    title: isEs ? 'Simulador UV-C Pulsada de Fluidos' :
           isPt ? 'Simulador UV-C Pulsada de Fluidos' :
           isZh ? '连续脉冲 UV-C 流体杀菌模拟器' :
           '連続パルス UV-C 流体殺菌モデル',
    description: isEs ? 'Modele d_90 (10/α), dímeros CPD y FDA § 179.39 / § 179.41.' :
                 isPt ? 'Modele d_90 (10/α), dímeros CPD e FDA § 179.39 / § 179.41.' :
                 isZh ? '解析 d_90 (10/α)、CPD 光解与 FDA § 179.39 / § 179.41。' :
                 'd_90 (10/α)・CPD 光解・FDA § 179.39 / § 179.41 を解析。',
    cta: isEs ? 'Modelar UV-C' : isPt ? 'Modelar UV-C' : isZh ? '模拟 UV-C' : 'UV-C を診断'
  },
  commercialColdGaseousOzone: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdGaseousOzone'",
      "  | 'commercialPuvcDisinfection'\n  | 'commercialColdGaseousOzone'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      'if (/(gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation|hopcalite-catalyst-vs-activated-carbon-ozone-destructor|ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt|gaseous-ozone|hopcalite|ozone-conveyor)/.test(toolMatchSlug)) {',
      `if (/(puvc|pulsed-uv-c|uv-c-fluid|quartz-sleeve)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPuvcDisinfection';
} else if (/(gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation|hopcalite-catalyst-vs-activated-carbon-ozone-destructor|ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt|gaseous-ozone|hopcalite|ozone-conveyor)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialPuvcDisinfection: {')) {
    out = replaceOnce(
      out,
      '  commercialColdGaseousOzone: {',
      `  commercialPuvcDisinfection: {
    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',
    icon: '💡',
    title: 'Continuous Pulsed UV-C Fluid Disinfection Modeler',
    description: 'Model Beer-Lambert d_90 (10/α), CPD photolysis, FDA 21 CFR § 179.39 (Re ≥ 2,200) vs. § 179.41 & quartz fouling.',
    cta: 'Model UV-C Reactor'
  },
  commercialColdGaseousOzone: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      "  | 'commercialColdGaseousOzone'",
      "  | 'commercialPuvcDisinfection'\n  | 'commercialColdGaseousOzone'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPuvcDisinfection'")) {
    out = replaceOnce(
      out,
      'if (/(gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation|hopcalite-catalyst-vs-activated-carbon-ozone-destructor|ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt|gaseous-ozone|hopcalite|ozone-conveyor)/.test(toolMatchSlug)) {',
      `if (/(puvc|pulsed-uv-c|uv-c-fluid|quartz-sleeve)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPuvcDisinfection';
} else if (/(gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation|hopcalite-catalyst-vs-activated-carbon-ozone-destructor|ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt|gaseous-ozone|hopcalite|ozone-conveyor)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialPuvcDisinfection: {')) {
    out = replaceOnce(
      out,
      '  commercialColdGaseousOzone: {',
      `  commercialPuvcDisinfection: {
    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',
    icon: '💡',
    title: isEs ? 'Simulador UV-C Pulsada de Fluidos' :
           isPt ? 'Simulador UV-C Pulsada de Fluidos' :
           isZh ? '连续脉冲 UV-C 流体杀菌模拟器' :
           '連続パルス UV-C 流体殺菌モデル',
    description: isEs ? 'Modele d_90 (10/α), dímeros CPD y FDA § 179.39 / § 179.41.' :
                 isPt ? 'Modele d_90 (10/α), dímeros CPD e FDA § 179.39 / § 179.41.' :
                 isZh ? '解析 d_90 (10/α)、CPD 光解与 FDA § 179.39 / § 179.41。' :
                 'd_90 (10/α)・CPD 光解・FDA § 179.39 / § 179.41 を解析。',
    cta: isEs ? 'Modelar UV-C' : isPt ? 'Modelar UV-C' : isZh ? '模拟 UV-C' : 'UV-C を診断'
  },
  commercialColdGaseousOzone: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-continuous-puvc-disinfection-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',",
    `  {
    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',
    title: 'Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler',
    description: 'Model continuous UV-C (253.7 nm, FDA 21 CFR § 179.39, Re ≥ 2,200) and pulsed xenon (§ 179.41, ≤2 ms / ≤12 J/cm²) liquid food disinfection, Beer-Lambert d_90 = 10/α, CPD photolysis & 3-A 74-07/63-04 hardware.',
    date: '2026-12-28'
  },
  {
    path: '/tools/commercial-continuous-cold-gaseous-ozone-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13492+ static pages**', '**13507+ static pages**')
    .replace('**115 Google-indexed everyday consumer tools**', '**116 Google-indexed everyday consumer tools**')
    .replace('**215 evergreen guides per language** (1,075 localized articles)', '**218 evergreen guides per language** (1,090 localized articles)')
    .replace('All **115 Google-indexed everyday consumer diagnostic tools**', 'All **116 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial Cold Gaseous Ozone Safety Guide: FDA 21 CFR 173.368, OSHA, NIOSH & ACGIH](https://isitkitchensafe.com/blog/commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide/):',
      `- [Commercial UV-C & Pulsed Light Liquid Food Safety Guide: FDA 21 CFR 179.39, 179.41 & 3-A](https://isitkitchensafe.com/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/): Distinguishes LP Hg 253.7 nm (Re ≥ 2,200), pulsed xenon (≤2 ms / ≤12.0 J/cm²), Part 120 5-log, NSF/ANSI 55 water-only scope, PMO dairy rules, Beer-Lambert d_90 = 10/α, and 3-A 74-07 / 63-04 hardware.
- [EU RASFF #2026.9386 Nylon Serving Spatula MDA Alert: EU 10/2011, 2020/1245 & 284/2011 Guide](https://isitkitchensafe.com/blog/eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide/): Oct 21, 2026 Belgium FASFC notification (origin China) on 4,4′-diaminodiphenylmethane (MDA) migration, 0.002 mg/kg LOD, and stainless/wood/platinum-silicone swaps.
- [EU RASFF #2026.7582 Overall Migration Alert (Türkiye): Reg. (EU) 10/2011 10 mg/dm² Guide](https://isitkitchensafe.com/blog/eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide/): Aug 27, 2026 Italy notification (15 vs. 10 mg/dm² overall migration), food-simulant testing, and inert tableware swaps.
- [Commercial Cold Gaseous Ozone Safety Guide: FDA 21 CFR 173.368, OSHA, NIOSH & ACGIH](https://isitkitchensafe.com/blog/commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-continuous-puvc-disinfection-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-gaseous-ozone-modeler/):',
      `- [Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler](https://isitkitchensafe.com/tools/commercial-continuous-puvc-disinfection-modeler/): Model Beer-Lambert d_90 (10/α), CPD photolysis, FDA 21 CFR § 179.39 (Re ≥ 2,200) vs. § 179.41, quartz fouling & 3-A 74-07/63-04 in 5 languages.
- [Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-gaseous-ozone-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13492\+ static pages\*\*/g, '**13507+ static pages**')
    .replace(/\*\*13,492\+ Static Pages\*\*/g, '**13,507+ Static Pages**')
    .replace(/\*\*115 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**116 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(115 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (116 Google-Indexed Tools)')
    .replace(/\*\*115 Home Kitchen Safety\*\* \+ \*\*95 Commercial & Industrial Engineering Lab\*\*/g, '**116 Home Kitchen Safety** + **94 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*115 Home Kitchen Safety\*\* \+ \*\*95 Commercial Engineering\*\*/g, '**116 Home Kitchen Safety** + **94 Commercial Engineering**')
    .replace(/\*\*115 Google-indexed Consumer Utilities\*\*/g, '**116 Google-indexed Consumer Utilities**')
    .replace(/\*\*115 high-utility consumer tools\*\*/g, '**116 high-utility consumer tools**')
    .replace(/\*\*215 evergreen guides × 5 languages = 1,075 localized articles\*\*/g, '**218 evergreen guides × 5 languages = 1,090 localized articles**')
    .replace(/\*\*215 Evergreen Guides × 5 Languages = 1,075 Articles\*\*/g, '**218 Evergreen Guides × 5 Languages = 1,090 Articles**')
    .replace(/\*\*215 Evergreen Multilingual Blog Guides\*\*/g, '**218 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-continuous-puvc-disinfection-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler** (`commercial-continuous-cold-gaseous-ozone-modeler`)',
      `- **Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler** (\`commercial-continuous-puvc-disinfection-modeler\`)
- **Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler** (\`commercial-continuous-cold-gaseous-ozone-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 144 elevation & cross-linking complete.');
