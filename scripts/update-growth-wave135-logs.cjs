#!/usr/bin/env node
/**
 * Syncs Wave 135 (TOOL-CONSUMER-162) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/epdm-vs-silicone-pressure-steamer-gasket/',
  '/es/compare/epdm-vs-silicone-pressure-steamer-gasket/',
  '/pt/compare/epdm-vs-silicone-pressure-steamer-gasket/',
  '/zh-cn/compare/epdm-vs-silicone-pressure-steamer-gasket/',
  '/ja/compare/epdm-vs-silicone-pressure-steamer-gasket/',
  '/compare/positive-lock-electric-pressure-cooker-vs-unsecured-lid-cooker/',
  '/es/compare/positive-lock-electric-pressure-cooker-vs-unsecured-lid-cooker/',
  '/pt/compare/positive-lock-electric-pressure-cooker-vs-unsecured-lid-cooker/',
  '/zh-cn/compare/positive-lock-electric-pressure-cooker-vs-unsecured-lid-cooker/',
  '/ja/compare/positive-lock-electric-pressure-cooker-vs-unsecured-lid-cooker/',
  '/compare/304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier/',
  '/es/compare/304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier/',
  '/pt/compare/304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier/',
  '/zh-cn/compare/304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier/',
  '/ja/compare/304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier/',
  '/compare/unbleached-cotton-butchers-twine-vs-polyester-cooking-twine/',
  '/es/compare/unbleached-cotton-butchers-twine-vs-polyester-cooking-twine/',
  '/pt/compare/unbleached-cotton-butchers-twine-vs-polyester-cooking-twine/',
  '/zh-cn/compare/unbleached-cotton-butchers-twine-vs-polyester-cooking-twine/',
  '/ja/compare/unbleached-cotton-butchers-twine-vs-polyester-cooking-twine/',
  '/compare/420-stainless-knife-vs-rust-prone-carbon-steel-knife/',
  '/es/compare/420-stainless-knife-vs-rust-prone-carbon-steel-knife/',
  '/pt/compare/420-stainless-knife-vs-rust-prone-carbon-steel-knife/',
  '/zh-cn/compare/420-stainless-knife-vs-rust-prone-carbon-steel-knife/',
  '/ja/compare/420-stainless-knife-vs-rust-prone-carbon-steel-knife/',
];

const METRICS = {
  totalPagesBuilt: 13332,
  totalLinksAudited: 1620817,
  deadLinksDetected: 0,
  i18nChecksPassed: 204154,
  i18nLegacyWarnings: 764,
  wave135SchemaChecksPassed: 649,
  seoCompliantTools: 830,
  sitemapUrls: 11654,
  indexNowDedupUrls: 11742,
  indexNowPriorityConsumerUrls: 3657,
  consumerToolsIndexed: 111,
  totalBlogGuides: 203,
  totalLocalizedArticles: 1015,
  totalComparisons: 353,
  totalLocalizedComparisons: 1765,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave135Task = {
  task_id: 'TOOL-CONSUMER-162',
  title: 'Wave 135: High-Intent Material & Appliance Comparisons (348->353 / 5 langs, +25 pages -> 13,332 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (348 -> 353, 1,765 pages total) anchored to ASME/pressure-steamer elastomer gaskets (k=1.30, ratio 0.546), CPSC Recall #26-007 (Ambiano), EU RASFF #2026.10716 (brazier Fe/Mn/As), #2026.10313 (BPA twine / Reg. 2024/3190 & 2026/250) & #2026.10719 (corrosion-resistant blades)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (348 -> 353)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialPressureSteamerGasket, recallsScanner, stainlessHeavyMetal, plasticLeaching, knifeCare), public/llms.txt, README.md & Wave 135 schema suite (649/649 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,332 pages, 0 dead links across 1,620,817 hrefs & 204,154 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-162');
hist.completed_tasks.unshift(wave135Task);

const nextWave136 = {
  task_id: 'TOOL-CONSUMER-163',
  title: 'Wave 136: Consumer Tool #112 Elevation (commercial-conveyor-toaster-modeler) & 3 High-Impact Safety Guides (203->206 / 5 langs, 1,030 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-162'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #112 (commercial-conveyor-toaster-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static Tailwind classes, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (203 -> 206, 1,030 localized articles) grounded in commercial conveyor toaster safety, EU RASFF #2026.11025 (Dec 10, 2026: pizza boxes lead + DBP/DEHP/DIBP phthalates), EU RASFF #2026.10974 (Dec 9, 2026: iron migration) & CPSC Granitestone Diamond Pro Blue Sauté Pan recall (Apr 2026)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 136 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,347+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave136;
hist.upcoming_task_queue = [
  {
    task_id: nextWave136.task_id,
    title: nextWave136.title,
    target_vertical: nextWave136.target_vertical,
  },
];
hist.published_topics = 203;
hist.published_comparisons = 353;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13332;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave135Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-162').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w135Idx = road.waves.findIndex((w) => w.id === 'wave-135');
const w135Obj = {
  id: 'wave-135',
  name: 'Wave 135: High-Intent Material & Appliance Comparisons (348→353 / 5 langs, +25 pages -> 13,332 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (348 -> 353, 1,765 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (348 -> 353) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,332+ pages, 111 tools, 203 guides & 353 comparisons × 5 languages',
    'Full production build and link integrity audit (13,332 pages, 1,620,817 hrefs, 0 errors, 0 dead links, 649/649 schema checks)',
  ],
};
if (w135Idx >= 0) {
  road.waves[w135Idx] = w135Obj;
} else {
  road.waves.push(w135Obj);
}

if (!road.waves.some((w) => w.id === 'wave-136')) {
  road.waves.push({
    id: 'wave-136',
    name: 'Wave 136: Consumer Tool #112 Elevation (commercial-conveyor-toaster-modeler) & 3 High-Impact Safety Guides (203→206 / 5 langs, 1,030 articles)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #112 (commercial-conveyor-toaster-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (203 -> 206, 1,030 localized articles)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 136 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 135;
road.current_wave = 'wave-136';
road.total_pages = 13332;
road.total_tools = 111;
road.total_guides = 203;
road.total_comparisons = 353;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=135, current_wave=wave-136)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 135;
v2.current_wave = 'wave-136';
v2.total_pages = 13332;
v2.total_tools = 111;
v2.total_guides = 203;
v2.total_comparisons = 353;
v2.wave135_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
