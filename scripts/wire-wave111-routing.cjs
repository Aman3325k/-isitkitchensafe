'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function writeText(rel, content) {
  fs.writeFileSync(path.join(ROOT, rel), content, 'utf8');
}

function detectEol(src, nearIndex = 0) {
  const slice = src.slice(Math.max(0, nearIndex - 200), nearIndex + 200);
  if (slice.includes('\r\n')) return '\r\n';
  if (slice.includes('\n')) return '\n';
  return src.includes('\r\n') ? '\r\n' : '\n';
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function lfPattern(str) {
  return new RegExp(escapeRegExp(str).replace(/\n/g, '\\r?\\n'));
}

function wireCompareTemplate(rel, isLocalized) {
  let src = readText(rel);
  if (src.includes('tempered-opal-glass-vs-melamine-kids-dinnerware')) {
    console.log(`⏭️  ${rel}: Wave 111 routing already wired`);
    return;
  }

  // 1. Add 'melamineFormaldehyde' to RecommendedToolKey union if missing
  if (!src.includes(`'melamineFormaldehyde'`)) {
    const unionRx = lfPattern(`  | 'commercialCombiOvenDescaling'`);
    const unionMatch = unionRx.exec(src);
    if (!unionMatch) throw new Error(`Union anchor not found in ${rel}`);
    const unionEol = detectEol(src, unionMatch.index);
    src = src.replace(
      unionRx,
      `  | 'melamineFormaldehyde'${unionEol}  | 'commercialCombiOvenDescaling'`
    );
  }

  // 2. Wire Wave 111 routes at top of if chain
  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(combi-oven|steam-oven-descaling|boiler-descaling)/.test(toolMatchSlug)) {`;
  const routeRx = lfPattern(routeAnchor);
  const routeMatch = routeRx.exec(src);
  if (!routeMatch) throw new Error(`Route anchor not found in ${rel}`);
  const routeEol = detectEol(src, routeMatch.index);

  const newRoute = [
    `let recommendedToolKey: RecommendedToolKey = 'symbol';`,
    `if (/(sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling|combi-oven|steam-oven-descaling|boiler-descaling)/.test(toolMatchSlug)) {`,
    `  recommendedToolKey = 'commercialCombiOvenDescaling';`,
    `} else if (/(platinum-silicone-vs-natural-latex-baby-bottle-nipples|baby-bottle-nipples)/.test(toolMatchSlug)) {`,
    `  recommendedToolKey = 'babyBottle';`,
    `} else if (/(tempered-opal-glass-vs-melamine-kids-dinnerware|melamine-kids-dinnerware)/.test(toolMatchSlug)) {`,
    `  recommendedToolKey = 'melamineFormaldehyde';`,
    `} else if (/(instant-read-probe-vs-infrared-thermometer-food-safety)/.test(toolMatchSlug)) {`,
    `  recommendedToolKey = 'cookingTemp';`,
    `} else if (/(chlorine-bleach-vs-quat-sanitizer-food-surfaces)/.test(toolMatchSlug)) {`,
    `  recommendedToolKey = 'cleaner';`,
    `} else if (/(combi-oven|steam-oven-descaling|boiler-descaling)/.test(toolMatchSlug)) {`
  ].join(routeEol);
  src = src.replace(routeRx, newRoute);

  // 3. Add melamineFormaldehyde to toolCatalog if missing
  if (!src.includes(`melamineFormaldehyde: {`)) {
    const catRx = lfPattern(`  commercialCombiOvenDescaling: {`);
    const catMatch = catRx.exec(src);
    if (!catMatch) throw new Error(`Catalog anchor not found in ${rel}`);
    const catEol = detectEol(src, catMatch.index);

    const catEntry = isLocalized
      ? [
          `  melamineFormaldehyde: {`,
          `    path: '/tools/dishwasher-melamine-leaching-simulator/',`,
          `    icon: '🍽️',`,
          `    title: isEs ? 'Simulador de Lixiviación de Formaldehído y Melamina' :`,
          `           isPt ? 'Simulador de Lixiviação de Formaldeído e Melamina' :`,
          `           isZh ? '洗碗机密胺餐具甲醛与氰尿酸溶出模拟器' :`,
          `           '食洗機メラミン食器ホルムアルデヒド・シアヌル酸溶出シミュレーター',`,
          `    description: isEs ? 'Modela la migración de formaldehído y melamina por encima de 70 °C y el desgaste por lavado alcalino frente a normas UE 10/2011 y BfR.' :`,
          `                 isPt ? 'Modela a migração de formaldeído e melamina acima de 70 °C e a hidrólise alcalina na lava-louças segundo normas UE 10/2011 e BfR.' :`,
          `                 isZh ? '模拟超过 70°C 高温热汤下甲醛剧烈释放、洗碗机强碱性水解腐蚀及欧盟 EU 10/2011 与 BfR 安全限值。' :`,
          `                 '70℃以上の熱い汁物でのホルムアルデヒド急増、食洗機強アルカリ劣化、EU 10/2011・BfR基準超過率を解析。',`,
          `    cta: isEs ? 'Simular Lixiviación de Melamina' : isPt ? 'Simular Lixiviação de Melamina' : isZh ? '模拟密胺甲醛溶出' : 'メラミン溶出を診断'`,
          `  },`
        ].join(catEol)
      : [
          `  melamineFormaldehyde: {`,
          `    path: '/tools/dishwasher-melamine-leaching-simulator/',`,
          `    icon: '🍽️',`,
          `    title: 'Dishwasher Melamine Formaldehyde & Cyanuric Acid Leaching Simulator',`,
          `    description: 'Model toxic formaldehyde and melamine monomer migration from hot liquids ≥70°C, microwave dielectric heating, and caustic dishwasher glaze erosion vs. EU 10/2011 & BfR limits.',`,
          `    cta: 'Simulate Melamine Leaching'`,
          `  },`
        ].join(catEol);

    src = src.replace(catRx, `${catEntry}${catEol}  commercialCombiOvenDescaling: {`);
  }

  writeText(rel, src);
  console.log(`✅ Updated ${rel}: Wave 111 compare routing & melamineFormaldehyde`);
}

function syncLlmsTxt() {
  const rel = 'public/llms.txt';
  let src = readText(rel);

  src = src.replace(/\*\*12827\+ static pages\*\*/g, '**12852+ static pages**');
  src = src.replace(/\*\*288 comparisons per language\*\* \(1,440 localized pages\)/g, '**293 comparisons per language** (1,465 localized pages)');

  if (!src.includes('sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling')) {
    const anchor = `- [NSF/ANSI 4 Commercial Heated Holding Cabinet vs. Home Warming Drawer](https://isitkitchensafe.com/compare/commercial-holding-cabinet-vs-home-warming-drawer-food-safety/):`;
    const idx = src.indexOf(anchor);
    if (idx === -1) throw new Error(`Comparison anchor not found in ${rel}`);
    const eol = detectEol(src, idx);

    const bullets = [
      `- [Inhibited Sulfamic Acid (<55°C) vs. Hydrochloric / Overheated Acid in Combi Ovens](https://isitkitchensafe.com/compare/sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling/): Contrasts cooled ≤55°C OEM sulfamic tablets, OSHA 29 CFR 1910.1000 (<1.0 mg/m³ mist / 5 ppm HCl ceiling), and IPC § 701.7 <60°C drain quench tempering against H₃NSO₃ thermal hydrolysis (>60°C) and 304/316L chloride stress corrosion cracking.`,
      `- [100% Platinum-Cured LSR Silicone vs. Natural Rubber Latex Baby Bottle Nipples](https://isitkitchensafe.com/compare/platinum-silicone-vs-natural-latex-baby-bottle-nipples/): Synthesizes Nature Nanotechnology (Su et al., 2021) O-PTIR >660,000 Year-1 steam-etched silicone particles against EU 93/11/EEC ≤0.01 mg/kg rubber nitrosamine limits, Hevea latex allergies, borosilicate glass pairing, and CDC age-tiered sanitizing.`,
      `- [Tempered Opal Glass / 304 Steel vs. Painted Melamine Kids' Plates & Trays](https://isitkitchensafe.com/compare/tempered-opal-glass-vs-melamine-kids-dinnerware/): Evaluates July 2026 EU RASFF 2026.6451 & 2026.5904 peeling-paint and formaldehyde recalls under Reg. (EU) 10/2011 (2.5 mg/kg melamine / 15 mg/kg formaldehyde) & 2020/1245 3-cycle tests against inert Corelle/Duralex opal glass and 304 stainless steel.`,
      `- [Calibrated Digital Thermocouple Stem Probe vs. Infrared Laser Gun for Food Safety](https://isitkitchensafe.com/compare/instant-read-probe-vs-infrared-thermometer-food-safety/): Explains USDA FSIS & FDA § 3-401.11 / § 4-302.12 core kill-step probing (165°F poultry / 32°F ice-slurry check) vs. ~0.1 mm surface-only IR guns skewed by polished stainless emissivity (ε ≈ 0.07–0.25) and steam plumes.`,
      `- [EPA-Registered Quat (150–400 ppm) vs. Chlorine Bleach (50–100 ppm) Food-Contact Sanitizers](https://isitkitchensafe.com/compare/chlorine-bleach-vs-quat-sanitizer-food-surfaces/): Details FDA Food Code 2022 § 4-501.114 no-rinse limits (≥30s Quat @ ≥75°F & ≤500 mg/L hardness vs. ≥10s bleach), § 4-501.116 test strips, 304/316L metal corrosion, and Cl₂/soap neutralization traps.`,
      ``
    ].join(eol);

    src = src.slice(0, idx) + bullets + src.slice(idx);
  }

  writeText(rel, src);
  console.log('✅ Synchronized public/llms.txt (293 comparisons / 1,465 pages, 12,852+ static pages)');
}

function syncReadme() {
  const rel = 'README.md';
  let src = readText(rel);

  src = src.replace(/\*\*12827\+ static pages\*\*/g, '**12852+ static pages**');
  src = src.replace(/\*\*12,827\+ Static Pages\*\*/g, '**12,852+ Static Pages**');
  src = src.replace(/\*\*164 Evergreen Multilingual Blog Guides\*\*/g, '**167 Evergreen Multilingual Blog Guides**');
  src = src.replace(/\*\*288 comparisons × 5 languages = 1,440 localized pages\*\*/g, '**293 comparisons × 5 languages = 1,465 localized pages**');
  src = src.replace(/\*\*288 High-Intent Brand & Material Comparisons\*\* \(`\/compare\/`, \*\*288 comparisons × 5 languages = 1,440 localized pages\*\*\)/g, '**293 High-Intent Brand & Material Comparisons** (`/compare/`, **293 comparisons × 5 languages = 1,465 localized pages**)');
  src = src.replace(/\*\*288 Comparisons × 5 Languages = 1,440 Pages\*\*/g, '**293 Comparisons × 5 Languages = 1,465 Pages**');

  writeText(rel, src);
  console.log('✅ Synchronized README.md (293 comparisons / 1,465 pages, 12,852+ static pages)');
}

function main() {
  wireCompareTemplate('src/pages/compare/[slug].astro', false);
  wireCompareTemplate('src/pages/[lang]/compare/[slug].astro', true);
  syncLlmsTxt();
  syncReadme();
  console.log('\n🎉 Wave 111 wiring completed cleanly.');
}

main();
