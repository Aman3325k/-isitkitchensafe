'use strict';
/**
 * Wave 102 — Tool #95 Elevation: commercial-soft-serve-listeria-modeler
 * TOOL-CONSUMER-129, Milestone 1
 *
 * Actions:
 *  1. Append 'commercial-soft-serve-listeria-modeler' to consumer-tools-allowlist.json
 *  2. Add featured hero spotlight in src/pages/tools/index.astro (en)
 *  3. Add featured hero spotlight in src/pages/[lang]/tools/index.astro (es/pt/zh-cn/ja)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOOL_SLUG = 'commercial-soft-serve-listeria-modeler';

// ─── 1. Consumer allowlist ────────────────────────────────────────────────────
const allowlistPath = path.join(ROOT, 'src/data/consumer-tools-allowlist.json');
const allowlist = JSON.parse(fs.readFileSync(allowlistPath, 'utf8'));
if (!allowlist.includes(TOOL_SLUG)) {
  allowlist.push(TOOL_SLUG);
  fs.writeFileSync(allowlistPath, JSON.stringify(allowlist, null, 2) + '\n', 'utf8');
  console.log(`✅  Allowlist updated → ${allowlist.length} tools (added #${allowlist.length}: ${TOOL_SLUG})`);
} else {
  console.log(`ℹ️  ${TOOL_SLUG} already in allowlist (${allowlist.length} tools)`);
}

// ─── 2. EN tools hub spotlight ───────────────────────────────────────────────
// Insert BEFORE the first existing spotlight entry (commercial-ice-machine is the current lead)
const enHubPath = path.join(ROOT, 'src/pages/tools/index.astro');
let enHub = fs.readFileSync(enHubPath, 'utf8');

const NEW_SPOTLIGHT_EN = `  {
    slug: 'commercial-soft-serve-listeria-modeler',
    isNew: true,
    badge: 'FDA 2022 § 4-402.12 · 150°F/30 min · Listeria D-Value',
    badgeClass: 'bg-amber-700 text-white',
    title: 'Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler',
    desc: 'Model overnight pasteurization failure kinetics, psychrotolerant Listeria monocytogenes sessile biofilm D-value shift (0.2 → 2.8 min at 65.6°C), Delrin scraper micro-groove harborage, and FDA Food Code 2022 § 4-402.12 dispensing-lockout compliance.',
    cta: 'Model Soft-Serve Safety',
    ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'
  },
`;

// Find the featuredHeroTools array opening and insert after it
const SPOTLIGHT_ANCHOR = `const featuredHeroTools: SpotlightTool[] = [
`;
if (enHub.includes(NEW_SPOTLIGHT_EN.trim().split('\n')[0].trim())) {
  console.log('ℹ️  EN hub spotlight already present — skipping');
} else if (enHub.includes(SPOTLIGHT_ANCHOR)) {
  enHub = enHub.replace(SPOTLIGHT_ANCHOR, SPOTLIGHT_ANCHOR + NEW_SPOTLIGHT_EN);
  fs.writeFileSync(enHubPath, enHub, 'utf8');
  console.log('✅  EN tools hub spotlight injected');
} else {
  console.error('❌  EN hub: featuredHeroTools anchor not found — skipping spotlight injection');
}

// ─── 3. i18n tools hub spotlight (es/pt/zh-cn/ja) ───────────────────────────
const i18nHubPath = path.join(ROOT, 'src/pages/[lang]/tools/index.astro');
let i18nHub = fs.readFileSync(i18nHubPath, 'utf8');

// The i18n hub has per-lang spotlight arrays. We need to add the soft-serve entry.
// Look for the SPOTLIGHT_CONFIGS or FEATURED_TOOLS_* pattern used for ice machine
// and inject at the same relative position.

// Strategy: insert a new entry before the ice machine entry in all lang blocks
// by finding the first occurrence of the ice machine spotlight slug in the i18n hub
const ICE_MACHINE_SPOTLIGHT_PATTERN = `slug: 'commercial-ice-machine-biofilm-modeler',`;
const occurrences = [];
let searchFrom = 0;
while (true) {
  const idx = i18nHub.indexOf(ICE_MACHINE_SPOTLIGHT_PATTERN, searchFrom);
  if (idx === -1) break;
  occurrences.push(idx);
  searchFrom = idx + 1;
}
console.log(`ℹ️  Found ${occurrences.length} ice-machine spotlight occurrences in i18n hub`);

if (occurrences.length === 0) {
  console.log('⚠️  i18n hub: no ice-machine spotlight found — skipping i18n spotlight');
} else {
  // For each occurrence, find the start of the block (the opening `{` preceding the slug)
  // and insert the new soft-serve entry just before it
  const SS_SPOTLIGHT_EN = `  {
    slug: 'commercial-soft-serve-listeria-modeler',
    isNew: true,
    badge: 'FDA 2022 § 4-402.12 · 150°F/30 min · Listeria D-Value',
    badgeClass: 'bg-amber-700 text-white',
    title: 'Commercial Soft-Serve Listeria Persistence Modeler',
    desc: 'Model overnight pasteurization failure kinetics, sessile Listeria biofilm D-value shift, Delrin scraper micro-groove harborage, and FDA § 4-402.12 dispensing-lockout compliance.',
    cta: 'Model Soft-Serve Safety',
    ctaClass: 'bg-amber-700 hover:bg-amber-800 text-white'
  },
`;
  if (i18nHub.includes(`slug: '${TOOL_SLUG}'`)) {
    console.log('ℹ️  i18n hub spotlight already present — skipping');
  } else {
    // Insert before first occurrence
    const firstOccIdx = occurrences[0];
    // Walk back to find the opening `{` for this block
    let blockStart = firstOccIdx;
    while (blockStart > 0 && i18nHub[blockStart] !== '{') blockStart--;
    // Insert before this block
    i18nHub = i18nHub.slice(0, blockStart) + SS_SPOTLIGHT_EN + i18nHub.slice(blockStart);
    fs.writeFileSync(i18nHubPath, i18nHub, 'utf8');
    console.log('✅  i18n tools hub spotlight injected');
  }
}

console.log('\n🎉  Tool #95 elevation complete.');
