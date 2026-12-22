#!/usr/bin/env node
/**
 * Syncs Wave 123 (TOOL-CONSUMER-150) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/infrared-charbroiler-vs-radiant-gas-charbroiler-pah/',
  '/es/compare/infrared-charbroiler-vs-radiant-gas-charbroiler-pah/',
  '/pt/compare/infrared-charbroiler-vs-radiant-gas-charbroiler-pah/',
  '/zh-cn/compare/infrared-charbroiler-vs-radiant-gas-charbroiler-pah/',
  '/ja/compare/infrared-charbroiler-vs-radiant-gas-charbroiler-pah/',
  '/compare/bristle-free-helix-grill-brush-vs-nylon-grill-brush/',
  '/es/compare/bristle-free-helix-grill-brush-vs-nylon-grill-brush/',
  '/pt/compare/bristle-free-helix-grill-brush-vs-nylon-grill-brush/',
  '/zh-cn/compare/bristle-free-helix-grill-brush-vs-nylon-grill-brush/',
  '/ja/compare/bristle-free-helix-grill-brush-vs-nylon-grill-brush/',
  '/compare/stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter/',
  '/es/compare/stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter/',
  '/pt/compare/stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter/',
  '/zh-cn/compare/stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter/',
  '/ja/compare/stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter/',
  '/compare/imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead/',
  '/es/compare/imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead/',
  '/pt/compare/imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead/',
  '/zh-cn/compare/imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead/',
  '/ja/compare/imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead/',
  '/compare/lump-charcoal-vs-charcoal-briquettes-pah-safety/',
  '/es/compare/lump-charcoal-vs-charcoal-briquettes-pah-safety/',
  '/pt/compare/lump-charcoal-vs-charcoal-briquettes-pah-safety/',
  '/zh-cn/compare/lump-charcoal-vs-charcoal-briquettes-pah-safety/',
  '/ja/compare/lump-charcoal-vs-charcoal-briquettes-pah-safety/'
];

const METRICS = {
  totalPagesBuilt: 13092,
  totalLinksAudited: 1589397,
  deadLinksDetected: 0,
  i18nChecksPassed: 204010,
  i18nLegacyWarnings: 764,
  wave123SchemaChecksPassed: 635,
  seoCompliantTools: 815,
  sitemapUrls: 11384,
  indexNowDedupUrls: 11472,
  consumerToolsIndexed: 105,
  totalBlogGuides: 185,
  totalComparisons: 323,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave123Task = {
  task_id: 'TOOL-CONSUMER-150',
  title: 'Wave 123: High-Intent Material & Appliance Comparisons (318->323 / 5 langs, +25 pages -> 13,092 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (318 -> 323, 1,615 pages total)',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (318 -> 323)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialCharbroilerPah, recallsScanner, rangeHood, charcoalGasGrillPah), public/llms.txt, README.md & Wave 123 schema suite (635/635 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,092 pages, 0 dead links across 1,589,397 hrefs & 204,010 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-150');
hist.completed_tasks.unshift(wave123Task);

const nextWave124 = {
  task_id: 'TOOL-CONSUMER-151',
  title: 'Wave 124: Consumer Tool #106 Elevation (commercial-conveyor-pizza-oven-modeler) & 3 High-Impact Safety Guides (185->188 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-150'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #106 (commercial-conveyor-pizza-oven-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (185 -> 188, 940 localized articles total)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 124 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,107+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave124;
hist.upcoming_task_queue = [
  {
    task_id: nextWave124.task_id,
    title: nextWave124.title,
    target_vertical: nextWave124.target_vertical
  }
];
hist.published_topics = 185;
hist.published_comparisons = 323;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13092;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave123Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-150').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w123Idx = road.waves.findIndex((w) => w.id === 'wave-123');
const w123Obj = {
  id: 'wave-123',
  name: 'Wave 123: High-Intent Material & Appliance Comparisons (318→323 / 5 langs, +25 pages -> 13,092 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (318 -> 323, 1,615 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (318 -> 323) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,092+ pages and 323 comparisons × 5 languages',
    'Full production build and link integrity audit (13,092 pages, 1,589,397 hrefs, 0 errors, 0 dead links, 635/635 schema checks)'
  ]
};
if (w123Idx >= 0) {
  road.waves[w123Idx] = w123Obj;
} else {
  road.waves.push(w123Obj);
}

if (!road.waves.some((w) => w.id === 'wave-124')) {
  road.waves.push({
    id: 'wave-124',
    name: 'Wave 124: Consumer Tool #106 Elevation (commercial-conveyor-pizza-oven-modeler) & 3 High-Impact Safety Guides (185→188 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #106 (commercial-conveyor-pizza-oven-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (185 -> 188, 940 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 124 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 123;
road.current_wave = 'wave-124';
road.total_pages = 13092;
road.total_tools = 105;
road.total_guides = 185;
road.total_comparisons = 323;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/website_growth_roadmap.json (completed_waves=123, current_wave=wave-124)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 123;
v2.current_wave = 'wave-124';
v2.total_pages = 13092;
v2.total_tools = 105;
v2.total_guides = 185;
v2.total_comparisons = 323;
v2.wave123_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/autonomous_growth_v2_report.json');
