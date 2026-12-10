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
  if (src.includes(`slug: 'commercial-combi-oven-descaling-modeler'`)) {
    console.log(`⏭️  ${rel}: featuredHeroTools already has commercial-combi-oven-descaling-modeler`);
    return;
  }
  const rx = lfPattern(`  {\n    slug: 'commercial-heated-holding-cabinet-modeler',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`Anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const insertion = [
    `  {`,
    `    slug: 'commercial-combi-oven-descaling-modeler',`,
    `    isNew: true,`,
    `    badge: 'OSHA 1.0 mg/m³ · IPC § 701.7 · 316L',`,
    `    badgeClass: 'bg-sky-700 text-white',`,
    `    title: 'Commercial Combi Oven Boiler Descaling & Acid Aerosol Modeler',`,
    `    desc: 'Model sulfamic acid thermal hydrolysis (>60°C), ammonium bisulfate aerosol mist vs. OSHA/NIOSH PELs, CO₂ pressure steam inversion past silicone door gaskets, IPC § 701.7 cold-water drain quenching, and 316L chloride pitting.',`,
    `    cta: 'Model Combi Oven Descaling',`,
    `    ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'`,
    `  },`,
    ``
  ].join(eol);
  const out = src.slice(0, match.index) + insertion + src.slice(match.index);
  writeText(rel, out);
  console.log(`✅ Updated ${rel}: featuredHeroTools commercial-combi-oven-descaling-modeler`);
}

