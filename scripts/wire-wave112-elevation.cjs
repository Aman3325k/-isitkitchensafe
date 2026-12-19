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
  if (src.includes(`slug: 'commercial-tilting-braising-pan-modeler'`)) {
    console.log(`⏭️  ${rel}: featuredHeroTools already has commercial-tilting-braising-pan-modeler`);
    return;
  }
  const rx = lfPattern(`  {\n    slug: 'commercial-combi-oven-descaling-modeler',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`Anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const insertion = [
    `  {`,
    `    slug: 'commercial-tilting-braising-pan-modeler',`,
    `    isNew: true,`,
    `    badge: 'NSF/ANSI 4 · Timoshenko ΔT · Viton / NSF H1',`,
    `    badgeClass: 'bg-orange-700 text-white',`,
    `    title: 'Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler',`,
    `    desc: 'Model cold deglazing thermal shock plate crowning (350°C to 2°C ΔT), Timoshenko bimaterial curvature vs. cast iron fracture, NBR vs. Viton FKM hydraulic seal pyrolysis at 140 bar, and NSF/ANSI 4 ≤3.0°/s scald wave containment.',`,
    `    cta: 'Model Braising Pan Safety',`,
    `    ctaClass: 'bg-orange-700 hover:bg-orange-800 text-white'`,
    `  },`,
    ``
  ].join(eol);
  const out = src.slice(0, match.index) + insertion + src.slice(match.index);
  writeText(rel, out);
  console.log(`✅ Updated ${rel}: featuredHeroTools commercial-tilting-braising-pan-modeler`);
}

