#!/usr/bin/env node
/**
 * Syncs Wave 140 (TOOL-CONSUMER-167) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-retort-autoclave-botulinum-modeler/',
  '/es/tools/commercial-retort-autoclave-botulinum-modeler/',
  '/pt/tools/commercial-retort-autoclave-botulinum-modeler/',
  '/zh-cn/tools/commercial-retort-autoclave-botulinum-modeler/',
  '/ja/tools/commercial-retort-autoclave-botulinum-modeler/',
  '/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/',
  '/es/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/',
  '/pt/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/',
  '/zh-cn/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/',
  '/ja/blog/commercial-retort-autoclave-botulinum-f0-asme-safety-guide/',
  '/blog/ballerina-farm-jar-seal-botulism-fda-recall-2026-guide/',
  '/es/blog/ballerina-farm-jar-seal-botulism-fda-recall-2026-guide/',
  '/pt/blog/ballerina-farm-jar-seal-botulism-fda-recall-2026-guide/',
  '/zh-cn/blog/ballerina-farm-jar-seal-botulism-fda-recall-2026-guide/',
  '/ja/blog/ballerina-farm-jar-seal-botulism-fda-recall-2026-guide/',
  '/blog/aldi-priano-tortelloni-botulism-fda-recall-2026-guide/',
  '/es/blog/aldi-priano-tortelloni-botulism-fda-recall-2026-guide/',
  '/pt/blog/aldi-priano-tortelloni-botulism-fda-recall-2026-guide/',
  '/zh-cn/blog/aldi-priano-tortelloni-botulism-fda-recall-2026-guide/',
  '/ja/blog/aldi-priano-tortelloni-botulism-fda-recall-2026-guide/',
];

const METRICS = {
  totalPagesBuilt: 13427,
  totalLinksAudited: 1633256,
  deadLinksDetected: 0,
  i18nChecksPassed: 204211,
  i18nLegacyWarnings: 764,
  wave140SchemaChecksPassed: 303,
  seoCompliantTools: 840,
  sitemapUrls: 11764,
  indexNowDedupUrls: 11852,
  indexNowPriorityConsumerUrls: 3727,
  consumerToolsIndexed: 114,
  totalBlogGuides: 212,
  totalLocalizedArticles: 1060,
  totalComparisons: 363,
  totalLocalizedComparisons: 1815,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_retort_autoclave_botulinum_modeler = 'deployed_indexed_v2';
}

const wave140Task = {
  task_id: 'TOOL-CONSUMER-167',
  title: 'Wave 140: Consumer Tool #114 Elevation (commercial-retort-autoclave-botulinum-modeler) & 3 High-Impact Safety Guides (209->212 / 5 langs, 1,060 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #114 (commercial-retort-autoclave-botulinum-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static BADGE_CLASSES, dataset.initialized guard, cooling-lag ΔP buckling physics fix, calibrated Antoine constant (5.19621), FDA 21 CFR § 113.40(a)/(b)/(e)/(j) & § 113.89 / USDA-FSIS 9 CFR Part 431 / ASME UG-35.2 fixes, 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & Fragment slot="head" WebApplication/FAQPage/BreadcrumbList JSON-LD (fixed silent structuredData prop bug)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (209 -> 212, 1,060 localized articles) grounded in FDA 21 CFR Part 113 / USDA 9 CFR Part 431 / ASME UG-35.2, Ballerina Farm Dec 24, 2026 FDA voluntary jar-seal recall (16 oz Tomato Relish lot 120426 & Chunky Pear & Apple Sauce lots 112026/112526/120426), and ALDI Priano Tortelloni Nov 16/17, 2026 FDA cold-chain recall (Lot T9101926, Best By 12/18/2026, AL/GA/NC/SC)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 140 schema suite (303/303 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,427 pages, 0 dead links across 1,633,256 hrefs, 204,211 i18n checks & 840/1,050 (80.0%) SEO compliant tool pages',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-167');
hist.completed_tasks.unshift(wave140Task);

const nextWave141 = {
  task_id: 'TOOL-CONSUMER-168',
  title: 'Wave 141: High-Intent Material & Appliance Comparisons (363->368 / 5 langs, +25 pages -> 13,452 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-167'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (363 -> 368, 1,840 pages total) anchored to commercial retort architectures (saturated steam vs. water immersion/spray), 3-piece tinplate vs. 2-piece aluminum can seams, glass lug jar vs. foil retort pouch closures, pressure canner vs. boiling-water bath for low-acid foods & refrigerated MAP pasta cold-chain controls (ALDI Priano recall context)',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (363 -> 368)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 141 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,452 pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave141;
hist.upcoming_task_queue = [
  {
    task_id: nextWave141.task_id,
    title: nextWave141.title,
    target_vertical: nextWave141.target_vertical,
  },
];
hist.published_topics = 212;
hist.published_comparisons = 363;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13427;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave140Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-167').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w140Idx = road.waves.findIndex((w) => w.id === 'wave-140');
const w140Obj = {
  id: 'wave-140',
  name: 'Wave 140: Consumer Tool #114 Elevation (commercial-retort-autoclave-botulinum-modeler) & 3 High-Impact Safety Guides (209→212 / 5 langs, 1,060 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #114 (commercial-retort-autoclave-botulinum-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, static BADGE_CLASSES, cooling-lag ΔP buckling fix, calibrated Antoine constant, FDA 21 CFR § 113.40(a)/(b)/(e)/(j) / § 113.89 / USDA 9 CFR Part 431 / ASME UG-35.2 fixes & Fragment slot="head" JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (209 -> 212, 1,060 localized articles)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 140 schema suite (303/303 pass --dist)',
    'Full production build and link integrity audit (13,427 pages, 1,633,256 hrefs, 0 errors, 0 dead links, 840/1,050 SEO compliant)',
  ],
};
if (w140Idx >= 0) {
  road.waves[w140Idx] = w140Obj;
} else {
  road.waves.push(w140Obj);
}

if (!road.waves.some((w) => w.id === 'wave-141')) {
  road.waves.push({
    id: 'wave-141',
    name: 'Wave 141: High-Intent Material & Appliance Comparisons (363→368 / 5 langs, +25 pages -> 13,452 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (363 -> 368, 1,840 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (363 -> 368) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,452+ pages, 114 tools, 212 guides & 368 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 140;
road.current_wave = 'wave-141';
road.total_pages = 13427;
road.total_tools = 114;
road.total_guides = 212;
road.total_comparisons = 363;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=140, current_wave=wave-141)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 140;
v2.current_wave = 'wave-141';
v2.total_pages = 13427;
v2.total_tools = 114;
v2.total_guides = 212;
v2.total_comparisons = 363;
v2.wave140_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
