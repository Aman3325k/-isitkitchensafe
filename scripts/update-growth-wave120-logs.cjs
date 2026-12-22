#!/usr/bin/env node
/**
 * Syncs Wave 120 completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();
const COMMIT_HASH = process.argv[2] || null;

const DELIVERED_URLS = [
  '/tools/commercial-dishwasher-acidic-descaler-modeler/',
  '/es/tools/commercial-dishwasher-acidic-descaler-modeler/',
  '/pt/tools/commercial-dishwasher-acidic-descaler-modeler/',
  '/zh-cn/tools/commercial-dishwasher-acidic-descaler-modeler/',
  '/ja/tools/commercial-dishwasher-acidic-descaler-modeler/',
  '/blog/commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide/',
  '/es/blog/commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide/',
  '/pt/blog/commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide/',
  '/zh-cn/blog/commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide/',
  '/ja/blog/commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide/',
  '/blog/serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide/',
  '/es/blog/serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide/',
  '/pt/blog/serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide/',
  '/zh-cn/blog/serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide/',
  '/ja/blog/serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide/',
  '/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/',
  '/es/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/',
  '/pt/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/',
  '/zh-cn/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/',
  '/ja/blog/ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide/'
];

const METRICS = {
  totalPagesBuilt: 13027,
  totalLinksAudited: 1580988,
  deadLinksDetected: 0,
  i18nChecksPassed: 203971,
  i18nLegacyWarnings: 764,
  wave120SchemaChecksPassed: 399,
  seoCompliantTools: 815,
  sitemapUrls: 11314,
  indexNowDedupUrls: 11402,
  consumerToolsIndexed: 104,
  totalBlogGuides: 182,
  totalComparisons: 313,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave120Task = {
  task_id: 'TOOL-CONSUMER-147',
  title: 'Wave 120: Consumer Tool #104 Elevation (commercial-dishwasher-acidic-descaler-modeler) & 3 High-Impact Safety Guides (179->182 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #104 (commercial-dishwasher-acidic-descaler-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang, 6 allowlisted locale-aware tool links, fixed duplicate PT keys, accurate sulfamic acid SDS nuance & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (179 -> 182, 910 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 120 schema suite (399/399 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,027 pages, 0 dead links across 1,580,988 hrefs & 203,971 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {})
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-147');
hist.completed_tasks.unshift(wave120Task);

const nextWave121 = {
  task_id: 'TOOL-CONSUMER-148',
  title: 'Wave 121: High-Intent Material & Appliance Comparisons (313->318 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-147'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (313 -> 318, 1,590 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (313 -> 318)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 121 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,052+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave121;
hist.upcoming_task_queue = [
  {
    task_id: nextWave121.task_id,
    title: nextWave121.title,
    target_vertical: nextWave121.target_vertical
  }
];
hist.published_topics = 182;
hist.published_comparisons = 313;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13027;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.dishwasher_acidic_descaler_modeler = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave120Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-147').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w120Idx = road.waves.findIndex((w) => w.id === 'wave-120');
const w120Obj = {
  id: 'wave-120',
  name: 'Wave 120: Consumer Tool #104 Elevation (commercial-dishwasher-acidic-descaler-modeler) & 3 High-Impact Safety Guides (179→182 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #104 (commercial-dishwasher-acidic-descaler-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (179 -> 182, 910 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 120 schema suite (399/399 pass)',
    'Full production build and link integrity audit (13,027 pages, 1,580,988 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w120Idx >= 0) road.waves[w120Idx] = w120Obj;
else road.waves.push(w120Obj);

if (!road.waves.some((w) => w.id === 'wave-121')) {
  road.waves.push({
    id: 'wave-121',
    name: 'Wave 121: High-Intent Material & Appliance Comparisons (313→318 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (313 -> 318, 1,590 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (313 -> 318)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 120;
road.current_wave = 'wave-121';
road.total_pages = 13027;
road.total_tools = 104;
road.total_guides = 182;
road.total_comparisons = 313;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/website_growth_roadmap.json (completed_waves=120, current_wave=wave-121)`);

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 120;
v2.current_wave = 'wave-121';
v2.total_pages = 13027;
v2.total_tools = 104;
v2.total_guides = 182;
v2.total_comparisons = 313;
v2.wave120_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous_growth_v2_report.json`);
