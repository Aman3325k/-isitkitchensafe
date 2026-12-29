#!/usr/bin/env node
/**
 * Wave 148 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #118 (commercial-continuous-cold-hydrodynamic-cavitation-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Cleans legacy blanket >5.0-log / 3-A Ra < 0.4 µm / PMO claims from Tool 121 hub cards & EN FAQ
 * - Wires contextual routing (commercialChc, migrationPredictor, cannedFoodBpa) in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,587+ pages, 118 consumer tools, 224 guides x 5 = 1,120 articles)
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
  if (!out.includes("slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler'")) {
    out = replaceOnce(
      out,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler',
    isNew: true,
    badge: 'Empirical CHC Model · 3-A 04-05/04-06',
    badgeClass: 'bg-cyan-700 text-white',
    title: 'Continuous Cold Hydrodynamic Cavitation (CHC) Modeler',
    desc: 'Model σ = (P_back−P_v)/ΔP, collapse pressure, ΔT (~0.025 °C/bar floor), OSHA 1910.95 SPL & FDA PMO boundaries.',
    cta: 'Model CHC Reactor',
    ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
  },
  {
    slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`,
      'src/pages/tools/index.astro hero'
    );
  }
  // Clean Tool 121 FAQ and Card
  out = out.replace(
    'It models dimensionless cavitation numbers (σ) across rotor-stator SPR and multi-orifice venturi geometries, calculates Rayleigh-Plesset micro-bubble asymmetric collapse dynamics generating localized micro-jets (>100 m/s) and shockwave pressures (>1,000 to 3,000 bar), quantifies sonochemical water homolysis generating reactive hydroxyl radicals (•OH), predicts log10 inactivation of Listeria monocytogenes, E. coli O157:H7, and Salmonella, models turbulent shear strain rates (γ̇ > 10⁵ s⁻¹) reducing fat globule and particle sizes below 180 nm, monitors adiabatic viscous dissipation heating to keep bulk temperatures strictly below non-thermal denaturation limits (<45°C), and audits 3-A Sanitary Standards 04-05 and EHEDG Class 1 CIP/SIP cleanability.',
    'It provides an illustrative empirical screening model of dimensionless cavitation number (σ = [P_back − P_v]/ΔP), shockwave collapse pressures, •OH radical flux, matrix-dependent log10 estimates, droplet D4,3 (< 200 nm), isenthalpic throttling ΔT (~0.025 °C/bar) vs. shaft-work/rotor heating, OSHA 29 CFR § 1910.95 acoustic noise (85/90 dBA), and 3-A 04-05/04-06 (Ra ≤ 0.8 µm / 32 µin baseline) & EHEDG Doc 8/17 design criteria. Standalone cold CHC is not approved as a blanket FDA Grade 'A' PMO pasteurization substitute.'
  );
  out = out.replace(
    '3-A 04-05 &bull; EHEDG Doc 8 &bull; ASME B31.3',
    '3-A 04-05/04-06 &bull; Empirical Model &bull; OSHA 1910.95'
  );
  out = out.replace(
    'Models continuous high-pressure cold hydrodynamic cavitation (CHC) non-thermal sterilization and nano-texturizing for liquid foods (dairy milk, citrus juices, plant milks, and purees). Calculates cavitation number (σ), bubble collapse shockwaves (&gt;1,000 bar), hydroxyl radical flux (•OH), pathogen log10 reduction, sub-200nm nano-emulsion droplet size, and 3-A sanitary compliance.',
    'Empirical screening model of continuous cold hydrodynamic cavitation (CHC) for dairy, juices, plant milks, and purees. Models σ = (P_back−P_v)/ΔP, isenthalpic vs. shaft-work ΔT, D4,3 nano-emulsions, OSHA 1910.95 SPL, 3-A 04-05/04-06 (Ra ≤ 0.8 µm), and FDA PMO boundaries.'
  );
  out = out.replace(
    '<span class="font-medium text-ink">&gt; 5.0 log₁₀ Kill &bull; Listeria, E. coli &amp; Salmonella</span>',
    '<span class="font-medium text-ink">Empirical Estimate &bull; Not Blanket PMO</span>'
  );
  out = out.replace(
    '<span class="font-medium text-ink">&lt; 180 nm D_4,3 &bull; Non-Thermal (&Delta;T &lt; 6°C)</span>',
    '<span class="font-medium text-ink">&lt; 200 nm D4,3 &bull; ΔT_ideal ≈ 0.025 °C/bar</span>'
  );
  return out;
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler'/g) || []).length < 3) {
    const replacements = [
      {
        label: 'es heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler',
        isNew: true,
        badge: 'Modelo Empírico CHC · 3-A 04-05/04-06',
        badgeClass: 'bg-cyan-700 text-white',
        title: 'Simulador Continuo CHC',
        desc: 'Modele σ, ΔT (~0,025 °C/bar), ruido OSHA 1910.95 y límites FDA PMO.',
        cta: 'Modelar CHC',
        ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
      },
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`
      },
      {
        label: 'zh-cn heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler',
        isNew: true,
        badge: 'CHC 经验模型 · 3-A 04-05/04-06',
        badgeClass: 'bg-cyan-700 text-white',
        title: '连续冷态水力空化 (CHC) 模拟器',
        desc: '解析 σ、等焓温升、OSHA 噪声与 FDA PMO 法规边界。',
        cta: '模拟 CHC',
        ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
      },
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`
      },
      {
        label: 'ja heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler',
        isNew: true,
        badge: 'CHC 経験モデル · 3-A 04-05/04-06',
        badgeClass: 'bg-cyan-700 text-white',
        title: '連続冷態水力キャビテーションモデル',
        desc: 'σ・ΔT・OSHA 騒音・FDA PMO 規制境界を解析。',
        cta: 'CHC を診断',
        ctaClass: 'bg-cyan-700 hover:bg-cyan-800 text-white'
      },
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',`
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

  // Clean legacy blanket >5.0-log / 3-A card labels
  out = out.replaceAll(
    'tool121Sub: "3-A 04-05 • EHEDG Doc 8 & 17 • ASME B31.3",',
    'tool121Sub: "3-A 04-05/04-06 • Empirical Model • OSHA 1910.95",'
  );
  out = out.replace(
    'tool121OutVal: "> 5,0 log₁₀ Kill • < 180 nm D_4,3",',
    'tool121OutVal: "Estimación empírica • No PMO único • < 200 nm",'
  );
  out = out.replace(
    'tool121OutVal: "> 5,0 log₁₀ Kill • < 180 nm D_4,3",',
    'tool121OutVal: "Estimativa empírica • Não PMO único • < 200 nm",'
  );
  out = out.replace(
    'tool121OutVal: "> 5.0 log₁₀ Kill • < 180 nm D_4,3",',
    'tool121OutVal: "经验估算 • 非 PMO 通用替代 • < 200 nm",'
  );
  out = out.replace(
    'tool121OutVal: "> 5.0 log₁₀ Kill • < 180 nm D_4,3",',
    'tool121OutVal: "経験推定 • PMO 単独代替不可 • < 200 nm",'
  );
  return out;
});

// 3. src/pages/blog/[slug].astro
updateFile('src/pages/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("recommendedToolKey = 'commercialChc'")) {
    out = replaceOnce(
      out,
      'if (/(plasma-activated-water|paw-fda-fsis)/.test(toolMatchSlug)) {',
      `if (/(cold-hydrodynamic-cavitation|3a-04-05-pmo)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialChc';
} else if (/(eu-regulation-2026-2695|moah-food-packaging)/.test(toolMatchSlug)) {
  recommendedToolKey = 'migrationPredictor';
} else if (/(efsa-2026-bisphenols|e10368)/.test(toolMatchSlug)) {
  recommendedToolKey = 'cannedFoodBpa';
} else if (/(plasma-activated-water|paw-fda-fsis)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialChc: {')) {
    out = replaceOnce(
      out,
      '  commercialPaw: {',
      `  commercialChc: {
    path: '/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/',
    icon: '🌀',
    title: 'Continuous Cold Hydrodynamic Cavitation (CHC) Modeler',
    description: 'Model σ = (P_back−P_v)/ΔP, shockwave collapse, ΔT (~0.025 °C/bar floor), OSHA 1910.95 noise & 3-A 04-05/04-06 basis.',
    cta: 'Model CHC Reactor'
  },
  commercialPaw: {`,
      'blog/[slug].astro catalog'
    );
  }
  if (!out.includes("| 'migrationPredictor'")) {
    out = replaceOnce(out, "  | 'commercialChc'", "  | 'migrationPredictor'\n  | 'commercialChc'", 'blog migrationPredictor union');
  }
  if (!out.includes('migrationPredictor: {')) {
    out = replaceOnce(
      out,
      '  commercialChc: {',
      `  migrationPredictor: {
    path: '/tools/food-contact-migration-predictor/',
    icon: '🧪',
    title: 'Food Contact Migration Predictor',
    description: 'Model heat, fat, acidic simulant transfer & EU packaging migration thresholds (incl. MOAH & 0.05 mg/kg tiers).',
    cta: 'Check Migration Risk'
  },
  commercialChc: {`,
      'blog migrationPredictor catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialChc'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPaw'",
      "  | 'commercialChc'\n  | 'commercialPaw'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialChc'")) {
    out = replaceOnce(
      out,
      'if (/(plasma-activated-water|paw-fda-fsis)/.test(toolMatchSlug)) {',
      `if (/(cold-hydrodynamic-cavitation|3a-04-05-pmo)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialChc';
} else if (/(eu-regulation-2026-2695|moah-food-packaging)/.test(toolMatchSlug)) {
  recommendedToolKey = 'migrationPredictor';
} else if (/(efsa-2026-bisphenols|e10368)/.test(toolMatchSlug)) {
  recommendedToolKey = 'cannedFoodBpa';
} else if (/(plasma-activated-water|paw-fda-fsis)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialChc: {')) {
    out = replaceOnce(
      out,
      '  commercialPaw: {',
      `  commercialChc: {
    path: '/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/',
    icon: '🌀',
    title: isEs ? 'Simulador Continuo CHC' :
           isPt ? 'Simulador Contínuo CHC' :
           isZh ? '连续冷态水力空化 (CHC) 模拟器' :
           '連続冷態水力キャビテーションモデル',
    description: isEs ? 'Modele σ, ΔT, ruido OSHA 1910.95 y base 3-A 04-05/04-06.' :
                 isPt ? 'Modele σ, ΔT, ruído OSHA 1910.95 e base 3-A 04-05/04-06.' :
                 isZh ? '解析 σ、ΔT、OSHA 1910.95 噪声与 3-A 04-05/04-06 基准。' :
                 'σ・ΔT・OSHA 1910.95 騒音・3-A 04-05/04-06 基準を解析。',
    cta: isEs ? 'Modelar CHC' : isPt ? 'Modelar CHC' : isZh ? '模拟 CHC' : 'CHC を診断'
  },
  commercialPaw: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  if (!out.includes("| 'migrationPredictor'")) {
    out = replaceOnce(out, "  | 'commercialChc'", "  | 'migrationPredictor'\n  | 'commercialChc'", '[lang]/blog migrationPredictor union');
  }
  if (!out.includes('migrationPredictor: {')) {
    out = replaceOnce(
      out,
      '  commercialChc: {',
      `  migrationPredictor: {
    path: '/tools/food-contact-migration-predictor/',
    icon: '🧪',
    title: isEs ? 'Predictor de Migración FCM' :
           isPt ? 'Predictor de Migração FCM' :
           isZh ? '食品接触迁移预测器' :
           'FCM 移行予測シミュレーター',
    description: isEs ? 'Modele calor, grasa y umbrales UE (MOAH y 0,05 mg/kg).' :
                 isPt ? 'Modele calor, gordura e limites UE (MOAH e 0,05 mg/kg).' :
                 isZh ? '评估热、油脂及欧盟迁移阈值（含 MOAH 与 0.05 mg/kg）。' :
                 '熱・脂質と EU 移行閾値（MOAH・0.05 mg/kg）を評価。',
    cta: isEs ? 'Evaluar Migración' : isPt ? 'Avaliar Migração' : isZh ? '评估迁移' : '移行を診断'
  },
  commercialChc: {`,
      '[lang]/blog migrationPredictor catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialChc'")) {
    out = replaceOnce(out, "  | 'commercialPaw'", "  | 'commercialChc'\n  | 'commercialPaw'", 'compare/[slug].astro union');
  }
  if (!out.includes("if (/(hydrodynamic-cavitation|chc-reactor|rotor-stator-cavitation)/.test(toolMatchSlug))")) {
    out = replaceOnce(
      out,
      'if (/(plasma-activated-water-vs-aqueous-ozone-paa-produce-wash|venturi-cavitation-vs-bubbling-column-paw-reactor|in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing|plasma-activated-water|paw-reactor)/.test(toolMatchSlug)) {',
      `if (/(hydrodynamic-cavitation|chc-reactor|rotor-stator-cavitation)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialChc';
} else if (/(plasma-activated-water-vs-aqueous-ozone-paa-produce-wash|venturi-cavitation-vs-bubbling-column-paw-reactor|in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing|plasma-activated-water|paw-reactor)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialChc: {')) {
    out = replaceOnce(
      out,
      '  commercialPaw: {',
      `  commercialChc: {
    path: '/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/',
    icon: '🌀',
    title: 'Continuous Cold Hydrodynamic Cavitation (CHC) Modeler',
    description: 'Model σ = (P_back−P_v)/ΔP, shockwave collapse, ΔT (~0.025 °C/bar floor), OSHA 1910.95 noise & 3-A 04-05/04-06 basis.',
    cta: 'Model CHC Reactor'
  },
  commercialPaw: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialChc'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPaw'",
      "  | 'commercialChc'\n  | 'commercialPaw'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("if (/(hydrodynamic-cavitation|chc-reactor|rotor-stator-cavitation)/.test(toolMatchSlug))")) {
    out = replaceOnce(
      out,
      'if (/(plasma-activated-water-vs-aqueous-ozone-paa-produce-wash|venturi-cavitation-vs-bubbling-column-paw-reactor|in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing|plasma-activated-water|paw-reactor)/.test(toolMatchSlug)) {',
      `if (/(hydrodynamic-cavitation|chc-reactor|rotor-stator-cavitation)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialChc';
} else if (/(plasma-activated-water-vs-aqueous-ozone-paa-produce-wash|venturi-cavitation-vs-bubbling-column-paw-reactor|in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing|plasma-activated-water|paw-reactor)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialChc: {')) {
    out = replaceOnce(
      out,
      '  commercialPaw: {',
      `  commercialChc: {
    path: '/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/',
    icon: '🌀',
    title: isEs ? 'Simulador Continuo CHC' :
           isPt ? 'Simulador Contínuo CHC' :
           isZh ? '连续冷态水力空化 (CHC) 模拟器' :
           '連続冷態水力キャビテーションモデル',
    description: isEs ? 'Modele σ, ΔT, ruido OSHA 1910.95 y base 3-A 04-05/04-06.' :
                 isPt ? 'Modele σ, ΔT, ruído OSHA 1910.95 e base 3-A 04-05/04-06.' :
                 isZh ? '解析 σ、ΔT、OSHA 1910.95 噪声与 3-A 04-05/04-06 基准。' :
                 'σ・ΔT・OSHA 1910.95 騒音・3-A 04-05/04-06 基準を解析。',
    cta: isEs ? 'Modelar CHC' : isPt ? 'Modelar CHC' : isZh ? '模拟 CHC' : 'CHC を診断'
  },
  commercialPaw: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',",
    `  {
    path: '/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/',
    title: 'Commercial Continuous Cold Hydrodynamic Cavitation (CHC) Modeler',
    description: 'Empirical screening model of cold hydrodynamic cavitation (CHC): σ = (P_back−P_v)/ΔP, collapse pressure, ΔT (~0.025 °C/bar floor), OSHA 1910.95 noise, 3-A 04-05/04-06 (Ra ≤ 0.8 µm) & FDA PMO boundaries.',
    date: '2026-12-29'
  },
  {
    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13572+ static pages**', '**13587+ static pages**')
    .replace('**117 Google-indexed everyday consumer tools**', '**118 Google-indexed everyday consumer tools**')
    .replace('**221 evergreen guides per language** (1,105 localized articles)', '**224 evergreen guides per language** (1,120 localized articles)')
    .replace('All **117 Google-indexed everyday consumer diagnostic tools**', 'All **118 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Plasma-Activated Water (PAW) Food Safety Guide: FDA, FSIS 7120.1 & EU 2015/2283](https://isitkitchensafe.com/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/):',
      `- [Cold Hydrodynamic Cavitation (CHC) Safety Guide: 3-A 04-05, EHEDG & FDA PMO](https://isitkitchensafe.com/blog/commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide/): Verified σ window, isenthalpic ΔT ≈ 0.025 °C/bar vs. shaft-work heat, 3-A 04-05/04-06 (Ra ≤ 0.8 µm), OSHA 1910.95 noise & FDA PMO limits.
- [EU Regulation 2026/2695: First Binding MOAH Limits Take Effect January 1, 2027](https://isitkitchensafe.com/blog/eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide/): Dec 9, 2026 package introducing binding C10–C50 MOAH caps (0.50–10.0 mg/kg), Reg. 2026/2696 sampling & Rec. 2026/2698 monitoring.
- [EFSA 2026 Bisphenols Guidance (e10368): Closing the "BPA-Free" Loophole](https://isitkitchensafe.com/blog/efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide/): Oct 16, 2026 EFSA Journal 2026;24(10):e10368 requiring full data even below 0.05 mg/kg to stop regrettable BPS/BPF substitutions.
- [Plasma-Activated Water (PAW) Food Safety Guide: FDA, FSIS 7120.1 & EU 2015/2283](https://isitkitchensafe.com/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/):`,
      'public/llms.txt blog list'
    );
  }
  if (!out.includes('https://isitkitchensafe.com/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/):',
      `- [Commercial Continuous Cold Hydrodynamic Cavitation (CHC) Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-hydrodynamic-cavitation-modeler/): Screen σ = (P_back−P_v)/ΔP, collapse pressure, ΔT (~0.025 °C/bar), OSHA 1910.95 SPL, 3-A 04-05/04-06 (Ra ≤ 0.8 µm) & FDA PMO limits in 5 languages.
- [Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13572\+ static pages\*\*/g, '**13587+ static pages**')
    .replace(/\*\*13,572\+ Static Pages\*\*/g, '**13,587+ Static Pages**')
    .replace(/\*\*117 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**118 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(117 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (118 Google-Indexed Tools)')
    .replace(/\*\*117 Home Kitchen Safety\*\* \+ \*\*93 Commercial & Industrial Engineering Lab\*\*/g, '**118 Home Kitchen Safety** + **92 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*117 Home Kitchen Safety\*\* \+ \*\*93 Commercial Engineering\*\*/g, '**118 Home Kitchen Safety** + **92 Commercial Engineering**')
    .replace(/\*\*117 Google-indexed Consumer Utilities\*\*/g, '**118 Google-indexed Consumer Utilities**')
    .replace(/\*\*117 high-utility consumer tools\*\*/g, '**118 high-utility consumer tools**')
    .replace(/\*\*221 evergreen guides × 5 languages = 1,105 localized articles\*\*/g, '**224 evergreen guides × 5 languages = 1,120 localized articles**')
    .replace(/\*\*221 Evergreen Guides × 5 Languages = 1,105 Articles\*\*/g, '**224 Evergreen Guides × 5 Languages = 1,120 Articles**')
    .replace(/\*\*221 Evergreen Multilingual Blog Guides\*\*/g, '**224 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-continuous-cold-hydrodynamic-cavitation-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler** (`commercial-continuous-cold-atmospheric-plasma-activated-water-modeler`)',
      `- **Commercial Continuous Cold Hydrodynamic Cavitation (CHC) Modeler** (\`commercial-continuous-cold-hydrodynamic-cavitation-modeler\`)
- **Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler** (\`commercial-continuous-cold-atmospheric-plasma-activated-water-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 148 elevation & cross-linking complete.');
