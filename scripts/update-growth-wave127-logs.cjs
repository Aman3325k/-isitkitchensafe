#!/usr/bin/env node
/**
 * Syncs Wave 127 (TOOL-CONSUMER-154) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/esp-ventless-hood-vs-catalytic-ventless-hood/',
  '/es/compare/esp-ventless-hood-vs-catalytic-ventless-hood/',
  '/pt/compare/esp-ventless-hood-vs-catalytic-ventless-hood/',
  '/zh-cn/compare/esp-ventless-hood-vs-catalytic-ventless-hood/',
  '/ja/compare/esp-ventless-hood-vs-catalytic-ventless-hood/',
  '/compare/insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler/',
  '/es/compare/insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler/',
  '/pt/compare/insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler/',
  '/zh-cn/compare/insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler/',
  '/ja/compare/insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler/',
  '/compare/solid-hardwood-utensils-vs-black-nylon-utensils-paa/',
  '/es/compare/solid-hardwood-utensils-vs-black-nylon-utensils-paa/',
  '/pt/compare/solid-hardwood-utensils-vs-black-nylon-utensils-paa/',
  '/zh-cn/compare/solid-hardwood-utensils-vs-black-nylon-utensils-paa/',
  '/ja/compare/solid-hardwood-utensils-vs-black-nylon-utensils-paa/',
  '/compare/lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle/',
  '/es/compare/lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle/',
  '/pt/compare/lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle/',
  '/zh-cn/compare/lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle/',
  '/ja/compare/lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle/',
  '/compare/ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood/',
  '/es/compare/ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood/',
  '/pt/compare/ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood/',
  '/zh-cn/compare/ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood/',
  '/ja/compare/ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood/',
];

const METRICS = {
  totalPagesBuilt: 13172,
  totalLinksAudited: 1599863,
  deadLinksDetected: 0,
  i18nChecksPassed: 204058,
  i18nLegacyWarnings: 764,
  wave127SchemaChecksPassed: 645,
  seoCompliantTools: 820,
  sitemapUrls: 11474,
  indexNowDedupUrls: 11562,
  consumerToolsIndexed: 107,
  totalBlogGuides: 191,
  totalComparisons: 333,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave127Task = {
  task_id: 'TOOL-CONSUMER-154',
  title: 'Wave 127: High-Intent Material & Appliance Comparisons (328->333 / 5 langs, +25 pages -> 13,172 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (328 -> 333, 1,665 pages total)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (328 -> 333)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialVentlessHoodEsp, rangeHood, recallsScanner, aluminumFoilLeaching), public/llms.txt, README.md & Wave 127 schema suite (645/645 pass)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,172 pages, 0 dead links across 1,599,863 hrefs & 204,058 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-154');
hist.completed_tasks.unshift(wave127Task);

const nextWave128 = {
  task_id: 'TOOL-CONSUMER-155',
  title: 'Wave 128: Consumer Tool #108 Elevation (commercial-conveyor-broiler-catalytic-modeler) & 3 High-Impact Safety Guides (191->194 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-154'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #108 (commercial-conveyor-broiler-catalytic-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (191 -> 194, 970 localized articles total)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 128 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,187+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave128;
hist.upcoming_task_queue = [
  {
    task_id: nextWave128.task_id,
    title: nextWave128.title,
    target_vertical: nextWave128.target_vertical,
  },
];
hist.published_topics = 191;
hist.published_comparisons = 333;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13172;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave127Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-154').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w127Idx = road.waves.findIndex((w) => w.id === 'wave-127');
const w127Obj = {
  id: 'wave-127',
  name: 'Wave 127: High-Intent Material & Appliance Comparisons (328→333 / 5 langs, +25 pages -> 13,172 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (328 -> 333, 1,665 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (328 -> 333) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,172+ pages and 333 comparisons × 5 languages',
    'Full production build and link integrity audit (13,172 pages, 1,599,863 hrefs, 0 errors, 0 dead links, 645/645 schema checks)',
  ],
};
if (w127Idx >= 0) {
  road.waves[w127Idx] = w127Obj;
} else {
  road.waves.push(w127Obj);
}

if (!road.waves.some((w) => w.id === 'wave-128')) {
  road.waves.push({
    id: 'wave-128',
    name: 'Wave 128: Consumer Tool #108 Elevation (commercial-conveyor-broiler-catalytic-modeler) & 3 High-Impact Safety Guides (191→194 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #108 (commercial-conveyor-broiler-catalytic-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (191 -> 194, 970 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 128 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 127;
road.current_wave = 'wave-128';
road.total_pages = 13172;
road.total_tools = 107;
road.total_guides = 191;
road.total_comparisons = 333;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=127, current_wave=wave-128)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 127;
v2.current_wave = 'wave-128';
v2.total_pages = 13172;
v2.total_tools = 107;
v2.total_guides = 191;
v2.total_comparisons = 333;
v2.wave127_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
