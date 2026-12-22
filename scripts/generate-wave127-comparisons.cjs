#!/usr/bin/env node
'use strict';

/**
 * Wave 127 (TOOL-CONSUMER-154):
 * Adds 5 peer-reviewed & regulatory-grounded comparisons across all 5 languages
 * (328 -> 333 comparisons, +25 localized pages -> 13,172 total pages)
 * and appends canonical technicalSpecs to src/data/specs/compare.cjs.
 *
 * Idempotent: re-running replaces matching Wave 127 slugs cleanly without duplicates.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave127Slugs = [
  'esp-ventless-hood-vs-catalytic-ventless-hood',
  'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
  'solid-hardwood-utensils-vs-black-nylon-utensils-paa',
  'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
  'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
];

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'esp-ventless-hood-vs-catalytic-ventless-hood',
      category: 'appliance-safety',
      item1: 'Two-Stage ESP Ventless Kitchen Hood',
      item2: 'Catalytic + Multi-Stage Media Ventless Hood',
      winner: 'depends',
      verdict:
        'Both ANSI/UL 710B ventless architectures can keep approved ELECTRIC commercial cooking equipment at or below 5.0 mg/m³ of grease-laden condensable vapor (EPA Method 202 at 500 CFM) under NFPA 96 Chapter 14 (2021/2024 editions) and local AHJ approval—but their safety profiles and failure modes differ sharply. Two-stage electrostatic precipitators (ESP) capture submicron smoke (0.05–2.5 µm) with washable aluminum collector plates and lower ongoing media costs, yet fouled tungsten corona wires generate excess ozone and arc-over fire risk unless washed strictly on schedule and paired with fresh MnO₂ ozone-destruction beds (OSHA 0.10 ppm 8-hr PEL, NIOSH 0.10 ppm Ceiling, ACGIH 0.05 ppm heavy-work TLV-TWA). Catalytic converter + MERV/HEPA/carbon media hoods produce zero high-voltage corona ozone and no HV arc-over hazard, making them simpler for tight kiosk crews—but heated catalyst cores and disposable pleated filters cost far more per year and lose compliance rapidly if clogged with heavy grease. Neither system may legally handle gas or solid-fuel ovens without a ducted Type I exhaust hood.',
      table: [
        {
          aspect: 'Grease & Smoke Capture Mechanism',
          item1Value: 'UL 1046 baffles + +10–14 kV DC ionization & +5–7 kV aluminum collector plates (Deutsch-Anderson η = 1 − exp(−w·A/Q))',
          item2Value: 'Stainless grease baffles + heated catalytic oxidation core + disposable MERV/HEPA & carbon media stages',
        },
        {
          aspect: 'EPA Method 202 & Code Standard',
          item1Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + NFPA 96 Ch. 14 interlocks (2021/2024 ed.; formerly Ch. 13) + AHJ sign-off',
          item2Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + NFPA 96 Ch. 14 interlocks + electric-only appliance restriction',
        },
        {
          aspect: 'Ozone Generation & HV Fire Risk',
          item1Value: 'Corona discharge generates ozone; requires MnO₂ catalyst to stay under OSHA 0.10 ppm PEL / NIOSH 0.10 ppm Ceiling / ACGIH 0.05 ppm heavy-work TLV; fouled plates risk arc-over',
          item2Value: 'ZERO high-voltage corona ozone emission and no HV electrostatic arc-over ignition source',
        },
        {
          aspect: 'Consumable vs. Labor Maintenance',
          item1Value: 'Lower cartridge cost (washable ESP cells, 240–380 sq ft dual-cell area) but weekly/bi-weekly soak-wash labor mandatory',
          item2Value: 'Fast tool-free filter swaps with zero cell washing, but high recurring cost for HEPA/carbon/catalyst replacements',
        },
        {
          aspect: 'Gas / Solid-Fuel Eligibility',
          item1Value: 'PROHIBITED for gas, wood, or charcoal combustion—cannot capture indoor CO or NO₂ gases',
          item2Value: 'PROHIBITED for gas, wood, or charcoal combustion—electric ventless-listed equipment only',
        },
      ],
      item1Pros: [
        'Superior continuous submicron smoke and oil-aerosol capture (0.05–2.5 µm) at low static pressure drop.',
        'Washable aluminum collector cells dramatically reduce disposable landfill filter expenses in high-output kitchens.',
        'High throughput suitability for electric griddles, fryers, and panini presses producing steady grease vapor.',
        'Built-in HV power-pack sensing detects cell faults or shorting and can interlock appliance power off.',
      ],
      item2Pros: [
        'Zero corona-discharge ozone generation—eliminates breathing-zone O₃ exceedance risk in small kiosks.',
        'No high-voltage electrostatic wires or plates that can arc-over when grease deposits accumulate.',
        'Consistent odor oxidation across heated catalytic stages when paired with fresh activated carbon beds.',
        'Simpler daily staff training with locked airflow/filter-saturation interlocks preventing neglected use.',
      ],
      useCases: [
        'High-volume urban ghost kitchens or electric cafes with trained evening sanitation crews benefit most from dual-cell ESP hoods backed by spare swap-out cells, scheduled soak tanks, and semiannual MnO₂ bed checks.',
        'Low-staff hotel coffee bars, airport kiosks, and convenience stores operating electric rapid-cook ovens often prefer catalytic media hoods to eliminate HV cell washing errors and corona ozone drift.',
        'Before purchasing either system, confirm the exact cooking appliance is electrically powered, listed in the UL 710B evaluation matrix, interlocked to stop heating on airflow/filter faults, and approved in writing by the local AHJ.',
      ],
      safetyNotes: [
        'In ESP hoods, oil-fouled corona wires exhibit Peek breakdown spikes that raise ozone sharply; verify MnO₂ catalyst replacement schedules so room air stays below OSHA 0.10 ppm (8-hr TWA), NIOSH 0.10 ppm Ceiling, and ACGIH 0.05 ppm (heavy work) / 0.08 ppm (moderate) / 0.10 ppm (light).',
        'Never energize a damp ESP cell after degreasing—trapped rinse water causes dielectric breakdown, power-pack tripping, and localized arcing inside the plenum.',
        'Remember both systems recirculate sensible heat, steam, and water vapor directly back into the room; dedicated HVAC cooling and dilution ventilation remain mandatory to prevent heat stress and condensation mold.',
      ],
      faqs: [
        {
          question: 'Do ESP ventless hoods produce dangerous indoor ozone?',
          answer: 'High-voltage DC corona wires in two-stage ESP cells generate small amounts of ozone during ionization. Properly maintained UL 710B hoods pair ESP cells with manganese dioxide (MnO₂) catalytic filters to keep breathing-zone ozone well below OSHA’s 0.10 ppm 8-hr PEL, NIOSH’s 0.10 ppm Ceiling, and ACGIH’s 0.05 ppm heavy-work TLV-TWA.',
        },
        {
          question: 'Which NFPA 96 chapter governs commercial ventless kitchen hoods?',
          answer: 'In the 2021 and 2024 editions of NFPA 96, recirculating (ventless) systems are governed by Chapter 14 (formerly Chapter 13 in the 2014 edition). It requires ANSI/UL 710B testing, automatic fire suppression, airflow/filter interlocks, and AHJ approval.',
        },
        {
          question: 'Can either an ESP or catalytic ventless hood be used over a gas range?',
          answer: 'No. Both ESP and catalytic recirculating hoods fail to remove carbon monoxide (CO), nitrogen dioxide (NO₂), and unburned fuel gases. Model mechanical codes restrict UL 710B ventless installations to approved electric appliances only.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '2-Stage +10–14 kV ESP Cell vs. Heated Catalytic + MERV/HEPA/Carbon Media',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ | O₃: OSHA 0.10 / NIOSH 0.10 C / ACGIH 0.05 ppm (heavy)',
          details: 'ESP captures 0.05–2.5 µm droplets with washable cells (240–380 sq ft) but requires MnO₂ ozone control; catalytic media avoids HV ozone and arc-over at higher filter cost.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OSHA / NIOSH / ACGIH',
          standard: 'NFPA 96 Ch. 14 (2021/2024), ANSI/UL 710B, UL 1046, UL 300 & EPA Method 202',
          citation: 'Governs recirculating electric grease-laden vapor capture, interlocks, automatic suppression, and occupational ozone exposure ceilings.',
        },
        applianceSpecs: {
          parameter: 'Commercial Ventless Filtration Selection & Servicing',
          guideline: 'Verify written AHJ approval and electric-only UL 710B listing; soak-wash/dry ESP cells on schedule, log MnO₂ ozone bed life, and honor filter-lockout alarms.',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      ],
      relatedItems: [
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-conveyor-pizza-oven-modeler/',
      ],
    },
    {
      slug: 'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
      category: 'container-material',
      item1: 'Battery-Free Insulated 18/8 (304) Stainless Steel Tumbler',
      item2: 'LED Light-Up Button-Cell Plastic Tumbler',
      winner: 'item1',
      verdict:
        'Battery-free insulated 18/8 (304) stainless steel tumblers are decisively safer for everyday and child drinking use. Novelty LED light-up plastic tumblers embed coin or button cell batteries inside bottom housings that can crack open when dropped—a fatal swallowing and internal chemical burn hazard highlighted by CPSC Recall #26-331 (March 19, 2026: ~75,700 Lifetime Brands BUILT LUUM 16 oz and 18 oz plastic light-up tumblers sold Oct 2024–Dec 2025). Even non-recalled battery drinkware must comply with Reese’s Law (16 CFR Part 1263 / ANSI/UL 4200A) requiring tool-secured or two-movement compartments and drop/impact/crush testing, and moisture ingress during washing accelerates battery corrosion. Plain double-wall vacuum 304 stainless steel eliminates battery ingestion, plasticizer wear, and circuit corrosion while keeping beverages cold or hot for hours.',
      table: [
        {
          aspect: 'Button Cell Ingestion & Burn Hazard',
          item1Value: 'ZERO batteries or electronic modules—completely eliminates button cell choking and esophageal burn risk',
          item2Value: 'HIGH risk if dropped or cracked; CPSC Recall #26-331 (~75,700 BUILT LUUM units) cited exposed button cells',
        },
        {
          aspect: 'Mandatory US Safety Regulation',
          item1Value: 'Standard food-contact metal compliance (NSF/FDA/CoE CM/Res(2020)9 passivated 304/316L interior)',
          item2Value: 'Reese’s Law (P.L. 117-171) / 16 CFR Part 1263 (ANSI/UL 4200A): tool or 2-action latch + drop/crush tests + warnings',
        },
        {
          aspect: 'Washability & Water Ingress Durability',
          item1Value: 'Fully washable interior; hand-wash powder-coated exteriors (no electronics to short or corrode)',
          item2Value: 'Dishwashers/soaking breach bottom LED gaskets, corroding alkaline/lithium cells and loosening adhesives',
        },
        {
          aspect: 'Drop Impact & Structural Longevity',
          item1Value: 'Dents without shattering or releasing internal components; decades-long service life',
          item2Value: 'Brittle rigid acrylic/plastic base cracks on tile or concrete drops, exposing battery cells',
        },
        {
          aspect: 'Thermal Retention & Beverage Compatibility',
          item1Value: 'Vacuum-insulated double wall maintains cold/hot temperatures cleanly across water, coffee, and acidic juices',
          item2Value: 'Uninsulated thin plastic sweats quickly and is typically restricted to cold drinks only',
        },
      ],
      item1Pros: [
        'Eliminates all button cell battery ingestion, choking, and alkaline esophageal tissue-burn hazards.',
        'Inert 18/8 (304) stainless interior handles ice water, citrus, tea, and hot beverages without chemical warping.',
        'Dents rather than shatters on accidental kitchen floor drops and lasts for years.',
        'Zero electronic waste—battery-free recyclable metal body instead of single-season novelty plastic.',
      ],
      item2Pros: [
        'Visual novelty glow appeals to holiday events and themed party favors when strictly supervised by adults.',
        'Lightweight empty body before filling compared with heavy double-wall stainless steel.',
      ],
      useCases: [
        'For daily school, car, home, and holiday drinks—especially anywhere children under 6 are present—choose plain battery-free 304 stainless steel tumblers or tempered glass cups.',
        'Audit existing seasonal drinkware against CPSC Recall #26-331 (BUILT LUUM 16 oz & 18 oz holiday/July 4th prints including Festive Forest, Merry Glow, Let It Snow, Winter Bloom, Merry Magic, Jolly Journey, Heart N Stars, USA, Stars, Flag, Windmill, and Blue Fireworks).',
        'If any battery-powered novelty cup is ever kept for adult party use, verify clear ANSI/UL 4200A warning labels, tool-fastened screws, zero cracks, and strictly hand-wipe without submerging the LED base.',
      ],
      safetyNotes: [
        'If a child swallows a button cell battery, it generates an electrical current with saliva that produces caustic hydroxide burns inside the esophagus in as little as 2 hours—seek emergency medical care immediately and call the National Battery Ingestion Hotline (US: 1-800-498-8666).',
        'Do NOT donate, resell, or toss intact recalled BUILT LUUM tumblers in open household trash accessible to kids; remove the batteries for safe hazardous-waste recycling and submit refund documentation via the manufacturer recall portal.',
        'Remember: even intact non-recalled vacuum stainless tumblers require safe hot-liquid lid venting and routine gasket/straw silicone brushing to prevent mold biofilms.',
      ],
      faqs: [
        {
          question: 'Which tumblers are covered by CPSC Recall #26-331?',
          answer: 'Announced March 19, 2026, Recall #26-331 covers approximately 75,700 Lifetime Brands BUILT LUUM 16 oz and 18 oz plastic light-up tumblers sold from October 2024 through December 2025 ($10–$15) in 12 holiday and July 4th prints. Dropping the cup can break the LED base and expose button cell batteries.',
        },
        {
          question: 'What does Reese’s Law (16 CFR Part 1263) require for battery-powered cups?',
          answer: 'Implementing Reese’s Law (Public Law 117-171), 16 CFR Part 1263 incorporates ANSI/UL 4200A: button/coin battery compartments must require a tool or two independent simultaneous hand movements to open, survive drop/impact/crush/torque testing without releasing batteries, and display standardized ingestion warnings.',
        },
        {
          question: 'Are plain 304 stainless steel tumblers safe in the dishwasher?',
          answer: 'Bare brushed 18/8 (304) stainless bodies tolerate dishwashers well, though manufacturers often advise hand-washing powder-coated exteriors and removing silicone lid gaskets and straws to preserve vacuum seals and prevent trapped mold.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Vacuum-Insulated 18/8 (304) Stainless Steel vs. LED Battery-Powered Plastic',
          threshold: 'CPSC #26-331: ~75,700 BUILT LUUM Units | 16 CFR 1263 / UL 4200A Secure Compartment',
          details: 'Battery-free stainless steel removes ingestion and caustic esophageal burn risk; cracked plastic LED bases expose button cells and degrade under wash moisture.',
        },
        safetyStandard: {
          organization: 'US CPSC / UL / Congress',
          standard: 'CPSC Recall #26-331 (Mar 19, 2026), Reese’s Law (P.L. 117-171), 16 CFR Part 1263 & ANSI/UL 4200A',
          citation: 'Establishes secure coin/button cell compartment construction, mechanical abuse testing, warning labels, and recall disposal guidance.',
        },
        applianceSpecs: {
          parameter: 'Safe Family Drinkware & Recall Disposal Rule',
          guideline: 'Stop using recalled BUILT LUUM tumblers immediately, recycle button cells separately, and switch households with young children to battery-free 304 stainless steel.',
        },
      },
      relatedComparisons: [
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'stainless-steel-thermos-vs-glass-lunch-container',
        'glass-vs-tritan-water-bottle',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/baby-bottle-safety-checker/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'solid-hardwood-utensils-vs-black-nylon-utensils-paa',
      category: 'container-material',
      item1: 'Solid One-Piece Hardwood Utensils (Maple/Cherry/Olive)',
      item2: 'Black / Colored Nylon (PA66) Cooking Utensils',
      winner: 'item1',
      verdict:
        'For nonstick pans, simmering soups, and high-heat sautéing, solid one-piece hardwood utensils (hard maple, cherry, beech, or olive wood) are strictly safer than uncertified black or colored nylon (polyamide PA6/PA66) utensils. Repeated EU RASFF enforcement alerts—including #2026.4172 (May 12, 2026: Belgium notifying Chinese nylon utensils via France) and #2026.10256 (Nov 18, 2026: MDA migration)—show low-grade polyamide utensils releasing carcinogenic primary aromatic amines (PAAs) from residual monomer impurities and azo colorants during hot liquid contact. Commission Regulation (EU) No 10/2011 (amended by 2020/1245) caps REACH Annex XVII Entry 43 individual PAAs at 0.002 mg/kg and other non-listed PAAs at 0.01 mg/kg sum, while Reg. (EU) No 284/2011 mandates consignment test reports on Chinese/HK imports. Solid hardwood contains zero PAAs, zero flame-retardant recycled-plastic concerns, and resists edge melting—requiring only prompt hand-washing, upright air-drying, and occasional food-grade mineral oil conditioning.',
      table: [
        {
          aspect: 'Primary Aromatic Amine (PAA) Risk',
          item1Value: 'ZERO PAAs, azo dyes, or polyamide monomers (natural single-piece cellulose/lignin wood)',
          item2Value: 'Active RASFF hazard (#2026.4172, #2026.10256) vs. EU 10/2011 (0.002 mg/kg REACH individual / 0.01 mg/kg sum)',
        },
        {
          aspect: 'High-Heat & Rim-Melting Behavior',
          item1Value: 'Chars slowly without melting or shedding polymer droplets into simmering sauces or hot skillets',
          item2Value: 'Softens/melts above ~175°C–220°C (PA6) or ~260°C (PA66) on hot pan rims, leaching plastic oligomers',
        },
        {
          aspect: 'Recycled Black Plastic & Flame Retardants',
          item1Value: 'Not applicable—zero synthetic pigments or recycled e-waste polymers',
          item2Value: 'Unverified black/recycled utensils risk bromine/flame-retardant contamination alongside carbon-black pigments',
        },
        {
          aspect: 'Nonstick Coating Compatibility',
          item1Value: 'Smooth hardwood edges stay gentle on PTFE and ceramic nonstick interiors without gouging',
          item2Value: 'Gentle when new, but melted/burred edges scratch coatings and shed frayed plastic slivers',
        },
        {
          aspect: 'Cleaning & Hygiene Maintenance',
          item1Value: 'Hand-wash promptly, dry upright, oil lightly (do NOT soak or dishwasher-cycle—prevents splitting)',
          item2Value: 'Dishwasher-tolerant structurally, yet repeated hot alkaline cycles accelerate surface hydrolysis and aging',
        },
      ],
      item1Pros: [
        'Completely free of primary aromatic amines (PAAs), synthetic monomers, azo dyes, and recycled e-waste additives.',
        'Will not melt, droop, or transfer burnt plastic onto hot pan rims or acidic tomato reductions.',
        'Naturally gentle on ceramic, PTFE, and seasoned cast-iron cooking surfaces.',
        'Durable one-piece grain lasts years when hand-washed promptly and conditioned with USP mineral oil.',
      ],
      item2Pros: [
        'Thin stiff profiles slide easily beneath delicate eggs or fish fillets without splintering.',
        'Tolerates top-rack dishwashers better than unsealed wood, though heat accelerates polymer aging.',
        'Low retail purchase price and wide availability in supermarkets.',
      ],
      useCases: [
        'Use solid one-piece maple, beech, cherry, or olive wood spoons and turners for simmering soups, sauces, acidic tomato dishes, and stirring in nonstick pans.',
        'Pair thin 304 stainless steel turners with stainless steel, cast iron, and carbon steel skillets for crisp smashing and flipping.',
        'If flexible heat-resistant spatulas are needed for nonstick cookware, upgrade to verified 100% platinum-cured silicone (FDA 21 CFR § 177.2600 / German BfR XV) rather than unbranded black nylon.',
      ],
      safetyNotes: [
        'Retire any nylon spatula or ladle that shows warped edges, melted tips, blistered sheen, sticky residue, or deep scratches—heat degradation drastically elevates monomer and PAA extraction into hot oils and acidic foods.',
        'Never leave wooden utensils soaking in sink water or run them through heated dishwasher dry cycles; deep longitudinal cracks trap moisture and food debris—sand lightly or discard once split.',
        'Note: solid one-piece wood differs from laminated bamboo utensils bonded with adhesives; verify single-block construction without glued seams.',
      ],
      faqs: [
        {
          question: 'Why are black and colored nylon utensils flagged in EU RASFF alerts?',
          answer: 'Low-grade polyamide (PA6/PA66) kitchenware can contain residual manufacturing monomers or azo-dye breakdown products that hydrolyze into carcinogenic primary aromatic amines (PAAs) in hot acidic or aqueous foods—as flagged in RASFF #2026.4172 (May 2026) and #2026.10256 (Nov 2026).',
        },
        {
          question: 'What are the EU legal migration limits for PAAs in nylon kitchenware?',
          answer: 'Under Regulation (EU) No 10/2011 (amended by 2020/1245), individual PAAs restricted in REACH Annex XVII Entry 43 must not exceed 0.002 mg/kg in food or simulants, and other non-listed PAAs must stay below a 0.01 mg/kg sum limit. Regulation (EU) No 284/2011 mandates importer declarations and lab reports for China/Hong Kong polyamide shipments.',
        },
        {
          question: 'Are wooden cooking spoons hygienic if you cannot put them in the dishwasher?',
          answer: 'Yes. Close-grained hardwoods (maple, cherry, beech, olive) naturally desiccate surface bacteria when scrubbed promptly with hot soapy water, rinsed, and air-dried upright. Replace utensils that develop deep structural splits or persistent mold odor.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'One-Piece Solid Hardwood vs. Polyamide (PA6/PA66) Nylon Utensils',
          threshold: 'EU 10/2011 + 2020/1245: ≤0.002 mg/kg REACH PAA / ≤0.01 mg/kg Sum | Nylon Melt: ~175–260°C',
          details: 'Natural hardwood avoids PAA migration and melting droplets; RASFF #2026.4172 and #2026.10256 highlight recurring polyamide failures in uncertified imports.',
        },
        safetyStandard: {
          organization: 'EU RASFF / European Commission',
          standard: 'Reg. (EU) No 10/2011, (EU) 2020/1245, Reg. (EU) No 284/2011 & RASFF #2026.4172 / #2026.10256',
          citation: 'Mandates border lab testing on China/HK polyamide utensils and sets strict non-detectable/trace PAA migration limits.',
        },
        applianceSpecs: {
          parameter: 'Nonstick & High-Heat Utensil Replacement Protocol',
          guideline: 'Discard melted, blistered, or uncertified black nylon utensils; use solid one-piece hardwood or BfR XV platinum silicone for nonstick, and 304 steel for metal pans.',
        },
      },
      relatedComparisons: [
        'nylon-slotted-turner-vs-stainless-steel-turner',
        'nylon-vs-platinum-silicone-cooking-utensils',
        'hardwood-wooden-spoon-vs-bamboo-spoon',
        'wooden-spoon-vs-silicone-spatula',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/wooden-utensil-biofilm-modeler/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'Polymer-Lined Aluminum Drinking Bottle',
      item2: 'Unlined 18/8 (304) Stainless Steel Drinking Bottle',
      winner: 'item2',
      verdict:
        'Unlined 18/8 (304) or 316L stainless steel water bottles outperform polymer-lined aluminum bottles on long-term chemical stability, dent resilience, and acidic drink safety. Because bare aluminum corrodes readily in citrus, electrolyte, tea, or sports drinks, aluminum bottles rely on a thin internal epoxy or polymer spray liner. Drops easily dent the soft shell and micro-crack that liner—exposing liquid directly to metal and driving aluminium migration alerts such as EU RASFF #2026.4141 (May 12, 2026: Netherlands flagging excessive aluminium leaching from a Chinese drinking bottle against the Council of Europe CM/Res(2020)9 5 mg/kg SRL). Damaged legacy epoxy coatings also raise bisphenol-migration concerns governed by Reg. (EU) 2024/3190. Passivated 304/316L stainless steel needs no synthetic inner coating, resists acidic pH 2–7 beverages safely, and tolerates years of daily knocks and hot soapy cleaning.',
      table: [
        {
          aspect: 'Internal Coating & Delamination Risk',
          item1Value: 'Thin epoxy/polymer liner cracks on dents or hot washes, exposing bare aluminum underneath',
          item2Value: 'ZERO internal plastic/epoxy liner—solid passivated Cr₂O₃-protected stainless steel wall',
        },
        {
          aspect: 'Aluminium Migration & Regulatory Limits',
          item1Value: 'RASFF #2026.4141 (May 2026) alert vs. CoE CM/Res(2020)9 SRL 5 mg/kg & EFSA TWI 1 mg/kg bw/week',
          item2Value: 'No aluminum food-contact wall; complies with EDQM CM/Res(2020)9 (Cr(III) 1.0, Ni 0.14 mg/kg)',
        },
        {
          aspect: 'BPA / Epoxy Exposure Concern',
          item1Value: 'Older epoxy liners risked BPA/BADGE; Reg. (EU) 2024/3190 bans BPA in most FCM coatings/plastics',
          item2Value: 'Completely liner-free—zero BPA, BPS, or synthetic coating flaking inside the bottle',
        },
        {
          aspect: 'Acidic Drinks (Citrus, Sports Drinks, Tea)',
          item1Value: 'Exposed aluminum accelerates dissolution in pH < 4.5 liquids and imparts metallic taste',
          item2Value: 'High acid resistance across lemon water, iced tea, coffee, and electrolyte mixes',
        },
        {
          aspect: 'Impact Denting & Dishwasher Care',
          item1Value: 'Soft thin wall dents easily, cracking liner; harsh alkaline dishwasher detergents strip linings',
          item2Value: 'High tensile strength survives drops intact; bare stainless interior cleans effortlessly',
        },
      ],
      item1Pros: [
        'Slightly lighter empty mass than single-wall stainless bottles of equal volume—popular in ultralight hiking.',
        'Lower retail manufacturing cost than double-wall vacuum stainless vessels.',
      ],
      item2Pros: [
        'Zero internal polymer/epoxy liner to scratch, peel, flake, or leach bisphenols into beverages.',
        'Eliminates aluminum exposure risks from dents or acidic citrus/electrolyte drinks.',
        'Long service life across hot coffee, iced water, tea, and everyday bag drops.',
        'Wide-mouth designs simplify bottle-brush sanitation and gasket inspection.',
      ],
      useCases: [
        'Choose unlined 18/8 (304) or marine-grade 316L stainless steel (or sleeved borosilicate glass) for daily hydration, kids’ school bottles, gym electrolytes, and citrus-infused water.',
        'If using an existing lightweight aluminum bottle strictly for plain cool water, inspect the interior with a flashlight: retire immediately if dented, blistered, peeling, or smelling metallic.',
        'Avoid harsh abrasive scrubbers or steel-ball beads inside coated bottles, and replace silicone lid seals whenever persistent black mold staining appears.',
      ],
      safetyNotes: [
        'EFSA sets a Tolerable Weekly Intake (TWI) of 1 mg aluminium per kg body weight per week from all dietary sources; children reach this margin far faster when drinking acidic beverages from compromised aluminum vessels.',
        'Single-wall unlined stainless steel conducts heat rapidly—never fill single-wall steel with boiling liquids without an insulating sleeve, and avoid freezing filled rigid metal bottles (ice expansion splits welded seams).',
        'People with severe contact nickel allergy may prefer borosilicate glass or nickel-free stainless/titanium bottles for acidic long-soak drinks, though passivated 304 stainless stays well below CoE Ni SRL (0.14 mg/kg) in water.',
      ],
      faqs: [
        {
          question: 'Why was an aluminum drinking bottle flagged in EU RASFF #2026.4141?',
          answer: 'On May 12, 2026, Dutch surveillance issued RASFF #2026.4141 for excessive aluminium migration from a drinking bottle made in China, exceeding benchmark safety guidance anchored to the Council of Europe CM/Res(2020)9 Specific Release Limit of 5 mg/kg.',
        },
        {
          question: 'Is a dent inside an aluminum water bottle dangerous?',
          answer: 'Soft aluminum bends easily while the rigid sprayed internal liner can micro-crack or flake off, letting plain or acidic water touch bare aluminum and elevating aluminium migration and metallic off-flavors. Dented lined bottles should be replaced.',
        },
        {
          question: 'Do stainless steel water bottles have a plastic coating inside?',
          answer: 'No. Quality 18/8 (304) and 316L stainless steel bottles are unlined food-grade metal relying on a natural microscopic chromium oxide passive film for corrosion resistance—zero epoxy or BPA liner is required.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Polymer-Lined Soft Aluminum vs. Unlined Passivated 18/8 (304) Stainless Steel',
          threshold: 'CoE CM/Res(2020)9 Al SRL: 5 mg/kg | EFSA TWI: 1 mg/kg bw/wk | Ni SRL: 0.14 mg/kg',
          details: 'Dents crack thin aluminum liners, accelerating pH < 4.5 leaching (RASFF #2026.4141); liner-free 304/316L stainless eliminates coating failure and BPA epoxy.',
        },
        safetyStandard: {
          organization: 'EU RASFF / CoE EDQM / EFSA',
          standard: 'RASFF #2026.4141 (May 12, 2026), CoE CM/Res(2020)9 (2nd Ed. 2024) & Reg. (EU) 2024/3190',
          citation: 'Establishes specific release limits for food-contact metals/alloys and prohibits BPA in new food-contact epoxy/plastic coatings.',
        },
        applianceSpecs: {
          parameter: 'Safe Reusable Bottle Selection & Audit Rule',
          guideline: 'Retire dented, peeling, or metallic-tasting aluminum bottles immediately; use liner-free 304/316L stainless steel or borosilicate glass and hand-clean gaskets regularly.',
        },
      },
      relatedComparisons: [
        'copper-water-bottle-vs-stainless-steel-water-bottle',
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'hard-anodized-vs-bare-aluminum-cookware',
        'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/product-recalls-scanner/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      category: 'appliance-safety',
      item1: 'Residential Ductless Charcoal Filter Hood',
      item2: 'Commercial UL 710B Multi-Stage ESP Ventless Hood',
      winner: 'depends',
      verdict:
        'A residential ductless charcoal-filter recirculating hood and a commercial ANSI/UL 710B multi-stage ESP ventless hood are engineered for completely different risk classes—and neither replaces an exterior-ducted hood for gas combustion. Consumer ductless hoods pass air through a thin aluminum mesh pad plus a shallow activated-carbon mat; they mildly reduce cooking odors (~10%–25% gas/VOC attenuation when fresh), fail to strip fine PM2.5 oil smoke or humidity, and provide ZERO outdoor NO₂, CO, or benzene removal—leaving high indoor spikes above WHO 24-hr NO₂ guidelines (25 µg/m³) when cooking on gas. Commercial UL 710B ESP hoods stack UL 1046 baffles, 2-stage high-voltage electrostatic precipitators, MERV/HEPA post-filters, MnO₂ ozone catalysts, and UL 300 fire suppression to pass ≤5.0 mg/m³ EPA Method 202 grease-vapor testing at 500 CFM—yet remain strictly restricted to approved ELECTRIC appliances under NFPA 96 Chapter 14 and written AHJ sign-off.',
      table: [
        {
          aspect: 'Filtration Stages & Fine Aerosol Capture',
          item1Value: 'Thin aluminum mesh + shallow charcoal mat; weak fine PM2.5 capture & rapid grease saturation',
          item2Value: 'UL 1046 baffles + 2-stage ESP (0.05–2.5 µm) + MERV/HEPA + MnO₂/carbon beds (EPA 202 ≤5.0 mg/m³)',
        },
        {
          aspect: 'Governing Fire & Safety Certifications',
          item1Value: 'Residential appliance listing (no UL 710B, no UL 300 automatic fire suppression, no airflow lockout)',
          item2Value: 'ANSI/UL 710B + NFPA 96 Ch. 14 + UL 1046 + UL 300 suppression + interlocked fault shutoffs + AHJ approval',
        },
        {
          aspect: 'Gas Stove NO₂, CO & Benzene Safety',
          item1Value: '0% outdoor capture; traps minimal NO₂/benzene—WHO 24-hr 25 µg/m³ & EPA 1-hr 100 ppb easily exceeded',
          item2Value: 'PROHIBITED over gas or solid-fuel burners; electric-only because CO & NO₂ pass through uncaptured',
        },
        {
          aspect: 'Ozone & Maintenance Complexity',
          item1Value: 'Zero ozone generated; simple low-cost charcoal pad swap every 3–6 months (often forgotten)',
          item2Value: 'Requires ESP cell wash/dry cycles, HV safety interlocks & MnO₂ checks (OSHA 0.10 ppm / ACGIH 0.05 ppm O₃)',
        },
        {
          aspect: 'Heat, Humidity & Mold Impact',
          item1Value: 'Returns 100% of cooking heat and steam indoors—raises condensation and kitchen humidity load',
          item2Value: 'Returns 100% of sensible heat and moisture indoors—dedicated space HVAC still required',
        },
      ],
      item1Pros: [
        'Low residential purchase cost and DIY cabinet installation in apartments without exterior wall ducts.',
        'Modest odor relief for light electric boiling, reheating, or occasional steaming when pads stay fresh.',
        'No high-voltage corona discharge or commercial fire-suppression inspection contracts.',
      ],
      item2Pros: [
        'Engineered and lab-certified (EPA Method 202 ≤5.0 mg/m³) to remove submicron electric grease smoke safely.',
        'Integrated UL 300 automatic wet-chemical fire suppression and appliance-power lockout interlocks.',
        'Enables compliant commercial electric cooking in high-rises and historic spaces lacking roof ductwork.',
      ],
      useCases: [
        'Apartment dwellers restricted to residential ductless hoods should pair induction/electric cooking with cracked cross-ventilation windows during searing, degrease mesh pads monthly, and swap carbon inserts every 3–6 months.',
        'Never install a home-grade recirculating charcoal hood in a cafe, food truck, or commercial kiosk—inspectors reject it instantly under NFPA 96 and IMC fire-code rules.',
        'Whether home or commercial, if gas burners fire inside a kitchen, prioritize an exterior-ducted range hood (residential ASHRAE 62.2 ≥100 CFM; commercial NFPA 96 Type I + ≥80% interlocked MUA).',
      ],
      safetyNotes: [
        'Grease-soaked residential charcoal pads lose adsorption capacity quickly and turn into flammable ceiling fuel above high-flame woks or flaring pans.',
        'Even commercial UL 710B hoods do NOT eliminate indoor NO₂, CO, or water vapor—pair electric cooking with adequate building HVAC dilution and carbon-monoxide alarms.',
        'Do not confuse EPA Method 202 ≤5.0 mg/m³ grease-vapor compliance with total air purification; ultrafine volatile organics and heat still accumulate without fresh room air exchange.',
      ],
      faqs: [
        {
          question: 'Can a residential ductless charcoal hood remove gas stove NO₂ and benzene?',
          answer: 'No. Standard residential thin carbon pads show minimal NO₂ or benzene capture and zero outdoor exhaust. Stanford / PSE Healthy Energy and LBNL data confirm only exterior-ducted hoods meaningfully pull combustion pollutants outdoors.',
        },
        {
          question: 'Is a UL 710B ventless ESP hood legal for a small commercial gas range?',
          answer: 'No. Under NFPA 96 Chapter 14 and model mechanical codes (IMC), UL 710B recirculating hoods are restricted exclusively to approved electric cooking appliances because gas burners release CO and NO₂ that pass straight through grease/ESP filtration.',
        },
        {
          question: 'How often should recirculating charcoal filters be replaced at home?',
          answer: 'Typically every 3 to 6 months depending on frying frequency, because cooking aerosols coat activated-carbon pores permanently. Charcoal inserts cannot be washed effectively—only metal mesh baffles are degreased and reused.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Residential Carbon-Pad Recirculator vs. Commercial UL 710B ESP Hood',
          threshold: 'UL 710B: ≤5.0 mg/m³ (EPA 202) | WHO NO₂: 25 µg/m³ (24h) | ASHRAE 62.2: ≥100 CFM Ducted',
          details: 'Home carbon pads offer light odor relief without fine-smoke or NO₂ removal; UL 710B ESP traps grease aerosols on electric commercial units only with UL 300 suppression.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / WHO / ASHRAE',
          standard: 'NFPA 96 Ch. 14, ANSI/UL 710B, EPA Method 202, UL 300, ASHRAE 62.2 & WHO 2021 AQG',
          citation: 'Contrasts residential recirculating air-quality limits against certified commercial electric grease-vapor abatement and ducted combustion requirements.',
        },
        applianceSpecs: {
          parameter: 'Home vs. Commercial Ventless Hood Compliance',
          guideline: 'Use exterior-ducted hoods for all gas stoves; never substitute home carbon hoods for commercial UL 710B/Type I fire-code equipment.',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'esp-ventless-hood-vs-catalytic-ventless-hood',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
  ],
  es: [
    {
      slug: 'esp-ventless-hood-vs-catalytic-ventless-hood',
      category: 'appliance-safety',
      item1: 'Campana Comercial Sin Ventilación ESP (2 Etapas)',
      item2: 'Campana Sin Ventilación Catalítica + Filtros Multimedia',
      winner: 'depends',
      verdict:
        'Ambas arquitecturas ANSI/UL 710B permiten operar equipos comerciales ELÉCTRICOS aprobados por debajo de 5.0 mg/m³ de vapor graso condensable (EPA Método 202 a 500 CFM) según NFPA 96 Capítulo 14 (ediciones 2021/2024) y aprobación de la AHJ, pero difieren en riesgos y mantenimiento. Los precipitadores electrostáticos (ESP) de dos etapas capturan humo submicrónico (0.05–2.5 µm) con celdas lavables de aluminio, aunque los hilos corona de tungsteno sucios elevan el ozono y el riesgo de arco eléctrico si no se lavan y acompañan de catalizadores MnO₂ (OSHA 0.10 ppm PEL 8 h, NIOSH 0.10 ppm Techo, ACGIH 0.05 ppm trabajo pesado). Las campanas catalíticas + HEPA/carbón no generan ozono de alto voltaje ni arcos, simplificando quioscos pequeños, pero consumen filtros caros. Ninguna sustituye una campana Tipo I con ducto exterior para gas o leña.',
      table: [
        {
          aspect: 'Mecanismo de Captura de Grasa y Humo',
          item1Value: 'Deflectores UL 1046 + ionización +10–14 kV CC y placas colectoras +5–7 kV (Deutsch-Anderson η = 1 − exp(−w·A/Q))',
          item2Value: 'Deflectores de acero + núcleo catalítico térmico + etapas desechables MERV/HEPA y carbón activado',
        },
        {
          aspect: 'Estándar EPA Método 202 y Código',
          item1Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + enclavamientos NFPA 96 Cap. 14 (2021/2024; antes Cap. 13) + AHJ',
          item2Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + NFPA 96 Cap. 14 + solo equipos eléctricos homologados',
        },
        {
          aspect: 'Ozono y Riesgo de Arco Eléctrico',
          item1Value: 'La corona produce ozono; requiere MnO₂ bajo OSHA 0.10 ppm PEL / NIOSH 0.10 ppm Techo / ACGIH 0.05 ppm; placas sucias causan arco',
          item2Value: 'CERO ozono por descarga corona y sin fuente de ignición por arco electrostático de alto voltaje',
        },
        {
          aspect: 'Costo de Consumibles vs. Mano de Obra',
          item1Value: 'Menor gasto en cartuchos (celdas lavables 240–380 sq ft) pero exige remojo/lavado y secado estricto',
          item2Value: 'Cambio rápido sin lavado de celdas, pero alto costo anual en filtros HEPA, carbón y catalizador',
        },
        {
          aspect: 'Uso sobre Gas o Combustible Sólido',
          item1Value: 'PROHIBIDO para gas, madera o carbón: no retiene CO ni NO₂',
          item2Value: 'PROHIBIDO para gas, madera o carbón: estrictamente equipos eléctricos certificados',
        },
      ],
      item1Pros: [
        'Alta eficiencia continua en aerosoles finos (0.05–2.5 µm) con baja caída de presión estática.',
        'Celdas lavables de aluminio que reducen residuos y costos de filtros desechables.',
        'Ideal para planchas, freidoras eléctricas y prensas de panini de producción constante.',
        'Los sensores de la fuente HV detectan fallos o cortocircuitos y activan enclavamiento de apagado.',
      ],
      item2Pros: [
        'Cero generación de ozono corona: elimina el riesgo de exceso de O₃ en quioscos pequeños.',
        'Sin cables ni placas de alto voltaje susceptibles a arcos eléctricos por acumulación de grasa.',
        'Oxidación estable de olores en etapas catalíticas con carbón fresco.',
        'Capacitación diaria más sencilla gracias a indicadores de saturación y bloqueo automático.',
      ],
      useCases: [
        'Cocinas ocultas o cafeterías eléctricas con equipo de limpieza capacitado aprovechan celdas ESP lavables con juegos de repuesto y control semestral de MnO₂.',
        'Barras de hotel, aeropuertos y tiendas de conveniencia suelen preferir campanas catalíticas sin lavado de alto voltaje ni deriva de ozono.',
        'Verifique siempre que el equipo de cocción sea eléctrico, figure en la matriz UL 710B, posea enclavamiento de flujo y cuente con permiso escrito de la AHJ.',
      ],
      safetyNotes: [
        'La grasa en los hilos corona dispara el ozono por efecto Peek; cambie los lechos MnO₂ a tiempo para mantenerse bajo OSHA 0.10 ppm (8 h), NIOSH 0.10 ppm Techo y ACGIH 0.05 ppm (pesado) / 0.08 (moderado) / 0.10 (ligero).',
        'Jamás energice una celda ESP húmeda tras lavarla: el agua atrapada provoca arcos eléctricos y daño al módulo HV.',
        'Ambos sistemas devuelven calor sensible y vapor a la cocina; el aire acondicionado y ventilación de dilución siguen siendo obligatorios.',
      ],
      faqs: [
        {
          question: '¿Las campanas sin ventilación ESP generan ozono peligroso?',
          answer: 'Los hilos corona de CC generan pequeñas cantidades de ozono. Las campanas UL 710B mantienen el ambiente seguro combinando el ESP con lechos catalíticos de dióxido de manganeso (MnO₂) para respetar OSHA 0.10 ppm (8 h), NIOSH 0.10 ppm Techo y ACGIH 0.05 ppm en trabajo pesado.',
        },
        {
          question: '¿Qué capítulo de NFPA 96 regula las campanas sin ventilación?',
          answer: 'En las ediciones 2021 y 2024 de NFPA 96, los sistemas recirculantes corresponden al Capítulo 14 (antes Capítulo 13 en 2014). Exige pruebas ANSI/UL 710B, supresión automática de incendios, enclavamientos y aprobación AHJ.',
        },
        {
          question: '¿Sirve una campana ESP o catalítica sobre una cocina a gas?',
          answer: 'No. Ninguna elimina monóxido de carbono (CO), NO₂ ni gases de combustión. Los códigos restringen las campanas UL 710B únicamente a electrodomésticos eléctricos homologados.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Celda ESP 2 Etapas (+10–14 kV) vs. Catalizador Térmico + HEPA/Carbón',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ | O₃: OSHA 0.10 / NIOSH 0.10 T / ACGIH 0.05 ppm (pesado)',
          details: 'ESP captura 0.05–2.5 µm con celdas lavables (240–380 sq ft) pero requiere control de ozono MnO₂; la vía catalítica evita ozono HV y arcos con mayor gasto en filtros.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OSHA / NIOSH / ACGIH',
          standard: 'NFPA 96 Cap. 14 (2021/2024), ANSI/UL 710B, UL 1046, UL 300 y EPA Método 202',
          citation: 'Regula la captura recirculante de vapor graso eléctrico, enclavamientos, extinción automática y límites ocupacionales de ozono.',
        },
        applianceSpecs: {
          parameter: 'Selección y Mantenimiento de Campanas Sin Ducto',
          guideline: 'Confirme aprobación escrita AHJ y listado UL 710B eléctrico; lave y seque completamente las celdas ESP, registre la vida del lecho MnO₂ y respete alarmas de bloqueo.',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      ],
      relatedItems: [
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-conveyor-pizza-oven-modeler/',
      ],
    },
    {
      slug: 'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
      category: 'container-material',
      item1: 'Vaso Térmico Sin Baterías de Acero Inoxidable 18/8 (304)',
      item2: 'Vaso de Plástico con Luz LED y Pilas de Botón',
      winner: 'item1',
      verdict:
        'Los vasos térmicos de acero inoxidable 18/8 (304) sin baterías son mucho más seguros para el uso diario e infantil. Los vasos plásticos con LED incrustan pilas de botón en la base que pueden quedar expuestas al caer o agrietarse, un riesgo mortal de ingestión y quemadura química evidenciado por el retiro CPSC #26-331 (19 de marzo de 2026: ~75,700 vasos BUILT LUUM de 16 y 18 oz de Lifetime Brands vendidos de oct. 2024 a dic. 2025). Incluso los vasos con batería no retirados deben cumplir la Ley de Reese (16 CFR Part 1263 / ANSI/UL 4200A). El acero inoxidable 304 elimina pilas, corrosión y fugas químicas.',
      table: [
        {
          aspect: 'Riesgo de Ingestión de Pilas de Botón',
          item1Value: 'CERO baterías ni electrónica: elimina totalmente atragantamiento y quemaduras esofágicas',
          item2Value: 'ALTO riesgo ante caídas o grietas; CPSC #26-331 (~75,700 unidades BUILT LUUM) reportó exposición de pilas',
        },
        {
          aspect: 'Regulación Obligatoria en EE. UU.',
          item1Value: 'Contacto alimentario estándar (acero 304/316L pasivado FDA/NSF/CM/Res(2020)9)',
          item2Value: 'Ley de Reese (P.L. 117-171) / 16 CFR Part 1263 (ANSI/UL 4200A): tornillo o doble acción + pruebas de caída y avisos',
        },
        {
          aspect: 'Lavado y Resistencia a la Humedad',
          item1Value: 'Interior totalmente lavable; exterior pintado a mano (sin circuitos que se corroan)',
          item2Value: 'El lavavajillas o remojo filtra agua a la base LED, corroyendo las pilas y debilitando sellos',
        },
        {
          aspect: 'Resistencia a Caídas e Impactos',
          item1Value: 'Se abolla sin romperse ni soltar piezas internas; vida útil de décadas',
          item2Value: 'La base rígida de plástico se agrieta sobre baldosa u hormigón y libera baterías',
        },
        {
          aspect: 'Conservación Térmica y Bebidas',
          item1Value: 'Doble pared al vacío mantiene frío o calor con agua, café y cítricos',
          item2Value: 'Plástico fino sin aislamiento que condensa rápido y suele limitarse a bebidas frías',
        },
      ],
      item1Pros: [
        'Elimina cualquier peligro de ingestión y quemaduras alcalinas por pilas de botón.',
        'Acero 18/8 (304) inerte apto para agua, cítricos, té y café caliente sin deformación.',
        'Resiste golpes cotidianos abollándose en vez de astillarse.',
        'Sin residuos electrónicos: cuerpo metálico reciclable de larga duración.',
      ],
      item2Pros: [
        'Efecto luminoso llamativo para fiestas temáticas bajo supervisión estricta de adultos.',
        'Peso ligero cuando está vacío frente a los vasos metálicos de doble pared.',
      ],
      useCases: [
        'Para el colegio, el hogar, el auto y reuniones con niños menores de 6 años, elija vasos de acero inoxidable 304 sin baterías o vidrio templado.',
        'Revise vasos festivos contra el retiro CPSC #26-331 (BUILT LUUM 16 y 18 oz: Festive Forest, Merry Glow, Let It Snow, Winter Bloom, Merry Magic, Jolly Journey, Heart N Stars, USA, Stars, Flag, Windmill y Blue Fireworks).',
        'Si conserva un vaso luminoso solo para adultos, confirme etiqueta UL 4200A, tapa con tornillo, ausencia de grietas y límpielo únicamente con paño húmedo sin sumergir la base.',
      ],
      safetyNotes: [
        'Una pila de botón tragada reacciona con la saliva y puede quemar el esófago en solo 2 horas: acuda a urgencias de inmediato y llame a la línea toxicológica o National Battery Ingestion Hotline (EE. UU.: 1-800-498-8666).',
        'NO done, revenda ni tire vasos BUILT LUUM retirados a la basura común al alcance de niños; retire las pilas para reciclaje seguro y solicite el reembolso del fabricante.',
        'Incluso en vasos de acero 304 sin baterías, ventile líquidos calientes y cepille regularmente las juntas de silicona y pajillas para evitar moho.',
      ],
      faqs: [
        {
          question: '¿Qué vasos incluye el retiro CPSC #26-331?',
          answer: 'Anunciado el 19 de marzo de 2026, CPSC #26-331 abarca cerca de 75,700 vasos plásticos con luz LED BUILT LUUM de 16 y 18 oz (Lifetime Brands) vendidos entre oct. 2024 y dic. 2025 ($10–$15) en 12 diseños festivos. Una caída puede romper la base y liberar pilas de botón.',
        },
        {
          question: '¿Qué exige la Ley de Reese (16 CFR Part 1263) para vasos con batería?',
          answer: 'Aplicando la Ley de Reese (P.L. 117-171), 16 CFR Part 1263 incorpora ANSI/UL 4200A: compartimentos seguros que requieren herramienta o dos movimientos simultáneos, ensayos mecánicos de caída/impacto/aplastamiento y etiquetas de advertencia visibles.',
        },
        {
          question: '¿Los vasos de acero inoxidable 304 van al lavavajillas?',
          answer: 'El cuerpo sin recubrimiento soporta el lavavajillas, aunque conviene lavar a mano los acabados pintados al polvo y desmontar juntas de silicona y pajillas para proteger el sello al vacío y evitar moho.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Acero Inoxidable 18/8 (304) al Vacío vs. Plástico con LED y Pilas de Botón',
          threshold: 'CPSC #26-331: ~75,700 Unidades BUILT LUUM | 16 CFR 1263 / UL 4200A',
          details: 'El acero sin baterías elimina ingestión y quemaduras cáusticas; las bases LED agrietadas exponen pilas y se corroen con el agua de lavado.',
        },
        safetyStandard: {
          organization: 'US CPSC / UL / Congreso de EE. UU.',
          standard: 'Retiro CPSC #26-331 (19 mar 2026), Ley de Reese (P.L. 117-171), 16 CFR Part 1263 y ANSI/UL 4200A',
          citation: 'Establece compartimentos seguros, pruebas de abuso mecánico, advertencias obligatorias y pautas de eliminación segura.',
        },
        applianceSpecs: {
          parameter: 'Regla de Seguridad en Vasos Familiares',
          guideline: 'Retire de inmediato los vasos BUILT LUUM afectados, recicle las pilas aparte y sustitúyalos por acero inoxidable 304 sin baterías.',
        },
      },
      relatedComparisons: [
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'stainless-steel-thermos-vs-glass-lunch-container',
        'glass-vs-tritan-water-bottle',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/baby-bottle-safety-checker/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'solid-hardwood-utensils-vs-black-nylon-utensils-paa',
      category: 'container-material',
      item1: 'Utensilios de Madera Maciza de Una Pieza (Arce/Cerezo/Olivo)',
      item2: 'Utensilios de Nylon (PA66) Negro o Coloreado',
      winner: 'item1',
      verdict:
        'Para sartenes antiadherentes, sopas y salteados calientes, los utensilios de madera maciza de una sola pieza son claramente más seguros que el nylon (poliamida PA6/PA66) negro o sin certificar. Alertas recientes del sistema europeo RASFF —incluyendo #2026.4172 (12 de mayo de 2026: Bélgica notificó utensilios chinos de nylon vía Francia) y #2026.10256 (nov. 2026: migración de MDA)— demuestran que el nylon deficiente libera aminas aromáticas primarias (PAA) carcinogénicas durante el contacto con líquidos calientes. El Reglamento (UE) n.º 10/2011 (enmendado por 2020/1245) limita cada PAA REACH a 0.002 mg/kg y la suma restante a 0.01 mg/kg, mientras el Reg. (UE) 284/2011 exige informes de laboratorio para importaciones de China/HK. La madera maciza no contiene PAA ni se derrite.',
      table: [
        {
          aspect: 'Riesgo de Aminas Aromáticas Primarias (PAA)',
          item1Value: 'CERO PAA, colorantes azoicos ni monómeros de poliamida (madera natural maciza)',
          item2Value: 'Alerta RASFF activa (#2026.4172, #2026.10256) vs. UE 10/2011 (0.002 mg/kg individual / 0.01 mg/kg suma)',
        },
        {
          aspect: 'Comportamiento al Calor y Borde de Sartén',
          item1Value: 'Se carboniza lentamente sin fundirse ni soltar gotas plásticas en salsas calientes',
          item2Value: 'Se ablanda/funde a ~175–220 °C (PA6) o ~260 °C (PA66) liberando oligómeros',
        },
        {
          aspect: 'Plástico Negro Reciclado y Retardantes',
          item1Value: 'No aplica: cero pigmentos sintéticos ni plásticos electrónicos reciclados',
          item2Value: 'El nylon negro reciclado no verificado conlleva riesgo de retardantes bromados',
        },
        {
          aspect: 'Protección del Recubrimiento Antiadherente',
          item1Value: 'Bordes suaves seguros para PTFE y cerámica sin rayar la superficie',
          item2Value: 'Suave al inicio, pero bordes derretidos o rebabas rayan sartenes y sueltan virutas',
        },
        {
          aspect: 'Limpieza y Mantenimiento',
          item1Value: 'Lavar a mano, secar en vertical y aceitar (NO remojar ni meter al lavavajillas)',
          item2Value: 'Resiste lavavajillas al principio, pero el calor alcalino acelera hidrólisis y envejecimiento',
        },
      ],
      item1Pros: [
        'Totalmente libre de PAA, monómeros sintéticos, tintes azoicos y aditivos reciclados.',
        'No se funde ni deja restos quemados de plástico en los bordes de sartenes calientes.',
        'Seguro para antiadherente cerámico, PTFE y hierro fundido curado.',
        'Larga vida útil en una sola pieza si se lava a mano y se protege con aceite mineral USP.',
      ],
      item2Pros: [
        'Perfiles finos y rígidos que se deslizan bajo huevos o pescados delicados.',
        'Soporta rejilla superior del lavavajillas mejor que la madera sin sellar.',
        'Bajo costo inicial y amplia disponibilidad comercial.',
      ],
      useCases: [
        'Use cucharas y espátulas macizas de arce, haya, cerezo u olivo para salsas ácidas de tomate, sopas y sartenes antiadherentes.',
        'Combine espátulas de acero inoxidable 304 únicamente con sartenes de acero inoxidable, hierro fundido o acero al carbono.',
        'Si necesita flexibilidad, elija silicona 100% curada con platino certificada (FDA 21 CFR § 177.2600 / BfR XV) en lugar de nylon negro genérico.',
      ],
      safetyNotes: [
        'Deseche cualquier utensilio de nylon con bordes deformados, puntas derretidas, brillo ampollado o arañazos profundos: el deterioro térmico dispara la migración de PAA y monómeros.',
        'No deje la madera en remojo ni use el secado térmico del lavavajillas; si aparecen grietas profundas que atrapen humedad, lije suavemente o reemplácela.',
        'Prefiera madera maciza de una pieza frente a bambú laminado unido con resinas adhesivas.',
      ],
      faqs: [
        {
          question: '¿Por qué los utensilios negros de nylon aparecen en alertas EU RASFF?',
          answer: 'Las poliamidas (PA6/PA66) económicas pueden retener impurezas de monómeros o tintes azoicos que se hidrolizan en aminas aromáticas primarias (PAA) carcinogénicas con líquidos calientes o ácidos, como en RASFF #2026.4172 (mayo 2026) y #2026.10256 (nov. 2026).',
        },
        {
          question: '¿Cuáles son los límites legales de PAA en la Unión Europea?',
          answer: 'Según el Reg. (UE) n.º 10/2011 (modificado por 2020/1245), cada PAA restringida en REACH Anexo XVII Entrada 43 no debe superar 0.002 mg/kg, y las demás PAA en conjunto deben quedar bajo 0.01 mg/kg. El Reg. (UE) 284/2011 exige pruebas de laboratorio para envíos desde China/HK.',
        },
        {
          question: '¿Es higiénica la madera si no va al lavavajillas?',
          answer: 'Sí. Maderas densas (arce, cerezo, haya, olivo) desecan naturalmente las bacterias superficiales al lavarse rápido con agua jabonosa caliente y secarse en vertical.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Madera Maciza de Una Pieza vs. Utensilios de Poliamida (Nylon PA6/PA66)',
          threshold: 'UE 10/2011 + 2020/1245: ≤0.002 mg/kg PAA REACH / ≤0.01 mg/kg Suma | Fusión: ~175–260 °C',
          details: 'La madera natural evita PAA y goteos plásticos; RASFF #2026.4172 y #2026.10256 evidencian fallos recurrentes en importaciones no certificadas.',
        },
        safetyStandard: {
          organization: 'EU RASFF / Comisión Europea',
          standard: 'Reg. (UE) n.º 10/2011, (UE) 2020/1245, Reg. (UE) 284/2011 y RASFF #2026.4172 / #2026.10256',
          citation: 'Impone controles analíticos en frontera para poliamida de China/HK y fija límites estrictos de migración de PAA.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Reemplazo de Utensilios de Cocina',
          guideline: 'Retire nylon derretido, ampollado o sin certificar; use madera maciza o silicona de platino BfR XV en antiadherentes y acero 304 en sartenes metálicas.',
        },
      },
      relatedComparisons: [
        'nylon-slotted-turner-vs-stainless-steel-turner',
        'nylon-vs-platinum-silicone-cooking-utensils',
        'hardwood-wooden-spoon-vs-bamboo-spoon',
        'wooden-spoon-vs-silicone-spatula',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/wooden-utensil-biofilm-modeler/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'Botella de Agua de Aluminio con Revestimiento Interno',
      item2: 'Botella de Acero Inoxidable 18/8 (304) Sin Revestimiento',
      winner: 'item2',
      verdict:
        'Las botellas sin revestimiento de acero inoxidable 18/8 (304) o 316L superan a las botellas de aluminio recubiertas en estabilidad química, resistencia a golpes y seguridad frente a bebidas ácidas. Al corroerse el aluminio desnudo con cítricos o bebidas isotónicas, estas botellas dependen de un fino barniz interno de epoxi o polímero que se microagrieta con abolladuras—exponiendo el metal y motivando alertas como EU RASFF #2026.4141 (12 de mayo de 2026: Países Bajos detectó migración excesiva de aluminio en una botella china frente al límite SRL de 5 mg/kg del Consejo de Europa CM/Res(2020)9). El acero 304 pasivado prescinde por completo de recubrimientos sintéticos.',
      table: [
        {
          aspect: 'Riesgo de Fisura o Desprendimiento Interno',
          item1Value: 'El fino revestimiento epoxi/polimérico se agrieta con golpes o lavado caliente, exponiendo aluminio',
          item2Value: 'CERO recubrimiento plástico/epoxi interno: pared sólida de acero inoxidable pasivado con Cr₂O₃',
        },
        {
          aspect: 'Migración de Aluminio y Límites',
          item1Value: 'Alerta RASFF #2026.4141 (mayo 2026) vs. CoE CM/Res(2020)9 SRL 5 mg/kg y TWI EFSA 1 mg/kg pc/semana',
          item2Value: 'Sin pared de aluminio en contacto; cumple EDQM CM/Res(2020)9 (Cr(III) 1.0, Ni 0.14 mg/kg)',
        },
        {
          aspect: 'Exposición a BPA / Epoxi',
          item1Value: 'Barnices antiguos implicaban BPA/BADGE; el Reg. (UE) 2024/3190 prohíbe BPA en la mayoría de recubrimientos',
          item2Value: 'Completamente libre de recubrimientos: cero BPA, BPS ni descascarillado de resina',
        },
        {
          aspect: 'Bebidas Ácidas (Limón, Té, Electrolitos)',
          item1Value: 'El aluminio expuesto acelera la disolución a pH < 4.5 y genera sabor metálico',
          item2Value: 'Alta resistencia ácida con agua con limón, té helado, café y bebidas deportivas',
        },
        {
          aspect: 'Abolladuras y Lavavajillas',
          item1Value: 'Pared blanda fácil de abollar y agrietar; detergentes alcalinos dañan el barniz',
          item2Value: 'Gran resistencia mecánica a caídas y limpieza sencilla sin recubrimientos frágiles',
        },
      ],
      item1Pros: [
        'Ligeramente más liviana vacía que una botella de acero de pared simple en senderismo ultraligero.',
        'Menor costo de fabricación que el acero inoxidable de doble pared al vacío.',
      ],
      item2Pros: [
        'Sin barniz epoxi ni plástico interno que pueda rayarse, descascararse o liberar bisfenoles.',
        'Elimina la migración de aluminio ante abolladuras o bebidas ácidas.',
        'Larga durabilidad con agua fría, té, café o mezclas deportivas.',
        'Boca ancha que facilita el cepillado e inspección higiénica de la junta.',
      ],
      useCases: [
        'Elija acero inoxidable 18/8 (304) o 316L sin revestimiento (o vidrio borosilicato con funda) para hidratación diaria, colegio, gimnasio y agua con limón.',
        'Si conserva una botella ligera de aluminio solo para agua fría, inspeccione el interior con linterna: deséchela ante cualquier abolladura, ampolla o sabor metálico.',
        'Evite limpiadores abrasivos internos y cambie la junta de silicona si aparece moho persistente.',
      ],
      safetyNotes: [
        'La EFSA establece una Ingesta Semanal Tolerable (TWI) de 1 mg de aluminio/kg de peso corporal/semana; los niños alcanzan ese umbral mucho antes con envases dañados.',
        'Las botellas de acero de pared simple conducen el calor rápidamente: no use líquidos hirviendo sin funda ni congele botellas rígidas llenas.',
        'Personas con alergia severa al níquel pueden preferir vidrio borosilicato o titanio para bebidas muy ácidas.',
      ],
      faqs: [
        {
          question: '¿Por qué se emitió la alerta EU RASFF #2026.4141 en botellas de agua?',
          answer: 'El 12 de mayo de 2026, Países Bajos notificó RASFF #2026.4141 por migración excesiva de aluminio desde una botella procedente de China, superando el valor de referencia de 5 mg/kg (SRL) fijado por el Consejo de Europa CM/Res(2020)9.',
        },
        {
          question: '¿Es peligroso una abolladura en una botella de aluminio?',
          answer: 'Sí puede serlo: el aluminio blando se deforma y puede microagrietar el fino revestimiento rígido interno, exponiendo el líquido al metal desnudo y aumentando la migración de aluminio.',
        },
        {
          question: '¿Las botellas de acero inoxidable tienen plástico por dentro?',
          answer: 'No. Las botellas de acero 18/8 (304) y 316L de calidad usan metal desnudo protegido por una capa pasiva natural de óxido de cromo, sin barnices epoxi ni BPA.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Aluminio Blando Recubierto vs. Acero Inoxidable 18/8 (304) Sin Recubrimiento',
          threshold: 'CoE CM/Res(2020)9 Al SRL: 5 mg/kg | TWI EFSA: 1 mg/kg pc/sem | Ni SRL: 0.14 mg/kg',
          details: 'Las abolladuras fisuran los barnices del aluminio y disparan migración ácida (RASFF #2026.4141); el acero 304/316L sin forro elimina fallos de recubrimiento.',
        },
        safetyStandard: {
          organization: 'EU RASFF / CoE EDQM / EFSA',
          standard: 'RASFF #2026.4141 (12 may 2026), CoE CM/Res(2020)9 (2.ª ed. 2024) y Reg. (UE) 2024/3190',
          citation: 'Fija límites de liberación metálica para contacto alimentario y prohíbe el BPA en nuevos recubrimientos epoxi/plásticos.',
        },
        applianceSpecs: {
          parameter: 'Regla de Selección e Inspección de Botellas',
          guideline: 'Retire botellas de aluminio abolladas, peladas o con sabor metálico; opte por acero 304/316L sin revestimiento o vidrio borosilicato.',
        },
      },
      relatedComparisons: [
        'copper-water-bottle-vs-stainless-steel-water-bottle',
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'hard-anodized-vs-bare-aluminum-cookware',
        'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/product-recalls-scanner/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      category: 'appliance-safety',
      item1: 'Campana Doméstica Sin Ducto con Filtro de Carbón',
      item2: 'Campana Comercial Sin Ventilación UL 710B Multi-Etapa ESP',
      winner: 'depends',
      verdict:
        'Una campana doméstica recirculante de carbón y una campana comercial ANSI/UL 710B con ESP pertenecen a clases de riesgo totalmente distintas, y ninguna reemplaza la extracción al exterior sobre gas. Los filtros de carbón domésticos solo atenúan levemente olores (~10%–25%), dejan pasar humo fino PM2.5 y humedad, y ofrecen 0% de expulsión exterior de NO₂, CO o benceno frente al límite de la OMS de 25 µg/m³ (24 h). Las campanas comerciales UL 710B combinan deflectores UL 1046, ESP de 2 etapas, HEPA, MnO₂ y extinción UL 300 para cumplir ≤5.0 mg/m³ (EPA Método 202), pero se limitan estrictamente a equipos ELÉCTRICOS con NFPA 96 Cap. 14 y aprobación AHJ.',
      table: [
        {
          aspect: 'Etapas de Filtración y Humo Fino',
          item1Value: 'Malla de aluminio + almohadilla fina de carbón; captura débil de PM2.5 y saturación rápida',
          item2Value: 'Deflectores UL 1046 + ESP 2 etapas (0.05–2.5 µm) + MERV/HEPA + MnO₂/carbón (≤5.0 mg/m³ EPA 202)',
        },
        {
          aspect: 'Certificaciones de Incendio y Código',
          item1Value: 'Listado doméstico básico (sin UL 710B, sin extinción UL 300 ni enclavamiento de flujo)',
          item2Value: 'ANSI/UL 710B + NFPA 96 Cap. 14 + UL 1046 + extinción UL 300 + bloqueos + aprobación AHJ',
        },
        {
          aspect: 'NO₂, CO y Benceno de Cocina a Gas',
          item1Value: '0% de extracción exterior; supera con facilidad OMS 25 µg/m³ (24 h) y EPA 100 ppb (1 h)',
          item2Value: 'PROHIBIDA sobre quemadores de gas o sólidos; solo equipos eléctricos certificados',
        },
        {
          aspect: 'Ozono y Mantenimiento',
          item1Value: 'Cero ozono; reemplazo simple de carbón cada 3–6 meses (suele olvidarse)',
          item2Value: 'Exige lavado/secado de celdas ESP, enclavamientos HV y control MnO₂ (OSHA 0.10 ppm / ACGIH 0.05 ppm O₃)',
        },
        {
          aspect: 'Calor, Vapor y Humedad',
          item1Value: 'Devuelve el 100% del calor y vapor al interior favoreciendo condensación y moho',
          item2Value: 'Devuelve calor sensible y humedad a la cocina; requiere climatización HVAC dedicada',
        },
      ],
      item1Pros: [
        'Bajo costo inicial e instalación sencilla en pisos sin salida al exterior.',
        'Alivio moderado de olores al hervir o recalentar en cocinas eléctricas.',
        'Sin mantenimiento de alto voltaje ni contratos comerciales UL 300.',
      ],
      item2Pros: [
        'Certificación EPA Método 202 (≤5.0 mg/m³) para humo graso submicrónico eléctrico.',
        'Extinción automática UL 300 integrada y corte eléctrico ante fallos de filtro o flujo.',
        'Permite cocción eléctrica comercial legal en edificios históricos o kioscos sin ducto.',
      ],
      useCases: [
        'En apartamentos sin ducto exterior, combine cocción eléctrica/inducción con ventana abierta al sellar, desengrase mensual de la malla y cambio de carbón cada 3–6 meses.',
        'Nunca instale una campana doméstica de carbón en cafeterías o food trucks: incumple NFPA 96 e IMC.',
        'Con quemadores de gas, priorice siempre extracción real al exterior (ASHRAE 62.2 ≥100 CFM en casa; Tipo I + MUA ≥80% en comercio).',
      ],
      safetyNotes: [
        'Los filtros de carbón saturados de grasa pierden eficacia y actúan como combustible sobre llamas altas.',
        'Incluso las campanas UL 710B no retiran CO, NO₂ ni vapor de agua: mantenga renovación de aire HVAC y alarmas de CO.',
        'El cumplimiento EPA Método 202 ≤5.0 mg/m³ controla aerosoles grasos, no la totalidad de COV ni el calor acumulado.',
      ],
      faqs: [
        {
          question: '¿Una campana doméstica sin ducto elimina el NO₂ y benceno del gas?',
          answer: 'No. Los filtros finos de carbón capturan muy poco NO₂ o benceno y no ventilan al exterior. Solo las campanas con ducto hacia afuera reducen significativamente esos contaminantes.',
        },
        {
          question: '¿Es legal una campana ESP UL 710B sobre una cocina comercial a gas?',
          answer: 'No. NFPA 96 Cap. 14 y el código mecánico IMC limitan las campanas recirculantes UL 710B exclusivamente a aparatos eléctricos homologados porque el CO y el NO₂ atraviesan la filtración.',
        },
        {
          question: '¿Cada cuánto se reemplaza el filtro de carbón en casa?',
          answer: 'Cada 3 a 6 meses según la frecuencia de fritura. Los cartuchos de carbón no se lavan; solo las mallas metálicas se desengrasan.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Campana Doméstica de Carbón vs. Campana Comercial UL 710B ESP',
          threshold: 'UL 710B: ≤5.0 mg/m³ (EPA 202) | OMS NO₂: 25 µg/m³ (24 h) | ASHRAE 62.2: ≥100 CFM',
          details: 'El carbón doméstico solo reduce olores sin retirar humo fino ni NO₂; UL 710B ESP captura aerosoles grasos únicamente en cocción eléctrica comercial con UL 300.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OMS / ASHRAE',
          standard: 'NFPA 96 Cap. 14, ANSI/UL 710B, EPA Método 202, UL 300, ASHRAE 62.2 y OMS 2021 AQG',
          citation: 'Compara recirculación residencial con captura eléctrica comercial certificada y ventilación exterior obligatoria para gas.',
        },
        applianceSpecs: {
          parameter: 'Cumplimiento en Campanas Sin Ducto',
          guideline: 'Use extracción al exterior en toda cocina a gas; nunca sustituya equipos comerciales UL 710B/Tipo I por campanas domésticas de carbón.',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'esp-ventless-hood-vs-catalytic-ventless-hood',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
  ],
  pt: [
    {
      slug: 'esp-ventless-hood-vs-catalytic-ventless-hood',
      category: 'appliance-safety',
      item1: 'Coifa Comercial Sem Duto ESP (2 Estágios)',
      item2: 'Coifa Sem Duto Catalítica + Filtros Multimídia',
      winner: 'depends',
      verdict:
        'Ambas as arquiteturas ANSI/UL 710B mantêm equipamentos comerciais ELÉTRICOS aprovados em ≤5.0 mg/m³ de vapor de gordura condensável (EPA Método 202 a 500 CFM) sob a NFPA 96 Capítulo 14 (2021/2024) e aprovação da AHJ, mas com riscos distintos. Precipitadores eletrostáticos (ESP) capturam fumaça submicrônica (0.05–2.5 µm) com células laváveis de alumínio e menor custo recorrente, mas fios corona sujos elevam o ozônio e risco de arco elétrico caso não sejam limpos e combinados com leitos MnO₂ (OSHA 0.10 ppm PEL 8 h, NIOSH 0.10 ppm Teto, ACGIH 0.05 ppm trabalho pesado). Sistemas catalíticos + HEPA/carvão não geram ozônio corona nem arcos HV, porém têm maior custo anual de refis. Nenhuma substitui uma coifa Tipo I dutada para gás ou lenha.',
      table: [
        {
          aspect: 'Mecanismo de Captura de Gordura',
          item1Value: 'Defletores UL 1046 + ionização +10–14 kV CC e placas +5–7 kV (Deutsch-Anderson η = 1 − exp(−w·A/Q))',
          item2Value: 'Defletores inox + núcleo catalítico térmico + estágios descartáveis MERV/HEPA e carvão',
        },
        {
          aspect: 'Padrão EPA Método 202 e Código',
          item1Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + intertravamentos NFPA 96 Cap. 14 (2021/2024) + AHJ',
          item2Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + NFPA 96 Cap. 14 + somente elétricos homologados',
        },
        {
          aspect: 'Ozônio e Risco de Arco Elétrico',
          item1Value: 'Corona gera ozônio; exige MnO₂ sob OSHA 0.10 / NIOSH 0.10 Teto / ACGIH 0.05 ppm; sujeira causa arco',
          item2Value: 'ZERO ozônio corona e nenhuma ignição por arco eletrostático de alta tensão',
        },
        {
          aspect: 'Consumíveis vs. Mão de Obra',
          item1Value: 'Menor gasto em filtros (células laváveis 240–380 sq ft), mas lavagem e secagem rigorosas obrigatórias',
          item2Value: 'Troca rápida sem lavar células, porém alto custo recorrente de filtros HEPA/carvão/catalisador',
        },
        {
          aspect: 'Elegibilidade para Gás / Lenha',
          item1Value: 'PROIBIDA para gás, madeira ou carvão: não remove CO nem NO₂',
          item2Value: 'PROIBIDA para gás, madeira ou carvão: apenas equipamentos elétricos aprovados',
        },
      ],
      item1Pros: [
        'Excelente captura contínua de aerossóis finos (0.05–2.5 µm) com baixa perda de carga.',
        'Células laváveis de alumínio reduzem lixo e custo de refis descartáveis.',
        'Ótima performance para chapas, fritadeiras elétricas e prensas contínuas.',
        'Sensores HV detectam curtos e bloqueiam o equipamento automaticamente.',
      ],
      item2Pros: [
        'Zero emissão de ozônio por descarga corona em quiosques compactos.',
        'Sem fios ou placas de alta tensão sujeitas a arco por acúmulo de óleo.',
        'Oxidação estável de odores combinando catalisador e carvão novo.',
        'Treinamento diário mais simples com alertas de saturação de filtros.',
      ],
      useCases: [
        'Dark kitchens e cafés elétricos com equipe treinada lucram com células ESP sobressalentes e cronograma de lavagem + troca de MnO₂.',
        'Quiosques de aeroporto e lojas de conveniência costumam preferir sistemas catalíticos para evitar erros de lavagem HV e ozônio.',
        'Confirme sempre o equipamento elétrico na matriz UL 710B, intertravamento de fluxo e autorização escrita da AHJ.',
      ],
      safetyNotes: [
        'Fios corona engordurados disparam o ozônio (efeito Peek); mantenha os leitos MnO₂ em dia para respeitar OSHA 0.10 ppm (8 h), NIOSH 0.10 ppm Teto e ACGIH 0.05 ppm (pesado).',
        'Nunca energize uma célula ESP ainda úmida após a lavagem: a água causa arcos elétricos.',
        'Ambos os modelos devolvem calor e vapor à cozinha; HVAC e renovação de ar continuam indispensáveis.',
      ],
      faqs: [
        {
          question: 'Coifas ESP sem duto geram ozônio perigoso?',
          answer: 'Fios corona CC produzem pequenas quantidades de ozônio. Coifas UL 710B usam leitos catalíticos de MnO₂ para manter a zona respiratória abaixo de OSHA 0.10 ppm (8 h), NIOSH 0.10 ppm Teto e ACGIH 0.05 ppm (trabalho pesado).',
        },
        {
          question: 'Qual capítulo da NFPA 96 rege coifas sem duto?',
          answer: 'Nas edições 2021 e 2024 da NFPA 96, sistemas recirculantes são regidos pelo Capítulo 14 (antigo Cap. 13 em 2014), exigindo UL 710B, supressão automática, intertravamentos e aprovação AHJ.',
        },
        {
          question: 'Posso usar coifa ESP ou catalítica sobre fogão a gás?',
          answer: 'Não. Nenhuma remove CO, NO₂ ou gases de combustão. Códigos mecânicos permitem UL 710B apenas sobre aparelhos elétricos homologados.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Célula ESP 2 Estágios (+10–14 kV) vs. Catalisador Térmico + HEPA/Carvão',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ | O₃: OSHA 0.10 / NIOSH 0.10 C / ACGIH 0.05 ppm (pesado)',
          details: 'ESP retém 0.05–2.5 µm com células laváveis (240–380 sq ft) exigindo MnO₂; mídia catalítica evita ozônio HV e arco com maior custo em filtros.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OSHA / NIOSH / ACGIH',
          standard: 'NFPA 96 Cap. 14 (2021/2024), ANSI/UL 710B, UL 1046, UL 300 e EPA Método 202',
          citation: 'Regulamenta captura elétrica de gordura recirculante, intertravamentos, extinção e limites de ozônio.',
        },
        applianceSpecs: {
          parameter: 'Seleção e Manutenção de Coifas Sem Duto',
          guideline: 'Obtenha aprovação escrita AHJ e lista UL 710B elétrica; lave/seque células ESP no prazo, monitore MnO₂ e respeite bloqueios de filtro.',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      ],
      relatedItems: [
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-conveyor-pizza-oven-modeler/',
      ],
    },
    {
      slug: 'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
      category: 'container-material',
      item1: 'Copo Térmico Sem Baterias em Aço Inox 18/8 (304)',
      item2: 'Copo Plástico com LED e Pilhas-Botão',
      winner: 'item1',
      verdict:
        'Copos térmicos de aço inoxidável 18/8 (304) sem baterias são decididamente mais seguros para adultos e crianças. Copos plásticos com LED alojam pilhas-botão na base que podem se expor em quedas — risco fatal de ingestão e queimadura química reforçado pelo recall CPSC #26-331 (19 mar 2026: ~75,700 copos BUILT LUUM de 16 e 18 oz da Lifetime Brands vendidos de out. 2024 a dez. 2025). Mesmo modelos fora do recall devem cumprir a Lei de Reese (16 CFR Part 1263 / ANSI/UL 4200A). O inox 304 elimina pilhas, vazamentos e corrosão.',
      table: [
        {
          aspect: 'Risco de Ingestão de Pilha-Botão',
          item1Value: 'ZERO baterias ou eletrônica — elimina risco de engasgo e queimadura esofágica',
          item2Value: 'ALTO risco em quedas/trincas; CPSC #26-331 (~75,700 copos BUILT LUUM) expôs pilhas-botão',
        },
        {
          aspect: 'Regulamentação Obrigatória nos EUA',
          item1Value: 'Conformidade metálica alimentar (inox 304/316L passivado FDA/NSF/CM/Res(2020)9)',
          item2Value: 'Lei de Reese (P.L. 117-171) / 16 CFR Part 1263 (ANSI/UL 4200A): parafuso ou ação dupla + testes de queda',
        },
        {
          aspect: 'Lavagem e Resistência à Água',
          item1Value: 'Interior lavável; pintura externa à mão (sem circuitos para corroer)',
          item2Value: 'Lava-louças/imersão infiltram na base LED, corroendo pilhas e soltando vedações',
        },
        {
          aspect: 'Durabilidade contra Quedas',
          item1Value: 'Amassa sem quebrar nem liberar peças internas; anos de vida útil',
          item2Value: 'Base plástica rígida trinca em pisos frios expondo as pilhas',
        },
        {
          aspect: 'Retenção Térmica e Bebidas',
          item1Value: 'Parede dupla a vácuo segura frio/quente com água, café e sucos ácidos',
          item2Value: 'Plástico fino sem isolamento, restrito normalmente a bebidas frias',
        },
      ],
      item1Pros: [
        'Elimina integralmente ingestão e queimaduras cáusticas por pilhas-botão.',
        'Inox 18/8 (304) inerte para água, cítricos, chá e café.',
        'Suporta quedas amassando sem estilhaçar.',
        'Zero lixo eletrônico e corpo metálico reciclável.',
      ],
      item2Pros: [
        'Efeito visual divertido para festas adultas estritamente supervisionadas.',
        'Corpo leve quando vazio em comparação ao aço a vácuo.',
      ],
      useCases: [
        'Para escola, casa e qualquer ambiente com crianças pequenas, adote copos de inox 304 sem baterias ou vidro temperado.',
        'Confira copos sazonais contra o recall CPSC #26-331 (BUILT LUUM 16 e 18 oz: Festive Forest, Merry Glow, Let It Snow, Winter Bloom, Merry Magic, Jolly Journey, Heart N Stars, USA, Stars, Flag, Windmill e Blue Fireworks).',
        'Caso um copo LED seja mantido só para adultos, exija rótulo UL 4200A, parafuso travado e limpeza apenas com pano úmido.',
      ],
      safetyNotes: [
        'Pilha-botão engolida reage com saliva queimando o esôfago em até 2 horas: procure emergência imediatamente (EUA: 1-800-498-8666).',
        'NÃO doe, revenda nem descarte copos BUILT LUUM afetados no lixo comum; retire e recicle as pilhas corretamente e solicite reembolso.',
        'Em copos inox, ventile tampas com líquidos quentes e higienize borrachas e canudos contra mofo.',
      ],
      faqs: [
        {
          question: 'Quais copos fazem parte do recall CPSC #26-331?',
          answer: 'Publicado em 19 mar 2026, o recall #26-331 abrange ~75,700 copos plásticos com LED BUILT LUUM de 16 e 18 oz (Lifetime Brands) vendidos entre out. 2024 e dez. 2025 ($10–$15) em 12 estampas sazonais.',
        },
        {
          question: 'O que a Lei de Reese (16 CFR Part 1263) determina?',
          answer: 'Implementando a Lei de Reese (P.L. 117-171), 16 CFR Part 1263 adota ANSI/UL 4200A: compartimento travado por ferramenta ou dois movimentos simultâneos, testes de queda/impacto/esmagamento e alertas claros.',
        },
        {
          question: 'Copos de inox 304 podem ir à lava-louças?',
          answer: 'O corpo metálico nu tolera lava-louças, mas versões pintadas devem ser lavadas à mão, sempre removendo juntas de silicone e canudos para evitar mofo.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Aço Inox 18/8 (304) a Vácuo vs. Plástico com LED e Pilhas-Botão',
          threshold: 'CPSC #26-331: ~75,700 Unidades BUILT LUUM | 16 CFR 1263 / UL 4200A',
          details: 'O inox sem baterias elimina risco de ingestão cáustica; bases LED trincadas expõem pilhas e oxidam na lavagem.',
        },
        safetyStandard: {
          organization: 'US CPSC / UL / Congresso EUA',
          standard: 'Recall CPSC #26-331 (19 mar 2026), Lei de Reese (P.L. 117-171), 16 CFR Part 1263 e ANSI/UL 4200A',
          citation: 'Define travas seguras para pilhas-botão, testes mecânicos, rotulagem obrigatória e descarte seguro.',
        },
        applianceSpecs: {
          parameter: 'Segurança de Copos Infantis e Familiares',
          guideline: 'Interrompa o uso dos copos BUILT LUUM afetados, recicle as pilhas à parte e substitua por inox 304 sem baterias.',
        },
      },
      relatedComparisons: [
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'stainless-steel-thermos-vs-glass-lunch-container',
        'glass-vs-tritan-water-bottle',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/baby-bottle-safety-checker/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'solid-hardwood-utensils-vs-black-nylon-utensils-paa',
      category: 'container-material',
      item1: 'Utensílios de Madeira Maciça Peça Única (Bordo/Cerejeira/Oliveira)',
      item2: 'Utensílios de Nylon (PA66) Preto ou Colorido',
      winner: 'item1',
      verdict:
        'Para panelas antiaderentes, sopas e refogados quentes, utensílios de madeira maciça de peça única são claramente mais seguros que nylon (PA6/PA66) preto ou sem certificação. Alertas europeus RASFF — incluindo #2026.4172 (12 mai 2026: Bélgica notificou utensílios chineses via França) e #2026.10256 (nov. 2026: migração de MDA) — mostram poliamidas baratas liberando aminas aromáticas primárias (PAA) carcinogênicas. O Reg. (UE) 10/2011 (alterado por 2020/1245) limita cada PAA REACH a 0.002 mg/kg e a soma restante a 0.01 mg/kg, enquanto o Reg. (UE) 284/2011 exige laudos laboratoriais para China/HK. A madeira maciça não contém PAA nem derrete.',
      table: [
        {
          aspect: 'Risco de Aminas Aromáticas Primárias (PAA)',
          item1Value: 'ZERO PAA, corantes azo ou monômeros de poliamida (madeira maciça natural)',
          item2Value: 'Alertas RASFF (#2026.4172, #2026.10256) vs. UE 10/2011 (0.002 mg/kg indiv. / 0.01 mg/kg soma)',
        },
        {
          aspect: 'Resistência ao Calor e Bordas',
          item1Value: 'Carboniza devagar sem derreter nem soltar gotas plásticas em molhos quentes',
          item2Value: 'Amolece/funde em ~175–220 °C (PA6) ou ~260 °C (PA66) liberando oligômeros',
        },
        {
          aspect: 'Plástico Preto Reciclado e Retardantes',
          item1Value: 'Não aplicável: zero pigmentos sintéticos ou eletrônicos reciclados',
          item2Value: 'Nylon preto reciclado sem laudo pode carregar retardantes bromados',
        },
        {
          aspect: 'Proteção de Panelas Antiaderentes',
          item1Value: 'Bordas suaves para PTFE e cerâmica sem riscar',
          item2Value: 'Bom quando novo, mas pontas derretidas riscam e soltam farpas plásticas',
        },
        {
          aspect: 'Limpeza e Conservação',
          item1Value: 'Lavar à mão, secar em pé e hidratar com óleo mineral (NÃO deixar de molho)',
          item2Value: 'Vai à lava-louças inicialmente, mas calor alcalino acelera hidrólise e desgaste',
        },
      ],
      item1Pros: [
        'Livre de PAA, monômeros sintéticos, corantes azo e aditivos reciclados.',
        'Não derrete nem transfere plástico queimado para a comida.',
        'Gentil com antiaderente cerâmico, PTFE e ferro fundido.',
        'Longa durabilidade quando seco em pé e tratado com óleo mineral USP.',
      ],
      item2Pros: [
        'Perfil fino que desliza bem sob ovos e filés delicados.',
        'Suporta cesto superior da lava-louças melhor que madeira sem selo.',
        'Baixo preço inicial e fácil reposição.',
      ],
      useCases: [
        'Prefira colheres e espátulas maciças de bordo, faia, cerejeira ou oliveira em molhos ácidos e panelas antiaderentes.',
        'Use espátulas de inox 304 em panelas de aço inox, ferro fundido ou aço carbono.',
        'Para flexibilidade em antiaderentes, escolha silicone 100% curado em platina (FDA 21 CFR § 177.2600 / BfR XV).',
      ],
      safetyNotes: [
        'Descarte nylon deformado, derretido, com bolhas ou riscos fundos: o calor eleva a migração de PAA e monômeros.',
        'Jamais deixe madeira de molho nem no ciclo quente de secagem da lava-louças; descarte se rachar profundamente.',
        'Diferencie peça maciça única de bambu laminado colado com adesivos.',
      ],
      faqs: [
        {
          question: 'Por que espátulas pretas de nylon geram alertas EU RASFF?',
          answer: 'Poliamidas de baixa qualidade podem conter impurezas de monômeros ou corantes azo que se hidrolisam em PAA carcinogênicas em líquidos quentes/ácidos (ex.: RASFF #2026.4172 e #2026.10256).',
        },
        {
          question: 'Quais são os limites legais de PAA na UE?',
          answer: 'Sob o Reg. (UE) 10/2011 (e 2020/1245), cada PAA listada no REACH Anexo XVII Entrada 43 tem limite de 0.002 mg/kg e as demais somam no máximo 0.01 mg/kg. O Reg. (UE) 284/2011 exige laudos laboratoriais para cargas da China/HK.',
        },
        {
          question: 'Colheres de pau são higiênicas sem lava-louças?',
          answer: 'Sim. Madeiras densas (bordo, cerejeira, faia, oliveira) secam rápido e desidratam bactérias superficiais após lavagem imediata com água morna e sabão.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Madeira Maciça Peça Única vs. Utensílios de Poliamida (Nylon PA6/PA66)',
          threshold: 'UE 10/2011 + 2020/1245: ≤0.002 mg/kg PAA REACH / ≤0.01 mg/kg Soma | Fusão: ~175–260 °C',
          details: 'Madeira evita PAA e derretimento; RASFF #2026.4172 e #2026.10256 registram falhas recorrentes em nylon não certificado.',
        },
        safetyStandard: {
          organization: 'EU RASFF / Comissão Europeia',
          standard: 'Reg. (UE) 10/2011, (UE) 2020/1245, Reg. (UE) 284/2011 e RASFF #2026.4172 / #2026.10256',
          citation: 'Exige laudos na importação de poliamida da China/HK e limita rigorosamente a migração de PAA.',
        },
        applianceSpecs: {
          parameter: 'Regra de Substituição de Utensílios',
          guideline: 'Descarte nylon derretido ou sem laudo; use madeira maciça ou silicone platina BfR XV em antiaderentes e inox 304 em metal.',
        },
      },
      relatedComparisons: [
        'nylon-slotted-turner-vs-stainless-steel-turner',
        'nylon-vs-platinum-silicone-cooking-utensils',
        'hardwood-wooden-spoon-vs-bamboo-spoon',
        'wooden-spoon-vs-silicone-spatula',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/wooden-utensil-biofilm-modeler/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'Garrafa de Alumínio com Revestimento Interno',
      item2: 'Garrafa de Aço Inox 18/8 (304) Sem Revestimento',
      winner: 'item2',
      verdict:
        'Garrafas sem revestimento em aço inox 18/8 (304) ou 316L superam garrafas de alumínio revestido em estabilidade química, resistência a amassados e bebidas ácidas. Como o alumínio nu sofre corrosão com cítricos e isotônicos, essas garrafas dependem de um fino verniz epóxi/polimérico que microtrinca ao amassar — levando a alertas como EU RASFF #2026.4141 (12 mai 2026: Países Baixos flagraram migração excessiva de alumínio frente ao limite SRL de 5 mg/kg da CoE CM/Res(2020)9). O inox 304 passivado dispensa qualquer camada sintética.',
      table: [
        {
          aspect: 'Risco de Trinca no Revestimento',
          item1Value: 'Fino verniz epóxi/polimérico trinca com quedas ou calor, expondo alumínio nu',
          item2Value: 'ZERO revestimento plástico/epóxi: parede sólida em inox passivado (Cr₂O₃)',
        },
        {
          aspect: 'Migração de Alumínio e Limites',
          item1Value: 'Alerta RASFF #2026.4141 (mai 2026) vs. CoE CM/Res(2020)9 SRL 5 mg/kg e TWI EFSA 1 mg/kg/sem',
          item2Value: 'Sem parede de alumínio; atende EDQM CM/Res(2020)9 (Cr(III) 1.0, Ni 0.14 mg/kg)',
        },
        {
          aspect: 'Exposição a BPA / Epóxi',
          item1Value: 'Vernizes antigos traziam risco de BPA/BADGE; Reg. (UE) 2024/3190 restringe BPA em revestimentos',
          item2Value: 'Sem forro: zero BPA, BPS ou descascamento sintético',
        },
        {
          aspect: 'Bebidas Ácidas (Limão, Chá, Isotônicos)',
          item1Value: 'Alumínio exposto dissolve em pH < 4.5 causando gosto metálico',
          item2Value: 'Excelente estabilidade ácida para limão, chás, café e eletrólitos',
        },
        {
          aspect: 'Impacto e Limpeza',
          item1Value: 'Amassa fácil e trinca o forro; detergentes alcalinos degradam o verniz',
          item2Value: 'Alta resistência a quedas e fácil higienização sem camada frágil',
        },
      ],
      item1Pros: [
        'Um pouco mais leve vazia que garrafas simples de aço inox.',
        'Custo de fabricação inferior ao aço parede dupla a vácuo.',
      ],
      item2Pros: [
        'Zero revestimento interno para riscar, descascar ou liberar bisfenóis.',
        'Elimina risco de migração de alumínio com quedas ou bebidas ácidas.',
        'Durabilidade longa com bebidas quentes ou frias.',
        'Boca larga facilita escovação e inspeção das juntas.',
      ],
      useCases: [
        'Escolha inox 18/8 (304) ou 316L sem forro (ou vidro borossilicato com capa) para uso diário, escola e academia.',
        'Se usar alumínio leve apenas para água fria, inspecione por dentro com lanterna e descarte ao notar amassados ou gosto metálico.',
        'Evite esponjas abrasivas internas e troque borrachas manchadas por mofo.',
      ],
      safetyNotes: [
        'A EFSA fixa Ingestão Semanal Tolerável (TWI) de 1 mg de alumínio/kg de peso/semana; crianças atingem esse limite mais rápido com garrafas danificadas.',
        'Garrafas inox de parede simples conduzem calor: evite líquidos ferventes sem capa e nunca congele cheias.',
        'Pessoas com alergia severa a níquel podem preferir vidro borossilicato ou titânio para ácidos.',
      ],
      faqs: [
        {
          question: 'Por que houve o alerta EU RASFF #2026.4141?',
          answer: 'Em 12 mai 2026, a Holanda emitiu o alerta RASFF #2026.4141 por migração excessiva de alumínio de uma garrafa da China acima do limite de referência de 5 mg/kg (SRL) do Conselho da Europa CM/Res(2020)9.',
        },
        {
          question: 'Amassado em garrafa de alumínio é perigoso?',
          answer: 'Sim: o alumínio macio dobra e pode microtrincar o revestimento rígido interno, expondo a bebida ao metal e elevando a migração de alumínio.',
        },
        {
          question: 'Garrafa de inox tem plástico por dentro?',
          answer: 'Não. Modelos de inox 18/8 (304) e 316L dependem apenas da película natural passiva de óxido de cromo, sem epóxi ou BPA.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Alumínio Macio Revestido vs. Aço Inox 18/8 (304) Sem Revestimento',
          threshold: 'CoE CM/Res(2020)9 Al SRL: 5 mg/kg | TWI EFSA: 1 mg/kg/sem | Ni SRL: 0.14 mg/kg',
          details: 'Amassados trincam o forro de alumínio liberando metal (RASFF #2026.4141); inox 304/316L sem forro elimina falhas de revestimento.',
        },
        safetyStandard: {
          organization: 'EU RASFF / CoE EDQM / EFSA',
          standard: 'RASFF #2026.4141 (12 mai 2026), CoE CM/Res(2020)9 (2ª ed. 2024) e Reg. (UE) 2024/3190',
          citation: 'Estabelece limites de liberação metálica e proíbe BPA em novos revestimentos epóxi/plásticos.',
        },
        applianceSpecs: {
          parameter: 'Regra de Seleção e Auditoria de Garrafas',
          guideline: 'Descarte garrafas de alumínio amassadas, descascando ou com sabor metálico; prefira inox 304/316L sem forro ou vidro borossilicato.',
        },
      },
      relatedComparisons: [
        'copper-water-bottle-vs-stainless-steel-water-bottle',
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'hard-anodized-vs-bare-aluminum-cookware',
        'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/product-recalls-scanner/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      category: 'appliance-safety',
      item1: 'Coifa Residencial Depuradora de Carvão Sem Duto',
      item2: 'Coifa Comercial Sem Duto UL 710B Multi-Estágio ESP',
      winner: 'depends',
      verdict:
        'Uma coifa residencial depuradora com carvão e uma coifa comercial ANSI/UL 710B ESP pertencem a classes de risco totalmente diferentes — e nenhuma substitui exaustão externa sobre gás. Mantas residenciais de carvão reduzem odores levemente (~10%–25%), deixam passar PM2.5/umidade e oferecem 0% de remoção externa de NO₂, CO ou benzeno (excedendo facilmente a meta OMS de 25 µg/m³ em 24 h). Já coifas comerciais UL 710B integram defletores UL 1046, ESP de 2 estágios, HEPA, MnO₂ e supressão UL 300 (≤5.0 mg/m³ EPA 202), mas somente para aparelhos ELÉTRICOS sob NFPA 96 Cap. 14 e AHJ.',
      table: [
        {
          aspect: 'Estágios de Filtragem e Fumaça Fina',
          item1Value: 'Tela de alumínio + manta fina de carvão; baixa retenção de PM2.5 e saturação rápida',
          item2Value: 'Defletores UL 1046 + ESP 2 estágios (0.05–2.5 µm) + MERV/HEPA + MnO₂/carvão (≤5.0 mg/m³ EPA 202)',
        },
        {
          aspect: 'Certificações de Incêndio e Código',
          item1Value: 'Homologação doméstica básica (sem UL 710B, sem UL 300 nem intertravamento)',
          item2Value: 'ANSI/UL 710B + NFPA 96 Cap. 14 + UL 1046 + UL 300 + bloqueios + aprovação AHJ',
        },
        {
          aspect: 'NO₂, CO e Benzeno de Fogão a Gás',
          item1Value: '0% de exaustão externa; supera facilmente OMS 25 µg/m³ (24 h) e EPA 100 ppb (1 h)',
          item2Value: 'PROIBIDA sobre gás ou lenha; somente equipamentos elétricos certificados',
        },
        {
          aspect: 'Ozônio e Manutenção',
          item1Value: 'Zero ozônio; troca simples do refil de carvão a cada 3–6 meses',
          item2Value: 'Exige lavagem/secagem de células ESP, bloqueio HV e controle MnO₂ (OSHA 0.10 / ACGIH 0.05 ppm O₃)',
        },
        {
          aspect: 'Calor, Vapor e Umidade',
          item1Value: 'Devolve 100% do calor e vapor ao ambiente favorecendo condensação e mofo',
          item2Value: 'Devolve calor sensível e vapor ao salão; exige HVAC dedicado',
        },
      ],
      item1Pros: [
        'Baixo custo e instalação simples em apartamentos sem duto externo.',
        'Alívio moderado de odores em cozimento elétrico leve.',
        'Dispensa manutenção HV ou contratos comerciais UL 300.',
      ],
      item2Pros: [
        'Certificação EPA Método 202 (≤5.0 mg/m³) para fumaça gordurosa elétrica.',
        'Supressão automática UL 300 e corte de energia em falha de filtro/fluxo.',
        'Viabiliza cozinhas elétricas comerciais em imóveis sem duto de teto.',
      ],
      useCases: [
        'Em apartamentos sem saída externa, combine cooktop elétrico/indução com janela aberta ao selar, desengordure telas mensalmente e troque o carvão a cada 3–6 meses.',
        'Nunca instale depurador doméstico em cafeterias ou food trucks: é reprovado na hora pela NFPA 96 e IMC.',
        'Com queimadores a gás, priorize exaustão dutada ao exterior (ASHRAE 62.2 ≥100 CFM; comercial Tipo I + MUA ≥80%).',
      ],
      safetyNotes: [
        'Mantas de carvão encharcadas de gordura perdem ação e tornam-se combustível sobre chamas altas.',
        'Mesmo coifas UL 710B não retiram CO, NO₂ nem umidade: mantenha HVAC de diluição e alarmes de CO.',
        'EPA Método 202 ≤5.0 mg/m³ controla apenas vapor de gordura, não todo COV ou carga térmica.',
      ],
      faqs: [
        {
          question: 'Depurador doméstico com carvão remove NO₂ e benzeno do gás?',
          answer: 'Não. Mantas finas de carvão capturam pouquíssimo NO₂/benzeno e não expulsam gases para fora. Apenas coifas dutadas ao exterior reduzem esses poluentes com eficácia.',
        },
        {
          question: 'Coifa ESP UL 710B é legal sobre fogão comercial a gás?',
          answer: 'Não. NFPA 96 Cap. 14 e IMC restringem UL 710B exclusivamente a equipamentos elétricos aprovados, pois CO e NO₂ atravessam a filtragem.',
        },
        {
          question: 'Quando trocar o filtro de carvão doméstico?',
          answer: 'A cada 3 a 6 meses dependendo do uso. Carvão ativado não pode ser lavado — apenas as telas metálicas são desengorduradas.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Depurador Doméstico de Carvão vs. Coifa Comercial UL 710B ESP',
          threshold: 'UL 710B: ≤5.0 mg/m³ (EPA 202) | OMS NO₂: 25 µg/m³ (24 h) | ASHRAE 62.2: ≥100 CFM',
          details: 'Carvão doméstico atenua apenas odores; UL 710B ESP captura aerossóis gordurosos somente em cocção elétrica comercial com UL 300.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OMS / ASHRAE',
          standard: 'NFPA 96 Cap. 14, ANSI/UL 710B, EPA Método 202, UL 300, ASHRAE 62.2 e OMS 2021 AQG',
          citation: 'Compara recirculação doméstica com abatimento elétrico comercial certificado e duto externo para gás.',
        },
        applianceSpecs: {
          parameter: 'Conformidade de Coifas Sem Duto',
          guideline: 'Use exaustão externa em todo fogão a gás; nunca substitua coifas comerciais UL 710B/Tipo I por depuradores domésticos.',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'esp-ventless-hood-vs-catalytic-ventless-hood',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
  ],
  'zh-cn': [
    {
      slug: 'esp-ventless-hood-vs-catalytic-ventless-hood',
      category: 'appliance-safety',
      item1: '商用两段式静电除尘（ESP）无管道油烟罩',
      item2: '商用催化氧化 + 多级滤材无管道油烟罩',
      winner: 'depends',
      verdict:
        '两种 ANSI/UL 710B 无管道架构均可在符合 NFPA 96 第 14 章（2021/2024 版；旧版第 13 章）及地方 AHJ 书面批准前提下，使获批电加热商用设备达到 EPA Method 202 油烟冷凝物 ≤5.0 mg/m³（500 CFM）要求，但安全风险和维护模式明显不同。两段式 ESP 利用可水洗铝极板高效捕集 0.05–2.5 µm 细烟雾、耗材成本较低，但钨丝电晕线结焦会激增臭氧并带来拉弧起火风险，必须按期清洗并更换 MnO₂ 分解床（OSHA 0.10 ppm 8h PEL / NIOSH 0.10 ppm 天花板 / ACGIH 0.05 ppm 重体力 TLV）。催化 + HEPA/活性炭系统无高压臭氧和电弧风险，但一次性滤材年耗材费用更高。两者均严禁用于燃气或柴火炉具。',
      table: [
        {
          aspect: '油脂与细颗粒捕集机理',
          item1Value: 'UL 1046 挡板 + +10–14 kV 直流电离与 +5–7 kV 集尘极板（Deutsch-Anderson η = 1 − exp(−w·A/Q)）',
          item2Value: '不锈钢挡板 + 加热催化氧化芯 + 一次性 MERV/HEPA 与活性炭滤级',
        },
        {
          aspect: 'EPA Method 202 与法规',
          item1Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + NFPA 96 第14章联锁 + AHJ 批准',
          item2Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM + NFPA 96 第14章 + 仅限认证电加热设备',
        },
        {
          aspect: '臭氧排放与高压拉弧风险',
          item1Value: '电晕产生臭氧；须配 MnO₂ 催化床以满足 OSHA 0.10 / NIOSH 0.10 C / ACGIH 0.05 ppm；油污极板易拉弧',
          item2Value: '零高压电晕臭氧排放，无高压静电拉弧点火源',
        },
        {
          aspect: '耗材成本与人工维护',
          item1Value: '耗材低（双仓 240–380 sq ft 可洗极板），但须严格执行浸泡清洗与彻底烘干',
          item2Value: '免洗快换省人工，但 HEPA/活性炭/催化芯年度更换费用显著更高',
        },
        {
          aspect: '燃气/明火适用性',
          item1Value: '严禁用于燃气、木柴或炭火——无法捕集 CO 或 NO₂',
          item2Value: '严禁用于燃气、木柴或炭火——仅限获批电热设备',
        },
      ],
      item1Pros: [
        '对 0.05–2.5 µm 亚微米油烟持续捕集率高且风阻较低。',
        '可水洗铝极板大幅减少高频餐饮店的一次性滤材垃圾与采购成本。',
        '适合电扒炉、电炸炉和帕尼尼压烤机等持续产烟工位。',
        '高压电源模块可检测短路或故障并触发设备联锁断电。',
      ],
      item2Pros: [
        '零电晕臭氧产生，彻底规避小型档口呼吸区 O₃ 超标隐患。',
        '无高压丝极和极板，不会因积油发生静电拉弧起火。',
        '配合新鲜活性炭，热催化氧化对异味控制更稳定。',
        '无需水洗极板，配合压差报警和停机联锁更易管理员工操作。',
      ],
      useCases: [
        '有专业夜班清洗团队的电动幽灵厨房或咖啡轻食店，适合配备备用极板的双仓 ESP 并记录 MnO₂ 寿命。',
        '机场档口、酒店水吧及便利店等人手紧张场景，优先考虑免洗催化滤材罩以降低维护失误风险。',
        '选购前务必核实炉具为纯电驱动、列入 UL 710B 认证清单、具备风量/滤网联锁并取得 AHJ 书面许可。',
      ],
      safetyNotes: [
        '油污电晕丝会发生 Peek 击穿飙升臭氧；须定期更换 MnO₂ 催化床，将室内臭氧压低至 OSHA 0.10 ppm、NIOSH 0.10 ppm 天花板及 ACGIH 0.05 ppm（重体力）以下。',
        '极板清洗后未彻底晾干严禁通电，残留水分会击穿绝缘并引发机内打火。',
        '两种系统都会把显热和水汽排回室内，仍须配置独立空调和新风稀释以防闷热霉变。',
      ],
      faqs: [
        {
          question: 'ESP 无管道油烟罩会产生危险臭氧吗？',
          answer: '两段式 ESP 高压电晕线会生成少量臭氧。合规 UL 710B 系统会搭配二氧化锰（MnO₂）催化床将臭氧控制在 OSHA 0.10 ppm（8h）、NIOSH 0.10 ppm 天花板及 ACGIH 0.05 ppm（重体力）以内。',
        },
        {
          question: 'NFPA 96 第几章规范商用无管道油烟罩？',
          answer: '在 2021 与 2024 版 NFPA 96 中，再循环无管道系统由第 14 章（2014 版为第 13 章）规范，强制要求 UL 710B、自动灭火、风量联锁与 AHJ 批准。',
        },
        {
          question: 'ESP 或催化无管道罩能装在燃气灶上方吗？',
          answer: '不能。两者均无法去除一氧化碳（CO）与二氧化氮（NO₂），规范仅限电加热获批设备使用 UL 710B 无管道罩。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '两段式 +10–14 kV ESP 极板 vs. 加热催化 + MERV/HEPA/活性炭',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ | O₃: OSHA 0.10 / NIOSH 0.10 C / ACGIH 0.05 ppm（重）',
          details: 'ESP 借助 240–380 sq ft 可洗极板捕集 0.05–2.5 µm 烟滴但须管控 MnO₂ 臭氧；催化滤材规避臭氧与拉弧但耗材更贵。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OSHA / NIOSH / ACGIH',
          standard: 'NFPA 96 第14章（2021/2024）、ANSI/UL 710B、UL 1046、UL 300 与 EPA Method 202',
          citation: '规定电热无管道油脂捕集、安全联锁、自动灭火及职业臭氧接触限值。',
        },
        applianceSpecs: {
          parameter: '商用无管道过滤选型与运维',
          guideline: '确认 AHJ 书面许可及 UL 710B 电热清单；按期清洗烘干 ESP 极板、记录 MnO₂ 寿命并响应滤网报警停机。',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      ],
      relatedItems: [
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-conveyor-pizza-oven-modeler/',
      ],
    },
    {
      slug: 'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
      category: 'container-material',
      item1: '无电池 18/8 (304) 不锈钢双层保温杯',
      item2: '带纽扣电池 LED 发光塑料杯',
      winner: 'item1',
      verdict:
        '无电池 18/8 (304) 不锈钢保温杯对日常和儿童饮水明显更安全。发光塑料杯将纽扣电池装在杯底，跌落开裂后极易暴露电池——美国 CPSC 召回 #26-331（2026年3月19日：约 75,700 个 Lifetime Brands BUILT LUUM 16/18 oz 发光塑料杯，2024年10月—2025年12月售出）正是因其致命的误吞与化学灼伤风险。即便未召回产品也须满足《里斯法案》（16 CFR Part 1263 / ANSI/UL 4200A）。304 不锈钢彻底杜绝电池误吞、进水腐蚀和塑料开裂。',
      table: [
        {
          aspect: '纽扣电池误吞与灼伤风险',
          item1Value: '零电池、零电子模块，彻底消除误吞与食管碱灼伤隐患',
          item2Value: '跌落开裂高风险；CPSC #26-331（约 75,700 个 BUILT LUUM）暴露纽扣电池',
        },
        {
          aspect: '美国强制安全法规',
          item1Value: '常规食品接触金属合规（钝化 304/316L 不锈钢）',
          item2Value: '《里斯法案》（P.L. 117-171）/ 16 CFR Part 1263（ANSI/UL 4200A）：工具或双动作开启+跌落/挤压测试',
        },
        {
          aspect: '清洗与防水耐久性',
          item1Value: '内胆可彻底水洗，喷塑外壳建议手洗（无电路腐蚀）',
          item2Value: '洗碗机或浸泡会渗透杯底 LED 密封圈导致电池腐蚀松脱',
        },
        {
          aspect: '抗跌落与使用寿命',
          item1Value: '跌落仅凹陷不碎裂，使用寿命可达数十年',
          item2Value: '硬质塑料底座落于瓷砖易碎裂并弹出电池',
        },
        {
          aspect: '保温与酸碱饮品适应性',
          item1Value: '双层真空长效保冷保温，兼容水、咖啡及柑橘饮品',
          item2Value: '单层塑料易结露且通常仅限冷饮',
        },
      ],
      item1Pros: [
        '从源头杜绝纽扣电池误吞、窒息与强碱食管灼伤危险。',
        '304 不锈钢耐水、柠檬汁、茶与热饮，不易变形变味。',
        '耐摔耐碰不碎裂，日常通勤和校园使用更稳妥。',
        '无电子废弃物，金属杯体可长期回收利用。',
      ],
      item2Pros: [
        '在成人严密看护的节日派对中具有短暂发光装饰效果。',
        '空杯重量较真空不锈钢杯略轻。',
      ],
      useCases: [
        '日常家庭、学校及有 6 岁以下儿童的环境，请选用无电池 304 不锈钢杯或钢化玻璃杯。',
        '对照 CPSC #26-331 排查节日杯（BUILT LUUM 16/18 oz：Festive Forest、Merry Glow、Let It Snow、Winter Bloom、Merry Magic、Jolly Journey、Heart N Stars、USA、Stars、Flag、Windmill 及 Blue Fireworks）。',
        '如成人保留派对发光杯，须确认 UL 4200A 警示标签、螺丝锁紧电池仓且禁止整杯浸泡。',
      ],
      safetyNotes: [
        '儿童一旦误吞纽扣电池，唾液会在短短 2 小时内造成致命食管化学灼伤——须立即送医急诊（美国热线：1-800-498-8666）。',
        '切勿转赠、转售或将召回杯直接丢入儿童可接触的垃圾桶；应拆出电池按有害垃圾回收并申请退款。',
        '普通不锈钢保温杯盛装热饮时需注意开盖泄压，并定期刷洗硅胶圈和吸管以防霉菌。',
      ],
      faqs: [
        {
          question: 'CPSC 召回 #26-331 涵盖哪些杯子？',
          answer: '2026年3月19日公布的 #26-331 召回约 75,700 个 Lifetime Brands BUILT LUUM 16 oz 和 18 oz 发光塑料吸管杯（2024年10月—2025年12月售价 $10–$15，共 12 款节日印花）。跌落易裂开底座并暴露纽扣电池。',
        },
        {
          question: '《里斯法案》（16 CFR Part 1263）有哪些硬性要求？',
          answer: '落实《里斯法案》（P.L. 117-171）的 16 CFR Part 1263 引入 ANSI/UL 4200A，要求纽扣电池仓须用工具或两个独立同步动作开启，通过跌落/冲击/挤压测试并附带明显警示标签。',
        },
        {
          question: '304 不锈钢保温杯可以进洗碗机吗？',
          answer: '裸金属拉丝杯体可机洗，但喷塑外壳建议手洗，并取下硅胶密封圈和吸管单独清洗，既保护真空层又防发霉。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '真空 18/8 (304) 不锈钢杯 vs. LED 纽扣电池塑料杯',
          threshold: 'CPSC #26-331: ~75,700 个 BUILT LUUM | 16 CFR 1263 / UL 4200A 安全电池仓',
          details: '无电池不锈钢彻底移除误吞灼伤风险；开裂塑料 LED 底座易暴露电池并在清洗中腐蚀。',
        },
        safetyStandard: {
          organization: 'US CPSC / UL / 美国国会',
          standard: 'CPSC 召回 #26-331（2026-03-19）、《里斯法案》（P.L. 117-171）、16 CFR Part 1263 与 ANSI/UL 4200A',
          citation: '规定纽扣电池仓安全结构、滥用测试、警示标识及召回处理步骤。',
        },
        applianceSpecs: {
          parameter: '家庭饮水杯安全与召回处置准则',
          guideline: '立即停用受影响的 BUILT LUUM 杯，单独回收纽扣电池，有幼童家庭改用无电池 304 不锈钢杯。',
        },
      },
      relatedComparisons: [
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'stainless-steel-thermos-vs-glass-lunch-container',
        'glass-vs-tritan-water-bottle',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/baby-bottle-safety-checker/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'solid-hardwood-utensils-vs-black-nylon-utensils-paa',
      category: 'container-material',
      item1: '整块实木厨具（枫木/樱桃木/橄榄木）',
      item2: '黑色/彩色尼龙（PA66）烹饪铲勺',
      winner: 'item1',
      verdict:
        '用于不粘锅、炖汤和高温翻炒时，整块实木铲勺明显比未获认证的黑色或彩色尼龙（聚酰胺 PA6/PA66）更安全。欧盟 RASFF 多次通报——包括 #2026.4172（2026年5月12日：比利时通报经法国转运的中国产尼龙厨具）及 #2026.10256（2026年11月：MDA 迁移）——显示劣质尼龙会在热液中析出致癌性初级芳香胺（PAA）。欧盟法规 (EU) 10/2011（经 2020/1245 修订）要求单种 REACH 受限 PAA ≤0.002 mg/kg、其余 PAA 总量 ≤0.01 mg/kg；(EU) 284/2011 强制要求来自中国/香港的尼龙厨具随货提供检测报告。实木零 PAA 且不会熔化。',
      table: [
        {
          aspect: '初级芳香胺（PAA）迁移风险',
          item1Value: '零 PAA、零偶氮染料与聚酰胺单体（天然整块实木）',
          item2Value: 'RASFF 高频通报（#2026.4172、#2026.10256）对比 EU 10/2011（0.002 / 0.01 mg/kg）',
        },
        {
          aspect: '耐高温与锅边熔化表现',
          item1Value: '只会缓慢炭化，不会熔化滴落塑料进入热汤',
          item2Value: '约 175–220 °C（PA6）或 260 °C（PA66）即软化熔融并释放低聚物',
        },
        {
          aspect: '回收黑塑料与阻燃剂隐患',
          item1Value: '不适用——无合成色素或电子废塑料回收料',
          item2Value: '未验证的回收黑色尼龙可能混入溴化阻燃剂污染',
        },
        {
          aspect: '不粘涂层兼容性',
          item1Value: '平滑木缘呵护 PTFE 与陶瓷涂层不划伤',
          item2Value: '新品温和，但卷边熔化毛刺会刮花涂层并掉落碎屑',
        },
        {
          aspect: '清洁与保养',
          item1Value: '及时手洗、竖立晾干并偶涂食用级矿物油（勿浸泡或机洗）',
          item2Value: '短期耐洗碗机，但高温碱洗加速水解老化',
        },
      ],
      item1Pros: [
        '完全不含 PAA、合成单体、偶氮染料与回收电子塑料添加剂。',
        '高温碰触锅沿不会熔化变形或产生焦塑料味。',
        '保护陶瓷、PTFE 不粘锅和养锅铸铁表层。',
        '及时手洗晾干并涂抹食品级矿物油可耐用多年。',
      ],
      item2Pros: [
        '薄而挺括的铲头易插入嫩蛋或鱼排下方。',
        '短期比未上油木勺更耐洗碗机顶层冲洗。',
        '单价低廉、超市随处可见。',
      ],
      useCases: [
        '炒不粘锅、炖番茄酸性浓汤和日常搅拌优先选枫木、榉木、樱桃木或橄榄木整块实木铲勺。',
        '不锈钢锅、铸铁锅及熟铁锅可搭配 304 不锈钢薄铲。',
        '需要柔性耐热刮刀时，选经认证的 100% 铂金硫化硅胶（FDA 21 CFR § 177.2600 / 德国 BfR XV）而非无牌黑尼龙。',
      ],
      safetyNotes: [
        '凡尼龙铲勺出现卷边、熔头、起泡或深划痕应立即丢弃——热老化会显著推高 PAA 和单体溶出。',
        '实木厨具切忌泡水或进洗碗机高温烘干；出现深裂缝积垢时应打磨或更换。',
        '优先整块实木，区分于含胶粘剂的拼接层压竹制品。',
      ],
      faqs: [
        {
          question: '为什么黑色/彩色尼龙厨具频登欧盟 RASFF 通报？',
          answer: '劣质 PA6/PA66 可能残留单体杂质或偶氮染料，遇热酸/热水后水解出致癌初级芳香胺（PAA），如 RASFF #2026.4172（2026年5月）与 #2026.10256（2026年11月）。',
        },
        {
          question: '欧盟对尼龙厨具 PAA 的限量是多少？',
          answer: '依 (EU) 10/2011（经 2020/1245 修订），REACH 附录 XVII 第 43 项单种 PAA 不得超过 0.002 mg/kg，其余未列明 PAA 总量不超过 0.01 mg/kg；(EU) 284/2011 规定中国/香港进口货物须附声明及检测报告。',
        },
        {
          question: '不能进洗碗机的木勺卫生吗？',
          answer: '卫生。枫木、樱桃木、榉木、橄榄木等致密硬木在温热肥皂水及时刷净并竖立风干后，会自然令表面细菌失水失活。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '整块实木铲勺 vs. 聚酰胺（尼龙 PA6/PA66）厨具',
          threshold: 'EU 10/2011 + 2020/1245: 单种 REACH PAA ≤0.002 mg/kg / 总量 ≤0.01 mg/kg | 熔点: ~175–260 °C',
          details: '实木规避 PAA 迁移与熔融滴落；RASFF #2026.4172 与 #2026.10256 揭示未认证聚酰胺屡屡超标。',
        },
        safetyStandard: {
          organization: 'EU RASFF / 欧盟委员会',
          standard: '(EU) 10/2011、(EU) 2020/1245、(EU) 284/2011 与 RASFF #2026.4172 / #2026.10256',
          citation: '针对中国/香港尼龙厨具实施边境检测申报并设定严格 PAA 迁移限量。',
        },
        applianceSpecs: {
          parameter: '不粘锅及高温厨具替换指南',
          guideline: '立即淘汰熔边、起泡或无证黑尼龙铲勺；不粘锅用实木或 BfR XV 铂金硅胶，金属锅用 304 钢。',
        },
      },
      relatedComparisons: [
        'nylon-slotted-turner-vs-stainless-steel-turner',
        'nylon-vs-platinum-silicone-cooking-utensils',
        'hardwood-wooden-spoon-vs-bamboo-spoon',
        'wooden-spoon-vs-silicone-spatula',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/wooden-utensil-biofilm-modeler/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: '内涂层铝合金运动水壶',
      item2: '无涂层 18/8 (304) 不锈钢水杯',
      winner: 'item2',
      verdict:
        '无涂层 18/8 (304) 或 316L 不锈钢水杯在化学稳定性、抗磕碰和酸性饮品安全性上明显优于内涂层铝壶。由于裸铝易被柑橘汁与运动饮料腐蚀，铝壶必须依赖薄层环氧/高分子内壁涂层；一旦跌落凹陷，刚性涂层微裂即暴露铝基体——欧盟 RASFF #2026.4141（2026年5月12日：荷兰通报中国产饮水壶铝迁移超标，对标欧洲委员会 CM/Res(2020)9 限量 5 mg/kg SRL）。钝化 304/316L 不锈钢无需任何塑料或环氧内衬。',
      table: [
        {
          aspect: '内涂层剥落与微裂风险',
          item1Value: '薄层环氧/树脂内衬易因磕碰凹陷或热洗微裂，暴露裸铝',
          item2Value: '零塑料/环氧内衬：实体 Cr₂O₃ 钝化不锈钢内壁',
        },
        {
          aspect: '铝迁移与监管限值',
          item1Value: 'RASFF #2026.4141（2026年5月）对比 CoE CM/Res(2020)9 5 mg/kg 及 EFSA TWI 1 mg/kg 体重/周',
          item2Value: '无铝接触壁；符合 EDQM CM/Res(2020)9（Cr(III) 1.0、Ni 0.14 mg/kg）',
        },
        {
          aspect: 'BPA / 环氧风险',
          item1Value: '老式环氧内衬存在 BPA/BADGE 隐患；(EU) 2024/3190 已全面收紧 BPA 禁用',
          item2Value: '无内衬结构：零 BPA、BPS 或涂层碎屑剥落',
        },
        {
          aspect: '酸性饮品（柠檬、茶、电解质）',
          item1Value: '暴露铝遇 pH < 4.5 快速溶出并出现金属涩味',
          item2Value: '耐柠檬水、冰茶、咖啡与运动电解质腐蚀',
        },
        {
          aspect: '抗摔与清洗保养',
          item1Value: '壶壁较软易凹裂涂层；碱性洗碗剂易损伤内衬',
          item2Value: '强度高耐磕碰，无娇贵内衬更易清洁',
        },
      ],
      item1Pros: [
        '空壶重量略轻于同容积单层不锈钢水壶，常见于轻量化徒步。',
        '制造成本通常低于双层真空不锈钢杯。',
      ],
      item2Pros: [
        '零环氧或塑料内壁，不会划伤、起皮或析出双酚类物质。',
        '杜绝磕碰或酸性饮料引发的铝溶出风险。',
        '兼顾冰水、热茶、咖啡及电解质饮料，寿命长久。',
        '大口径便于长柄杯刷清洗与密封圈检查。',
      ],
      useCases: [
        '日常饮水、学生水杯、健身电解质和柠檬水建议首选无涂层 304/316L 不锈钢或高硼硅玻璃水杯。',
        '现有轻量化铝壶若仅装常温白水，请用手电照查内壁：一旦出现凹陷、起泡或金属味立即停用。',
        '勿用钢丝球刷洗内壁，发现硅胶垫圈顽固发黑应及时更换。',
      ],
      safetyNotes: [
        'EFSA 设定铝每周耐受摄入量（TWI）为 1 mg/kg 体重/周；儿童若使用受损铝壶装酸性饮料更易触及上限。',
        '单层不锈钢导热快，盛沸水须加隔热套，且严禁装满后冷冻（结冰膨胀会撑裂焊缝）。',
        '重度镍过敏人群饮用酸性饮品时可选高硼硅玻璃或钛杯。',
      ],
      faqs: [
        {
          question: '欧盟 RASFF #2026.4141 为何通报饮水壶铝超标？',
          answer: '2026年5月12日，荷兰监控通报中国产饮水壶铝迁移过量（RASFF #2026.4141），超出欧洲委员会 CM/Res(2020)9 规定的 5 mg/kg 特定释放限值（SRL）。',
        },
        {
          question: '铝水壶磕瘪了还能继续喝吗？',
          answer: '不建议。软铝形变可能使内部薄硬涂层产生微裂纹甚至剥落，令液体直接接触裸铝并加速铝离子溶出。',
        },
        {
          question: '不锈钢水杯里面有塑料涂层吗？',
          answer: '没有。优质 18/8 (304) 与 316L 不锈钢水杯依赖金属表面天然致密氧化铬钝化膜防锈，无需任何环氧或 BPA 内衬。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '内涂层软铝水壶 vs. 无涂层钝化 18/8 (304) 不锈钢杯',
          threshold: 'CoE CM/Res(2020)9 铝 SRL: 5 mg/kg | EFSA TWI: 1 mg/kg 体重/周 | 镍 SRL: 0.14 mg/kg',
          details: '凹陷会撕裂铝壶薄内衬引发酸溶出（RASFF #2026.4141）；无内衬 304/316L 彻底消除涂层失效。',
        },
        safetyStandard: {
          organization: 'EU RASFF / CoE EDQM / EFSA',
          standard: 'RASFF #2026.4141（2026-05-12）、CoE CM/Res(2020)9（2024 第2版）与 (EU) 2024/3190',
          citation: '制定食品接触金属释放限值，并禁限食品接触环氧/塑料新涂层中的 BPA。',
        },
        applianceSpecs: {
          parameter: '环保水杯安全选购与自查',
          guideline: '立即淘汰凹陷、脱皮或带金属味的铝水壶；选用无内衬 304/316L 不锈钢或高硼硅玻璃。',
        },
      },
      relatedComparisons: [
        'copper-water-bottle-vs-stainless-steel-water-bottle',
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'hard-anodized-vs-bare-aluminum-cookware',
        'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/product-recalls-scanner/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      category: 'appliance-safety',
      item1: '家用无管道活性炭内循环油烟机',
      item2: '商用 UL 710B 多级 ESP 无管道油烟罩',
      winner: 'depends',
      verdict:
        '家用活性炭内循环油烟机与商用 ANSI/UL 710B 多级 ESP 无管道油烟罩属于完全不同的安全等级——且两者都不能替代燃气灶的室外直排烟道。家用薄炭棉只能轻微吸附异味（~10%–25%），对细颗粒 PM2.5 与水汽截留极弱，对 NO₂、CO 和苯的室外排出率为 0%（易远超 WHO 24h NO₂ 25 µg/m³ 标准）。商用 UL 710B ESP 则集成了 UL 1046 挡板、两段 ESP、HEPA、MnO₂ 与 UL 300 自动灭火（EPA 202 ≤5.0 mg/m³），但严格限定于获批纯电商用炉具及 AHJ 审批。',
      table: [
        {
          aspect: '过滤分级与细油烟捕集',
          item1Value: '铝网 + 薄活性炭棉；PM2.5 捕集弱且油脂极快饱和',
          item2Value: 'UL 1046 挡板 + 两段 ESP（0.05–2.5 µm）+ MERV/HEPA + MnO₂/活性炭（≤5.0 mg/m³）',
        },
        {
          aspect: '消防与规范认证',
          item1Value: '仅家用电器认证（无 UL 710B、无 UL 300 自动灭火与风量联锁）',
          item2Value: 'ANSI/UL 710B + NFPA 96 第14章 + UL 1046 + UL 300 灭火 + 故障停机联锁 + AHJ 批准',
        },
        {
          aspect: '燃气 NO₂、CO 与苯控制',
          item1Value: '室外排风为 0%；易突破 WHO 25 µg/m³（24h）及 EPA 100 ppb（1h）',
          item2Value: '严禁用于燃气/明火炉具；CO 与 NO₂ 无法被静电滤网截留',
        },
        {
          aspect: '臭氧与维护难度',
          item1Value: '零臭氧；每 3–6 个月更换一次低价炭棉（常被忽略）',
          item2Value: '须定期洗干 ESP 极板并监控 MnO₂（OSHA 0.10 / ACGIH 0.05 ppm O₃）',
        },
        {
          aspect: '热量、水汽与发霉风险',
          item1Value: '100% 热量与蒸汽排回室内，增加冷凝和霉变风险',
          item2Value: '显热与水汽仍回排室内，须配备独立空调通风系统',
        },
      ],
      item1Pros: [
        '采购价低，无外墙开孔公寓也能DIY安装。',
        '电灶轻度煮炖或加热时可轻微降低异味。',
        '无需高压电晕维护或商用 UL 300 年检。',
      ],
      item2Pros: [
        '经 EPA Method 202 实测认证（≤5.0 mg/m³），有效截留电热亚微米油烟。',
        '内置 UL 300 湿式化学灭火与故障联锁断电保护。',
        '使历史建筑和高层商铺得以合规开展无烟道电热烹饪。',
      ],
      useCases: [
        '无排烟道的出租屋建议配合电磁炉/电陶炉，爆炒时开窗通风，每月清洗金属网并每 3–6 个月更换炭棉。',
        '严禁把家用炭棉油烟机装在咖啡店、餐车或商业档口——消防验收将依 NFPA 96/IMC 直接驳回。',
        '只要室内燃用天然气或液化气，一律优先室外直排（家用 ASHRAE 62.2 ≥100 CFM；商用 Type I + ≥80% 补风）。',
      ],
      safetyNotes: [
        '浸满油垢的家用活性炭棉不仅失效，遇到爆燃火苗更会沦为顶置助燃物。',
        '商用 UL 710B 同样无法消除 CO、NO₂ 或湿气，仍需新风换气和一氧化碳报警器。',
        'EPA 202 ≤5.0 mg/m³ 仅控制冷凝油雾，并不等于完全净化挥发性有机物或热负荷。',
      ],
      faqs: [
        {
          question: '家用无管道活性炭油烟机能去除燃气灶 NO₂ 和苯吗？',
          answer: '不能。薄层家用炭棉对 NO₂ 与苯吸附极微弱且室外排出率为 0%，只有外排烟道才能显著降低燃气污染物。',
        },
        {
          question: 'UL 710B 商用无管道罩能用于燃气灶吗？',
          answer: '不能。NFPA 96 第 14 章及 IMC 机械规范仅允许获批电加热设备使用 UL 710B 再循环罩，因燃气排放的 CO 与 NO₂ 会直接穿透滤网。',
        },
        {
          question: '家用活性炭过滤片多久更换一次？',
          answer: '视煎炸频率每 3–6 个月更换一次。活性炭片无法水洗再生，仅金属滤网可脱脂清洗复用。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '家用活性炭内循环油烟机 vs. 商用 UL 710B ESP 油烟罩',
          threshold: 'UL 710B: ≤5.0 mg/m³（EPA 202）| WHO NO₂: 25 µg/m³（24h）| ASHRAE 62.2: ≥100 CFM',
          details: '家用炭棉仅轻微除味；UL 710B ESP 配合 UL 300 仅限商用纯电油烟治理。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / WHO / ASHRAE',
          standard: 'NFPA 96 第14章、ANSI/UL 710B、EPA Method 202、UL 300、ASHRAE 62.2 与 WHO 2021 AQG',
          citation: '对比家用内循环与商用认证电热无管道治理及燃气直排规范。',
        },
        applianceSpecs: {
          parameter: '家用与商用无管道合规原则',
          guideline: '所有燃气灶均须室外直排；绝不可用家用内循环烟机替代商用 UL 710B 或 Type I 消防设备。',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'esp-ventless-hood-vs-catalytic-ventless-hood',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
  ],
  ja: [
    {
      slug: 'esp-ventless-hood-vs-catalytic-ventless-hood',
      category: 'appliance-safety',
      item1: '業務用2段式 ESP（電気集塵）無排気フード',
      item2: '業務用触媒酸化＋多段フィルター無排気フード',
      winner: 'depends',
      verdict:
        'どちらの ANSI/UL 710B 無排気方式も、NFPA 96 第14章（2021/2024年版；旧第13章）および所轄 AHJ の書面承認下で、認証済み電気調理機器の油煙凝縮物を EPA Method 202 基準 ≤5.0 mg/m³（500 CFM）以下に抑えられますが、安全リスクと維持管理が大きく異なります。2段式 ESP は洗浄可能なアルミ極板で 0.05〜2.5 µm の微細油煙を低消耗材コストで捕集できますが、タングステンコロナ線が油汚れるとオゾン急増やアーク火災の危険が生じるため、定期洗浄と MnO₂ 触媒交換が必須です（OSHA 0.10 ppm 8h PEL / NIOSH 0.10 ppm 天井値 / ACGIH 0.05 ppm 重作業 TLV）。触媒＋HEPA/活性炭方式は高電圧オゾンやアーク源がゼロで運用しやすい反面、交換フィルター費用がかさみます。いずれもガス・薪機器への転用は厳禁です。',
      table: [
        {
          aspect: '油煙・微粒子の捕集機構',
          item1Value: 'UL 1046 バッフル＋+10〜14 kV DC 電離・+5〜7 kV 極板（Deutsch-Anderson η = 1 − exp(−w·A/Q)）',
          item2Value: 'ステンレスバッフル＋加熱触媒酸化コア＋交換式 MERV/HEPA・活性炭フィルター',
        },
        {
          aspect: 'EPA Method 202 と法規',
          item1Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM＋NFPA 96 第14章インターロック＋AHJ 承認',
          item2Value: 'ANSI/UL 710B ≤5.0 mg/m³ @ 500 CFM＋NFPA 96 第14章＋電気調理機器限定',
        },
        {
          aspect: 'オゾン生成と高電圧アーク',
          item1Value: 'コロナ放電でオゾン発生；MnO₂ 触媒で OSHA 0.10 / NIOSH 0.10 C / ACGIH 0.05 ppm 以下を維持；汚れでアーク危険',
          item2Value: '高電圧コロナオゾンゼロ、静電アーク着火源なし',
        },
        {
          aspect: '消耗材 vs. 清掃工数',
          item1Value: '消耗材費は安い（240〜380 sq ft 洗浄式セル）が、定期的な浸け置き洗浄・完全乾燥が必須',
          item2Value: 'セル洗浄不要で交換が迅速だが、HEPA・活性炭・触媒の年間費用が高額',
        },
        {
          aspect: 'ガス・固形燃料の可否',
          item1Value: 'ガス・薪・炭は厳禁（CO・NO₂ を除去不可）',
          item2Value: 'ガス・薪・炭は厳禁（認証電気機器のみ）',
        },
      ],
      item1Pros: [
        '低圧損のまま 0.05〜2.5 µm の微細油煙を継続的に高効率捕集。',
        '洗浄可能なアルミ集塵セルにより使い捨てフィルター廃棄量とコストを大幅削減。',
        '電気グリドル、フライヤー、パニーニプレスなど常時発煙する現場に適合。',
        '高電圧電源の異常検知と機器電源インターロック連動が可能。',
      ],
      item2Pros: [
        'コロナオゾン発生ゼロで小規模キオスクでも呼吸域 O₃ 超過リスクなし。',
        '油垢でアーク放電を起こしうる高電圧ワイヤーや極板を持たない。',
        '加熱触媒と新鮮な活性炭の組み合わせで安定した脱臭性能を発揮。',
        'セル洗浄が不要で、差圧警告・遮断インターロックによりスタッフ管理が容易。',
      ],
      useCases: [
        '専任清掃スタッフを抱える都市型ゴーストキッチンや電気カフェは、予備セルを備えた 2段 ESP と MnO₂ 点検管理が経済的です。',
        '人手の限られるホテルバー、空港キオスク、コンビニは高電圧セル洗浄ミスやオゾンを排除できる触媒フィルター方式が適します。',
        '導入前に調理機器が電気式かつ UL 710B 適合表に記載され、風量連動遮断と AHJ 書面許可が揃うことを必ず確認してください。',
      ],
      safetyNotes: [
        '油汚れたコロナ線では Peek 放電によりオゾンが急増します。MnO₂ 触媒の交換時期を厳守し、OSHA 0.10 ppm、NIOSH 0.10 ppm 天井値、ACGIH 0.05 ppm（重作業）未満を維持してください。',
        '洗浄後、水分が残った ESP セルへの通電は厳禁です。絶縁破壊や庫内アークを招きます。',
        'どちらの方式も顕熱と水蒸気を室内へ戻すため、専用空調と換気による温湿度管理が必須です。',
      ],
      faqs: [
        {
          question: 'ESP 無排気フードは危険なオゾンを発生させますか？',
          answer: '2段式 ESP の高電圧コロナ線は微量のオゾンを発生させます。適切な UL 710B フードは二酸化マンガン（MnO₂）触媒床を併用し、OSHA 0.10 ppm（8h）、NIOSH 0.10 ppm 天井値、ACGIH 0.05 ppm（重作業）未満に抑えます。',
        },
        {
          question: 'NFPA 96 の何章が無排気フードを規定していますか？',
          answer: '2021年・2024年版 NFPA 96 では第14章（2014年版では第13章）が循環式無排気システムを規定し、UL 710B、自動消火、インターロック、AHJ 承認を求めています。',
        },
        {
          question: 'ガスコンロの上に ESP や触媒無排気フードは使えますか？',
          answer: '不可です。CO や NO₂ を除去できないため、UL 710B 無排気フードは認証された電気調理機器のみに限定されています。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '2段式 +10〜14 kV ESP セル vs. 加熱触媒＋MERV/HEPA/活性炭',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ | O₃: OSHA 0.10 / NIOSH 0.10 C / ACGIH 0.05 ppm（重）',
          details: 'ESP は 240〜380 sq ft の洗浄セルで 0.05〜2.5 µm を捕集しますが MnO₂ 管理が必須。触媒式はオゾンとアークを回避する代わりに消耗材費が高め。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / OSHA / NIOSH / ACGIH',
          standard: 'NFPA 96 第14章（2021/2024）、ANSI/UL 710B、UL 1046、UL 300、EPA Method 202',
          citation: '循環式電気油煙捕集、安全連動、自動消火、職業オゾン曝露限度を規定。',
        },
        applianceSpecs: {
          parameter: '業務用無排気フード選定と保守',
          guideline: 'AHJ 書面承認と UL 710B 電気リストを確認；ESP セルの定期洗浄乾燥、MnO₂ 寿命記録、異常停止アラーム厳守。',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      ],
      relatedItems: [
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-conveyor-pizza-oven-modeler/',
      ],
    },
    {
      slug: 'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
      category: 'container-material',
      item1: '電池なし 18/8 (304) ステンレス真空断熱タンブラー',
      item2: 'LED 発光・ボタン電池内蔵プラスチックタンブラー',
      winner: 'item1',
      verdict:
        '日常使いおよび子ども用には、電池を内蔵しない 18/8 (304) ステンレス真空断熱タンブラーが圧倒的に安全です。LED 発光プラスチックタンブラーは落下割れで底部のボタン電池が露出する致命的な誤飲・化学熱傷リスクを抱え、実際に CPSC リコール #26-331（2026年3月19日：Lifetime Brands BUILT LUUM 16 oz / 18 oz 約 75,700 個、2024年10月〜2025年12月販売）が発令されました。未リコール品でも米国リース法（16 CFR Part 1263 / ANSI/UL 4200A）適合が求められます。304 ステンレスなら電池誤飲や水没腐食を完全に防げます。',
      table: [
        {
          aspect: 'ボタン電池誤飲・熱傷リスク',
          item1Value: '電池・電子部品ゼロ（誤飲・食道アルカリ熱傷の危険を完全排除）',
          item2Value: '落下・割れで高リスク（CPSC #26-331 約 75,700 個 BUILT LUUM で電池露出）',
        },
        {
          aspect: '米国の強制安全基準',
          item1Value: '食品接触金属適合（不動態化 304/316L ステンレス）',
          item2Value: 'リース法（P.L. 117-171）/ 16 CFR Part 1263（ANSI/UL 4200A）：工具または2動作＋落下圧縮試験',
        },
        {
          aspect: '洗浄性と耐水劣化',
          item1Value: '内側は丸洗い可能、塗装外装は手洗い推奨（回路腐食なし）',
          item2Value: '食洗機・浸け置きで LED 底部へ浸水し電池腐食や接着劣化を招く',
        },
        {
          aspect: '耐衝撃・耐久性',
          item1Value: '落下しても凹むだけで飛散せず長期間使用可能',
          item2Value: '硬質プラスチック底部がタイルやコンクリートで割れやすい',
        },
        {
          aspect: '保温保冷・酸性飲料対応',
          item1Value: '真空二重構造で水・コーヒー・柑橘飲料まで温度保持',
          item2Value: '断熱なしの薄肉プラで結露しやすく通常は冷飲料限定',
        },
      ],
      item1Pros: [
        'ボタン電池の誤飲・窒息・食道化学熱傷リスクをゼロ化。',
        '不活性な 304 ステンレスで水・柑橘・茶・熱湯に安心。',
        '落としても割れにくく長年愛用できる。',
        '電子廃棄物を出さないリサイクル可能な金属ボディ。',
      ],
      item2Pros: [
        '成人の厳重な管理下でのイベント・季節パーティー向け装飾効果。',
        '空の状態では二重壁ステンレスより軽量。',
      ],
      useCases: [
        '家庭、通学、6歳未満の乳幼児がいる環境では電池なしの 304 ステンレス製または強化ガラス製を選びましょう。',
        'CPSC #26-331 の対象（BUILT LUUM 16/18 oz：Festive Forest、Merry Glow、Let It Snow、Winter Bloom、Merry Magic、Jolly Journey、Heart N Stars、USA、Stars、Flag、Windmill、Blue Fireworks）を確認してください。',
        '成人用イベントで発光カップを使う場合も UL 4200A 表示・ネジ止め電池蓋を確認し、底部は絶対に浸水させないでください。',
      ],
      safetyNotes: [
        '子どもがボタン電池を誤飲すると唾液との反応でわずか 2 時間以内に食道が重度に焼けます。ただちに救急受診してください（米国窓口：1-800-498-8666）。',
        'リコール対象の BUILT LUUM は譲渡・転売や子どもの手の届くゴミ箱廃棄を控え、電池を分別回収した上で返金手続きを行ってください。',
        'ステンレス製でも熱い飲み物は蒸気を逃がし、パッキンやストローはカビ対策のため分解洗浄しましょう。',
      ],
      faqs: [
        {
          question: 'CPSC リコール #26-331 の対象製品は？',
          answer: '2026年3月19日発表の #26-331 は、2024年10月〜2025年12月に販売（$10〜$15）された Lifetime Brands BUILT LUUM 16 oz / 18 oz LED 発光プラスチックタンブラー約 75,700 個（12柄）が対象です。落下で底部が壊れ電池が露出します。',
        },
        {
          question: '米国リース法（16 CFR Part 1263）の要件とは？',
          answer: 'リース法（P.L. 117-171）を施行する 16 CFR Part 1263 は ANSI/UL 4200A を組み込み、工具または2つの独立同時動作が必要な電池蓋、落下・衝撃・圧縮試験、誤飲警告表示を義務付けています。',
        },
        {
          question: '304 ステンレス製タンブラーは食洗機に入りますか？',
          answer: '無塗装ボディは食洗機対応が多いですが、粉体塗装モデルは手洗い推奨です。真空断熱と衛生のため、シリコンパッキンやストローは外して洗ってください。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '真空 18/8 (304) ステンレス vs. LED ボタン電池内蔵プラスチック',
          threshold: 'CPSC #26-331: 約 75,700 個 BUILT LUUM | 16 CFR 1263 / UL 4200A',
          details: '電池なしステンレスは誤飲・腐食性熱傷を根絶；割れたプラ製 LED 底部は電池露出と水濡れ劣化を起こします。',
        },
        safetyStandard: {
          organization: 'US CPSC / UL / 米国議会',
          standard: 'CPSC リコール #26-331（2026-03-19）、リース法（P.L. 117-171）、16 CFR Part 1263、ANSI/UL 4200A',
          citation: '安全な電池収納構造、乱用試験、警告表示、リコール廃棄手順を規定。',
        },
        applianceSpecs: {
          parameter: '家庭向けタンブラー安全・リコール対応',
          guideline: '対象の BUILT LUUM を直ちに使用中止し、電池を分別回収の上、電池なし 304 ステンレスへ切替えてください。',
        },
      },
      relatedComparisons: [
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'stainless-steel-thermos-vs-glass-lunch-container',
        'glass-vs-tritan-water-bottle',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/baby-bottle-safety-checker/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'solid-hardwood-utensils-vs-black-nylon-utensils-paa',
      category: 'container-material',
      item1: '無垢一枚木製キッチンツール（メイプル／チェリー／オリーブ）',
      item2: '黒色・着色ナイロン（PA66）調理器具',
      winner: 'item1',
      verdict:
        'フッ素樹脂・セラミック鍋や煮込み調理では、未認証の黒・着色ナイロン（PA6/PA66）よりも無垢一枚木製ツールが明確に安全です。EU RASFF 警報（#2026.4172：2026年5月12日 ベルギー通知、フランス経由中国製ナイロン器具；#2026.10256：2026年11月 MDA 溶出）が示すとおり、低品質ナイロンは高温水分中で発がん性のある第一級芳香族アミン（PAA）を溶出し得ます。EU 規則 10/2011（2020/1245 改正）は REACH 個別 PAA を 0.002 mg/kg、その他合計を 0.01 mg/kg に制限し、(EU) 284/2011 は中国・香港産の試験報告書添付を義務付けます。無垢木は PAA ゼロで溶融しません。',
      table: [
        {
          aspect: '第一級芳香族アミン（PAA）溶出リスク',
          item1Value: 'PAA・アゾ染料・ポリアミドモノマー完全ゼロ（天然無垢木）',
          item2Value: 'RASFF 警報続発（#2026.4172、#2026.10256）vs. EU 10/2011（0.002 / 0.01 mg/kg）',
        },
        {
          aspect: '耐熱性と鍋縁での溶融挙動',
          item1Value: '徐々に焦げるのみで溶け落ちや樹脂滴下なし',
          item2Value: '約 175〜220°C（PA6）／約 260°C（PA66）で軟化・溶融しオリゴマーを溶出',
        },
        {
          aspect: '再生黒プラ・難燃剤リスク',
          item1Value: '該当なし（合成顔料・再生廃プラ不使用）',
          item2Value: '未検証の黒色再生ナイロンには臭素系難燃剤混入懸念あり',
        },
        {
          aspect: 'ノンスティック表面への優しさ',
          item1Value: '滑らかな木縁が PTFE・セラミック被膜を傷つけない',
          item2Value: '新品時は優しいが、溶けバリが塗膜を削りプラ片が脱落する',
        },
        {
          aspect: '洗浄・メンテナンス',
          item1Value: 'すぐ手洗いし立てて乾燥、時々ミネラルオイルで保湿（浸け置き・食洗機不可）',
          item2Value: '食洗機に一時的には耐えるが高温アルカリで加水分解劣化が進む',
        },
      ],
      item1Pros: [
        'PAA、合成モノマー、アゾ染料、再生電子プラ由来添加剤を一切含まない。',
        '高温の鍋縁に当たっても溶けず焦げプラ臭を出さない。',
        'セラミック・PTFE・鋳鉄の被膜を優しく保護。',
        '手洗い・乾燥・食品級ミネラルオイル手入れで長年使用可能。',
      ],
      item2Pros: [
        '薄く硬い先端で卵や繊細な魚をすくいやすい。',
        '未塗装木よりは食洗機上段に耐えやすい。',
        '購入価格が安く入手しやすい。',
      ],
      useCases: [
        'ノンスティック鍋、トマトなど酸味のある煮込みやスープにはメイプル・ブナ・チェリー・オリーブの一枚木を使用しましょう。',
        'ステンレス・鋳鉄・鉄フライパンには薄い 304 ステンレス製ターナーが最適です。',
        '柔軟なヘラが欲しい場合は未認証の黒ナイロンではなく、認証済み 100% 白金硬化シリコーン（FDA 21 CFR § 177.2600 / BfR XV）を選びましょう。',
      ],
      safetyNotes: [
        '先端が溶けたり、波打ち・気泡・深い傷が出たナイロン製ターナーは即廃棄してください（熱劣化が PAA・モノマー溶出を加速します）。',
        '木製器具は水浸けや食洗機乾燥を避け、深い割れ目が出たら研磨するか買い替えてください。',
        '接着剤で張り合わせた積層竹器具と一枚無垢木は別物です。',
      ],
      faqs: [
        {
          question: '黒色・着色ナイロン調理器具が EU RASFF で警告される理由は？',
          answer: '低品質ポリアミド（PA6/PA66）に残留するモノマーやアゾ染料が高温・酸性食品で加水分解し、発がん性の第一級芳香族アミン（PAA）を溶出するためです（RASFF #2026.4172・#2026.10256）。',
        },
        {
          question: 'EU のナイロン調理器具 PAA 基準値は？',
          answer: '規則 (EU) 10/2011（2020/1245 改正）で、REACH 附属書 XVII 項目 43 の個別 PAA は 0.002 mg/kg 以下、その他合計は 0.01 mg/kg 以下。(EU) 284/2011 により中国・香港産は検査報告書提出が必須です。',
        },
        {
          question: '食洗機NGの木べらは衛生的ですか？',
          answer: 'はい。メイプルやチェリーなど緻密な広葉樹は、温かい中性洗剤で素早く洗い立てて乾燥させると水分が奪われ表面菌が減衰します。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '無垢一枚木製ツール vs. ポリアミド（ナイロン PA6/PA66）器具',
          threshold: 'EU 10/2011 + 2020/1245: 個別 REACH PAA ≤0.002 mg/kg / 合計 ≤0.01 mg/kg | 融点 ~175〜260°C',
          details: '無垢木は PAA と溶融滴下を排除；RASFF #2026.4172・#2026.10256 が未認証輸入品の不適合を実証。',
        },
        safetyStandard: {
          organization: 'EU RASFF / 欧州委員会',
          standard: '規則 (EU) 10/2011、(EU) 2020/1245、(EU) 284/2011、RASFF #2026.4172 / #2026.10256',
          citation: '中国・香港産ポリアミド器具の通関検査と厳格な PAA 溶出規制を定める。',
        },
        applianceSpecs: {
          parameter: 'ノンスティック・高温調理器具の交換基準',
          guideline: '溶け・膨れ・未認証の黒ナイロンは廃棄し、無垢木または BfR XV 白金シリコーン（金属鍋は 304 鋼）へ移行。',
        },
      },
      relatedComparisons: [
        'nylon-slotted-turner-vs-stainless-steel-turner',
        'nylon-vs-platinum-silicone-cooking-utensils',
        'hardwood-wooden-spoon-vs-bamboo-spoon',
        'wooden-spoon-vs-silicone-spatula',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/wooden-utensil-biofilm-modeler/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: '内面コート付きアルミニウム水筒',
      item2: '無コート 18/8 (304) ステンレス水筒',
      winner: 'item2',
      verdict:
        '無コート 18/8 (304) または 316L ステンレス水筒は、化学的安定性・耐凹み性・酸性飲料対応力で内面コート付きアルミ水筒を大きく上回ります。裸アルミは柑橘やスポーツ飲料で腐食するため薄いエポキシ／樹脂コートに頼りますが、落下による凹みでコートが微細割れすると金属が露出し、EU RASFF #2026.4141（2026年5月12日：オランダが中国製水筒の過剰アルミ溶出を CoE CM/Res(2020)9 5 mg/kg SRL に照らして通知）のような違反リスクを招きます。不動態化 304/316L ステンレスは合成内面コート自体が不要です。',
      table: [
        {
          aspect: '内面コート剥離・割れリスク',
          item1Value: '薄いエポキシ／樹脂コートが凹みや高温洗浄で微細割れしアルミが露出',
          item2Value: 'プラ／エポキシ内面コートゼロ（Cr₂O₃ 不動態化ステンレス素地）',
        },
        {
          aspect: 'アルミ溶出と規制基準',
          item1Value: 'RASFF #2026.4141（2026年5月）vs. CoE CM/Res(2020)9 SRL 5 mg/kg & EFSA TWI 1 mg/kg 体重/週',
          item2Value: 'アルミ接液面なし；EDQM CM/Res(2020)9（Cr(III) 1.0、Ni 0.14 mg/kg）適合',
        },
        {
          aspect: 'BPA・エポキシ懸念',
          item1Value: '旧来エポキシは BPA/BADGE 懸念あり；(EU) 2024/3190 で BPA 規制が大幅強化',
          item2Value: '完全無コート：BPA・BPS や塗膜片の剥がれゼロ',
        },
        {
          aspect: '酸性飲料（柑橘・茶・スポーツ）',
          item1Value: '露出アルミは pH < 4.5 で溶解が進み金属臭の原因になる',
          item2Value: 'レモン水、アイスティー、コーヒー、電解質飲料に高耐食',
        },
        {
          aspect: '耐衝撃・お手入れ',
          item1Value: '柔らかなアルミ壁は凹みやすく、アルカリ食洗剤でコート劣化',
          item2Value: '高強度で落下に強く、繊細な内面コートがないため洗浄容易',
        },
      ],
      item1Pros: [
        '同容量の単層ステンレスより空重量がやや軽く、軽量登山向けに使われる。',
        '真空二重ステンレスより製造コストが抑えられる。',
      ],
      item2Pros: [
        '剥がれ・傷・ビスフェノール懸念の原因となる内面コートがゼロ。',
        '凹みや酸性飲料に伴うアルミ溶出リスクを根絶。',
        '冷温どちらの飲料でも長期間タフに使える。',
        '広口モデルならボトルブラシ洗浄とパッキン点検が簡単。',
      ],
      useCases: [
        '毎日の水分補給、学校、ジムの電解質やレモン水には無コート 304/316L ステンレスまたはホウケイ酸ガラス製が最良です。',
        '手持ちの軽量アルミ水筒を冷水専用で使う場合も内部をライトで確認し、凹み・膨れ・金属味があれば即交換しましょう。',
        '内部への研磨剤使用を避け、黒カビが落ちないシリコンパッキンは交換してください。',
      ],
      safetyNotes: [
        'EFSA はアルミニウムの耐容週間摂取量（TWI）を 1 mg/kg 体重/週と定めており、体重の軽い子どもは損傷ボトル使用時に上限へ早く近づきます。',
        '単層ステンレスは熱伝導が早いため熱湯はカバー必須、満水状態での冷凍は溶接破断を招くため厳禁です。',
        '重度のニッケルアレルギーがある場合は酸性飲料用にホウケイ酸ガラスやチタン製もご検討ください。',
      ],
      faqs: [
        {
          question: 'EU RASFF #2026.4141 のアルミ水筒警報とは？',
          answer: '2026年5月12日、オランダが中国製飲料ボトルからの過剰なアルミニウム溶出（CoE CM/Res(2020)9 の 5 mg/kg SRL 基準超過）を RASFF #2026.4141 として通知しました。',
        },
        {
          question: 'アルミ水筒が凹んだら交換すべきですか？',
          answer: 'はい。軟質なアルミの変形が硬く薄い内面コートを割れさせ、液体が素地アルミに触れて溶出や金属味が増すため交換推奨です。',
        },
        {
          question: 'ステンレス水筒の内側にプラスチック塗装はありますか？',
          answer: 'ありません。高品質な 18/8 (304)・316L ステンレス水筒は金属表面の自然な酸化クロム不動態皮膜で防錆しており、エポキシや BPA 内膜は不要です。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '内面コート軟質アルミ vs. 無コート不動態化 18/8 (304) ステンレス',
          threshold: 'CoE CM/Res(2020)9 Al SRL: 5 mg/kg | EFSA TWI: 1 mg/kg 体重/週 | Ni SRL: 0.14 mg/kg',
          details: '凹みがアルミ内膜を割って酸溶出を招く（RASFF #2026.4141）のに対し、無コート 304/316L は塗膜劣化自体を排除。',
        },
        safetyStandard: {
          organization: 'EU RASFF / CoE EDQM / EFSA',
          standard: 'RASFF #2026.4141（2026-05-12）、CoE CM/Res(2020)9（2024年第2版）、(EU) 2024/3190',
          citation: '食品接触金属の溶出限度を定め、新規エポキシ／樹脂コートの BPA 使用を禁止。',
        },
        applianceSpecs: {
          parameter: 'マイボトル安全選定・点検ルール',
          guideline: '凹み・剥がれ・金属味のあるアルミ水筒は廃棄し、無コート 304/316L ステンレスかホウケイ酸ガラスを使用。',
        },
      },
      relatedComparisons: [
        'copper-water-bottle-vs-stainless-steel-water-bottle',
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'hard-anodized-vs-bare-aluminum-cookware',
        'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/product-recalls-scanner/',
        '/tools/kitchen-plastic-leaching-checker/',
      ],
    },
    {
      slug: 'ductless-charcoal-hood-vs-ul-710b-esp-ventless-hood',
      category: 'appliance-safety',
      item1: '家庭用ダクトレス活性炭循環フード',
      item2: '業務用 UL 710B 多段 ESP 無排気フード',
      winner: 'depends',
      verdict:
        '家庭用の薄型活性炭循環フードと業務用 ANSI/UL 710B 多段 ESP 無排気フードは設計安全クラスが全く異なり、いずれもガス燃焼に対する屋外排気ダクトの代替にはなりません。家庭用活性炭シートは臭気をわずかに抑える（約10〜25%）程度で PM2.5 や水蒸気をほぼ通してしまい、NO₂・CO・ベンゼンの屋外排出は 0%（WHO 24時間値 25 µg/m³ を容易に超過）です。業務用 UL 710B ESP は UL 1046 バッフル・2段 ESP・HEPA・MnO₂・UL 300 消火装置を組み合わせ EPA 202 ≤5.0 mg/m³ を満たしますが、NFPA 96 第14章および AHJ 承認下で電気機器専用に限定されます。',
      table: [
        {
          aspect: 'ろ過構成と微細油煙捕集',
          item1Value: 'アルミ網＋薄い活性炭マット；PM2.5 捕集力が弱く油分で即飽和',
          item2Value: 'UL 1046 バッフル＋2段 ESP（0.05〜2.5 µm）＋HEPA＋MnO₂/活性炭（≤5.0 mg/m³）',
        },
        {
          aspect: '消防・安全認証',
          item1Value: '家庭用電気機器認証のみ（UL 710B・UL 300 消火・風量連動なし）',
          item2Value: 'ANSI/UL 710B＋NFPA 96 第14章＋UL 1046＋UL 300＋連動遮断＋AHJ 承認',
        },
        {
          aspect: 'ガスコンロ NO₂・CO・ベンゼン',
          item1Value: '屋外排出 0%；WHO 25 µg/m³（24h）・EPA 100 ppb（1h）を超過しやすい',
          item2Value: 'ガス・固形燃料機器上は厳禁（CO・NO₂ は素通りする）',
        },
        {
          aspect: 'オゾンとメンテナンス',
          item1Value: 'オゾンゼロ；3〜6か月ごとの安価な炭マット交換のみ（忘れられがち）',
          item2Value: 'ESP セル洗浄乾燥、高電圧連動、MnO₂ 管理が必須（OSHA 0.10 / ACGIH 0.05 ppm O₃）',
        },
        {
          aspect: '排熱・湿度・結露',
          item1Value: '熱と水蒸気を 100% 室内循環し結露・カビリスクが上昇',
          item2Value: '顕熱と水蒸気を室内へ戻すため専用 HVAC 空調が別途必要',
        },
      ],
      item1Pros: [
        '低価格でダクト工事不可の賃貸住宅にも設置しやすい。',
        '電気調理の軽い煮物や温め直しの臭気をわずかに軽減。',
        '高電圧メンテナンスや UL 300 点検契約が不要。',
      ],
      item2Pros: [
        'EPA Method 202（≤5.0 mg/m³）認証により電気調理の微細油煙を確実に捕集。',
        'UL 300 自動消火装置とフィルター・風量異常時遮断を標準装備。',
        '屋上ダクト不可の高層階・歴史建築で合法的な電気調理を可能にする。',
      ],
      useCases: [
        '屋外ダクトのないマンションでは IH／電気調理＋焼き調理時の窓開け換気＋月1回の網脱脂＋3〜6か月ごとの炭マット交換を徹底しましょう。',
        'カフェやキッチンカーなど業務店舗に家庭用循環フード流用は厳禁です（NFPA 96／IMC 不適合）。',
        'ガス火を室内で使う場合は家庭（ASHRAE 62.2 ≥100 CFM）でも業務（Type I＋80%以上給気）でも必ず屋外ダクト排気を優先してください。',
      ],
      safetyNotes: [
        '油を吸った家庭用活性炭マットは脱臭機能を失うばかりか、強火炎の真上で可燃物と化します。',
        '業務用 UL 710B でも CO・NO₂・水蒸気は除去されないため、空調換気と CO 警報器の併用が不可欠です。',
        'EPA 202 ≤5.0 mg/m³ は凝縮油煙の基準であり、揮発性有機化合物や熱負荷全体の清浄化ではありません。',
      ],
      faqs: [
        {
          question: '家庭用ダクトレス活性炭フードはガスコンロの NO₂ やベンゼンを取れますか？',
          answer: 'いいえ。薄い家庭用炭シートでは NO₂・ベンゼン除去効果が極めて低く屋外排出も 0% です。確実な低減には屋外排気ダクトが必須です。',
        },
        {
          question: '業務用 UL 710B ESP フードはガスレンジに使えますか？',
          answer: 'いいえ。NFPA 96 第14章および IMC は CO・NO₂ をろ過できないため、認証済み電気機器のみに限定しています。',
        },
        {
          question: '家庭用活性炭フィルターの交換頻度は？',
          answer: '揚げ物頻度に応じ 3〜6か月ごとです。活性炭は水洗いできないため交換し、金属メッシュのみ脱脂洗浄してください。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '家庭用活性炭循環フード vs. 業務用 UL 710B ESP 無排気フード',
          threshold: 'UL 710B: ≤5.0 mg/m³（EPA 202）| WHO NO₂: 25 µg/m³（24h）| ASHRAE 62.2: ≥100 CFM',
          details: '家庭炭マットは軽微な脱臭止まり；UL 710B ESP＋UL 300 は業務用電気油煙専用です。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / WHO / ASHRAE',
          standard: 'NFPA 96 第14章、ANSI/UL 710B、EPA Method 202、UL 300、ASHRAE 62.2、WHO 2021 AQG',
          citation: '家庭用循環と業務用認証電気油煙除去およびガス屋外排気義務を対比。',
        },
        applianceSpecs: {
          parameter: 'ダクトレスフード適合原則',
          guideline: 'ガス調理は常に屋外排気；業務用 UL 710B／Type I 消防設備を家庭用炭フードで代用しないでください。',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'esp-ventless-hood-vs-catalytic-ventless-hood',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-ventless-hood-esp-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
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
    const filtered = existing.filter((item) => !wave127Slugs.includes(item.slug));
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
    console.log('src/data/specs/compare.cjs already contains all 5 Wave 127 entries.');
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

module.exports = { wave127Slugs, DATA_BY_LOCALE };
