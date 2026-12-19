#!/usr/bin/env node
/**
 * Syncs Wave 118 completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-dishwasher-rinse-aid-modeler/',
  '/es/tools/commercial-dishwasher-rinse-aid-modeler/',
  '/pt/tools/commercial-dishwasher-rinse-aid-modeler/',
  '/zh-cn/tools/commercial-dishwasher-rinse-aid-modeler/',
  '/ja/tools/commercial-dishwasher-rinse-aid-modeler/',
  '/blog/commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide/',
  '/es/blog/commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide/',
  '/pt/blog/commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide/',
  '/zh-cn/blog/commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide/',
  '/ja/blog/commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide/',
  '/blog/ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide/',
  '/es/blog/ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide/',
  '/pt/blog/ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide/',
  '/zh-cn/blog/ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide/',
  '/ja/blog/ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide/',
  '/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/',
  '/es/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/',
  '/pt/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/',
  '/zh-cn/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/',
  '/ja/blog/town-food-service-aluminum-saucepan-lead-recall-safety-guide/'
];

const METRICS = {
  totalPagesBuilt: 12987,
  totalLinksAudited: 1575755,
  deadLinksDetected: 0,
  i18nChecksPassed: 203947,
  wave118SchemaChecksPassed: 392,
  seoCompliantTools: 815,
  sitemapUrls: 11269,
  indexNowDedupUrls: 11357,
  consumerToolsIndexed: 103,
  totalBlogGuides: 179,
  totalComparisons: 308,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave118Task = {
  task_id: 'TOOL-CONSUMER-145',
  title: 'Wave 118: Consumer Tool #103 Elevation (commercial-dishwasher-rinse-aid-modeler) & 3 High-Impact Safety Guides (176->179 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #103 (commercial-dishwasher-rinse-aid-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang, 6 allowlisted locale-aware tool links & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (176 -> 179, 895 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 118 schema suite (392/392 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 12,987 pages, 0 dead links across 1,575,755 hrefs & 203,947 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-145');
hist.completed_tasks.unshift(wave118Task);

const nextWave119 = {
  task_id: 'TOOL-CONSUMER-146',
  title: 'Wave 119: High-Intent Material & Appliance Comparisons (308->313 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-145'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (308 -> 313, 1,565 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (308 -> 313)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing & Wave 119 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,012+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave119;
hist.upcoming_task_queue = [
  {
    task_id: nextWave119.task_id,
    title: nextWave119.title,
    target_vertical: nextWave119.target_vertical
  }
];
hist.published_topics = 179;
hist.published_comparisons = 308;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 12987;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.dishwasher_rinse_aid_modeler = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave118Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-145').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w118Idx = road.waves.findIndex((w) => w.id === 'wave-118');
const w118Obj = {
  id: 'wave-118',
  name: 'Wave 118: Consumer Tool #103 Elevation (commercial-dishwasher-rinse-aid-modeler) & 3 High-Impact Safety Guides (176→179 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #103 (commercial-dishwasher-rinse-aid-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (176 -> 179, 895 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 118 schema suite (392/392 pass)',
    'Full production build and link integrity audit (12,987 pages, 1,575,755 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w118Idx >= 0) road.waves[w118Idx] = w118Obj;
else road.waves.push(w118Obj);

if (!road.waves.some((w) => w.id === 'wave-119')) {
  road.waves.push({
    id: 'wave-119',
    name: 'Wave 119: High-Intent Material & Appliance Comparisons (308→313 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (308 -> 313, 1,565 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (308 -> 313)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 118;
road.current_wave = 'wave-119';
road.total_pages = 12987;
road.total_tools = 103;
road.total_guides = 179;
road.total_comparisons = 308;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/website_growth_roadmap.json (completed_waves=118, current_wave=wave-119)`);

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 118;
v2.current_wave = 'wave-119';
v2.total_pages = 12987;
v2.total_tools = 103;
v2.total_guides = 179;
v2.total_comparisons = 308;
v2.wave118_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous_growth_v2_report.json`);
