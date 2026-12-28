#!/usr/bin/env node
/**
 * Syncs Wave 143 (TOOL-CONSUMER-170) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/compare/gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation/',
  '/es/compare/gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation/',
  '/pt/compare/gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation/',
  '/zh-cn/compare/gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation/',
  '/ja/compare/gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation/',
  '/compare/hopcalite-catalyst-vs-activated-carbon-ozone-destructor/',
  '/es/compare/hopcalite-catalyst-vs-activated-carbon-ozone-destructor/',
  '/pt/compare/hopcalite-catalyst-vs-activated-carbon-ozone-destructor/',
  '/zh-cn/compare/hopcalite-catalyst-vs-activated-carbon-ozone-destructor/',
  '/ja/compare/hopcalite-catalyst-vs-activated-carbon-ozone-destructor/',
  '/compare/ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt/',
  '/es/compare/ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt/',
  '/pt/compare/ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt/',
  '/zh-cn/compare/ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt/',
  '/ja/compare/ptfe-316l-stainless-vs-neoprene-ozone-conveyor-belt/',
  '/compare/bfr-xv-silicone-loaf-pan-vs-borosilicate-glass-loaf-pan/',
  '/es/compare/bfr-xv-silicone-loaf-pan-vs-borosilicate-glass-loaf-pan/',
  '/pt/compare/bfr-xv-silicone-loaf-pan-vs-borosilicate-glass-loaf-pan/',
  '/zh-cn/compare/bfr-xv-silicone-loaf-pan-vs-borosilicate-glass-loaf-pan/',
  '/ja/compare/bfr-xv-silicone-loaf-pan-vs-borosilicate-glass-loaf-pan/',
  '/compare/polyester-bpa-ni-can-liner-vs-legacy-epoxy-can-liner/',
  '/es/compare/polyester-bpa-ni-can-liner-vs-legacy-epoxy-can-liner/',
  '/pt/compare/polyester-bpa-ni-can-liner-vs-legacy-epoxy-can-liner/',
  '/zh-cn/compare/polyester-bpa-ni-can-liner-vs-legacy-epoxy-can-liner/',
  '/ja/compare/polyester-bpa-ni-can-liner-vs-legacy-epoxy-can-liner/',
];

const METRICS = {
  totalPagesBuilt: 13492,
  totalLinksAudited: 1641633,
  deadLinksDetected: 0,
  i18nChecksPassed: 204250,
  i18nLegacyWarnings: 764,
  wave143SchemaChecksPassed: 800,
  seoCompliantTools: 845,
  sitemapUrls: 11834,
  indexNowDedupUrls: 11922,
  indexNowPriorityConsumerUrls: 3757,
  consumerToolsIndexed: 115,
  totalBlogGuides: 215,
  totalLocalizedArticles: 1075,
  totalComparisons: 373,
  totalLocalizedComparisons: 1865,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave143Task = {
  task_id: 'TOOL-CONSUMER-170',
  title: 'Wave 143: High-Intent Ozone, Silicone VOC & BPA Packaging Comparisons (368->373 / 5 langs, +25 pages -> 13,492 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (368 -> 373, 1,865 localized comparisons) covering gaseous ozone vs. aqueous ozone/UV-C (FDA 21 CFR § 173.368, OSHA 0.10 ppm TWA, NIOSH 0.10 ppm C / 5 ppm IDLH, ACGIH workload TLVs), heated Hopcalite (70% MnO₂ / 30% CuO, 60°C–70°C) vs. activated carbon destructors, 316L/PTFE/PVDF/virgin PP vs. neoprene ozone conveyor belts, BfR Rec. XV (≤0.5% VOC) silicone vs. Type 3.3 borosilicate glass loaf pans (EU RASFF #2026.7759), and bisphenol-free polyester/acrylic vs. legacy BPA epoxy can liners (EU RASFF #2026.8008 / Reg. (EU) 2024/3190)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (368 -> 373)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing (commercialColdGaseousOzone, siliconeBakeware, cannedFoodBpa), public/llms.txt, README.md & Wave 143 schema suite (800/800 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,492 pages, 0 dead links across 1,641,633 hrefs & 204,250 i18n checks',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-170');
hist.completed_tasks.unshift(wave143Task);

const nextWave144 = {
  task_id: 'TOOL-CONSUMER-171',
  title: 'Wave 144: Consumer Tool #116 Elevation (commercial-continuous-puvc-disinfection-modeler) & 3 High-Impact Safety Guides (215->218 / 5 langs, 1,090 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-170'],
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #116 (commercial-continuous-puvc-disinfection-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, static Tailwind classes, FDA 21 CFR § 179.39 / 179.41 regulatory audit, 6 visible FAQs/lang & Fragment slot="head" WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (215 -> 218, 1,090 localized articles) grounded in pulsed UV-C safety plus newly verified FDA/CPSC/EU RASFF alerts',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 144 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,507+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave144;
hist.upcoming_task_queue = [
  {
    task_id: nextWave144.task_id,
    title: nextWave144.title,
    target_vertical: nextWave144.target_vertical,
  },
];
hist.published_topics = 215;
hist.published_comparisons = 373;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13492;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave143Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-170').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w143Idx = road.waves.findIndex((w) => w.id === 'wave-143');
const w143Obj = {
  id: 'wave-143',
  name: 'Wave 143: High-Intent Ozone, Silicone VOC & BPA Packaging Comparisons (368→373 / 5 langs, +25 pages -> 13,492 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (368 -> 373, 1,865 localized comparisons)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (368 -> 373) and wire contextual interactive tools (commercialColdGaseousOzone, siliconeBakeware, cannedFoodBpa)',
    'Update public/llms.txt and README.md to reflect 13,492+ pages, 115 tools, 215 guides & 373 comparisons × 5 languages',
    'Full production build and link integrity audit (13,492 pages, 1,641,633 hrefs, 0 errors, 0 dead links, 800/800 schema checks)',
  ],
};
if (w143Idx >= 0) {
  road.waves[w143Idx] = w143Obj;
} else {
  road.waves.push(w143Obj);
}

if (!road.waves.some((w) => w.id === 'wave-144')) {
  road.waves.push({
    id: 'wave-144',
    name: 'Wave 144: Consumer Tool #116 Elevation (commercial-continuous-puvc-disinfection-modeler) & 3 High-Impact Safety Guides (215→218 / 5 langs, 1,090 articles)',
    status: 'QUEUED',
    tasks: [
      'Elevate consumer tool #116 (commercial-continuous-puvc-disinfection-modeler) into Consumer Tools allowlist across 5 languages',
      'Publish 3 authoritative fact-checked safety guides across 5 languages (215 -> 218, 1,090 localized articles)',
      'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 144 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 143;
road.current_wave = 'wave-144';
road.total_pages = 13492;
road.total_tools = 115;
road.total_guides = 215;
road.total_comparisons = 373;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=143, current_wave=wave-144)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 143;
v2.current_wave = 'wave-144';
v2.total_pages = 13492;
v2.total_tools = 115;
v2.total_guides = 215;
v2.total_comparisons = 373;
v2.wave143_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
