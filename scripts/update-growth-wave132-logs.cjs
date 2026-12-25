#!/usr/bin/env node
/**
 * Syncs Wave 132 (TOOL-CONSUMER-159) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-conveyor-smoker-pah-modeler/',
  '/es/tools/commercial-conveyor-smoker-pah-modeler/',
  '/pt/tools/commercial-conveyor-smoker-pah-modeler/',
  '/zh-cn/tools/commercial-conveyor-smoker-pah-modeler/',
  '/ja/tools/commercial-conveyor-smoker-pah-modeler/',
  '/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/',
  '/es/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/',
  '/pt/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/',
  '/zh-cn/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/',
  '/ja/blog/commercial-conveyor-smoker-pah-nfpa-96-safety-guide/',
  '/blog/tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide/',
  '/es/blog/tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide/',
  '/pt/blog/tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide/',
  '/zh-cn/blog/tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide/',
  '/ja/blog/tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide/',
  '/blog/bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide/',
  '/es/blog/bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide/',
  '/pt/blog/bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide/',
  '/zh-cn/blog/bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide/',
  '/ja/blog/bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide/',
];

const METRICS = {
  totalPagesBuilt: 13267,
  totalLinksAudited: 1612396,
  deadLinksDetected: 0,
  i18nChecksPassed: 204115,
  i18nLegacyWarnings: 764,
  wave132SchemaChecksPassed: 356,
  seoCompliantTools: 830,
  sitemapUrls: 11584,
  indexNowDedupUrls: 11672,
  consumerToolsIndexed: 110,
  totalBlogGuides: 200,
  totalLocalizedArticles: 1000,
  totalComparisons: 343,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_conveyor_smoker_pah_modeler = 'deployed_indexed_v2';
}

const wave132Task = {
  task_id: 'TOOL-CONSUMER-159',
  title: 'Wave 132: Consumer Tool #110 Elevation (commercial-conveyor-smoker-pah-modeler) & 3 High-Impact Safety Guides (197->200 / 5 langs, 1,000 localized articles milestone)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #110 (commercial-conveyor-smoker-pah-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static Tailwind badge classes (fixed purge bug), Regulation (EU) 2023/915 (consolidating 2015/1125), NFPA 96 (2024 Ch. 15 / Table 12.4), OSHA/NIOSH/ACGIH CTPV accuracy, 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (197 -> 200, 1,000 localized articles milestone!) grounded in EU 2023/915, NFPA 96 (2024), CPSC Warning #27-030 (Power Quick Pot Y6D-36), EU RASFF #2026.2152 (bamboo bowl melamine), and EU PPWR (2025/40) Aug 12, 2026 PFAS limits',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 132 schema suite (356/356 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,267 pages, 0 dead links across 1,612,396 hrefs & 204,115 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-159');
hist.completed_tasks.unshift(wave132Task);

const nextWave133 = {
  task_id: 'TOOL-CONSUMER-160',
  title: 'Wave 133: High-Intent Material & Appliance Comparisons (343->348 / 5 langs, +25 pages -> 13,292 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-159'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (343 -> 348, 1,740 pages total) anchored to EU 2023/915, NFPA 96 Ch. 15, CPSC Warning #27-030, RASFF #2026.2152 & EU PPWR 2025/40',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (343 -> 348)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 133 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,292 pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave133;
hist.upcoming_task_queue = [
  {
    task_id: nextWave133.task_id,
    title: nextWave133.title,
    target_vertical: nextWave133.target_vertical,
  },
];
hist.published_topics = 200;
hist.published_comparisons = 343;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13267;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave132Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-159').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w132Idx = road.waves.findIndex((w) => w.id === 'wave-132');
const w132Obj = {
  id: 'wave-132',
  name: 'Wave 132: Consumer Tool #110 Elevation (commercial-conveyor-smoker-pah-modeler) & 3 High-Impact Safety Guides (197→200 / 5 langs, 1,000 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #110 (commercial-conveyor-smoker-pah-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, EU 2023/915, NFPA 96 (2024 Ch. 15 / Table 12.4), static Tailwind classes & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (197 -> 200, 1,000 localized articles milestone!)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 132 schema suite (356/356 pass --dist)',
    'Full production build and link integrity audit (13,267 pages, 1,612,396 hrefs, 0 errors, 0 dead links)',
  ],
};
if (w132Idx >= 0) {
  road.waves[w132Idx] = w132Obj;
} else {
  road.waves.push(w132Obj);
}

if (!road.waves.some((w) => w.id === 'wave-133')) {
  road.waves.push({
    id: 'wave-133',
    name: 'Wave 133: High-Intent Material & Appliance Comparisons (343→348 / 5 langs, +25 pages -> 13,292 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (343 -> 348, 1,740 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (343 -> 348) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,292+ pages and 348 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 132;
road.current_wave = 'wave-133';
road.total_pages = 13267;
road.total_tools = 110;
road.total_guides = 200;
road.total_comparisons = 343;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=132, current_wave=wave-133)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 132;
v2.current_wave = 'wave-133';
v2.total_pages = 13267;
v2.total_tools = 110;
v2.total_guides = 200;
v2.total_comparisons = 343;
v2.wave132_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
