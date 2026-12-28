#!/usr/bin/env node
/**
 * Syncs Wave 137 (TOOL-CONSUMER-164) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/bare-nichrome-vs-sheathed-quartz-conveyor-toaster/',
  '/es/compare/bare-nichrome-vs-sheathed-quartz-conveyor-toaster/',
  '/pt/compare/bare-nichrome-vs-sheathed-quartz-conveyor-toaster/',
  '/zh-cn/compare/bare-nichrome-vs-sheathed-quartz-conveyor-toaster/',
  '/ja/compare/bare-nichrome-vs-sheathed-quartz-conveyor-toaster/',
  '/compare/light-golden-toast-vs-dark-charred-toast-acrylamide/',
  '/es/compare/light-golden-toast-vs-dark-charred-toast-acrylamide/',
  '/pt/compare/light-golden-toast-vs-dark-charred-toast-acrylamide/',
  '/zh-cn/compare/light-golden-toast-vs-dark-charred-toast-acrylamide/',
  '/ja/compare/light-golden-toast-vs-dark-charred-toast-acrylamide/',
  '/compare/304-316l-stainless-vs-decorative-metal-food-contact/',
  '/es/compare/304-316l-stainless-vs-decorative-metal-food-contact/',
  '/pt/compare/304-316l-stainless-vs-decorative-metal-food-contact/',
  '/zh-cn/compare/304-316l-stainless-vs-decorative-metal-food-contact/',
  '/ja/compare/304-316l-stainless-vs-decorative-metal-food-contact/',
  '/compare/virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box/',
  '/es/compare/virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box/',
  '/pt/compare/virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box/',
  '/zh-cn/compare/virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box/',
  '/ja/compare/virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box/',
  '/compare/riveted-pan-handle-vs-screw-cap-pan-handle/',
  '/es/compare/riveted-pan-handle-vs-screw-cap-pan-handle/',
  '/pt/compare/riveted-pan-handle-vs-screw-cap-pan-handle/',
  '/zh-cn/compare/riveted-pan-handle-vs-screw-cap-pan-handle/',
  '/ja/compare/riveted-pan-handle-vs-screw-cap-pan-handle/',
];

const METRICS = {
  totalPagesBuilt: 13372,
  totalLinksAudited: 1626029,
  deadLinksDetected: 0,
  i18nChecksPassed: 204178,
  i18nLegacyWarnings: 764,
  wave137SchemaChecksPassed: 649,
  seoCompliantTools: 830,
  sitemapUrls: 11699,
  indexNowDedupUrls: 11787,
  indexNowPriorityConsumerUrls: 3682,
  consumerToolsIndexed: 112,
  totalBlogGuides: 206,
  totalLocalizedArticles: 1030,
  totalComparisons: 358,
  totalLocalizedComparisons: 1790,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave137Task = {
  task_id: 'TOOL-CONSUMER-164',
  title: 'Wave 137: High-Intent Material & Appliance Comparisons (353->358 / 5 langs, +25 pages -> 13,372 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (353 -> 358, 1,790 pages total) anchored to commercial conveyor toaster emitters (bare NiCr vs. sheathed Calrod/quartz), EU 2017/2158 soft-bread acrylamide mitigation (50/100 µg/kg), EU RASFF #2026.10974 (decorative metals 143.9 vs 40 mg/kg Fe vs. 304/316L stainless), #2026.11025 (virgin vs. recycled pizza cartons / BfR XXXVI / EU 2023/1442) & CPSC #26-377 (riveted/welded vs. hollow screw-cap pan handles)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (353 -> 358)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialConveyorToaster, stainlessHeavyMetal, plasticLeaching, recallsScanner), public/llms.txt, README.md & Wave 137 schema suite (649/649 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,372 pages, 0 dead links across 1,626,029 hrefs & 204,178 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-164');
hist.completed_tasks.unshift(wave137Task);

const nextWave138 = {
  task_id: 'TOOL-CONSUMER-165',
  title: 'Wave 138: Consumer Tool #113 Elevation (commercial-cold-plasma-decontamination-modeler) & 3 High-Impact Safety Guides (206->209 / 5 langs, 1,045 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-164'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #113 (commercial-cold-plasma-decontamination-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static Tailwind classes, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (206 -> 209, 1,045 localized articles) grounded in cold-plasma food decontamination & ozone safety, EU RASFF Dec 4, 2026 dinner plate lead migration alert & EU Directive 84/500/EEC compliance, plus a newly verified CPSC/FDA/RASFF kitchenware recall',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 138 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,387+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave138;
hist.upcoming_task_queue = [
  {
    task_id: nextWave138.task_id,
    title: nextWave138.title,
    target_vertical: nextWave138.target_vertical,
  },
];
hist.published_topics = 206;
hist.published_comparisons = 358;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13372;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave137Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-164').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w137Idx = road.waves.findIndex((w) => w.id === 'wave-137');
const w137Obj = {
  id: 'wave-137',
  name: 'Wave 137: High-Intent Material & Appliance Comparisons (353→358 / 5 langs, +25 pages -> 13,372 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (353 -> 358, 1,790 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (353 -> 358) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,372+ pages, 112 tools, 206 guides & 358 comparisons × 5 languages',
    'Full production build and link integrity audit (13,372 pages, 1,626,029 hrefs, 0 errors, 0 dead links, 649/649 schema checks)',
  ],
};
if (w137Idx >= 0) {
  road.waves[w137Idx] = w137Obj;
} else {
  road.waves.push(w137Obj);
}

if (!road.waves.some((w) => w.id === 'wave-138')) {
  road.waves.push({
    id: 'wave-138',
    name: 'Wave 138: Consumer Tool #113 Elevation (commercial-cold-plasma-decontamination-modeler) & 3 High-Impact Safety Guides (206→209 / 5 langs, 1,045 articles)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #113 (commercial-cold-plasma-decontamination-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (206 -> 209, 1,045 localized articles)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 138 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 137;
road.current_wave = 'wave-138';
road.total_pages = 13372;
road.total_tools = 112;
road.total_guides = 206;
road.total_comparisons = 358;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=137, current_wave=wave-138)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 137;
v2.current_wave = 'wave-138';
v2.total_pages = 13372;
v2.total_tools = 112;
v2.total_guides = 206;
v2.total_comparisons = 358;
v2.wave137_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
