'use strict';
/**
 * Wave 104 Wiring Script — TOOL-CONSUMER-131 (Milestone 3)
 * Wires Tool #96 (`commercial-blast-chiller-spore-modeler`) & 3 Wave 104 guides across:
 *   - src/pages/tools/index.astro
 *   - src/pages/[lang]/tools/index.astro (es, zh-cn, ja)
 *   - src/pages/blog/[slug].astro & src/pages/[lang]/blog/[slug].astro
 *   - src/pages/compare/[slug].astro & src/pages/[lang]/compare/[slug].astro
 *   - src/pages/rss.xml.ts
 *   - public/llms.txt
 *   - README.md
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOOL_SLUG = 'commercial-blast-chiller-spore-modeler';

// ─── 1. src/pages/tools/index.astro ───────────────────────────────────────────
{
  const p = path.join(ROOT, 'src/pages/tools/index.astro');
  let src = fs.readFileSync(p, 'utf8');
  const card = `  {
    slug: 'commercial-blast-chiller-spore-modeler',
    isNew: true,
    badge: 'FDA § 3-501.14 · UK 90-Min Rule · Fourier t ∝ L²',
    badgeClass: 'bg-sky-700 text-white',
    title: 'Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler',
    desc: 'Model 90-minute hot food pull-down boundary layer velocity (70°C → 3°C), >2 mm evaporator coil frost choking (-35% to -65% CFM), hot-gas defrost Listeria bio-aerosols, and Clostridium perfringens spore outgrowth.',
    cta: 'Model Blast Chiller Safety',
    ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
  },
`;
  if (!src.includes(`slug: '${TOOL_SLUG}'`)) {
    src = src.replace(
      /(const featuredHeroTools:\s*SpotlightTool\[\]\s*=\s*\[\r?\n)/,
      `$1${card}`
    );
    fs.writeFileSync(p, src, 'utf8');
    console.log('✅ Wired spotlight in src/pages/tools/index.astro');
  } else {
    console.log('ℹ️ Spotlight already present in src/pages/tools/index.astro');
  }
}

// ─── 2. src/pages/[lang]/tools/index.astro (es, zh-cn, ja) ────────────────────
{
  const p = path.join(ROOT, 'src/pages/[lang]/tools/index.astro');
  let src = fs.readFileSync(p, 'utf8');

  const SPOTLIGHT_ES = `      {
        slug: 'commercial-blast-chiller-spore-modeler',
        isNew: true,
        badge: 'FDA § 3-501.14 · Regla UK 90 Min · Fourier t ∝ L²',
        badgeClass: 'bg-sky-700 text-white',
        title: 'Simulador de Abatidores de Temperatura, Evaporadores y Esporas Psicrótrofas',
        desc: 'Modele el abatimiento de 90 minutos (70°C → 3°C), bloqueo del evaporador por escarcha >2 mm (-35% a -65% CFM), bioaerosoles de Listeria en desescarche y esporas de Clostridium perfringens.',
        cta: 'Simular Abatidor y Esporas',
        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
      },
`;
  const SPOTLIGHT_ZH = `      {
        slug: 'commercial-blast-chiller-spore-modeler',
        isNew: true,
        badge: 'FDA § 3-501.14 · 英国90分钟急冷 · 傅里叶 t ∝ L²',
        badgeClass: 'bg-sky-700 text-white',
        title: '商用急冻柜蒸发器盘管气流除霜与嗜冷孢子动力学模拟器',
        desc: '精确模拟90分钟熟食急冷（70°C → 3°C）、蒸发器翅片>2毫米结霜风阻衰减（-35%至-65% CFM）、热气除霜李斯特菌生物气溶胶及产气荚膜梭菌芽孢增殖曲线。',
        cta: '模拟急冻柜与芽孢安全',
        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
      },
`;
  const SPOTLIGHT_JA = `      {
        slug: 'commercial-blast-chiller-spore-modeler',
        isNew: true,
        badge: 'FDA § 3-501.14 · 英国90分基準 · フーリエ則 t ∝ L²',
        badgeClass: 'bg-sky-700 text-white',
        title: '業務用ブラストチラー蒸発器気流除霜＆好冷性芽胞動態モデラー',
        desc: '90分急速冷却（70°C → 3°C）境界層気流、2 mm超着霜による風量低下（-35%〜-65% CFM）、ホットガス除霜リステリア菌飛散、およびウェルシュ菌芽胞増殖を精密解析。',
        cta: 'ブラストチラー安全性を診断',
        ctaClass: 'bg-sky-700 hover:bg-sky-800 text-white'
      },
`;

  if (!src.includes(`slug: '${TOOL_SLUG}'`)) {
    const SS_SLUG_PATTERN = /([ \t]*\{\s*\r?\n\s*slug:\s*'commercial-soft-serve-listeria-modeler',)/g;
    let matchCount = 0;
    src = src.replace(SS_SLUG_PATTERN, (match) => {
      matchCount++;
      if (matchCount === 1) return SPOTLIGHT_ES + match;
      if (matchCount === 2) return SPOTLIGHT_ZH + match;
      if (matchCount === 3) return SPOTLIGHT_JA + match;
      return match;
    });
    fs.writeFileSync(p, src, 'utf8');
    console.log(`✅ Wired ${matchCount} localized spotlights in src/pages/[lang]/tools/index.astro`);
  } else {
    console.log('ℹ️ Spotlights already present in src/pages/[lang]/tools/index.astro');
  }
}

// ─── 3. src/pages/blog/[slug].astro ───────────────────────────────────────────
{
  const p = path.join(ROOT, 'src/pages/blog/[slug].astro');
  let src = fs.readFileSync(p, 'utf8');

  if (!src.includes("'commercialBlastChiller'")) {
    src = src.replace(
      /(\| 'commercialSoftServe'\r?\n)/,
      `$1  | 'commercialBlastChiller'\n`
    );
    src = src.replace(
      /if \(\/\(soft-serve-listeria\|soft-serve\.\*heat-treatment\|listeria-heat-treatment\)\/\.test\(toolMatchSlug\)\)/,
      `if (/(cooling-hot-food-fridge-fda|blast-chiller-evaporator-frost|clostridium-perfringens-guide)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialBlastChiller';\n} else if (/(cooluli-mini-fridge|26-685)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'recallsScanner';\n} else if (/(soft-serve-listeria|soft-serve.*heat-treatment|listeria-heat-treatment)/.test(toolMatchSlug))`
    );
    src = src.replace(
      /(commercialSoftServe:\s*\{[\s\S]*?cta:\s*'Model Soft-Serve Safety'\r?\n\s*\},)/,
      `commercialBlastChiller: {
    path: '/tools/commercial-blast-chiller-spore-modeler/',
    icon: '❄️',
    title: 'Commercial Blast Chiller Evaporator Coil & Spore Kinetics Modeler',
    description: 'Model 90-minute hot food pull-down (70°C → 3°C), >2 mm evaporator frost airflow choking, hot-gas defrost Listeria bio-aerosols, and Clostridium perfringens spore outgrowth under FDA § 3-501.14.',
    cta: 'Model Blast Chiller Safety'
  },
  $1`
    );
    fs.writeFileSync(p, src, 'utf8');
    console.log('✅ Wired commercialBlastChiller in src/pages/blog/[slug].astro');
  }
}

// ─── 4. src/pages/[lang]/blog/[slug].astro ────────────────────────────────────
{
  const p = path.join(ROOT, 'src/pages/[lang]/blog/[slug].astro');
  let src = fs.readFileSync(p, 'utf8');

  if (!src.includes("'commercialBlastChiller'")) {
    src = src.replace(
      /(\| 'commercialSoftServe'\r?\n)/,
      `$1  | 'commercialBlastChiller'\n`
    );
    src = src.replace(
      /if \(\/\(soft-serve-listeria\|soft-serve\.\*heat-treatment\|listeria-heat-treatment\)\/\.test\(toolMatchSlug\)\)/,
      `if (/(cooling-hot-food-fridge-fda|blast-chiller-evaporator-frost|clostridium-perfringens-guide)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialBlastChiller';\n} else if (/(cooluli-mini-fridge|26-685)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'recallsScanner';\n} else if (/(soft-serve-listeria|soft-serve.*heat-treatment|listeria-heat-treatment)/.test(toolMatchSlug))`
    );
    src = src.replace(
      /(commercialSoftServe:\s*\{[\s\S]*?cta:\s*isEs\s*\?\s*'Modelar Máquina de Helado Suave'[\s\S]*?\},)/,
      `commercialBlastChiller: {
    path: '/tools/commercial-blast-chiller-spore-modeler/',
    icon: '❄️',
    title: isEs ? 'Simulador de Abatidores de Temperatura y Esporas Psicrótrofas' :
           isPt ? 'Simulador de Ultracongeladores e Esporos Psicrotróficos' :
           isZh ? '商用急冻柜蒸发器除霜与嗜冷孢子动力学模拟器' :
           '業務用ブラストチラー蒸発器気流除霜＆好冷性芽胞動態モデラー',
    description: isEs ? 'Modele el abatimiento rápido de 90 min (70°C → 3°C), escarcha en el evaporador, bioaerosoles de Listeria y esporas de Clostridium perfringens según FDA § 3-501.14.' :
                 isPt ? 'Modele o resfriamento rápido em 90 min (70°C → 3°C), gelo no evaporador, bioaerossóis de Listeria e esporos de Clostridium perfringens sob FDA § 3-501.14.' :
                 isZh ? '依据 FDA § 3-501.14 与英国90分钟急冷标准，模拟70°C降至3°C热传导、盘管结霜风阻、除霜李斯特菌气溶胶及产气荚膜梭菌芽孢增殖。' :
                 'FDA § 3-501.14および英国90分基準に基づき、70°C→3°C急冷伝熱・着霜風量低下・ホットガス除霜リステリア飛散・ウェルシュ菌芽胞増殖を解析します。',
    cta: isEs ? 'Simular Abatidor y Esporas' : isPt ? 'Simular Ultracongelador' : isZh ? '模拟急冻柜与芽孢安全' : 'ブラストチラー安全性を診断'
  },
  $1`
    );
    fs.writeFileSync(p, src, 'utf8');
    console.log('✅ Wired commercialBlastChiller in src/pages/[lang]/blog/[slug].astro');
  }
}

// ─── 5. src/pages/compare/[slug].astro ────────────────────────────────────────
{
  const p = path.join(ROOT, 'src/pages/compare/[slug].astro');
  let src = fs.readFileSync(p, 'utf8');

  if (!src.includes("'commercialBlastChiller'")) {
    src = src.replace(
      /(\| 'commercialSoftServe'\r?\n)/,
      `$1  | 'commercialBlastChiller'\n`
    );
    src = src.replace(
      /if \(\/\(soft-serve\|ice-cream-machine\|listeria-pasteurization\)\/\.test\(toolMatchSlug\)\)/,
      `if (/(blast-chiller|rapid-chilling|cook-chill|hotel-pan-cooling|evaporator-frost-defrost)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialBlastChiller';\n} else if (/(soft-serve|ice-cream-machine|listeria-pasteurization)/.test(toolMatchSlug))`
    );
    src = src.replace(
      /(commercialSoftServe:\s*\{[\s\S]*?cta:\s*'Model Soft-Serve Safety'\r?\n\s*\},)/,
      `commercialBlastChiller: {
    path: '/tools/commercial-blast-chiller-spore-modeler/',
    icon: '❄️',
    title: 'Commercial Blast Chiller Evaporator Coil & Spore Kinetics Modeler',
    description: 'Model 90-minute hot food pull-down (70°C → 3°C), >2 mm evaporator frost airflow choking, hot-gas defrost Listeria bio-aerosols, and Clostridium perfringens spore outgrowth under FDA § 3-501.14.',
    cta: 'Model Blast Chiller Safety'
  },
  $1`
    );
    fs.writeFileSync(p, src, 'utf8');
    console.log('✅ Wired commercialBlastChiller in src/pages/compare/[slug].astro');
  }
}

// ─── 6. src/pages/[lang]/compare/[slug].astro ─────────────────────────────────
{
  const p = path.join(ROOT, 'src/pages/[lang]/compare/[slug].astro');
  let src = fs.readFileSync(p, 'utf8');

  if (!src.includes("'commercialBlastChiller'")) {
    src = src.replace(
      /(\| 'commercialSoftServe'\r?\n)/,
      `$1  | 'commercialBlastChiller'\n`
    );
    src = src.replace(
      /if \(\/\(soft-serve\|ice-cream-machine\|listeria-pasteurization\)\/\.test\(toolMatchSlug\)\)/,
      `if (/(blast-chiller|rapid-chilling|cook-chill|hotel-pan-cooling|evaporator-frost-defrost)/.test(toolMatchSlug)) {\n  recommendedToolKey = 'commercialBlastChiller';\n} else if (/(soft-serve|ice-cream-machine|listeria-pasteurization)/.test(toolMatchSlug))`
    );
    src = src.replace(
      /(commercialSoftServe:\s*\{[\s\S]*?cta:\s*isEs\s*\?\s*'Modelar Máquina de Helado Suave'[\s\S]*?\},)/,
      `commercialBlastChiller: {
    path: '/tools/commercial-blast-chiller-spore-modeler/',
    icon: '❄️',
    title: isEs ? 'Simulador de Abatidores de Temperatura y Esporas Psicrótrofas' :
           isPt ? 'Simulador de Ultracongeladores e Esporos Psicrotróficos' :
           isZh ? '商用急冻柜蒸发器除霜与嗜冷孢子动力学模拟器' :
           '業務用ブラストチラー蒸発器気流除霜＆好冷性芽胞動態モデラー',
    description: isEs ? 'Modele el abatimiento rápido de 90 min (70°C → 3°C), escarcha en el evaporador, bioaerosoles de Listeria y esporas de Clostridium perfringens según FDA § 3-501.14.' :
                 isPt ? 'Modele o resfriamento rápido em 90 min (70°C → 3°C), gelo no evaporador, bioaerossóis de Listeria e esporos de Clostridium perfringens sob FDA § 3-501.14.' :
                 isZh ? '依据 FDA § 3-501.14 与英国90分钟急冷标准，模拟70°C降至3°C热传导、盘管结霜风阻、除霜李斯特菌气溶胶及产气荚膜梭菌芽孢增殖。' :
                 'FDA § 3-501.14および英国90分基準に基づき、70°C→3°C急冷伝熱・着霜風量低下・ホットガス除霜リステリア飛散・ウェルシュ菌芽胞増殖を解析します。',
    cta: isEs ? 'Simular Abatidor y Esporas' : isPt ? 'Simular Ultracongelador' : isZh ? '模拟急冻柜与芽孢安全' : 'ブラストチラー安全性を診断'
  },
  $1`
    );
    fs.writeFileSync(p, src, 'utf8');
    console.log('✅ Wired commercialBlastChiller in src/pages/[lang]/compare/[slug].astro');
  }
}

// ─── 7. src/pages/rss.xml.ts ──────────────────────────────────────────────────
{
  const p = path.join(ROOT, 'src/pages/rss.xml.ts');
  let src = fs.readFileSync(p, 'utf8');
  if (!src.includes(`/tools/${TOOL_SLUG}/`)) {
    const entry = `  {
    path: '/tools/commercial-blast-chiller-spore-modeler/',
    title: 'Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler',
    description: 'Model 90-minute hot food pull-down boundary layer air velocity (70°C to 3°C), >2 mm evaporator coil frost choking, hot-gas defrost Listeria bio-aerosol cross-contamination, and Clostridium perfringens spore germination under FDA Food Code § 3-501.14 and UK ECFA criteria.',
    date: '2026-11-30'
  },
`;
    src = src.replace(/(const curatedTools:\s*Array<[\s\S]*?=\s*\[\r?\n)/, `$1${entry}`);
    fs.writeFileSync(p, src, 'utf8');
    console.log('✅ Wired commercial-blast-chiller-spore-modeler in src/pages/rss.xml.ts');
  }
}

// ─── 8. public/llms.txt ───────────────────────────────────────────────────────
{
  const p = path.join(ROOT, 'public/llms.txt');
  let src = fs.readFileSync(p, 'utf8');
  src = src.replace(/\*\*12692\+ static pages\*\*/g, '**12707+ static pages**');
  src = src.replace(/\*\*95 Google-indexed everyday consumer/g, '**96 Google-indexed everyday consumer');
  src = src.replace(/\*\*155 evergreen guides/g, '**158 evergreen guides');
  src = src.replace(/775 localized articles/g, '790 localized articles');

  if (!src.includes('cooling-hot-food-fridge-fda-3-501-14-clostridium-perfringens-guide')) {
    const guidesBullets = `- [Cooling Hot Food Safely: FDA § 3-501.14 Two-Stage Cooling, Shallow 2-Inch Pans & Clostridium perfringens Prevention](https://isitkitchensafe.com/blog/cooling-hot-food-fridge-fda-3-501-14-clostridium-perfringens-guide/): Explains FDA Food Code § 3-501.14 two-stage cooling (135°F→70°F ≤2h, →≤41°F ≤6h total), Fourier conduction scaling (t ∝ L²) in deep stockpots, ≤50 mm shallow metal pans, ice-water baths, perforated venting vs. tight foil, and CDC ~1M/yr Clostridium perfringens prevention.
- [Blast Chiller & Walk-In Evaporator Frost, Hot-Gas Defrost Drain Pans & Listeria Bio-Aerosols: UK 90-Min Rule & NSF/ANSI 7 Guide](https://isitkitchensafe.com/blog/blast-chiller-evaporator-frost-defrost-listeria-aerosol-safety-guide/): Details UK FSA / ECFA 90-minute pull-down (+70°C→+3°C), >2 mm rime frost slashing CFM airflow 35%–65%, 12°C–18°C hot-gas defrost drain pan Listeria biofilms aerosolized at 5–7 m/s fan restart, and perforated stainless lid protection.
- [Cooluli Mini-Fridge Recall (CPSC 26-685): 250,000 Fire-Risk Units, Batch Numbers & Why Thermoelectric Coolers Fail Food Safety](https://isitkitchensafe.com/blog/cooluli-mini-fridge-cpsc-recall-26-685-thermoelectric-food-safety-guide/): Covers CPSC Recall No. 26-685 (Aug 13, 2026: ~250,000 Cooluli 10L/15L Infinity, Classic, Glow Beauty, Vibe units with dual AC/DC rear ports and batches 1535–1545 / 1200000–1202080), switch short-circuit fire remedies, and why Peltier coolers fail USDA ≤40°F perishable food limits.
`;
    src = src.replace(
      /(- \[Inorganic Arsenic in Rice:[^\n]+\n)/,
      `$1${guidesBullets}`
    );
  }

  if (!src.includes(`/tools/${TOOL_SLUG}/`)) {
    const toolBullet = `- [Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler](https://isitkitchensafe.com/tools/commercial-blast-chiller-spore-modeler/): Model 90-minute hot food pull-down boundary layer velocity (70°C → 3°C), >2 mm evaporator frost airflow choking, hot-gas defrost Listeria bio-aerosols, and Clostridium perfringens spore outgrowth under FDA § 3-501.14 and UK ECFA across 5 languages.\n`;
    src = src.replace(
      /(- \[Commercial Soft-Serve Listeria Persistence Modeler\]\(https:\/\/isitkitchensafe\.com\/tools\/commercial-soft-serve-listeria-modeler\/\):[^\n]*\n)/,
      `${toolBullet}$1`
    );
  }
  fs.writeFileSync(p, src, 'utf8');
  console.log('✅ Synchronized public/llms.txt (96 tools, 158 guides, 12,707+ pages)');
}

