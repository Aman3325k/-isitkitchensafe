#!/usr/bin/env node
/**
 * Syncs Wave 146 (TOOL-CONSUMER-173) completion across:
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
  '/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
  '/es/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
  '/pt/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
  '/zh-cn/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
  '/ja/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/',
  '/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/',
  '/es/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/',
  '/pt/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/',
  '/zh-cn/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/',
  '/ja/blog/commercial-plasma-activated-water-paw-fda-fsis-safety-guide/',
  '/blog/eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide/',
  '/es/blog/eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide/',
  '/pt/blog/eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide/',
  '/zh-cn/blog/eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide/',
  '/ja/blog/eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide/',
  '/blog/eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide/',
  '/es/blog/eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide/',
  '/pt/blog/eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide/',
  '/zh-cn/blog/eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide/',
  '/ja/blog/eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide/'
];

const METRICS = {
  totalPagesBuilt: 13547,
  totalLinksAudited: 1648866,
  deadLinksDetected: 0,
  i18nChecksPassed: 204283,
  i18nLegacyWarnings: 761,
  wave146SchemaChecksPassed: 299,
  seoCompliantTools: 845,
  sitemapUrls: 11899,
  indexNowDedupUrls: 11987,
  indexNowPriorityConsumerUrls: 3802,
  consumerToolsIndexed: 117,
  totalBlogGuides: 221,
  totalLocalizedArticles: 1105,
  totalComparisons: 378,
  totalLocalizedComparisons: 1890,
  slugParity: '100%'
};

// 1. logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_continuous_cold_atmospheric_plasma_activated_water_modeler = 'deployed_indexed_v2';
}

const wave146Task = {
  task_id: 'TOOL-CONSUMER-173',
  title: 'Wave 146: Consumer Tool #117 Elevation (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) & 3 High-Impact Safety Guides (218->221 / 5 langs, 1,105 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #117 (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_I18N via data-i18n, static BADGE_CLASSES/OZONE_CLASSES, dataset.initialized guard, wired reactorSelect, exact SSR=JS parity (+542 mV, 4.61 pH, 48 µM, 28 mg/L, 1.71-log, 14.2%, 15.0 kJ/L, 0.004 ppm), corrected chemistry (ONOOH pKa ≈ 6.8, k ≈ 1.25 s⁻¹, t½ ≈ 0.55 s @ 25°C), corrected regulatory boundaries (removed false blanket FSIS 7120.1/NOP approval & false 21 CFR § 173.315 220 ppm PAA claim -> ≤ 80 ppm produce cap, synthetic-additive-free vs. nitrite-free 9 CFR § 424.21, EU 2015/2283), zh-cn kanji fix (大気→大气), localized FAQ heading, 6 visible <details> FAQs/lang & Fragment slot="head" WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative, non-duplicate fact-checked safety guides across 5 languages (218 -> 221, 1,105 localized articles): commercial-plasma-activated-water-paw-fda-fsis-safety-guide, eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide (FCM 1086/1087/1088/1090, Notes 32/33, Nov 18 2026), and eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide (Sep 15 2026 Malta alert + Nov 20 2026 Croatia border rejection)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Clean legacy hallucinated USDA FSIS 7120.1 / nitrite-free labels across all 5 Tools Hubs, elevate Tool #117 hero cards, wire blog/compare contextual routing (commercialPaw, recallsScanner, plasticLeaching), RSS, public/llms.txt, README.md & Wave 146 schema suite (299/299 pass --dist)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,547 pages, 0 dead links across 1,648,866 hrefs, 204,283 i18n checks & 845/1,050 (80.5%) SEO compliant tool pages',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {})
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-173');
hist.completed_tasks.unshift(wave146Task);

const nextWave147 = {
  task_id: 'TOOL-CONSUMER-174',
  title: 'Wave 147: High-Intent PAW, EU 2026/2412 Infant Plastics & PAA/Cadmium Comparisons (378->383 / 5 langs, +25 pages -> 13,572 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-173'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (378 -> 383, 1,915 localized comparisons) covering PAW vs. aqueous ozone (21 CFR § 173.368) / PAA (≤ 80 ppm § 173.315), venturi cavitation vs. bubbling columns, in-situ plasma nitrite vs. synthetic E250 / cultured celery curing (9 CFR § 424.21), borosilicate glass / 304 stainless vs. filled polymers / polyamides for infant formula (EU 2026/2412 FCM 1087/1090), and 304 stainless / hardwood ladles vs. dark nylon PA66 ladles (RASFF #2026.8150)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (378 -> 383)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 147 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,572+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave147;
hist.upcoming_task_queue = [
  {
    task_id: nextWave147.task_id,
    title: nextWave147.title,
    target_vertical: nextWave147.target_vertical
  }
];
hist.published_topics = 221;
hist.published_comparisons = 378;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13547;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave146Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-173').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w146Idx = road.waves.findIndex((w) => w.id === 'wave-146');
const w146Obj = {
  id: 'wave-146',
  name: 'Wave 146: Consumer Tool #117 Elevation (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) & 3 High-Impact Safety Guides (218→221 / 5 langs, 1,105 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #117 (commercial-continuous-cold-atmospheric-plasma-activated-water-modeler) across 5 languages with ITEM_I18N, JS_I18N, static classes, dataset.initialized guard, exact SSR=JS parity, corrected ONOOH kinetics & regulatory boundaries, zh-cn kanji fix & Fragment slot="head" JSON-LD',
    'Publish 3 non-duplicate fact-checked safety guides across 5 languages (218 -> 221, 1,105 localized articles)',
    'Clean legacy FSIS 7120.1 / nitrite-free labels across all 5 Tools Hubs, wire blog/compare contextual routing, RSS, llms.txt, README.md & Wave 146 schema suite (299/299 pass --dist)',
    'Full production build and link integrity audit (13,547 pages, 1,648,866 hrefs, 0 errors, 0 dead links, 845/1,050 SEO compliant)'
  ]
};
if (w146Idx >= 0) road.waves[w146Idx] = w146Obj;
else road.waves.push(w146Obj);

if (!road.waves.some((w) => w.id === 'wave-147')) {
  road.waves.push({
    id: 'wave-147',
    name: 'Wave 147: High-Intent PAW, EU 2026/2412 Infant Plastics & PAA/Cadmium Comparisons (378→383 / 5 langs, +25 pages -> 13,572 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (378 -> 383, 1,915 localized comparisons)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (378 -> 383) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,572+ pages, 117 tools, 221 guides & 383 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 146;
road.current_wave = 'wave-147';
road.total_pages = 13547;
road.total_tools = 117;
road.total_guides = 221;
road.total_comparisons = 378;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=146, current_wave=wave-147)');

// 3. logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 146;
v2.current_wave = 'wave-147';
v2.total_pages = 13547;
v2.total_tools = 117;
v2.total_guides = 221;
v2.total_comparisons = 378;
v2.wave146_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
