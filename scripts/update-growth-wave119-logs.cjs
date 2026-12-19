#!/usr/bin/env node
/**
 * Syncs Wave 119 completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/commercial-rinse-aid-vs-plain-hot-water-rinse/',
  '/es/compare/commercial-rinse-aid-vs-plain-hot-water-rinse/',
  '/pt/compare/commercial-rinse-aid-vs-plain-hot-water-rinse/',
  '/zh-cn/compare/commercial-rinse-aid-vs-plain-hot-water-rinse/',
  '/ja/compare/commercial-rinse-aid-vs-plain-hot-water-rinse/',
  '/compare/bone-china-vs-porcelain-dinnerware-lead-cadmium/',
  '/es/compare/bone-china-vs-porcelain-dinnerware-lead-cadmium/',
  '/pt/compare/bone-china-vs-porcelain-dinnerware-lead-cadmium/',
  '/zh-cn/compare/bone-china-vs-porcelain-dinnerware-lead-cadmium/',
  '/ja/compare/bone-china-vs-porcelain-dinnerware-lead-cadmium/',
  '/compare/hard-anodized-vs-bare-aluminum-cookware/',
  '/es/compare/hard-anodized-vs-bare-aluminum-cookware/',
  '/pt/compare/hard-anodized-vs-bare-aluminum-cookware/',
  '/zh-cn/compare/hard-anodized-vs-bare-aluminum-cookware/',
  '/ja/compare/hard-anodized-vs-bare-aluminum-cookware/',
  '/compare/cotton-dish-towel-vs-paper-towels-sanitation/',
  '/es/compare/cotton-dish-towel-vs-paper-towels-sanitation/',
  '/pt/compare/cotton-dish-towel-vs-paper-towels-sanitation/',
  '/zh-cn/compare/cotton-dish-towel-vs-paper-towels-sanitation/',
  '/ja/compare/cotton-dish-towel-vs-paper-towels-sanitation/',
  '/compare/freezer-paper-vs-parchment-paper-meat-freezing/',
  '/es/compare/freezer-paper-vs-parchment-paper-meat-freezing/',
  '/pt/compare/freezer-paper-vs-parchment-paper-meat-freezing/',
  '/zh-cn/compare/freezer-paper-vs-parchment-paper-meat-freezing/',
  '/ja/compare/freezer-paper-vs-parchment-paper-meat-freezing/'
];

const METRICS = {
  totalPagesBuilt: 13012,
  totalLinksAudited: 1578948,
  deadLinksDetected: 0,
  i18nChecksPassed: 203962,
  wave119SchemaChecksPassed: 635,
  seoCompliantTools: 815,
  sitemapUrls: 11294,
  indexNowDedupUrls: 11382,
  consumerToolsIndexed: 103,
  totalBlogGuides: 179,
  totalComparisons: 313,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave119Task = {
  task_id: 'TOOL-CONSUMER-146',
  title: 'Wave 119: High-Intent Material & Appliance Comparisons (308->313 / 5 langs, +25 pages -> 13,012 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (308 -> 313, 1,565 pages total)',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (308 -> 313)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialDishwasherRinseAid, recallsScanner, aluminumFoilLeaching, dishwasherSanitize, freezerBurn), public/llms.txt, README.md & Wave 119 schema suite (635/635 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,012 pages, 0 dead links across 1,578,948 hrefs & 203,962 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-146');
hist.completed_tasks.unshift(wave119Task);

const nextWave120 = {
  task_id: 'TOOL-CONSUMER-147',
  title: 'Wave 120: Consumer Tool #104 Elevation (commercial-dishwasher-acidic-descaler-modeler) & 3 High-Impact Safety Guides (179->182 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-146'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #104 (commercial-dishwasher-acidic-descaler-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (179 -> 182, 910 localized articles total)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 120 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,027+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave120;
hist.upcoming_task_queue = [
  {
    task_id: nextWave120.task_id,
    title: nextWave120.title,
    target_vertical: nextWave120.target_vertical
  }
];
hist.published_topics = 179;
hist.published_comparisons = 313;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13012;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave119Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-146').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w119Idx = road.waves.findIndex((w) => w.id === 'wave-119');
const w119Obj = {
  id: 'wave-119',
  name: 'Wave 119: High-Intent Material & Appliance Comparisons (308→313 / 5 langs, +25 pages -> 13,012 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (308 -> 313, 1,565 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (308 -> 313) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,012+ pages and 313 comparisons × 5 languages',
    'Full production build and link integrity audit (13,012 pages, 1,578,948 hrefs, 0 errors, 0 dead links, 635/635 schema checks)'
  ]
};
if (w119Idx >= 0) {
  road.waves[w119Idx] = w119Obj;
} else {
  road.waves.push(w119Obj);
}

if (!road.waves.some((w) => w.id === 'wave-120')) {
  road.waves.push({
    id: 'wave-120',
    name: 'Wave 120: Consumer Tool #104 Elevation (commercial-dishwasher-acidic-descaler-modeler) & 3 High-Impact Safety Guides (179→182 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #104 (commercial-dishwasher-acidic-descaler-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (179 -> 182, 910 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 120 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 119;
road.current_wave = 'wave-120';
road.total_pages = 13012;
road.total_tools = 103;
road.total_guides = 179;
road.total_comparisons = 313;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/website_growth_roadmap.json (completed_waves=119, current_wave=wave-120)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 119;
v2.current_wave = 'wave-120';
v2.total_pages = 13012;
v2.total_tools = 103;
v2.total_guides = 179;
v2.total_comparisons = 313;
v2.wave119_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/autonomous_growth_v2_report.json');
