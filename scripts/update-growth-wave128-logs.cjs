#!/usr/bin/env node
/**
 * Syncs Wave 128 (TOOL-CONSUMER-155) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();
const COMMIT_HASH = process.argv[2] || null;
const SEO_COMPLIANT_TOOLS = 825;

const DELIVERED_URLS = [
  '/tools/commercial-conveyor-broiler-catalytic-modeler/',
  '/es/tools/commercial-conveyor-broiler-catalytic-modeler/',
  '/pt/tools/commercial-conveyor-broiler-catalytic-modeler/',
  '/zh-cn/tools/commercial-conveyor-broiler-catalytic-modeler/',
  '/ja/tools/commercial-conveyor-broiler-catalytic-modeler/',
  '/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/',
  '/es/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/',
  '/pt/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/',
  '/zh-cn/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/',
  '/ja/blog/commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide/',
  '/blog/boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide/',
  '/es/blog/boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide/',
  '/pt/blog/boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide/',
  '/zh-cn/blog/boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide/',
  '/ja/blog/boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide/',
  '/blog/analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide/',
  '/es/blog/analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide/',
  '/pt/blog/analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide/',
  '/zh-cn/blog/analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide/',
  '/ja/blog/analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide/'
];

const METRICS = {
  totalPagesBuilt: 13187,
  totalLinksAudited: 1601896,
  deadLinksDetected: 0,
  i18nChecksPassed: 204067,
  i18nLegacyWarnings: 764,
  wave128SchemaChecksPassed: 407,
  seoCompliantTools: SEO_COMPLIANT_TOOLS,
  sitemapUrls: 11494,
  indexNowDedupUrls: 11582,
  consumerToolsIndexed: 108,
  totalBlogGuides: 194,
  totalComparisons: 333,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave128Task = {
  task_id: 'TOOL-CONSUMER-155',
  title: 'Wave 128: Consumer Tool #108 Elevation (commercial-conveyor-broiler-catalytic-modeler) & 3 High-Impact Safety Guides (191->194 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #108 (commercial-conveyor-broiler-catalytic-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, Darcy-Weisbach choking (>0.18 in. w.g.), OSHA/NIOSH/ACGIH CO & acrolein limits, 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (191 -> 194, 970 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 128 schema suite (407/407 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,187 pages, 0 dead links across 1,601,896 hrefs & 204,067 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {})
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-155');
hist.completed_tasks.unshift(wave128Task);

const nextWave129 = {
  task_id: 'TOOL-CONSUMER-156',
  title: 'Wave 129: High-Intent Material & Appliance Comparisons (333->338 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-155'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (333 -> 338, 1,690 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (333 -> 338)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 129 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,212+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave129;
hist.upcoming_task_queue = [
  {
    task_id: nextWave129.task_id,
    title: nextWave129.title,
    target_vertical: nextWave129.target_vertical
  }
];
hist.published_topics = 194;
hist.published_comparisons = 333;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13187;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.commercial_conveyor_broiler_catalytic_modeler = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave128Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-155').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w128Idx = road.waves.findIndex((w) => w.id === 'wave-128');
const w128Obj = {
  id: 'wave-128',
  name: 'Wave 128: Consumer Tool #108 Elevation (commercial-conveyor-broiler-catalytic-modeler) & 3 High-Impact Safety Guides (191→194 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #108 (commercial-conveyor-broiler-catalytic-modeler) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, Darcy-Weisbach choking, OSHA/NIOSH/ACGIH CO & acrolein limits, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (191 -> 194, 970 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 128 schema suite (407/407 pass)',
    'Full production build and link integrity audit (13,187 pages, 1,601,896 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w128Idx >= 0) road.waves[w128Idx] = w128Obj;
else road.waves.push(w128Obj);

if (!road.waves.some((w) => w.id === 'wave-129')) {
  road.waves.push({
    id: 'wave-129',
    name: 'Wave 129: High-Intent Material & Appliance Comparisons (333→338 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (333 -> 338, 1,690 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (333 -> 338)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 128;
road.current_wave = 'wave-129';
road.total_pages = 13187;
road.total_tools = 108;
road.total_guides = 194;
road.total_comparisons = 333;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/website_growth_roadmap.json (completed_waves=128, current_wave=wave-129)');

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 128;
v2.current_wave = 'wave-129';
v2.total_pages = 13187;
v2.total_tools = 108;
v2.total_guides = 194;
v2.total_comparisons = 333;
v2.wave128_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log('✅ Updated logs/autonomous_growth_v2_report.json');
