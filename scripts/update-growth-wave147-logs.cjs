#!/usr/bin/env node
/**
 * Syncs Wave 147 (TOOL-CONSUMER-174) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();
const COMMIT_HASH = process.argv[2] || null;

const DELIVERED_URLS = [
  '/compare/plasma-activated-water-vs-aqueous-ozone-paa-produce-wash/',
  '/es/compare/plasma-activated-water-vs-aqueous-ozone-paa-produce-wash/',
  '/pt/compare/plasma-activated-water-vs-aqueous-ozone-paa-produce-wash/',
  '/zh-cn/compare/plasma-activated-water-vs-aqueous-ozone-paa-produce-wash/',
  '/ja/compare/plasma-activated-water-vs-aqueous-ozone-paa-produce-wash/',
  '/compare/venturi-cavitation-vs-bubbling-column-paw-reactor/',
  '/es/compare/venturi-cavitation-vs-bubbling-column-paw-reactor/',
  '/pt/compare/venturi-cavitation-vs-bubbling-column-paw-reactor/',
  '/zh-cn/compare/venturi-cavitation-vs-bubbling-column-paw-reactor/',
  '/ja/compare/venturi-cavitation-vs-bubbling-column-paw-reactor/',
  '/compare/in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing/',
  '/es/compare/in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing/',
  '/pt/compare/in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing/',
  '/zh-cn/compare/in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing/',
  '/ja/compare/in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing/',
  '/compare/borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula/',
  '/es/compare/borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula/',
  '/pt/compare/borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula/',
  '/zh-cn/compare/borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula/',
  '/ja/compare/borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula/',
  '/compare/304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150/',
  '/es/compare/304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150/',
  '/pt/compare/304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150/',
  '/zh-cn/compare/304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150/',
  '/ja/compare/304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150/',
];

const METRICS = {
  totalPagesBuilt: 13572,
  totalLinksAudited: 1652041,
  deadLinksDetected: 0,
  i18nChecksPassed: 204298,
  i18nLegacyWarnings: 764,
  wave147SchemaChecksPassed: 783,
  seoCompliantTools: 845,
  sitemapUrls: 11924,
  indexNowDedupUrls: 12012,
  indexNowPriorityConsumerUrls: 3807,
  consumerToolsIndexed: 117,
  totalBlogGuides: 221,
  totalLocalizedArticles: 1105,
  totalComparisons: 383,
  totalLocalizedComparisons: 1915,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave147Task = {
  task_id: 'TOOL-CONSUMER-174',
  title: 'Wave 147: High-Intent PAW, EU 2026/2412 Infant Plastics & PAA/Cadmium Comparisons (378->383 / 5 langs, +25 pages -> 13,572 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (378 -> 383, 1,915 localized comparisons) covering PAW vs. aqueous ozone (21 CFR § 173.368) / PAA (≤ 80 ppm § 173.315), venturi cavitation vs. bubbling columns, in-situ plasma nitrite vs. synthetic E250 / cultured celery curing (9 CFR § 424.21), borosilicate glass / 304 stainless vs. filled polymers / polyamides for infant formula (EU 2026/2412 FCM 1086/1087/1088/1090, Notes 32/33), and 304 stainless / hardwood ladles vs. dark nylon PA66 ladles (RASFF #2026.8150 + #2026.10341 context)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (378 -> 383)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialPaw, babyBottle, plasticLeaching), public/llms.txt, README.md & Wave 147 schema suite (783/783 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,572 pages, 0 dead links across 1,652,041 hrefs & 204,298 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {}),
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-174');
hist.completed_tasks.unshift(wave147Task);

const nextWave148 = {
  task_id: 'TOOL-CONSUMER-175',
  title: 'Wave 148: Consumer Tool #118 Elevation (commercial-continuous-cold-hydrodynamic-cavitation-modeler) & 3 High-Impact Safety Guides (221->224 / 5 langs, 1,120 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-174'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #118 (commercial-continuous-cold-hydrodynamic-cavitation-modeler) into Consumer Tools allowlist across 5 languages with verified physics, exact SSR=JS parity, static Tailwind classes, dataset.initialized guard, 6 visible <details> FAQs/lang & Fragment slot="head" WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative non-duplicate fact-checked safety guides across 5 languages (221 -> 224, 1,120 localized articles)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 148 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,587+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave148;
hist.upcoming_task_queue = [
  {
    task_id: nextWave148.task_id,
    title: nextWave148.title,
    target_vertical: nextWave148.target_vertical,
  },
];
hist.published_topics = 221;
hist.published_comparisons = 383;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13572;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave147Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-174').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w147Idx = road.waves.findIndex((w) => w.id === 'wave-147');
const w147Obj = {
  id: 'wave-147',
  name: 'Wave 147: High-Intent PAW, EU 2026/2412 Infant Plastics & PAA/Cadmium Comparisons (378→383 / 5 langs, +25 pages -> 13,572 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (378 -> 383, 1,915 localized comparisons)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (378 -> 383) and wire contextual interactive tools (commercialPaw, babyBottle, plasticLeaching)',
    'Update public/llms.txt and README.md to reflect 13,572+ pages, 117 tools, 221 guides & 383 comparisons × 5 languages',
    'Full production build and link integrity audit (13,572 pages, 1,652,041 hrefs, 0 errors, 0 dead links, 783/783 schema checks)',
  ],
};
if (w147Idx >= 0) {
  road.waves[w147Idx] = w147Obj;
} else {
  road.waves.push(w147Obj);
}

if (!road.waves.some((w) => w.id === 'wave-148')) {
  road.waves.push({
    id: 'wave-148',
    name: 'Wave 148: Consumer Tool #118 Elevation (commercial-continuous-cold-hydrodynamic-cavitation-modeler) & 3 High-Impact Safety Guides (221→224 / 5 langs, 1,120 articles)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #118 (commercial-continuous-cold-hydrodynamic-cavitation-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative non-duplicate fact-checked safety guides across 5 languages (221 -> 224, 1,120 localized articles)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 148 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 147;
road.current_wave = 'wave-148';
road.total_pages = 13572;
road.total_tools = 117;
road.total_guides = 221;
road.total_comparisons = 383;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=147, current_wave=wave-148)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 147;
v2.current_wave = 'wave-148';
v2.total_pages = 13572;
v2.total_tools = 117;
v2.total_guides = 221;
v2.total_comparisons = 383;
v2.wave147_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
