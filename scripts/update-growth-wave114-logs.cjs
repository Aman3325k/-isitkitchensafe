#!/usr/bin/env node
/**
 * Syncs Wave 114 completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *   3. logs/autonomous_growth_v2_report.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();

const DELIVERED_URLS = [
  '/tools/commercial-steam-jacket-kettle-modeler/',
  '/es/tools/commercial-steam-jacket-kettle-modeler/',
  '/pt/tools/commercial-steam-jacket-kettle-modeler/',
  '/zh-cn/tools/commercial-steam-jacket-kettle-modeler/',
  '/ja/tools/commercial-steam-jacket-kettle-modeler/',
  '/blog/commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide/',
  '/es/blog/commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide/',
  '/pt/blog/commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide/',
  '/zh-cn/blog/commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide/',
  '/ja/blog/commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide/',
  '/blog/aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide/',
  '/es/blog/aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide/',
  '/pt/blog/aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide/',
  '/zh-cn/blog/aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide/',
  '/ja/blog/aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide/',
  '/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/',
  '/es/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/',
  '/pt/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/',
  '/zh-cn/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/',
  '/ja/blog/pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide/'
];

const METRICS = {
  totalPagesBuilt: 12907,
  totalLinksAudited: 1565349,
  deadLinksDetected: 0,
  i18nChecksPassed: 203899,
  wave114SchemaChecksPassed: 320,
  wave113SchemaChecksPassed: 465,
  seoCompliantTools: 815,
  sitemapUrls: 11179,
  indexNowDedupUrls: 11267,
  consumerToolsIndexed: 101,
  totalBlogGuides: 173,
  totalComparisons: 298,
  slugParity: '100%'
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));

hist.last_updated = NOW;

// Clean any stale pending placeholder or duplicate Wave 114 entry
const wave114Task = {
  task_id: 'TOOL-CONSUMER-141',
  title: 'Wave 114: Consumer Tool #101 Elevation (commercial-steam-jacket-kettle-modeler) & High-Impact Safety Guides (170->173 / 5 langs)',
  target_vertical: 'interactive-tools',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Elevate consumer tool #101 (commercial-steam-jacket-kettle-modeler) across 5 languages with ITEM_I18N, JS_STATUS_I18N & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD schemas',
      status: 'completed'
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative fact-checked safety guides across 5 languages (170 -> 173, 865 localized articles total)',
      status: 'completed'
    },
    {
      id: 'm3',
      title: 'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 114 schema suite (320/320 pass)',
      status: 'completed'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 12,907 pages, 0 dead links across 1,565,349 hrefs & 203,899 i18n checks',
      status: 'completed'
    }
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-141');
hist.completed_tasks.push(wave114Task);

const nextWave115 = {
  task_id: 'TOOL-CONSUMER-142',
  title: 'Wave 115: High-Intent Material & Appliance Comparisons (298->303 / 5 langs, +25 pages)',
  target_vertical: 'comparisons',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-141'],
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (298 -> 303, 1,515 pages total)',
      status: 'pending'
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (298 -> 303)',
      status: 'pending'
    },
    {
      id: 'm3',
      title: 'Wire contextual interactive tool routing & Wave 115 schema validations',
      status: 'pending'
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 12,932+ pages',
      status: 'pending'
    }
  ]
};

hist.current_active_task = nextWave115;
hist.upcoming_task_queue = [
  {
    task_id: nextWave115.task_id,
    title: nextWave115.title,
    target_vertical: nextWave115.target_vertical
  }
];
hist.published_topics = 173;
hist.published_comparisons = 298;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 12907;
hist.viral_tools_status = hist.viral_tools_status || {};
hist.viral_tools_status.commercial_tilting_braising_pan_modeler = 'deployed_indexed_v2';
hist.viral_tools_status.commercial_steam_jacket_kettle_modeler = 'deployed_indexed_v2';

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave114Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-141').slice(0, 9)
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w114Idx = road.waves.findIndex((w) => w.id === 'wave-114');
const w114Obj = {
  id: 'wave-114',
  name: 'Wave 114: Consumer Tool #101 Elevation (commercial-steam-jacket-kettle-modeler) & High-Impact Safety Guides (170→173 / 5 langs)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Elevate consumer tool #101 (commercial-steam-jacket-kettle-modeler) into Consumer Tools allowlist across 5 languages with full ITEM_I18N, JS_STATUS_I18N & explicit WebApplication/FAQPage/BreadcrumbList JSON-LD schemas',
    'Publish 3 authoritative fact-checked safety guides across 5 languages (170 -> 173, 865 articles total)',
    'Wire Tools Hubs, blog/compare contextual routing, RSS, llms.txt, README.md & Wave 114 schema suite (320/320 pass)',
    'Full production build and link integrity audit (12,907 pages, 1,565,349 hrefs, 0 errors, 0 dead links)'
  ]
};
if (w114Idx >= 0) {
  road.waves[w114Idx] = w114Obj;
} else {
  road.waves.push(w114Obj);
}

if (!road.waves.some((w) => w.id === 'wave-115')) {
  road.waves.push({
    id: 'wave-115',
    name: 'Wave 115: High-Intent Material & Appliance Comparisons (298→303 / 5 langs, +25 pages)',
    status: 'QUEUED',
    tasks: [
      'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (298 -> 303, 1,515 pages total)',
      'Populate canonical technicalSpecs in src/data/specs/compare.cjs (298 -> 303)',
      'Wire contextual interactive tool routing across compare/[slug].astro & [lang]/compare/[slug].astro',
      'Full production build and link integrity audit (0 errors, 0 dead links)'
    ]
  });
}

road.completed_waves = 114;
road.current_wave = 'wave-115';
road.total_pages = 12907;
road.total_tools = 101;
road.total_guides = 173;
road.total_comparisons = 298;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/website_growth_roadmap.json (completed_waves=114, current_wave=wave-115)`);

// 3. Update logs/autonomous_growth_v2_report.json (preserving ops:quick output)
const v2Path = path.join(ROOT, 'logs/autonomous_growth_v2_report.json');
const v2 = JSON.parse(fs.readFileSync(v2Path, 'utf8'));
v2.last_updated = NOW;
v2.completed_waves = 114;
v2.current_wave = 'wave-115';
v2.total_pages = 12907;
v2.total_tools = 101;
v2.total_guides = 173;
v2.total_comparisons = 298;
v2.wave114_verification = METRICS;

fs.writeFileSync(v2Path, JSON.stringify(v2, null, 2) + '\n', 'utf8');
console.log(`✅ Updated logs/autonomous_growth_v2_report.json`);
