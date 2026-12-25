#!/usr/bin/env node
'use strict';

/**
 * Wave 131 (TOOL-CONSUMER-158):
 * Adds 5 peer-reviewed & regulatory-grounded comparisons across all 5 languages
 * (338 -> 343 comparisons, +25 localized pages -> 13,252 total pages)
 * and appends canonical technicalSpecs to src/data/specs/compare.cjs.
 *
 * Idempotent: re-running replaces matching Wave 131 slugs cleanly without duplicates.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave131Slugs = [
  'gas-rotisserie-oven-vs-electric-rotisserie-oven-pah',
  'sealed-personal-blender-cup-vs-vented-pitcher-blender',
  'spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven',
  'water-bath-grease-trough-vs-dry-drip-pan-rotisserie',
  '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan',
];

const SHARED_LINKS = {
  'gas-rotisserie-oven-vs-electric-rotisserie-oven-pah': {
    relatedComparisons: [
      'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
      'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
    ],
    relatedItems: [
      '/tools/commercial-rotisserie-creosote-modeler/',
      '/tools/commercial-charbroiler-pah-modeler/',
      '/tools/range-hood-extraction-efficiency-modeler/',
    ],
  },
  'sealed-personal-blender-cup-vs-vented-pitcher-blender': {
    relatedComparisons: [
      'immersion-blender-vs-countertop-blender-hot-soup',
      'tritan-vs-borosilicate-glass-blender-jar',
      'stainless-steel-vs-plastic-blender-jar',
      'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
    ],
    relatedItems: [
      '/tools/product-recalls-scanner/',
      '/tools/blender-blade-cavitation-safety-modeler/',
      '/tools/plastic-blender-jar-hydrolysis-modeler/',
    ],
  },
  'spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven': {
    relatedComparisons: [
      'basket-air-fryer-vs-french-door-air-fryer-oven',
      'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
      'hot-surface-igniter-vs-spark-ignition-gas-oven',
      'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
    ],
    relatedItems: [
      '/tools/product-recalls-scanner/',
      '/tools/air-fryer-pah-resuspension-modeler/',
      '/tools/kitchen-fire-emergency-guide/',
    ],
  },
  'water-bath-grease-trough-vs-dry-drip-pan-rotisserie': {
    relatedComparisons: [
      'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
      'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
    ],
    relatedItems: [
      '/tools/commercial-rotisserie-creosote-modeler/',
      '/tools/range-hood-extraction-efficiency-modeler/',
      '/tools/kitchen-fire-emergency-guide/',
    ],
  },
  '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan': {
    relatedComparisons: [
      'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
      'aluminum-foil-vs-glass-baking-dish-acidic-foods',
      'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
      'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
    ],
    relatedItems: [
      '/tools/aluminum-foil-acidic-leaching-simulator/',
      '/tools/commercial-rotisserie-creosote-modeler/',
      '/tools/commercial-charbroiler-pah-modeler/',
    ],
  },
};

function attachLinks(slug, obj) {
  return {
    slug,
    ...obj,
    relatedComparisons: SHARED_LINKS[slug].relatedComparisons,
    relatedItems: SHARED_LINKS[slug].relatedItems,
  };
}

const DATA_BY_LOCALE = {
  en: [
    attachLinks('gas-rotisserie-oven-vs-electric-rotisserie-oven-pah', {
      category: 'cooking-method',
      item1: 'Commercial Gas Infrared / Flame Rotisserie Oven',
      item2: 'Sealed Electric Convection Rotisserie Oven',
      winner: 'item2',
      verdict:
        'For lower PAH emissions, zero indoor NO2/CO combustion byproducts, and tighter creosote control, sealed electric convection rotisserie ovens outperform open-flame gas infrared rotisseries. When poultry fat drips onto >500°C gas infrared ceramic tiles or open burner tubes, pyrolysis forms polycyclic aromatic hydrocarbons (PAHs) and pushes volatilized lipids into exhaust ducts. Under NFPA 96 (2024) Table 12.4, ducts must be cleaned to bare metal (≤0.002 in / 50 µm residual) once grease hits 0.078 in (2.0 mm / 2,000 µm), and fan housings trigger at 0.125 in (3,175 µm). Gas ovens still excel for high-throughput visual char, yet require dedicated Type I hoods maintaining ≥1,500 FPM transport velocity, UL 1046 baffle filters, and UL 300 wet chemical fire suppression.',
      table: [
        {
          aspect: 'Pyrolysis & PAH Risk',
          item1Value: 'Elevated when fat hits >500°C gas ceramic/flame surfaces; monitor vs. EU 2023/915 (2.0 µg/kg BaP / 12.0 µg/kg PAH4 std.)',
          item2Value: 'Lower peak hot-spot pyrolysis with shielded electric elements; less flare-up smoke when pan stays drained',
        },
        {
          aspect: 'Indoor Combustion Gases',
          item1Value: 'Emits NO2, CO, and trace benzene; strictly requires exterior-ducted NFPA 96 Type I exhaust',
          item2Value: 'ZERO fuel combustion NO2/CO; certain grease-limited electric units qualify for UL 710B ventless review (AHJ permitting)',
        },
        {
          aspect: 'Fat Autoignition & Flare-Ups',
          item1Value: 'Poultry fat flashes at 315°C–330°C & autoignites at 360°C–390°C; cracked emitters worsen hot spots',
          item2Value: 'Sealed tubular heaters reduce direct open-flame contact, though pooled 180°C grease still carries Class K risk',
        },
        {
          aspect: 'NFPA 96 (2024) Creosote Trigger',
          item1Value: '0.078 in (2,000 µm) duct / 0.125 in (3,175 µm) fan housing; bare metal ≤50 µm after cleaning',
          item2Value: 'Identical Table 12.4 limits whenever cooking produces grease-laden vapors',
        },
        {
          aspect: 'Worker Exposure Limits (CTPV / Acrolein)',
          item1Value: 'CTPV: OSHA 0.2 / NIOSH 0.1 mg/m³; Acrolein: OSHA & NIOSH 0.1 ppm (STEL 0.3), ACGIH 0.1 ppm C',
          item2Value: 'Same OSHA/NIOSH/ACGIH exposure limits, easier to stay below with steady ≥1,500 FPM capture',
        },
        {
          aspect: 'FDA Food Code Ventilation Rules',
          item1Value: 'Requires § 4-301.14 adequate hood, § 4-204.11 drip prevention & § 4-202.18 cleanable filters',
          item2Value: 'Requires identical § 4-301.14, § 4-204.11 & § 4-202.18 compliance for food-zone protection',
        },
      ],
      item1Pros: [
        'Fast radiant browning and signature blistered skin prized in high-volume supermarket delis',
        'Immediate burner modulation with strong recovery during continuous batch reloading',
        'Lower utility electricity demand in buildings with existing high-capacity natural gas or LP lines',
      ],
      item2Pros: [
        'Eliminates indoor NO2, CO, and gas delayed-ignition burner hazards',
        'Shielded heating elements cut direct flare-up pyrolysis of dripping poultry lipids',
        'Easier temperature uniformity reduces localized >360°C grease scorching and acrolein irritating fumes',
      ],
      useCases: [
        'Choose electric convection rotisseries in mall kiosks, small cafés, and tight urban kitchens minimizing combustion exhaust.',
        'Choose gas infrared rotisseries only under full NFPA 96 Type I hoods (≥1,500 FPM) with daily emitter inspection and UL 300 suppression.',
        'Verify cooked chicken reaches 165°F (73.9°C) internal core temperature in the innermost thigh, wing, and thickest breast.',
      ],
      safetyNotes: [
        'Replace cracked gas ceramic infrared emitters before lighting the next batch to prevent uneven flame impingement and flare-ups.',
        'Never allow exhaust grease to exceed NFPA 96 Table 12.4 triggers: 0.078 in (2.0 mm / 2,000 µm) in ducts or 0.125 in (3,175 µm) on fan housings.',
        'Seat UL 1046 stainless baffle filters tightly with zero bypass gaps and confirm active UL 300 wet chemical fire suppression.',
      ],
      faqs: [
        {
          question: 'Do electric rotisserie ovens still require NFPA 96 grease cleaning?',
          answer: 'Yes. Any cooking equipment generating grease-laden vapors falls under NFPA 96 (2024) Table 12.4: ducts trigger mandatory bare-metal cleaning (≤50 µm residual) at 0.078 in (2.0 mm / 2,000 µm), and fan housings trigger at 0.125 in (3,175 µm).',
        },
        {
          question: 'What PAH limits apply to smoked or roasted meats under EU Regulation 2023/915?',
          answer: 'Commission Regulation (EU) 2023/915 replaced EU 835/2011 and sets standard smoked-meat ceilings of 2.0 µg/kg Benzo[a]pyrene (BaP) and 12.0 µg/kg PAH4. Higher limits of 5.0 / 30.0 µg/kg apply only to eligible traditional-smoking derogations.',
        },
        {
          question: 'Why does poultry fat ignite inside gas rotisserie ovens?',
          answer: 'Rendered poultry fat flashes near 315°C–330°C and autoignites between 360°C and 390°C (680°F–734°F). Direct drips hitting >500°C infrared burners or stagnant debris pools trigger Class K flare-ups and thick creosote deposition downstream.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Gas Infrared Radiant Flame vs. Shielded Electric Convection',
          threshold: 'Fat Autoignition: 360°C–390°C | NFPA 96 Duct: 0.078 in (2,000 µm) | ≥1,500 FPM',
          details: 'Direct lipid contact on >500°C gas emitters accelerates PAH pyrolysis and thermophoretic duct creosote below 1,500 FPM; electric units cut combustion NO2/CO.',
        },
        safetyStandard: {
          organization: 'NFPA / EU / OSHA / NIOSH / FDA',
          standard: 'NFPA 96 (2024) Table 12.4, Reg. (EU) 2023/915, UL 300 & FDA § 4-301.14 / 4-204.11 / 4-202.18',
          citation: 'Governs grease depth triggers (≤50 µm residual), standard smoked meat BaP/PAH4 limits (2.0 / 12.0 µg/kg), and CTPV/acrolein worker limits.',
        },
        applianceSpecs: {
          parameter: 'Commercial Rotisserie Exhaust & Inspection Standard',
          guideline: 'Maintain ≥1,500 FPM Type I capture, daily drain flushing, seated UL 1046 baffles, and active UL 300 suppression; swap cracked ceramic emitters promptly.',
        },
      },
    }),

    attachLinks('sealed-personal-blender-cup-vs-vented-pitcher-blender', {
      category: 'appliance-safety',
      item1: 'Sealed Screw-On Personal / Bullet Blender Cup',
      item2: 'Vented Full-Size Countertop Pitcher Blender',
      winner: 'item2',
      verdict:
        'For hot soups, fibrous long blends, and any carbonated ingredients, a vented full-size countertop pitcher blender is far safer than a sealed screw-on personal bullet cup. Sealed cups trap friction heat and vapor with zero pressure relief—and damaged rims dramatically elevate rupture risk. On December 10, 2026, Capital Brands and CPSC announced Recall #27-122 covering ~31.5 million U.S. Nutribullet 600W and 900W personal blenders (plus ~782,914 in Canada, sold Mar 2012–Nov 2026) after 1,350+ incident reports and 330+ injuries (lacerations and 1st/2nd-degree burns) linked to rim dents, chips, cracks, or notches enabling forcible blade-cup separation.',
      table: [
        {
          aspect: 'Pressure Relief / Venting',
          item1Value: 'ZERO vent — fully sealed vessel pressurizes from friction heat, warm liquids, or CO2',
          item2Value: 'Removable center lid plug vents steam and vapor safely at atmospheric pressure',
        },
        {
          aspect: 'CPSC Recall #27-122 Exposure',
          item1Value: '~31.5M U.S. (+~782,914 Canada) Nutribullet 600W/900W units; 1,350+ incidents & 330+ injuries',
          item2Value: 'No sealed-thread ejection failure mode when center cap is removed and covered with a towel',
        },
        {
          aspect: 'Hot Liquid & Fizzy Drink Safety',
          item1Value: 'PROHIBITED — never blend hot, warm, or carbonated liquids inside sealed bullet cups',
          item2Value: 'Allowed at ≤1/2 fill with vent cap removed, folded towel held firmly, starting on lowest speed',
        },
        {
          aspect: 'Maximum Single Blend Cycle',
          item1Value: 'Strictly ≤1 minute per cycle to prevent friction-driven over-pressurization',
          item2Value: 'Better thermal dissipation in larger vented cavity (still monitor motor/liquid temp)',
        },
        {
          aspect: 'Rim & Thread Fatigue Sensitivity',
          item1Value: 'Dents, chips, cracks, or notches break the threaded seal; inspect under bright light every use',
          item2Value: 'No load-bearing pressurized screw collar holding rotating blades underneath fluid',
        },
        {
          aspect: 'Active Manufacturer Remedy',
          item1Value: 'Photo-upload free replacement cup at Nutribullet.com (866-204-6110 / CapitalBrands5077@sedgwick.com)',
          item2Value: 'Routine gasket & crack inspection; verify brand/model in recall scanner before use',
        },
      ],
      item1Pros: [
        'Compact single-serve convenience for cold smoothies, iced shakes, and chilled sauces under 60 seconds',
        'Lightweight cups double as travel tumblers, reducing cleanup dishes',
        'Strong vortex torque efficiently pulverizes frozen berries and small seeds when cold and undamaged',
      ],
      item2Pros: [
        'Vented lid prevents explosive steam/CO2 pressurization and forcible cup-blade ejection',
        'Eliminates bottom-threaded seal rim failure hazards highlighted by CPSC Recall #27-122',
        'Handles larger family batches and warm purees safely when filled ≤1/2 with vent cap open',
      ],
      useCases: [
        'Reserve sealed personal cups strictly for cold, non-carbonated blends ≤1 minute with verified undamaged rims.',
        'Switch to a vented countertop pitcher (or an open-pot immersion blender) for warm soups, sauces, or nut butters.',
        'If you own a Nutribullet 600W/900W with rim damage, stop using it immediately and submit photos BEFORE discarding.',
      ],
      safetyNotes: [
        'Check the underside of your power base for "600W" or "900W" with "Nutribullet" on the front—affected units were sold Mar 2012–Nov 2026 at Walmart, Target, Home Depot, Best Buy, and Amazon.',
        'Do NOT throw away a damaged recalled cup until your recall claim and photo upload at Nutribullet.com are approved by Capital Brands.',
        'Hand-wash personal blender rims gently and avoid high-heat dishwasher dry cycles or forced blade-collar threading that notch plastic rims.',
      ],
      faqs: [
        {
          question: 'How do I check if my Nutribullet is in CPSC Recall #27-122?',
          answer: 'Look for "Nutribullet" on the front of the power base and "600W" or "900W" embossed on the underside. Recall #27-122 (Dec 10, 2026) covers ~31.5M U.S. units (+~782,914 Canada) sold Mar 2012–Nov 2026. Inspect every cup rim under bright light for dents, chips, cracks, or notches.',
        },
        {
          question: 'What is the free remedy for a damaged Nutribullet cup rim?',
          answer: 'Stop using it immediately and keep it until approved. Upload a photo of the rim damage at Nutribullet.com (product recalls), call 866-204-6110 (Mon–Fri, 8 a.m.–5 p.m. ET), or email CapitalBrands5077@sedgwick.com for a free replacement cup, updated instructions, and warning sticker.',
        },
        {
          question: 'Why are hot soups dangerous even in undamaged personal blender cups?',
          answer: 'Personal bullet cups are sealed pressure vessels with no steam vent. Blending hot soup, warm tea, or carbonated drinks rapidly expands vapor and CO2 inside, violently separating the cup from the blade base and causing lacerations or 1st/2nd-degree burns.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Unvented Sealed Pressure Vessel vs. Atmospheric Vented Pitcher',
          threshold: '≤1 min blend limit | ZERO hot/warm/CO2 liquids | 330+ injuries (CPSC #27-122)',
          details: 'Friction heat and rim dents/chips/notches on sealed screw-on cups cause over-pressurization and forcible blade-cup separation during operation.',
        },
        safetyStandard: {
          organization: 'CPSC / Capital Brands',
          standard: 'CPSC Recall #27-122 (Dec 10, 2026) — Nutribullet 600W & 900W',
          citation: 'Covers ~31.5M U.S. (+~782,914 Canada) units sold Mar 2012–Nov 2026; 1,350+ incident reports and 330+ cut/burn injuries.',
        },
        applianceSpecs: {
          parameter: 'Safe Personal Blender Inspection & Claim Protocol',
          guideline: 'Inspect rims under bright light, blend cold ingredients ≤1 min, keep damaged cups for photo claim at Nutribullet.com / 866-204-6110.',
        },
      },
    }),

    attachLinks('spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven', {
      category: 'appliance-safety',
      item1: 'Spring-Loaded French-Door Countertop Air Fryer Oven',
      item2: 'Positive-Detent Drop-Down Single-Door Air Fryer Oven',
      winner: 'item2',
      verdict:
        'A counterbalanced, positive-detent drop-down single-door air fryer oven offers measurably lower forearm-burn risk than a spring-loaded French-door countertop oven. Dual outward-swinging French doors held by high-tension springs can snap shut across hands and wrists if bumped by an elbow or utensil at 200°C (400°F). In November 2026, CPSC Recall #27-069 covered ~176,000 (175,951) Gourmia GTF7530 9-Slice Digital Air Fryer Ovens (UPC 810002862779, Target exclusive, Oct 2021–June 2026) following 57 unexpected-closure reports and 40 burn injuries. Meanwhile, October 2026’s separate Kalorik MAXX unilateral CPSC warning had no manufacturer remedy and advised disposal.',
      table: [
        {
          aspect: 'Door Return / Snap-Shut Risk',
          item1Value: 'Spring-loaded dual doors can trip past detent when bumped, slamming hot glass on wrists',
          item2Value: 'Gravity-assisted bottom hinge rests downward with positive open stop away from arms',
        },
        {
          aspect: 'CPSC Recall #27-069 (Gourmia GTF7530)',
          item1Value: '~176,000 (175,951) units, UPC 810002862779, 57 incidents & 40 hand/wrist burns (Target)',
          item2Value: 'Not implicated in dual French-door spring-closure recall mechanisms',
        },
        {
          aspect: 'Kalorik MAXX Oct 2026 Distinction',
          item1Value: 'Separate unilateral CPSC warning — importers ceased operations, disposal advised (no repair kit)',
          item2Value: 'Verify any single-door model individually via CPSC recalls database before use',
        },
        {
          aspect: 'Remedy Availability',
          item1Value: 'Gourmia GTF7530: free mail-in doorstop repair kit via gourmia.com/recall.asp / 888-834-0092',
          item2Value: 'Inspect hinge screws and open-detent latch quarterly; stop use if door drifts upward',
        },
        {
          aspect: 'Hot-Rack Reach Clearance',
          item1Value: 'Narrower side reach corridor puts exposed wrists directly between two hot glass panes',
          item2Value: 'Open flat front access; requires watching front door edge when leaning forward',
        },
        {
          aspect: 'Interior Material Compatibility',
          item1Value: 'Often pairs with uncoated 304 stainless wire racks (zero PTFE flaking)',
          item2Value: 'Commonly available with uncoated 304 stainless racks and slide-out crumb trays',
        },
      ],
      item1Pros: [
        'One-handed linked French doors save front-counter swing clearance in shallow kitchens',
        'Usually accommodates bare 304 stainless-steel racks and roasting pans without PTFE coatings',
        'Wide cavity fits 9-slice toast trays, 12-inch pizzas, and compact roasting birds',
      ],
      item2Pros: [
        'Eliminates side-mounted taut door springs capable of snapping hot panes sideways onto forearms',
        'Gravity-supported downward hinge stays predictably open at 90° during tray flipping',
        'Provides wide horizontal access to stabilize heavy sheet pans with two gloved hands',
      ],
      useCases: [
        'Choose a positive-detent drop-down oven (or pull-out basket air fryer) in households with kids, cramped counters, or frequent flipping.',
        'If you own a Gourmia GTF7530 French-door oven, stop using it until you install the free Gourmia mail-in doorstop repair kit.',
        'If you own a Kalorik MAXX or MAXX Advance French-door oven cited in the Oct 2026 CPSC warning, stop use and dispose rather than donating.',
      ],
      safetyNotes: [
        'Verify your Gourmia rating label on the back or bottom for Model GTF7530 and UPC 810002862779 (~$150 at Target/Target.com, Oct 2021–June 2026).',
        'Order the free repair kit at www.gourmia.com/recall.asp or 888-834-0092 (Mon–Fri, 9 a.m.–5 p.m. ET) before resuming cooking.',
        'Always wear insulated oven mitts extending past the wrist and pull racks halfway onto a flat heat-safe silicone pad.',
      ],
      faqs: [
        {
          question: 'What distinguishes Gourmia GTF7530 (Recall #27-069) from Kalorik MAXX?',
          answer: 'Gourmia GTF7530 (Nov 2026, CPSC #27-069, ~176,000 units sold exclusively at Target) has an active free mail-in doorstop repair kit. October 2026’s Kalorik MAXX/MAXX Advance warning has no recall repair kit because original importers ceased operations, so CPSC advised disposal.',
        },
        {
          question: 'How many burns were reported on the Gourmia GTF7530 oven?',
          answer: 'Gourmia received 57 reports of the spring-loaded French doors unexpectedly closing, including 40 burn injuries to consumers’ hands and wrists.',
        },
        {
          question: 'What makes a drop-down air fryer oven safer to reach into?',
          answer: 'A counterbalanced bottom-hinged door opens downward with gravity holding it flat against a positive stop, avoiding lateral taut-spring snap-back across bare forearms while sliding trays at 200°C (400°F).',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Spring-Loaded Dual French Hinge vs. Gravity-Assisted Bottom Hinge',
          threshold: 'Operating Temp: ~200°C (400°F) | GTF7530: 57 incidents / 40 wrist-hand burns',
          details: 'Slight elbow/utensil bump past spring detent snaps hot glass edges across forearms; bottom-hinged stops resist accidental horizontal closure.',
        },
        safetyStandard: {
          organization: 'CPSC / Gourmia',
          standard: 'CPSC Recall #27-069 (Nov 2026) — Model GTF7530 (UPC 810002862779)',
          citation: 'Covers ~176,000 (175,951) Target-exclusive units (Oct 2021–June 2026); free mail-in doorstop kit vs. Oct 2026 Kalorik MAXX disposal warning.',
        },
        applianceSpecs: {
          parameter: 'Countertop Oven Burn-Prevention & Remedy Protocol',
          guideline: 'Order free kit at gourmia.com/recall.asp or 888-834-0092; use forearm-length oven mitts and verify open-door detents before reaching in.',
        },
      },
    }),

    attachLinks('water-bath-grease-trough-vs-dry-drip-pan-rotisserie', {
      category: 'cooking-method',
      item1: 'Sloped Water-Bath / Self-Draining Rotisserie Grease Trough',
      item2: 'Static Dry Drip Pan Under Rotisserie Burners',
      winner: 'item1',
      verdict:
        'A sloped water-bath or self-draining rotisserie grease trough is dramatically safer than a static dry drip pan sitting underneath radiant burners. Dry pans accumulate 10–20 L of rendered poultry fat hovering around 180°C–220°C alongside skin and bone debris—creating a severe Class K pool-fire hazard because poultry fat flashes at 315°C–330°C and autoignites at 360°C–390°C (680°F–734°F). Maintaining water cooling and active drainage below the skewered birds sharply suppresses volatilized lipid aerosols, smoke/acrolein, and thermophoretic duct creosote relative to NFPA 96 (2024) Table 12.4 limits.',
      table: [
        {
          aspect: 'Class K Pool-Fire Risk',
          item1Value: 'Water layer thermally buffers dripping fat below its 315°C–330°C flash point and drains continuously',
          item2Value: 'CRITICAL — stagnant 10–20 L pools of 180°C+ fat near burners can flash & autoignite (360°C–390°C)',
        },
        {
          aspect: 'Grease Vapor & Creosote Generation',
          item1Value: 'Suppressed lipid volatilization slows duct deposition toward 0.078 in (2,000 µm) NFPA 96 trigger',
          item2Value: 'Continuous hot-fat re-boiling pumps dense aerosols into hood, fouling baffles and ducts faster',
        },
        {
          aspect: 'Acrolein & PAH Pyrolysis',
          item1Value: 'Lower pan temperature cuts glycerol dehydration into acrolein (OSHA/NIOSH 0.1 ppm) and PAH smoke',
          item2Value: 'Scorched skin debris & dry-baked drippings elevate irritating acrolein and BaP/PAH4 aerosols',
        },
        {
          aspect: 'Debris Clogging & Maintenance',
          item1Value: 'Must clear bone/skin strainers and flush drain every shift to avoid dry-boil or blocked backups',
          item2Value: 'Requires hot-grease mid-shift bailing/skimming — high burn and spill hazard for deli staff',
        },
        {
          aspect: 'FDA Food Code Sanitation Context',
          item1Value: 'Supports § 4-204.11 drip prevention & cleanability when flushed and sanitized daily',
          item2Value: 'Carbonized crusts harbor buildup and complicate end-of-shift degreasing under § 4-202.18',
        },
        {
          aspect: 'Fire Suppression Readiness',
          item1Value: 'Still requires UL 300 wet chemical suppression (e.g., Ansul R-102) & ≥1,500 FPM Type I hood',
          item2Value: 'Mandatory UL 300 suppression + heightened risk of flashover into exhaust ducts',
        },
      ],
      item1Pros: [
        'Dramatically lowers Class K fat pool ignition and flashover risk during multi-hour poultry runs',
        'Reduces indoor acrolein odors, smoke haze, and rapid exhaust-duct creosote buildup',
        'Eliminates perilous lifting and pouring of boiling open pans mid-shift when slope-drained',
      ],
      item2Pros: [
        'Captures concentrated roasting jus for culinary sauces when used briefly in low-heat domestic ovens',
        'Requires no plumbing drain connection or water fill sensor on compact portable units',
        'Simpler stamped construction with zero water-level float switches to descale',
      ],
      useCases: [
        'Standardize sloped water-bath troughs or continuous drain basins on all commercial high-volume rotisseries.',
        'Monitor water level and clear skin/bone strainers every shift so a water-bath trough never boils dry.',
        'Reserve shallow dry drip pans solely for small low-volume home roasting—never stacked under 500°C commercial emitters.',
      ],
      safetyNotes: [
        'NEVER pour water onto an already ignited dry grease pan fire — steam flashes launch burning oil violently across the kitchen.',
        'Drain and flush sloped troughs after every shift so clogged bones or skin cannot trap 10–20 L of superheated fat.',
        'Inspect exhaust ducts against NFPA 96 (2024) Table 12.4: clean to ≤50 µm bare metal at 0.078 in (2.0 mm / 2,000 µm) duct grease or 0.125 in (3,175 µm) fan housing.',
      ],
      faqs: [
        {
          question: 'Why must a rotisserie water-bath trough be cleared of bones and skin daily?',
          answer: 'Blocked drain strainers allow liquid poultry fat to back up and pool near radiant burners (10–20 L at ~180°C), negating the cooling effect of the drain and risking boil-dry autoignition at 360°C–390°C.',
        },
        {
          question: 'Can you add water to a dry rotisserie drip pan after a flare-up starts?',
          answer: 'No—never throw water onto burning grease. Water instantly flashes into ~1,600× steam volume, atomizing burning fat into a fireball. Cut fuel/power, rely on the UL 300 wet chemical system, or use a Class K extinguisher.',
        },
        {
          question: 'How does a water bath help extend NFPA 96 hood cleaning intervals?',
          answer: 'Cooling dripping poultry fat prevents continuous pan-surface re-vaporization, cutting volatilized grease reaching the hood baffles and slowing creosote buildup toward the 0.078 in (2,000 µm) NFPA 96 Table 12.4 trigger.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Water-Buffered Draining Trough vs. Static Radiant Dry Fat Pool',
          threshold: 'Flash: 315°C–330°C | Autoignition: 360°C–390°C | Drain Volume Risk: 10–20 L',
          details: 'Cooling and draining rendered fat keeps lipids well below flashover while suppressing acrolein and thermophoretic duct creosote aerosols.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / OSHA / FDA',
          standard: 'NFPA 96 (2024) Table 12.4, UL 300, FDA § 4-204.11 & OSHA/NIOSH Acrolein 0.1 ppm',
          citation: 'Frames Class K grease pool fire mitigation, bare-metal ≤50 µm duct cleaning thresholds, and safe shift-end drain flushing protocols.',
        },
        applianceSpecs: {
          parameter: 'Rotisserie Grease Basin Daily SOP',
          guideline: 'Verify water level before ignition, clear bone/skin strainers, drain and flush basins every shift, and maintain active UL 300 suppression.',
        },
      },
    }),

    attachLinks('304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', {
      category: 'container-material',
      item1: 'Heavy-Gauge 304 (18/8) Stainless-Steel Rotisserie Drip Pan',
      item2: 'Thin Disposable Aluminum Foil Drip Pan',
      winner: 'item1',
      verdict:
        'Heavy-gauge 304 (18/8) stainless steel decisively outperforms thin disposable aluminum foil drip pans for both commercial rotisseries and frequent home roasting. Thin foil pans buckle easily when lifting 180°C rendered fat, creating severe scald and Class K grease-spill fires—and bare aluminum oxide rapidly corrodes in acidic citrus, wine, or tomato bastes (pH <4.5). EFSA caps tolerable weekly aluminum intake at 1 mg/kg body weight/week, and EU RASFF #2026.3907 (May 4, 2026) flagged excessive aluminum migration from disposable BBQ plates across five countries. Rigid NSF/ANSI 51-compatible 304 stainless steel eliminates warping, leaching, and single-use waste.',
      table: [
        {
          aspect: 'Structural Rigidity Under Hot Fat',
          item1Value: 'Rigid heavy-gauge pan carries heavy 180°C fat loads safely with zero folding or corner buckling',
          item2Value: 'Flexible stamped foil collapses mid-transfer, risking scalding spills and Class K burner fires',
        },
        {
          aspect: 'Acidic Marinade & Baste Leaching',
          item1Value: 'Passivated Cr2O3 surface resists pH <4.5 lemon, vinegar, wine & tomato bastes',
          item2Value: 'Amphoteric Al2O3 strips in acidic/salty bastes → Al migration vs. EFSA 1 mg/kg bw/week TWI',
        },
        {
          aspect: 'EU RASFF 2026 Alert Context',
          item1Value: 'Compliant food-contact grade; CoE CM/Res(2020)9 Ni SRL 0.14 mg/kg',
          item2Value: 'Mirrors EU RASFF #2026.3907 (May 2026) disposable aluminum BBQ plate migration alerts (5 mg/kg Al SRL)',
        },
        {
          aspect: 'Radiant Thermal Stability',
          item1Value: 'Handles 500°C–800°C+ radiant burner zones without melting or pinholing',
          item2Value: 'Thin gauge (0.05–0.12 mm) melts/oxidizes around 660°C or burns through during dry-pan flare-ups',
        },
        {
          aspect: 'Sanitation & NSF/ANSI 51',
          item1Value: 'Commercial dishwasher & caustic degreaser compatible; meets NSF/ANSI 51 food-equipment standards',
          item2Value: 'Single-use only; rough crimped folds trap grease and corrode in alkaline dishwashers',
        },
        {
          aspect: 'Airflow & Flame-Edge Safety',
          item1Value: 'Weighted fitted pan resists shifting under ≥1,500 FPM hood drafts or convection fans',
          item2Value: 'Lightweight trays shift or lift in strong convection/drafts, blocking drains or contacting coils',
        },
      ],
      item1Pros: [
        'Prevents hot-grease buckle spills and Class K flare-ups when removing loaded pans',
        'Non-reactive with acidic poultry brines, vinegar glazes, citrus, and tomato bastes',
        'Repeatedly washable in 180°F commercial dishwashers with zero disposable aluminum waste',
      ],
      item2Pros: [
        'Low upfront purchase price for occasional outdoor drip-only use away from direct flames',
        'Saves scrubbing labor after infrequent holiday roasts (if supported on a rigid steel sheet pan)',
        'Lightweight for transport of cooled, non-acidic dry cooked items',
      ],
      useCases: [
        'Use fitted heavy-gauge 304/316L stainless pans in every commercial rotisserie and regular oven/grill roasting setup.',
        'If using a disposable aluminum pan at home, ALWAYS nest it on a rigid stainless sheet pan for lifting and line acidic marinades with parchment.',
        'Cool rendered poultry fat completely before transfer and wipe excess grease before commercial dishwashing.',
      ],
      safetyNotes: [
        'Do not lift a hot, fat-filled disposable aluminum pan unsupported—it can crease abruptly and dump 180°C grease onto arms or burners.',
        'Avoid marinating or simmering pH <4.5 acidic bastes (lemon, vinegar, tomato, wine) directly against bare aluminum under heat (EFSA 1 mg/kg bw/week TWI).',
        'Never leave empty thin foil trays near gas flames or 500°C+ infrared emitters where rapid melting or dry-grease ignition can occur.',
      ],
      faqs: [
        {
          question: 'Why did EU RASFF #2026.3907 flag disposable aluminum BBQ plates?',
          answer: 'In May 2026, Belgium notified EU RASFF #2026.3907 across five countries after testing detected excessive aluminum migration exceeding the CoE CM/Res(2020)9 5.0 mg/kg specific release limit—highlighting why acidic/salty foods accelerate bare aluminum leaching.',
        },
        {
          question: 'Is stainless steel completely safe with acidic lemon or vinegar poultry bastes?',
          answer: 'Yes. Passivated 304 (18/8) and 316L stainless steel resist organic food acids far better than bare aluminum and meet NSF/ANSI 51 sanitation standards. Avoid prolonged high-salt dry-boiling to prevent chloride pitting.',
        },
        {
          question: 'How can I use a disposable aluminum drip pan more safely at home?',
          answer: 'Place it strictly inside a rigid steel baking sheet so it cannot fold while hot, avoid direct acid-rich bastes if eating the drippings, let fat cool before disposal, and keep it away from open flames.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Heavy-Gauge 304 Stainless Steel vs. Thin Disposable Aluminum Foil',
          threshold: 'Al TWI: 1 mg/kg bw/wk | CoE Al SRL: 5.0 mg/kg | Al Melt: ~660°C vs. SS >1,400°C',
          details: 'Bare Al2O3 corrodes in pH <4.5 salty/acidic bastes and collapses under heavy 180°C fat loads; passivated 304 steel stays rigid and inert.',
        },
        safetyStandard: {
          organization: 'EFSA / EU RASFF / CoE EDQM / NSF',
          standard: 'EFSA 1 mg/kg bw/wk TWI, EU RASFF #2026.3907, CoE CM/Res(2020)9 & NSF/ANSI 51',
          citation: 'Connects May 2026 disposable aluminum migration alerts with commercial cleanability and Class K hot-fat spill prevention.',
        },
        applianceSpecs: {
          parameter: 'Safe Rotisserie Drip-Pan Selection Rule',
          guideline: 'Use fitted heavy-gauge 304/316L pans directly under radiant burners; always support disposable foil pans on rigid sheet trays when used at home.',
        },
      },
    }),
  ],

  es: [
    attachLinks('gas-rotisserie-oven-vs-electric-rotisserie-oven-pah', {
      category: 'cooking-method',
      item1: 'Horno Rostizador Comercial de Gas Infrarrojo / Llama',
      item2: 'Horno Rostizador Eléctrico Sellado de Convección',
      winner: 'item2',
      verdict:
        'Para reducir las emisiones de HAP (PAH), eliminar los gases de combustión interiores (NO2/CO) y controlar mejor la creosota, el horno rostizador eléctrico sellado de convección supera al de gas infrarrojo de llama abierta. Cuando la grasa de ave gotea sobre placas cerámicas o quemadores a más de 500°C, la pirólisis genera HAP y arrastra lípidos hacia los conductos. Según NFPA 96 (2024) Tabla 12.4, los conductos deben limpiarse hasta metal desnudo (≤0.002 pulg / 50 µm residual) al alcanzar 0.078 pulg (2.0 mm / 2,000 µm) de grasa, y la carcasa del ventilador a 0.125 pulg (3,175 µm). El gas ofrece un dorado rápido, pero exige campana Tipo I a ≥1,500 FPM, filtros deflectores UL 1046 y extinción química húmeda UL 300.',
      table: [
        {
          aspect: 'Riesgo de Pirólisis y HAP',
          item1Value: 'Alto si la grasa toca superficies >500°C; referencia UE 2023/915 (2.0 µg/kg BaP / 12.0 µg/kg PAH4 est.)',
          item2Value: 'Menor pirólisis puntual con resistencias blindadas y drenaje continuo de la bandeja',
        },
        {
          aspect: 'Gases de Combustión Interior',
          item1Value: 'Emite NO2, CO y trazas de benceno; exige campana Tipo I NFPA 96 con salida exterior',
          item2Value: 'CERO NO2/CO por combustión; ciertos modelos eléctricos pueden evaluarse bajo UL 710B (según AHJ)',
        },
        {
          aspect: 'Autoignición de Grasa y Llamaradas',
          item1Value: 'Punto de inflamación de grasa avícola 315°C–330°C; autoignición 360°C–390°C',
          item2Value: 'Sin llama abierta directa, aunque 180°C de grasa acumulada mantiene riesgo Clase K',
        },
        {
          aspect: 'Límite de Creosota NFPA 96 (2024)',
          item1Value: '0.078 pulg (2,000 µm) en conducto / 0.125 pulg (3,175 µm) en ventilador; ≤50 µm tras limpieza',
          item2Value: 'Mismos límites de Tabla 12.4 si el cocinado genera vapores cargados de grasa',
        },
        {
          aspect: 'Límites Laborales (CTPV / Acroleína)',
          item1Value: 'CTPV: OSHA 0.2 / NIOSH 0.1 mg/m³; Acroleína: OSHA y NIOSH 0.1 ppm (STEL 0.3), ACGIH 0.1 ppm C',
          item2Value: 'Mismos límites OSHA/NIOSH/ACGIH, más fáciles de cumplir con ≥1,500 FPM constantes',
        },
        {
          aspect: 'Código Alimentario FDA',
          item1Value: 'Cumplir § 4-301.14 (extracción), § 4-204.11 (antigoteo) y § 4-202.18 (filtros lavables)',
          item2Value: 'Mismas exigencias § 4-301.14, § 4-204.11 y § 4-202.18 para zonas alimentarias',
        },
      ],
      item1Pros: [
        'Dorado radiante rápido y piel crujiente valorada en rotiserías de supermercado de alto volumen',
        'Modulación inmediata del quemador y rápida recuperación térmica en cargas continuas',
        'Menor demanda eléctrica en locales que ya cuentan con red de gas natural o LP',
      ],
      item2Pros: [
        'Elimina emisiones interiores de NO2, CO y riesgos de ignición retardada de gas',
        'Resistencias blindadas reducen las llamaradas por goteo de grasa de pollo',
        'Temperatura más uniforme que limita el sobrecalentamiento >360°C y los humos de acroleína',
      ],
      useCases: [
        'Elige rostizador eléctrico en quioscos de centros comerciales, cafés pequeños y cocinas urbanas cerradas.',
        'Usa gas infrarrojo solo con campana Tipo I NFPA 96 (≥1,500 FPM), inspección diaria de emisores y sistema UL 300.',
        'Verifica siempre 73.9°C (165°F) internos en muslo interno, ala y pechuga gruesa del pollo.',
      ],
      safetyNotes: [
        'Sustituye emisores cerámicos infrarrojos agrietados antes del siguiente encendido para evitar llamas irregulares.',
        'Nunca permitas que la grasa supere la Tabla 12.4 de NFPA 96: 0.078 pulg (2.0 mm / 2,000 µm) en conductos o 0.125 pulg (3,175 µm) en ventiladores.',
        'Coloca filtros deflectores UL 1046 sin huecos de derivación y mantén vigente la supresión química húmeda UL 300.',
      ],
      faqs: [
        {
          question: '¿Los rostizadores eléctricos también requieren limpieza NFPA 96?',
          answer: 'Sí. Todo equipo que genere vapores con grasa aplica NFPA 96 (2024) Tabla 12.4: limpieza hasta metal desnudo (≤50 µm) al llegar a 0.078 pulg (2,000 µm) en conductos y 0.125 pulg (3,175 µm) en carcasas de ventilador.',
        },
        {
          question: '¿Qué límites de HAP establece el Reglamento (UE) 2023/915?',
          answer: 'El Reglamento (UE) 2023/915 sustituyó a la UE 835/2011 con máximos estándar para carnes ahumadas de 2.0 µg/kg BaP y 12.0 µg/kg PAH4 (5.0 / 30.0 µg/kg solo bajo derogaciones tradicionales específicas).',
        },
        {
          question: '¿A qué temperatura se autoenciende la grasa de ave?',
          answer: 'La grasa de pollo fundida presenta punto de inflamación cerca de 315°C–330°C y se autoenciende entre 360°C y 390°C (680°F–734°F).',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Gas Infrarrojo de Llama Abierta vs. Convección Eléctrica Blindada',
          threshold: 'Autoignición grasa: 360°C–390°C | NFPA 96: 0.078 pulg (2,000 µm) | ≥1,500 FPM',
          details: 'El goteo sobre quemadores >500°C acelera la pirólisis de HAP y creosota; el equipo eléctrico elimina NO2/CO por combustión.',
        },
        safetyStandard: {
          organization: 'NFPA / UE / OSHA / NIOSH / FDA',
          standard: 'NFPA 96 (2024) Tabla 12.4, Reg. (UE) 2023/915, UL 300 y FDA § 4-301.14 / 4-204.11 / 4-202.18',
          citation: 'Regula limpieza hasta ≤50 µm, límites estándar de BaP/PAH4 (2.0 / 12.0 µg/kg) y exposición ocupacional a CTPV y acroleína.',
        },
        applianceSpecs: {
          parameter: 'Estándar de Extracción e Inspección de Rostizadores',
          guideline: 'Mantener ≥1,500 FPM en campana Tipo I, drenaje diario, filtros UL 1046 ajustados y supresión UL 300 operativa.',
        },
      },
    }),

    attachLinks('sealed-personal-blender-cup-vs-vented-pitcher-blender', {
      category: 'appliance-safety',
      item1: 'Vaso Sellado de Rosca para Licuadora Personal / Bullet',
      item2: 'Jarra de Licuadora de Sobremesa con Tapa Ventilada',
      winner: 'item2',
      verdict:
        'Para sopas calientes, mezclas largas y líquidos carbonatados, una jarra ventilada de sobremesa es mucho más segura que un vaso personal sellado de rosca. Los vasos cerrados acumulan calor por fricción y vapor sin válvula de alivio, y un borde dañado dispara el riesgo de ruptura. El 10 de diciembre de 2026, Capital Brands y la CPSC emitieron el retiro #27-122 que abarca ~31.5 millones de licuadoras personales Nutribullet 600W y 900W en EE. UU. (+~782,914 en Canadá, vendidas de mar 2012 a nov 2026), tras más de 1,350 incidentes y 330+ lesiones (cortes y quemaduras de 1.º y 2.º grado) por separación forzada del vaso.',
      table: [
        {
          aspect: 'Alivio de Presión / Ventilación',
          item1Value: 'CERO ventilación — recipiente hermético presurizado por fricción, líquidos tibios o CO2',
          item2Value: 'Tapón central removible que libera vapor a presión atmosférica de forma segura',
        },
        {
          aspect: 'Alcance del Retiro CPSC #27-122',
          item1Value: '~31.5M EE. UU. (+~782,914 Canadá) Nutribullet 600W/900W; 1,350+ reportes y 330+ lesionados',
          item2Value: 'Sin collar roscado presurizado inferior que pueda expulsarse bajo vapor',
        },
        {
          aspect: 'Líquidos Calientes o con Gas',
          item1Value: 'PROHIBIDO — nunca licúes ingredientes calientes, tibios ni carbonatados en vasos cerrados',
          item2Value: 'Permitido a ≤1/2 de capacidad sin tapón central, cubierto con paño y a velocidad mínima',
        },
        {
          aspect: 'Ciclo Máximo de Licuado',
          item1Value: 'Máximo estricto de 1 minuto por ciclo para evitar sobrepresión térmica',
          item2Value: 'Mayor disipación de calor en jarra ventilada (vigilando siempre temperatura del líquido)',
        },
        {
          aspect: 'Fatiga en Borde y Roscas',
          item1Value: 'Abolladuras, astillas, grietas o muescas debilitan el sellado; revisar con luz brillante',
          item2Value: 'Cuchilla alojada en base ventilada sin presión radial sobre la rosca del vaso',
        },
        {
          aspect: 'Remedio Oficial Gratuito',
          item1Value: 'Subir foto del borde dañado en Nutribullet.com (866-204-6110 / CapitalBrands5077@sedgwick.com)',
          item2Value: 'Revisar juntas y grietas; consultar el escáner de retiros según marca y modelo',
        },
      ],
      item1Pros: [
        'Práctico formato individual para batidos fríos y salsas frías en menos de 60 segundos',
        'El vaso sirve para llevar directamente, reduciendo la cantidad de recipientes por lavar',
        'Alta eficiencia de vórtice para triturar frutos rojos congelados y semillas en frío',
      ],
      item2Pros: [
        'La tapa ventilada evita sobrepresión de vapor o CO2 y eyección violenta del vaso',
        'Elimina el fallo mecánico de bordes roscados destacado en el retiro CPSC #27-122',
        'Permite procesar lotes familiares y cremas tibias de forma segura (≤1/2 llena, sin tapón)',
      ],
      useCases: [
        'Usa vasos sellados personales solo para bebidas frías sin gas por ≤1 minuto tras inspeccionar el borde.',
        'Cambia a jarra ventilada (o licuadora de inmersión en olla abierta) para sopas, purés tibios o cremas densas.',
        'Si posees una Nutribullet 600W/900W con daño en el borde, deja de usarla y NO la deseches hasta aprobar el reclamo con foto.',
      ],
      safetyNotes: [
        'Revisa la parte inferior de la base buscando "600W" o "900W" y "Nutribullet" al frente (vendidas mar 2012–nov 2026 en Walmart, Target, Home Depot, Best Buy y Amazon).',
        'Conserva el vaso dañado hasta que Capital Brands apruebe la fotografía y envíe el vaso de reemplazo gratuito.',
        'Lava los bordes a mano con cuidado y evita el ciclo de secado de alta temperatura del lavavajillas.',
      ],
      faqs: [
        {
          question: '¿Cómo sé si mi Nutribullet entra en el retiro CPSC #27-122?',
          answer: 'Verifica "Nutribullet" al frente y "600W" o "900W" bajo la base. El retiro del 10 de dic de 2026 cubre ~31.5M unidades en EE. UU. (+~782,914 en Canadá) vendidas mar 2012–nov 2026. Inspecciona los bordes bajo luz brillante buscando grietas, muescas o abolladuras.',
        },
        {
          question: '¿Cómo obtengo el vaso de reemplazo gratuito?',
          answer: 'Deja de usar el vaso dañado, sube una foto del borde en Nutribullet.com (product recalls), llama al 866-204-6110 (lun–vie, 8 a.m.–5 p.m. ET) o escribe a CapitalBrands5077@sedgwick.com para recibir vaso gratis, instrucciones actualizadas y etiqueta de advertencia.',
        },
        {
          question: '¿Por qué es peligroso licuar sopas calientes en un vaso sellado?',
          answer: 'Sin válvula de vapor, el líquido caliente o carbonatado expande vapor y CO2 al instante durante el licuado, disparando la separación del vaso y causando cortes o quemaduras de 1.º y 2.º grado.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Recipiente Sellado Presurizable vs. Jarra Ventilada Atmosférica',
          threshold: 'Límite ≤1 min | CERO líquidos calientes/CO2 | 330+ lesiones (CPSC #27-122)',
          details: 'El calor por fricción y bordes dañados en vasos roscados provocan sobrepresión y separación violenta entre vaso y cuchilla.',
        },
        safetyStandard: {
          organization: 'CPSC / Capital Brands',
          standard: 'Retiro CPSC #27-122 (10 dic 2026) — Nutribullet 600W y 900W',
          citation: 'Abarca ~31.5M unidades EE. UU. (+~782,914 Canadá), mar 2012–nov 2026; 1,350+ incidentes y 330+ cortes/quemaduras.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Inspección y Reemplazo Seguro',
          guideline: 'Revisar bordes con luz fuerte, licuar en frío ≤1 min y tramitar foto en Nutribullet.com / 866-204-6110 antes de desechar.',
        },
      },
    }),

    attachLinks('spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven', {
      category: 'appliance-safety',
      item1: 'Horno Freidora de Aire de Puertas Francesas con Resorte',
      item2: 'Horno Freidora de Aire de Puerta Abatible con Tope Firme',
      winner: 'item2',
      verdict:
        'Un horno freidora de aire con puerta única abatible hacia abajo y tope mecánico firme reduce sensiblemente el riesgo de quemaduras en el antebrazo frente a las puertas francesas con resortes tensos. Al rozar una puerta doble con el codo o un utensilio a 200°C (400°F), los resortes pueden cerrarla de golpe contra las manos o muñecas. En noviembre de 2026, el retiro CPSC #27-069 cubrió ~176,000 (175,951) hornos Gourmia GTF7530 de 9 rebanadas (UPC 810002862779, exclusivo de Target, oct 2021–jun 2026) tras 57 cierres inesperados y 40 quemaduras. A diferencia de ello, la advertencia unilateral de octubre de 2026 sobre Kalorik MAXX no ofrece kit de reparación y recomienda desechar la unidad.',
      table: [
        {
          aspect: 'Riesgo de Cierre Brusco',
          item1Value: 'Las puertas dobles con resorte pueden cerrarse de golpe sobre muñecas al perder el punto de traba',
          item2Value: 'Bisagra inferior asistida por gravedad que reposa abierta lejos de los brazos',
        },
        {
          aspect: 'Retiro CPSC #27-069 (Gourmia GTF7530)',
          item1Value: '~176,000 (175,951) unidades, UPC 810002862779, 57 incidentes y 40 quemaduras (Target)',
          item2Value: 'Sin exposición al defecto de cierre lateral por resortes de puerta francesa',
        },
        {
          aspect: 'Diferencia con Kalorik MAXX (Oct 2026)',
          item1Value: 'Advertencia CPSC sin retiro activo — importadores cerraron operaciones; se aconseja desechar',
          item2Value: 'Verificar siempre cada modelo individual en la base oficial de retiros CPSC',
        },
        {
          aspect: 'Disponibilidad de Remedio',
          item1Value: 'Gourmia GTF7530: kit gratuito de tope de puerta por correo en gourmia.com/recall.asp / 888-834-0092',
          item2Value: 'Revisar tornillos de bisagra y tope de apertura cada trimestre',
        },
        {
          aspect: 'Acceso a Bandejas Calientes',
          item1Value: 'Corredor lateral más estrecho entre dos cristales a alta temperatura',
          item2Value: 'Acceso frontal amplio para sujetar bandejas con ambas manos enguantadas',
        },
        {
          aspect: 'Materiales de Rejilla',
          item1Value: 'Frecuentemente incluye rejillas de acero inoxidable 304 sin PTFE',
          item2Value: 'Disponible con rejillas 304 desnudas y bandeja recoge-migas desmontable',
        },
      ],
      item1Pros: [
        'Las puertas enlazadas ahorran espacio frontal al abrirse en encimeras poco profundas',
        'Suelen incluir rejillas de acero inoxidable 304 desnudo libres de recubrimiento PTFE',
        'Amplia cavidad apta para pizzas de 12 pulgadas y bandejas de 9 rebanadas',
      ],
      item2Pros: [
        'Elimina resortes laterales tensos capaces de golpear los antebrazos con vidrio a 200°C',
        'La gravedad mantiene la puerta abierta de forma estable a 90° al voltear alimentos',
        'Facilita extraer bandejas pesadas con seguridad usando ambas manos protegidas',
      ],
      useCases: [
        'Prefiere puerta única abatible (o freidora de cesta) en cocinas pequeñas o con niños.',
        'Si tienes un Gourmia GTF7530, suspende su uso hasta instalar el kit gratuito de tope de puerta.',
        'Si posees un Kalorik MAXX o MAXX Advance citado en oct 2026, deséchalo en lugar de donarlo.',
      ],
      safetyNotes: [
        'Comprueba en la etiqueta trasera o inferior si indica Modelo GTF7530 y UPC 810002862779 (~$150 en Target, oct 2021–jun 2026).',
        'Solicita el kit de reparación gratuito en www.gourmia.com/recall.asp o al 888-834-0092 (lun–vie, 9 a.m.–5 p.m. ET).',
        'Usa guantes térmicos que cubran más allá de la muñeca y apoya las rejillas sobre base térmica plana.',
      ],
      faqs: [
        {
          question: '¿En qué se diferencia Gourmia GTF7530 (#27-069) de Kalorik MAXX?',
          answer: 'Gourmia GTF7530 (nov 2026, CPSC #27-069, ~176,000 unidades exclusivas de Target) cuenta con un kit gratuito de tope de puerta. En cambio, la advertencia sobre Kalorik MAXX (oct 2026) no tiene reparación porque los importadores cerraron, recomendándose su descarte.',
        },
        {
          question: '¿Cuántas lesiones registró el retiro Gourmia GTF7530?',
          answer: 'Se documentaron 57 reportes de puertas francesas cerrándose inesperadamente, con 40 quemaduras en manos y muñecas.',
        },
        {
          question: '¿Por qué es más segura una puerta abatible hacia abajo?',
          answer: 'El peso y un tope mecánico inferior la mantienen abierta de manera predecible, evitando el rebote lateral de puertas con resorte sobre los antebrazos.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Doble Puerta Francesa con Resorte vs. Puerta Abatible por Gravedad',
          threshold: 'Temp. operación: ~200°C (400°F) | GTF7530: 57 incidentes / 40 quemaduras',
          details: 'Un leve roce del codo o utensilio supera la traba del resorte y cierra vidrio caliente sobre el antebrazo.',
        },
        safetyStandard: {
          organization: 'CPSC / Gourmia',
          standard: 'Retiro CPSC #27-069 (nov 2026) — Modelo GTF7530 (UPC 810002862779)',
          citation: '~176,000 (175,951) unidades en Target (oct 2021–jun 2026); kit gratuito vs. advertencia Kalorik MAXX sin remedio.',
        },
        applianceSpecs: {
          parameter: 'Prevención de Quemaduras y Trámite de Kit',
          guideline: 'Pedir tope gratis en gourmia.com/recall.asp o 888-834-0092; emplear guantes largos y verificar trabas de puerta.',
        },
      },
    }),

    attachLinks('water-bath-grease-trough-vs-dry-drip-pan-rotisserie', {
      category: 'cooking-method',
      item1: 'Canaleta de Grasa con Baño de Agua y Drenaje Inclinado',
      item2: 'Bandeja Seca Estática Bajo Quemadores de Rostizador',
      winner: 'item1',
      verdict:
        'Una canaleta inclinada con baño de agua y drenaje continuo es mucho más segura que una bandeja seca estática bajo quemadores radiantes. Las bandejas secas pueden acumular 10–20 L de grasa avícola a 180°C–220°C junto con restos de piel y huesos, creando un peligro grave de incendio Clase K porque la grasa de ave se inflama a 315°C–330°C y se autoenciende entre 360°C y 390°C (680°F–734°F). Mantener agua fría y drenaje activo reduce la vaporización lipídica, los humos de acroleína y el depósito de creosota frente a la Tabla 12.4 de NFPA 96 (2024).',
      table: [
        {
          aspect: 'Riesgo de Incendio Clase K',
          item1Value: 'El agua enfría la grasa por debajo de 315°C–330°C y facilita su evacuación continua',
          item2Value: 'CRÍTICO — 10–20 L estancados a 180°C+ bajo quemadores pueden autoencenderse (360°C–390°C)',
        },
        {
          aspect: 'Generación de Creosota en Conducto',
          item1Value: 'Menor vapor de grasa retrasa alcanzar 0.078 pulg (2,000 µm) en NFPA 96',
          item2Value: 'La grasa caliente en ebullición satura filtros y conductos mucho más rápido',
        },
        {
          aspect: 'Acroleína y Pirólisis de HAP',
          item1Value: 'Baja temperatura reduce acroleína (OSHA/NIOSH 0.1 ppm) y humo HAP',
          item2Value: 'Piel carbonizada y grasa reseca incrementan irritación y vapores BaP/PAH4',
        },
        {
          aspect: 'Obstrucción y Mantenimiento',
          item1Value: 'Limpiar coladores de huesos/piel y purgar drenaje en cada turno para evitar secado',
          item2Value: 'Vaciar grasa hirviendo a mitad de turno eleva el riesgo de quemaduras y derrames',
        },
        {
          aspect: 'Higiene FDA Food Code',
          item1Value: 'Respalda § 4-204.11 (antigoteo y facilidad de limpieza) con purga diaria',
          item2Value: 'Residuos carbonizados dificultan la desinfección al final del turno (§ 4-202.18)',
        },
        {
          aspect: 'Supresión de Incendios',
          item1Value: 'Sigue exigiendo extinción húmeda UL 300 (p. ej. Ansul R-102) y campana ≥1,500 FPM',
          item2Value: 'UL 300 obligatorio con mayor probabilidad de propagación de llama al conducto',
        },
      ],
      item1Pros: [
        'Reduce drásticamente el riesgo de ignición Clase K durante jornadas prolongadas de rostizado',
        'Disminuye olores irritantes de acroleína y acumulación de creosota en campanas Tipo I',
        'Evita manipular manualmente bandejas abiertas con grasa hirviendo en pleno servicio',
      ],
      item2Pros: [
        'Permite recoger jugos concentrados para salsas en horneados domésticos breves a baja temperatura',
        'No requiere conexión de desagüe ni sensor de nivel de agua en equipos compactos',
        'Construcción simple sin válvulas ni flotadores que descalcificar',
      ],
      useCases: [
        'Estandariza canaletas con baño de agua y drenaje en rostizadores comerciales de alto volumen.',
        'Revisa el nivel de agua y limpia los filtros de restos en cada turno para evitar ebullición en seco.',
        'Limita las bandejas secas a horneados caseros ocasionales lejos de quemadores de 500°C.',
      ],
      safetyNotes: [
        'NUNCA arrojes agua sobre un incendio de grasa seca: el vapor instantáneo proyecta aceite ardiendo violentamente.',
        'Drena y enjuaga la canaleta al final de cada turno para evitar obstrucciones por piel o huesos con 10–20 L de grasa caliente.',
        'Verifica conductos según NFPA 96 (2024) Tabla 12.4: limpiar hasta ≤50 µm a 0.078 pulg (2,000 µm) en conducto o 0.125 pulg (3,175 µm) en ventilador.',
      ],
      faqs: [
        {
          question: '¿Por qué limpiar huesos y piel de la canaleta de agua todos los días?',
          answer: 'Los restos bloquean el drenaje y acumulan 10–20 L de grasa caliente cerca de los quemadores, anulando la refrigeración del baño de agua y aumentando el riesgo de autoignición (360°C–390°C).',
        },
        {
          question: '¿Se puede echar agua a una bandeja seca incendiada?',
          answer: 'No. El agua se convierte instantáneamente en vapor (~1,600× su volumen) dispersando llamas de grasa. Corta el suministro, activa la supresión UL 300 o usa extintor Clase K.',
        },
        {
          question: '¿Ayuda el baño de agua a espaciar limpiezas NFPA 96?',
          answer: 'Sí: al enfriar la grasa goteada, cae la re-vaporización continua hacia los filtros deflectores y se ralentiza el alcance del umbral de 0.078 pulg (2,000 µm).',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Canaleta con Baño de Agua Drenada vs. Bandeja Seca Estática',
          threshold: 'Inflamación: 315°C–330°C | Autoignición: 360°C–390°C | Riesgo: 10–20 L acumulados',
          details: 'El enfriamiento por agua y drenaje evita alcanzar temperaturas de ignición y frena aerosoles de acroleína y creosota.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / OSHA / FDA',
          standard: 'NFPA 96 (2024) Tabla 12.4, UL 300, FDA § 4-204.11 y Acroleína 0.1 ppm',
          citation: 'Establece el control de incendios Clase K, limpieza a metal desnudo ≤50 µm y protocolos diarios de drenaje.',
        },
        applianceSpecs: {
          parameter: 'Procedimiento Diario de Seguridad para Bandejas',
          guideline: 'Comprobar nivel de agua antes de encender, despejar coladores, purgar al cierre del turno y mantener UL 300 activo.',
        },
      },
    }),

    attachLinks('304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', {
      category: 'container-material',
      item1: 'Bandeja Recoge-Grasa de Acero Inoxidable 304 (18/8) de Gran Calibre',
      item2: 'Bandeja Desechable Fina de Papel Aluminio',
      winner: 'item1',
      verdict:
        'El acero inoxidable 304 (18/8) de gran calibre supera claramente a las bandejas desechables de aluminio tanto en rostizadores comerciales como en asados frecuentes en casa. Las bandejas finas se doblan fácilmente al levantar grasa a 180°C, causando quemaduras graves e incendios Clase K, y su óxido se corroe con marinados ácidos (pH <4.5: limón, vinagre, tomate o vino). La EFSA fija una ingesta semanal tolerable (TWI) de 1 mg/kg pc/semana, y la alerta EU RASFF #2026.3907 (mayo 2026) detectó migración excesiva de aluminio en bandejas BBQ desechables en cinco países.',
      table: [
        {
          aspect: 'Rigidez Estructural con Grasa Caliente',
          item1Value: 'Bandeja rígida que soporta grasa a 180°C sin plegarse ni derramarse',
          item2Value: 'El aluminio fino se colapsa al levantarlo → quemaduras graves e incendio Clase K',
        },
        {
          aspect: 'Migración con Marinados Ácidos',
          item1Value: 'Capa pasivada Cr2O3 resiste pH <4.5 (cítricos, vinagre, vino y tomate)',
          item2Value: 'El Al2O3 se disuelve en ácidos y sal → excede la TWI EFSA de 1 mg/kg pc/semana',
        },
        {
          aspect: 'Contexto de Alerta UE RASFF 2026',
          item1Value: 'Apto para contacto alimentario; CoE CM/Res(2020)9 SRL de Ni 0.14 mg/kg',
          item2Value: 'Refleja EU RASFF #2026.3907 (mayo 2026): exceso de Al sobre 5.0 mg/kg SRL',
        },
        {
          aspect: 'Estabilidad Térmica Radiante',
          item1Value: 'Tolera 500°C–800°C+ bajo quemadores sin fundirse ni perforarse',
          item2Value: 'Calibre 0.05–0.12 mm funde cerca de 660°C o se perfora en llamaradas secas',
        },
        {
          aspect: 'Higiene y NSF/ANSI 51',
          item1Value: 'Apto para lavavajillas industrial y desengrasantes; estándar NSF/ANSI 51',
          item2Value: 'Un solo uso; sus pliegues retienen grasa y se corroen con detergentes alcalinos',
        },
        {
          aspect: 'Estabilidad ante Corrientes de Aire',
          item1Value: 'Peso sólido evita desplazamientos bajo extracción ≥1,500 FPM',
          item2Value: 'Bandejas ligeras se mueven con el tiro de aire y pueden tocar resistencias',
        },
      ],
      item1Pros: [
        'Impide derrames por pandeo con grasa a 180°C e incendios Clase K',
        'No reacciona con salmueras ácidas, glaseados de vinagre ni cítricos',
        'Reutilizable y apta para lavado térmico a 82°C (180°F) sin residuos de un solo uso',
      ],
      item2Pros: [
        'Bajo costo inicial para asados exteriores esporádicos lejos de llama directa',
        'Ahorra fregado ocasional si siempre se apoya sobre una bandeja rígida de acero',
        'Muy ligera para trasladar alimentos secos y fríos',
      ],
      useCases: [
        'Utiliza siempre bandejas rígidas 304/316L en rostizadores comerciales y hornos de uso frecuente.',
        'Si empleas aluminio desechable en casa, apóyalo dentro de una bandeja rígida de acero y evita marinados ácidos calientes.',
        'Deja enfriar la grasa completamente antes de desecharla y retira restos antes del lavado.',
      ],
      safetyNotes: [
        'No levantes una bandeja desechable llena de grasa caliente sin soporte rígido debajo.',
        'Evita hornear salsas ácidas (pH <4.5) directamente sobre aluminio desnudo (EFSA TWI 1 mg/kg pc/semana).',
        'Mantén las bandejas vacías de aluminio fino alejadas de llamas vivas o emisores >500°C.',
      ],
      faqs: [
        {
          question: '¿Qué detectó la alerta EU RASFF #2026.3907 sobre bandejas BBQ?',
          answer: 'En mayo de 2026, Bélgica notificó en cinco países una migración excesiva de aluminio desde bandejas BBQ desechables por encima del límite CoE CM/Res(2020)9 de 5.0 mg/kg.',
        },
        {
          question: '¿Es seguro el acero inoxidable 304 con marinados de limón o vinagre?',
          answer: 'Sí. El acero 304/316L pasivado resiste ácidos alimentarios mejor que el aluminio desnudo y cumple NSF/ANSI 51; solo evita hervir sal seca prolongadamente.',
        },
        {
          question: '¿Cómo usar una bandeja desechable con mayor seguridad en casa?',
          answer: 'Colócala siempre sobre una fuente rígida de acero para evitar dobleces, evita líquidos muy ácidos si consumirás los jugos y espera a que enfríe antes de moverla.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Acero Inoxidable 304 de Gran Calibre vs. Aluminio Desechable Fino',
          threshold: 'TWI Al: 1 mg/kg pc/sem | SRL Al CoE: 5.0 mg/kg | Fusión Al ~660°C vs. 304 >1,400°C',
          details: 'El óxido Al2O3 se disuelve en salsas ácidas/saladas y las bandejas finas colapsan con grasa a 180°C.',
        },
        safetyStandard: {
          organization: 'EFSA / EU RASFF / CoE EDQM / NSF',
          standard: 'EFSA 1 mg/kg pc/sem, EU RASFF #2026.3907, CoE CM/Res(2020)9 y NSF/ANSI 51',
          citation: 'Vincula la alerta europea de mayo 2026 con limpieza industrial y prevención de derrames Clase K.',
        },
        applianceSpecs: {
          parameter: 'Regla de Selección de Bandeja Recoge-Grasa',
          guideline: 'Usar acero 304/316L rígido bajo quemadores; en casa apoyar siempre las bandejas desechables sobre chapa rígida.',
        },
      },
    }),
  ],

  pt: [
    attachLinks('gas-rotisserie-oven-vs-electric-rotisserie-oven-pah', {
      category: 'cooking-method',
      item1: 'Forno Rotisserie Comercial a Gás Infravermelho / Chama',
      item2: 'Forno Rotisserie Elétrico Selado de Convecção',
      winner: 'item2',
      verdict:
        'Para reduzir emissões de HPA (PAH), zerar gases de combustão internos (NO2/CO) e controlar melhor a creosota, os fornos rotisserie elétricos selados superam os modelos a gás com chama aberta. Quando a gordura de ave pinga sobre queimadores >500°C, a pirólise gera HAP e arrasta lipídios para os dutos. Pela NFPA 96 (2024) Tabela 12.4, dutos devem ser limpos até metal nu (≤0.002 pol / 50 µm residual) ao atingir 0.078 pol (2.0 mm / 2,000 µm), e a carcaça do ventilador em 0.125 pol (3,175 µm). Unidades a gás exigem coifa Tipo I com ≥1,500 FPM, filtros UL 1046 e supressão química úmida UL 300.',
      table: [
        {
          aspect: 'Risco de Pirólise e HAP',
          item1Value: 'Alto quando gordura atinge superfícies >500°C; UE 2023/915 (2.0 µg/kg BaP / 12.0 µg/kg PAH4 padrão)',
          item2Value: 'Menor pirólise pontual com resistências blindadas e drenagem contínua',
        },
        {
          aspect: 'Gases de Combustão Interna',
          item1Value: 'Emite NO2, CO e traços de benzeno; exige coifa Tipo I NFPA 96 externa',
          item2Value: 'ZERO NO2/CO de combustão; certos modelos elétricos permitem análise UL 710B (com AHJ)',
        },
        {
          aspect: 'Autoignição de Gordura',
          item1Value: 'Fulgor da gordura de ave: 315°C–330°C; autoignição: 360°C–390°C',
          item2Value: 'Sem chama aberta direta, porém gordura acumulada a 180°C mantém risco Classe K',
        },
        {
          aspect: 'Gatilho Creosota NFPA 96 (2024)',
          item1Value: '0.078 pol (2,000 µm) duto / 0.125 pol (3,175 µm) ventilador; residual ≤50 µm',
          item2Value: 'Mesmos limites da Tabela 12.4 sempre que houver vapores gordurosos',
        },
        {
          aspect: 'Limites Ocupacionais (CTPV / Acroleína)',
          item1Value: 'CTPV: OSHA 0.2 / NIOSH 0.1 mg/m³; Acroleína: OSHA/NIOSH 0.1 ppm (STEL 0.3), ACGIH 0.1 ppm C',
          item2Value: 'Mesmos limites OSHA/NIOSH/ACGIH, mais simples de manter com ≥1,500 FPM',
        },
        {
          aspect: 'Regras FDA Food Code',
          item1Value: 'Exige § 4-301.14 (coifa), § 4-204.11 (anti-gotejamento) e § 4-202.18 (filtros laváveis)',
          item2Value: 'Mesmo cumprimento § 4-301.14, § 4-204.11 e § 4-202.18 para alimentos',
        },
      ],
      item1Pros: [
        'Douramento radiante rápido e pele crocante muito valorizada em rotisseries de alto volume',
        'Controle imediato de chama com excelente recuperação térmica entre fornadas',
        'Menor carga elétrica em imóveis já atendidos por gás natural ou GLP',
      ],
      item2Pros: [
        'Elimina emissões internas de NO2, CO e risco de ignição atrasada de gás',
        'Elementos blindados reduzem labaredas de gordura de frango gotejando',
        'Calor mais uniforme reduz superaquecimento >360°C e fumaça irritante de acroleína',
      ],
      useCases: [
        'Prefira rotisserie elétrica em quiosques de shopping, cafés e cozinhas urbanas compactas.',
        'Use gás infravermelho apenas sob coifa Tipo I NFPA 96 (≥1,500 FPM), inspeção diária e UL 300 ativo.',
        'Confirme 73.9°C (165°F) internos no frango (coxa interna, asa e peito espesso).',
      ],
      safetyNotes: [
        'Substitua placas cerâmicas infravermelhas trincadas antes de acender a próxima fornada.',
        'Não deixe a gordura ultrapassar a Tabela 12.4 da NFPA 96: 0.078 pol (2,000 µm) em dutos ou 0.125 pol (3,175 µm) no ventilador.',
        'Ajuste filtros defletores UL 1046 sem frestas e mantenha a supressão química úmida UL 300 válida.',
      ],
      faqs: [
        {
          question: 'Fornos rotisserie elétricos ainda precisam seguir a NFPA 96?',
          answer: 'Sim. Todo equipamento que produz vapores de gordura segue a NFPA 96 (2024) Tabela 12.4: limpeza até metal nu (≤50 µm) em 0.078 pol (2,000 µm) no duto e 0.125 pol (3,175 µm) no ventilador.',
        },
        {
          question: 'Quais são os limites de HAP no Regulamento (UE) 2023/915?',
          answer: 'Substituindo o UE 835/2011, o padrão para carnes defumadas é 2.0 µg/kg de BaP e 12.0 µg/kg de PAH4 (5.0 / 30.0 µg/kg apenas em derrogações tradicionais elegíveis).',
        },
        {
          question: 'Em que temperatura a gordura de ave entra em autoignição?',
          answer: 'Ela inflama por volta de 315°C–330°C e entra em autoignição entre 360°C e 390°C (680°F–734°F).',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Gás Infravermelho de Chama vs. Convecção Elétrica Blindada',
          threshold: 'Autoignição: 360°C–390°C | NFPA 96: 0.078 pol (2,000 µm) | ≥1,500 FPM',
          details: 'Gordura sobre queimadores >500°C intensifica pirólise de HAP e creosota; elétricos eliminam NO2/CO.',
        },
        safetyStandard: {
          organization: 'NFPA / UE / OSHA / NIOSH / FDA',
          standard: 'NFPA 96 (2024) Tabela 12.4, Reg. (UE) 2023/915, UL 300 e FDA § 4-301.14 / 4-204.11 / 4-202.18',
          citation: 'Define limpeza ≤50 µm, limites BaP/PAH4 (2.0 / 12.0 µg/kg) e limites laborais de CTPV e acroleína.',
        },
        applianceSpecs: {
          parameter: 'Padrão de Exaustão e Inspeção',
          guideline: 'Manter ≥1,500 FPM Tipo I, drenagem diária, filtros UL 1046 vedados e supressão UL 300 ativa.',
        },
      },
    }),

    attachLinks('sealed-personal-blender-cup-vs-vented-pitcher-blender', {
      category: 'appliance-safety',
      item1: 'Copo Selado de Rosca para Liquidificador Pessoal / Bullet',
      item2: 'Jarra de Liquidificador de Bancada com Tampa Ventilada',
      winner: 'item2',
      verdict:
        'Para sopas quentes, batidas prolongadas e bebidas com gás, uma jarra ventilada de bancada é muito mais segura que um copo pessoal selado de rosca. Copos fechados retêm calor de atrito e vapor sem válvula de alívio, e bordas danificadas aumentam drasticamente o risco de ruptura. Em 10 de dezembro de 2026, Capital Brands e CPSC anunciaram o recall #27-122 cobrindo ~31.5 milhões de liquidificadores pessoais Nutribullet 600W e 900W nos EUA (+~782,914 no Canadá, vendidos mar 2012–nov 2026), após 1,350+ incidentes e 330+ lesões (cortes e queimaduras de 1.º e 2.º grau) por separação violenta do copo.',
      table: [
        {
          aspect: 'Alívio de Pressão / Ventilação',
          item1Value: 'ZERO respiro — vaso hermético pressuriza com atrito, líquidos mornos ou CO2',
          item2Value: 'Tampa central removível libera vapor com segurança à pressão atmosférica',
        },
        {
          aspect: 'Recall CPSC #27-122',
          item1Value: '~31.5M EUA (+~782,914 Canadá) Nutribullet 600W/900W; 1,350+ relatos e 330+ feridos',
          item2Value: 'Sem colar rosqueado pressurizado na base capaz de ejetar sob vapor',
        },
        {
          aspect: 'Líquidos Quentes e Gaseificados',
          item1Value: 'PROIBIDO — nunca bata itens quentes, mornos ou com gás em copos bullet selados',
          item2Value: 'Permitido até ≤1/2 da jarra sem tampa central, com pano dobrado e velocidade mínima',
        },
        {
          aspect: 'Tempo Máximo por Ciclo',
          item1Value: 'Limite estrito ≤1 minuto por ciclo para conter pressão de atrito',
          item2Value: 'Melhor dissipação térmica na jarra aberta (sempre vigiar temperatura)',
        },
        {
          aspect: 'Fadiga de Borda e Rosca',
          item1Value: 'Amassados, lascas, rachaduras ou entalhes comprometem a vedação; checar sob luz forte',
          item2Value: 'Sem rosca inferior sob pressão suportando lâminas em alta rotação',
        },
        {
          aspect: 'Solução Gratuita Oficial',
          item1Value: 'Foto da borda em Nutribullet.com (866-204-6110 / CapitalBrands5077@sedgwick.com)',
          item2Value: 'Inspecionar anéis de vedação e checar recalls por marca/modelo',
        },
      ],
      item1Pros: [
        'Praticidade individual para vitaminas frias e molhos gelados em menos de 60 segundos',
        'O próprio copo serve para transporte, reduzindo louça suja',
        'Ótimo vórtice para triturar frutas congeladas e sementes frias',
      ],
      item2Pros: [
        'Tampa ventilada evita explosão de vapor/CO2 e ejeção forçada do copo',
        'Elimina a falha de borda rosqueada apontada no recall CPSC #27-122',
        'Atende lotes maiores e cremes mornos com segurança (≤1/2 cheia, tampa aberta)',
      ],
      useCases: [
        'Use copos pessoais selados apenas para bebidas frias sem gás por ≤1 min com borda intacta.',
        'Prefira jarra ventilada (ou mixer de imersão em panela aberta) para sopas e purês mornos.',
        'Se tiver um Nutribullet 600W/900W com borda danificada, pare o uso e NÃO descarte antes da aprovação da foto.',
      ],
      safetyNotes: [
        'Confira "Nutribullet" na frente e "600W" ou "900W" embaixo da base (vendidos mar 2012–nov 2026 no Walmart, Target, Home Depot, Best Buy e Amazon).',
        'Guarde o copo danificado até a Capital Brands aprovar seu pedido de troca gratuita.',
        'Lave bordas à mão e evite secagem quente em lava-louças que danifica roscas plásticas.',
      ],
      faqs: [
        {
          question: 'Como saber se meu Nutribullet está no recall CPSC #27-122?',
          answer: 'Verifique "Nutribullet" na frente e "600W" ou "900W" sob a base. O recall de 10 dez 2026 cobre ~31.5M unidades nos EUA (+~782,914 Canadá) vendidas mar 2012–nov 2026. Cheque cada borda sob luz forte.',
        },
        {
          question: 'Como solicitar o copo de reposição gratuito?',
          answer: 'Pare de usar e guarde o copo até aprovação. Envie foto em Nutribullet.com (product recalls), ligue para 866-204-6110 (seg–sex, 8h–17h ET) ou escreva para CapitalBrands5077@sedgwick.com.',
        },
        {
          question: 'Por que sopas quentes são perigosas em copos bullet intactos?',
          answer: 'Sem saída de vapor, líquidos quentes ou com gás expandem vapor/CO2 rapidamente, podendo expulsar o copo da lâmina e causar cortes ou queimaduras de 1.º e 2.º grau.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Vaso Hermético Pressurizado vs. Jarra Ventilada Atmosférica',
          threshold: 'Máx. ≤1 min | ZERO líquidos quentes/CO2 | 330+ lesões (CPSC #27-122)',
          details: 'Atrito térmico e danos na borda em copos rosqueados causam sobrepressão e separação violenta da lâmina.',
        },
        safetyStandard: {
          organization: 'CPSC / Capital Brands',
          standard: 'Recall CPSC #27-122 (10 dez 2026) — Nutribullet 600W e 900W',
          citation: '~31.5M unidades EUA (+~782,914 Canadá), mar 2012–nov 2026; 1,350+ incidentes e 330+ cortes/queimaduras.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Inspeção e Troca',
          guideline: 'Checar bordas sob luz forte, bater frio ≤1 min e enviar foto em Nutribullet.com / 866-204-6110 antes do descarte.',
        },
      },
    }),

    attachLinks('spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven', {
      category: 'appliance-safety',
      item1: 'Forno Air Fryer de Portas Francesas com Mola',
      item2: 'Forno Air Fryer de Porta Basculante com Trava Firme',
      winner: 'item2',
      verdict:
        'Um forno air fryer de porta única basculante com batente positivo reduz claramente o risco de queimaduras no antebraço em comparação às portas francesas com molas tensionadas. Um leve toque do cotovelo ou utensílio a 200°C (400°F) pode fazer as portas duplas fecharem de repente contra mãos e punhos. Em novembro de 2026, o recall CPSC #27-069 atingiu ~176,000 (175,951) fornos Gourmia GTF7530 de 9 fatias (UPC 810002862779, exclusivo Target, out 2021–jun 2026) após 57 relatos de fechamento súbito e 40 queimaduras. Já o aviso unilateral de out 2026 sobre Kalorik MAXX não possui kit de reparo e orienta o descarte.',
      table: [
        {
          aspect: 'Risco de Fechamento Súbito',
          item1Value: 'Portas duplas com mola podem disparar e bater o vidro quente nos punhos',
          item2Value: 'Dobradiça inferior com gravidade repousa aberta longe dos braços',
        },
        {
          aspect: 'Recall CPSC #27-069 (Gourmia GTF7530)',
          item1Value: '~176,000 (175,951) unidades, UPC 810002862779, 57 incidentes e 40 queimaduras (Target)',
          item2Value: 'Sem mecanismo de mola lateral de porta francesa envolvido no recall',
        },
        {
          aspect: 'Diferença para Kalorik MAXX (Out 2026)',
          item1Value: 'Aviso unilateral sem recall ativo — importadores encerraram atividades; descarte indicado',
          item2Value: 'Confirmar cada modelo individualmente no banco de recalls CPSC',
        },
        {
          aspect: 'Disponibilidade de Reparo',
          item1Value: 'Gourmia GTF7530: kit gratuito de batente em gourmia.com/recall.asp / 888-834-0092',
          item2Value: 'Checar parafusos da dobradiça e batente de abertura trimestralmente',
        },
        {
          aspect: 'Espaço de Alcance das Bandejas',
          item1Value: 'Corredor lateral estreito entre dois painéis quentes de vidro',
          item2Value: 'Acesso frontal amplo para segurar formas pesadas com duas mãos enluvadas',
        },
        {
          aspect: 'Grades Internas',
          item1Value: 'Costuma trazer grades em inox 304 sem PTFE',
          item2Value: 'Frequentemente disponível com grades inox 304 e bandeja removível',
        },
      ],
      item1Pros: [
        'Portas sincronizadas exigem menos espaço frontal em bancadas estreitas',
        'Geralmente usam grades de aço inox 304 nu sem revestimento PTFE',
        'Cavidade larga para pizzas de 12 polegadas e assados médios',
      ],
      item2Pros: [
        'Elimina molas laterais tensionadas que lançam vidro a 200°C sobre os antebraços',
        'Gravidade mantém a porta aberta firmemente a 90° ao virar alimentos',
        'Mais estabilidade ao puxar bandejas quentes com as duas mãos',
      ],
      useCases: [
        'Prefira porta basculante única (ou air fryer de cesta) em casas com crianças ou bancadas apertadas.',
        'Proprietários de Gourmia GTF7530 devem parar o uso até instalar o kit gratuito de batente.',
        'Proprietários de Kalorik MAXX / MAXX Advance citados em out 2026 devem descartar em vez de doar.',
      ],
      safetyNotes: [
        'Verifique na etiqueta Modelo GTF7530 e UPC 810002862779 (~$150 na Target, out 2021–jun 2026).',
        'Peça o kit gratuito em www.gourmia.com/recall.asp ou 888-834-0092 (seg–sex, 9h–17h ET).',
        'Use luvas térmicas que passem do punho e apoie as grades em superfície resistente ao calor.',
      ],
      faqs: [
        {
          question: 'Qual a diferença entre Gourmia GTF7530 (#27-069) e Kalorik MAXX?',
          answer: 'Gourmia GTF7530 (nov 2026, CPSC #27-069, ~176,000 unidades na Target) tem kit gratuito de reparo. O aviso sobre Kalorik MAXX (out 2026) não oferece kit pois os importadores fecharam, indicando descarte.',
        },
        {
          question: 'Quantas queimaduras foram relatadas no Gourmia GTF7530?',
          answer: 'Foram 57 relatos de portas fechando inesperadamente, resultando em 40 queimaduras nas mãos e punhos.',
        },
        {
          question: 'Por que a porta basculante é mais segura?',
          answer: 'A gravidade e o batente inferior mantêm a porta estável para baixo, evitando o golpe lateral de molas tensionadas no antebraço.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Portas Francesas com Mola vs. Porta Única Basculante por Gravidade',
          threshold: 'Uso: ~200°C (400°F) | GTF7530: 57 incidentes / 40 queimaduras',
          details: 'Esbarrões leves vencem a trava da mola e fecham vidro quente contra punhos e antebraços.',
        },
        safetyStandard: {
          organization: 'CPSC / Gourmia',
          standard: 'Recall CPSC #27-069 (nov 2026) — Modelo GTF7530 (UPC 810002862779)',
          citation: '~176,000 (175,951) unidades Target (out 2021–jun 2026); kit gratuito vs. aviso Kalorik MAXX sem reparo.',
        },
        applianceSpecs: {
          parameter: 'Prevenção de Queimaduras e Kit Gratuito',
          guideline: 'Solicitar em gourmia.com/recall.asp ou 888-834-0092; usar luvas longas e checar travas.',
        },
      },
    }),

    attachLinks('water-bath-grease-trough-vs-dry-drip-pan-rotisserie', {
      category: 'cooking-method',
      item1: 'Calha de Gordura com Banho-Maria e Drenagem Inclinada',
      item2: 'Bandeja Seca Estática Sob Queimadores de Rotisserie',
      winner: 'item1',
      verdict:
        'Uma calha inclinada com banho-maria e drenagem contínua é muito mais segura que uma bandeja seca estática sob queimadores radiantes. Bandejas secas podem acumular 10–20 L de gordura de ave a 180°C–220°C com restos de pele e osso, criando risco crítico Classe K, pois a gordura inflama a 315°C–330°C e entra em autoignição a 360°C–390°C (680°F–734°F). Água fria com drenagem reduz névoa lipídica, acroleína e creosota frente à Tabela 12.4 da NFPA 96 (2024).',
      table: [
        {
          aspect: 'Risco de Incêndio Classe K',
          item1Value: 'Água resfria a gordura abaixo de 315°C–330°C e drena continuamente',
          item2Value: 'CRÍTICO — 10–20 L parados a 180°C+ podem entrar em autoignição (360°C–390°C)',
        },
        {
          aspect: 'Acúmulo de Creosota no Duto',
          item1Value: 'Menor vaporização retarda atingir 0.078 pol (2,000 µm) na NFPA 96',
          item2Value: 'Gordura reaquecida lança mais aerossóis, entupindo filtros e dutos',
        },
        {
          aspect: 'Acroleína e Pirólise de HAP',
          item1Value: 'Menor temperatura reduz acroleína (OSHA/NIOSH 0.1 ppm) e fumaça HAP',
          item2Value: 'Resíduos secos queimados elevam irritação e partículas BaP/PAH4',
        },
        {
          aspect: 'Entupimento e Limpeza',
          item1Value: 'Desobstruir peneiras de pele/osso e lavar o dreno a cada turno',
          item2Value: 'Esvaziar gordura fervente no meio do turno eleva riscos de derramamento',
        },
        {
          aspect: 'Conformidade FDA Food Code',
          item1Value: 'Apoia § 4-204.11 (anti-gotejamento) com higienização diária',
          item2Value: 'Crostas carbonizadas dificultam limpeza (§ 4-202.18)',
        },
        {
          aspect: 'Supressão de Incêndio',
          item1Value: 'Mantém obrigatoriedade de UL 300 (ex. Ansul R-102) e coifa ≥1,500 FPM',
          item2Value: 'UL 300 obrigatório com maior risco de labareda atingir o duto',
        },
      ],
      item1Pros: [
        'Reduz drasticamente incêndios Classe K durante longos ciclos de frango assado',
        'Diminui acroleína irritante e formação rápida de creosota em coifas Tipo I',
        'Evita carregar bandejas abertas de gordura fervente durante o expediente',
      ],
      item2Pros: [
        'Preserva caldo concentrado para molhos em assados domésticos rápidos',
        'Dispensa ponto de drenagem e sensor de água em equipamentos compactos',
        'Construção simples sem boias para descalcificar',
      ],
      useCases: [
        'Padronize calhas com banho-maria drenadas em todas as rotisseries comerciais.',
        'Verifique nível de água e limpe peneiras todo turno para não secar.',
        'Restrinja bandejas secas a assados caseiros eventuais fora de queimadores de 500°C.',
      ],
      safetyNotes: [
        'NUNCA jogue água em fogo de gordura seca: o vapor projeta óleo em chamas violentamente.',
        'Drene e lave a calha ao fim de cada turno para evitar entupimento com 10–20 L de gordura quente.',
        'Siga a NFPA 96 (2024) Tabela 12.4: limpeza até ≤50 µm em 0.078 pol (2,000 µm) no duto ou 0.125 pol (3,175 µm) no ventilador.',
      ],
      faqs: [
        {
          question: 'Por que remover ossos e pele da calha diariamente?',
          answer: 'Eles entopem o dreno e represam 10–20 L de gordura quente junto aos queimadores, elevando risco de autoignição (360°C–390°C).',
        },
        {
          question: 'Pode jogar água numa bandeja seca pegando fogo?',
          answer: 'Não. A água vira vapor (~1,600× o volume) e espalha chamas. Desligue a energia/gás e acione o sistema UL 300 ou extintor Classe K.',
        },
        {
          question: 'O banho-maria ajuda a espaçar limpiezas NFPA 96?',
          answer: 'Sim: reduz a re-vaporização da gordura e desacelera o acúmulo rumo ao gatilho de 0.078 pol (2,000 µm).',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Calha Drenada com Banho-Maria vs. Bandeja Seca Estática',
          threshold: 'Fulgor: 315°C–330°C | Autoignição: 360°C–390°C | Risco: 10–20 L acumulados',
          details: 'Resfriar e drenar a gordura evita ignição e reduz aerossóis de acroleína e creosota.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / OSHA / FDA',
          standard: 'NFPA 96 (2024) Tabela 12.4, UL 300, FDA § 4-204.11 e Acroleína 0.1 ppm',
          citation: 'Orienta mitigação Classe K, limpeza ≤50 µm em metal nu e rotina diária de drenagem.',
        },
        applianceSpecs: {
          parameter: 'Rotina Diária de Segurança',
          guideline: 'Checar água antes de acender, limpar peneiras, drenar ao fim do turno e manter UL 300 ativo.',
        },
      },
    }),

    attachLinks('304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', {
      category: 'container-material',
      item1: 'Bandeja Coletora de Aço Inox 304 (18/8) Reforçado',
      item2: 'Bandeja Descartável Fina de Alumínio',
      winner: 'item1',
      verdict:
        'O aço inoxidável 304 (18/8) reforçado supera amplamente as bandejas descartáveis de alumínio em rotisseries comerciais e assados frequentes em casa. Bandejas finas dobram ao carregar gordura a 180°C, gerando queimaduras graves e fogo Classe K, além de sofrer corrosão com temperos ácidos (pH <4.5: limão, vinagre, vinho ou tomate). A EFSA limita a ingestão semanal tolerável (TWI) de alumínio a 1 mg/kg pc/semana, e o alerta EU RASFF #2026.3907 (maio 2026) flagrou migração excessiva em bandejas BBQ descartáveis em cinco países.',
      table: [
        {
          aspect: 'Rigidez com Gordura Quente',
          item1Value: 'Estrutura rígida carrega gordura a 180°C sem dobrar nem vazar',
          item2Value: 'Folha fina cede no transporte → escaldaduras e incêndio Classe K',
        },
        {
          aspect: 'Lixiviação em Temperos Ácidos',
          item1Value: 'Camada passivada Cr2O3 resiste a pH <4.5 (cítricos, vinagre, tomate)',
          item2Value: 'Al2O3 dissolve em ácidos/sal → eleva ingestão frente à TWI EFSA 1 mg/kg pc/sem',
        },
        {
          aspect: 'Contexto EU RASFF 2026',
          item1Value: 'Grau alimentício conforme CoE CM/Res(2020)9 (SRL Ni 0.14 mg/kg)',
          item2Value: 'Reflete EU RASFF #2026.3907 (maio 2026): excesso de Al acima de 5.0 mg/kg SRL',
        },
        {
          aspect: 'Estabilidade Térmica',
          item1Value: 'Suporta 500°C–800°C+ sob queimadores sem derreter',
          item2Value: 'Espessura 0.05–0.12 mm funde ~660°C ou fura em labaredas secas',
        },
        {
          aspect: 'Higiene e NSF/ANSI 51',
          item1Value: 'Lavável em lava-louças industrial e desengraxantes; padrão NSF/ANSI 51',
          item2Value: 'Uso único; dobras acumulam gordura e corroem com detergente alcalino',
        },
        {
          aspect: 'Firmeza Sob Exaustão Forte',
          item1Value: 'Peso adequado impede deslocamento sob ≥1,500 FPM',
          item2Value: 'Bandeja leve pode sair do lugar e encostar em resistências',
        },
      ],
      item1Pros: [
        'Evita tombamentos por dobra com gordura a 180°C e fogo Classe K',
        'Não reage com salmouras ácidas, vinagre ou cítricos',
        'Reutilizável em ciclos térmicos de 82°C sem lixo descartável',
      ],
      item2Pros: [
        'Baixo preço inicial para churrascos esporádicos longe da chama',
        'Economiza limpeza pontual se apoiada sobre assadeira rígida de aço',
        'Muito leve para transportar alimentos secos já frios',
      ],
      useCases: [
        'Use sempre bandejas rígidas 304/316L em rotisseries comerciais e uso doméstico contínuo.',
        'Em casa, apoie sempre bandejas descartáveis de alumínio sobre assadeira rígida e evite ácidos quentes.',
        'Resfrie totalmente a gordura antes de descartar e retire o excesso antes da lavagem.',
      ],
      safetyNotes: [
        'Não erga bandeja de alumínio cheia de gordura quente sem suporte rígido por baixo.',
        'Evite assar marinadas ácidas (pH <4.5) direto no alumínio nu (EFSA 1 mg/kg pc/sem).',
        'Mantenha bandejas vazias longe de chamas ou emissores >500°C.',
      ],
      faqs: [
        {
          question: 'O que o alerta EU RASFF #2026.3907 detectou?',
          answer: 'Em maio de 2026, a Bélgica alertou cinco países sobre migração excessiva de alumínio em bandejas BBQ descartáveis acima do limite CoE CM/Res(2020)9 de 5.0 mg/kg.',
        },
        {
          question: 'Inox 304 é seguro com limão e vinagre?',
          answer: 'Sim. O aço inox 304/316L passivado resiste bem a ácidos alimentares e atende NSF/ANSI 51; apenas evite ferver sal seco por longos períodos.',
        },
        {
          question: 'Como usar alumínio descartável com mais segurança?',
          answer: 'Apoie sempre sobre uma assadeira rígida de aço, evite ácidos fortes se consumir o molho e espere esfriar antes de descartar.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Aço Inox 304 Reforçado vs. Alumínio Descartável Fino',
          threshold: 'TWI Al: 1 mg/kg pc/sem | SRL Al CoE: 5.0 mg/kg | Fusão Al ~660°C vs. 304 >1,400°C',
          details: 'O Al2O3 se corrói em molhos ácidos/salgados e o alumínio fino cede sob gordura a 180°C.',
        },
        safetyStandard: {
          organization: 'EFSA / EU RASFF / CoE EDQM / NSF',
          standard: 'EFSA 1 mg/kg pc/sem, EU RASFF #2026.3907, CoE CM/Res(2020)9 e NSF/ANSI 51',
          citation: 'Conecta o alerta europeu de maio de 2026 à higienização comercial e prevenção Classe K.',
        },
        applianceSpecs: {
          parameter: 'Regra de Seleção de Bandeja Coletora',
          guideline: 'Preferir inox 304/316L rígido sob queimadores; apoiar descartáveis sempre em chapa rígida.',
        },
      },
    }),
  ],

  'zh-cn': [
    attachLinks('gas-rotisserie-oven-vs-electric-rotisserie-oven-pah', {
      category: 'cooking-method',
      item1: '商用燃气红外/明火旋转烤鸡炉',
      item2: '全封闭电热对流旋转烤鸡炉',
      winner: 'item2',
      verdict:
        '若优先降低多环芳烃（PAH）生成、杜绝室内 NO2/CO 燃烧废气并更好控制烟道油垢积碳，封闭式电热对流旋转烤鸡炉明显优于明火燃气红外烤炉。禽类油脂滴落在 >500°C 的燃气红外陶瓷板或火排上时，会发生热解生成 PAH 并把油雾送入烟道。依据 NFPA 96 (2024) 表 12.4，风管油垢达 0.078 英寸（2.0 mm / 2,000 µm）或风机罩达 0.125 英寸（3,175 µm）时，必须彻底清洗至裸金属（残留 ≤0.002 英寸 / 50 µm）。燃气炉出香快、烤色佳，但必须配备风速 ≥1,500 FPM 的 Type I 排烟罩、UL 1046 挡板滤网及 UL 300 湿化学灭火系统。',
      table: [
        {
          aspect: '热解与 PAH 风险',
          item1Value: '油脂接触 >500°C 燃气红外板时升高；参考欧盟 (EU) 2023/915（标准熏肉 BaP 2.0 / PAH4 12.0 µg/kg）',
          item2Value: '屏蔽式电热管配合及时排油，局部爆燃热解显著降低',
        },
        {
          aspect: '室内燃烧废气',
          item1Value: '产生 NO2、CO 及微量苯，严禁无烟道运行，必须接 NFPA 96 Type I 室外排风',
          item2Value: '零燃烧 NO2/CO；部分控油电动机型经 AHJ 批准可评估 UL 710B 无烟道方案',
        },
        {
          aspect: '禽脂自燃与蹿火',
          item1Value: '禽油闪点 315°C–330°C，自燃点 360°C–390°C；红外板开裂会加剧热点',
          item2Value: '无明火直触，但盘内积存 180°C 热油仍存在 K 类火灾风险',
        },
        {
          aspect: 'NFPA 96 (2024) 清洗触发值',
          item1Value: '风管 0.078 英寸（2,000 µm）/ 风机罩 0.125 英寸（3,175 µm）；洗后 ≤50 µm',
          item2Value: '凡产生含油蒸汽，适用完全相同的表 12.4 清洗阈值',
        },
        {
          aspect: '员工职业暴露限值',
          item1Value: 'CTPV：OSHA 0.2 / NIOSH 0.1 mg/m³；丙烯醛：OSHA/NIOSH 0.1 ppm（STEL 0.3），ACGIH 0.1 ppm C',
          item2Value: '限值相同，但维持 ≥1,500 FPM 捕集风速时更容易达标',
        },
        {
          aspect: 'FDA 食品法典通风条款',
          item1Value: '须满足 § 4-301.14 排风量、§ 4-204.11 防滴漏及 § 4-202.18 可拆洗滤网',
          item2Value: '食品接触区防护要求与燃气炉完全一致',
        },
      ],
      item1Pros: [
        '辐射上色迅速、表皮酥脆，契合大型商超熟食区高翻台需求',
        '火候响应即时，连续补货烤制时回温能力强',
        '在已铺设天然气或液化气管道的门店内电力负荷更低',
      ],
      item2Pros: [
        '彻底消除室内 NO2、CO 及燃气延迟点火爆燃隐患',
        '封闭式加热管减少禽油滴落引发的明火热解与蹿火',
        '炉温分布均匀，可降低 >360°C 焦糊与刺激性丙烯醛烟雾',
      ],
      useCases: [
        '商场岛柜、小型熟食咖啡馆及城市紧凑后厨优先选用封闭式电热旋转烤鸡炉。',
        '仅在配备 ≥1,500 FPM Type I 烟罩、每日点检红外板及 UL 300 灭火系统时选用燃气红外炉。',
        '出炉须用探针检测鸡腿内侧、鸡翅与鸡胸最厚处达到 ≥73.9°C（165°F）。',
      ],
      safetyNotes: [
        '点火前如发现燃气红外陶瓷板开裂，应立即更换以防火焰偏冲和油污爆燃。',
        '严禁烟道油垢超过 NFPA 96 表 12.4：风管 0.078 英寸（2.0 mm / 2,000 µm）或风机罩 0.125 英寸（3,175 µm）。',
        '确保 UL 1046 不锈钢挡板滤网严密无旁路缝隙，并保持 UL 300 湿化学灭火系统处于有效检定状态。',
      ],
      faqs: [
        {
          question: '电热旋转烤鸡炉还需要按 NFPA 96 清洗风管吗？',
          answer: '需要。只要产生含油蒸汽就受 NFPA 96 (2024) 表 12.4 约束：风管油垢达 0.078 英寸（2,000 µm）或风机罩达 0.125 英寸（3,175 µm）时，须清洗至裸金属（残留 ≤50 µm）。',
        },
        {
          question: '欧盟 (EU) 2023/915 对烟熏/烤肉的 PAH 限值是多少？',
          answer: '该法规已替代 EU 835/2011：标准熏肉上限为 BaP 2.0 µg/kg 与 PAH4 12.0 µg/kg；仅符合条件的传统烟熏豁免项目适用 5.0 / 30.0 µg/kg。',
        },
        {
          question: '禽类油脂在多高温度下会自燃？',
          answer: '熔融禽油闪点约为 315°C–330°C，自燃温度在 360°C–390°C（680°F–734°F）之间。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '燃气红外明火辐射 vs. 封闭式电热对流',
          threshold: '禽油自燃: 360°C–390°C | NFPA 96 风管: 0.078 英寸 (2,000 µm) | ≥1,500 FPM',
          details: '油脂滴落 >500°C 燃气红外板会加剧 PAH 热解与风管油垢沉积；电热炉可消除燃烧源 NO2/CO。',
        },
        safetyStandard: {
          organization: 'NFPA / EU / OSHA / NIOSH / FDA',
          standard: 'NFPA 96 (2024) 表 12.4、(EU) 2023/915、UL 300 及 FDA § 4-301.14 / 4-204.11 / 4-202.18',
          citation: '明确油垢 ≤50 µm 清洗标准、BaP/PAH4 限值（2.0 / 12.0 µg/kg）及员工 CTPV/丙烯醛暴露限值。',
        },
        applianceSpecs: {
          parameter: '商用烤鸡炉排烟与巡检规范',
          guideline: '保持 ≥1,500 FPM Type I 排风、每班冲洗集油槽、压紧 UL 1046 滤网并维持 UL 300 灭火系统正常。',
        },
      },
    }),

    attachLinks('sealed-personal-blender-cup-vs-vented-pitcher-blender', {
      category: 'appliance-safety',
      item1: '密封旋盖式单人随行/子弹料理杯',
      item2: '带排气孔盖的全尺寸台式搅拌杯',
      winner: 'item2',
      verdict:
        '打热汤、长时间高速搅拌或混入含气饮品时，带排气孔盖的台式搅拌杯比密封旋盖单人杯安全得多。密封杯没有任何泄压口，摩擦升温与蒸汽会直接憋压，而杯口损伤将急剧放大爆裂风险。2026 年 12 月 10 日，Capital Brands 与美国 CPSC 宣布召回 #27-122，涉及美国约 3,150 万台（加拿大另约 782,914 台）2012 年 3 月至 2026 年 11 月售出的 Nutribullet 600W/900W 个人搅拌机；累计报告 1,350+ 起事故、330+ 人受伤（割伤及一/二度烫伤），原因正是受损杯口导致过压并使杯体与刀座强行分离。',
      table: [
        {
          aspect: '泄压/排气结构',
          item1Value: '零排气孔——全封闭容器易因摩擦生热、温热液体或 CO2 急剧憋压',
          item2Value: '可拆式杯盖中心小塞可在常压下安全排出蒸汽',
        },
        {
          aspect: 'CPSC 召回 #27-122 涉及规模',
          item1Value: '美国约 3,150 万台（加拿大约 782,914 台）；1,350+ 起事故、330+ 受伤',
          item2Value: '无底部承压旋扣结构，不存在蒸汽顶飞刀座的失效模式',
        },
        {
          aspect: '热液与碳酸饮料禁忌',
          item1Value: '严禁使用——切勿在密封随行杯中搅拌热、温或碳酸液体',
          item2Value: '仅限 ≤1/2 容量、拔掉排气塞并按住折巾，从最低档起步',
        },
        {
          aspect: '单次最长搅拌时间',
          item1Value: '严格限制每次 ≤1 分钟，防止高速摩擦过压',
          item2Value: '敞口散热更好（仍需关注液体温度变化）',
        },
        {
          aspect: '杯口与螺纹疲劳敏感度',
          item1Value: '凹痕、缺口、裂纹或崩边即破坏密封；每次使用前需在强光下检查',
          item2Value: '刀组不靠杯口承压螺纹锁紧，机械容错度更高',
        },
        {
          aspect: '官方免费补救渠道',
          item1Value: '在 Nutribullet.com 上传破损杯口照片（866-204-6110 / CapitalBrands5077@sedgwick.com）',
          item2Value: '定期检查胶圈与裂纹，并在召回查询工具核对品牌型号',
        },
      ],
      item1Pros: [
        '体积小巧，适合 60 秒内快速制作冷饮奶昔、冰沙与冷酱料',
        '杯身可直接作为随行杯携带，减少刷洗器具',
        '小型涡流对冷冻浆果与少量坚果碎击效率高',
      ],
      item2Pros: [
        '带排气杯盖从结构上避免蒸汽/CO2 爆压及杯体飞脱伤人',
        '避开 CPSC 召回 #27-122 暴露出的旋口边缘疲劳爆裂风险',
        '适合家庭大容量批处理，也可在开盖排气条件下处理温热浓汤',
      ],
      useCases: [
        '密封单人杯仅用于冷饮且无气食材，单次 ≤1 分钟并提前检查杯口完好。',
        '凡制作热汤、温酱或稠厚坚果酱，改用带排气孔台式搅拌杯或敞口手持料理棒。',
        '若家中 Nutribullet 600W/900W 杯口受损，立即停用，但在照片审核通过前切勿丢弃原杯。',
      ],
      safetyNotes: [
        '核对主机正面“Nutribullet”标识与底部“600W”或“900W”压印（2012 年 3 月–2026 年 11 月在 Walmart、Target、Home Depot、Best Buy 及 Amazon 销售）。',
        '照片申请提交前务必保留破损杯体，审核通过后方可按指引处置。',
        '建议轻柔手洗杯口螺纹，避免洗碗机高温烘干加速塑料疲劳缺口。',
      ],
      faqs: [
        {
          question: '如何核对我的 Nutribullet 是否属于 CPSC 召回 #27-122？',
          answer: '查看机身正面是否印有“Nutribullet”、底部是否压印“600W”或“900W”。2026 年 12 月 10 日公告涵盖美国约 3,150 万台（加拿大约 782,914 台）2012 年 3 月至 2026 年 11 月售出产品，须在强光下逐个检查杯口有无凹痕、崩缺或裂纹。',
        },
        {
          question: '杯口损坏后怎样免费更换新杯？',
          answer: '立即停用并暂留旧杯，前往 Nutribullet.com（product recalls）上传受损照片，或致电 866-204-6110（美东工作日 8:00–17:00）/ 发邮件至 CapitalBrands5077@sedgwick.com，审核通过可免费领取新杯、更新说明与警示贴纸。',
        },
        {
          question: '完好无损的随行杯为什么也不能打热汤？',
          answer: '因为杯体全封闭无泄压口，热汤、温茶或碳酸饮料搅拌时蒸汽与 CO2 迅速膨胀，仍可能强行冲开刀座造成割伤及一/二度烫伤。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '全封闭承压单人杯 vs. 常压排气台式搅拌杯',
          threshold: '单次 ≤1 分钟 | 严禁热/温/含气液体 | 330+ 受伤（CPSC #27-122）',
          details: '高速摩擦升温叠加上口凹裂崩缺，导致密封杯过压并与刀座强行爆开分离。',
        },
        safetyStandard: {
          organization: 'CPSC / Capital Brands',
          standard: 'CPSC 召回 #27-122（2026-12-10）— Nutribullet 600W 与 900W',
          citation: '涉及美国约 3,150 万台（加拿大约 782,914 台），2012-03 至 2026-11 售出；1,350+ 事故报告与 330+ 受伤。',
        },
        applianceSpecs: {
          parameter: '杯口点检与召回申领规范',
          guideline: '强光查杯口、冷打 ≤1 分钟，经 Nutribullet.com 或 866-204-6110 获批前保留损坏杯体。',
        },
      },
    }),

    attachLinks('spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven', {
      category: 'appliance-safety',
      item1: '弹簧对开法式门台式空气炸烤箱',
      item2: '重力下翻带限位单门空气炸烤箱',
      winner: 'item2',
      verdict:
        '采用机械限位与重力下翻设计的单门空气炸烤箱，比带张力弹簧的对开法式门烤箱更能降低前臂烫伤风险。200°C（400°F）取盘时若肘部或夹子轻碰法式门，绷紧的弹簧可能瞬间将烫热玻璃门回弹夹向手腕。2026 年 11 月，CPSC 召回 #27-069 涉及 Target 独家销售（2021 年 10 月–2026 年 6 月）的约 176,000 台（175,951 台）Gourmia GTF7530 9 片式数显空气炸烤箱（UPC 810002862779），已报告 57 起意外关门、40 人手部或手腕烫伤。相比之下，2026 年 10 月针对 Kalorik MAXX 的单方警示无维修套件，官方建议直接报废处置。',
      table: [
        {
          aspect: '门体意外回弹夹烫风险',
          item1Value: '弹簧对开门脱开定位后可能瞬间横向回扣烫伤手腕前臂',
          item2Value: '下铰链顺应重力向下放平并由限位止挡稳固支撑，远离手臂',
        },
        {
          aspect: 'CPSC 召回 #27-069（Gourmia GTF7530）',
          item1Value: '约 176,000（175,951）台，UPC 810002862779，57 起事故与 40 起烫伤（Target）',
          item2Value: '不涉及法式对开门侧向弹簧回弹结构隐患',
        },
        {
          aspect: '与 Kalorik MAXX（2026-10）警示区别',
          item1Value: '另案单方警示无召回维修件——原进口商已停业，建议报废处置',
          item2Value: '使用前仍须逐款核对 CPSC 最新召回数据库',
        },
        {
          aspect: '免费补救方案',
          item1Value: 'Gourmia GTF7530：通过 gourmia.com/recall.asp / 888-834-0092 免费邮寄门挡维修包',
          item2Value: '每季度检查铰链螺丝与开门止挡手感，发现上翘立即停用',
        },
        {
          aspect: '双手端盘操作空间',
          item1Value: '两侧玻璃门构成较窄通道，裸露手腕靠近高温玻璃边沿',
          item2Value: '正面视野开阔，便于双手戴手套稳托重烤盘',
        },
        {
          aspect: '烤网材质兼容性',
          item1Value: '多数配备无涂层 304 不锈钢烤网（无 PTFE 剥落）',
          item2Value: '同样普遍提供 304 不锈钢裸网与可抽拉接渣盘',
        },
      ],
      item1Pros: [
        '联动双门减少前方开门半径，适合台面较浅的厨房',
        '常见配置无涂层 304 不锈钢烤架，避免不粘涂层起皮',
        '腔体宽敞，可放 12 英寸披萨或 9 片吐司烤盘',
      ],
      item2Pros: [
        '从源头消除侧置张力弹簧将 200°C 玻璃门横弹向手腕的风险',
        '重力支撑使门体稳固开启在 90°，翻面操作从容',
        '横向开口更利于双手戴厚手套稳定取出沉重烤盘',
      ],
      useCases: [
        '家有儿童、台面拥挤或需频繁翻面时，优先选择带明确止挡的下翻单门烤箱（或抽屉炸篮款）。',
        '拥有 Gourmia GTF7530 的用户应立即停用，直至装好官方免费寄送的门挡维修套件。',
        '拥有 2026 年 10 月警示点名 Kalorik MAXX / MAXX Advance 的用户应直接处置而非转赠。',
      ],
      safetyNotes: [
        '检查机身背面或底部铭牌是否标注型号 GTF7530 与 UPC 810002862779（Target 独家约 $150，2021-10 至 2026-06）。',
        '登录 www.gourmia.com/recall.asp 或致电 888-834-0092（美东工作日 9:00–17:00）申领免费门挡套件。',
        '取盘务必佩戴护过手腕的隔热手套，并将烤架拉出半程置于耐热垫上操作。',
      ],
      faqs: [
        {
          question: 'Gourmia GTF7530 召回（#27-069）与 Kalorik MAXX 有何区别？',
          answer: 'Gourmia GTF7530（2026 年 11 月，约 176,000 台 Target 售出）提供官方免费邮寄门挡维修包；而 2026 年 10 月的 Kalorik MAXX 警示因原进口商停业无维修件，CPSC 建议直接报废。',
        },
        {
          question: 'Gourmia GTF7530 造成了多少起烫伤？',
          answer: '制造商共收到 57 起弹簧法式门意外关闭报告，其中 40 起导致手部或手腕烫伤。',
        },
        {
          question: '为什么下翻单门烤箱取盘更安全？',
          answer: '底部铰链依靠重力与机械止挡向下保持敞开，不存在横向张力弹簧脱扣后回弹烫伤前臂的隐患。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '弹簧对开法式门 vs. 重力限位下翻单门',
          threshold: '工作温度: ~200°C (400°F) | GTF7530: 57 起事故 / 40 起手腕烫伤',
          details: '轻碰脱开弹簧定位会导致高温玻璃门瞬间回夹手腕；重力下翻结构抗误关能力更强。',
        },
        safetyStandard: {
          organization: 'CPSC / Gourmia',
          standard: 'CPSC 召回 #27-069（2026-11）— 型号 GTF7530（UPC 810002862779）',
          citation: '涉及 Target 独家 ~176,000（175,951）台（2021-10–2026-06）；对比 2026-10 Kalorik MAXX 无补救报废警示。',
        },
        applianceSpecs: {
          parameter: '台式烤箱防烫与维修包指引',
          guideline: '在 gourmia.com/recall.asp 或 888-834-0092 申领门挡套件，日常操作佩戴长款隔热手套。',
        },
      },
    }),

    attachLinks('water-bath-grease-trough-vs-dry-drip-pan-rotisserie', {
      category: 'cooking-method',
      item1: '坡面水浴自排水旋转烤炉集油槽',
      item2: '燃烧器下方静态干式接油盘',
      winner: 'item1',
      verdict:
        '坡面水浴或自排水旋转烤炉集油槽的防火安全性远胜置于辐射燃烧器下的静态干式接油盘。干盘极易与碎骨和鸡皮混积 10–20 L 温度达 180°C–220°C 的禽油，由于禽油闪点 315°C–330°C、自燃点 360°C–390°C（680°F–734°F），随时可能引发 K 类油池火。保持水位冷却并及时排走油脂，可显著抑制油雾挥发、丙烯醛刺激烟气与风管油垢沉积，从而更易守住 NFPA 96 (2024) 表 12.4 红线。',
      table: [
        {
          aspect: 'K 类油池起火风险',
          item1Value: '水层将滴落油脂冷却在 315°C–330°C 闪点之下并持续排出',
          item2Value: '极高——10–20 L 高温积油靠近火源可能闪燃并自燃（360°C–390°C）',
        },
        {
          aspect: '烟道油垢与 creosote 速率',
          item1Value: '抑制油脂二次汽化，延缓逼近 0.078 英寸（2,000 µm）清洗线',
          item2Value: '盘内沸油持续释放高浓度油雾，快速堵塞挡板与风管',
        },
        {
          aspect: '丙烯醛与 PAH 热解',
          item1Value: '低温水槽降低丙烯醛（OSHA/NIOSH 0.1 ppm）与 PAH 烟雾',
          item2Value: '焦糊鸡皮和干烧油垢推高刺激性醛类与 BaP/PAH4 排放',
        },
        {
          aspect: '滤网堵塞与维护',
          item1Value: '每班次须清理骨渣鸡皮滤网并冲洗排油管，防止烧干倒灌',
          item2Value: '班中人工舀排滚烫热油极易引发泼溅烫伤',
        },
        {
          aspect: 'FDA 食品法典卫生要求',
          item1Value: '每日冲洗时更易满足 § 4-204.11 防滴漏与易清洁规范',
          item2Value: '碳化焦垢难以彻底洗净，影响 § 4-202.18 清洁达标',
        },
        {
          aspect: '灭火系统配置',
          item1Value: '仍须配备 UL 300 湿化学灭火（如 Ansul R-102）及 ≥1,500 FPM 烟罩',
          item2Value: '同样强制 UL 300，且火势窜入风管概率显著更高',
        },
      ],
      item1Pros: [
        '在长时间大量烤鸡工况下大幅降低 K 类油池起火与闪爆风险',
        '有效减少厨房丙烯醛刺激气味及 Type I 风管油垢堆积',
        '省去营业高峰期端运滚烫明盘油脂的高危操作',
      ],
      item2Pros: [
        '家用小批低温烘烤时便于收集浓缩肉汁做酱',
        '便携小炉无需铺设给排水接口或液位传感器',
        '结构简单，无浮球阀水垢维护需求',
      ],
      useCases: [
        '所有商用高负荷旋转烤鸡炉均应标配坡面水浴槽或连续排油盆。',
        '每班巡检水位并清理皮骨过滤网，杜绝干烧与油脂倒灌。',
        '浅干盘仅限于家用偶发小份烤制，严禁置于 500°C 商用辐射炉下方。',
      ],
      safetyNotes: [
        '严禁向已经起火的干油盘泼水——瞬间汽化会将燃火热油喷溅全场。',
        '每班结束必须排空冲洗水槽与排水管，防止碎骨堵塞导致 10–20 L 滚烫油脂滞留。',
        '按 NFPA 96 (2024) 表 12.4 执行检测：风管达 0.078 英寸（2,000 µm）或风机罩达 0.125 英寸（3,175 µm）须洗至 ≤50 µm 裸金属。',
      ],
      faqs: [
        {
          question: '为何每天都要清理集油槽里的鸡骨和碎皮？',
          answer: '堵塞滤网会使 10–20 L 高温油脂反灌并停留在辐射火源旁，抵消水冷效果并逼近 360°C–390°C 自燃点。',
        },
        {
          question: '干油盘着火时能倒水扑灭吗？',
          answer: '绝对不行！水会瞬间膨胀为约 1,600 倍体积蒸汽并引爆油火。应立刻断气断电，触发 UL 300 湿化学系统或使用 K 类灭火器。',
        },
        {
          question: '水浴槽能否延长 NFPA 96 清洗间隔？',
          answer: '可以辅助延缓。它抑制油盘二次汽化，减少进入烟罩挡板的油雾，从而放慢逼近 0.078 英寸（2,000 µm）触发值的速度。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '水浴冷却自排水槽 vs. 静态辐射干油盘',
          threshold: '闪点: 315°C–330°C | 自燃: 360°C–390°C | 积油风险: 10–20 L',
          details: '水冷连续排油将脂质压制在闪点以下，减少丙烯醛与风管油垢沉积。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / OSHA / FDA',
          standard: 'NFPA 96 (2024) 表 12.4、UL 300、FDA § 4-204.11 及丙烯醛 0.1 ppm',
          citation: '涵盖 K 类油池火抑制、裸金属 ≤50 µm 清洗限值及每班排污冲洗规范。',
        },
        applianceSpecs: {
          parameter: '集油槽每日安全作业指引',
          guideline: '点火前查水位、班中清滤网、下班彻底排污冲洗并确保 UL 300 有效。',
        },
      },
    }),

    attachLinks('304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', {
      category: 'container-material',
      item1: '加厚 304（18/8）不锈钢旋转烤炉接油盘',
      item2: '一次性薄款铝箔接油盘',
      winner: 'item1',
      verdict:
        '无论商用旋转烤炉还是家用高频烘烤，加厚 304（18/8）不锈钢接油盘都全面优于一次性薄铝箔盘。薄铝盘端取 180°C 热禽油时极易折弯塌陷，引发严重烫伤与 K 类油脂爆燃；裸铝氧化膜在柠檬、醋、番茄或红酒等酸性腌汁（pH <4.5）下也会加速溶出。EFSA 将铝的每周可耐受摄入量（TWI）限定在 1 mg/kg 体重/周，且 2026 年 5 月欧盟 RASFF #2026.3907 通报了 5 国一次烧烤铝盘铝迁移超标。符合 NSF/ANSI 51 的厚钢盘刚性稳固、耐酸耐洗且零耗材浪费。',
      table: [
        {
          aspect: '盛装热油时的结构刚性',
          item1Value: '厚钢盘稳固承托 180°C 大量热油，无折叠漏洒风险',
          item2Value: '薄铝箔端起易折塌，极易酿成烫伤及 K 类起火',
        },
        {
          aspect: '酸性腌汁溶出风险',
          item1Value: '钝化 Cr2O3 表面耐受 pH <4.5 柠檬、醋、酒与番茄汁',
          item2Value: '两性 Al2O3 遇酸碱盐剥落，逼近 EFSA 1 mg/kg 体重/周 TWI',
        },
        {
          aspect: '欧盟 RASFF 2026 警示参考',
          item1Value: '符合食品接触级；CoE CM/Res(2020)9 镍 SRL 0.14 mg/kg',
          item2Value: '呼应 RASFF #2026.3907（2026-05）：一次性铝烤盘超 5.0 mg/kg 限值',
        },
        {
          aspect: '高温辐射稳定性',
          item1Value: '耐受 500°C–800°C+ 辐射区，不熔化不穿孔',
          item2Value: '0.05–0.12 mm 薄箔约 660°C 熔融，干燃时易烧穿',
        },
        {
          aspect: '卫生与 NSF/ANSI 51',
          item1Value: '耐受商用洗碗机与碱性去油剂，符合 NSF/ANSI 51',
          item2Value: '仅限一次使用；褶皱藏油且遇碱易腐蚀',
        },
        {
          aspect: '强排风与热风稳定性',
          item1Value: '配重稳固，不受 ≥1,500 FPM 烟罩负压吹移',
          item2Value: '过轻易被强风吹偏，堵塞排油或触碰电热管',
        },
      ],
      item1Pros: [
        '杜绝 180°C 热油盘折塌泼溅烫伤及 K 类火灾',
        '不与酸性盐水、醋汁、柑橘与番茄腌料发生化学反应',
        '可反复经受 82°C（180°F）商用热清洗，环保耐用',
      ],
      item2Pros: [
        '偶发户外烧烤远离明火时初期成本较低',
        '配合刚性钢烤盘托底时可节省单次刷盘时间',
        '冷却干燥食材短途携带非常轻便',
      ],
      useCases: [
        '商用旋转烤炉及高频家用烘烤应全程配备定制加厚 304/316L 不锈钢盘。',
        '家用偶发使用薄铝箔盘时，必须垫在刚性钢烤盘内搬运，并避开强酸热汁。',
        '待禽油完全冷却后再倾倒处理，洗前先擦除厚油膜。',
      ],
      safetyNotes: [
        '切勿在无硬托板支撑下徒手端取装满热油的一次性铝箔盘。',
        '避免将 pH <4.5 酸性酱汁直接置于裸铝盘中高温炖烤（EFSA TWI 1 mg/kg 体重/周）。',
        '勿将空薄铝盘遗留在明火或 >500°C 红外发射板附近。',
      ],
      faqs: [
        {
          question: '欧盟 RASFF #2026.3907 通报了什么问题？',
          answer: '2026 年 5 月比利时向五国发出通报，检出一次性烧烤铝盘的铝迁移量超出 CoE CM/Res(2020)9 规定的 5.0 mg/kg 特定释放限值。',
        },
        {
          question: '304 不锈钢接油盘适合接触柠檬汁和醋吗？',
          answer: '适合。钝化 304/316L 不锈钢耐有机酸远优于裸铝且符合 NSF/ANSI 51；仅需避免长时间干煮高浓盐卤以防点蚀。',
        },
        {
          question: '家用如何更安全地使用一次性铝盘？',
          answer: '始终把它套入硬质钢烤盘内防止折塌，如需食用肉汁则避开强酸性腌料，并待油脂凉透后再丢弃。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '加厚 304 不锈钢 vs. 一次性薄铝箔',
          threshold: '铝 TWI: 1 mg/kg 体重/周 | CoE 铝 SRL: 5.0 mg/kg | 铝熔 ~660°C vs. 304 >1,400°C',
          details: '裸铝 Al2O3 在 pH <4.5 酸咸汁中腐蚀溶出，且薄盘在 180°C 重油下极易折塌。',
        },
        safetyStandard: {
          organization: 'EFSA / EU RASFF / CoE EDQM / NSF',
          standard: 'EFSA 1 mg/kg 体重/周、EU RASFF #2026.3907、CoE CM/Res(2020)9 及 NSF/ANSI 51',
          citation: '结合 2026 年 5 月欧洲铝迁移预警、商用清洁度与防烫防火标准。',
        },
        applianceSpecs: {
          parameter: '接油盘安全选型守则',
          guideline: '辐射炉下使用定制 304/316L 钢盘；家用薄铝箔盘务必置于刚性钢托盘内使用。',
        },
      },
    }),
  ],

  ja: [
    attachLinks('gas-rotisserie-oven-vs-electric-rotisserie-oven-pah', {
      category: 'cooking-method',
      item1: '業務用ガス赤外線・直火ロティサリーオーブン',
      item2: '密閉式電気コンベクション・ロティサリーオーブン',
      winner: 'item2',
      verdict:
        '多環芳香族炭化水素（PAH）排出低減、室内での NO2/CO 燃焼ガスゼロ、さらにダクト内クレオソート（油脂タール）管理のしやすさでは、密閉式電気コンベクション・ロティサリーがガス直火式を上回ります。鶏脂が 500°C 超のガス赤外線バーナーへ滴下すると熱分解により PAH が発生し、油脂エアロゾルがダクトへ流入します。NFPA 96（2024）表 12.4 では、ダクト油脂 0.078 インチ（2.0 mm / 2,000 µm）またはファンハウジング 0.125 インチ（3,175 µm）で素地金属（残留 ≤0.002 インチ / 50 µm）までの清掃が義務付けられています。ガス式は焼き色が魅力ですが、風速 ≥1,500 FPM の Type I フード、UL 1046 バッフルフィルター、UL 300 湿式化学消火設備が必須です。',
      table: [
        {
          aspect: '熱分解・PAH リスク',
          item1Value: '脂が >500°C のバーナーへ落ちると増加（EU 2023/915 標準燻製肉: BaP 2.0 / PAH4 12.0 µg/kg）',
          item2Value: 'シールド電熱管と適切な排油により局所フレアと熱分解を抑制',
        },
        {
          aspect: '室内燃焼ガス（NO2/CO）',
          item1Value: 'NO2・CO・微量ベンゼンを排出。屋外排気の NFPA 96 Type I フード必須',
          item2Value: '燃焼ガスゼロ。条件付き電動機は AHJ 承認のもと UL 710B ベントレス検討可',
        },
        {
          aspect: '鶏脂の自然発火リスク',
          item1Value: '引火点 315°C–330°C、自然発火点 360°C–390°C。ひび割れエミッターで悪化',
          item2Value: '直火なしでも滞留した 180°C 油脂はクラス K 火災リスクあり',
        },
        {
          aspect: 'NFPA 96（2024）清掃基準',
          item1Value: 'ダクト 0.078 in（2,000 µm）/ ファン 0.125 in（3,175 µm）。洗浄後 ≤50 µm',
          item2Value: '油脂蒸気が出る限り表 12.4 の同一基準が適用',
        },
        {
          aspect: '作業環境暴露上限',
          item1Value: 'CTPV: OSHA 0.2 / NIOSH 0.1 mg/m³、アクロレイン: 0.1 ppm（STEL 0.3 / ACGIH C）',
          item2Value: '基準値は同一だが ≥1,500 FPM 排気で管理しやすい',
        },
        {
          aspect: 'FDA 食品衛生規定',
          item1Value: '§ 4-301.14 換気能力、§ 4-204.11 滴下防止、§ 4-202.18 洗浄可能フィルター',
          item2Value: '食品接触部の衛生基準はガス式と同一',
        },
      ],
      item1Pros: [
        '高速な輻射焼き色とパリッとした皮で量販店デリの高回転に対応',
        '火力の微調整が速く連続投入時の熱回復力が高い',
        'ガス配管完備店舗では電気契約容量を抑えられる',
      ],
      item2Pros: [
        '室内の NO2/CO 発生やガス遅延着火リスクを完全に解消',
        '密閉ヒーターにより鶏脂滴下時の直火フレアを抑制',
        '温度ムラが少なく >360°C の焦げや刺激性アクロレインを低減',
      ],
      useCases: [
        '商業施設キオスクや都市型小規模店舗では密閉電気コンベクション式を優先選択。',
        'ガス式は ≥1,500 FPM の Type I フード、毎日のエミッター点検、UL 300 設備下でのみ運用。',
        '鶏肉中心部（もも付け根・手羽元・胸最厚部）は必ず 73.9°C（165°F）以上を確認。',
      ],
      safetyNotes: [
        'セラミック赤外線プレートに亀裂があれば次回点火前に交換し、炎の偏りを防止してください。',
        'NFPA 96 表 12.4（ダクト 0.078 in / 2,000 µm、ファン 0.125 in / 3,175 µm）を絶対に超過させないでください。',
        'UL 1046 ステンレス製バッフルフィルターを隙間なく装着し、UL 300 湿式消火設備の有効期限を維持します。',
      ],
      faqs: [
        {
          question: '電気ロティサリーでも NFPA 96 のダクト清掃は必要ですか？',
          answer: 'はい。油脂蒸気を発生する調理器具はすべて NFPA 96（2024）表 12.4 の対象で、ダクト 0.078 in（2,000 µm）・ファン 0.125 in（3,175 µm）到達時に素地（≤50 µm）までの清掃が必要です。',
        },
        {
          question: 'EU 規則 2023/915 の PAH 基準値は？',
          answer: 'EU 835/2011 を置き換えた EU 2023/915 では、標準燻製肉で BaP 2.0 µg/kg・PAH4 12.0 µg/kg が上限です（5.0 / 30.0 µg/kg は伝統燻製特例のみ）。',
        },
        {
          question: '鶏脂が自然発火する温度は何度ですか？',
          answer: '溶解した鶏脂の引火点は 315°C–330°C 付近、自然発火温度は 360°C–390°C（680°F–734°F）です。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'ガス赤外線直火 vs. 密閉電気コンベクション',
          threshold: '自然発火: 360°C–390°C | NFPA 96: 0.078 in (2,000 µm) | ≥1,500 FPM',
          details: '>500°C のバーナーへ脂が落ちると PAH 熱分解とクレオソートが加速。電気式は燃焼 NO2/CO を排除。',
        },
        safetyStandard: {
          organization: 'NFPA / EU / OSHA / NIOSH / FDA',
          standard: 'NFPA 96 (2024) 表 12.4、EU 2023/915、UL 300、FDA § 4-301.14 / 4-204.11 / 4-202.18',
          citation: '素地 ≤50 µm 清掃基準、BaP/PAH4 基準（2.0 / 12.0 µg/kg）、作業員 CTPV/アクロレイン上限を規定。',
        },
        applianceSpecs: {
          parameter: '業務用ロティサリー排気・点検基準',
          guideline: 'Type I ≥1,500 FPM 維持、毎シフト排油洗浄、UL 1046 密着設置、UL 300 点検継続。',
        },
      },
    }),

    attachLinks('sealed-personal-blender-cup-vs-vented-pitcher-blender', {
      category: 'appliance-safety',
      item1: '密閉ねじ込み式パーソナル／ブレットカップ',
      item2: '蒸気抜き付き据え置きピッチャーミキサー',
      winner: 'item2',
      verdict:
        '温かいスープ、長時間の攪拌、炭酸飲料には、密閉式パーソナルカップより蒸気抜き付き据え置きピッチャーミキサーが圧倒的に安全です。密閉カップは圧力を逃がせず摩擦熱と蒸気で内部加圧され、フチの損傷があると破裂リスクが急上昇します。2026年12月10日、Capital Brands と米国 CPSC は 2012年3月〜2026年11月販売の Nutribullet 600W/900W（米国約3,150万台＋カナダ約782,914台）についてリコール #27-122 を発表しました。1,350件超の報告と 330件超の負傷（切創・1〜2度熱傷）がフチ損傷に伴う過圧分離に起因しています。',
      table: [
        {
          aspect: '圧力逃し・蒸気ベント',
          item1Value: 'ゼロ — 完全密閉のため摩擦熱・温液・CO2 で急速加圧',
          item2Value: '中央キャップを外せば大気圧で安全に蒸気を放出',
        },
        {
          aspect: 'CPSC リコール #27-122 対象',
          item1Value: '米国約3,150万台（＋カナダ約782,914台）、1,350+ 報告・330+ 負傷',
          item2Value: '下部加圧ねじ込み分離構造がないため同様の飛散リスクなし',
        },
        {
          aspect: '熱液・炭酸飲料の可否',
          item1Value: '厳禁 — 熱い・温かい・炭酸入り液体は絶対不可',
          item2Value: '容量 1/2 以下・中央キャップ外し・タオル押さえ・低速スタートで可',
        },
        {
          aspect: '1回の最大運転時間',
          item1Value: '摩擦過圧防止のため必ず 1分以内',
          item2Value: '開放構造により放熱良好（液温上昇には引き続き注意）',
        },
        {
          aspect: 'フチ・ねじ山損傷の影響',
          item1Value: 'へこみ・欠け・ひび・傷でシール強度低下。毎回明るい光下で点検',
          item2Value: '回転ブレードを下側加圧ねじで保持しない安全設計',
        },
        {
          aspect: '公式無償交換手順',
          item1Value: 'Nutribullet.com へ損傷写真送信（866-204-6110 / CapitalBrands5077@sedgwick.com）',
          item2Value: 'パッキン・亀裂の定期点検およびリコールスキャナー確認',
        },
      ],
      item1Pros: [
        '60秒以内の冷たいスムージーや冷製ソースに手軽で省スペース',
        'カップがそのまま携帯ボトルになり洗い物が少ない',
        '冷凍ベリーや少量の種を強力に粉砕可能',
      ],
      item2Pros: [
        'ベント付き蓋で蒸気・CO2 の急膨張破裂を構造的に防止',
        'リコール #27-122 で問題化したねじ込みフチ破損リスクを回避',
        '大容量バッチや温かいポタージュにも対応しやすい',
      ],
      useCases: [
        '密閉パーソナルカップは無傷のフチを確認したうえで冷製・無炭酸かつ 1分以内に限定。',
        '温かいスープやナッツバターにはベント付きピッチャーか開放鍋ハンドブレンダーを使用。',
        'Nutribullet 600W/900W でフチ損傷がある場合は即使用中止し、写真承認まで破棄しないでください。',
      ],
      safetyNotes: [
        '本体前面「Nutribullet」・底面「600W」「900W」表記を確認（2012年3月〜2026年11月販売）。',
        '申請承認が下りるまでは損傷カップを手元に保管してください。',
        '食洗機の高温乾燥は樹脂ねじ山の疲労を招くため、優しい手洗いを推奨します。',
      ],
      faqs: [
        {
          question: 'CPSC リコール #27-122 の対象確認方法は？',
          answer: '前面に「Nutribullet」、底面に「600W」または「900W」と記載され、2012年3月〜2026年11月に販売された製品（米国約3,150万台＋カナダ約782,914台）が対象です。カップのフチを明るい場所で全周点検してください。',
        },
        {
          question: '交換カップを無料で受け取るには？',
          answer: '使用を中止して現物を保管したまま、Nutribullet.com（product recalls）へ写真をアップロードするか、866-204-6110（平日 ET 8–17時）/ CapitalBrands5077@sedgwick.com まで連絡します。',
        },
        {
          question: '無傷のカップでも熱いスープを入れてはいけない理由は？',
          answer: '蒸気抜きのない密閉容器だからです。熱や炭酸ガスが瞬時に膨張し、刃座から強制分離して切創や熱傷の原因になります。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '密閉加圧パーソナルカップ vs. 大気圧ベント付きピッチャー',
          threshold: '運転 ≤1分 | 熱液・炭酸厳禁 | 負傷 330件超（CPSC #27-122）',
          details: '摩擦熱とフチ損傷により密閉カップが過圧状態となり、ブレード部から強制分離する危険があります。',
        },
        safetyStandard: {
          organization: 'CPSC / Capital Brands',
          standard: 'CPSC リコール #27-122（2026年12月10日）— Nutribullet 600W/900W',
          citation: '米国約3,150万台＋カナダ約782,914台（2012/3–2026/11）、報告 1,350+ 件・負傷 330+ 件。',
        },
        applianceSpecs: {
          parameter: '点検および無償交換プロトコル',
          guideline: '光の下でフチ点検、冷製 ≤1分、Nutribullet.com / 866-204-6110 で承認後に廃棄。',
        },
      },
    }),

    attachLinks('spring-loaded-french-door-oven-vs-drop-down-air-fryer-oven', {
      category: 'appliance-safety',
      item1: 'ばね式観音開き（フレンチドア）ノンフライオーブン',
      item2: 'ストッパー付き下開き単扉ノンフライオーブン',
      winner: 'item2',
      verdict:
        '機械的ストッパーを備えた重力下開き単扉オーブンは、強ばね式フレンチドア型より前腕の火傷リスクを確実に抑えます。200°C（400°F）でトレイを出す際、肘やトングが観音開き扉に触れるとばねの力で熱いガラス扉が急閉し、手首を挟む恐れがあります。2026年11月の CPSC リコール #27-069 は Target 専売（2021年10月〜2026年6月）の Gourmia GTF7530（約176,000台 / 175,951台、UPC 810002862779）を対象とし、57件の急閉報告と 40件の手・手首火傷が記録されています。なお 2026年10月の Kalorik MAXX 単方警告は修理キットがなく廃棄が推奨されています。',
      table: [
        {
          aspect: '扉急閉・挟み火傷リスク',
          item1Value: '強ばね式両開き扉は接触でロックが外れ手首側へ急閉する恐れ',
          item2Value: '下ヒンジ＋重力ストッパーで腕から離れた下方位置に安定保持',
        },
        {
          aspect: 'CPSC リコール #27-069（GTF7530）',
          item1Value: '約176,000台（UPC 810002862779）、57件報告・40件火傷（Target）',
          item2Value: '観音開きばね急閉機構に該当しない',
        },
        {
          aspect: 'Kalorik MAXX（2026年10月）との違い',
          item1Value: '別件の単方警告：輸入元廃業で修理不可のため廃棄推奨',
          item2Value: '各機種ごとに CPSC リコールデータベースで個別確認が必要',
        },
        {
          aspect: '救済措置の有無',
          item1Value: 'Gourmia GTF7530：gourmia.com/recall.asp / 888-834-0092 で無料ドアストップキット郵送',
          item2Value: 'ヒンジねじと開口ストッパーを四半期ごとに確認',
        },
        {
          aspect: 'トレイ取り出しスペース',
          item1Value: '高温ガラス2枚の狭い隙間へ裸の手首が接近しやすい',
          item2Value: '正面が開けており両手ミトンで安定して取り出せる',
        },
        {
          aspect: '網・トレイ素材',
          item1Value: 'PTFE フリーの 304 ステンレス網を採用する機種が多い',
          item2Value: '同様に無塗装 304 ステンレス網・着脱くず受け対応が一般的',
        },
      ],
      item1Pros: [
        '連動両開きで前方スペースが少なく奥行きの浅いキッチンに適合',
        '無塗装 304 ステンレス網搭載モデルが多く PTFE 剥離を回避',
        '12インチピザや 9枚焼きトレイに対応する広い庫内',
      ],
      item2Pros: [
        '200°C のガラス扉を横から跳ね返す強ばねリスクを解消',
        '重力で 90° 開口状態が安定し、裏返し作業が落ち着いて行える',
        '重い天板を両手ミトンで安全に引き出せる開口幅',
      ],
      useCases: [
        '子どもがいる家庭や狭いカウンターでは、確実な下開き単扉式（またはバスケット型）を優先。',
        'Gourmia GTF7530 所有者は無料ドアストップ修理キット装着まで使用停止。',
        '2026年10月警告対象の Kalorik MAXX / MAXX Advance は譲渡せず廃棄してください。',
      ],
      safetyNotes: [
        '背面・底面ラベルで型番 GTF7530 と UPC 810002862779 を確認してください（Target 専売・約$150）。',
        'www.gourmia.com/recall.asp または 888-834-0092（平日 ET 9–17時）で無料キットを請求できます。',
        '手首より長い断熱ミトンを着用し、耐熱マット上でトレイ作業を行ってください。',
      ],
      faqs: [
        {
          question: 'Gourmia GTF7530（#27-069）と Kalorik MAXX の違いは？',
          answer: 'Gourmia GTF7530（2026年11月・Target 約176,000台）には無料のドアストップ修理キットがあります。一方、2026年10月の Kalorik MAXX 警告は輸入元廃業のため修理提供がなく廃棄推奨です。',
        },
        {
          question: 'Gourmia GTF7530 で何件の火傷が発生しましたか？',
          answer: '扉の急閉報告 57件のうち、40件の手・手首の火傷が報告されています。',
        },
        {
          question: '下開き単扉の方が安全な理由は？',
          answer: '扉の自重と下部ストッパーが開口状態を保つため、ばねの反発で横から前腕へぶつかる構造リスクがないためです。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '強ばね式観音開き vs. 重力ストッパー付き下開き単扉',
          threshold: '調理温度: ~200°C (400°F) | GTF7530: 報告57件 / 火傷40件',
          details: 'わずかな接触でデテントを外れたばね扉が熱いガラスを手首へ急閉させます。',
        },
        safetyStandard: {
          organization: 'CPSC / Gourmia',
          standard: 'CPSC リコール #27-069（2026年11月）— GTF7530（UPC 810002862779）',
          citation: 'Target 専売約176,000台（2021/10–2026/6）；無料キット vs. Kalorik MAXX 廃棄警告。',
        },
        applianceSpecs: {
          parameter: '火傷防止および修理キット手順',
          guideline: 'gourmia.com/recall.asp / 888-834-0092 で無料キット取得。長袖ミトンと開口ロック確認を徹底。',
        },
      },
    }),

    attachLinks('water-bath-grease-trough-vs-dry-drip-pan-rotisserie', {
      category: 'cooking-method',
      item1: '傾斜付き水張り・自動排水ロティサリー脂受け槽',
      item2: 'バーナー直下の据え置き乾式ドリップパン',
      winner: 'item1',
      verdict:
        '輻射バーナー下で 180°C–220°C の鶏脂を 10–20 L ため込む乾式ドリップパンに比べ、傾斜付き水張り・自動排水脂受け槽は防火安全性が格段に優れます。鶏脂の引火点は 315°C–330°C、自然発火点は 360°C–390°C（680°F–734°F）に達するため、乾式パンは重大なクラス K 油池火災リスクを抱えます。水冷と連続排水により油蒸気・アクロレイン・ダクト内クレオソート堆積を抑え、NFPA 96（2024）表 12.4 基準を守りやすくなります。',
      table: [
        {
          aspect: 'クラス K 油池火災リスク',
          item1Value: '水層が脂を 315°C–330°C 以下に冷却し連続排出',
          item2Value: '極めて危険 — 180°C超の脂 10–20 L がバーナー近くで自然発火（360°C–390°C）',
        },
        {
          aspect: 'ダクト油垢・クレオソート',
          item1Value: '再気化を抑え NFPA 96 基準 0.078 in（2,000 µm）到達を遅らせる',
          item2Value: '加熱油の蒸散が続きフィルターとダクトが急速に汚損',
        },
        {
          aspect: 'アクロレイン・PAH 発生',
          item1Value: '低温管理でアクロレイン（OSHA/NIOSH 0.1 ppm）と PAH 煙を低減',
          item2Value: '焦げた皮片と乾き脂が刺激性アルデヒドと BaP/PAH4 を増加',
        },
        {
          aspect: '詰まり・日常保全',
          item1Value: '毎シフト骨・皮ストレーナー掃除と排水管洗浄が必要（空焚き防止）',
          item2Value: '営業中の熱油すくい出しは火傷・流出リスクが高い',
        },
        {
          aspect: 'FDA 食品衛生規定',
          item1Value: '毎日のフラッシングで § 4-204.11 の衛生基準に適合しやすい',
          item2Value: '炭化した焦げ汚れが § 4-202.18 清掃性を悪化',
        },
        {
          aspect: '消火設備',
          item1Value: '引き続き UL 300（Ansul R-102 等）および ≥1,500 FPM フード必須',
          item2Value: 'UL 300 必須かつダクト内フラッシュオーバーリスク増大',
        },
      ],
      item1Pros: [
        '長時間の連続調理でもクラス K 油池火災・フラッシュオーバーを大幅に抑制',
        'アクロレイン刺激臭と Type I ダクトのクレオソート蓄積を軽減',
        '営業中に沸騰した開放油パンを運ぶ危険作業を削減',
      ],
      item2Pros: [
        '家庭用低温ローストでは濃厚な肉汁ソース回収に使える',
        '小型ポータブル機では排水配管や水位センサーが不要',
        '浮き球やスケール清掃が不要な単純構造',
      ],
      useCases: [
        '業務用高回転ロティサリーには傾斜水張り槽・連続排水パンを標準採用。',
        '毎シフト水位確認と骨・皮ストレーナー清掃を実施して空焚きを防止。',
        '乾式パンは家庭の少量調理限定とし、500°C 級業務用バーナー直下では使用しない。',
      ],
      safetyNotes: [
        '乾式脂火災に水をかけることは厳禁です。水蒸気爆発で燃える油が飛散します。',
        '毎シフト終了後に槽を排水・洗浄し、10–20 L の熱油滞留を防いでください。',
        'NFPA 96（2024）表 12.4 に基づき、ダクト 0.078 in（2,000 µm）/ ファン 0.125 in（3,175 µm）到達時は素地 ≤50 µm まで清掃。',
      ],
      faqs: [
        {
          question: 'なぜ毎日骨や皮を脂受け槽から除去するのですか？',
          answer: '排水口が詰まると 10–20 L の高温脂がバーナー直下に逆流・滞留し、水冷効果を失って自然発火（360°C–390°C）の危険が高まります。',
        },
        {
          question: '乾式パンが燃えたら水で消せますか？',
          answer: '絶対に不可。水が約1,600倍の蒸気へ膨張して炎が拡散します。燃料・電源を遮断し UL 300 設備またはクラス K 消火器を使用してください。',
        },
        {
          question: '水張り槽は NFPA 96 清掃間隔に役立ちますか？',
          answer: 'はい。脂の再蒸発が減りダクト到達エアロゾルが抑えられるため、0.078 in（2,000 µm）到達スピードを遅らせます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '水冷排水トラフ vs. 乾式滞留油パン',
          threshold: '引火: 315°C–330°C | 自然発火: 360°C–390°C | 滞留危険量: 10–20 L',
          details: '冷却と連続排水により発火温度未満へ保ち、アクロレインとクレオソート発生を抑えます。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / OSHA / FDA',
          standard: 'NFPA 96 (2024) 表 12.4、UL 300、FDA § 4-204.11、アクロレイン 0.1 ppm',
          citation: 'クラス K 油火災予防、素地 ≤50 µm 清掃基準、毎シフト排水洗浄 SOP を定義。',
        },
        applianceSpecs: {
          parameter: '日常安全運用 SOP',
          guideline: '点火前水位確認・ストレーナー除去・毎シフト洗浄・UL 300 維持を徹底。',
        },
      },
    }),

    attachLinks('304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', {
      category: 'container-material',
      item1: '厚手 304（18/8）ステンレス製ロティサリー受け皿',
      item2: '使い捨て薄型アルミホイル受け皿',
      winner: 'item1',
      verdict:
        '業務用ロティサリーでも頻繁な家庭ローストでも、厚手 304（18/8）ステンレス製受け皿が使い捨て薄型アルミ皿を圧倒します。薄アルミ皿は 180°C の脂を持ち上げる際に折れ曲がりやすく、大火傷とクラス K 火災を招きます。さらに酸性マリネ（pH <4.5：レモン・酢・トマト・ワイン）下では Al2O3 が溶出します。EFSA はアルミ耐容週間摂取量（TWI）を 1 mg/kg 体重/週と定め、2026年5月の EU RASFF #2026.3907 は5か国で使い捨て BBQ アルミ皿の過剰溶出を警告しました。NSF/ANSI 51 対応の厚手 304 鋼は変形・溶出・廃棄ロスを解消します。',
      table: [
        {
          aspect: '熱油運搬時の剛性',
          item1Value: '高剛性で 180°C の大量油脂も折れず安全に運搬可能',
          item2Value: '持ち上げ時に折損し熱傷およびクラス K 火災の危険',
        },
        {
          aspect: '酸性タレでの溶出リスク',
          item1Value: '不動態 Cr2O3 皮膜が pH <4.5 の酸に強い耐性を発揮',
          item2Value: '酸・塩分で Al2O3 が剥離し EFSA 1 mg/kg 体重/週 TWI に接近',
        },
        {
          aspect: 'EU RASFF 2026 警戒情報',
          item1Value: '食品接触適合（CoE CM/Res(2020)9 ニッケル SRL 0.14 mg/kg）',
          item2Value: 'RASFF #2026.3907（2026年5月）: アルミ SRL 5.0 mg/kg 超過警告',
        },
        {
          aspect: '高温輻射耐熱性',
          item1Value: '500°C–800°C 超のバーナー域でも溶融・穿孔なし',
          item2Value: '0.05–0.12 mm 薄箔は約 660°C で溶融、空焚き時に穴開き',
        },
        {
          aspect: '衛生・NSF/ANSI 51',
          item1Value: '業務用食洗機・アルカリ洗浄剤に対応し NSF/ANSI 51 準拠',
          item2Value: '使い捨て専用。折り目に脂が残りアルカリ洗剤で腐食',
        },
        {
          aspect: '強排気下の安定性',
          item1Value: '十分な重量で ≥1,500 FPM の気流下でもズレにくい',
          item2Value: '軽量のためズレて排水詰まりや電熱接触の恐れ',
        },
      ],
      item1Pros: [
        '180°C 熱油による折損流出火傷とクラス K 火災を防止',
        '酸性ブライン・酢・柑橘・トマトソースと反応しない',
        '82°C（180°F）業務用洗浄で繰り返し使え廃棄物ゼロ',
      ],
      item2Pros: [
        '直火から離れたたまの屋外調理なら初期費用が安い',
        '硬質スチール天板に乗せて使えば一時的な洗浄省力になる',
        '冷めた乾物食材の持ち運びには軽量で便利',
      ],
      useCases: [
        '業務用ロティサリーや高頻度オーブン調理では専用厚手 304/316L ステンレス皿を常設。',
        '家庭で使い捨てアルミ皿を使う場合は必ず硬質スチール天板に乗せ、強酸高温調理を回避。',
        '油脂は完全に冷ましてから廃棄し、洗浄前に余分な脂を拭き取ります。',
      ],
      safetyNotes: [
        '硬質トレイを敷かずに熱油入りの使い捨てアルミ皿だけを持ち上げないでください。',
        '裸アルミ上で pH <4.5 の酸性ソースを高温加熱しないこと（EFSA 1 mg/kg 体重/週）。',
        '空の薄アルミ皿を直火や >500°C 赤外線バーナー近くに放置しないこと。',
      ],
      faqs: [
        {
          question: 'EU RASFF #2026.3907 は何を警告しましたか？',
          answer: '2026年5月、ベルギーから5か国へ通知され、使い捨て BBQ アルミ皿から CoE CM/Res(2020)9 の基準（5.0 mg/kg）を超えるアルミ溶出が報告されました。',
        },
        {
          question: '304 ステンレス皿はレモンや酢でも安全ですか？',
          answer: 'はい。不動態 304/316L 鋼は有機酸に強く NSF/ANSI 51 に適合します。ただし高濃度塩水の長時間空焚きによる孔食は避けてください。',
        },
        {
          question: '家庭で使い捨てアルミ皿を安全に使うコツは？',
          answer: '必ず剛性のあるスチール天板の上に重ねて運び、肉汁を口にする場合は強酸を避け、完全に冷めてから処分してください。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '厚手 304 ステンレス vs. 使い捨て薄型アルミ箔',
          threshold: 'Al TWI: 1 mg/kg 体重/週 | CoE Al SRL: 5.0 mg/kg | 融点 Al ~660°C vs. 304 >1,400°C',
          details: '裸 Al2O3 は pH <4.5 の酸塩で溶出しやすく、薄皿は 180°C の重油で折損します。',
        },
        safetyStandard: {
          organization: 'EFSA / EU RASFF / CoE EDQM / NSF',
          standard: 'EFSA 1 mg/kg 体重/週、EU RASFF #2026.3907、CoE CM/Res(2020)9、NSF/ANSI 51',
          citation: '2026年5月の欧州アルミ溶出警告、業務用衛生性、クラス K 流出防止を統合。',
        },
        applianceSpecs: {
          parameter: '受け皿選定ルール',
          guideline: 'バーナー下は専用 304/316L 鋼を使用。使い捨て皿は必ず硬質天板と併用。',
        },
      },
    }),
  ],
};

function updateComparisonsFiles() {
  const fileMap = {
    en: 'src/data/comparisons.json',
    es: 'src/data/comparisons.es.json',
    pt: 'src/data/comparisons.pt.json',
    'zh-cn': 'src/data/comparisons.zh-cn.json',
    ja: 'src/data/comparisons.ja.json',
  };

  for (const [locale, relPath] of Object.entries(fileMap)) {
    const absPath = path.join(ROOT, relPath);
    const existing = JSON.parse(fs.readFileSync(absPath, 'utf8'));
    const filtered = existing.filter((item) => !wave131Slugs.includes(item.slug));
    const additions = DATA_BY_LOCALE[locale];
    if (!Array.isArray(additions) || additions.length !== 5) {
      throw new Error(`Expected 5 additions for locale ${locale}`);
    }
    const merged = [...filtered, ...additions];
    fs.writeFileSync(absPath, JSON.stringify(merged, null, 2) + '\n', 'utf8');
    console.log(`Updated ${relPath}: ${existing.length} -> ${merged.length} entries`);
  }
}

function updateCompareSpecsCjs() {
  const specsPath = path.join(ROOT, 'src/data/specs/compare.cjs');
  const current = require(specsPath);
  let raw = fs.readFileSync(specsPath, 'utf8');

  const enAdditions = DATA_BY_LOCALE.en;
  const newEntries = {};
  for (const item of enAdditions) {
    if (!current[item.slug]) {
      newEntries[item.slug] = item.technicalSpecs;
    }
  }

  const keys = Object.keys(newEntries);
  if (keys.length === 0) {
    console.log('src/data/specs/compare.cjs already contains all 5 Wave 131 entries.');
    return;
  }

  const snippet = keys
    .map((k) => {
      const formatted = JSON.stringify(newEntries[k], null, 4)
        .split('\n')
        .map((line, i) => (i === 0 ? line : '  ' + line))
        .join('\n');
      return `  ${JSON.stringify(k)}: ${formatted}`;
    })
    .join(',\n');

  const closingIdx = raw.lastIndexOf('};');
  if (closingIdx === -1) {
    throw new Error('Could not find closing "};" in src/data/specs/compare.cjs');
  }
  const before = raw.slice(0, closingIdx).trimEnd();
  const needsComma = !before.endsWith(',') && !before.endsWith('{');
  const updated = `${before}${needsComma ? ',' : ''}\n${snippet}\n};\n`;
  fs.writeFileSync(specsPath, updated, 'utf8');
  console.log(`Updated src/data/specs/compare.cjs: appended ${keys.length} canonical technicalSpecs`);
}

if (require.main === module) {
  updateComparisonsFiles();
  updateCompareSpecsCjs();
}

module.exports = { wave131Slugs, DATA_BY_LOCALE };
