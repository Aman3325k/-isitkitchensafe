#!/usr/bin/env node
/**
 * Syncs Wave 145 (TOOL-CONSUMER-172) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety/',
  '/es/compare/lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety/',
  '/pt/compare/lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety/',
  '/zh-cn/compare/lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety/',
  '/ja/compare/lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety/',
  '/compare/thin-film-uvc-reactor-vs-htst-thermal-pasteurization/',
  '/es/compare/thin-film-uvc-reactor-vs-htst-thermal-pasteurization/',
  '/pt/compare/thin-film-uvc-reactor-vs-htst-thermal-pasteurization/',
  '/zh-cn/compare/thin-film-uvc-reactor-vs-htst-thermal-pasteurization/',
  '/ja/compare/thin-film-uvc-reactor-vs-htst-thermal-pasteurization/',
  '/compare/suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve/',
  '/es/compare/suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve/',
  '/pt/compare/suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve/',
  '/zh-cn/compare/suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve/',
  '/ja/compare/suprasil-311-quartz-vs-fep-shatterproof-uvc-sleeve/',
  '/compare/304-stainless-wood-vs-black-nylon-pa66-spatula/',
  '/es/compare/304-stainless-wood-vs-black-nylon-pa66-spatula/',
  '/pt/compare/304-stainless-wood-vs-black-nylon-pa66-spatula/',
  '/zh-cn/compare/304-stainless-wood-vs-black-nylon-pa66-spatula/',
  '/ja/compare/304-stainless-wood-vs-black-nylon-pa66-spatula/',
  '/compare/tempered-glass-porcelain-vs-melamine-serving-tray/',
  '/es/compare/tempered-glass-porcelain-vs-melamine-serving-tray/',
  '/pt/compare/tempered-glass-porcelain-vs-melamine-serving-tray/',
  '/zh-cn/compare/tempered-glass-porcelain-vs-melamine-serving-tray/',
  '/ja/compare/tempered-glass-porcelain-vs-melamine-serving-tray/',
];

const METRICS = {
  totalPagesBuilt: 13532,
  totalLinksAudited: 1646834,
  deadLinksDetected: 0,
  i18nChecksPassed: 204274,
  i18nLegacyWarnings: 764,
  wave145SchemaChecksPassed: 808,
  seoCompliantTools: 845,
  sitemapUrls: 11879,
  indexNowDedupUrls: 11967,
  indexNowPriorityConsumerUrls: 3782,
  consumerToolsIndexed: 116,
  totalBlogGuides: 218,
  totalLocalizedArticles: 1090,
  totalComparisons: 378,
  totalLocalizedComparisons: 1890,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave145Task = {
  task_id: 'TOOL-CONSUMER-172',
  title: 'Wave 145: High-Intent UV-C, Nylon PAA & Overall Migration Comparisons (373->378 / 5 langs, +25 pages -> 13,532 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (373 -> 378, 1,890 localized comparisons) covering LP Hg 253.7 nm UV-C (§ 179.39) vs. broadband pulsed xenon (§ 179.41), thin-film annular / Dean-vortex UV-C vs. HTST thermal pasteurization (72°C / 15 s PMO), Suprasil 311 synthetic quartz vs. FEP shatterproof safety sleeves (T₂₅₄ 92.5% vs. 78.5%, 21 CFR § 177.1550), 304 stainless / solid wood vs. black nylon PA66 spatulas (RASFF #2026.9386 / EU 2020/1245 0.002 mg/kg LOD), and tempered glass / vitrified porcelain vs. melamine/resin serving trays (RASFF #2026.7582 / EU 10/2011 10 mg/dm² OML)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (373 -> 378)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialPuvcDisinfection, plasticLeaching, melamineFormaldehyde), public/llms.txt, README.md & Wave 145 schema suite (808/808 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,532 pages, 0 dead links across 1,646,834 hrefs & 204,274 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-172');
hist.completed_tasks.unshift(wave145Task);

const nextWave146 = {
  task_id: 'TOOL-CONSUMER-173',
  title: 'Wave 146: Consumer Tool #117 Elevation (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) & 3 High-Impact Safety Guides (218->221 / 5 langs, 1,105 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-172'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #117 (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_I18N, static Tailwind classes, verified physics & regulatory citations, 6 visible FAQs/lang & Fragment slot="head" WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (218 -> 221, 1,105 localized articles) covering PAW sanitation plus verified late-2026 alerts (e.g., Bodum French Press glass carafe recall, Reg. (EU) 2026/2412 & 2026/2376 FCM updates)',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 146 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,547+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave146;
hist.upcoming_task_queue = [
  {
    task_id: nextWave146.task_id,
    title: nextWave146.title,
    target_vertical: nextWave146.target_vertical,
  },
];
hist.published_topics = 218;
hist.published_comparisons = 378;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13532;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave145Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-172').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w145Idx = road.waves.findIndex((w) => w.id === 'wave-145');
const w145Obj = {
  id: 'wave-145',
  name: 'Wave 145: High-Intent UV-C, Nylon PAA & Overall Migration Comparisons (373→378 / 5 langs, +25 pages -> 13,532 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (373 -> 378, 1,890 localized comparisons)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (373 -> 378) and wire contextual interactive tools (commercialPuvcDisinfection, plasticLeaching, melamineFormaldehyde)',
    'Update public/llms.txt and README.md to reflect 13,532+ pages, 116 tools, 218 guides & 378 comparisons × 5 languages',
    'Full production build and link integrity audit (13,532 pages, 1,646,834 hrefs, 0 errors, 0 dead links, 808/808 schema checks)',
  ],
};
if (w145Idx >= 0) {
  road.waves[w145Idx] = w145Obj;
} else {
  road.waves.push(w145Obj);
}

if (!road.waves.some((w) => w.id === 'wave-146')) {
  road.waves.push({
    id: 'wave-146',
    name: 'Wave 146: Consumer Tool #117 Elevation (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) & 3 High-Impact Safety Guides (218→221 / 5 langs, 1,105 articles)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #117 (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (218 -> 221, 1,105 localized articles)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 146 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 145;
road.current_wave = 'wave-146';
road.total_pages = 13532;
road.total_tools = 116;
road.total_guides = 218;
road.total_comparisons = 378;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=145, current_wave=wave-146)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 145;
v2.current_wave = 'wave-146';
v2.total_pages = 13532;
v2.total_tools = 116;
v2.total_guides = 218;
v2.total_comparisons = 378;
v2.wave145_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