function wireMultilingualToolsHub() {
  const rel = 'src/pages/[lang]/tools/index.astro';
  const src = readText(rel);
  const existingMatches = src.match(/slug:\s*'commercial-tilting-braising-pan-modeler'/g) || [];
  if (existingMatches.length === 3) {
    console.log(`⏭️  ${rel}: heroTools already has 3 commercial-tilting-braising-pan-modeler spotlights`);
    return;
  }
  if (existingMatches.length !== 0) {
    throw new Error(`Unexpected count (${existingMatches.length}) of commercial-tilting-braising-pan-modeler in ${rel}`);
  }

  const rx = new RegExp(`      \\{\\r?\\n        slug: 'commercial-combi-oven-descaling-modeler',`, 'g');
  const matches = [...src.matchAll(rx)];
  if (matches.length !== 3) {
    throw new Error(`Expected 3 occurrences of commercial-combi-oven-descaling-modeler heroTools in ${rel}, found ${matches.length}`);
  }

  const localizedEntries = [
    // 0: es
    [
      `      {`,
      `        slug: 'commercial-tilting-braising-pan-modeler',`,
      `        isNew: true,`,
      `        badge: 'NSF/ANSI 4 · Timoshenko ΔT · Viton / H1',`,
      `        badgeClass: 'bg-orange-700 text-white',`,
      `        title: 'Simulador de Choque Térmico y Sellos Hidráulicos en Sartén Basculante',`,
      `        desc: 'Modele el abombamiento por desglasado frío (ΔT 350 °C a 2 °C), curvatura bimetálica de Timoshenko vs. fractura de hierro fundido, rotura de retenes NBR a 140 bar y control de olas hirviendo ≤3,0°/s.',`,
      `        cta: 'Simular Sartén Basculante',`,
      `        ctaClass: 'bg-orange-700 hover:bg-orange-800 text-white'`,
      `      },`,
    ],
    // 1: zh-cn
    [
      `      {`,
      `        slug: 'commercial-tilting-braising-pan-modeler',`,
      `        isNew: true,`,
      `        badge: 'NSF/ANSI 4 · 铁木辛柯 ΔT · 氟胶/H1',`,
      `        badgeClass: 'bg-orange-700 text-white',`,
      `        title: '商用倾翻式炒锅热冲击翘曲与液压密封失效模拟器',`,
      `        desc: '模拟高温锅底冷液去焦拱曲（350°C 至 2°C 温差）、铁木辛柯双金属弯曲与铸铁脆裂、140 bar 液压油封热老化喷爆及 NSF/ANSI 4 ≤3.0°/s 防烫波浪限值。',`,
      `        cta: '模拟倾翻炒锅安全',`,
      `        ctaClass: 'bg-orange-700 hover:bg-orange-800 text-white'`,
      `      },`,
    ],
    // 2: ja
    [
      `      {`,
      `        slug: 'commercial-tilting-braising-pan-modeler',`,
      `        isNew: true,`,
      `        badge: 'NSF/ANSI 4 · ティモシェンコ ΔT · H1油',`,
      `        badgeClass: 'bg-orange-700 text-white',`,
      `        title: '業務用ティルティングパン熱衝撃反り＆油圧シール劣化モデラー',`,
      `        desc: '冷水デグラッセによる底板永久湾曲（350°C→2°C ΔT）、バイメタル曲率と鋳鉄脆性破壊、140 bar 油圧シール破断、および NSF/ANSI 4 ≤3.0°/秒熱湯飛散防止を解析。',`,
      `        cta: '平釜・熱歪みリスク診断',`,
      `        ctaClass: 'bg-orange-700 hover:bg-orange-800 text-white'`,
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
  if (src.includes(`'commercialTiltingBraisingPan'`)) {
    console.log(`⏭️  ${rel}: commercialTiltingBraisingPan already wired`);
    return;
  }

  const unionRx = lfPattern(`  | 'commercialCombiOvenDescaling'`);
  const unionMatch = unionRx.exec(src);
  if (!unionMatch) throw new Error(`Union anchor not found in ${rel}`);
  const unionEol = detectEol(src, unionMatch.index);
  src = src.replace(unionRx, `  | 'commercialTiltingBraisingPan'${unionEol}  | 'commercialCombiOvenDescaling'`);

  const routeRx = lfPattern(routeAnchorLf);
  const routeMatch = routeRx.exec(src);
  if (!routeMatch) throw new Error(`Route anchor not found in ${rel}`);
  const routeEol = detectEol(src, routeMatch.index);
  src = src.replace(routeRx, newRouteLf.replace(/\n/g, routeEol));

  const catRx = lfPattern(`  commercialCombiOvenDescaling: {`);
  const catMatch = catRx.exec(src);
  if (!catMatch) throw new Error(`Catalog anchor not found in ${rel}`);
  const catEol = detectEol(src, catMatch.index);
  src = src.replace(catRx, `${catalogEntryLf.replace(/\n/g, catEol)}${catEol}  commercialCombiOvenDescaling: {`);

  writeText(rel, src);
  console.log(`✅ Updated ${rel}: ${desc}`);
}

function wireBlogRouting() {
  const enEntry = [
    `  commercialTiltingBraisingPan: {`,
    `    path: '/tools/commercial-tilting-braising-pan-modeler/',`,
    `    icon: '⚙️',`,
    `    title: 'Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler',`,
    `    description: 'Model cold deglazing thermal shock plate warping (350°C to 2°C ΔT), Viton vs. NBR hydraulic cylinder seal pyrolysis, NSF H1 PAO fluid compliance, and ≤3.0°/s scald wave containment.',`,
    `    cta: 'Model Braising Pan Safety'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialTiltingBraisingPan: {`,
    `    path: '/tools/commercial-tilting-braising-pan-modeler/',`,
    `    icon: '⚙️',`,
    `    title: isEs ? 'Simulador de Choque Térmico y Sellos Hidráulicos en Sartén Basculante' :`,
    `           isPt ? 'Simulador de Empenamento Térmico e Selos em Frigideira Basculante' :`,
    `           isZh ? '商用倾翻式炒锅热冲击翘曲与液压密封失效模拟器' :`,
    `           '業務用ティルティングパン熱衝撃反り＆油圧シール劣化モデラー',`,
    `    description: isEs ? 'Modele el abombamiento por desglasado frío (ΔT 350 °C a 2 °C), degradación de sellos hidráulicos a 140 bar, aceite NSF H1 y olas hirviendo ≤3,0°/s bajo normas NSF/ANSI 4 y OSHA.' :`,
    `                 isPt ? 'Modele o empenamento por deglaçagem fria (ΔT 350 °C a 2 °C), degradação de selos hidráulicos a 140 bar, óleo NSF H1 e contenção de ondas ≤3,0°/s sob NSF/ANSI 4 e OSHA.' :`,
    `                 isZh ? '科学模拟 350°C 至 2°C 冷液去焦热冲击翘曲、140 bar 液压油封热解老化、NSF H1 食品级 PAO 液压油合规与 ≤3.0°/秒波浪防烫限值。' :`,
    `                 '350°C→2°C冷水デグラッセによる底板永久反り、140 bar油圧シール熱劣化、NSF H1作動油適合性、およびNSF/ANSI 4 ≤3.0°/秒熱湯飛散防止を解析します。',`,
    `    cta: isEs ? 'Simular Sartén Basculante' : isPt ? 'Simular Frigideira Basculante' : isZh ? '模拟倾翻炒锅风险' : '平釜・熱歪みリスク診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(combi-oven-descaling|sulfamic-acid-aerosol|combi-oven.*hydrolysis)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(tilting-braising-pan|braising-pan-deglazing)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialTiltingBraisingPan';\n} else if (/(nutribullet-600-900-blender-recall|27-122-cup-rim|kitchen-hq-thermal-bowls-microwave-spring-fire-recall)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'recallsScanner';\n} else if (/(combi-oven-descaling|sulfamic-acid-aerosol|combi-oven.*hydrolysis)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/blog/[slug].astro', routeAnchor, newRoute, enEntry, 'EN blog routing + commercialTiltingBraisingPan');
  wireRouteAndCatalog('src/pages/[lang]/blog/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] blog routing + commercialTiltingBraisingPan');
}

function wireCompareRouting() {
  const enEntry = [
    `  commercialTiltingBraisingPan: {`,
    `    path: '/tools/commercial-tilting-braising-pan-modeler/',`,
    `    icon: '⚙️',`,
    `    title: 'Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler',`,
    `    description: 'Model cold deglazing thermal shock plate warping (350°C to 2°C ΔT), Viton vs. NBR hydraulic cylinder seal pyrolysis, NSF H1 PAO fluid compliance, and ≤3.0°/s scald wave containment.',`,
    `    cta: 'Model Braising Pan Safety'`,
    `  },`
  ].join('\n');

  const langEntry = [
    `  commercialTiltingBraisingPan: {`,
    `    path: '/tools/commercial-tilting-braising-pan-modeler/',`,
    `    icon: '⚙️',`,
    `    title: isEs ? 'Simulador de Choque Térmico y Sellos Hidráulicos en Sartén Basculante' :`,
    `           isPt ? 'Simulador de Empenamento Térmico e Selos em Frigideira Basculante' :`,
    `           isZh ? '商用倾翻式炒锅热冲击翘曲与液压密封失效模拟器' :`,
    `           '業務用ティルティングパン熱衝撃反り＆油圧シール劣化モデラー',`,
    `    description: isEs ? 'Modele el abombamiento por desglasado frío (ΔT 350 °C a 2 °C), degradación de sellos hidráulicos a 140 bar, aceite NSF H1 y olas hirviendo ≤3,0°/s bajo normas NSF/ANSI 4 y OSHA.' :`,
    `                 isPt ? 'Modele o empenamento por deglaçagem fria (ΔT 350 °C a 2 °C), degradação de selos hidráulicos a 140 bar, óleo NSF H1 e contenção de ondas ≤3,0°/s sob NSF/ANSI 4 e OSHA.' :`,
    `                 isZh ? '科学模拟 350°C 至 2°C 冷液去焦热冲击翘曲、140 bar 液压油封热解老化、NSF H1 食品级 PAO 液压油合规与 ≤3.0°/秒波浪防烫限值。' :`,
    `                 '350°C→2°C冷水デグラッセによる底板永久反り、140 bar油圧シール熱劣化、NSF H1作動油適合性、およびNSF/ANSI 4 ≤3.0°/秒熱湯飛散防止を解析します。',`,
    `    cta: isEs ? 'Simular Sartén Basculante' : isPt ? 'Simular Frigideira Basculante' : isZh ? '模拟倾翻炒锅风险' : '平釜・熱歪みリスク診断'`,
    `  },`
  ].join('\n');

  const routeAnchor = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling|combi-oven|steam-oven-descaling|boiler-descaling)/.test(toolMatchSlug)) {`;
  const newRoute = `let recommendedToolKey: RecommendedToolKey = 'symbol';\nif (/(tilting-braising-pan|braising-pan|tilt-skillet)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialTiltingBraisingPan';\n} else if (/(sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling|combi-oven|steam-oven-descaling|boiler-descaling)/.test(toolMatchSlug)) {`;

  wireRouteAndCatalog('src/pages/compare/[slug].astro', routeAnchor, newRoute, enEntry, 'EN compare routing + commercialTiltingBraisingPan');
  wireRouteAndCatalog('src/pages/[lang]/compare/[slug].astro', routeAnchor, newRoute, langEntry, '[lang] compare routing + commercialTiltingBraisingPan');
}

function wireRssFeed() {
  const rel = 'src/pages/rss.xml.ts';
  let src = readText(rel);
  if (src.includes(`/tools/commercial-tilting-braising-pan-modeler/`)) {
    console.log(`⏭️  ${rel}: commercial-tilting-braising-pan-modeler already present`);
    return;
  }
  const rx = lfPattern(`  {\n    path: '/tools/commercial-combi-oven-descaling-modeler/',`);
  const match = rx.exec(src);
  if (!match) {
    throw new Error(`RSS anchor not found in ${rel}`);
  }
  const eol = detectEol(src, match.index);
  const entry = [
    `  {`,
    `    path: '/tools/commercial-tilting-braising-pan-modeler/',`,
    `    title: 'Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler',`,
    `    description: 'Model cold deglazing thermal shock plate warping (350°C to 2°C ΔT), Viton vs. NBR hydraulic cylinder seal breakdown at 140 bar, NSF H1 PAO hydraulic oil compliance, and ≤3.0°/s scald wave containment under NSF/ANSI 4 and OSHA.',`,
    `    date: '2026-12-10'`,
    `  },`,
    ``
  ].join(eol);
  src = src.slice(0, match.index) + entry + src.slice(match.index);
  writeText(rel, src);
  console.log(`✅ Updated ${rel}: added commercial-tilting-braising-pan-modeler`);
}

function syncLlmsTxt() {
  const rel = 'public/llms.txt';
  let src = readText(rel);

  src = src.replace(/\*\*12852\+ static pages\*\*/g, '**12867+ static pages**');
  src = src.replace(/\*\*99 Google-indexed everyday consumer tools\*\*/g, '**100 Google-indexed everyday consumer tools**');
  src = src.replace(/\*\*167 evergreen guides per language\*\* \(835 localized articles\)/g, '**170 evergreen guides per language** (850 localized articles)');
  src = src.replace(/All \*\*99 Google-indexed everyday consumer diagnostic tools\*\*/g, 'All **100 Google-indexed everyday consumer diagnostic tools**');

  if (!src.includes('tilting-braising-pan-deglazing-thermal-shock-hydraulic-safety-guide')) {
    const blogData = JSON.parse(readText('src/data/blog.json'));
    const waveSlugs = [
      'tilting-braising-pan-deglazing-thermal-shock-hydraulic-safety-guide',
      'nutribullet-600-900-blender-recall-27-122-cup-rim-safety-guide',
      'kitchen-hq-thermal-bowls-microwave-spring-fire-recall-safety-guide'
    ];
    const headerRx = /\r?\n\r?\n## Consumer Interactive Kitchen Safety Tools/;
    const headerMatch = headerRx.exec(src);
    if (!headerMatch) {
      throw new Error(`Section header not found in ${rel}`);
    }
    const eol = detectEol(src, headerMatch.index);
    const bullets = waveSlugs.map((slug) => {
      const p = blogData.find((x) => x.slug === slug);
      if (!p) throw new Error(`Missing Wave 112 guide in blog.json: ${slug}`);
      return `- [${p.title}](https://isitkitchensafe.com/blog/${p.slug}/): ${p.excerpt}`;
    }).join(eol);

    src = src.slice(0, headerMatch.index) + eol + bullets + src.slice(headerMatch.index);
  }

  if (!src.includes('/tools/commercial-tilting-braising-pan-modeler/')) {
    const toolAnchor = `- [Commercial Combi Oven Boiler Descaling Acid Aerosol & Steam Inversion Modeler](https://isitkitchensafe.com/tools/commercial-combi-oven-descaling-modeler/):`;
    const idx = src.indexOf(toolAnchor);
    if (idx === -1) {
      throw new Error(`Tool anchor not found in ${rel}`);
    }
    const eol = detectEol(src, idx);
    const toolLine = `- [Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler](https://isitkitchensafe.com/tools/commercial-tilting-braising-pan-modeler/): Model cold deglazing thermal shock plate crowning (350°C to 2°C ΔT), Timoshenko bimaterial stress vs. cast iron brittle fracture, Viton vs. NBR hydraulic seal pyrolysis at 140 bar, NSF H1 PAO fluid compliance, and NSF/ANSI 4 ≤3.0°/s scald wave containment across 5 languages.`;
    src = src.slice(0, idx) + toolLine + eol + src.slice(idx);
  }

  writeText(rel, src);
  console.log('✅ Synchronized public/llms.txt (100 tools, 170 guides / 850 localized, 12,867+ pages)');
}

function syncReadme() {
  const rel = 'README.md';
  let src = readText(rel);
  const eol = src.includes('\r\n') ? '\r\n' : '\n';

  src = src.replace(/\*\*12852\+ static pages\*\*/g, '**12867+ static pages**');
  src = src.replace(/\*\*12,852\+ Static Pages\*\*/g, '**12,867+ Static Pages**');
  src = src.replace(/\*\*99 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**100 Google-indexed Everyday Consumer Kitchen Safety Tools**');
  src = src.replace(/\(99 Google-Indexed Tools\)/g, '(100 Google-Indexed Tools)');
  src = src.replace(/\*\*99 Home Kitchen Safety\*\* \+ \*\*111 Commercial & Industrial Engineering Lab\*\*/g, '**100 Home Kitchen Safety** + **110 Commercial & Industrial Engineering Lab**');
  src = src.replace(/\*\*99 high-utility consumer tools\*\*/g, '**100 high-utility consumer tools**');
  src = src.replace(/\*\*99 Home Kitchen Safety\*\* \+ \*\*111 Commercial Engineering\*\*/g, '**100 Home Kitchen Safety** + **110 Commercial Engineering**');
  src = src.replace(/\*\*99 Google-indexed Consumer Utilities\*\*/g, '**100 Google-indexed Consumer Utilities**');
  src = src.replace(/\*\*167 Evergreen Multilingual Blog Guides\*\*/g, '**170 Evergreen Multilingual Blog Guides**');
  src = src.replace(/\*\*167 evergreen guides × 5 languages = 835 localized articles\*\*/g, '**170 evergreen guides × 5 languages = 850 localized articles**');
  src = src.replace(/\*\*167 Evergreen Multilingual Blog Guides\*\* \(\*\*167 evergreen guides × 5 languages = 835 localized articles\*\*\)/g, '**170 Evergreen Multilingual Blog Guides** (**170 evergreen guides × 5 languages = 850 localized articles**)');
  src = src.replace(/\*\*167 Evergreen Guides × 5 Languages = 835 Articles\*\*/g, '**170 Evergreen Guides × 5 Languages = 850 Articles**');
  src = src.replace(/\*\*288 High-Intent Brand & Material Comparisons\*\*/g, '**293 High-Intent Brand & Material Comparisons**');

  if (!src.includes('commercial-tilting-braising-pan-modeler')) {
    const bulletAnchor = `- **Commercial Combi Oven Boiler Descaling Acid Aerosol & Steam Inversion Modeler**`;
    if (!src.includes(bulletAnchor)) {
      throw new Error(`README bullet anchor not found`);
    }
    const newBullet = `- **Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler** (\`commercial-tilting-braising-pan-modeler\`)`;
    src = src.replace(bulletAnchor, `${newBullet}${eol}${bulletAnchor}`);
  }

  writeText(rel, src);
  console.log('✅ Synchronized README.md (100 tools, 170 guides / 850 articles, 12,867+ pages)');
}

function main() {
  wireEnglishToolsHub();
  wireMultilingualToolsHub();
  wireBlogRouting();
  wireCompareRouting();
  wireRssFeed();
  syncLlmsTxt();
  syncReadme();
  console.log('\n🎉 Wave 112 wiring completed cleanly.');
}

main();
