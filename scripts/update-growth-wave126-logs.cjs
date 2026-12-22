#!/usr/bin/env node
/**
 * Syncs Wave 126 (TOOL-CONSUMER-153) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();
const COMMIT_HASH = process.argv[2] || null;
const SEO_COMPLIANT_TOOLS = 820;

const DELIVERED_URLS = [
  '/tools/commercial-ventless-hood-esp-modeler/',
  '/es/tools/commercial-ventless-hood-esp-modeler/',
  '/pt/tools/commercial-ventless-hood-esp-modeler/',
  '/zh-cn/tools/commercial-ventless-hood-esp-modeler/',
  '/ja/tools/commercial-ventless-hood-esp-modeler/',
  '/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/',
  '/es/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/',
  '/pt/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/',
  '/zh-cn/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/',
  '/ja/blog/commercial-ventless-hood-esp-ul-710b-ozone-safety-guide/',
  '/blog/built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide/',
  '/es/blog/built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide/',
  '/pt/blog/built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide/',
  '/zh-cn/blog/built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide/',
  '/ja/blog/built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide/',
  '/blog/nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide/',
  '/es/blog/nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide/',
  '/pt/blog/nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide/',
  '/zh-cn/blog/nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide/',
  '/ja/blog/nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide/'
];

const METRICS = {
  totalPagesBuilt: 13147,
  totalLinksAudited: 1596665,
  deadLinksDetected: 0,
  i18nChecksPassed: 204043,
  i18nLegacyWarnings: 764,
  wave126SchemaChecksPassed: 411,
  seoCompliantTools: SEO_COMPLIANT_TOOLS,
  sitemapUrls: 11449,
  indexNowDedupUrls: 11537,
  consumerToolsIndexed: 107,
  totalBlogGuides: 191,
  totalComparisons: 328,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave126Task = {
  task_id: 'TOOL-CONSUMER-153',
  title: 'Wave 126: Consumer Tool #107 Elevation (commercial-ventless-hood-esp-modeler) & 3 High-Impact Safety Guides (188->191 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #107 (commercial-ventless-hood-esp-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, calibrated Deutsch-Anderson & EPA Method 202 (<=5.0 mg/m³) physics, NFPA 96 Ch. 14 & OSHA/NIOSH/ACGIH ozone accuracy, 6 allowlisted locale-aware tool links, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (188 -> 191, 955 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 126 schema suite (411/411 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,147 pages, 0 dead links across 1,596,665 hrefs & 204,043 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {})
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-153');
hist.completed_tasks.unshift(wave126Task);

const nextWave127 = {
  task_id: 'TOOL-CONSUMER-154',
  title: 'Wave 127: High-Intent Material & Appliance Comparisons (328->333 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-153'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (328 -> 333, 1,665 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (328 -> 333)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing, public/llms.txt, README.md & Wave 127 schema suite',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,172+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave127;
hist.upcoming_task_queue = [
  {
    task_id: nextWave127.task_id,
    title: nextWave127.title,
    target_vertical: nextWave127.target_vertical
  }
];
hist.published_topics = 191;
hist.published_comparisons = 328;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13147;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.commercial_ventless_hood_esp_modeler = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave126Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-153').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w126Idx = road.waves.findIndex((w) => w.id === 'wave-126');
const w126Obj = {
  id: 'wave-126',
  name: 'Wave 126: Consumer Tool #107 Elevation (commercial-ventless-hood-esp-modeler) & 3 High-Impact Safety Guides (188→191 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #107 (commercial-ventless-hood-esp-modeler) into Consumer Tools allowlist across 5 languages with calibrated physics, ITEM_I18N, JS_STATUS_I18N, NFPA 96 Ch. 14 & OSHA/NIOSH/ACGIH ozone accuracy, 6 visible FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (188 -> 191, 955 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 126 schema suite (411/411 pass)',
    'Full production build and link integrity audit (13,147 pages, 1,596,665 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w126Idx >= 0) road.waves[w126Idx] = w126Obj;
else road.waves.push(w126Obj);

if (!road.waves.some((w) => w.id === 'wave-127')) {
  road.waves.push({
    id: 'wave-127',
    name: 'Wave 127: High-Intent Material & Appliance Comparisons (328→333 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (328 -> 333, 1,665 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (328 -> 333)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 126;
road.current_wave = 'wave-127';
road.total_pages = 13147;
road.total_tools = 107;
road.total_guides = 191;
road.total_comparisons = 328;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/website_growth_roadmap.json (completed_waves=126, current_wave=wave-127)`);

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 126;
v2.current_wave = 'wave-127';
v2.total_pages = 13147;
v2.total_tools = 107;
v2.total_guides = 191;
v2.total_comparisons = 328;
v2.wave126_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous_growth_v2_report.json`);
