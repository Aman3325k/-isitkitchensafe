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
  if (src.includes(`slug: 'commercial-heated-holding-cabinet-modeler'`)) {
    console.log(`⏭️  ${rel}: featuredHeroTools already has commercial-heated-holding-cabinet-modeler`);
    return;
  }
  const rx = lfPattern(`  {\n    slug: 'commercial-steam-table-spore-modeler',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`Anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const insertion = [
    `  {`,
    `    slug: 'commercial-heated-holding-cabinet-modeler',`,
    `    isNew: true,`,
    `    badge: 'NSF/ANSI 4 · VPD · Staph Enterotoxin',`,
    `    badgeClass: 'bg-amber-700 text-white',`,
    `    title: 'Commercial Holding Cabinet Humidity, Desiccation & Enterotoxin Modeler',`,
    `    desc: 'Model holding cabinet water pan depletion, psychrometric vapor pressure deficit (VPD), surface desiccation kinetics, door gasket chimney thermal inversions, Staphylococcus aureus enterotoxin stability, and NSF/ANSI 4 compliance.',`,
    `    cta: 'Model Holding Cabinet Safety',`,
    `    ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
    `  },`,
    ``
  ].join(eol);
  const out = src.slice(0, match.index) + insertion + src.slice(match.index);
  writeText(rel, out);
  console.log(`✅ Updated ${rel}: featuredHeroTools commercial-heated-holding-cabinet-modeler`);
}

function wireMultilingualToolsHub() {
  const rel = 'src/pages/[lang]/tools/index.astro';
  const src = readText(rel);
  const existingMatches = src.match(/slug:\s*'commercial-heated-holding-cabinet-modeler'/g) || [];
  if (existingMatches.length === 3) {
    console.log(`⏭️  ${rel}: heroTools already has 3 commercial-heated-holding-cabinet-modeler spotlights`);
    return;
  }
  if (existingMatches.length !== 0) {
    throw new Error(`Unexpected count (${existingMatches.length}) of commercial-heated-holding-cabinet-modeler in ${rel}`);
  }

  const rx = new RegExp(`      \\{\\r?\\n        slug: 'commercial-steam-table-spore-modeler',`, 'g');
  const matches = [...src.matchAll(rx)];
  if (matches.length !== 3) {
    throw new Error(`Expected 3 occurrences of commercial-steam-table-spore-modeler heroTools in ${rel}, found ${matches.length}`);
  }

  const localizedEntries = [
    // 0: es
    [
      `      {`,
      `        slug: 'commercial-heated-holding-cabinet-modeler',`,
      `        isNew: true,`,
      `        badge: 'NSF/ANSI 4 · VPD · Enterotoxina Staph',`,
      `        badgeClass: 'bg-amber-700 text-white',`,
      `        title: 'Simulador de Humedad y Enterotoxinas en Armarios Calientes',`,
      `        desc: 'Modele el agotamiento de bandejas de agua, déficit de presión de vapor (VPD), efecto chimenea en juntas rotas, estabilidad térmica de enterotoxinas de S. aureus y norma NSF/ANSI 4.',`,
      `        cta: 'Simular Armario Caliente',`,
      `        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
      `      },`,
    ],
    // 1: zh-cn
    [
      `      {`,
      `        slug: 'commercial-heated-holding-cabinet-modeler',`,
      `        isNew: true,`,
      `        badge: 'NSF/ANSI 4 · VPD · 耐热肠毒素',`,
      `        badgeClass: 'bg-amber-700 text-white',`,
      `        title: '商用保温柜相对湿度、脱水风干与葡萄球菌肠毒素模拟器',`,
      `        desc: '科学模拟水盘蒸发干涸、水汽压差 (VPD)、门胶条烟囱冷点倒置、耐热金黄色葡萄球菌肠毒素热稳定性及 NSF/ANSI 4 与 FDA § 3-501.16 合规度。',`,
      `        cta: '模拟保温柜湿度与毒素',`,
      `        ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'`,
      `      },`,
    ],
    // 2: ja
    [
      `      {`,
      `        slug: 'commercial-heated-holding-cabinet-modeler',`,
      `        isNew: true,`,
      `        badge: 'NSF/ANSI 4 · VPD · ブドウ球菌毒素',`,
      `        badgeClass: 'bg-amber-700 text-white',`,
      `        title: '業務用温蔵庫 相対湿度・乾燥脱水・ブドウ球菌毒素シミュレーター',`,
      `        desc: '加湿水パンの枯渇、水蒸気圧欠差 (VPD)、パッキン劣化による煙突温度反転、耐熱性黄色ブドウ球菌エンテロトキシンおよび NSF/ANSI 4 基準を精緻解析。',`,
      `        cta: '温蔵庫の湿度・毒素を診断',`,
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
  if (src.includes(`'commercialHoldingCabinet'`)) {
    console.log(`⏭️  ${rel}: commercialHoldingCabinet already wired`);
    return;
  }

  const unionRx = lfPattern(`  | 'commercialSteamTable'`);
  const unionMatch = unionRx.exec(src);
  if (!unionMatch) throw new Error(`Union anchor not found in ${rel}`);
  const unionEol = detectEol(src, unionMatch.index);
  src = src.replace(unionRx, `  | 'commercialHoldingCabinet'${unionEol}  | 'commercialSteamTable'`);

  const routeRx = lfPattern(routeAnchorLf);
  const routeMatch = routeRx.exec(src);
  if (!routeMatch) throw new Error(`Route anchor not found in ${rel}`);
  const routeEol = detectEol(src, routeMatch.index);
  src = src.replace(routeRx, newRouteLf.replace(/\n/g, routeEol));

  const catRx = lfPattern(`  commercialSteamTable: {`);
  const catMatch = catRx.exec(src);
  if (!catMatch) throw new Error(`Catalog anchor not found in ${rel}`);
  const catEol = detectEol(src, catMatch.index);
  src = src.replace(catRx, `${catalogEntryLf.replace(/\n/g, catEol)}${catEol}  commercialSteamTable: {`);

  writeText(rel, src);
  console.log(`✅ Updated ${rel}: ${desc}`);
}

function wireBlogRouting() {
  const enEntry = [
    `  commercialHoldingCabinet: {`,
    `    path: '/tools/commercial-heated-holding-cabinet-modeler/',`,
    `    icon: '🌡️',`,
    `    title: 'Commercial Holding Cabinet Humidity, Desiccation & Enterotoxin Modeler',`,
    `    description: 'Model holding cabinet water pan depletion, vapor pressure deficit (VPD), door gasket chimney thermal inversions, Staphylococcus aureus enterotoxin heat stability, and NSF/ANSI 4 compliance.',`,
    `    cta: 'Model Holding Cabinet Safety'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialHoldingCabinet: {`,
    `    path: '/tools/commercial-heated-holding-cabinet-modeler/',`,
    `    icon: '🌡️',`,
    `    title: isEs ? 'Simulador de Humedad y Enterotoxinas en Armarios Calientes' :`,
    `           isPt ? 'Simulador de Umidade e Enterotoxinas em Estufas Térmicas' :`,
    `           isZh ? '商用保温柜相对湿度、脱水风干与葡萄球菌肠毒素模拟器' :`,
    `           '業務用温蔵庫 相対湿度・乾燥脱水・ブドウ球菌毒素シミュレーター',`,
    `    description: isEs ? 'Modele el agotamiento de bandejas de agua, déficit de presión de vapor (VPD), efecto chimenea en juntas rotas, enterotoxinas de S. aureus y norma NSF/ANSI 4.' :`,
    `                 isPt ? 'Modele o esgotamento de bandejas de água, déficit de pressão de vapor (VPD), efeito chaminé em gaxetas, enterotoxinas de S. aureus e norma NSF/ANSI 4.' :`,
    `                 isZh ? '科学模拟水盘蒸发、水汽压差 (VPD)、门胶条烟囱冷点倒置、耐热金黄色葡萄球菌肠毒素热稳定性及 NSF/ANSI 4 与 FDA § 3-501.16 合规度。' :`,
    `                 '加湿水パンの枯渇、水蒸気圧欠差 (VPD)、パッキン劣化による煙突温度反転、耐熱性黄色ブドウ球菌エンテロトキシンおよび NSF/ANSI 4 基準を解析します。',`,
    `    cta: isEs ? 'Simular Armario Caliente' : isPt ? 'Simular Estufa Térmica' : isZh ? '模拟保温柜湿度与毒素' : '温蔵庫リスクを診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(steam-table-chafing-dish-hot-holding|rice-cooker-keep-warm-bacillus-cereus)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(heated-holding-cabinet|warming-drawer.*staph|holding-cabinet.*enterotoxin)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialHoldingCabinet';\n} else if (/(color-changing-baby-spoons|bpaf-rasff-2026-9592)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'babyBottle';\n} else if (/(coated-aluminum-cookware-rasff-2026-5909|rasff-2026-5909-migration)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'aluminumFoilLeaching';\n} else if (/(steam-table-chafing-dish-hot-holding|rice-cooker-keep-warm-bacillus-cereus)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/blog/[slug].astro', routeAnchor, newRoute, enEntry, 'EN blog routing + commercialHoldingCabinet');
  wireRouteAndCatalog('src/pages/[lang]/blog/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] blog routing + commercialHoldingCabinet');
}

function wireCompareRouting() {
  const enEntry = [
    `  commercialHoldingCabinet: {`,
    `    path: '/tools/commercial-heated-holding-cabinet-modeler/',`,
    `    icon: '🌡️',`,
    `    title: 'Commercial Holding Cabinet Humidity, Desiccation & Enterotoxin Modeler',`,
    `    description: 'Model holding cabinet water pan depletion, vapor pressure deficit (VPD), door gasket chimney thermal inversions, Staphylococcus aureus enterotoxin heat stability, and NSF/ANSI 4 compliance.',`,
    `    cta: 'Model Holding Cabinet Safety'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialHoldingCabinet: {`,
    `    path: '/tools/commercial-heated-holding-cabinet-modeler/',`,
    `    icon: '🌡️',`,
    `    title: isEs ? 'Simulador de Humedad y Enterotoxinas en Armarios Calientes' :`,
    `           isPt ? 'Simulador de Umidade e Enterotoxinas em Estufas Térmicas' :`,
    `           isZh ? '商用保温柜相对湿度、脱水风干与葡萄球菌肠毒素模拟器' :`,
    `           '業務用温蔵庫 相対湿度・乾燥脱水・ブドウ球菌毒素シミュレーター',`,
    `    description: isEs ? 'Modele el agotamiento de bandejas de agua, déficit de presión de vapor (VPD), efecto chimenea en juntas rotas, enterotoxinas de S. aureus y norma NSF/ANSI 4.' :`,
    `                 isPt ? 'Modele o esgotamento de bandejas de água, déficit de pressão de vapor (VPD), efeito chaminé em gaxetas, enterotoxinas de S. aureus e norma NSF/ANSI 4.' :`,
    `                 isZh ? '科学模拟水盘蒸发、水汽压差 (VPD)、门胶条烟囱冷点倒置、耐热金黄色葡萄球菌肠毒素热稳定性及 NSF/ANSI 4 与 FDA § 3-501.16 合规度。' :`,
    `                 '加湿水パンの枯渇、水蒸気圧欠差 (VPD)、パッキン劣化による煙突温度反転、耐熱性黄色ブドウ球菌エンテロトキシンおよび NSF/ANSI 4 基準を解析します。',`,
    `    cta: isEs ? 'Simular Armario Caliente' : isPt ? 'Simular Estufa Térmica' : isZh ? '模拟保温柜湿度与毒素' : '温蔵庫リスクを診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(steam-table|chafing-dish|buffet-warmer|bain-marie-holding|hot-holding-pan)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(holding-cabinet|warming-drawer|proofer-cabinet|banquet-cabinet)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialHoldingCabinet';\n} else if (/(steam-table|chafing-dish|buffet-warmer|bain-marie-holding|hot-holding-pan)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/compare/[slug].astro', routeAnchor, newRoute, enEntry, 'EN compare routing + commercialHoldingCabinet');
  wireRouteAndCatalog('src/pages/[lang]/compare/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] compare routing + commercialHoldingCabinet');
}

function wireRssFeed() {
  const rel = 'src/pages/rss.xml.ts';
  let src = readText(rel);
  if (src.includes(`/tools/commercial-heated-holding-cabinet-modeler/`)) {
    console.log(`⏭️  ${rel}: commercial-heated-holding-cabinet-modeler already present`);
    return;
  }
  const rx = lfPattern(`  {\n    path: '/tools/commercial-steam-table-spore-modeler/',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`RSS anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const entry = [
    `  {`,
    `    path: '/tools/commercial-heated-holding-cabinet-modeler/',`,
    `    title: 'Commercial Heated Food Holding Cabinet Relative Humidity & Bacterial Enterotoxin Desiccation Modeler',`,
    `    description: 'Model commercial insulated hot holding cabinet water pan depletion, psychrometric vapor pressure deficit (VPD), door gasket chimney thermal inversions, Staphylococcus aureus enterotoxin heat stability, and NSF/ANSI Standard 4 compliance.',`,
    `    date: '2026-11-30'`,
    `  },`,
    ``
  ].join(eol);
  src = src.slice(0, match.index) + entry + src.slice(match.index);
  writeText(rel, src);
  console.log(`✅ Updated ${rel}: added commercial-heated-holding-cabinet-modeler`);
}

function syncLlmsTxt() {
  const rel = 'public/llms.txt';
  let src = readText(rel);

  src = src.replace(/\*\*12772\+ static pages\*\*/g, '**12787+ static pages**');
  src = src.replace(/\*\*97 Google-indexed everyday consumer tools\*\*/g, '**98 Google-indexed everyday consumer tools**');
  src = src.replace(/\*\*161 evergreen guides per language\*\* \(805 localized articles\)/g, '**164 evergreen guides per language** (820 localized articles)');
  src = src.replace(/All \*\*97 Google-indexed everyday consumer diagnostic tools\*\*/g, 'All **98 Google-indexed everyday consumer diagnostic tools**');

  if (!src.includes('heated-holding-cabinet-warming-drawer-staph-enterotoxin-safety-guide')) {
    const blogData = JSON.parse(readText('src/data/blog.json'));
    const waveSlugs = [
      'heated-holding-cabinet-warming-drawer-staph-enterotoxin-safety-guide',
      'color-changing-baby-spoons-bpaf-rasff-2026-9592-safety-guide',
      'coated-aluminum-cookware-rasff-2026-5909-migration-safety-guide'
    ];
    const headerRx = /\r?\n\r?\n## Consumer Interactive Kitchen Safety Tools/;
    const headerMatch = headerRx.exec(src);
    if (!headerMatch) {
      throw new Error(`Section header not found in ${rel}`);
    }
    const eol = detectEol(src, headerMatch.index);
    const bullets = waveSlugs.map((slug) => {
      const p = blogData.find((x) => x.slug === slug);
      if (!p) throw new Error(`Missing Wave 108 guide in blog.json: ${slug}`);
      return `- [${p.title}](https://isitkitchensafe.com/blog/${p.slug}/): ${p.excerpt}`;
    }).join(eol);

    src = src.slice(0, headerMatch.index) + eol + bullets + src.slice(headerMatch.index);
  }

  if (!src.includes('/tools/commercial-heated-holding-cabinet-modeler/')) {
    const toolAnchor = `- [Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler](https://isitkitchensafe.com/tools/commercial-steam-table-spore-modeler/):`;
    const idx = src.indexOf(toolAnchor);
    if (idx === -1) {
      throw new Error(`Tool anchor not found in ${rel}`);
    }
    const eol = detectEol(src, idx);
    const toolLine = `- [Commercial Heated Food Holding Cabinet Relative Humidity & Bacterial Enterotoxin Desiccation Modeler](https://isitkitchensafe.com/tools/commercial-heated-holding-cabinet-modeler/): Model commercial hot holding cabinet water pan depletion, psychrometric vapor pressure deficit (VPD), door gasket chimney thermal inversions, Staphylococcus aureus enterotoxin heat stability, and NSF/ANSI Standard 4 vs. FDA § 3-501.16 compliance across 5 languages.`;
    src = src.slice(0, idx) + toolLine + eol + src.slice(idx);
  }

  writeText(rel, src);
  console.log('✅ Synchronized public/llms.txt (98 tools, 164 guides / 820 localized, 12,787+ pages)');
}

function syncReadme() {
  const rel = 'README.md';
  let src = readText(rel);
  const eol = src.includes('\r\n') ? '\r\n' : '\n';

  src = src.replace(/\*\*12772\+ static pages\*\*/g, '**12787+ static pages**');
  src = src.replace(/\*\*12,772\+ Static Pages\*\*/g, '**12,787+ Static Pages**');
  src = src.replace(/\*\*97 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**98 Google-indexed Everyday Consumer Kitchen Safety Tools**');
  src = src.replace(/\(97 Google-Indexed Tools\)/g, '(98 Google-Indexed Tools)');
  src = src.replace(/\*\*97 Home Kitchen Safety\*\* \+ \*\*113 Commercial & Industrial Engineering Lab\*\*/g, '**98 Home Kitchen Safety** + **112 Commercial & Industrial Engineering Lab**');
  src = src.replace(/\*\*97 high-utility consumer tools\*\*/g, '**98 high-utility consumer tools**');
  src = src.replace(/\*\*97 Home Kitchen Safety\*\* \+ \*\*113 Commercial Engineering\*\*/g, '**98 Home Kitchen Safety** + **112 Commercial Engineering**');
  src = src.replace(/\*\*97 Google-indexed Consumer Utilities\*\*/g, '**98 Google-indexed Consumer Utilities**');
  src = src.replace(/\*\*161 evergreen guides × 5 languages = 805 localized articles\*\*/g, '**164 evergreen guides × 5 languages = 820 localized articles**');
  src = src.replace(/\*\*161 Evergreen Multilingual Blog Guides\*\* \(\*\*161 evergreen guides × 5 languages = 805 localized articles\*\*\)/g, '**164 Evergreen Multilingual Blog Guides** (**164 evergreen guides × 5 languages = 820 localized articles**)');
  src = src.replace(/\*\*161 Evergreen Guides × 5 Languages = 805 Articles\*\*/g, '**164 Evergreen Guides × 5 Languages = 820 Articles**');

  if (!src.includes('commercial-heated-holding-cabinet-modeler')) {
    const bulletAnchor = `- **Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler**`;
    if (!src.includes(bulletAnchor)) {
      throw new Error(`README bullet anchor not found`);
    }
    const newBullet = `- **Commercial Heated Food Holding Cabinet Relative Humidity & Bacterial Enterotoxin Desiccation Modeler** (\`commercial-heated-holding-cabinet-modeler\`)`;
    src = src.replace(bulletAnchor, `${newBullet}${eol}${bulletAnchor}`);
  }

  writeText(rel, src);
  console.log('✅ Synchronized README.md (98 tools, 164 guides / 820 articles, 12,787+ pages)');
}

function main() {
  wireEnglishToolsHub();
  wireMultilingualToolsHub();
  wireBlogRouting();
  wireCompareRouting();
  wireRssFeed();
  syncLlmsTxt();
  syncReadme();
  console.log('\n🎉 Wave 108 wiring completed cleanly.');
}

main();
