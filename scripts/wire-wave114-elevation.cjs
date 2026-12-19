#!/usr/bin/env node
/**
 * Wave 114 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #101 (commercial-steam-jacket-kettle-modeler) across EN + ES + PT + ZH-CN + JA Tools Hubs
 * - Wires contextual routing in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md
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

// 1. src/pages/tools/index.astro (EN spotlight hero card)
updateFile('src/pages/tools/index.astro', (content) => {
  if (content.includes("slug: 'commercial-steam-jacket-kettle-modeler'")) return content;
  const target = `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-tilting-braising-pan-modeler',`;
  const replacement = `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-steam-jacket-kettle-modeler',
    isNew: true,
    badge: 'ASME VIII · SRV Choking · Vacuum Implosion',
    badgeClass: 'bg-sky-800 text-white',
    title: 'Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler',
    desc: 'Model 2/3 steam jacket MAWP overpressure, ASME Section VIII Div. 1 relief valve fouling and steam-trap condensate hammer, post-boilout vacuum collapse (<14.7 psi), and thermal scald wave containment under NSF/ANSI 4.',
    cta: 'Model Kettle Pressure Safety',
    ctaClass: 'bg-sky-800 hover:bg-sky-900 text-white'
  },
  {
    slug: 'commercial-tilting-braising-pan-modeler',`;
  return replaceOnce(content, target, replacement, 'src/pages/tools/index.astro');
});

// 2. src/pages/[lang]/tools/index.astro (ES, ZH-CN, JA spotlight heroTools)
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  const replacements = [
    {
      label: 'es heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-tilting-braising-pan-modeler',
        isNew: true,
        badge: 'NSF/ANSI 4 · Timoshenko ΔT · Viton / H1',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · Válvula SRV · Implosión por Vacío',
        badgeClass: 'bg-sky-800 text-white',
        title: 'Modelador de Sobrepresión, Válvula SRV e Implosión en Marmitas de Vapor',
        desc: 'Modele la sobrepresión MAWP en camisa 2/3 de vapor, obstrucción de válvula ASME Sección VIII y golpe de ariete, colapso por vacío tras lavado caliente y oleaje térmico bajo NSF/ANSI 4.',
        cta: 'Modelar Marmita de Vapor',
        ctaClass: 'bg-sky-800 hover:bg-sky-900 text-white'
      },
      {
        slug: 'commercial-tilting-braising-pan-modeler',
        isNew: true,
        badge: 'NSF/ANSI 4 · Timoshenko ΔT · Viton / H1',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-tilting-braising-pan-modeler',
        isNew: true,
        badge: 'NSF/ANSI 4 · 铁木辛柯 ΔT · 氟胶/H1',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · 安全阀堵塞 · 真空内爆',
        badgeClass: 'bg-sky-800 text-white',
        title: '商用蒸汽夹层锅超压、安全阀堵塞与真空内爆模拟器',
        desc: '精确模拟 2/3 蒸汽夹套超压 MAWP、ASME 第 VIII 卷安全阀结垢与冷凝水锤冲击、热碱煮洗后真空内瘪失稳及 NSF/ANSI 4 高温烫伤波浪安全限值。',
        cta: '模拟夹层锅安全风险',
        ctaClass: 'bg-sky-800 hover:bg-sky-900 text-white'
      },
      {
        slug: 'commercial-tilting-braising-pan-modeler',
        isNew: true,
        badge: 'NSF/ANSI 4 · 铁木辛柯 ΔT · 氟胶/H1',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-tilting-braising-pan-modeler',
        isNew: true,
        badge: 'NSF/ANSI 4 · ティモシェンコ ΔT · H1油',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · 安全弁閉塞 · 真空座屈',
        badgeClass: 'bg-sky-800 text-white',
        title: '業務用蒸気二重釜 過圧・安全弁閉塞＆真空圧壊シミュレーター',
        desc: 'ASME Section VIII 準拠の蒸気ジャケット最高使用圧力(MAWP)超過、安全弁固着やスチームトラップ水撃(ウォーターハンマー)、洗浄後冷却時の真空圧壊座屈、NSF/ANSI 4 熱湯飛散リスクを解析。',
        cta: '蒸気二重釜リスク診断',
        ctaClass: 'bg-sky-800 hover:bg-sky-900 text-white'
      },
      {
        slug: 'commercial-tilting-braising-pan-modeler',
        isNew: true,
        badge: 'NSF/ANSI 4 · ティモシェンコ ΔT · H1油',`
    }
  ];

  for (const r of replacements) {
    if (!out.includes(r.target)) {
      if (out.includes(`heroTools: [\n      {\n        slug: 'commercial-steam-jacket-kettle-modeler'`)) {
        continue;
      }
      throw new Error(`Missing anchor in [lang]/tools/index.astro (${r.label})`);
    }
    out = out.replace(r.target, r.replacement);
  }
  return out;
});

// 3. src/pages/blog/[slug].astro
updateFile('src/pages/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "  | 'commercialTiltingBraisingPan'",
      "  | 'commercialSteamJacketKettle'\n  | 'commercialTiltingBraisingPan'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "if (/(tilting-braising-pan|braising-pan-deglazing)/.test(toolMatchSlug)) {",
      `if (/(steam-jacket-kettle|kettle-overpressure-vacuum-implosion)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialSteamJacketKettle';
} else if (/(tilting-braising-pan|braising-pan-deglazing)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match kettle'
    );
  }
  if (!out.includes('aga-la-cornue-insignia-gas-range')) {
    out = replaceOnce(
      out,
      'kitchen-hq-thermal-bowls-microwave-spring-fire-recall',
      'kitchen-hq-thermal-bowls-microwave-spring-fire-recall|aga-la-cornue-insignia-gas-range',
      'blog/[slug].astro recallsScanner match'
    );
  }
  if (!out.includes('pizza-box-lead-phthalates-rasff-2026-11025')) {
    out = replaceOnce(
      out,
      'recycled-cardboard-mosh-moah|bamboo-melamine-eu-2026',
      'recycled-cardboard-mosh-moah|bamboo-melamine-eu-2026|pizza-box-lead-phthalates-rasff-2026-11025',
      'blog/[slug].astro plasticLeaching match'
    );
  }
  if (!out.includes('commercialSteamJacketKettle: {')) {
    out = replaceOnce(
      out,
      '  commercialTiltingBraisingPan: {',
      `  commercialSteamJacketKettle: {
    path: '/tools/commercial-steam-jacket-kettle-modeler/',
    icon: '🫕',
    title: 'Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler',
    description: 'Model ASME Section VIII steam jacket MAWP overpressure, safety relief valve fouling, condensate water hammer, post-boilout vacuum implosion, and NSF/ANSI 4 scald hazards.',
    cta: 'Model Kettle Pressure Safety'
  },
  commercialTiltingBraisingPan: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "  | 'commercialTiltingBraisingPan'",
      "  | 'commercialSteamJacketKettle'\n  | 'commercialTiltingBraisingPan'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "if (/(tilting-braising-pan|braising-pan-deglazing)/.test(toolMatchSlug)) {",
      `if (/(steam-jacket-kettle|kettle-overpressure-vacuum-implosion)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialSteamJacketKettle';
} else if (/(tilting-braising-pan|braising-pan-deglazing)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match kettle'
    );
  }
  if (!out.includes('aga-la-cornue-insignia-gas-range')) {
    out = replaceOnce(
      out,
      'kitchen-hq-thermal-bowls-microwave-spring-fire-recall',
      'kitchen-hq-thermal-bowls-microwave-spring-fire-recall|aga-la-cornue-insignia-gas-range',
      '[lang]/blog/[slug].astro recallsScanner match'
    );
  }
  if (!out.includes('pizza-box-lead-phthalates-rasff-2026-11025')) {
    out = replaceOnce(
      out,
      'recycled-cardboard-mosh-moah|bamboo-melamine-eu-2026',
      'recycled-cardboard-mosh-moah|bamboo-melamine-eu-2026|pizza-box-lead-phthalates-rasff-2026-11025',
      '[lang]/blog/[slug].astro plasticLeaching match'
    );
  }
  if (!out.includes('commercialSteamJacketKettle: {')) {
    out = replaceOnce(
      out,
      '  commercialTiltingBraisingPan: {',
      `  commercialSteamJacketKettle: {
    path: '/tools/commercial-steam-jacket-kettle-modeler/',
    icon: '🫕',
    title: isEs ? 'Modelador de Sobrepresión, Válvula SRV e Implosión en Marmitas de Vapor' :
           isPt ? 'Modelador de Sobrepressão, Válvula SRV e Implosão em Caldeirões a Vapor' :
           isZh ? '商用蒸汽夹层锅超压、安全阀堵塞与真空内爆模拟器' :
           '業務用蒸気二重釜 過圧・安全弁閉塞＆真空圧壊シミュレーター',
    description: isEs ? 'Modele la sobrepresión MAWP ASME VIII en camisas de vapor, válvulas SRV obstruidas, golpe de ariete, implosión por vacío tras lavado y riesgo térmico NSF/ANSI 4.' :
                 isPt ? 'Modele a sobrepressão MAWP ASME VIII em camisas a vapor, válvulas SRV obstruídas, golpe de aríete, colapso por vácuo após limpeza e risco térmico NSF/ANSI 4.' :
                 isZh ? '模拟 ASME 第 VIII 卷蒸汽夹套超压 MAWP、安全阀结垢失效、冷凝水锤、热洗冷却真空内爆塌陷与 NSF/ANSI 4 热液飞溅风险。' :
                 'ASME Section VIII に準拠した蒸気ジャケット過圧・安全弁固着、スチームトラップ水撃、冷却時真空座屈、NSF/ANSI 4 熱湯飛散リスクを診断します。',
    cta: isEs ? 'Modelar Marmita de Vapor' : isPt ? 'Modelar Caldeirão a Vapor' : isZh ? '模拟夹层锅安全' : '蒸気二重釜を診断'
  },
  commercialTiltingBraisingPan: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "  | 'commercialTiltingBraisingPan'",
      "  | 'commercialSteamJacketKettle'\n  | 'commercialTiltingBraisingPan'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "if (/(tilting-braising-pan|braising-pan|tilt-skillet)/.test(toolMatchSlug)) {",
      `if (/(steam-jacket-kettle|jacketed-kettle)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialSteamJacketKettle';
} else if (/(tilting-braising-pan|braising-pan|tilt-skillet)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialSteamJacketKettle: {')) {
    out = replaceOnce(
      out,
      '  commercialTiltingBraisingPan: {',
      `  commercialSteamJacketKettle: {
    path: '/tools/commercial-steam-jacket-kettle-modeler/',
    icon: '🫕',
    title: 'Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler',
    description: 'Model ASME Section VIII steam jacket MAWP overpressure, safety relief valve fouling, condensate water hammer, post-boilout vacuum implosion, and NSF/ANSI 4 scald hazards.',
    cta: 'Model Kettle Pressure Safety'
  },
  commercialTiltingBraisingPan: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "  | 'commercialTiltingBraisingPan'",
      "  | 'commercialSteamJacketKettle'\n  | 'commercialTiltingBraisingPan'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialSteamJacketKettle'")) {
    out = replaceOnce(
      out,
      "if (/(tilting-braising-pan|braising-pan|tilt-skillet)/.test(toolMatchSlug)) {",
      `if (/(steam-jacket-kettle|jacketed-kettle)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialSteamJacketKettle';
} else if (/(tilting-braising-pan|braising-pan|tilt-skillet)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialSteamJacketKettle: {')) {
    out = replaceOnce(
      out,
      '  commercialTiltingBraisingPan: {',
      `  commercialSteamJacketKettle: {
    path: '/tools/commercial-steam-jacket-kettle-modeler/',
    icon: '🫕',
    title: isEs ? 'Modelador de Sobrepresión, Válvula SRV e Implosión en Marmitas de Vapor' :
           isPt ? 'Modelador de Sobrepressão, Válvula SRV e Implosão em Caldeirões a Vapor' :
           isZh ? '商用蒸汽夹层锅超压、安全阀堵塞与真空内爆模拟器' :
           '業務用蒸気二重釜 過圧・安全弁閉塞＆真空圧壊シミュレーター',
    description: isEs ? 'Modele la sobrepresión MAWP ASME VIII en camisas de vapor, válvulas SRV obstruidas, golpe de ariete, implosión por vacío tras lavado y riesgo térmico NSF/ANSI 4.' :
                 isPt ? 'Modele a sobrepressão MAWP ASME VIII em camisas a vapor, válvulas SRV obstruídas, golpe de aríete, colapso por vácuo após limpeza e risco térmico NSF/ANSI 4.' :
                 isZh ? '模拟 ASME 第 VIII 卷蒸汽夹套超压 MAWP、安全阀结垢失效、冷凝水锤、热洗冷却真空内爆塌陷与 NSF/ANSI 4 热液飞溅风险。' :
                 'ASME Section VIII に準拠した蒸気ジャケット過圧・安全弁固着、スチームトラップ水撃、冷却時真空座屈、NSF/ANSI 4 熱湯飛散リスクを診断します。',
    cta: isEs ? 'Modelar Marmita de Vapor' : isPt ? 'Modelar Caldeirão a Vapor' : isZh ? '模拟夹层锅安全' : '蒸気二重釜を診断'
  },
  commercialTiltingBraisingPan: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-steam-jacket-kettle-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-tilting-braising-pan-modeler/',",
    `  {
    path: '/tools/commercial-steam-jacket-kettle-modeler/',
    title: 'Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler',
    description: 'Model 2/3 steam jacket MAWP overpressure, ASME Section VIII Div. 1 relief valve fouling, condensate water hammer shock, post-boilout vacuum collapse, and NSF/ANSI 4 scald wave containment.',
    date: '2026-12-19'
  },
  {
    path: '/tools/commercial-tilting-braising-pan-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**12892+ static pages**', '**12907+ static pages**')
    .replace('**100 Google-indexed everyday consumer tools**', '**101 Google-indexed everyday consumer tools**')
    .replace('**170 evergreen guides per language** (850 localized articles)', '**173 evergreen guides per language** (865 localized articles)')
    .replace('All **100 Google-indexed everyday consumer diagnostic tools**', 'All **101 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Kitchen HQ Thermal Insulated Bowls Microwave Fire Recall (~86,040 Units), Hidden Lid Springs & 2026 EU RASFF Bakeware Alerts](https://isitkitchensafe.com/blog/kitchen-hq-thermal-bowls-microwave-spring-fire-recall-safety-guide/): CPSC/HSN recalled ~86,040 Kitchen HQ Thermal Insulated Bowls (SKN 817800, 884907, 900600) after metal hinge springs in detachable lids sparked and caught fire in microwaves—plus key 2026 EU RASFF alerts on silicone loaf pans (2026.7759) and leaded glass cups (2026.4607).',
      `- [Kitchen HQ Thermal Insulated Bowls Microwave Fire Recall (~86,040 Units), Hidden Lid Springs & 2026 EU RASFF Bakeware Alerts](https://isitkitchensafe.com/blog/kitchen-hq-thermal-bowls-microwave-spring-fire-recall-safety-guide/): CPSC/HSN recalled ~86,040 Kitchen HQ Thermal Insulated Bowls (SKN 817800, 884907, 900600) after metal hinge springs in detachable lids sparked and caught fire in microwaves—plus key 2026 EU RASFF alerts on silicone loaf pans (2026.7759) and leaded glass cups (2026.4607).
- [Commercial Steam-Jacketed Kettle Safety: ASME VIII Overpressure, SRV Fouling & Post-Boilout Vacuum Implosion](https://isitkitchensafe.com/blog/commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide/): Engineering breakdown of ASME Section VIII Div. 1 MAWP jacket pressure ratings (30–50 psi), stuck safety relief valves, steam-trap condensate water hammer shock, post-boilout vacuum buckling (<14.7 psi without vacuum breakers), and NSF/ANSI 4 scald containment.
- [AGA & La Cornue Test-Port Cap Recall (#26-756) & Insignia Gas Range Fire Recall (#26-606): 2026 CPSC Alerts](https://isitkitchensafe.com/blog/aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide/): Safety guide covering CPSC Recall #26-756 (~3,992 US / 336 Canada AGA Elise/Mercury & La Cornue CornuFe dual-fuel ranges missing manifold test-port caps) and CPSC Recall #26-606 (~3,820 US / ~700 Canada Best Buy Insignia NS-RGFGSS1 & NS-RGFCGS2 ranges with front-knob fire hazards).
- [Pizza Box Lead & Phthalates (EU RASFF 2026.11025) & Bamboo Plastic Additive Alerts (2026.7922): Packaging Guide](https://isitkitchensafe.com/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/): Regulatory analysis of EU RASFF 2026.11025 (France alert on pizza boxes migrating lead plus DBP, DEHP, and DIBP phthalates into hot greasy foods) and RASFF 2026.7922 (Greece alert rejecting unauthorized bamboo powder in plastic tableware under Regulation (EU) No 10/2011).`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-steam-jacket-kettle-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler](https://isitkitchensafe.com/tools/commercial-tilting-braising-pan-modeler/)',
      `- [Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler](https://isitkitchensafe.com/tools/commercial-steam-jacket-kettle-modeler/): Model 2/3 steam jacket MAWP overpressure under ASME Section VIII Div. 1, safety relief valve fouling, steam-trap condensate hammer, post-boilout vacuum buckling without spring-loaded vacuum breakers, low-water cutoff protection, and NSF/ANSI 4 scald wave containment across 5 languages.
- [Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler](https://isitkitchensafe.com/tools/commercial-tilting-braising-pan-modeler/)`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*12892\+ static pages\*\*/g, '**12907+ static pages**')
    .replace(/\*\*12,892\+ Static Pages\*\*/g, '**12,907+ Static Pages**')
    .replace(/\*\*100 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**101 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(100 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (101 Google-Indexed Tools)')
    .replace(/\*\*100 Home Kitchen Safety\*\* \+ \*\*110 Commercial & Industrial Engineering Lab\*\*/g, '**101 Home Kitchen Safety** + **109 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*100 Home Kitchen Safety\*\* \+ \*\*110 Commercial Engineering\*\*/g, '**101 Home Kitchen Safety** + **109 Commercial Engineering**')
    .replace(/\*\*100 high-utility consumer tools\*\*/g, '**101 high-utility consumer tools**')
    .replace(/\*\*100 Google-indexed Consumer Utilities\*\*/g, '**101 Google-indexed Consumer Utilities**')
    .replace(/\*\*170 evergreen guides × 5 languages = 850 localized articles\*\*/g, '**173 evergreen guides × 5 languages = 865 localized articles**')
    .replace(/\*\*170 Evergreen Multilingual Blog Guides\*\*/g, '**173 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*170 Evergreen Guides × 5 Languages = 850 Articles\*\*/g, '**173 Evergreen Guides × 5 Languages = 865 Articles**');

  if (!out.includes('(`commercial-steam-jacket-kettle-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler** (`commercial-tilting-braising-pan-modeler`)',
      `- **Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler** (\`commercial-steam-jacket-kettle-modeler\`)
- **Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler** (\`commercial-tilting-braising-pan-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 114 elevation & cross-linking complete.');
