#!/usr/bin/env node
/**
 * Wave 146 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #117 (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) across EN + ES + ZH-CN + JA Tools Hubs
 * - Cleans hallucinated USDA FSIS 7120.1 / nitrite-free / >5.5-log claims from Tool 130 hub cards & EN FAQ
 * - Wires contextual routing (commercialPaw, recallsScanner) in blog/[slug].astro, [lang]/blog/[slug].astro, compare/[slug].astro, [lang]/compare/[slug].astro
 * - Updates rss.xml.ts, public/llms.txt, and README.md (13,547+ pages, 117 consumer tools, 221 guides x 5 = 1,105 articles)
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
  if (!out.includes("slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler'")) {
    out = replaceOnce(
      out,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-puvc-disinfection-modeler',`,
      `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',
    isNew: true,
    badge: 'Empirical PAW Model · Emerging Tech',
    badgeClass: 'bg-purple-700 text-white',
    title: 'Continuous Cold Plasma-Activated Water (PAW) Modeler',
    desc: 'Model venturi cavitation mass transfer, ONOOH kinetics (pKa ≈ 6.8, t½ ≈ 0.55 s), in-situ nitrite curing & OSHA O3/NO2.',
    cta: 'Model PAW Reactor',
    ctaClass: 'bg-purple-700 hover:bg-purple-800 text-white'
  },
  {
    slug: 'commercial-continuous-puvc-disinfection-modeler',`,
      'src/pages/tools/index.astro hero'
    );
  }
  // Clean Tool 130 FAQ and Card
  out = out.replace(
    'It models Henry\'s law micro-bubble mass transfer (>92% dissolution efficiency), bacterial spore log reduction (>5.5-log), zero-chemical organic antimicrobial wash, clean-label nitrite-free meat curing kinetics (MbFe²⁺-NO nitrosylmyoglobin pink hue conversion >92%), specific energy input (SEI 20–120 kJ/L), and catalytic manganese dioxide ozone destruction under OSHA permissible exposure limits (<0.02 ppm exhaust).',
    'It provides an illustrative empirical screening model of venturi cavitation mass transfer (~85–95%), ONOOH kinetics (pKa ≈ 6.8, k ≈ 1.25 s⁻¹, t½ ≈ 0.55 s at 25°C), matrix-dependent log reduction (typically 1.0–3.5 log in produce wash), synthetic-additive-free in-situ plasma nitrite curing (still subject to 9 CFR § 424.21), and OSHA/NIOSH O3 (0.10 ppm TWA) & NO2 (5 ppm Ceiling / 1.0 ppm STEL) off-gas controls. PAW does not hold blanket FDA/FSIS 7120.1 or EU 2015/2283 approval.'
  );
  out = out.replace(
    '8–25 kV &bull; ORP &gt; 750 mV &bull; USDA FSIS 7120.1',
    '8–25 kV &bull; Empirical Model &bull; Emerging Tech'
  );
  out = out.replace(
    'Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) In-Line Hydrodynamic Reactor &amp; Nitrite-Free Curing Modeler',
    'Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler'
  );
  out = out.replace(
    'Models continuous atmospheric cold plasma-liquid interfacial discharge, venturi hydrodynamic cavitation (>92% mass transfer), peroxynitrite (ONOO⁻) bactericidal kinetics (>5.5-log kill), and clean-label nitrite-free meat curing without chemical additives.',
    'Illustrative screening model of air-plasma-liquid discharge, venturi cavitation mass transfer (~85–95%), ONOOH kinetics (pKa ≈ 6.8, t½ ≈ 0.55 s), in-situ plasma nitrite curing (not truly nitrite-free), and verified FDA/FSIS/EU regulatory boundaries.'
  );
  out = out.replace(
    '<span class="font-medium text-ink">&gt; 5.5-log Kill &bull; 0.0 ppm Chlorate/DBP</span>',
    '<span class="font-medium text-ink">1.0–3.5 log (wash) &bull; Leaves NO2⁻/NO3⁻</span>'
  );
  out = out.replace(
    '<span class="font-medium text-ink">&lt; 0.02 ppm Exhaust &bull; Safe Discharge</span>',
    '<span class="font-medium text-ink">OSHA O3 ≤ 0.10 ppm TWA &bull; NO2 5 ppm C</span>'
  );
  return out;
});

// 2. src/pages/[lang]/tools/index.astro
updateFile('src/pages/[lang]/tools/index.astro', (content) => {
  let out = content;
  if ((out.match(/slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler'/g) || []).length < 3) {
    const replacements = [
      {
        label: 'es heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',
        isNew: true,
        badge: 'Modelo Empírico PAW · Emergente',
        badgeClass: 'bg-purple-700 text-white',
        title: 'Simulador Continuo PAW',
        desc: 'Modele cavitación venturi, ONOOH (pKa ≈ 6,8), nitrito in situ y OSHA O3/NO2.',
        cta: 'Modelar PAW',
        ctaClass: 'bg-purple-700 hover:bg-purple-800 text-white'
      },
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',`
      },
      {
        label: 'zh-cn heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',
        isNew: true,
        badge: 'PAW 经验模型 · 新兴技术',
        badgeClass: 'bg-purple-700 text-white',
        title: '连续式 PAW 反应器模拟器',
        desc: '解析文丘里空化、ONOOH 动力学、原位亚硝酸根与 OSHA 尾气。',
        cta: '模拟 PAW',
        ctaClass: 'bg-purple-700 hover:bg-purple-800 text-white'
      },
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',`
      },
      {
        label: 'ja heroTools',
        target: `    heroTools: [
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',`,
        replacement: `    heroTools: [
      {
        slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler',
        isNew: true,
        badge: 'PAW 経験モデル・新興技術',
        badgeClass: 'bg-purple-700 text-white',
        title: '連続式 PAW 反応器モデル',
        desc: 'ベンチュリ空化・ONOOH・その場亜硝酸・OSHA 排気を解析。',
        cta: 'PAW を診断',
        ctaClass: 'bg-purple-700 hover:bg-purple-800 text-white'
      },
      {
        slug: 'commercial-continuous-puvc-disinfection-modeler',`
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

  // Clean legacy hallucinated USDA FSIS 7120.1 / nitrite-free labels across ES/PT/ZH-CN/JA tool130
  out = out.replaceAll(
    'tool130Sub: "8–25 kV • ORP > 750 mV • USDA FSIS 7120.1",',
    'tool130Sub: "8–25 kV • Empirical Model • Emerging Tech",'
  );
  out = out.replace(
    'tool130Desc: "Modela la descarga continua en interfase gas-líquido, la cavitación venturi (>92% de transferencia de masa), la cinética bactericida del peroxinitrito (ONOO⁻) y el curado limpio sin nitritos.",',
    'tool130Desc: "Modelo empírico de descarga plasma-líquido, cavitación venturi (~85–95%), cinética ONOOH (pKa ≈ 6,8, t½ ≈ 0,55 s), nitrito in situ y límites FDA/FSIS/UE.",'
  );
  out = out.replace(
    'tool130OutVal: "> 5,5-log • Escape < 0,02 ppm",',
    'tool130OutVal: "1,0–3,5 log (lavado) • OSHA O3 ≤ 0,10 ppm",'
  );
  out = out.replace(
    'tool130Desc: "Modela a descarga contínua na interface gás-líquido, cavitação hidrodinâmica venturi (>92% transferência de massa), cinética bactericida do peroxinitrito (ONOO⁻) e cura cárnea limpa sem nitritos.",',
    'tool130Desc: "Modelo empírico de descarga plasma-líquido, cavitação venturi (~85–95%), cinética ONOOH (pKa ≈ 6,8, t½ ≈ 0,55 s), nitrito in situ e limites FDA/FSIS/UE.",'
  );
  out = out.replace(
    'tool130OutVal: "> 5,5-log • Exaustão < 0,02 ppm",',
    'tool130OutVal: "1,0–3,5 log (lavagem) • OSHA O3 ≤ 0,10 ppm",'
  );
  out = out.replace(
    'tool130Desc: "模拟连续低温等离子体气液界面放电、文丘里水动力空化高传质（>92%）、过氧亚硝酸根（ONOO⁻）强效杀菌动力学（>5.5-log灭活）及清洁标签肉品无亚硝酸盐绿色发色反应。",',
    'tool130Desc: "气液界面放电经验筛查模型：文丘里传质约 85–95%、ONOOH 动力学（t½ ≈ 0.55 s）、原位亚硝酸根（非真正零亚硝酸盐）及 FDA/FSIS/欧盟监管边界。",'
  );
  out = out.replace(
    'tool130OutVal: "> 5.5-log 杀灭 • 臭氧 < 0.02 ppm",',
    'tool130OutVal: "1.0–3.5 log（清洗）• OSHA O3 ≤ 0.10 ppm",'
  );
  out = out.replace(
    'tool130Desc: "低温大気圧プラズマ気液界面放電、ベンチュリ水力キャビテーション高効率物質移動（>92%）、ペルオキシ亜硝酸（ONOO⁻）殺菌動力学（>5.5-log殺滅）、合成亜硝酸塩不使用の食肉発色を解析。",',
    'tool130Desc: "気液界面放電の経験モデル：ベンチュリ移動率 ~85–95%、ONOOH 速度論（t½ ≈ 0.55秒）、その場亜硝酸、FDA/FSIS/EU 規制境界。",'
  );
  out = out.replace(
    'tool130OutVal: "> 5.5-log 殺菌 • オゾン < 0.02 ppm",',
    'tool130OutVal: "1.0–3.5 log（洗浄）• OSHA O3 ≤ 0.10 ppm",'
  );
  return out;
});

// 3. src/pages/blog/[slug].astro
updateFile('src/pages/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPaw'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPuvcDisinfection'",
      "  | 'commercialPaw'\n  | 'commercialPuvcDisinfection'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPaw'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-puvc-fluid-disinfection|puvc-fluid-disinfection)/.test(toolMatchSlug)) {',
      `if (/(plasma-activated-water|paw-fda-fsis)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPaw';
} else if (/(eu-rasff-2026-8150|eu-rasff-2026-10341)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(eu-regulation-2026-2412)/.test(toolMatchSlug)) {
  recommendedToolKey = 'plasticLeaching';
} else if (/(commercial-puvc-fluid-disinfection|puvc-fluid-disinfection)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialPaw: {')) {
    out = replaceOnce(
      out,
      '  commercialPuvcDisinfection: {',
      `  commercialPaw: {
    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
    icon: '🌊',
    title: 'Continuous Cold Plasma-Activated Water (PAW) Modeler',
    description: 'Simulate venturi cavitation mass transfer, ONOOH kinetics (pKa ≈ 6.8, t½ ≈ 0.55 s), in-situ nitrite curing & OSHA O3/NO2 limits.',
    cta: 'Model PAW Reactor'
  },
  commercialPuvcDisinfection: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPaw'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPuvcDisinfection'",
      "  | 'commercialPaw'\n  | 'commercialPuvcDisinfection'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPaw'")) {
    out = replaceOnce(
      out,
      'if (/(commercial-puvc-fluid-disinfection|puvc-fluid-disinfection)/.test(toolMatchSlug)) {',
      `if (/(plasma-activated-water|paw-fda-fsis)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPaw';
} else if (/(eu-rasff-2026-8150|eu-rasff-2026-10341)/.test(toolMatchSlug)) {
  recommendedToolKey = 'recallsScanner';
} else if (/(eu-regulation-2026-2412)/.test(toolMatchSlug)) {
  recommendedToolKey = 'plasticLeaching';
} else if (/(commercial-puvc-fluid-disinfection|puvc-fluid-disinfection)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match'
    );
  }
  if (!out.includes('commercialPaw: {')) {
    out = replaceOnce(
      out,
      '  commercialPuvcDisinfection: {',
      `  commercialPaw: {
    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
    icon: '🌊',
    title: isEs ? 'Simulador Continuo PAW' :
           isPt ? 'Simulador Contínuo PAW' :
           isZh ? '连续式 PAW 模拟器' :
           '連続式 PAW シミュレーター',
    description: isEs ? 'Modele cavitación venturi, ONOOH y límites OSHA O3/NO2.' :
                 isPt ? 'Modele cavitação venturi, ONOOH e limites OSHA O3/NO2.' :
                 isZh ? '评估文丘里传质、ONOOH 与 OSHA O3/NO2 限值。' :
                 'ベンチュリ移動・ONOOH・OSHA O3/NO2 を解析。',
    cta: isEs ? 'Modelar PAW' : isPt ? 'Modelar PAW' : isZh ? '模拟 PAW' : 'PAW を診断'
  },
  commercialPuvcDisinfection: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPaw'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPuvcDisinfection'",
      "  | 'commercialPaw'\n  | 'commercialPuvcDisinfection'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPaw'")) {
    out = replaceOnce(
      out,
      'if (/(lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety|thin-film-uvc-reactor-vs-htst-thermal-pasteurization|suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve|puvc|pulsed-uv-c|uv-c-fluid|quartz-sleeve)/.test(toolMatchSlug)) {',
      `if (/(plasma-activated-water|paw-reactor)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPaw';
} else if (/(lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety|thin-film-uvc-reactor-vs-htst-thermal-pasteurization|suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve|puvc|pulsed-uv-c|uv-c-fluid|quartz-sleeve)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialPaw: {')) {
    out = replaceOnce(
      out,
      '  commercialPuvcDisinfection: {',
      `  commercialPaw: {
    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
    icon: '🌊',
    title: 'Continuous Cold Plasma-Activated Water (PAW) Modeler',
    description: 'Simulate venturi cavitation mass transfer, ONOOH kinetics (pKa ≈ 6.8, t½ ≈ 0.55 s), in-situ nitrite curing & OSHA O3/NO2 limits.',
    cta: 'Model PAW Reactor'
  },
  commercialPuvcDisinfection: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialPaw'")) {
    out = replaceOnce(
      out,
      "  | 'commercialPuvcDisinfection'",
      "  | 'commercialPaw'\n  | 'commercialPuvcDisinfection'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialPaw'")) {
    out = replaceOnce(
      out,
      'if (/(lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety|thin-film-uvc-reactor-vs-htst-thermal-pasteurization|suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve|puvc|pulsed-uv-c|uv-c-fluid|quartz-sleeve)/.test(toolMatchSlug)) {',
      `if (/(plasma-activated-water|paw-reactor)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialPaw';
} else if (/(lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety|thin-film-uvc-reactor-vs-htst-thermal-pasteurization|suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve|puvc|pulsed-uv-c|uv-c-fluid|quartz-sleeve)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialPaw: {')) {
    out = replaceOnce(
      out,
      '  commercialPuvcDisinfection: {',
      `  commercialPaw: {
    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
    icon: '🌊',
    title: isEs ? 'Simulador Continuo PAW' :
           isPt ? 'Simulador Contínuo PAW' :
           isZh ? '连续式 PAW 模拟器' :
           '連続式 PAW シミュレーター',
    description: isEs ? 'Modele cavitación venturi, ONOOH y límites OSHA O3/NO2.' :
                 isPt ? 'Modele cavitação venturi, ONOOH e limites OSHA O3/NO2.' :
                 isZh ? '评估文丘里传质、ONOOH 与 OSHA O3/NO2 限值。' :
                 'ベンチュリ移動・ONOOH・OSHA O3/NO2 を解析。',
    cta: isEs ? 'Modelar PAW' : isPt ? 'Modelar PAW' : isZh ? '模拟 PAW' : 'PAW を診断'
  },
  commercialPuvcDisinfection: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',",
    `  {
    path: '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
    title: 'Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler',
    description: 'Illustrative screening model of continuous PAW generation, venturi cavitation mass transfer, ONOOH kinetics (pKa ≈ 6.8, t½ ≈ 0.55 s), synthetic-additive-free in-situ nitrite curing & OSHA/NIOSH O3/NO2 limits.',
    date: '2026-12-29'
  },
  {
    path: '/tools/commercial-continuous-puvc-disinfection-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**13532+ static pages**', '**13547+ static pages**')
    .replace('**116 Google-indexed everyday consumer tools**', '**117 Google-indexed everyday consumer tools**')
    .replace('**218 evergreen guides per language** (1,090 localized articles)', '**221 evergreen guides per language** (1,105 localized articles)')
    .replace('All **116 Google-indexed everyday consumer diagnostic tools**', 'All **117 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-plasma-activated-water-paw-fda-fsis-safety-guide')) {
    out = replaceOnce(
      out,
      '- [Commercial UV-C & Pulsed Light Liquid Food Safety Guide: FDA 21 CFR 179.39, 179.41 & 3-A](https://isitkitchensafe.com/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/):',
      `- [Plasma-Activated Water (PAW) Food Safety Guide: FDA, FSIS 7120.1 & EU 2015/2283](https://isitkitchensafe.com/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/): Verified ONOOH kinetics (pKa ≈ 6.8, k ≈ 1.25 s⁻¹, t½ ≈ 0.55 s), lack of blanket PAW approval, 9 CFR § 424.21 in-situ nitrite rules, 21 CFR § 173.315 PAA 80 ppm produce cap & OSHA O3/NO2 limits.
- [EU Regulation (EU) 2026/2412 Explained: 4 New Food-Contact Plastics & Infant Formula Bans](https://isitkitchensafe.com/blog/eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide/): Nov 18, 2026 update to Reg. (EU) No 10/2011 Annex I covering FCM 1086, 1087 (no infant formula), 1088 (PLA esters) & 1090 (no infant formula/human milk).
- [EU RASFF #2026.8150 Kitchen Ladle PAA Alert & #2026.10341 Truffle Cadmium Rejection](https://isitkitchensafe.com/blog/eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide/): Sep 15, 2026 Malta ladle alert (Reg. 2020/1245 0.002 mg/kg LOD) & Nov 20, 2026 Croatia fresh-truffle cadmium border rejection.
- [Commercial UV-C & Pulsed Light Liquid Food Safety Guide: FDA 21 CFR 179.39, 179.41 & 3-A](https://isitkitchensafe.com/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/):`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/')) {
    out = replaceOnce(
      out,
      '- [Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler](https://isitkitchensafe.com/tools/commercial-continuous-puvc-disinfection-modeler/):',
      `- [Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler](https://isitkitchensafe.com/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/): Model venturi cavitation transfer, ONOOH kinetics (pKa ≈ 6.8, t½ ≈ 0.55 s), in-situ nitrite curing & OSHA O3/NO2 limits in 5 languages.
- [Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler](https://isitkitchensafe.com/tools/commercial-continuous-puvc-disinfection-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*13532\+ static pages\*\*/g, '**13547+ static pages**')
    .replace(/\*\*13,532\+ Static Pages\*\*/g, '**13,547+ Static Pages**')
    .replace(/\*\*116 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**117 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(116 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (117 Google-Indexed Tools)')
    .replace(/\*\*116 Home Kitchen Safety\*\* \+ \*\*94 Commercial & Industrial Engineering Lab\*\*/g, '**117 Home Kitchen Safety** + **93 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*116 Home Kitchen Safety\*\* \+ \*\*94 Commercial Engineering\*\*/g, '**117 Home Kitchen Safety** + **93 Commercial Engineering**')
    .replace(/\*\*116 Google-indexed Consumer Utilities\*\*/g, '**117 Google-indexed Consumer Utilities**')
    .replace(/\*\*116 high-utility consumer tools\*\*/g, '**117 high-utility consumer tools**')
    .replace(/\*\*218 evergreen guides × 5 languages = 1,090 localized articles\*\*/g, '**221 evergreen guides × 5 languages = 1,105 localized articles**')
    .replace(/\*\*218 Evergreen Guides × 5 Languages = 1,090 Articles\*\*/g, '**221 Evergreen Guides × 5 Languages = 1,105 Articles**')
    .replace(/\*\*218 Evergreen Multilingual Blog Guides\*\*/g, '**221 Evergreen Multilingual Blog Guides**');

  if (!out.includes('(`commercial-continuous-cold-atmospheric-plasma-activated-water-modeler`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler** (`commercial-continuous-puvc-disinfection-modeler`)',
      `- **Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler** (\`commercial-continuous-cold-atmospheric-plasma-activated-water-modeler\`)
- **Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler** (\`commercial-continuous-puvc-disinfection-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 146 elevation & cross-linking complete.');
