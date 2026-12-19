#!/usr/bin/env node
/**
 * Wave 116 Elevation & Cross-Linking Script (Idempotent & CRLF-safe)
 * - Elevates Tool #102 (commercial-cookware-nsf-inspector) across EN + ES + ZH-CN + JA Tools Hubs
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
  if (content.includes("slug: 'commercial-cookware-nsf-inspector'")) return content;
  const target = `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-steam-jacket-kettle-modeler',`;
  const replacement = `const featuredHeroTools: SpotlightTool[] = [
  {
    slug: 'commercial-cookware-nsf-inspector',
    isNew: true,
    badge: 'NSF/ANSI 2 & 51 · FDA § 4-101.11',
    badgeClass: 'bg-blue-700 text-white',
    title: 'Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector',
    desc: 'Audit cookware, HDPE cutting boards, and food prep plastics against NSF/ANSI Standard 2, Standard 51, NSF 3, and FDA Food Code § 4-101.11 / § 4-501.12. Model biofilm risk, sanitizer pitting, and remaining wash cycles.',
    cta: 'Audit NSF Sanitation Lifecycle',
    ctaClass: 'bg-blue-700 hover:bg-blue-800 text-white'
  },
  {
    slug: 'commercial-steam-jacket-kettle-modeler',`;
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
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · Válvula SRV · Implosión por Vacío',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2 y 51 · FDA § 4-101.11',
        badgeClass: 'bg-blue-700 text-white',
        title: 'Inspector de Certificación NSF/ANSI y Ciclo de Vida de Utensilios',
        desc: 'Audite sartenes, tablas HDPE y recipientes según NSF/ANSI 2, 51, 3 y FDA § 4-101.11 / § 4-501.12. Estime biopelículas, corrosión por desinfectantes y ciclos restantes.',
        cta: 'Auditar Higiene NSF',
        ctaClass: 'bg-blue-700 hover:bg-blue-800 text-white'
      },
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · Válvula SRV · Implosión por Vacío',`
    },
    {
      label: 'zh-cn heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · 安全阀堵塞 · 真空内爆',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2 & 51 · FDA § 4-101.11',
        badgeClass: 'bg-blue-700 text-white',
        title: '商用厨具 NSF/ANSI 认证合规与消杀生命周期检测仪',
        desc: '严格对照 NSF/ANSI 2、51、3 与美国 FDA 食品法典 § 4-101.11 / § 4-501.12 审计锅具、砧板与塑料盒，精准测算生物膜风险、消杀腐蚀与剩余安全循环次数。',
        cta: '检测 NSF 卫生合规',
        ctaClass: 'bg-blue-700 hover:bg-blue-800 text-white'
      },
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · 安全阀堵塞 · 真空内爆',`
    },
    {
      label: 'ja heroTools',
      target: `    heroTools: [
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · 安全弁閉塞 · 真空座屈',`,
      replacement: `    heroTools: [
      {
        slug: 'commercial-cookware-nsf-inspector',
        isNew: true,
        badge: 'NSF/ANSI 2・51 · FDA § 4-101.11',
        badgeClass: 'bg-blue-700 text-white',
        title: '業務用調理器具 NSF/ANSI 衛生認証＆洗浄ライフサイクル診断',
        desc: 'NSF/ANSI 2・51・3 および FDA 食品コード § 4-101.11 / § 4-501.12 に基づき鍋・HDPE まな板・容器を監査。バイオフィルム、殺菌剤腐食、残余洗浄回数を算出。',
        cta: 'NSF 衛生状態を診断',
        ctaClass: 'bg-blue-700 hover:bg-blue-800 text-white'
      },
      {
        slug: 'commercial-steam-jacket-kettle-modeler',
        isNew: true,
        badge: 'ASME VIII · 安全弁閉塞 · 真空座屈',`
    }
  ];

  for (const r of replacements) {
    if (!out.includes(r.target)) {
      if (out.includes(`heroTools: [\n      {\n        slug: 'commercial-cookware-nsf-inspector'`)) {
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
  if (!out.includes("| 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "  | 'commercialSteamJacketKettle'",
      "  | 'commercialCookwareNsf'\n  | 'commercialSteamJacketKettle'",
      'blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "if (/(steam-jacket-kettle|kettle-overpressure-vacuum-implosion)/.test(toolMatchSlug)) {",
      `if (/(nsf-2-51-fda-food-code|commercial-cookware-nsf)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCookwareNsf';
} else if (/(steam-jacket-kettle|kettle-overpressure-vacuum-implosion)/.test(toolMatchSlug)) {`,
      'blog/[slug].astro match nsf'
    );
  }
  if (!out.includes('nylon-spatula-mda-rasff-2026-10256')) {
    out = replaceOnce(
      out,
      'nylon-polyamide-kitchen-utensils-paa',
      'nylon-polyamide-kitchen-utensils-paa|nylon-spatula-mda-rasff-2026-10256',
      'blog/[slug].astro nylon MDA match'
    );
  }
  if (!out.includes('commercialCookwareNsf: {')) {
    out = replaceOnce(
      out,
      '  commercialSteamJacketKettle: {',
      `  commercialCookwareNsf: {
    path: '/tools/commercial-cookware-nsf-inspector/',
    icon: '🛡️',
    title: 'Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector',
    description: 'Audit restaurant and heavy-use cookware, cutting boards, and food prep plastics against NSF/ANSI 2, 51, 3, and FDA Food Code § 4-101.11 / § 4-501.12.',
    cta: 'Audit NSF Sanitation Lifecycle'
  },
  commercialSteamJacketKettle: {`,
      'blog/[slug].astro catalog'
    );
  }
  return out;
});

// 4. src/pages/[lang]/blog/[slug].astro
updateFile('src/pages/[lang]/blog/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "  | 'commercialSteamJacketKettle'",
      "  | 'commercialCookwareNsf'\n  | 'commercialSteamJacketKettle'",
      '[lang]/blog/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "if (/(steam-jacket-kettle|kettle-overpressure-vacuum-implosion)/.test(toolMatchSlug)) {",
      `if (/(nsf-2-51-fda-food-code|commercial-cookware-nsf)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCookwareNsf';
} else if (/(steam-jacket-kettle|kettle-overpressure-vacuum-implosion)/.test(toolMatchSlug)) {`,
      '[lang]/blog/[slug].astro match nsf'
    );
  }
  if (!out.includes('nylon-spatula-mda-rasff-2026-10256')) {
    out = replaceOnce(
      out,
      'nylon-polyamide-kitchen-utensils-paa',
      'nylon-polyamide-kitchen-utensils-paa|nylon-spatula-mda-rasff-2026-10256',
      '[lang]/blog/[slug].astro nylon MDA match'
    );
  }
  if (!out.includes('commercialCookwareNsf: {')) {
    out = replaceOnce(
      out,
      '  commercialSteamJacketKettle: {',
      `  commercialCookwareNsf: {
    path: '/tools/commercial-cookware-nsf-inspector/',
    icon: '🛡️',
    title: isEs ? 'Inspector de Certificación NSF/ANSI y Ciclo de Vida de Utensilios' :
           isPt ? 'Inspetor de Certificação NSF/ANSI e Ciclo de Vida de Utensílios' :
           isZh ? '商用厨具 NSF/ANSI 认证合规与消杀生命周期检测仪' :
           '業務用調理器具 NSF/ANSI 衛生認証＆洗浄ライフサイクル診断',
    description: isEs ? 'Audite utensilios, tablas HDPE y plásticos según NSF/ANSI 2, 51, 3 y FDA § 4-101.11 / § 4-501.12 para evaluar biopelículas y corrosión química.' :
                 isPt ? 'Audite utensílios, tábuas HDPE e plásticos conforme NSF/ANSI 2, 51, 3 e FDA § 4-101.11 / § 4-501.12 quanto a biofilmes e corrosão.' :
                 isZh ? '依据 NSF/ANSI 2、51、3 与 FDA 食品法典 § 4-101.11 / § 4-501.12 审计锅具、砧板与塑料盒的生物膜风险与消杀寿命。' :
                 'NSF/ANSI 2・51・3 および FDA 食品コード § 4-101.11 / § 4-501.12 に基づき器具・まな板・容器のバイオフィルムと劣化寿命を診断します。',
    cta: isEs ? 'Auditar Higiene NSF' : isPt ? 'Auditar Higiene NSF' : isZh ? '检测 NSF 卫生合规' : 'NSF 衛生状態を診断'
  },
  commercialSteamJacketKettle: {`,
      '[lang]/blog/[slug].astro catalog'
    );
  }
  return out;
});

// 5. src/pages/compare/[slug].astro
updateFile('src/pages/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "  | 'commercialSteamJacketKettle'",
      "  | 'commercialCookwareNsf'\n  | 'commercialSteamJacketKettle'",
      'compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "if (/(steam-jacket-kettle|jacketed-kettle|steam-kettle-prv)/.test(toolMatchSlug)) {",
      `if (/(nsf-2|nsf-51|commercial-cookware-nsf|food-code-sanitation)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCookwareNsf';
} else if (/(steam-jacket-kettle|jacketed-kettle|steam-kettle-prv)/.test(toolMatchSlug)) {`,
      'compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialCookwareNsf: {')) {
    out = replaceOnce(
      out,
      '  commercialSteamJacketKettle: {',
      `  commercialCookwareNsf: {
    path: '/tools/commercial-cookware-nsf-inspector/',
    icon: '🛡️',
    title: 'Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector',
    description: 'Audit restaurant and heavy-use cookware, cutting boards, and food prep plastics against NSF/ANSI 2, 51, 3, and FDA Food Code § 4-101.11 / § 4-501.12.',
    cta: 'Audit NSF Sanitation Lifecycle'
  },
  commercialSteamJacketKettle: {`,
      'compare/[slug].astro catalog'
    );
  }
  return out;
});

// 6. src/pages/[lang]/compare/[slug].astro
updateFile('src/pages/[lang]/compare/[slug].astro', (content) => {
  let out = content;
  if (!out.includes("| 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "  | 'commercialSteamJacketKettle'",
      "  | 'commercialCookwareNsf'\n  | 'commercialSteamJacketKettle'",
      '[lang]/compare/[slug].astro union'
    );
  }
  if (!out.includes("recommendedToolKey = 'commercialCookwareNsf'")) {
    out = replaceOnce(
      out,
      "if (/(steam-jacket-kettle|jacketed-kettle|steam-kettle-prv)/.test(toolMatchSlug)) {",
      `if (/(nsf-2|nsf-51|commercial-cookware-nsf|food-code-sanitation)/.test(toolMatchSlug)) {
  recommendedToolKey = 'commercialCookwareNsf';
} else if (/(steam-jacket-kettle|jacketed-kettle|steam-kettle-prv)/.test(toolMatchSlug)) {`,
      '[lang]/compare/[slug].astro match'
    );
  }
  if (!out.includes('commercialCookwareNsf: {')) {
    out = replaceOnce(
      out,
      '  commercialSteamJacketKettle: {',
      `  commercialCookwareNsf: {
    path: '/tools/commercial-cookware-nsf-inspector/',
    icon: '🛡️',
    title: isEs ? 'Inspector de Certificación NSF/ANSI y Ciclo de Vida de Utensilios' :
           isPt ? 'Inspetor de Certificação NSF/ANSI e Ciclo de Vida de Utensílios' :
           isZh ? '商用厨具 NSF/ANSI 认证合规与消杀生命周期检测仪' :
           '業務用調理器具 NSF/ANSI 衛生認証＆洗浄ライフサイクル診断',
    description: isEs ? 'Audite utensilios, tablas HDPE y plásticos según NSF/ANSI 2, 51, 3 y FDA § 4-101.11 / § 4-501.12 para evaluar biopelículas y corrosión química.' :
                 isPt ? 'Audite utensílios, tábuas HDPE e plásticos conforme NSF/ANSI 2, 51, 3 e FDA § 4-101.11 / § 4-501.12 quanto a biofilmes e corrosão.' :
                 isZh ? '依据 NSF/ANSI 2、51、3 与 FDA 食品法典 § 4-101.11 / § 4-501.12 审计锅具、砧板与塑料盒的生物膜风险与消杀寿命。' :
                 'NSF/ANSI 2・51・3 および FDA 食品コード § 4-101.11 / § 4-501.12 に基づき器具・まな板・容器のバイオフィルムと劣化寿命を診断します。',
    cta: isEs ? 'Auditar Higiene NSF' : isPt ? 'Auditar Higiene NSF' : isZh ? '检测 NSF 卫生合规' : 'NSF 衛生状態を診断'
  },
  commercialSteamJacketKettle: {`,
      '[lang]/compare/[slug].astro catalog'
    );
  }
  return out;
});

// 7. src/pages/rss.xml.ts
updateFile('src/pages/rss.xml.ts', (content) => {
  if (content.includes("path: '/tools/commercial-cookware-nsf-inspector/'")) return content;
  return replaceOnce(
    content,
    "  {\n    path: '/tools/commercial-steam-jacket-kettle-modeler/',",
    `  {
    path: '/tools/commercial-cookware-nsf-inspector/',
    title: 'Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector',
    description: 'Audit cookware, HDPE cutting boards, and food prep plastics against NSF/ANSI Standard 2, Standard 51, NSF 3, and FDA Food Code § 4-101.11 / § 4-501.12 for biofilm risks and sanitizer corrosion.',
    date: '2026-12-19'
  },
  {
    path: '/tools/commercial-steam-jacket-kettle-modeler/',`,
    'src/pages/rss.xml.ts'
  );
});

// 8. public/llms.txt
updateFile('public/llms.txt', (content) => {
  let out = content;
  out = out
    .replace('**12932+ static pages**', '**12947+ static pages**')
    .replace('**101 Google-indexed everyday consumer tools**', '**102 Google-indexed everyday consumer tools**')
    .replace('**173 evergreen guides per language** (865 localized articles)', '**176 evergreen guides per language** (880 localized articles)')
    .replace('All **101 Google-indexed everyday consumer diagnostic tools**', 'All **102 Google-indexed everyday consumer diagnostic tools**');

  if (!out.includes('commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide')) {
    out = replaceOnce(
      out,
      '- [Pizza Box Lead & Phthalates (EU RASFF 2026.11025) & Bamboo Plastic Additive Alerts (2026.7922): Packaging Guide](https://isitkitchensafe.com/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/): Regulatory analysis of EU RASFF 2026.11025 (France alert on pizza boxes migrating lead plus DBP, DEHP, and DIBP phthalates into hot greasy foods) and RASFF 2026.7922 (Greece alert rejecting unauthorized bamboo powder in plastic tableware under Regulation (EU) No 10/2011).',
      `- [Pizza Box Lead & Phthalates (EU RASFF 2026.11025) & Bamboo Plastic Additive Alerts (2026.7922): Packaging Guide](https://isitkitchensafe.com/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/): Regulatory analysis of EU RASFF 2026.11025 (France alert on pizza boxes migrating lead plus DBP, DEHP, and DIBP phthalates into hot greasy foods) and RASFF 2026.7922 (Greece alert rejecting unauthorized bamboo powder in plastic tableware under Regulation (EU) No 10/2011).
- [NSF/ANSI 2, 51 & FDA Food Code 2022 Cookware Sanitation Guide](https://isitkitchensafe.com/blog/commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide/): Engineering breakdown of NSF/ANSI Standard 2 (minimum 1/4-inch / 6.35 mm internal corner radius), Standard 51 material purity, NSF 3 thermal warewashing (180°F / 82°C final rinse), and FDA Food Code § 4-101.11 / § 4-501.12 / § 4-501.114 limits for cutting board biofilms and sanitizer corrosion.
- [Cast Iron Pan Arsenic Migration Alerts: EU RASFF 2026.5127 & 2026.4271 Safety Guide](https://isitkitchensafe.com/blog/cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide/): Analysis of Austria's May–June 2026 serious-risk EU RASFF alerts (2026.4271 Netherlands; 2026.5127 Canada via Netherlands) for arsenic migration from cast iron pans, Council of Europe CM/Res(2020)9 (0.002 mg/kg As SRL), and acidic-cooking swap rules.
- [Nylon Spatula MDA Migration (RASFF 2026.10256) & Polypropylene Plates (2026.3522): 2026 EU Rules](https://isitkitchensafe.com/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/): Covers France's Nov 2026 RASFF alert 2026.10256 (4,4'-methylenedianiline from a nylon spatula, 0.01 mg/kg PAA limit), Italy's Apr 2026 border rejection 2026.3522 (PP plates), Reg. (EU) 2026/245 (6 new substances in 10/2011), and BPA corrigendum 2026/250.`,
      'public/llms.txt blog list'
    );
  }

  if (!out.includes('https://isitkitchensafe.com/tools/commercial-cookware-nsf-inspector/')) {
    out = replaceOnce(
      out,
      '- [Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler](https://isitkitchensafe.com/tools/commercial-steam-jacket-kettle-modeler/):',
      `- [Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector](https://isitkitchensafe.com/tools/commercial-cookware-nsf-inspector/): Audit cookware, HDPE cutting boards, and food-prep plastics against NSF/ANSI Standard 2, Standard 51, NSF 3, and FDA Food Code § 4-101.11 / § 4-501.12 / § 4-501.114 for biofilm risk, chemical sanitizer corrosion, and remaining safe wash cycles across 5 languages.
- [Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler](https://isitkitchensafe.com/tools/commercial-steam-jacket-kettle-modeler/):`,
      'public/llms.txt tool list'
    );
  }
  return out;
});

// 9. README.md
updateFile('README.md', (content) => {
  let out = content;
  out = out
    .replace(/\*\*12932\+ static pages\*\*/g, '**12947+ static pages**')
    .replace(/\*\*12,932\+ Static Pages\*\*/g, '**12,947+ Static Pages**')
    .replace(/\*\*101 Google-indexed Everyday Consumer Kitchen Safety Tools\*\*/g, '**102 Google-indexed Everyday Consumer Kitchen Safety Tools**')
    .replace(/### Everyday Consumer Kitchen Safety Tools \(101 Google-Indexed Tools\)/g, '### Everyday Consumer Kitchen Safety Tools (102 Google-Indexed Tools)')
    .replace(/\*\*101 Home Kitchen Safety\*\* \+ \*\*109 Commercial & Industrial Engineering Lab\*\*/g, '**102 Home Kitchen Safety** + **108 Commercial & Industrial Engineering Lab**')
    .replace(/\*\*101 Home Kitchen Safety\*\* \+ \*\*109 Commercial Engineering\*\*/g, '**102 Home Kitchen Safety** + **108 Commercial Engineering**')
    .replace(/\*\*101 high-utility consumer tools\*\*/g, '**102 high-utility consumer tools**')
    .replace(/\*\*101 Google-indexed Consumer Utilities\*\*/g, '**102 Google-indexed Consumer Utilities**')
    .replace(/\*\*173 evergreen guides × 5 languages = 865 localized articles\*\*/g, '**176 evergreen guides × 5 languages = 880 localized articles**')
    .replace(/\*\*173 Evergreen Multilingual Blog Guides\*\*/g, '**176 Evergreen Multilingual Blog Guides**')
    .replace(/\*\*173 Evergreen Guides × 5 Languages = 865 Articles\*\*/g, '**176 Evergreen Guides × 5 Languages = 880 Articles**');

  if (!out.includes('(`commercial-cookware-nsf-inspector`)')) {
    out = replaceOnce(
      out,
      '- **Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler** (`commercial-steam-jacket-kettle-modeler`)',
      `- **Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector** (\`commercial-cookware-nsf-inspector\`)
- **Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler** (\`commercial-steam-jacket-kettle-modeler\`)`,
      'README.md tool bullet'
    );
  }
  return out;
});

console.log('\n🎉 Wave 116 elevation & cross-linking complete.');
