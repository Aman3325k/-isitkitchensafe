#!/usr/bin/env node
/**
 * Syncs Wave 149 (TOOL-CONSUMER-176) completion across:
 *   1. logs/autonomous-growth-history.json
 *   2. logs/website_growth_roadmap.json
 *
 * Intentionally leaves logs/autonomous_growth_v2_report.json untouched
 * while concurrent AdSense / allowlist edits are active in the workspace.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOW = new Date().toISOString();
const COMMIT_HASH = process.argv[2] || null;

const DELIVERED_URLS = [
  '/compare/cold-hydrodynamic-cavitation-vs-htst-hph-pasteurization/',
  '/es/compare/cold-hydrodynamic-cavitation-vs-htst-hph-pasteurization/',
  '/pt/compare/cold-hydrodynamic-cavitation-vs-htst-hph-pasteurization/',
  '/zh-cn/compare/cold-hydrodynamic-cavitation-vs-htst-hph-pasteurization/',
  '/ja/compare/cold-hydrodynamic-cavitation-vs-htst-hph-pasteurization/',
  '/compare/rotor-stator-spr-vs-multi-orifice-venturi-cavitation-reactor/',
  '/es/compare/rotor-stator-spr-vs-multi-orifice-venturi-cavitation-reactor/',
  '/pt/compare/rotor-stator-spr-vs-multi-orifice-venturi-cavitation-reactor/',
  '/zh-cn/compare/rotor-stator-spr-vs-multi-orifice-venturi-cavitation-reactor/',
  '/ja/compare/rotor-stator-spr-vs-multi-orifice-venturi-cavitation-reactor/',
  '/compare/borosilicate-glass-304-stainless-vs-recycled-paperboard-moah/',
  '/es/compare/borosilicate-glass-304-stainless-vs-recycled-paperboard-moah/',
  '/pt/compare/borosilicate-glass-304-stainless-vs-recycled-paperboard-moah/',
  '/zh-cn/compare/borosilicate-glass-304-stainless-vs-recycled-paperboard-moah/',
  '/ja/compare/borosilicate-glass-304-stainless-vs-recycled-paperboard-moah/',
  '/compare/functional-barrier-lined-carton-vs-unlined-recycled-food-box-moah/',
  '/es/compare/functional-barrier-lined-carton-vs-unlined-recycled-food-box-moah/',
  '/pt/compare/functional-barrier-lined-carton-vs-unlined-recycled-food-box-moah/',
  '/zh-cn/compare/functional-barrier-lined-carton-vs-unlined-recycled-food-box-moah/',
  '/ja/compare/functional-barrier-lined-carton-vs-unlined-recycled-food-box-moah/',
  '/compare/borosilicate-glass-304-stainless-vs-bpa-free-substitute-plastics-e10368/',
  '/es/compare/borosilicate-glass-304-stainless-vs-bpa-free-substitute-plastics-e10368/',
  '/pt/compare/borosilicate-glass-304-stainless-vs-bpa-free-substitute-plastics-e10368/',
  '/zh-cn/compare/borosilicate-glass-304-stainless-vs-bpa-free-substitute-plastics-e10368/',
  '/ja/compare/borosilicate-glass-304-stainless-vs-bpa-free-substitute-plastics-e10368/',
];

const METRICS = {
  totalPagesBuilt: 13612,
  totalLinksAudited: 1657232,
  deadLinksDetected: 0,
  i18nChecksPassed: 204322,
  i18nLegacyWarnings: 764,
  wave149SchemaChecksPassed: 715,
  seoCompliantTools: 845,
  sitemapUrls: 11969,
  indexNowDedupUrls: 12057,
  indexNowPriorityConsumerUrls: 3702,
  consumerToolsIndexed: 118,
  consumerToolsAllowlistWorkingTree: 92,
  totalBlogGuides: 224,
  totalLocalizedArticles: 1120,
  totalComparisons: 388,
  totalLocalizedComparisons: 1940,
  slugParity: '100%',
};

// 1. Update logs/autonomous-growth-history.json
const histPath = path.join(ROOT, 'logs/autonomous-growth-history.json');
const hist = JSON.parse(fs.readFileSync(histPath, 'utf8'));
hist.last_updated = NOW;

const wave149Task = {
  task_id: 'TOOL-CONSUMER-176',
  title: 'Wave 149: High-Intent CHC, EU 2026/2695 MOAH & EFSA e10368 Comparisons (383->388 / 5 langs, +25 pages -> 13,612 pages)',
  target_vertical: 'comparisons',
  status: 'completed',
  started_at: NOW,
  completed_at: NOW,
  milestones: [
    {
      id: 'm1',
      title: 'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (383 -> 388, 1,940 localized comparisons) covering CHC vs. HTST (21 CFR § 1240.61, 72°C / 15 s PMO) & HPH, rotary SPR (σ=0.24, 12 kW shear, +2.76°C) vs. multi-orifice tungsten-carbide venturi plates (σ=0.10, 0 kW rotor, +1.74°C @ η=58%), borosilicate glass / 304 stainless vs. printed recycled paperboard dry-food cartons (Reg. (EU) 2026/2695 C10–C50 MOAH 0.50–10.0 mg/kg Jan 1, 2027), PFAS-free functional-barrier cartons vs. unlined recycled food boxes (Reg. 2026/2695, 2026/2696, Rec. 2026/2698, PPWR 2025/40), and glass / 304 stainless vs. BPA-free substitute plastics (EFSA Journal 2026;24(10):e10368 backing Reg. (EU) 2024/3190)',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'Populate canonical technicalSpecs in src/data/specs/compare.cjs (383 -> 388)',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Add localized migrationPredictor tool card & wire contextual tool routing (commercialChc, migrationPredictor, cannedFoodBpa) in EN + [lang] compare templates; verify Wave 149 schema suite (715/715 pass --dist)',
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors across 13,612 pages, 0 dead links across 1,657,232 hrefs, 204,322 i18n checks & 100% slug parity',
      status: 'completed',
    },
  ],
  delivered_urls: DELIVERED_URLS,
  verification_metrics: METRICS,
  ...(COMMIT_HASH ? { commit: COMMIT_HASH } : {}),
};

hist.completed_tasks = hist.completed_tasks.filter((t) => t.task_id !== 'TOOL-CONSUMER-176');
hist.completed_tasks.unshift(wave149Task);

const nextWave150 = {
  task_id: 'TOOL-CONSUMER-177',
  title: 'Wave 150: Core Consumer Security/SEO Audit, Allowlist Reconciliation & High-Impact Safety Guides (224->227 / 5 langs, 1,135 localized articles)',
  target_vertical: 'blog-guides',
  status: 'pending',
  prerequisites: ['TOOL-CONSUMER-176'],
  milestones: [
    {
      id: 'm1',
      title: 'Verify clean reconciliation of concurrent AdSense / consumer-tools-allowlist.json (118->92) changes and confirm fresh build + live deploy',
      status: 'pending',
    },
    {
      id: 'm2',
      title: 'Publish 3 authoritative non-duplicate consumer kitchen safety guides across 5 languages (224 -> 227, 1,135 localized articles) grounded in current FDA/CPSC/EFSA alerts',
      status: 'pending',
    },
    {
      id: 'm3',
      title: 'Wire blog hubs, contextual tool routing, RSS, llms.txt, README.md & Wave 150 schema suite',
      status: 'pending',
    },
    {
      id: 'm4',
      title: 'Verify 0 build errors and 0 dead links across 13,627+ pages',
      status: 'pending',
    },
  ],
};

hist.current_active_task = nextWave150;
hist.upcoming_task_queue = [
  {
    task_id: nextWave150.task_id,
    title: nextWave150.title,
    target_vertical: nextWave150.target_vertical,
  },
];
hist.published_topics = 224;
hist.published_comparisons = 388;
hist.total_completed_tasks = hist.completed_tasks.length;
hist.total_pages_indexed = 13612;

const existingRecent = Array.isArray(hist.recent_completed_tasks) ? hist.recent_completed_tasks : [];
hist.recent_completed_tasks = [
  wave149Task,
  ...existingRecent.filter((t) => t.task_id !== 'TOOL-CONSUMER-176').slice(0, 9),
];

fs.writeFileSync(histPath, JSON.stringify(hist, null, 2) + '\n', 'utf8');
console.log(`Updated logs/autonomous-growth-history.json (completed_tasks=${hist.total_completed_tasks}, pages=${hist.total_pages_indexed})`);

// 2. Update logs/website_growth_roadmap.json
const roadPath = path.join(ROOT, 'logs/website_growth_roadmap.json');
const road = JSON.parse(fs.readFileSync(roadPath, 'utf8'));
road.lastUpdated = NOW;
road.last_updated = NOW;

const w149Idx = road.waves.findIndex((w) => w.id === 'wave-149');
const w149Obj = {
  id: 'wave-149',
  name: 'Wave 149: High-Intent CHC, EU 2026/2695 MOAH & EFSA e10368 Comparisons (383→388 / 5 langs, +25 pages -> 13,612 pages)',
  status: 'COMPLETED',
  completedAt: NOW,
  tasks: [
    'Publish 5 peer-reviewed & regulatory-grounded comparisons across 5 languages (383 -> 388, 1,940 localized comparisons)',
    'Populate canonical technicalSpecs in src/data/specs/compare.cjs (383 -> 388) and wire migrationPredictor + commercialChc + cannedFoodBpa routing',
    'Verify 715/715 Wave 149 schema & dist checks, 204,322 i18n checks, 11,969 sitemap URLs & 12,057 IndexNow dry-run URLs',
    'Full production build and link integrity audit (13,612 pages, 1,657,232 hrefs, 0 errors, 0 dead links)',
  ],
};
if (w149Idx >= 0) {
  road.waves[w149Idx] = w149Obj;
} else {
  road.waves.push(w149Obj);
}

if (!road.waves.some((w) => w.id === 'wave-150')) {
  road.waves.push({
    id: 'wave-150',
    name: 'Wave 150: Allowlist Reconciliation & 3 High-Impact Consumer Safety Guides (224→227 / 5 langs, 1,135 articles)',
    status: 'QUEUED',
    tasks: [
      'Reconcile concurrent AdSense / allowlist edits and verify clean build + deploy',
      'Publish 3 authoritative consumer safety guides across 5 languages (224 -> 227, 1,135 localized articles)',
      'Wire blog hubs, contextual routing, RSS, llms.txt, README.md & Wave 150 schema suite',
      'Full production build and link integrity audit (0 errors, 0 dead links)',
    ],
  });
}

road.completed_waves = 149;
road.current_wave = 'wave-150';
road.total_pages = 13612;
road.total_guides = 224;
road.total_comparisons = 388;

fs.writeFileSync(roadPath, JSON.stringify(road, null, 2) + '\n', 'utf8');
console.log('Updated logs/website_growth_roadmap.json (completed_waves=149, current_wave=wave-150)');
