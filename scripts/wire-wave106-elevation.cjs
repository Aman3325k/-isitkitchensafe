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

function wireEnglishToolsHub() {
  const rel = 'src/pages/tools/index.astro';
  const src = readText(rel);
  if (src.includes(`slug: 'commercial-steam-table-spore-modeler'`)) {
    console.log(`⏭️  ${rel}: featuredHeroTools already has commercial-steam-table-spore-modeler`);
    return;
  }
  const rx = lfPattern(`  {\n    slug: 'commercial-blast-chiller-spore-modeler',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`Anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const insertion = [
    `  {`,
    `    slug: 'commercial-steam-table-spore-modeler',`,
    `    isNew: true,`,
    `    badge: 'FDA § 3-501.16 · TPHC 4h · Cereulide',`,
    `    badgeClass: 'bg-amber-700 text-white',`,
    `    title: 'Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler',`,
    `    desc: 'Model Fourier cold-spot conduction lag (40°C → 140°F), Clostridium perfringens spore outgrowth, heat-stable Bacillus cereus cereulide risk, and FDA § 3-501.16 (≥135°F) vs USDA (≥140°F) compliance across 5 pan types and 4 wells.',`,
    `    cta: 'Model Hot-Holding Safety',`,
    `    ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
    `  },`,
    ``
  ].join(eol);
  const out = src.slice(0, match.index) + insertion + src.slice(match.index);
  writeText(rel, out);
  console.log(`✅ Updated ${rel}: featuredHeroTools commercial-steam-table-spore-modeler`);
}

function wireMultilingualToolsHub() {
  const rel = 'src/pages/[lang]/tools/index.astro';
  const src = readText(rel);
  const existingMatches = src.match(/slug:\s*'commercial-steam-table-spore-modeler'/g) || [];
  if (existingMatches.length === 3) {
    console.log(`⏭️  ${rel}: heroTools already has 3 commercial-steam-table-spore-modeler spotlights`);
    return;
  }
  if (existingMatches.length !== 0) {
    throw new Error(`Unexpected count (${existingMatches.length}) of commercial-steam-table-spore-modeler in ${rel}`);
  }

  const rx = new RegExp(`      \\{\\r?\\n        slug: 'commercial-blast-chiller-spore-modeler',`, 'g');
  const matches = [...src.matchAll(rx)];
  if (matches.length !== 3) {
    throw new Error(`Expected 3 occurrences of commercial-blast-chiller-spore-modeler heroTools in ${rel}, found ${matches.length}`);
  }

  const localizedEntries = [
    // 0: es
    [
      `      {`,
      `        slug: 'commercial-steam-table-spore-modeler',`,
      `        isNew: true,`,
      `        badge: 'FDA § 3-501.16 · TPHC 4h · Cereulida',`,
      `        badgeClass: 'bg-amber-700 text-white',`,
      `        title: 'Modelador de Esporas en Baño María y Chafing Dish',`,
      `        desc: 'Modele el retraso conductivo térmico en puntos fríos, germinación de Clostridium perfringens, riesgo de toxina emética cereulida de Bacillus cereus y cumplimiento FDA § 3-501.16 (≥135°F).',`,
      `        cta: 'Simular Baño María y Esporas',`,
      `        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
      `      },`,
    ],
    // 1: zh-cn
    [
      `      {`,
      `        slug: 'commercial-steam-table-spore-modeler',`,
      `        isNew: true,`,
      `        badge: 'FDA § 3-501.16 · 4h TPHC · 呕吐毒素',`,
      `        badgeClass: 'bg-amber-700 text-white',`,
      `        title: '商用蒸汽保温台与自助餐炉芽孢增殖模拟器',`,
      `        desc: '科学模拟食物冷点导热滞后、产气荚膜梭菌芽孢萌发、耐热蜡样芽孢杆菌呕吐毒素（Cereulide）风险及 FDA § 3-501.16（≥135°F）与 USDA（≥140°F）合规阈值。',`,
      `        cta: '模拟热保温与芽孢风险',`,
      `        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
      `      },`,
    ],
    // 2: ja
    [
      `      {`,
      `        slug: 'commercial-steam-table-spore-modeler',`,
      `        isNew: true,`,
      `        badge: 'FDA § 3-501.16 · TPHC 4h · セレウリド',`,
      `        badgeClass: 'bg-amber-700 text-white',`,
      `        title: '業務用スチームテーブル・湯煎器芽胞増殖＆高温保持モデラー',`,
      `        desc: 'コールドスポットの伝熱遅延、ウェルシュ菌芽胞発芽、耐熱性セレウス菌セレウリド毒素リスク、FDA § 3-501.16（≥135°F）とUSDA（≥140°F）基準を精緻解析します。',`,
      `        cta: '高温保持・芽胞リスクを診断',`,
      `        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
      `      },`,
    ],
  ];

  let out = '';
  let cursor = 0;
  matches.forEach((m, i) => {
    const eol = detectEol(src, m.index);
    out += src.slice(cursor, m.index);
    out += localizedEntries[i].join(eol) + eol;
    cursor = m.index;
  });
  out += src.slice(cursor);

  writeText(rel, out);
  console.log(`✅ Updated ${rel}: added 3 heroTools spotlights (es, zh-cn, ja)`);
}

function wireRouteAndCatalog(rel, routeAnchorLf, newRouteLf, catalogEntryLf, desc) {
  let src = readText(rel);
  if (src.includes(`'commercialSteamTable'`)) {
    console.log(`⏭️  ${rel}: commercialSteamTable already wired`);
    return;
  }

  // 1. RecommendedToolKey union
  const unionRx = lfPattern(`  | 'commercialBlastChiller'`);
  const unionMatch = unionRx.exec(src);
  if (!unionMatch) throw new Error(`Union anchor not found in ${rel}`);
  const unionEol = detectEol(src, unionMatch.index);
  src = src.replace(unionRx, `  | 'commercialSteamTable'${unionEol}  | 'commercialBlastChiller'`);

  // 2. Matcher regex
  const routeRx = lfPattern(routeAnchorLf);
  const routeMatch = routeRx.exec(src);
  if (!routeMatch) throw new Error(`Route anchor not found in ${rel}`);
  const routeEol = detectEol(src, routeMatch.index);
  src = src.replace(routeRx, newRouteLf.replace(/\n/g, routeEol));

  // 3. Catalog entry
  const catRx = lfPattern(`  commercialBlastChiller: {`);
  const catMatch = catRx.exec(src);
  if (!catMatch) throw new Error(`Catalog anchor not found in ${rel}`);
  const catEol = detectEol(src, catMatch.index);
  src = src.replace(catRx, `${catalogEntryLf.replace(/\n/g, catEol)}${catEol}  commercialBlastChiller: {`);

  writeText(rel, src);
  console.log(`✅ Updated ${rel}: ${desc}`);
}

function wireBlogRouting() {
  const enEntry = [
    `  commercialSteamTable: {`,
    `    path: '/tools/commercial-steam-table-spore-modeler/',`,
    `    icon: '♨️',`,
    `    title: 'Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler',`,
    `    description: 'Model Fourier cold-spot conduction lag (40°C → 140°F), Clostridium perfringens spore outgrowth, heat-stable Bacillus cereus cereulide risk, and FDA § 3-501.16 (≥135°F) vs USDA (≥140°F) compliance.',`,
    `    cta: 'Model Hot-Holding Safety'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialSteamTable: {`,
    `    path: '/tools/commercial-steam-table-spore-modeler/',`,
    `    icon: '♨️',`,
    `    title: isEs ? 'Modelador de Esporas en Baño María y Chafing Dish' :`,
    `           isPt ? 'Modelador de Esporos em Banho-Maria e Réchaud' :`,
    `           isZh ? '商用蒸汽保温台与自助餐炉芽孢增殖模拟器' :`,
    `           '業務用スチームテーブル・湯煎器芽胞増殖＆高温保持モデラー',`,
    `    description: isEs ? 'Modele el retraso térmico en puntos fríos, germinación de Clostridium perfringens, riesgo de cereulida de Bacillus cereus y cumplimiento FDA § 3-501.16 (≥135°F).' :`,
    `                 isPt ? 'Modele o atraso térmico em pontos frios, germinação de Clostridium perfringens, risco de cereulida de Bacillus cereus e conformidade FDA § 3-501.16 (≥135°F).' :`,
    `                 isZh ? '依据 FDA § 3-501.16 与 USDA 标准，模拟食物冷点导热滞后、产气荚膜梭菌萌发及耐热蜡样芽孢杆菌呕吐毒素（Cereulide）风险。' :`,
    `                 'FDA § 3-501.16・USDA基準に基づき、コールドスポット伝熱遅延・ウェルシュ菌発芽・セレウス菌セレウリド毒素リスクを解析します。',`,
    `    cta: isEs ? 'Simular Baño María y Esporas' : isPt ? 'Simular Banho-Maria' : isZh ? '模拟热保温与芽孢风险' : '高温保持リスクを診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(cooling-hot-food-fridge-fda|blast-chiller-evaporator-frost|clostridium-perfringens-guide)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(steam-table-chafing-dish-hot-holding|rice-cooker-keep-warm-bacillus-cereus)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialSteamTable';\n} else if (/(nylon-polyamide-kitchen-utensils-paa)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'toxicScorecard';\n} else if (/(cooling-hot-food-fridge-fda|blast-chiller-evaporator-frost|clostridium-perfringens-guide)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/blog/[slug].astro', routeAnchor, newRoute, enEntry, 'EN blog routing + commercialSteamTable');
  wireRouteAndCatalog('src/pages/[lang]/blog/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] blog routing + commercialSteamTable');
}

function wireCompareRouting() {
  const enEntry = [
    `  commercialSteamTable: {`,
    `    path: '/tools/commercial-steam-table-spore-modeler/',`,
    `    icon: '♨️',`,
    `    title: 'Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler',`,
    `    description: 'Model Fourier cold-spot conduction lag (40°C → 140°F), Clostridium perfringens spore outgrowth, heat-stable Bacillus cereus cereulide risk, and FDA § 3-501.16 (≥135°F) vs USDA (≥140°F) compliance.',`,
    `    cta: 'Model Hot-Holding Safety'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialSteamTable: {`,
    `    path: '/tools/commercial-steam-table-spore-modeler/',`,
    `    icon: '♨️',`,
    `    title: isEs ? 'Modelador de Esporas en Baño María y Chafing Dish' :`,
    `           isPt ? 'Modelador de Esporos em Banho-Maria e Réchaud' :`,
    `           isZh ? '商用蒸汽保温台与自助餐炉芽孢增殖模拟器' :`,
    `           '業務用スチームテーブル・湯煎器芽胞増殖＆高温保持モデラー',`,
    `    description: isEs ? 'Modele el retraso térmico en puntos fríos, germinación de Clostridium perfringens, riesgo de cereulida de Bacillus cereus y cumplimiento FDA § 3-501.16 (≥135°F).' :`,
    `                 isPt ? 'Modele o atraso térmico em pontos frios, germinação de Clostridium perfringens, risco de cereulida de Bacillus cereus e conformidade FDA § 3-501.16 (≥135°F).' :`,
    `                 isZh ? '依据 FDA § 3-501.16 与 USDA 标准，模拟食物冷点导热滞后、产气荚膜梭菌萌发及耐热蜡样芽孢杆菌呕吐毒素（Cereulide）风险。' :`,
    `                 'FDA § 3-501.16・USDA基準に基づき、コールドスポット伝熱遅延・ウェルシュ菌発芽・セレウス菌セレウリド毒素リスクを解析します。',`,
    `    cta: isEs ? 'Simular Baño María y Esporas' : isPt ? 'Simular Banho-Maria' : isZh ? '模拟热保温与芽孢风险' : '高温保持リスクを診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(blast-chiller|rapid-chilling|cook-chill|hotel-pan-cooling|evaporator-frost-defrost)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(steam-table|chafing-dish|buffet-warmer|bain-marie-holding|hot-holding-pan)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialSteamTable';\n} else if (/(blast-chiller|rapid-chilling|cook-chill|hotel-pan-cooling|evaporator-frost-defrost)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/compare/[slug].astro', routeAnchor, newRoute, enEntry, 'EN compare routing + commercialSteamTable');
  wireRouteAndCatalog('src/pages/[lang]/compare/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] compare routing + commercialSteamTable');
}

function wireRssFeed() {
  const rel = 'src/pages/rss.xml.ts';
  let src = readText(rel);
  if (src.includes(`/tools/commercial-steam-table-spore-modeler/`)) {
    console.log(`⏭️  ${rel}: commercial-steam-table-spore-modeler already present`);
    return;
  }
  const rx = lfPattern(`  {\n    path: '/tools/commercial-blast-chiller-spore-modeler/',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`RSS anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const entry = [
    `  {`,
    `    path: '/tools/commercial-steam-table-spore-modeler/',`,
    `    title: 'Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler',`,
    `    description: 'Model Fourier cold-spot conduction lag (40°C to 140°F), Clostridium perfringens anaerobic spore outgrowth, heat-stable Bacillus cereus cereulide toxin kinetics, and FDA Food Code § 3-501.16 (≥135°F) vs USDA (≥140°F) compliance.',`,
    `    date: '2026-11-30'`,
    `  },`,
    ``
  ].join(eol);
  src = src.slice(0, match.index) + entry + src.slice(match.index);
  writeText(rel, src);
  console.log(`✅ Updated ${rel}: added commercial-steam-table-spore-modeler`);
}

function syncLlmsTxt() {
  const rel = 'public/llms.txt';
  let src = readText(rel);

  src = src.replace(/\*\*12732\+ static pages\*\*/g, '**12747+ static pages**');
  src = src.replace(/\*\*96 Google-indexed everyday consumer tools\*\*/g, '**97 Google-indexed everyday consumer tools**');
  src = src.replace(/\*\*158 evergreen guides per language\*\* \(790 localized articles\)/g, '**161 evergreen guides per language** (805 localized articles)');
  src = src.replace(/All \*\*96 Google-indexed everyday consumer diagnostic tools\*\*/g, 'All **97 Google-indexed everyday consumer diagnostic tools**');

  if (!src.includes('steam-table-chafing-dish-hot-holding-fda-3-501-16-safety-guide')) {
    const blogData = JSON.parse(readText('src/data/blog.json'));
    const waveSlugs = [
      'steam-table-chafing-dish-hot-holding-fda-3-501-16-safety-guide',
      'rice-cooker-keep-warm-bacillus-cereus-teflon-pot-safety-guide',
      'nylon-polyamide-kitchen-utensils-paa-eu-284-2011-rasff-safety-guide'
    ];
    const headerRx = /\r?\n\r?\n## Consumer Interactive Kitchen Safety Tools/;
    const headerMatch = headerRx.exec(src);
    if (!headerMatch) {
      throw new Error(`Section header not found in ${rel}`);
    }
    const eol = detectEol(src, headerMatch.index);
    const bullets = waveSlugs.map((slug) => {
      const p = blogData.find((x) => x.slug === slug);
      if (!p) throw new Error(`Missing Wave 106 guide in blog.json: ${slug}`);
      return `- [${p.title}](https://isitkitchensafe.com/blog/${p.slug}/): ${p.excerpt}`;
    }).join(eol);

    src = src.slice(0, headerMatch.index) + eol + bullets + src.slice(headerMatch.index);
  }

  if (!src.includes('/tools/commercial-steam-table-spore-modeler/')) {
    const toolAnchor = `- [Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler](https://isitkitchensafe.com/tools/commercial-blast-chiller-spore-modeler/):`;
    const idx = src.indexOf(toolAnchor);
    if (idx === -1) {
      throw new Error(`Tool anchor not found in ${rel}`);
    }
    const eol = detectEol(src, idx);
    const toolLine = `- [Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler](https://isitkitchensafe.com/tools/commercial-steam-table-spore-modeler/): Model Fourier cold-spot conduction lag (40°C → 140°F), Clostridium perfringens spore outgrowth, heat-stable Bacillus cereus cereulide toxin formation, and FDA Food Code § 3-501.16 (≥135°F) vs USDA (≥140°F) compliance across 5 pan types and 4 wells.`;
    src = src.slice(0, idx) + toolLine + eol + src.slice(idx);
  }

  writeText(rel, src);
  console.log('✅ Synchronized public/llms.txt (97 tools, 161 guides / 805 localized, 12,747+ pages)');
}

function syncReadme() {
  const rel = 'README.md';
  let src = readText(rel);
  const eol = src.includes('\r\n') ? '\r\n' : '\n';

  src = src.replace(/\*\*12732\+ static pages\*\*/g, '**12747+ static pages**');
  src = src.replace(/\*\*12,732\+ Static Pages\*\*/g, '**12,747+ Static Pages**');
  src = src.replace(/\*\*96 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**97 Google-indexed Everyday Consumer Kitchen Safety Tools**');
  src = src.replace(/\(96 Google-Indexed Tools\)/g, '(97 Google-Indexed Tools)');
  src = src.replace(/\*\*96 Home Kitchen Safety\*\* \+ \*\*114 Commercial & Industrial Engineering Lab\*\*/g, '**97 Home Kitchen Safety** + **113 Commercial & Industrial Engineering Lab**');
  src = src.replace(/\*\*96 high-utility consumer tools\*\*/g, '**97 high-utility consumer tools**');
  src = src.replace(/\*\*96 Home Kitchen Safety\*\* \+ \*\*114 Commercial Engineering\*\*/g, '**97 Home Kitchen Safety** + **113 Commercial Engineering**');
  src = src.replace(/\*\*96 Google-indexed Consumer Utilities\*\*/g, '**97 Google-indexed Consumer Utilities**');
  src = src.replace(/\*\*158 evergreen guides × 5 languages = 790 localized articles\*\*/g, '**161 evergreen guides × 5 languages = 805 localized articles**');
  src = src.replace(/\*\*158 Evergreen Multilingual Blog Guides\*\* \(\*\*158 evergreen guides × 5 languages = 790 localized articles\*\*\)/g, '**161 Evergreen Multilingual Blog Guides** (**161 evergreen guides × 5 languages = 805 localized articles**)');
  src = src.replace(/\*\*158 Evergreen Guides × 5 Languages = 790 Articles\*\*/g, '**161 Evergreen Guides × 5 Languages = 805 Articles**');

  if (!src.includes('commercial-steam-table-spore-modeler')) {
    const bulletAnchor = `- **Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler**`;
    if (!src.includes(bulletAnchor)) {
      throw new Error(`README bullet anchor not found`);
    }
    const newBullet = `- **Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler** (\`commercial-steam-table-spore-modeler\`)`;
    src = src.replace(bulletAnchor, `${newBullet}${eol}${bulletAnchor}`);
  }

  writeText(rel, src);
  console.log('✅ Synchronized README.md (97 tools, 161 guides / 805 articles, 12,747+ pages)');
}

function main() {
  wireEnglishToolsHub();
  wireMultilingualToolsHub();
  wireBlogRouting();
  wireCompareRouting();
  wireRssFeed();
  syncLlmsTxt();
  syncReadme();
  console.log('\n🎉 Wave 106 wiring completed cleanly.');
}

main();
