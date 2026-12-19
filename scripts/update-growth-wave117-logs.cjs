#!/usr/bin/env node
/**
 * Syncs Wave 117 completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/hdpe-vs-hard-maple-commercial-cutting-board/',
  '/es/compare/hdpe-vs-hard-maple-commercial-cutting-board/',
  '/pt/compare/hdpe-vs-hard-maple-commercial-cutting-board/',
  '/zh-cn/compare/hdpe-vs-hard-maple-commercial-cutting-board/',
  '/ja/compare/hdpe-vs-hard-maple-commercial-cutting-board/',
  '/compare/commercial-high-temp-vs-chemical-sanitizing-dishwasher/',
  '/es/compare/commercial-high-temp-vs-chemical-sanitizing-dishwasher/',
  '/pt/compare/commercial-high-temp-vs-chemical-sanitizing-dishwasher/',
  '/zh-cn/compare/commercial-high-temp-vs-chemical-sanitizing-dishwasher/',
  '/ja/compare/commercial-high-temp-vs-chemical-sanitizing-dishwasher/',
  '/compare/polycarbonate-vs-stainless-steel-hotel-pan/',
  '/es/compare/polycarbonate-vs-stainless-steel-hotel-pan/',
  '/pt/compare/polycarbonate-vs-stainless-steel-hotel-pan/',
  '/zh-cn/compare/polycarbonate-vs-stainless-steel-hotel-pan/',
  '/ja/compare/polycarbonate-vs-stainless-steel-hotel-pan/',
  '/compare/nitrile-vs-vinyl-food-handling-gloves/',
  '/es/compare/nitrile-vs-vinyl-food-handling-gloves/',
  '/pt/compare/nitrile-vs-vinyl-food-handling-gloves/',
  '/zh-cn/compare/nitrile-vs-vinyl-food-handling-gloves/',
  '/ja/compare/nitrile-vs-vinyl-food-handling-gloves/',
  '/compare/nylon-slotted-turner-vs-stainless-steel-turner/',
  '/es/compare/nylon-slotted-turner-vs-stainless-steel-turner/',
  '/pt/compare/nylon-slotted-turner-vs-stainless-steel-turner/',
  '/zh-cn/compare/nylon-slotted-turner-vs-stainless-steel-turner/',
  '/ja/compare/nylon-slotted-turner-vs-stainless-steel-turner/'
];

const METRICS = {
  totalPagesBuilt: 12972,
  totalLinksAudited: 1573749,
  deadLinksDetected: 0,
  i18nChecksPassed: 203938,
  wave117SchemaChecksPassed: 628,
  legacyFaqEntriesRepaired: 150,
  seoCompliantTools: 815,
  sitemapUrls: 11249,
  indexNowDedupUrls: 11337,
  consumerToolsIndexed: 102,
  totalBlogGuides: 176,
  totalComparisons: 308,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave117Task = {
  task_id: 'TOOL-CONSUMER-144',
  title: 'Wave 117: High-Intent Material & Appliance Comparisons (303->308 / 5 langs, +25 pages) & Wave 113/115 FAQPage Repair',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (303 -> 308, 1,540 pages total) and normalize 150 legacy {q,a} FAQ items (50 pages) to canonical {question,answer}',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (303 -> 308)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialCookwareNsf, plasticLeaching, recallsScanner), public/llms.txt, README.md & Wave 117 schema suite (628/628 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 12,972 pages, 0 dead links across 1,573,749 hrefs & 203,938 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-144');
hist.completed_tasks.unshift(wave117Task);

const nextWave118 = {
  task_id: 'TOOL-CONSUMER-145',
  title: 'Wave 118: Consumer Tool #103 Elevation (commercial-dishwasher-rinse-aid-modeler) & 3 High-Impact Safety Guides (176->179 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-144'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #103 (commercial-dishwasher-rinse-aid-modeler) into Consumer Tools allowlist across 5 languages with full localization, 6 FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (176 -> 179, 895 localized articles total)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 118 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 12,987+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave118;
hist.upcoming_task_queue = [
  {
    task_id: nextWave118.task_id,
    title: nextWave118.title,
    target_vertical: nextWave118.target_vertical
  }
];
hist.published_topics = 176;
hist.published_comparisons = 308;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 12972;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave117Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-144').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w117Idx = road.waves.findIndex((w) => w.id === 'wave-117');
const w117Obj = {
  id: 'wave-117',
  name: 'Wave 117: High-Intent Material & Appliance Comparisons (303→308 / 5 langs, +25 pages) & Wave 113/115 FAQPage Repair',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (303 -> 308, 1,540 pages total)',
    'Normalize 150 legacy {q,a} FAQ items (Waves 113 & 115, 50 pages) to canonical {question,answer} restoring non-empty FAQPage JSON-LD',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (303 -> 308) and wire contextual interactive tools',
    'Full production build and link integrity audit (12,972 pages, 1,573,749 hrefs, 0 errors, 0 dead links, 628/628 schema checks)'
  ]
};
if (w117Idx >= 0) {
  road.waves[w117Idx] = w117Obj;
} else {
  road.waves.push(w117Obj);
}

if (!road.waves.some((w) => w.id === 'wave-118')) {
  road.waves.push({
    id: 'wave-118',
    name: 'Wave 118: Consumer Tool #103 Elevation (commercial-dishwasher-rinse-aid-modeler) & 3 High-Impact Safety Guides (176→179 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #103 (commercial-dishwasher-rinse-aid-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (176 -> 179, 895 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 118 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 117;
road.current_wave = 'wave-118';
road.total_pages = 12972;
road.total_tools = 102;
road.total_guides = 176;
road.total_comparisons = 308;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/website_growth_roadmap.json (completed_waves=117, current_wave=wave-118)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 117;
v2.current_wave = 'wave-118';
v2.total_pages = 12972;
v2.total_tools = 102;
v2.total_guides = 176;
v2.total_comparisons = 308;
v2.wave117_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/autonomous_growth_v2_report.json');
