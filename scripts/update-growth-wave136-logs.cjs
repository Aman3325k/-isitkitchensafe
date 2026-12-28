#!/usr/bin/env node
/**
 * Syncs Wave 136 (TOOL-CONSUMER-163) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-conveyor-toaster-modeler/',
  '/es/tools/commercial-conveyor-toaster-modeler/',
  '/pt/tools/commercial-conveyor-toaster-modeler/',
  '/zh-cn/tools/commercial-conveyor-toaster-modeler/',
  '/ja/tools/commercial-conveyor-toaster-modeler/',
  '/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/',
  '/es/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/',
  '/pt/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/',
  '/zh-cn/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/',
  '/ja/blog/commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide/',
  '/blog/eu-rasff-2026-10974-iron-migration-metal-food-contact-guide/',
  '/es/blog/eu-rasff-2026-10974-iron-migration-metal-food-contact-guide/',
  '/pt/blog/eu-rasff-2026-10974-iron-migration-metal-food-contact-guide/',
  '/zh-cn/blog/eu-rasff-2026-10974-iron-migration-metal-food-contact-guide/',
  '/ja/blog/eu-rasff-2026-10974-iron-migration-metal-food-contact-guide/',
  '/blog/granitestone-diamond-pro-cpsc-recall-26-377-refund-guide/',
  '/es/blog/granitestone-diamond-pro-cpsc-recall-26-377-refund-guide/',
  '/pt/blog/granitestone-diamond-pro-cpsc-recall-26-377-refund-guide/',
  '/zh-cn/blog/granitestone-diamond-pro-cpsc-recall-26-377-refund-guide/',
  '/ja/blog/granitestone-diamond-pro-cpsc-recall-26-377-refund-guide/',
];

const METRICS = {
  totalPagesBuilt: 13347,
  totalLinksAudited: 1622850,
  deadLinksDetected: 0,
  i18nChecksPassed: 204163,
  i18nLegacyWarnings: 764,
  wave136SchemaChecksPassed: 362,
  seoCompliantTools: 830,
  sitemapUrls: 11674,
  indexNowDedupUrls: 11762,
  indexNowPriorityConsumerUrls: 3677,
  consumerToolsIndexed: 112,
  totalBlogGuides: 206,
  totalLocalizedArticles: 1030,
  totalComparisons: 353,
  totalLocalizedComparisons: 1765,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_conveyor_toaster_modeler = 'deployed_indexed_v2';
}

const wave136Task = {
  task_id: 'TOOL-CONSUMER-163',
  title: 'Wave 136: Consumer Tool #112 Elevation (commercial-conveyor-toaster-modeler) & 3 High-Impact Safety Guides (203->206 / 5 langs, 1,030 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #112 (commercial-conveyor-toaster-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static BADGE_CLASSES, dataset.initialized guard, EU 2017/2158 Annex IV soft-bread benchmark bug fix (400 -> 50 µg/kg wheat / 100 µg/kg other soft bread), OSHA Cr(VI) PEL 5.0 / AL 2.5 µg/m³ & EPA IRIS RfC 0.008/0.1 µg/m³, 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (203 -> 206, 1,030 localized articles) grounded in EU 2017/2158 / OSHA 1910.1026 / NFPA 96, EU RASFF #2026.10974 (Dec 9, 2026: iron 143.9 vs 40 mg/kg across 10 markets + #2026.11025 BfR XXXVI / EU 2023/1442 cross-check) & CPSC Recall #26-377 (Granitestone Diamond Pro Blue Sauté Pans, UPC 0-80313-08131-6)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 136 schema suite (362/362 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,347 pages, 0 dead links across 1,622,850 hrefs & 204,163 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-163');
hist.completed_tasks.unshift(wave136Task);

const nextWave137 = {
  task_id: 'TOOL-CONSUMER-164',
  title: 'Wave 137: High-Intent Material & Appliance Comparisons (353->358 / 5 langs, +25 pages -> 13,372 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-163'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (353 -> 358, 1,790 pages total) anchored to commercial conveyor toaster emitters (bare NiCr vs. sheathed Calrod/quartz), EU 2017/2158 soft-bread acrylamide mitigation, EU RASFF #2026.10974 (decorative metals vs. 304/316L stainless), #2026.11025 (virgin vs. recycled pizza cartons / BfR XXXVI) & CPSC #26-377 (riveted vs. hollow screw-cap pan handles)',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (353 -> 358)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 137 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,372 pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave137;
hist.upcoming_task_queue = [
  {
    task_id: nextWave137.task_id,
    title: nextWave137.title,
    target_vertical: nextWave137.target_vertical,
  },
];
hist.published_topics = 206;
hist.published_comparisons = 353;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13347;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave136Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-163').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w136Idx = road.waves.findIndex((w) => w.id === 'wave-136');
const w136Obj = {
  id: 'wave-136',
  name: 'Wave 136: Consumer Tool #112 Elevation (commercial-conveyor-toaster-modeler) & 3 High-Impact Safety Guides (203→206 / 5 langs, 1,030 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #112 (commercial-conveyor-toaster-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, static BADGE_CLASSES, EU 2017/2158 soft-bread fix (400 -> 50 µg/kg wheat / 100 µg/kg other) & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (203 -> 206, 1,030 localized articles)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 136 schema suite (362/362 pass --dist)',
    'Full production build and link integrity audit (13,347 pages, 1,622,850 hrefs, 0 errors, 0 dead links)',
  ],
};
if (w136Idx >= 0) {
  road.waves[w136Idx] = w136Obj;
} else {
  road.waves.push(w136Obj);
}

if (!road.waves.some((w) => w.id === 'wave-137')) {
  road.waves.push({
    id: 'wave-137',
    name: 'Wave 137: High-Intent Material & Appliance Comparisons (353→358 / 5 langs, +25 pages -> 13,372 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (353 -> 358, 1,790 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (353 -> 358) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,372+ pages, 112 tools, 206 guides & 358 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 136;
road.current_wave = 'wave-137';
road.total_pages = 13347;
road.total_tools = 112;
road.total_guides = 206;
road.total_comparisons = 353;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=136, current_wave=wave-137)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 136;
v2.current_wave = 'wave-137';
v2.total_pages = 13347;
v2.total_tools = 112;
v2.total_guides = 206;
v2.total_comparisons = 353;
v2.wave136_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
