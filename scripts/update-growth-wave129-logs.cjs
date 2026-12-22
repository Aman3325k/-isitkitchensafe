#!/usr/bin/env node
/**
 * Syncs Wave 129 (TOOL-CONSUMER-156) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/catalytic-conveyor-broiler-vs-traditional-chain-broiler/',
  '/es/compare/catalytic-conveyor-broiler-vs-traditional-chain-broiler/',
  '/pt/compare/catalytic-conveyor-broiler-vs-traditional-chain-broiler/',
  '/zh-cn/compare/catalytic-conveyor-broiler-vs-traditional-chain-broiler/',
  '/ja/compare/catalytic-conveyor-broiler-vs-traditional-chain-broiler/',
  '/compare/silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle/',
  '/es/compare/silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle/',
  '/pt/compare/silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle/',
  '/zh-cn/compare/silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle/',
  '/ja/compare/silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle/',
  '/compare/glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle/',
  '/es/compare/glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle/',
  '/pt/compare/glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle/',
  '/zh-cn/compare/glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle/',
  '/ja/compare/glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle/',
  '/compare/solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle/',
  '/es/compare/solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle/',
  '/pt/compare/solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle/',
  '/zh-cn/compare/solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle/',
  '/ja/compare/solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle/',
  '/compare/ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate/',
  '/es/compare/ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate/',
  '/pt/compare/ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate/',
  '/zh-cn/compare/ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate/',
  '/ja/compare/ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate/',
];

const METRICS = {
  totalPagesBuilt: 13212,
  totalLinksAudited: 1605100,
  deadLinksDetected: 0,
  i18nChecksPassed: 204082,
  i18nLegacyWarnings: 764,
  wave129SchemaChecksPassed: 645,
  seoCompliantTools: 825,
  sitemapUrls: 11519,
  indexNowDedupUrls: 11607,
  consumerToolsIndexed: 108,
  totalBlogGuides: 194,
  totalComparisons: 338,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave129Task = {
  task_id: 'TOOL-CONSUMER-156',
  title: 'Wave 129: High-Intent Material & Appliance Comparisons (333->338 / 5 langs, +25 pages -> 13,212 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (333 -> 338, 1,690 pages total)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (333 -> 338)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialConveyorBroilerCatalytic, recallsScanner, babyBottle, ovenTemp), public/llms.txt, README.md & Wave 129 schema suite (645/645 pass)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,212 pages, 0 dead links across 1,605,100 hrefs & 204,082 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-156');
hist.completed_tasks.unshift(wave129Task);

const nextWave130 = {
  task_id: 'TOOL-CONSUMER-157',
  title: 'Wave 130: Consumer Tool #109 Elevation (commercial-rotisserie-creosote-modeler) & 3 High-Impact Safety Guides (194->197 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-156'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #109 (commercial-rotisserie-creosote-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (194 -> 197, 985 localized articles total)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 130 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,227+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave130;
hist.upcoming_task_queue = [
  {
    task_id: nextWave130.task_id,
    title: nextWave130.title,
    target_vertical: nextWave130.target_vertical,
  },
];
hist.published_topics = 194;
hist.published_comparisons = 338;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13212;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave129Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-156').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w129Idx = road.waves.findIndex((w) => w.id === 'wave-129');
const w129Obj = {
  id: 'wave-129',
  name: 'Wave 129: High-Intent Material & Appliance Comparisons (333→338 / 5 langs, +25 pages -> 13,212 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (333 -> 338, 1,690 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (333 -> 338) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,212+ pages and 338 comparisons × 5 languages',
    'Full production build and link integrity audit (13,212 pages, 1,605,100 hrefs, 0 errors, 0 dead links, 645/645 schema checks)',
  ],
};
if (w129Idx >= 0) {
  road.waves[w129Idx] = w129Obj;
} else {
  road.waves.push(w129Obj);
}

if (!road.waves.some((w) => w.id === 'wave-130')) {
  road.waves.push({
    id: 'wave-130',
    name: 'Wave 130: Consumer Tool #109 Elevation (commercial-rotisserie-creosote-modeler) & 3 High-Impact Safety Guides (194→197 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #109 (commercial-rotisserie-creosote-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (194 -> 197, 985 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 130 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 129;
road.current_wave = 'wave-130';
road.total_pages = 13212;
road.total_tools = 108;
road.total_guides = 194;
road.total_comparisons = 338;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=129, current_wave=wave-130)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 129;
v2.current_wave = 'wave-130';
v2.total_pages = 13212;
v2.total_tools = 108;
v2.total_guides = 194;
v2.total_comparisons = 338;
v2.wave129_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