function wireMultilingualToolsHub() {
  const rel = 'src/pages/[lang]/tools/index.astro';
  const src = readText(rel);
  const existingMatches = src.match(/slug:\s*'commercial-combi-oven-descaling-modeler'/g) || [];
  if (existingMatches.length === 3) {
    console.log(`⏭️  ${rel}: heroTools already has 3 commercial-combi-oven-descaling-modeler spotlights`);
    return;
  }
  if (existingMatches.length !== 0) {
    throw new Error(`Unexpected count (${existingMatches.length}) of commercial-combi-oven-descaling-modeler in ${rel}`);
  }

  const rx = new RegExp(`      \\{\\r?\\n        slug: 'commercial-heated-holding-cabinet-modeler',`, 'g');
  const matches = [...src.matchAll(rx)];
  if (matches.length !== 3) {
    throw new Error(`Expected 3 occurrences of commercial-heated-holding-cabinet-modeler heroTools in ${rel}, found ${matches.length}`);
  }

  const localizedEntries = [
    // 0: es
    [
      `      {`,
      `        slug: 'commercial-combi-oven-descaling-modeler',`,
      `        isNew: true,`,
      `        badge: 'OSHA 1,0 mg/m³ · IPC § 701.7 · 316L',`,
      `        badgeClass: 'bg-sky-700 text-white',`,
      `        title: 'Simulador de Descalcificación y Aerosoles Ácidos en Hornos Combi',`,
      `        desc: 'Modele la hidrólisis térmica del ácido sulfámico (>60 °C), nieblas ácidas frente a límites OSHA/NIOSH, inversión de vapor por juntas de silicona, enfriamiento de drenaje IPC § 701.7 y picaduras por cloruros en acero 316L.',`,
      `        cta: 'Simular Descalcificación Combi',`,
      `        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'`,
      `      },`,
    ],
    // 1: zh-cn
    [
      `      {`,
      `        slug: 'commercial-combi-oven-descaling-modeler',`,
      `        isNew: true,`,
      `        badge: 'OSHA 1.0 mg/m³ · IPC § 701.7 · 316L',`,
      `        badgeClass: 'bg-sky-700 text-white',`,
      `        title: '商用万能蒸烤箱锅炉除垢酸雾与蒸汽倒灌模拟器',`,
      `        desc: '科学模拟 60°C 以上氨基磺酸热解产酸雾、OSHA/NIOSH 职业吸入限值、CO₂ 鼓泡破门封倒灌、IPC § 701.7 排水冷水淬火温控及 316L 不锈钢氯离子点蚀风险。',`,
      `        cta: '模拟蒸烤箱除垢风险',`,
      `        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'`,
      `      },`,
    ],
    // 2: ja
    [
      `      {`,
      `        slug: 'commercial-combi-oven-descaling-modeler',`,
      `        isNew: true,`,
      `        badge: 'OSHA 1.0 mg/m³ · IPC § 701.7 · 316L',`,
      `        badgeClass: 'bg-sky-700 text-white',`,
      `        title: '業務用スチコン ボイラー洗浄酸ミスト・蒸気逆流シミュレーター',`,
      `        desc: '60°C超でのスルファミン酸熱加水分解、OSHA/NIOSH 酸性ミスト基準、CO₂圧力によるドアパッキン蒸気逆流、IPC § 701.7 排水クエンチ温度及び316L塩化物孔食を解析。',`,
      `        cta: 'スチコン洗浄リスクを診断',`,
      `        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'`,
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
  if (src.includes(`'commercialCombiOvenDescaling'`)) {
    console.log(`⏭️  ${rel}: commercialCombiOvenDescaling already wired`);
    return;
  }

  const unionRx = lfPattern(`  | 'commercialHoldingCabinet'`);
  const unionMatch = unionRx.exec(src);
  if (!unionMatch) throw new Error(`Union anchor not found in ${rel}`);
  const unionEol = detectEol(src, unionMatch.index);
  src = src.replace(unionRx, `  | 'commercialCombiOvenDescaling'${unionEol}  | 'commercialHoldingCabinet'`);

  const routeRx = lfPattern(routeAnchorLf);
  const routeMatch = routeRx.exec(src);
  if (!routeMatch) throw new Error(`Route anchor not found in ${rel}`);
  const routeEol = detectEol(src, routeMatch.index);
  src = src.replace(routeRx, newRouteLf.replace(/\n/g, routeEol));

  const catRx = lfPattern(`  commercialHoldingCabinet: {`);
  const catMatch = catRx.exec(src);
  if (!catMatch) throw new Error(`Catalog anchor not found in ${rel}`);
  const catEol = detectEol(src, catMatch.index);
  src = src.replace(catRx, `${catalogEntryLf.replace(/\n/g, catEol)}${catEol}  commercialHoldingCabinet: {`);

  writeText(rel, src);
  console.log(`✅ Updated ${rel}: ${desc}`);
}

function wireBlogRouting() {
  const enEntry = [
    `  commercialCombiOvenDescaling: {`,
    `    path: '/tools/commercial-combi-oven-descaling-modeler/',`,
    `    icon: '⚗️',`,
    `    title: 'Commercial Combi Oven Boiler Descaling & Acid Aerosol Modeler',`,
    `    description: 'Model sulfamic acid thermal hydrolysis (>60°C), OSHA/NIOSH acid mist inhalation limits, steam inversion past silicone gaskets, IPC § 701.7 drain quench tempering, and 316L stainless pitting.',`,
    `    cta: 'Model Combi Oven Descaling'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialCombiOvenDescaling: {`,
    `    path: '/tools/commercial-combi-oven-descaling-modeler/',`,
    `    icon: '⚗️',`,
    `    title: isEs ? 'Simulador de Descalcificación y Aerosoles Ácidos en Hornos Combi' :`,
    `           isPt ? 'Simulador de Descalcificação e Aerossóis Ácidos em Fornos Combinados' :`,
    `           isZh ? '商用万能蒸烤箱锅炉除垢酸雾与蒸汽倒灌模拟器' :`,
    `           '業務用スチコン ボイラー洗浄酸ミスト・蒸気逆流シミュレーター',`,
    `    description: isEs ? 'Modele la hidrólisis térmica del ácido sulfámico (>60 °C), límites OSHA/NIOSH de niebla ácida, inversión de vapor por juntas, enfriamiento IPC § 701.7 y corrosión en acero 316L.' :`,
    `                 isPt ? 'Modele a hidrólise térmica do ácido sulfâmico (>60 °C), limites OSHA/NIOSH de névoa ácida, inversão de vapor em guarnições, têmpera IPC § 701.7 e corrosão em aço 316L.' :`,
    `                 isZh ? '科学模拟 60°C 以上氨基磺酸热解产酸雾、OSHA/NIOSH 职业吸入限值、门封蒸汽倒灌、IPC § 701.7 排水降温及 316L 不锈钢点蚀风险。' :`,
    `                 '60°C超でのスルファミン酸熱加水分解、OSHA/NIOSH 酸性ミスト基準、ドアパッキン蒸気逆流、IPC § 701.7 排水クエンチ温度および316L塩化物孔食を解析します。',`,
    `    cta: isEs ? 'Simular Descalcificación Combi' : isPt ? 'Simular Descalcificação Combi' : isZh ? '模拟蒸烤箱除垢风险' : 'スチコン洗浄リスクを診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(heated-holding-cabinet|warming-drawer.*staph|holding-cabinet.*enterotoxin)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(combi-oven-descaling|sulfamic-acid-aerosol|combi-oven.*hydrolysis)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialCombiOvenDescaling';\n} else if (/(silicone-baby-bottle-teats|steam-sterilization-microplastics)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'babyBottle';\n} else if (/(melamine-trays-plates|rasff-2026-6451-5904)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'melamineFormaldehyde';\n} else if (/(heated-holding-cabinet|warming-drawer.*staph|holding-cabinet.*enterotoxin)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/blog/[slug].astro', routeAnchor, newRoute, enEntry, 'EN blog routing + commercialCombiOvenDescaling');
  wireRouteAndCatalog('src/pages/[lang]/blog/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] blog routing + commercialCombiOvenDescaling');
}

function wireCompareRouting() {
  const enEntry = [
    `  commercialCombiOvenDescaling: {`,
    `    path: '/tools/commercial-combi-oven-descaling-modeler/',`,
    `    icon: '⚗️',`,
    `    title: 'Commercial Combi Oven Boiler Descaling & Acid Aerosol Modeler',`,
    `    description: 'Model sulfamic acid thermal hydrolysis (>60°C), OSHA/NIOSH acid mist inhalation limits, steam inversion past silicone gaskets, IPC § 701.7 drain quench tempering, and 316L stainless pitting.',`,
    `    cta: 'Model Combi Oven Descaling'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialCombiOvenDescaling: {`,
    `    path: '/tools/commercial-combi-oven-descaling-modeler/',`,
    `    icon: '⚗️',`,
    `    title: isEs ? 'Simulador de Descalcificación y Aerosoles Ácidos en Hornos Combi' :`,
    `           isPt ? 'Simulador de Descalcificação e Aerossóis Ácidos em Fornos Combinados' :`,
    `           isZh ? '商用万能蒸烤箱锅炉除垢酸雾与蒸汽倒灌模拟器' :`,
    `           '業務用スチコン ボイラー洗浄酸ミスト・蒸気逆流シミュレーター',`,
    `    description: isEs ? 'Modele la hidrólisis térmica del ácido sulfámico (>60 °C), límites OSHA/NIOSH de niebla ácida, inversión de vapor por juntas, enfriamiento IPC § 701.7 y corrosión en acero 316L.' :`,
    `                 isPt ? 'Modele a hidrólise térmica do ácido sulfâmico (>60 °C), limites OSHA/NIOSH de névoa ácida, inversão de vapor em guarnições, têmpera IPC § 701.7 e corrosão em aço 316L.' :`,
    `                 isZh ? '科学模拟 60°C 以上氨基磺酸热解产酸雾、OSHA/NIOSH 职业吸入限值、门封蒸汽倒灌、IPC § 701.7 排水降温及 316L 不锈钢点蚀风险。' :`,
    `                 '60°C超でのスルファミン酸熱加水分解、OSHA/NIOSH 酸性ミスト基準、ドアパッキン蒸気逆流、IPC § 701.7 排水クエンチ温度および316L塩化物孔食を解析します。',`,
    `    cta: isEs ? 'Simular Descalcificación Combi' : isPt ? 'Simular Descalcificação Combi' : isZh ? '模拟蒸烤箱除垢风险' : 'スチコン洗浄リスクを診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(holding-cabinet|warming-drawer|proofer-cabinet|banquet-cabinet)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(combi-oven|steam-oven-descaling|boiler-descaling)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialCombiOvenDescaling';\n} else if (/(holding-cabinet|warming-drawer|proofer-cabinet|banquet-cabinet)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/compare/[slug].astro', routeAnchor, newRoute, enEntry, 'EN compare routing + commercialCombiOvenDescaling');
  wireRouteAndCatalog('src/pages/[lang]/compare/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] compare routing + commercialCombiOvenDescaling');
}

function wireRssFeed() {
  const rel = 'src/pages/rss.xml.ts';
  let src = readText(rel);
  if (src.includes(`/tools/commercial-combi-oven-descaling-modeler/`)) {
    console.log(`⏭️  ${rel}: commercial-combi-oven-descaling-modeler already present`);
    return;
  }
  const rx = lfPattern(`  {\n    path: '/tools/commercial-heated-holding-cabinet-modeler/',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`RSS anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const entry = [
    `  {`,
    `    path: '/tools/commercial-combi-oven-descaling-modeler/',`,
    `    title: 'Commercial Combi Oven Boiler Descaling Acid Aerosol & Steam Inversion Modeler',`,
    `    description: 'Model automated boiler steam generation descaling cycles with sulfamic acid aerosols, gasket embrittlement under 130°C superheated steam, IPC § 701.7 drain quench tempering, and worker inhalation thresholds under OSHA/NIOSH standards.',`,
    `    date: '2026-11-30'`,
    `  },`,
    ``
  ].join(eol);
  src = src.slice(0, match.index) + entry + src.slice(match.index);
  writeText(rel, src);
  console.log(`✅ Updated ${rel}: added commercial-combi-oven-descaling-modeler`);
}

function syncLlmsTxt() {
  const rel = 'public/llms.txt';
  let src = readText(rel);

  src = src.replace(/\*\*12812\+ static pages\*\*/g, '**12827+ static pages**');
  src = src.replace(/\*\*98 Google-indexed everyday consumer tools\*\*/g, '**99 Google-indexed everyday consumer tools**');
  src = src.replace(/\*\*164 evergreen guides per language\*\* \(820 localized articles\)/g, '**167 evergreen guides per language** (835 localized articles)');
  src = src.replace(/All \*\*98 Google-indexed everyday consumer diagnostic tools\*\*/g, 'All **99 Google-indexed everyday consumer diagnostic tools**');

  if (!src.includes('combi-oven-descaling-sulfamic-acid-aerosol-safety-guide')) {
    const blogData = JSON.parse(readText('src/data/blog.json'));
    const waveSlugs = [
      'combi-oven-descaling-sulfamic-acid-aerosol-safety-guide',
      'silicone-baby-bottle-teats-steam-sterilization-microplastics-guide',
      'melamine-trays-plates-rasff-2026-6451-5904-formaldehyde-safety-guide'
    ];
    const headerRx = /\r?\n\r?\n## Consumer Interactive Kitchen Safety Tools/;
    const headerMatch = headerRx.exec(src);
    if (!headerMatch) {
      throw new Error(`Section header not found in ${rel}`);
    }
    const eol = detectEol(src, headerMatch.index);
    const bullets = waveSlugs.map((slug) => {
      const p = blogData.find((x) => x.slug === slug);
      if (!p) throw new Error(`Missing Wave 110 guide in blog.json: ${slug}`);
      return `- [${p.title}](https://isitkitchensafe.com/blog/${p.slug}/): ${p.excerpt}`;
    }).join(eol);

    src = src.slice(0, headerMatch.index) + eol + bullets + src.slice(headerMatch.index);
  }

  if (!src.includes('/tools/commercial-combi-oven-descaling-modeler/')) {
    const toolAnchor = `- [Commercial Heated Food Holding Cabinet Relative Humidity & Bacterial Enterotoxin Desiccation Modeler](https://isitkitchensafe.com/tools/commercial-heated-holding-cabinet-modeler/):`;
    const idx = src.indexOf(toolAnchor);
    if (idx === -1) {
      throw new Error(`Tool anchor not found in ${rel}`);
    }
    const eol = detectEol(src, idx);
    const toolLine = `- [Commercial Combi Oven Boiler Descaling Acid Aerosol & Steam Inversion Modeler](https://isitkitchensafe.com/tools/commercial-combi-oven-descaling-modeler/): Model sulfamic acid thermal hydrolysis (>60°C), ammonium bisulfate mist vs. OSHA/NIOSH PELs, CO₂ pressure steam inversion past silicone door gaskets, IPC § 701.7 cold-water drain quenching, and 316L stainless pitting across 5 languages.`;
    src = src.slice(0, idx) + toolLine + eol + src.slice(idx);
  }

  writeText(rel, src);
  console.log('✅ Synchronized public/llms.txt (99 tools, 167 guides / 835 localized, 12,827+ pages)');
}

function syncReadme() {
  const rel = 'README.md';
  let src = readText(rel);
  const eol = src.includes('\r\n') ? '\r\n' : '\n';

  src = src.replace(/\*\*12812\+ static pages\*\*/g, '**12827+ static pages**');
  src = src.replace(/\*\*12,812\+ Static Pages\*\*/g, '**12,827+ Static Pages**');
  src = src.replace(/\*\*98 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**99 Google-indexed Everyday Consumer Kitchen Safety Tools**');
  src = src.replace(/\(98 Google-Indexed Tools\)/g, '(99 Google-Indexed Tools)');
  src = src.replace(/\*\*98 Home Kitchen Safety\*\* \+ \*\*112 Commercial & Industrial Engineering Lab\*\*/g, '**99 Home Kitchen Safety** + **111 Commercial & Industrial Engineering Lab**');
  src = src.replace(/\*\*98 high-utility consumer tools\*\*/g, '**99 high-utility consumer tools**');
  src = src.replace(/\*\*98 Home Kitchen Safety\*\* \+ \*\*112 Commercial Engineering\*\*/g, '**99 Home Kitchen Safety** + **111 Commercial Engineering**');
  src = src.replace(/\*\*98 Google-indexed Consumer Utilities\*\*/g, '**99 Google-indexed Consumer Utilities**');
  src = src.replace(/\*\*164 evergreen guides × 5 languages = 820 localized articles\*\*/g, '**167 evergreen guides × 5 languages = 835 localized articles**');
  src = src.replace(/\*\*164 Evergreen Multilingual Blog Guides\*\* \(\*\*164 evergreen guides × 5 languages = 820 localized articles\*\*\)/g, '**167 Evergreen Multilingual Blog Guides** (**167 evergreen guides × 5 languages = 835 localized articles**)');
  src = src.replace(/\*\*164 Evergreen Guides × 5 Languages = 820 Articles\*\*/g, '**167 Evergreen Guides × 5 Languages = 835 Articles**');

  if (!src.includes('commercial-combi-oven-descaling-modeler')) {
    const bulletAnchor = `- **Commercial Heated Food Holding Cabinet Relative Humidity & Bacterial Enterotoxin Desiccation Modeler**`;
    if (!src.includes(bulletAnchor)) {
      throw new Error(`README bullet anchor not found`);
    }
    const newBullet = `- **Commercial Combi Oven Boiler Descaling Acid Aerosol & Steam Inversion Modeler** (\`commercial-combi-oven-descaling-modeler\`)`;
    src = src.replace(bulletAnchor, `${newBullet}${eol}${bulletAnchor}`);
  }

  writeText(rel, src);
  console.log('✅ Synchronized README.md (99 tools, 167 guides / 835 articles, 12,827+ pages)');
}

function main() {
  wireEnglishToolsHub();
  wireMultilingualToolsHub();
  wireBlogRouting();
  wireCompareRouting();
  wireRssFeed();
  syncLlmsTxt();
  syncReadme();
  console.log('\n🎉 Wave 110 wiring completed cleanly.');
}

main();
