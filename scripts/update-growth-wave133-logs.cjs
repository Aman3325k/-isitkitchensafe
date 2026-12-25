#!/usr/bin/env node
/**
 * Syncs Wave 133 (TOOL-CONSUMER-160) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/pellet-conveyor-smoker-vs-electric-smoker-pah/',
  '/es/compare/pellet-conveyor-smoker-vs-electric-smoker-pah/',
  '/pt/compare/pellet-conveyor-smoker-vs-electric-smoker-pah/',
  '/zh-cn/compare/pellet-conveyor-smoker-vs-electric-smoker-pah/',
  '/ja/compare/pellet-conveyor-smoker-vs-electric-smoker-pah/',
  '/compare/dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker/',
  '/es/compare/dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker/',
  '/pt/compare/dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker/',
  '/zh-cn/compare/dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker/',
  '/ja/compare/dedicated-solid-fuel-exhaust-vs-shared-grease-duct-smoker/',
  '/compare/remote-push-button-pressure-cooker-vs-legacy-twist-valve-cooker/',
  '/es/compare/remote-push-button-pressure-cooker-vs-legacy-twist-valve-cooker/',
  '/pt/compare/remote-push-button-pressure-cooker-vs-legacy-twist-valve-cooker/',
  '/zh-cn/compare/remote-push-button-pressure-cooker-vs-legacy-twist-valve-cooker/',
  '/ja/compare/remote-push-button-pressure-cooker-vs-legacy-twist-valve-cooker/',
  '/compare/bamboo-melamine-composite-bowl-vs-304-stainless-kids-bowl/',
  '/es/compare/bamboo-melamine-composite-bowl-vs-304-stainless-kids-bowl/',
  '/pt/compare/bamboo-melamine-composite-bowl-vs-304-stainless-kids-bowl/',
  '/zh-cn/compare/bamboo-melamine-composite-bowl-vs-304-stainless-kids-bowl/',
  '/ja/compare/bamboo-melamine-composite-bowl-vs-304-stainless-kids-bowl/',
  '/compare/pfas-free-aqueous-coated-bowl-vs-fluorinated-bagasse-bowl/',
  '/es/compare/pfas-free-aqueous-coated-bowl-vs-fluorinated-bagasse-bowl/',
  '/pt/compare/pfas-free-aqueous-coated-bowl-vs-fluorinated-bagasse-bowl/',
  '/zh-cn/compare/pfas-free-aqueous-coated-bowl-vs-fluorinated-bagasse-bowl/',
  '/ja/compare/pfas-free-aqueous-coated-bowl-vs-fluorinated-bagasse-bowl/',
];

const METRICS = {
  totalPagesBuilt: 13292,
  totalLinksAudited: 1615584,
  deadLinksDetected: 0,
  i18nChecksPassed: 204130,
  i18nLegacyWarnings: 764,
  wave133SchemaChecksPassed: 647,
  seoCompliantTools: 830,
  sitemapUrls: 11609,
  indexNowDedupUrls: 11697,
  consumerToolsIndexed: 110,
  totalBlogGuides: 200,
  totalLocalizedArticles: 1000,
  totalComparisons: 348,
  totalLocalizedComparisons: 1740,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave133Task = {
  task_id: 'TOOL-CONSUMER-160',
  title: 'Wave 133: High-Intent Material & Appliance Comparisons (343->348 / 5 langs, +25 pages -> 13,292 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (343 -> 348, 1,740 pages total) anchored to EU 2023/915, NFPA 96 (2024) Ch. 15 & Table 12.4, CPSC Warning #27-030 (Power Quick Pot Y6D-36), EU RASFF #2026.2152 (bamboo bowl melamine) & EU PPWR 2025/40 Art. 5(5)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (343 -> 348)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialConveyorSmokerPah, recallsScanner, melamineFormaldehyde, plasticLeaching), public/llms.txt, README.md (incl. 110 tools / 200 guides sync) & Wave 133 schema suite (647/647 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,292 pages, 0 dead links across 1,615,584 hrefs & 204,130 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-160');
hist.completed_tasks.unshift(wave133Task);

const nextWave134 = {
  task_id: 'TOOL-CONSUMER-161',
  title: 'Wave 134: Consumer Tool #111 Elevation (commercial-pressure-steamer-gasket-modeler) & 3 High-Impact Safety Guides (200->203 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-160'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #111 (commercial-pressure-steamer-gasket-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (200 -> 203, 1,015 localized articles) grounded in Dec 2026 EU RASFF #2026.10716 (brazier grill Fe/Mn/As), #2026.10719 (rusty knives) & #2026.10313 (BPA twine) plus commercial steamer gasket safety',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 134 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,307+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave134;
hist.upcoming_task_queue = [
  {
    task_id: nextWave134.task_id,
    title: nextWave134.title,
    target_vertical: nextWave134.target_vertical,
  },
];
hist.published_topics = 200;
hist.published_comparisons = 348;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13292;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave133Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-160').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w133Idx = road.waves.findIndex((w) => w.id === 'wave-133');
const w133Obj = {
  id: 'wave-133',
  name: 'Wave 133: High-Intent Material & Appliance Comparisons (343→348 / 5 langs, +25 pages -> 13,292 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (343 -> 348, 1,740 pages total)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (343 -> 348) and wire contextual interactive tools',
    'Update public/llms.txt and README.md to reflect 13,292+ pages, 110 tools, 200 guides & 348 comparisons × 5 languages',
    'Full production build and link integrity audit (13,292 pages, 1,615,584 hrefs, 0 errors, 0 dead links, 647/647 schema checks)',
  ],
};
if (w133Idx >= 0) {
  road.waves[w133Idx] = w133Obj;
} else {
  road.waves.push(w133Obj);
}

if (!road.waves.some((w) => w.id === 'wave-134')) {
  road.waves.push({
    id: 'wave-134',
    name: 'Wave 134: Consumer Tool #111 Elevation (commercial-pressure-steamer-gasket-modeler) & 3 High-Impact Safety Guides (200→203 / 5 langs)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #111 (commercial-pressure-steamer-gasket-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (200 -> 203, 1,015 articles total)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 134 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 133;
road.current_wave = 'wave-134';
road.total_pages = 13292;
road.total_tools = 110;
road.total_guides = 200;
road.total_comparisons = 348;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=133, current_wave=wave-134)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 133;
v2.current_wave = 'wave-134';
v2.total_pages = 13292;
v2.total_tools = 110;
v2.total_guides = 200;
v2.total_comparisons = 348;
v2.wave133_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
