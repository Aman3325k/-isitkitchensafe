#!/usr/bin/env node
/**
 * Syncs Wave 122 (TOOL-CONSUMER-149) completion across:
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
  '/tools/commercial-charbroiler-pah-modeler/',
  '/es/tools/commercial-charbroiler-pah-modeler/',
  '/pt/tools/commercial-charbroiler-pah-modeler/',
  '/zh-cn/tools/commercial-charbroiler-pah-modeler/',
  '/ja/tools/commercial-charbroiler-pah-modeler/',
  '/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/',
  '/es/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/',
  '/pt/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/',
  '/zh-cn/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/',
  '/ja/blog/commercial-charbroiler-pah-nfpa-96-osha-safety-guide/',
  '/blog/nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide/',
  '/es/blog/nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide/',
  '/pt/blog/nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide/',
  '/zh-cn/blog/nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide/',
  '/ja/blog/nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide/',
  '/blog/sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide/',
  '/es/blog/sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide/',
  '/pt/blog/sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide/',
  '/zh-cn/blog/sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide/',
  '/ja/blog/sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide/'
];

const METRICS = {
  totalPagesBuilt: 13067,
  totalLinksAudited: 1586203,
  deadLinksDetected: 0,
  i18nChecksPassed: 203995,
  i18nLegacyWarnings: 764,
  wave122SchemaChecksPassed: 403,
  seoCompliantTools: 815,
  sitemapUrls: 11359,
  indexNowDedupUrls: 11447,
  consumerToolsIndexed: 105,
  totalBlogGuides: 185,
  totalComparisons: 318,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave122Task = {
  task_id: 'TOOL-CONSUMER-149',
  title: 'Wave 122: Consumer Tool #105 Elevation (commercial-charbroiler-pah-modeler) & 3 High-Impact Safety Guides (182->185 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #105 (commercial-charbroiler-pah-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, numeric-bug fix, Regulation (EU) 2023/915 & NIOSH REL 0.10 mg/m³ accuracy, 6 allowlisted locale-aware links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (182 -> 185, 925 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md (incl. 318 comparisons sync) & Wave 122 schema suite (403/403 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,067 pages, 0 dead links across 1,586,203 hrefs & 203,995 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {})
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-149');
hist.completed_tasks.unshift(wave122Task);

const nextWave123 = {
  task_id: 'TOOL-CONSUMER-150',
  title: 'Wave 123: High-Intent Material & Appliance Comparisons (318->323 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-149'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (318 -> 323, 1,615 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (318 -> 323)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 123 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,092+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave123;
hist.upcoming_task_queue = [
  {
    task_id: nextWave123.task_id,
    title: nextWave123.title,
    target_vertical: nextWave123.target_vertical
  }
];
hist.published_topics = 185;
hist.published_comparisons = 318;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13067;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.commercial_charbroiler_pah_modeler = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave122Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-149').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w122Idx = road.waves.findIndex((w) => w.id === 'wave-122');
const w122Obj = {
  id: 'wave-122',
  name: 'Wave 122: Consumer Tool #105 Elevation (commercial-charbroiler-pah-modeler) & 3 High-Impact Safety Guides (182→185 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #105 (commercial-charbroiler-pah-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, numeric fix, EU 2023/915 & NIOSH accuracy, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (182 -> 185, 925 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 122 schema suite (403/403 pass)',
    'Full production build and link integrity audit (13,067 pages, 1,586,203 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w122Idx >= 0) road.waves[w122Idx] = w122Obj;
else road.waves.push(w122Obj);

if (!road.waves.some((w) => w.id === 'wave-123')) {
  road.waves.push({
    id: 'wave-123',
    name: 'Wave 123: High-Intent Material & Appliance Comparisons (318→323 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (318 -> 323, 1,615 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (318 -> 323)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 122;
road.current_wave = 'wave-123';
road.total_pages = 13067;
road.total_tools = 105;
road.total_guides = 185;
road.total_comparisons = 318;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/website_growth_roadmap.json (completed_waves=122, current_wave=wave-123)`);

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 122;
v2.current_wave = 'wave-123';
v2.total_pages = 13067;
v2.total_tools = 105;
v2.total_guides = 185;
v2.total_comparisons = 318;
v2.wave122_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous_growth_v2_report.json`);
