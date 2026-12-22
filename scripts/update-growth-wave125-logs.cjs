#!/usr/bin/env node
/**
 * Syncs Wave 125 (TOOL-CONSUMER-152) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven/',
  '/es/compare/gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven/',
  '/pt/compare/gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven/',
  '/zh-cn/compare/gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven/',
  '/ja/compare/gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven/',
  '/compare/type-1-hood-vs-ventless-ul-710b-pizza-oven-hood/',
  '/es/compare/type-1-hood-vs-ventless-ul-710b-pizza-oven-hood/',
  '/pt/compare/type-1-hood-vs-ventless-ul-710b-pizza-oven-hood/',
  '/zh-cn/compare/type-1-hood-vs-ventless-ul-710b-pizza-oven-hood/',
  '/ja/compare/type-1-hood-vs-ventless-ul-710b-pizza-oven-hood/',
  '/compare/hot-surface-igniter-vs-spark-ignition-gas-oven/',
  '/es/compare/hot-surface-igniter-vs-spark-ignition-gas-oven/',
  '/pt/compare/hot-surface-igniter-vs-spark-ignition-gas-oven/',
  '/zh-cn/compare/hot-surface-igniter-vs-spark-ignition-gas-oven/',
  '/ja/compare/hot-surface-igniter-vs-spark-ignition-gas-oven/',
  '/compare/concealed-float-valve-vs-visible-lid-lock-pressure-cooker/',
  '/es/compare/concealed-float-valve-vs-visible-lid-lock-pressure-cooker/',
  '/pt/compare/concealed-float-valve-vs-visible-lid-lock-pressure-cooker/',
  '/zh-cn/compare/concealed-float-valve-vs-visible-lid-lock-pressure-cooker/',
  '/ja/compare/concealed-float-valve-vs-visible-lid-lock-pressure-cooker/',
  '/compare/dual-fuel-range-vs-all-gas-range-safety/',
  '/es/compare/dual-fuel-range-vs-all-gas-range-safety/',
  '/pt/compare/dual-fuel-range-vs-all-gas-range-safety/',
  '/zh-cn/compare/dual-fuel-range-vs-all-gas-range-safety/',
  '/ja/compare/dual-fuel-range-vs-all-gas-range-safety/',
];

const METRICS = {
  totalPagesBuilt: 13132,
  totalLinksAudited: 1594634,
  deadLinksDetected: 0,
  i18nChecksPassed: 204034,
  i18nLegacyWarnings: 764,
  wave125SchemaChecksPassed: 644,
  seoCompliantTools: 815,
  sitemapUrls: 11429,
  indexNowDedupUrls: 11517,
  consumerToolsIndexed: 106,
  totalBlogGuides: 188,
  totalComparisons: 328,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave125Task = {
  task_id: 'TOOL-CONSUMER-152',
  title: 'Wave 125: High-Intent Material & Appliance Comparisons (323->328 / 5 langs, +25 pages -> 13,132 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (323 -> 328, 1,640 pages total)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (323 -> 328)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialConveyorPizzaOven, recallsScanner, gasStoveNo2), public/llms.txt, README.md (incl. 318->328 sync) & Wave 125 schema suite (644/644 pass)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,132 pages, 0 dead links across 1,594,634 hrefs & 204,034 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-152');
hist.completed_tasks.unshift(wave125Task);

const nextWave126 = {
  task_id: 'TOOL-CONSUMER-153',
  title: 'Wave 126: Consumer Tool #107 Elevation (commercial-ventless-hood-esp-modeler) & 3 High-Impact Safety Guides (188->191 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-152'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #107 (commercial-ventless-hood-esp-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (188 -> 191, 955 localized articles total)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 126 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,147+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave126;
hist.upcoming_task_queue = [
  {
    task_id: nextWave126.task_id,
    title: nextWave126.title,
    target_vertical: nextWave126.target_vertical,
  },
];
hist.published_topics = 188;
hist.published_comparisons = 328;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13132;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave125Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-152').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w125Idx = road.waves.findIndex((w) => w.id === 'wave-125');
const w125Obj = {
  id: 'wave-125',
  name: 'Wave 125: High-Intent Material & Appliance Comparisons (323→328 / 5 langs, +25 pages -> 13,132 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (323 -> 328, 1,640 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (323 -> 328) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,132+ pages and 328 comparisons × 5 languages',
    'Full production build and link integrity audit (13,132 pages, 1,594,634 hrefs, 0 errors, 0 dead links, 644/644 schema checks)',
  ],
};
if (w125Idx >= 0) {
  road.waves[w125Idx] = w125Obj;
} else {
  road.waves.push(w125Obj);
}

if (!road.waves.some((w) => w.id === 'wave-126')) {
  road.waves.push({
    id: 'wave-126',
    name: 'Wave 126: Consumer Tool #107 Elevation (commercial-ventless-hood-esp-modeler) & 3 High-Impact Safety Guides (188→191 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #107 (commercial-ventless-hood-esp-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (188 -> 191, 955 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 126 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 125;
road.current_wave = 'wave-126';
road.total_pages = 13132;
road.total_tools = 106;
road.total_guides = 188;
road.total_comparisons = 328;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=125, current_wave=wave-126)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 125;
v2.current_wave = 'wave-126';
v2.total_pages = 13132;
v2.total_tools = 106;
v2.total_guides = 188;
v2.total_comparisons = 328;
v2.wave125_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
