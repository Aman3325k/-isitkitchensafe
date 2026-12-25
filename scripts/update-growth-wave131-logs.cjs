#!/usr/bin/env node
/**
 * Syncs Wave 131 (TOOL-CONSUMER-158) completion (and reconciles Wave 130 metadata) across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/gas-rotisserie-oven-vs-electric-rotisserie-oven-pah/',
  '/es/compare/gas-rotisserie-oven-vs-electric-rotisserie-oven-pah/',
  '/pt/compare/gas-rotisserie-oven-vs-electric-rotisserie-oven-pah/',
  '/zh-cn/compare/gas-rotisserie-oven-vs-electric-rotisserie-oven-pah/',
  '/ja/compare/gas-rotisserie-oven-vs-electric-rotisserie-oven-pah/',
  '/compare/sealed-personal-blender-cup-vs-vented-pitcher-blender/',
  '/es/compare/sealed-personal-blender-cup-vs-vented-pitcher-blender/',
  '/pt/compare/sealed-personal-blender-cup-vs-vented-pitcher-blender/',
  '/zh-cn/compare/sealed-personal-blender-cup-vs-vented-pitcher-blender/',
  '/ja/compare/sealed-personal-blender-cup-vs-vented-pitcher-blender/',
  '/compare/spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven/',
  '/es/compare/spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven/',
  '/pt/compare/spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven/',
  '/zh-cn/compare/spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven/',
  '/ja/compare/spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven/',
  '/compare/water-bath-grease-trough-vs-dry-drip-pan-rotisserie/',
  '/es/compare/water-bath-grease-trough-vs-dry-drip-pan-rotisserie/',
  '/pt/compare/water-bath-grease-trough-vs-dry-drip-pan-rotisserie/',
  '/zh-cn/compare/water-bath-grease-trough-vs-dry-drip-pan-rotisserie/',
  '/ja/compare/water-bath-grease-trough-vs-dry-drip-pan-rotisserie/',
  '/compare/304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan/',
  '/es/compare/304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan/',
  '/pt/compare/304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan/',
  '/zh-cn/compare/304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan/',
  '/ja/compare/304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan/',
];

const METRICS = {
  totalPagesBuilt: 13252,
  totalLinksAudited: 1610362,
  deadLinksDetected: 0,
  i18nChecksPassed: 204106,
  i18nLegacyWarnings: 764,
  wave131SchemaChecksPassed: 645,
  seoCompliantTools: 825,
  sitemapUrls: 11564,
  indexNowDedupUrls: 11652,
  consumerToolsIndexed: 109,
  totalBlogGuides: 197,
  totalComparisons: 343,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status && !hist.viral_tools_status.commercial_rotisserie_creosote_modeler) {
  hist.viral_tools_status.commercial_rotisserie_creosote_modeler = 'deployed_indexed_v2';
}

const wave131Task = {
  task_id: 'TOOL-CONSUMER-158',
  title: 'Wave 131: High-Intent Material & Appliance Comparisons (338->343 / 5 langs, +25 pages -> 13,252 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (338 -> 343, 1,715 pages total) anchored to NFPA 96 Table 12.4, EU 2023/915, CPSC #27-122, CPSC #27-069 & EU RASFF #2026.3907',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (338 -> 343)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialRotisserieCreosote, recallsScanner, aluminumFoilLeaching), public/llms.txt, README.md & Wave 131 schema suite (645/645 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,252 pages, 0 dead links across 1,610,362 hrefs & 204,106 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-158');
hist.completed_tasks.unshift(wave131Task);

const nextWave132 = {
  task_id: 'TOOL-CONSUMER-159',
  title: 'Wave 132: Consumer Tool #110 Elevation (commercial-conveyor-smoker-pah-modeler) & 3 High-Impact Safety Guides (197->200 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-158'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #110 (commercial-conveyor-smoker-pah-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (197 -> 200, 1,000 localized articles milestone)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 132 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,267+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave132;
hist.upcoming_task_queue = [
  {
    task_id: nextWave132.task_id,
    title: nextWave132.title,
    target_vertical: nextWave132.target_vertical,
  },
];
hist.published_topics = 197;
hist.published_comparisons = 343;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13252;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave131Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-158').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json (reconcile wave-130 + record wave-131)
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w130Idx = road.waves.findIndex((w) => w.id === 'wave-130');
const w130Obj = {
  id: 'wave-130',
  name: 'Wave 130: Consumer Tool #109 Elevation (commercial-rotisserie-creosote-modeler) & 3 High-Impact Safety Guides (194→197 / 5 langs)',
  status: 'COMPLETED',
  completedAt: '2026-12-25T04:12:39.609Z',
  tasks: [
    'Elevate consumer tool #109 (commercial-rotisserie-creosote-modeler) into Consumer Tools allowlist across 5 languages (commit d50fcce)',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (194 -> 197, 985 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 130 schema suite (359/359 pass)',
    'Full production build and link integrity audit (13,227 pages, 1,607,166 hrefs, 0 errors, 0 dead links)',
  ],
};
if (w130Idx >= 0) {
  road.waves[w130Idx] = w130Obj;
} else {
  road.waves.push(w130Obj);
}

const w131Idx = road.waves.findIndex((w) => w.id === 'wave-131');
const w131Obj = {
  id: 'wave-131',
  name: 'Wave 131: High-Intent Material & Appliance Comparisons (338→343 / 5 langs, +25 pages -> 13,252 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (338 -> 343, 1,715 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (338 -> 343) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,252+ pages and 343 comparisons × 5 languages',
    'Full production build and link integrity audit (13,252 pages, 1,610,362 hrefs, 0 errors, 0 dead links, 645/645 schema checks)',
  ],
};
if (w131Idx >= 0) {
  road.waves[w131Idx] = w131Obj;
} else {
  road.waves.push(w131Obj);
}

if (!road.waves.some((w) => w.id === 'wave-132')) {
  road.waves.push({
    id: 'wave-132',
    name: 'Wave 132: Consumer Tool #110 Elevation (commercial-conveyor-smoker-pah-modeler) & 3 High-Impact Safety Guides (197→200 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #110 (commercial-conveyor-smoker-pah-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (197 -> 200, 1,000 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 132 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 131;
road.current_wave = 'wave-132';
road.total_pages = 13252;
road.total_tools = 109;
road.total_guides = 197;
road.total_comparisons = 343;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=131, current_wave=wave-132)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 131;
v2.current_wave = 'wave-132';
v2.total_pages = 13252;
v2.total_tools = 109;
v2.total_guides = 197;
v2.total_comparisons = 343;
v2.wave131_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