// ─── 9. README.md ─────────────────────────────────────────────────────────────
{
  const p = path.join(ROOT, 'README.md');
  let src = fs.readFileSync(p, 'utf8');
  src = src.replace(/\*\*12692\+ static pages\*\*/g, '**12707+ static pages**');
  src = src.replace(/Everyday Consumer Kitchen Safety Tools \(95 Google-Indexed Tools\)/g, 'Everyday Consumer Kitchen Safety Tools (96 Google-Indexed Tools)');
  src = src.replace(/\*\*95 Google-indexed Everyday Consumer/g, '**96 Google-indexed Everyday Consumer');
  src = src.replace(/\*\*95 high-utility consumer tools\*\*/g, '**96 high-utility consumer tools**');
  src = src.replace(/\*\*95 Home Kitchen Safety\*\*/g, '**96 Home Kitchen Safety**');
  src = src.replace(/\*\*115 Commercial & Industrial Engineering Lab\*\*/g, '**114 Commercial & Industrial Engineering Lab**');
  src = src.replace(/\*\*155 evergreen guides × 5 languages = 775 localized articles\*\*/g, '**158 evergreen guides × 5 languages = 790 localized articles**');

  if (!src.includes(TOOL_SLUG)) {
    const readmeBullet = `- **Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler** (\`commercial-blast-chiller-spore-modeler\`)\n`;
    src = src.replace(
      /(- \*\*Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler\*\* \(`commercial-soft-serve-listeria-modeler`\)|- \[Commercial Soft-Serve Listeria Persistence Modeler\]\(\/tools\/commercial-soft-serve-listeria-modeler\/\):[^\n]*\n)/,
      `${readmeBullet}$1`
    );
  }
  fs.writeFileSync(p, src, 'utf8');
  console.log('✅ Synchronized README.md (96 tools, 158 guides, 12,707+ pages)');
}

console.log('\n🎉 Wave 104 wiring script complete.');
