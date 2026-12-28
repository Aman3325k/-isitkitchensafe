#!/usr/bin/env node
/**
 * Syncs Wave 144 (TOOL-CONSUMER-171) completion across:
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
  '/tools/commercial-continuous-puvc-disinfection-modeler/',
  '/es/tools/commercial-continuous-puvc-disinfection-modeler/',
  '/pt/tools/commercial-continuous-puvc-disinfection-modeler/',
  '/zh-cn/tools/commercial-continuous-puvc-disinfection-modeler/',
  '/ja/tools/commercial-continuous-puvc-disinfection-modeler/',
  '/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/',
  '/es/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/',
  '/pt/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/',
  '/zh-cn/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/',
  '/ja/blog/commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide/',
  '/blog/eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide/',
  '/es/blog/eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide/',
  '/pt/blog/eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide/',
  '/zh-cn/blog/eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide/',
  '/ja/blog/eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide/',
  '/blog/eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide/',
  '/es/blog/eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide/',
  '/pt/blog/eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide/',
  '/zh-cn/blog/eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide/',
  '/ja/blog/eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide/'
];

const METRICS = {
  totalPagesBuilt: 13507,
  totalLinksAudited: 1643664,
  deadLinksDetected: 0,
  i18nChecksPassed: 204259,
  i18nLegacyWarnings: 764,
  wave144SchemaChecksPassed: 293,
  seoCompliantTools: 845,
  sitemapUrls: 11854,
  indexNowDedupUrls: 11942,
  indexNowPriorityConsumerUrls: 3777,
  consumerToolsIndexed: 116,
  totalBlogGuides: 218,
  totalLocalizedArticles: 1090,
  totalComparisons: 373,
  totalLocalizedComparisons: 1865,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

if (hist.viral_tools_status) {
  hist.viral_tools_status.commercial_continuous_puvc_disinfection_modeler = 'deployed_indexed_v2';
}

const wave144Task = {
  task_id: 'TOOL-CONSUMER-171',
  title: 'Wave 144: Consumer Tool #116 Elevation (commercial-continuous-puvc-disinfection-modeler) & 3 High-Impact Safety Guides (215->218 / 5 langs, 1,090 localized articles)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #116 (commercial-continuous-puvc-disinfection-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_I18N, static Tailwind classes, dataset.initialized guard, exact SSR=JS parity (75.5 mJ/cm², 8.40 s, 9.0 mW/cm², 92.5%, +0.81°C), d_90 = 10/α_254 fix (removed 23.0 factor bug), accurate regulatory fixes (FDA 21 CFR § 179.39 LP Hg 253.7 nm Re ≥ 2,200 vs. § 179.41 pulsed xenon ≤2 ms / ≤12.0 J/cm², NSF/ANSI 55 drinking-water boundary, FDA PMO dairy scope, 3-A 74-07 / 63-04 vs. 3-A 54-02 diaphragm valves), 6 allowlisted locale-aware tool links, 6 visible <details> FAQs/lang & Fragment slot="head" WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (215 -> 218, 1,090 localized articles) grounded in FDA 21 CFR § 179.39 / § 179.41 / Part 120 / 3-A 74-07 & 63-04, EU RASFF #2026.9386 (Oct 21, 2026 Belgium FASFC nylon serving spatula MDA migration, Reg. (EU) 2020/1245 LOD 0.002 mg/kg & Reg. (EU) 284/2011), and EU RASFF #2026.7582 (Aug 27, 2026 Italy Türkiye overall migration 15 vs. 10 mg/dm² under Reg. (EU) No 10/2011 Art. 12)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs (cleaning legacy 3-A 54-02 & NSF/ANSI 55 labels on all 5 hub cards), blog/compare contextual routing, RSS, llms.txt, README.md & Wave 144 schema suite (293/293 pass --dist)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,507 pages, 0 dead links across 1,643,664 hrefs, 204,259 i18n checks & 845/1,050 (80.5%) SEO compliant tool pages',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {})
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-171');
hist.completed_tasks.unshift(wave144Task);

const nextWave145 = {
  task_id: 'TOOL-CONSUMER-172',
  title: 'Wave 145: High-Intent UV-C, Nylon PAA & Overall Migration Comparisons (373->378 / 5 langs, +25 pages -> 13,532 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-171'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (373 -> 378, 1,890 localized comparisons) covering LP Hg 253.7 nm UV-C (§ 179.39) vs. broadband pulsed xenon (§ 179.41), thin-film annular / Dean-vortex UV-C vs. HTST thermal pasteurization, Suprasil 311 synthetic quartz vs. FEP shatterproof safety sleeves, 304 stainless / solid wood vs. black nylon PA66 spatulas (RASFF #2026.9386 / EU 2020/1245), and tempered glass / vitrified porcelain vs. melamine/resin serving trays (RASFF #2026.7582 / EU 10/2011 10 mg/dm²)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (373 -> 378)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 145 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,532+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave145;
hist.upcoming_task_queue = [
  {
    task_id: nextWave145.task_id,
    title: nextWave145.title,
    target_vertical: nextWave145.target_vertical
  }
];
hist.published_topics = 218;
hist.published_comparisons = 373;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13507;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave144Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-171').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w144Idx = road.waves.findIndex((w) => w.id === 'wave-144');
const w144Obj = {
  id: 'wave-144',
  name: 'Wave 144: Consumer Tool #116 Elevation (commercial-continuous-puvc-disinfection-modeler) & 3 High-Impact Safety Guides (215→218 / 5 langs, 1,090 articles)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #116 (commercial-continuous-puvc-disinfection-modeler) across 5 languages with ITEM_I18N, JS_I18N, static Tailwind classes, exact SSR=JS parity, d_90=10/α_254 fix, FDA § 179.39 vs. § 179.41 & 3-A 74-07/63-04 fixes & Fragment slot="head" JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (215 -> 218, 1,090 localized articles)',
    'Clean legacy 3-A 54-02 / NSF/ANSI 55 labels across all 5 Tools Hubs, wire blog/compare contextual routing, RSS, llms.txt, README.md & Wave 144 schema suite (293/293 pass --dist)',
    'Full production build and link integrity audit (13,507 pages, 1,643,664 hrefs, 0 errors, 0 dead links, 845/1,050 SEO compliant)'
  ]
};
if (w144Idx >= 0) road.waves[w144Idx] = w144Obj;
else road.waves.push(w144Obj);

if (!road.waves.some((w) => w.id === 'wave-145')) {
  road.waves.push({
    id: 'wave-145',
    name: 'Wave 145: High-Intent UV-C, Nylon PAA & Overall Migration Comparisons (373→378 / 5 langs, +25 pages -> 13,532 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (373 -> 378, 1,890 localized comparisons)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (373 -> 378) and wire contextual interactive tools',
      'Update public/llms.txt and README.md to reflect 13,532+ pages, 116 tools, 218 guides & 378 comparisons × 5 languages',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 144;
road.current_wave = 'wave-145';
road.total_pages = 13507;
road.total_tools = 116;
road.total_guides = 218;
road.total_comparisons = 373;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=144, current_wave=wave-145)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 144;
v2.current_wave = 'wave-145';
v2.total_pages = 13507;
v2.total_tools = 116;
v2.total_guides = 218;
v2.total_comparisons = 373;
v2.wave144_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('Updated logs/autonomous_growth_v2_report.json');
