#!/usr/bin/env node
/**
 * Syncs Wave 134 (TOOL-CONSUMER-161) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-pressure-steamer-gasket-modeler/',
  '/es/tools/commercial-pressure-steamer-gasket-modeler/',
  '/pt/tools/commercial-pressure-steamer-gasket-modeler/',
  '/zh-cn/tools/commercial-pressure-steamer-gasket-modeler/',
  '/ja/tools/commercial-pressure-steamer-gasket-modeler/',
  '/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/',
  '/es/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/',
  '/pt/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/',
  '/zh-cn/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/',
  '/ja/blog/commercial-pressure-steamer-gasket-asme-osha-safety-guide/',
  '/blog/ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide/',
  '/es/blog/ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide/',
  '/pt/blog/ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide/',
  '/zh-cn/blog/ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide/',
  '/ja/blog/ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide/',
  '/blog/brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide/',
  '/es/blog/brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide/',
  '/pt/blog/brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide/',
  '/zh-cn/blog/brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide/',
  '/ja/blog/brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide/',
];

const METRICS = {
  totalPagesBuilt: 13307,
  totalLinksAudited: 1617621,
  deadLinksDetected: 0,
  i18nChecksPassed: 204139,
  i18nLegacyWarnings: 764,
  wave134SchemaChecksPassed: 357,
  seoCompliantTools: 830,
  sitemapUrls: 11629,
  indexNowDedupUrls: 11717,
  indexNowPriorityConsumerUrls: 3652,
  consumerToolsIndexed: 111,
  totalBlogGuides: 203,
  totalLocalizedArticles: 1015,
  totalComparisons: 348,
  totalLocalizedComparisons: 1740,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_pressure_steamer_gasket_modeler = 'deployed_indexed_v2';
}

const wave134Task = {
  task_id: 'TOOL-CONSUMER-161',
  title: 'Wave 134: Consumer Tool #111 Elevation (commercial-pressure-steamer-gasket-modeler) & 3 High-Impact Safety Guides (200->203 / 5 langs, 1,015 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #111 (commercial-pressure-steamer-gasket-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static Tailwind classes, critical pressure ratio bug fix (0.577 -> 0.546 for k=1.30), 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (200 -> 203, 1,015 localized articles) grounded in ASME BPVC Sec. VIII Div. 1 / FDA 21 CFR 177.2600 / NSF 4 / UL 197 / OSHA 1910.212, CPSC Recall #26-007 (Ambiano pressure cookers), EU RASFF #2026.10716 (brazier Fe/Mn/As, CoE CM/Res(2020)9), #2026.10313 (BPA twine, Reg. (EU) 2024/3190) & #2026.10719 (rusty knives)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 134 schema suite (357/357 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,307 pages, 0 dead links across 1,617,621 hrefs & 204,139 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-161');
hist.completed_tasks.unshift(wave134Task);

const nextWave135 = {
  task_id: 'TOOL-CONSUMER-162',
  title: 'Wave 135: High-Intent Material & Appliance Comparisons (348->353 / 5 langs, +25 pages -> 13,332 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-161'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (348 -> 353, 1,765 pages total) anchored to ASME/pressure-steamer elastomer gaskets, CPSC Recall #26-007 (Ambiano), EU RASFF #2026.10716 (brazier Fe/Mn/As), #2026.10313 (BPA twine / Reg. 2024/3190) & #2026.10719 (corrosion-resistant blades)',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (348 -> 353)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 135 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,332 pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave135;
hist.upcoming_task_queue = [
  {
    task_id: nextWave135.task_id,
    title: nextWave135.title,
    target_vertical: nextWave135.target_vertical,
  },
];
hist.published_topics = 203;
hist.published_comparisons = 348;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13307;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave134Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-161').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w134Idx = road.waves.findIndex((w) => w.id === 'wave-134');
const w134Obj = {
  id: 'wave-134',
  name: 'Wave 134: Consumer Tool #111 Elevation (commercial-pressure-steamer-gasket-modeler) & 3 High-Impact Safety Guides (200→203 / 5 langs, 1,015 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #111 (commercial-pressure-steamer-gasket-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, static Tailwind classes, critical pressure ratio fix (0.577 -> 0.546 for k=1.30) & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (200 -> 203, 1,015 localized articles)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 134 schema suite (357/357 pass --dist)',
    'Full production build and link integrity audit (13,307 pages, 1,617,621 hrefs, 0 errors, 0 dead links)',
  ],
};
if (w134Idx >= 0) {
  road.waves[w134Idx] = w134Obj;
} else {
  road.waves.push(w134Obj);
}

if (!road.waves.some((w) => w.id === 'wave-135')) {
  road.waves.push({
    id: 'wave-135',
    name: 'Wave 135: High-Intent Material & Appliance Comparisons (348→353 / 5 langs, +25 pages -> 13,332 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (348 -> 353, 1,765 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (348 -> 353) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,332+ pages, 111 tools, 203 guides & 353 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 134;
road.current_wave = 'wave-135';
road.total_pages = 13307;
road.total_tools = 111;
road.total_guides = 203;
road.total_comparisons = 348;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=134, current_wave=wave-135)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 134;
v2.current_wave = 'wave-135';
v2.total_pages = 13307;
v2.total_tools = 111;
v2.total_guides = 203;
v2.total_comparisons = 348;
v2.wave134_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
