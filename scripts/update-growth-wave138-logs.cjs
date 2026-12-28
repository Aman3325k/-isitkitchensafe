#!/usr/bin/env node
/**
 * Syncs Wave 138 (TOOL-CONSUMER-165) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-cold-plasma-decontamination-modeler/',
  '/es/tools/commercial-cold-plasma-decontamination-modeler/',
  '/pt/tools/commercial-cold-plasma-decontamination-modeler/',
  '/zh-cn/tools/commercial-cold-plasma-decontamination-modeler/',
  '/ja/tools/commercial-cold-plasma-decontamination-modeler/',
  '/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/',
  '/es/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/',
  '/pt/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/',
  '/zh-cn/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/',
  '/ja/blog/commercial-cold-plasma-ozone-no2-fda-osha-safety-guide/',
  '/blog/eu-rasff-2026-10791-dinner-plate-lead-migration-guide/',
  '/es/blog/eu-rasff-2026-10791-dinner-plate-lead-migration-guide/',
  '/pt/blog/eu-rasff-2026-10791-dinner-plate-lead-migration-guide/',
  '/zh-cn/blog/eu-rasff-2026-10791-dinner-plate-lead-migration-guide/',
  '/ja/blog/eu-rasff-2026-10791-dinner-plate-lead-migration-guide/',
  '/blog/quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide/',
  '/es/blog/quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide/',
  '/pt/blog/quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide/',
  '/zh-cn/blog/quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide/',
  '/ja/blog/quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide/',
];

const METRICS = {
  totalPagesBuilt: 13387,
  totalLinksAudited: 1628061,
  deadLinksDetected: 0,
  i18nChecksPassed: 204187,
  i18nLegacyWarnings: 764,
  wave138SchemaChecksPassed: 315,
  seoCompliantTools: 835,
  sitemapUrls: 11719,
  indexNowDedupUrls: 11807,
  indexNowPriorityConsumerUrls: 3702,
  consumerToolsIndexed: 113,
  totalBlogGuides: 209,
  totalLocalizedArticles: 1045,
  totalComparisons: 358,
  totalLocalizedComparisons: 1790,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_cold_plasma_decontamination_modeler = 'deployed_indexed_v2';
}

const wave138Task = {
  task_id: 'TOOL-CONSUMER-165',
  title: 'Wave 138: Consumer Tool #113 Elevation (commercial-cold-plasma-decontamination-modeler) & 3 High-Impact Safety Guides (206->209 / 5 langs, 1,045 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #113 (commercial-cold-plasma-decontamination-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static BADGE_CLASSES, dataset.initialized guard, voltage slider max fix (95 -> 100 kV for arc preset), FDA 21 CFR 173.368 secondary direct food additive fix, OSHA 0.1 ppm 8-hr TWA ozone & NIOSH 1.0 ppm STEL NO2, removal of misattributed EFSA 7958 citation (replaced with Regulation (EU) 2015/2283), 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (206 -> 209, 1,045 localized articles) grounded in FDA 21 CFR 173.368 / OSHA 1910.1000 / NIOSH / EU 2015/2283, EU RASFF #2026.10791 (Dec 4, 2026 Poland: dinner plate lead 3.44 vs 0.8 mg/dm² EU 84/500/EEC across 5 markets + FDA CPG 7117.07) & CPSC Recall #27-121 (Dec 10, 2026 Quince electric stainless-steel salt & pepper mills, ~9,235 units, 18 overheating reports)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 138 schema suite (315/315 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,387 pages, 0 dead links across 1,628,061 hrefs & 204,187 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-165');
hist.completed_tasks.unshift(wave138Task);

const nextWave139 = {
  task_id: 'TOOL-CONSUMER-166',
  title: 'Wave 139: High-Intent Material & Appliance Comparisons (358->363 / 5 langs, +25 pages -> 13,412 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-165'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (358 -> 363, 1,815 pages total) anchored to cold plasma vs. thermal/UV-C sanitation, PET/LDPE vs. thin LDPE dielectric barriers, lead-free vitrified porcelain vs. glazed ceramic dinner plates (RASFF #2026.10791), manual ceramic-burr vs. battery-powered salt/pepper mills (CPSC #27-121) & high-O2 vs. nitrogen-enriched MAP',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (358 -> 363)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 139 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,412 pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave139;
hist.upcoming_task_queue = [
  {
    task_id: nextWave139.task_id,
    title: nextWave139.title,
    target_vertical: nextWave139.target_vertical,
  },
];
hist.published_topics = 209;
hist.published_comparisons = 358;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13387;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave138Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-165').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w138Idx = road.waves.findIndex((w) => w.id === 'wave-138');
const w138Obj = {
  id: 'wave-138',
  name: 'Wave 138: Consumer Tool #113 Elevation (commercial-cold-plasma-decontamination-modeler) & 3 High-Impact Safety Guides (206→209 / 5 langs, 1,045 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #113 (commercial-cold-plasma-decontamination-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, static BADGE_CLASSES, voltage slider fix (95→100 kV), FDA 21 CFR 173.368 / OSHA 0.1 ppm TWA / NIOSH 1.0 ppm STEL / EU 2015/2283 fixes & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (206 -> 209, 1,045 localized articles)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 138 schema suite (315/315 pass --dist)',
    'Full production build and link integrity audit (13,387 pages, 1,628,061 hrefs, 0 errors, 0 dead links)',
  ],
};
if (w138Idx >= 0) {
  road.waves[w138Idx] = w138Obj;
} else {
  road.waves.push(w138Obj);
}

if (!road.waves.some((w) => w.id === 'wave-139')) {
  road.waves.push({
    id: 'wave-139',
    name: 'Wave 139: High-Intent Material & Appliance Comparisons (358→363 / 5 langs, +25 pages -> 13,412 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (358 -> 363, 1,815 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (358 -> 363) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,412+ pages, 113 tools, 209 guides & 363 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 138;
road.current_wave = 'wave-139';
road.total_pages = 13387;
road.total_tools = 113;
road.total_guides = 209;
road.total_comparisons = 358;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=138, current_wave=wave-139)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 138;
v2.current_wave = 'wave-139';
v2.total_pages = 13387;
v2.total_tools = 113;
v2.total_guides = 209;
v2.total_comparisons = 358;
v2.wave138_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
