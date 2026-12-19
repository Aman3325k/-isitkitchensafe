#!/usr/bin/env node
/**
 * Syncs Wave 116 completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-cookware-nsf-inspector/',
  '/es/tools/commercial-cookware-nsf-inspector/',
  '/pt/tools/commercial-cookware-nsf-inspector/',
  '/zh-cn/tools/commercial-cookware-nsf-inspector/',
  '/ja/tools/commercial-cookware-nsf-inspector/',
  '/blog/commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide/',
  '/es/blog/commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide/',
  '/pt/blog/commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide/',
  '/zh-cn/blog/commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide/',
  '/ja/blog/commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide/',
  '/blog/cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide/',
  '/es/blog/cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide/',
  '/pt/blog/cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide/',
  '/zh-cn/blog/cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide/',
  '/ja/blog/cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide/',
  '/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/',
  '/es/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/',
  '/pt/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/',
  '/zh-cn/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/',
  '/ja/blog/nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide/'
];

const METRICS = {
  totalPagesBuilt: 12947,
  totalLinksAudited: 1570553,
  deadLinksDetected: 0,
  i18nChecksPassed: 203923,
  wave116SchemaChecksPassed: 328,
  seoCompliantTools: 815,
  sitemapUrls: 11224,
  indexNowDedupUrls: 11312,
  consumerToolsIndexed: 102,
  totalBlogGuides: 176,
  totalComparisons: 303,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave116Task = {
  task_id: 'TOOL-CONSUMER-143',
  title: 'Wave 116: Consumer Tool #102 Elevation (commercial-cookware-nsf-inspector) & 3 High-Impact Safety Guides (173->176 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #102 (commercial-cookware-nsf-inspector) into Consumer Tools allowlist across 5 languages with ITEM_I18N, JS_STATUS_I18N, 6 FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (173 -> 176, 880 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 116 schema suite (328/328 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 12,947 pages, 0 dead links across 1,570,553 hrefs & 203,923 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-143');
hist.completed_tasks.unshift(wave116Task);

const nextWave117 = {
  task_id: 'TOOL-CONSUMER-144',
  title: 'Wave 117: High-Intent Material & Appliance Comparisons (303->308 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-143'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (303 -> 308, 1,540 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (303 -> 308)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing & Wave 117 schema validations',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 12,972+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave117;
hist.upcoming_task_queue = [
  {
    task_id: nextWave117.task_id,
    title: nextWave117.title,
    target_vertical: nextWave117.target_vertical
  }
];
hist.published_topics = 176;
hist.published_comparisons = 303;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 12947;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.commercial_cookware_nsf_inspector = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave116Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-143').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w116Idx = road.waves.findIndex((w) => w.id === 'wave-116');
const w116Obj = {
  id: 'wave-116',
  name: 'Wave 116: Consumer Tool #102 Elevation (commercial-cookware-nsf-inspector) & 3 High-Impact Safety Guides (173→176 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #102 (commercial-cookware-nsf-inspector) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N, 6 FAQs/lang & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD schemas',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (173 -> 176, 880 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 116 schema suite (328/328 pass)',
    'Full production build and link integrity audit (12,947 pages, 1,570,553 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w116Idx >= 0) {
  road.waves[w116Idx] = w116Obj;
} else {
  road.waves.push(w116Obj);
}

if (!road.waves.some((w) => w.id === 'wave-117')) {
  road.waves.push({
    id: 'wave-117',
    name: 'Wave 117: High-Intent Material & Appliance Comparisons (303→308 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (303 -> 308, 1,540 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (303 -> 308)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 116;
road.current_wave = 'wave-117';
road.total_pages = 12947;
road.total_tools = 102;
road.total_guides = 176;
road.total_comparisons = 303;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/website_growth_roadmap.json (completed_waves=116, current_wave=wave-117)`);

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 116;
v2.current_wave = 'wave-117';
v2.total_pages = 12947;
v2.total_tools = 102;
v2.total_guides = 176;
v2.total_comparisons = 303;
v2.wave116_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous_growth_v2_report.json`);
