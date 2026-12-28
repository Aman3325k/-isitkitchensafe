'use strict';

const fs = require('fs');
const path = require('path');

const wave137Slugs = [
  'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
  'light-golden-toast-vs-dark-charred-toast-acrylamide',
  '304-316l-stainless-vs-decorative-metal-food-contact',
  'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box',
  'riveted-pan-handle-vs-screw-cap-pan-handle',
];

const compareSpecs = {
  'bare-nichrome-vs-sheathed-quartz-conveyor-toaster': {
    materialThermal: {
      property: 'Exposed NiCr 80/20 Open Coil vs. Sealed Calrod Incoloy 800 / Quartz Infrared',
      threshold: 'NiCr: ~780°C (42.5 kW/m², 3,500 hr) | Calrod: ~620°C (12,000 hr) | Quartz: ~950°C (58 kW/m²)',
      details: 'Exposed nichrome wire cycles undergo Cr₂O₃ oxide-scale micro-spallation above the belt, whereas compacted MgO-sheathed Calrod tubes and hermetically sealed quartz envelopes isolate the glowing resistance filament from airflow and bread crumbs.',
    },
    safetyStandard: {
      organization: 'OSHA / EPA / IARC / NFPA / NSF',
      standard: 'OSHA 29 CFR 1910.1026, EPA IRIS Cr(VI), IARC Group 1, NFPA 96 & NSF/ANSI 4',
      citation: 'OSHA sets Cr(VI) PEL at 5.0 µg/m³ (AL 2.5 µg/m³); EPA IRIS lists chronic inhalation RfCs of 0.008 µg/m³ (mists/aerosols) and 0.1 µg/m³ (particulates). Crumb beds above 200°C smolder regardless of emitter type.',
    },
    applianceSpecs: {
      parameter: 'Commercial Conveyor Toaster Selection & Venting Rule',
      guideline: 'Specify sheathed Calrod Incoloy 800 for long-life uniform toasting or calibrated quartz tubes for high-speed browning; empty crumb trays hourly (<5 g) and provide dedicated Type II exhaust (350+ CFM) for heavy-duty lines.',
    },
  },
  'light-golden-toast-vs-dark-charred-toast-acrylamide': {
    materialThermal: {
      property: 'Golden Maillard Browning (~140°C–182°C) vs. Dark Pyrolysis Charring (>200°C–265°C)',
      threshold: 'EU 2017/2158 soft bread: 50 µg/kg (wheat) | 100 µg/kg (other soft bread) | Stalled dwell: ~265°C',
      details: 'Acrylamide forms exponentially from free asparagine and reducing sugars during prolonged high-heat dehydration; slowing or jamming a conveyor toaster to 120 s drives surface temperatures toward 265°C, sharply elevating acrylamide and bitter pyrolysis compounds.',
    },
    safetyStandard: {
      organization: 'European Commission / IARC / U.S. FDA',
      standard: 'Commission Regulation (EU) 2017/2158 Annex IV & IARC Group 2A (Acrylamide)',
      citation: 'Annex IV sets soft-bread benchmark levels at 50 µg/kg (wheat-based) and 100 µg/kg (other soft bread), distinct from crispbread/biscuits (350 µg/kg) and crackers/roast coffee (400 µg/kg).',
    },
    applianceSpecs: {
      parameter: 'Home & Commercial Toasting Mitigation Rule',
      guideline: 'Toast to a light-golden shade, scrape or discard charred black edges, store raw bread out of the fridge to avoid excess drying, and consider long-fermented sourdough (low pH 4.2–4.5) to cut acrylamide formation by ~55%–65%.',
    },
  },
  '304-316l-stainless-vs-decorative-metal-food-contact': {
    materialThermal: {
      property: 'Passivated 304 (18/8) & 316L Stainless vs. Uncertified Decorative Coated Metal',
      threshold: 'EDQM/CoE SRLs — Fe: 40 mg/kg | Ni: 0.14 mg/kg | Cr(III): 1.0 mg/kg | Mn: 0.55 mg/kg | As: 0.002 mg/kg',
      details: 'EU RASFF #2026.10974 measured 143.9 mg/kg iron leaching from decorative metal balls (3.6× the 40 mg/kg ALARA ceiling); passivated 304/316L maintains an inert Cr₂O₃ barrier even in mildly acidic food prep.',
    },
    safetyStandard: {
      organization: 'EU RASFF / EDQM / Council of Europe / NSF',
      standard: 'EU RASFF #2026.10974 (Dec 9, 2026, FR), EDQM 2nd Ed. (2024) / CoE CM/Res(2020)9 & NSF/ANSI 51',
      citation: 'Alert covered decorative metal balls from China distributed across 10 markets (BE, BG, FR, DE, PL, PT, RO, ES, CH, Côte d’Ivoire), triggering market withdrawal, relabeling, and tracing under Reg. (EC) 1935/2004.',
    },
    applianceSpecs: {
      parameter: 'Food-Contact Metal & Garnish Verification Rule',
      guideline: 'Never place unlabeled decorative metal spheres, cocktail picks, or novelty toppers directly into hot, acidic, or alcoholic foods; insist on documented 304/316L food-contact declarations of conformity.',
    },
  },
  'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box': {
    materialThermal: {
      property: 'Virgin-Fiber Food-Grade Corrugated Board vs. Unlined Recycled Paperboard',
      threshold: 'BfR XXXVI cold-water extract: Pb ≤10 µg/L, Cd ≤5 µg/L | EU 2023/1442: DBP 0.12, DEHP 0.6 mg/kg',
      details: 'Hot grease (65°C–85°C+) accelerates transfer of residual printing inks, adhesives, lead, and ortho-phthalates (DBP, DEHP, DIBP) from recycled pulp streams into pizza crust unless separated by a certified functional barrier.',
    },
    safetyStandard: {
      organization: 'EU RASFF / German BfR / European Commission',
      standard: 'EU RASFF #2026.11025 (Dec 10, 2026, FR), BfR Rec. XXXVI & Reg. (EU) 2023/1442 (plastics SML benchmark)',
      citation: 'Serious alert flagged lead plus high DBP, DEHP, and DIBP in pizza boxes from Romania. BfR XXXVI mandates phthalate/heavy-metal screening for recycled fibers; EU 2023/1442 tightens cumulative Group 36 phthalate limits for plastics.',
    },
    applianceSpecs: {
      parameter: 'Hot Takeout Pizza Carton & Reheating Rule',
      guideline: 'Use virgin-fiber BfR XXXVI / FDA 21 CFR § 176.170 liners or PFAS-free virgin inner sheets for direct hot-pizza contact, keep recycled board strictly for outer boxes, and transfer leftovers to glass or stainless steel before reheating.',
    },
  },
  'riveted-pan-handle-vs-screw-cap-pan-handle': {
    materialThermal: {
      property: 'Solid Stainless Rivets / Full-Weld Tang vs. Hollow Screw-Cap Handle Assembly',
      threshold: 'CPSC #26-377: ~740,000 sets | 98 detachment/ejection reports | UPC 0-80313-08131-6',
      details: 'Differential thermal expansion and trapped moisture/steam behind decorative screw caps can pop metal end caps off under stovetop heat, causing burns and impact injuries; solid rivets and welds contain no pressurized hollow cap.',
    },
    safetyStandard: {
      organization: 'U.S. CPSC / NSF International',
      standard: 'CPSC Recall #26-377 (Apr 2, 2026 — Granitestone Diamond Pro Blue 10" & 11.5") & NSF/ANSI 51',
      citation: 'Imported by E Mishan & Sons (EMSON), sold at Costco, Costco.com, Walmart.com & Amazon.com (Aug 2021–Feb 2026, ~$40). Full refund via 888-230-6698 or granitestone.com ("RECALL INFORMATION", return required).',
    },
    applianceSpecs: {
      parameter: 'Cookware Handle Inspection & Recall Check',
      guideline: 'Verify UPC 0-80313-08131-6 immediately and retire affected pans; prefer solid dual-riveted or full-weld stainless handles for high-heat sautéing, and periodically inspect handle tightness on all everyday cookware.',
    },
  },
};

const enComparisons = [
  {
    slug: 'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
    category: 'appliance-safety',
    item1: 'Bare Coiled Nichrome (NiCr 80/20) Conveyor Toaster Emitters',
    item2: 'Sheathed Calrod (Incoloy 800) & Quartz Infrared Toaster Emitters',
    winner: 'item2',
    verdict: 'Sheathed Calrod Incoloy 800 and hermetic quartz infrared tubes win decisively over bare coiled NiCr 80/20 elements for commercial food-contact safety and service life. Exposed nichrome undergoes oxide-scale (Cr₂O₃) micro-spallation during repeated thermal cycling directly above passing bread, creating a trace Cr(VI) exposure pathway under extreme airflow (>320°C). By contrast, sealed MgO-insulated Calrod sheaths (~12,000-hour lifespan) and quartz-enclosed tungsten tubes deliver zero metal spallation—provided kitchens still clean crumb trays hourly to prevent NFPA 96 pyrolysis above 200°C.',
    table: [
      {
        aspect: 'Emitter Enclosure & Spallation',
        item1Value: 'Exposed resistance wire directly above belt; high Cr₂O₃ oxide-scale flaking risk',
        item2Value: 'Zero spallation — coil sealed in compacted MgO sheath (Calrod) or quartz glass',
      },
      {
        aspect: 'Typical Operating Temp & Peak IR',
        item1Value: '~780°C emitter | 2.75 µm peak IR | 42.5 kW/m² radiant flux',
        item2Value: 'Calrod: ~620°C (3.25 µm, 26.8 kW/m²) | Quartz: ~950°C (2.35 µm, 58.0 kW/m²)',
      },
      {
        aspect: 'Cr(VI) Volatility Risk',
        item1Value: 'Elevated potential under high-temp airflow (>320°C); OSHA PEL 5.0 / AL 2.5 µg/m³',
        item2Value: 'Zero direct wire-to-air Cr(VI) path (internal filament hermetically isolated)',
      },
      {
        aspect: 'Typical Commercial Lifespan',
        item1Value: '~3,500 hours (frequent sag, hot-spot & coil replacement)',
        item2Value: 'Calrod: ~12,000 hours | Quartz: ~5,000 hours (verify unbroken glass envelope)',
      },
      {
        aspect: 'Browning Control & Jam Sensitivity',
        item1Value: 'Fast response, but uneven coils char edges easily during belt slowdowns',
        item2Value: 'Calrod gives steady even browning; quartz needs strict belt speed calibration',
      },
      {
        aspect: 'Crumb-Tray Fire & Smoke Risk',
        item1Value: 'High above 200°C if neglected (multi-day beds hit ~295°C, NFPA 96 hazard)',
        item2Value: 'Same crumb-pyrolysis hazard if trays are not emptied hourly (<5 g buildup)',
      },
    ],
    item1Pros: [
      'Lower upfront equipment cost and rapid replacement of individual open coils',
      'Very fast heat-up response for intermittent breakfast buffet service',
      'Simple mechanical inspection for sagging wires and debris contact',
    ],
    item2Pros: [
      'Eliminates bare-wire oxide spallation and direct airflow Cr(VI) exposure',
      'Sheathed Incoloy 800 Calrod tubes last up to ~3.4× longer (~12,000 vs. ~3,500 hr)',
      'Quartz tubes deliver crisp, high-throughput crust browning with cleanable glass shields',
    ],
    useCases: [
      'High-volume diners, hotels, and hospitals: choose sheathed Calrod Incoloy 800 emitters for reliability and zero metal particulate flaking.',
      'Fast-casual bun lines needing 15-second express cycles: quartz infrared works well when paired with calibrated speed controls and intact guards.',
      'Existing bare NiCr units: operate under active Type II exhaust (350+ CFM), replace visibly flaking or sagging coils immediately, and never brush hot coils with steel wool.',
    ],
    safetyNotes: [
      'OSHA 29 CFR 1910.1026 sets the 8-hour TWA Cr(VI) Permissible Exposure Limit at 5.0 µg/m³ (Action Level 2.5 µg/m³); EPA IRIS cites chronic inhalation RfCs of 0.008 µg/m³ (chromic acid mists/aerosols) and 0.1 µg/m³ (Cr(VI) particulates).',
      'IARC classifies hexavalent chromium [Cr(VI)] as Group 1 (carcinogenic to humans); inspect older open-coil units closely for flaky green-gray residue.',
      'No emitter design eliminates crumb-tray fire risk: radiant heat raises neglected 8-hour crumb beds to ~218°C (acrolein smoldering) and multi-day butter-soaked beds to ~295°C (PAHs and NFPA 96 violation).',
      'If a quartz glass tube cracks, lock out power and replace immediately to prevent glass fragments falling onto passing food.',
    ],
    faqs: [
      {
        question: 'Do bare nichrome toaster wires shed harmful chromium into toast?',
        answer: 'Intact heating wires primarily form a thin protective chromium oxide (Cr₂O₃) skin. However, high-duty thermal cycling and vibration on bare NiCr 80/20 coils can flake oxide particles over the belt, and high-temperature airflow (>320°C) raises trace Cr(VI) volatility risks compared with sealed Calrod or quartz emitters.',
      },
      {
        question: 'Are quartz infrared toaster tubes better than sheathed Calrod elements?',
        answer: 'Both isolate the glowing resistance wire so zero metal spallation occurs. Calrod Incoloy 800 tubes excel for durability (~12,000 hr) and gentler, even browning, whereas quartz tubes deliver much higher radiative flux (58 kW/m²) for rapid express toasting but require accurate belt speeds to avoid charring.',
      },
      {
        question: 'How often should commercial conveyor toaster crumb trays be cleaned?',
        answer: 'Empty and wipe crumb trays at least hourly (keeping buildup under 5 g) during heavy breakfast or bun service. An 8-hour uncleaned tray can reach ~218°C and release irritating acrolein smoke, while multi-day buildup with butter drips reaches ~295°C and poses an NFPA 96 fire risk.',
      },
    ],
    relatedComparisons: [
      'light-golden-toast-vs-dark-charred-toast-acrylamide',
      'pop-up-toaster-vs-toaster-oven',
      'sourdough-bread-vs-yeast-bread-toasting-acrylamide',
      '304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier',
    ],
    relatedItems: [
      '/tools/commercial-conveyor-toaster-modeler/',
      '/tools/toaster-element-acrylamide-safety-simulator/',
    ],
    technicalSpecs: compareSpecs['bare-nichrome-vs-sheathed-quartz-conveyor-toaster'],
  },
  {
    slug: 'light-golden-toast-vs-dark-charred-toast-acrylamide',
    category: 'cooking-method',
    item1: 'Light-Golden Toasted Soft Bread (EU 2017/2158 Mitigation)',
    item2: 'Dark-Browned / Charred Toast (>200°C High-Dwell)',
    winner: 'item1',
    verdict: 'Light-golden toast wins cleanly for lower chemical exposure while preserving crisp texture and flavor. Acrylamide (IARC Group 2A) forms rapidly via the Maillard reaction between free asparagine and reducing sugars once bread crusts dry out above 120°C–140°C and surges sharply past 185°C–200°C. Commission Regulation (EU) 2017/2158 Annex IV sets soft-bread benchmark levels at 50 µg/kg for wheat-based soft bread and 100 µg/kg for other soft bread—far tighter than crackers or roast coffee (400 µg/kg)—making light browning and anti-jam conveyor speed control essential.',
    table: [
      {
        aspect: 'Peak Crust Temperature',
        item1Value: '~155°C–182°C (standard 30 s commercial pass)',
        item2Value: '~215°C–265°C (prolonged dark cycle or stalled conveyor jam)',
      },
      {
        aspect: 'EU 2017/2158 Soft-Bread Benchmark',
        item1Value: 'Designed to stay near/below 50 µg/kg (wheat) or 100 µg/kg (other soft bread)',
        item2Value: 'High risk of exceeding Annex IV soft-bread benchmark ceilings multiple times',
      },
      {
        aspect: 'Acrylamide & Pyrolysis Formation',
        item1Value: 'Low–moderate Maillard browning with retained interior crumb moisture',
        item2Value: 'Exponential acrylamide spike plus bitter PAH/acrolein surface charring',
      },
      {
        aspect: 'Bread Formulation Sensitivity',
        item1Value: 'Sourdough (pH 4.2–4.5) cuts acrylamide ~55%–65% vs. standard white bread',
        item2Value: 'Brioche (2.45× sugar factor) & GF rice/potato loaves (1.65×) char very fast',
      },
      {
        aspect: 'Texture & Flavor Profile',
        item1Value: 'Crisp exterior, sweet toasted grain aroma, soft interior crumb',
        item2Value: 'Bitter acrid crust, dry brittle interior, burnt grease/crumb off-notes',
      },
      {
        aspect: 'Operational Control',
        item1Value: 'Moderate dial / 30 s belt speed + color-card checks',
        item2Value: 'Max-heat setting or unmonitored belt slowdown/chute jam',
      },
    ],
    item1Pros: [
      'Minimizes IARC Group 2A acrylamide formation without sacrificing toasted crunch',
      'Aligned with Commission Regulation (EU) 2017/2158 Annex IV soft-bread mitigation goals',
      'Preserves pleasant grain aromatics and internal crumb tenderness',
    ],
    item2Pros: [
      'Stronger roasted bitterness favored by a small subset of recipes (e.g., stout pairings)',
      'Dries high-moisture breads thoroughly for ultra-rigid open-faced toppings',
    ],
    useCases: [
      'Daily home breakfast toast: stop at a light-to-medium golden shade—follow the classic food-safety rule: "go for gold, not brown or black."',
      'Commercial breakfast buffets: calibrate conveyor speed using visual color charts and lower dwell time for high-sugar brioche buns (11.5% sugar) and gluten-free starch loaves.',
      'Lower-acrylamide swap: choose long-fermented sourdough bread (low pH depletes free sugars and slows Schiff-base reactions by ~55%–65%).',
    ],
    safetyNotes: [
      'Verify EU 2017/2158 Annex IV category numbers carefully: wheat-based soft bread is 50 µg/kg and other soft bread is 100 µg/kg—do not confuse them with crispbread/biscuits (350 µg/kg), non-potato crackers or roast coffee (400 µg/kg), or French fries (500 µg/kg).',
      'IARC classifies acrylamide as Group 2A (probably carcinogenic to humans), so both EU regulators and the U.S. FDA recommend ALARA reduction during browning.',
      'If a slice comes out blackened, scrape off charred areas or discard the slice rather than masking bitter pyrolysis compounds with butter or jam.',
      'Avoid using toaster settings meant for frozen dense bagels on thin dry slices; moisture loss accelerates crust runaway toward 265°C.',
    ],
    faqs: [
      {
        question: 'Is slightly burnt toast dangerous to eat?',
        answer: 'Occasional dark toast is unlikely to cause acute harm, but repeated consumption of charred starchy foods raises dietary intake of acrylamide (IARC Group 2A) and surface pyrolysis compounds. Scraping off black patches and aiming for a light-golden shade is the easiest practical mitigation step.',
      },
      {
        question: 'What is the real EU acrylamide benchmark for soft bread?',
        answer: 'Under Commission Regulation (EU) 2017/2158 Annex IV, the benchmark level is 50 µg/kg for wheat-based soft bread and 100 µg/kg for soft bread other than wheat-based. Higher numbers such as 350 µg/kg apply to crispbread/biscuits and 400 µg/kg apply to crackers and roast coffee.',
      },
      {
        question: 'Why does brioche or gluten-free toast burn so much faster than sourdough?',
        answer: 'Enriched brioche contains high reducing sugars (~11.5%), accelerating Maillard browning at lower temperatures, while gluten-free rice/potato starch loaves carry elevated free asparagine (~320 mg/kg) and lose moisture fast. Traditional sourdough lowers pH (~4.2–4.5) and consumes free sugars, cutting acrylamide formation by roughly 55%–65%.',
      },
    ],
    relatedComparisons: [
      'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
      'sourdough-bread-vs-yeast-bread-toasting-acrylamide',
      'pop-up-toaster-vs-toaster-oven',
      'fridge-vs-counter-bread',
    ],
    relatedItems: [
      '/tools/commercial-conveyor-toaster-modeler/',
      '/tools/toaster-element-acrylamide-safety-simulator/',
    ],
    technicalSpecs: compareSpecs['light-golden-toast-vs-dark-charred-toast-acrylamide'],
  },
  {
    slug: '304-316l-stainless-vs-decorative-metal-food-contact',
    category: 'container-material',
    item1: 'Passivated 304 / 316L Food-Grade Stainless Steel',
    item2: 'Uncertified Decorative / Coated Metal Food-Contact Pieces (EU RASFF #2026.10974)',
    winner: 'item1',
    verdict: 'Passivated 304 (18/8) and 316L stainless steel win unconditionally over uncertified decorative metal items placed in food or drinks. On December 9, 2026, France issued EU RASFF Alert #2026.10974 after decorative metal balls imported from China leached 143.9 mg/kg of iron—3.6× above the 40 mg/kg ALARA Specific Release Limit (SRL) under EDQM 2nd Ed. (2024) / Council of Europe Resolution CM/Res(2020)9—reaching 10 markets. Documented food-grade 304/316L steel forms a stable chromium oxide passive layer that resists acidic, hot, and salty foods.',
    table: [
      {
        aspect: 'Iron Migration vs. CoE 40 mg/kg SRL',
        item1Value: 'Typically far below 40 mg/kg when properly passivated and intact',
        item2Value: 'EU RASFF #2026.10974 measured 143.9 mg/kg Fe (3.6× the ALARA ceiling)',
      },
      {
        aspect: 'Food-Contact Traceability',
        item1Value: 'Documented AISI 304/316L mill cert, NSF/ANSI 51 & EU DoC compliance',
        item2Value: 'Decorative/novelty labeling often omits food-simulant migration testing',
      },
      {
        aspect: 'Corrosion in Acidic / Salty Foods',
        item1Value: 'High (316L adds 2%–3% Mo to resist brines, vinegar, and lemon juice)',
        item2Value: 'Poor — thin plating flakes off, exposing reactive ferrous cores',
      },
      {
        aspect: 'Multi-Metal Safety (CoE SRLs)',
        item1Value: 'Screened against Ni (0.14), Cr(III) (1.0), Mn (0.55) & As (0.002 mg/kg)',
        item2Value: 'Unknown alloy composition risks Fe, Mn, Pb, or Cd leaching into food',
      },
      {
        aspect: 'Thermal & Dishwasher Durability',
        item1Value: 'Oven-, boiling-, and dishwasher-safe without coating failure',
        item2Value: 'Alkaline detergent and heat pit decorative plating rapidly',
      },
      {
        aspect: 'Market Enforcement Status',
        item1Value: 'Standard global commercial & home food-contact benchmark',
        item2Value: 'RASFF #2026.10974 triggered withdrawal, relabeling & tracing (10 markets)',
      },
    ],
    item1Pros: [
      'Passive Cr₂O₃ film protects against iron, rust, and metallic off-flavors in food',
      'Backed by clear CoE CM/Res(2020)9, Reg. (EC) 1935/2004, and NSF/ANSI 51 specifications',
      'Reusable indefinitely in hot dishes, cold drinks, and high-temp dishwashers',
    ],
    item2Pros: [
      'Inexpensive for strictly non-food centerpiece or tabletop visual display',
      'Wide novelty shapes and finishes when kept completely separated from edible items',
    ],
    useCases: [
      'Pastry toppers, whiskey cooling spheres, cake rings, and cocktail picks: buy exclusively certified 304 or 316L stainless steel marked food-contact safe.',
      'High-acid or salty recipes (citrus garnishes, brines, tomato reductions): choose molybdenum-alloyed 316L for maximum pitting resistance.',
      'Decorative spheres or metallic holiday ornaments: treat as display-only props separated by parchment or never touching food.',
    ],
    safetyNotes: [
      'EU RASFF Alert #2026.10974 (Dec 9, 2026, notified by France; origin China) tracked affected metal decorative balls across 10 markets: Belgium, Bulgaria, France, Germany, Poland, Portugal, Romania, Spain, Switzerland, and Côte d’Ivoire.',
      'The 40 mg/kg iron SRL under EDQM 2nd Ed. (2024) / CoE CM/Res(2020)9 is an ALARA (As Low As Reasonably Achievable) limit set to protect food quality and public health—exceeding it signals inadequate metal formulation or passivation.',
      'Key parallel CoE CM/Res(2020)9 SRLs for food-contact metals include nickel 0.14 mg/kg, chromium(III) 1.0 mg/kg, manganese 0.55 mg/kg (tightened from 1.8 mg/kg), and arsenic 0.002 mg/kg.',
      'Individuals with hereditary hemochromatosis or iron overload disorders are especially advised to avoid uncertified reactive metal leaching.',
    ],
    faqs: [
      {
        question: 'Why did EU RASFF #2026.10974 recall metal decorative balls for iron migration?',
        answer: 'French testing detected 143.9 mg/kg of iron migrating from Chinese-made metal decorative balls—3.6× higher than the 40 mg/kg Specific Release Limit established by the EDQM 2nd Edition (2024) / Council of Europe Resolution CM/Res(2020)9. Authorities initiated withdrawal, relabeling, and distribution tracing across 10 markets.',
      },
      {
        question: 'Is 40 mg/kg of iron a poisoning limit or a quality/safety benchmark?',
        answer: 'It is an ALARA (As Low As Reasonably Achievable) technical release limit rather than an acute toxicity threshold. Good manufacturing of food-contact metals easily stays well below 40 mg/kg, so releasing 143.9 mg/kg indicates unstable, non-passivated material unsuitable for food contact.',
      },
      {
        question: 'Should I choose 304 or 316L stainless steel for kitchen accessories?',
        answer: 'Food-grade 304 (18/8) stainless steel is ideal for most everyday utensils, baking rings, and drinkware. Upgrade to 316L stainless steel—which contains 2%–3% molybdenum—if the piece sits in salty brines, acidic citrus/vinegar, or harsh commercial dishwashing environments.',
      },
    ],
    relatedComparisons: [
      '304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier',
      '420-stainless-knife-vs-rust-prone-carbon-steel-knife',
      '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan',
      'raw-cast-iron-vs-stainless-steel-acidic-tomato-sauce',
    ],
    relatedItems: [
      '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      '/tools/product-recalls-scanner/',
    ],
    technicalSpecs: compareSpecs['304-316l-stainless-vs-decorative-metal-food-contact'],
  },
  {
    slug: 'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box',
    category: 'container-material',
    item1: 'Virgin-Fiber Food-Grade Corrugated Pizza Box (BfR XXXVI Compliant)',
    item2: 'Unlined Recycled-Cardboard Pizza Box (EU RASFF #2026.11025)',
    winner: 'item1',
    verdict: 'Virgin-fiber food-grade corrugated pizza boxes (or boxes with a verified virgin/PFAS-free functional barrier) win over unlined recycled paperboard for direct hot, greasy pizza contact. On December 10, 2026, France issued serious EU RASFF Alert #2026.11025 flagging lead alongside DBP (high), DEHP, and DIBP phthalates in paper/cardboard pizza boxes from Romania. Recycled pulp streams frequently carry residual inks, adhesives, plasticizers, and heavy metals that migrate rapidly under 65°C–85°C melted-cheese fat contact.',
    table: [
      {
        aspect: 'Heavy Metal (Lead) Compliance',
        item1Value: 'Traceable virgin pulp tested to BfR Rec. XXXVI (cold-water Pb ≤10 µg/L, Cd ≤5 µg/L)',
        item2Value: 'EU RASFF #2026.11025 flagged excessive lead in pizza boxes (FR alert, Dec 10, 2026)',
      },
      {
        aspect: 'Ortho-Phthalates (DBP, DEHP, DIBP)',
        item1Value: 'No recycled-ink plasticizer hitchhikers; screened free of restricted phthalates',
        item2Value: 'High DBP plus DEHP & DIBP detected; exceeds plastic alignment limits (EU 2023/1442)',
      },
      {
        aspect: 'Hot-Fat Migration Dynamics',
        item1Value: 'Low background contaminant load even when pizza grease soaks into corrugated flutes',
        item2Value: 'Hot oils extract lipophilic phthalates & ink residues straight into the crust',
      },
      {
        aspect: 'Testing Burden (BfR XXXVI)',
        item1Value: 'Standard food-contact fiber purity + Declaration of Conformity (DoC)',
        item2Value: 'Requires strict quantitative phthalate, heavy metal & functional-barrier verification',
      },
      {
        aspect: 'Circularity / Sustainability Strategy',
        item1Value: 'Single virgin food-contact inner liner maximizes safety while recycling outer shell',
        item2Value: 'Best reserved strictly for dry secondary outer cartons with zero greasy contact',
      },
      {
        aspect: 'PFAS Considerations',
        item1Value: 'Verify uncoated or PFAS-free aqueous barrier (EU PPWR active Aug 12, 2026)',
        item2Value: 'Legacy fluorinated coatings & mixed recycled stock compound chemical risk',
      },
    ],
    item1Pros: [
      'Avoids legacy ink, adhesive, lead, and DBP/DEHP/DIBP contamination from mixed paper recycling',
      'Complies cleanly with BfR Recommendation XXXVI (Pb ≤10 µg/L) and FDA 21 CFR § 176.170',
      'Supports safer hot takeout delivery without requiring plastic cling wrap',
    ],
    item2Pros: [
      'Lower raw fiber cost and strong circular economy fit for dry non-fatty outer packaging',
      'Acceptable when paired with a certified virgin-fiber greaseproof inner sheet (PFAS-free)',
    ],
    useCases: [
      'Direct hot pizza, calzones, and garlic knots: insist on a virgin-fiber food-contact bottom sheet or BfR XXXVI-compliant virgin corrugated box.',
      'Sustainability-focused pizzerias: keep recycled board for outer structural layers, inserting a thin unbleached PFAS-free virgin parchment or corrugated pad underneath.',
      'Leftover pizza storage at home: remove slices from the greasy takeout carton promptly and store/reheat on glass, ceramic, or stainless steel.',
    ],
    safetyNotes: [
      'EU RASFF Alert #2026.11025 (Dec 10, 2026, notified by France; origin Romania) reported a serious risk involving lead plus DBP (high), DEHP, and DIBP in paper and cardboard pizza boxes.',
      'Under German BfR Recommendation XXXVI for food-contact paper and board, cold-water aqueous extract limits cap lead at ≤10 µg/L (0.01 mg/L) and cadmium at ≤5 µg/L, with mandatory phthalate scrutiny when recycled fibers are included.',
      'While Commission Regulation (EU) 2023/1442 directly governs plastics (setting DBP SML at 0.12 mg/kg and DEHP SML at 0.6 mg/kg with tighter cumulative Group 36 sum limits), European risk assessors cross-check paperboard phthalate migration against these same benchmarks under Reg. (EC) 1935/2004.',
      'Never reheat takeout pizza inside any cardboard box in an oven or microwave; heat accelerates volatile migration and creates scorch/fire hazards.',
    ],
    faqs: [
      {
        question: 'Why did pizza boxes trigger an alert for lead and phthalates?',
        answer: 'Recycled paper and cardboard can carry unintended contaminants from historical printing inks, glues, and coatings—such as lead, DBP, DEHP, and DIBP. In December 2026, EU RASFF #2026.11025 (France) issued a serious alert on pizza boxes from Romania for lead and elevated phthalates.',
      },
      {
        question: 'Are all recycled pizza boxes unsafe for food?',
        answer: 'Not automatically—BfR Recommendation XXXVI permits recycled fibers if strictly tested for heavy metals (Pb ≤10 µg/L), phthalates, and mineral oils, or separated from food by a certified functional barrier. Uncertified unlined recycled board touching hot, oily crusts poses the highest migration risk.',
      },
      {
        question: 'Should I store leftover pizza in the cardboard box overnight?',
        answer: 'No. Beyond drying out the crust and taking excess fridge space, prolonged fatty contact increases contaminant transfer from the carton and lets damp board harbor odors. Transfer slices into an airtight glass or stainless-steel container and reheat in a skillet or oven on bare metal/stone.',
      },
    ],
    relatedComparisons: [
      'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      'unbleached-cotton-butchers-twine-vs-polyester-cooking-twine',
      'microwave-vs-oven-reheating-pizza',
      'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
    ],
    relatedItems: [
      '/tools/kitchen-plastic-leaching-checker/',
      '/tools/product-recalls-scanner/',
    ],
    technicalSpecs: compareSpecs['virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box'],
  },
  {
    slug: 'riveted-pan-handle-vs-screw-cap-pan-handle',
    category: 'container-material',
    item1: 'Solid Riveted or Welded Stainless Pan Handle',
    item2: 'Hollow Screw-Cap Pan Handle (CPSC Recall #26-377)',
    winner: 'item1',
    verdict: 'Solid riveted or fully welded stainless-steel pan handles win decisively over decorative screw-cap handle assemblies. On April 2, 2026, U.S. CPSC Recall #26-377 recalled ~740,000 sets of Granitestone Diamond Pro Blue 2-piece sauté pans (10" & 11.5", UPC 0-80313-08131-6) after 98 reports of the metal cap covering the handle screw detaching and forcefully ejecting during heating—causing bruising and minor burn injuries. Monolithic solid rivets and sanitary spot/laser welds carry zero hollow screw caps to loosen, trap steam, or pop off.',
    table: [
      {
        aspect: 'Recall & Ejection Hazard',
        item1Value: 'No hollow detachable screw cap; solid permanent mechanical or welded bond',
        item2Value: 'CPSC #26-377 (~740,000 sets): 98 cap-ejection reports with burns & bruising',
      },
      {
        aspect: 'Thermal Expansion Resilience',
        item1Value: 'Solid stainless rivets/welds handle 260°C+ oven & broiler cycling cleanly',
        item2Value: 'Differential expansion & trapped moisture pressurize screw caps when heated',
      },
      {
        aspect: 'Structural Load Strength',
        item1Value: 'High shear/cantilever margin for heavy sauté pans full of hot oil or stock',
        item2Value: 'Threaded fasteners can gradually back out under repeated heat-shock cycles',
      },
      {
        aspect: 'Interior Hygiene & Cleaning',
        item1Value: 'Welded: completely flush | Riveted: tiny crevices require attentive scrubbing',
        item2Value: 'Seamless look hides a trapped cavity behind the cap vulnerable to moisture',
      },
      {
        aspect: 'Long-Term Serviceability',
        item1Value: 'Decades-long service life without annual screw tightening',
        item2Value: 'Hidden bolt makes loosening impossible to spot until failure or ejection',
      },
      {
        aspect: 'Recall Remedy Verification',
        item1Value: 'Not affected by CPSC #26-377; still inspect older pans for loose rivets',
        item2Value: 'Granitestone #26-377: full refund via 888-230-6698 / granitestone.com (return req.)',
      },
    ],
    item1Pros: [
      'Zero risk of decorative screw caps detaching or ejecting like projectiles over hot stoves',
      'Endures high-heat stovetop searing and oven finishing safely (check grip material limits)',
      'Welded stainless designs combine permanent structural strength with smooth rivet-free interiors',
    ],
    item2Pros: [
      'Lower assembly cost and fast replacement if a simple exposed handle screw loosens',
      'Produces a smooth interior cooking surface without protruding rivet heads',
    ],
    useCases: [
      'Everyday sauté pans and skillets: choose fully welded stainless handles for flush cleaning or dual-riveted solid stainless handles for maximum mechanical fail-safety.',
      'Checking your current cookware cabinet: inspect blue Granitestone 10" and 11.5" sauté pan sets with silver handles against UPC 0-80313-08131-6 immediately.',
      'Oven-to-table high-heat cooking: avoid hollow plastic/capped handle seams that trap wash water and expand violently in preheated ovens.',
    ],
    safetyNotes: [
      'U.S. CPSC Recall #26-377 (Apr 2, 2026) covers ~740,000 sets of Granitestone Diamond Pro Blue 2-piece stainless-steel sauté pans (10" & 11.5", silver handles, UPC 0-80313-08131-6), imported by E Mishan & Sons, Inc. (EMSON).',
      'Affected pans were sold at Costco, Costco.com, Walmart.com, and Amazon.com from August 2021 through February 2026 for about $40.',
      'Stop using recalled pans immediately and contact E Mishan & Sons for a full refund at 888-230-6698 or www.granitestone.com ("RECALL INFORMATION"; pan return is required).',
      'For any pan with a wobbly handle—riveted or screwed—retire it from service until repaired; a sudden handle failure over boiling liquid causes severe scald burns.',
    ],
    faqs: [
      {
        question: 'Which Granitestone pans are included in CPSC Recall #26-377?',
        answer: 'Recall #26-377 covers roughly 740,000 sets of Granitestone Diamond Pro Blue 2-piece stainless-steel sauté pans (10-inch and 11.5-inch sizes with silver handles and UPC 0-80313-08131-6), sold at Costco, Costco.com, Walmart.com, and Amazon.com from August 2021 through February 2026 for about $40.',
      },
      {
        question: 'How do I claim a refund for recalled Granitestone Diamond Pro Blue pans?',
        answer: 'Stop using the pans immediately and call E Mishan & Sons at 888-230-6698 or visit www.granitestone.com and click "RECALL INFORMATION". A full refund is issued after returning the recalled pans.',
      },
      {
        question: 'Are welded pan handles safer than riveted pan handles?',
        answer: 'Both solid stainless rivets and full-circumference welded handles eliminate the hollow screw-cap ejection hazard. Rivets provide an unmistakable mechanical backup if inspected for looseness, while commercial-grade welded handles eliminate food-trap crevices around rivet heads inside the pan.',
      },
    ],
    relatedComparisons: [
      'cast-iron-vs-stainless-steel',
      'nonstick-vs-stainless-pan',
      'ceramic-nonstick-vs-teflon-ptfe-pans',
      'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
    ],
    relatedItems: [
      '/tools/product-recalls-scanner/',
      '/tools/pan-scratch-inspector/',
    ],
    technicalSpecs: compareSpecs['riveted-pan-handle-vs-screw-cap-pan-handle'],
  },
];

const esComparisons = [
  {
    slug: 'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
    category: 'appliance-safety',
    item1: 'Emisores de Nicrom Desnudo (NiCr 80/20) en Tostador de Cinta',
    item2: 'Tubos Calrod Blindados (Incoloy 800) y Cuarzo Infrarrojo',
    winner: 'item2',
    verdict: 'Los tubos Calrod blindados de Incoloy 800 y los emisores herméticos de cuarzo infrarrojo superan claramente al nicrom desnudo NiCr 80/20 en seguridad alimentaria y durabilidad comercial. El alambre expuesto sufre microdesprendimiento de escamas de óxido Cr₂O₃ por ciclos térmicos directamente sobre el pan, elevando el riesgo de trazas de Cr(VI) bajo flujo de aire caliente (>320°C). Los tubos sellados en MgO (~12.000 h) y los filamentos en cuarzo hermético ofrecen desprendimiento metálico nulo, manteniendo siempre la limpieza horaria de la bandeja de migas.',
    table: [
      { aspect: 'Encapsulado y Desprendimiento', item1Value: 'Alambre expuesto sobre la cinta; alto riesgo de escamas de Cr₂O₃', item2Value: 'Cero desprendimiento: resistencia sellada en MgO (Calrod) o vidrio de cuarzo' },
      { aspect: 'Temperatura y Pico IR', item1Value: '~780°C | 2,75 µm pico IR | 42,5 kW/m²', item2Value: 'Calrod: ~620°C (3,25 µm, 26,8 kW/m²) | Cuarzo: ~950°C (2,35 µm, 58,0 kW/m²)' },
      { aspect: 'Riesgo de Cr(VI)', item1Value: 'Elevado con aire >320°C; OSHA PEL 5,0 / AL 2,5 µg/m³', item2Value: 'Nulo por contacto directo aire-filamento (emisor sellado)' },
      { aspect: 'Vida Útil Comercial', item1Value: '~3.500 horas (requiere cambios frecuentes por pandeo)', item2Value: 'Calrod: ~12.000 horas | Cuarzo: ~5.000 horas (revisar integridad del tubo)' },
      { aspect: 'Control de Tostado', item1Value: 'Respuesta rápida pero irregular si la cinta se ralentiza', item2Value: 'Calrod: tostado muy uniforme | Cuarzo: requiere calibración estricta de velocidad' },
      { aspect: 'Riesgo de Incendio en Migas', item1Value: 'Alto sobre 200°C si se descuida (~295°C tras varios días, NFPA 96)', item2Value: 'Mismo riesgo de pirólisis si no se vacía la bandeja cada hora (<5 g)' },
    ],
    item1Pros: [
      'Menor coste inicial y sustitución sencilla de bobinas individuales',
      'Calentamiento rápido para servicio intermitente de desayunos',
      'Inspección visual directa de deformaciones o contacto con restos',
    ],
    item2Pros: [
      'Elimina el desprendimiento metálico y la vía directa de Cr(VI) en el flujo de aire',
      'Los tubos Calrod Incoloy 800 duran hasta ~3,4× más (~12.000 vs. ~3.500 h)',
      'El cuarzo infrarrojo logra gran rapidez con superficies fáciles de limpiar',
    ],
    useCases: [
      'Hoteles, hospitales y cafeterías de alto volumen: prioriza Calrod Incoloy 800 por su fiabilidad y ausencia de partículas metálicas.',
      'Líneas rápidas de pan para hamburguesa (15 s): el cuarzo funciona muy bien con control preciso de cinta y protectores intactos.',
      'Equipos antiguos de nicrom desnudo: opera bajo extracción Tipo II (350+ CFM) y sustituye de inmediato bobinas caídas o descascarilladas.',
    ],
    safetyNotes: [
      'OSHA 29 CFR 1910.1026 fija el límite PEL de Cr(VI) en 5,0 µg/m³ (TWA 8 h; AL 2,5 µg/m³); EPA IRIS indica RfC de 0,008 µg/m³ (nieblas ácidas) y 0,1 µg/m³ (partículas).',
      'IARC clasifica el cromo hexavalente [Cr(VI)] en el Grupo 1 (carcinógeno humano).',
      'Ningún emisor evita el fuego por migas: un turno de 8 h sin limpiar alcanza ~218°C (acroleína) y varios días con mantequilla llegan a ~295°C (PAH, infracción NFPA 96).',
      'Si un tubo de cuarzo se agrieta, desconecta el equipo y reemplázalo de inmediato para evitar fragmentos de vidrio en el pan.',
    ],
    faqs: [
      { question: '¿Las resistencias desnudas de nicrom sueltan cromo al pan?', answer: 'El alambre forma normalmente una capa de óxido Cr₂O₃, pero los ciclos térmicos y la vibración pueden desprender escamas sobre la cinta y aumentar la volatilidad de trazas de Cr(VI) por encima de 320°C frente a emisores sellados.' },
      { question: '¿Es mejor el cuarzo infrarrojo que el tubo Calrod?', answer: 'Ambos sellan el filamento evitando desprendimiento metálico. Calrod destaca en durabilidad (~12.000 h) y tostado uniforme; el cuarzo aporta mayor flujo radiante (58 kW/m²) para alta velocidad, exigiendo ajustar bien la cinta.' },
      { question: '¿Cada cuánto se debe vaciar la bandeja de migas comercial?', answer: 'Al menos cada hora (<5 g acumulados) durante servicio intenso. Tras 8 h puede llegar a ~218°C liberando acroleína, y tras varios días con mantequilla alcanza ~295°C con riesgo de incendio NFPA 96.' },
    ],
    relatedComparisons: ['light-golden-toast-vs-dark-charred-toast-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', '304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['bare-nichrome-vs-sheathed-quartz-conveyor-toaster'],
  },
  {
    slug: 'light-golden-toast-vs-dark-charred-toast-acrylamide',
    category: 'cooking-method',
    item1: 'Pan Blando Tostado Dorado Claro (Mitigación UE 2017/2158)',
    item2: 'Tostada Oscura o Carbonizada (>200°C Tiempo Prolongado)',
    winner: 'item1',
    verdict: 'El tostado dorado claro gana claramente en seguridad química sin sacrificar el toque crujiente. La acrilamida (IARC Grupo 2A) se dispara mediante la reacción de Maillard a partir de asparagina libre y azúcares reductores cuando la corteza se seca por encima de 120°C–140°C y se acelera bruscamente sobre 185°C–200°C. El Reglamento (UE) 2017/2158 Anexo IV fija niveles de referencia para pan blando de trigo en 50 µg/kg y otros panes blandos en 100 µg/kg (muy por debajo de galletas saladas o café tostado: 400 µg/kg).',
    table: [
      { aspect: 'Temperatura Pico en Corteza', item1Value: '~155°C–182°C (paso comercial estándar de 30 s)', item2Value: '~215°C–265°C (ciclo oscuro largo o atasco en cinta)' },
      { aspect: 'Referencia UE 2017/2158 Pan Blando', item1Value: 'Orientado a mantenerse ≤50 µg/kg (trigo) o 100 µg/kg (otros)', item2Value: 'Alto riesgo de multiplicar el límite de referencia del Anexo IV' },
      { aspect: 'Formación de Acrilamida y Pirólisis', item1Value: 'Reacción de Maillard baja-moderada con miga húmeda', item2Value: 'Pico exponencial de acrilamida más PAH y acroleína amargos' },
      { aspect: 'Sensibilidad según el Tipo de Pan', item1Value: 'Masa madre (pH 4,2–4,5) reduce acrilamida ~55%–65%', item2Value: 'Brioche (2,45×) y panes sin gluten de arroz/patata (1,65×) se queman rápido' },
      { aspect: 'Textura y Sabor', item1Value: 'Exterior crujiente, aroma agradable a cereal y miga tierna', item2Value: 'Corteza amarga, miga seca y notas a quemado' },
      { aspect: 'Control Operativo', item1Value: 'Dial moderado / velocidad 30 s y carta de color', item2Value: 'Potencia máxima o atascos sin vigilancia' },
    ],
    item1Pros: [
      'Minimiza la exposición a acrilamida (Grupo 2A IARC) manteniendo textura crujiente',
      'Cumple los criterios de mitigación del Reglamento (UE) 2017/2158 Anexo IV para pan blando',
      'Conserva el dulzor natural del grano y la suavidad interior',
    ],
    item2Pros: [
      'Matiz amargo intenso deseado solo en maridajes culinarios puntuales',
      'Secado total útil si se busca una base extremadamente rígida',
    ],
    useCases: [
      'Desayuno diario en casa: retira la tostada en tono dorado claro (“dorado, no marrón ni negro”).',
      'Buffets y restaurantes: usa cartas visuales de color y acorta el tiempo para brioche (11,5% azúcar) y panes sin gluten.',
      'Alternativa más segura: elige pan de masa madre de fermentación larga (el pH bajo reduce azúcares libres y baja la acrilamida ~55%–65%).',
    ],
    safetyNotes: [
      'No confundas categorías del Anexo IV (UE 2017/2158): pan blando de trigo = 50 µg/kg, otro pan blando = 100 µg/kg, pan crujiente/galletas = 350 µg/kg, crackers/café tostado = 400 µg/kg, patatas fritas = 500 µg/kg.',
      'IARC clasifica la acrilamida como Grupo 2A (probablemente carcinógena para humanos); aplica siempre el principio ALARA.',
      'Si una rebanada se quema, raspa la capa negra o descártala en lugar de cubrir el sabor con mantequilla o mermelada.',
      'Evita usar el modo de bagel congelado en rebanadas finas y secas para impedir picos cercanos a 265°C.',
    ],
    faqs: [
      { question: '¿Es peligroso comer tostadas ligeramente quemadas?', answer: 'Un consumo ocasional rara vez genera riesgo agudo, pero repetirlo habitualmente incrementa la ingesta de acrilamida (Grupo 2A) y compuestos de pirólisis. Raspar las zonas negras y optar por tono dorado claro es lo más práctico.' },
      { question: '¿Cuál es el nivel real de acrilamida de la UE para el pan blando?', answer: 'El Reglamento (UE) 2017/2158 Anexo IV establece 50 µg/kg para pan blando de trigo y 100 µg/kg para otros panes blandos. Los valores de 350 y 400 µg/kg corresponden a pan crujiente/galletas o crackers y café tostado.' },
      { question: '¿Por qué el brioche y el pan sin gluten se queman más rápido que la masa madre?', answer: 'El brioche contiene altos azúcares reductores (~11,5%) y el pan sin gluten de arroz/patata presenta más asparagina libre (~320 mg/kg) y pérdida rápida de agua. La masa madre baja el pH (~4,2–4,5), reduciendo la acrilamida ~55%–65%.' },
    ],
    relatedComparisons: ['bare-nichrome-vs-sheathed-quartz-conveyor-toaster', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'fridge-vs-counter-bread'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['light-golden-toast-vs-dark-charred-toast-acrylamide'],
  },
  {
    slug: '304-316l-stainless-vs-decorative-metal-food-contact',
    category: 'container-material',
    item1: 'Acero Inoxidable Alimentario Pasivado 304 / 316L',
    item2: 'Piezas Metálicas Decorativas No Certificadas (EU RASFF #2026.10974)',
    winner: 'item1',
    verdict: 'El acero inoxidable 304 (18/8) y 316L pasivado vence sin discusión frente a adornos metálicos no certificados en contacto con alimentos. El 9 de diciembre de 2026, Francia emitió la alerta EU RASFF #2026.10974 tras detectar 143,9 mg/kg de hierro migrado desde bolas decorativas metálicas chinas—3,6× por encima del límite SRL de 40 mg/kg (EDQM 2.ª ed. 2024 / CoE CM/Res(2020)9)—distribuidas en 10 mercados. El acero 304/316L certificado forma una película pasiva estable de Cr₂O₃.',
    table: [
      { aspect: 'Migración de Hierro vs. Límite 40 mg/kg', item1Value: 'Muy por debajo de 40 mg/kg si está pasivado e intacto', item2Value: 'EU RASFF #2026.10974 midió 143,9 mg/kg Fe (3,6× sobre el límite ALARA)' },
      { aspect: 'Trazabilidad Alimentaria', item1Value: 'Certificación AISI 304/316L, NSF/ANSI 51 y DoC europea', item2Value: 'Etiquetado decorativo suele carecer de ensayos de migración' },
      { aspect: 'Resistencia a Ácidos y Sal', item1Value: 'Alta (316L añade 2%–3% Mo frente a salmueras y cítricos)', item2Value: 'Baja: recubrimientos finos se descascarillan exponiendo hierro reactivo' },
      { aspect: 'Control Multimetálico (CoE)', item1Value: 'Controlado frente a Ni (0,14), Cr(III) (1,0), Mn (0,55) y As (0,002 mg/kg)', item2Value: 'Aleación desconocida con riesgo de liberar Fe, Mn, Pb o Cd' },
      { aspect: 'Resistencia Térmica y Lavavajillas', item1Value: 'Apto para horno, ebullición y lavavajillas sin degradarse', item2Value: 'Detergente alcalino y calor pican rápidamente el baño decorativo' },
      { aspect: 'Estado de Control de Mercado', item1Value: 'Estándar mundial de contacto alimentario', item2Value: 'RASFF #2026.10974 activó retirada, reetiquetado y trazabilidad (10 países)' },
    ],
    item1Pros: [
      'Capa pasiva de Cr₂O₃ que evita óxido, hierro en exceso y sabor metálico',
      'Respaldado por CoE CM/Res(2020)9, Reg. (CE) 1935/2004 y NSF/ANSI 51',
      'Reutilizable de forma indefinida en calor, frío y lavavajillas',
    ],
    item2Pros: [
      'Económico únicamente para decoración sin contacto con alimentos',
      'Gran variedad estética si se mantiene aislado de platos comestibles',
    ],
    useCases: [
      'Adornos de pastelería, esferas enfriadoras, aros y palillos: exige siempre 304 o 316L certificado para contacto alimentario.',
      'Preparaciones ácidas o salinas: opta por 316L con molibdeno para máxima resistencia a picaduras.',
      'Bolas o adornos festivos sin símbolo de copa/tenedor: mantenlos fuera del plato o aislados con papel vegetal.',
    ],
    safetyNotes: [
      'La alerta EU RASFF #2026.10974 (9 dic 2026, Francia; origen China) afectó a 10 mercados: Bélgica, Bulgaria, Francia, Alemania, Polonia, Portugal, Rumanía, España, Suiza y Costa de Marfil.',
      'El límite de 40 mg/kg de hierro en EDQM 2.ª ed. (2024) / CoE CM/Res(2020)9 es un umbral ALARA de calidad e inocuidad; 143,9 mg/kg refleja pasivación deficiente.',
      'Otros SRL clave de CoE CM/Res(2020)9: níquel 0,14 mg/kg, cromo(III) 1,0 mg/kg, manganeso 0,55 mg/kg y arsénico 0,002 mg/kg.',
      'Quienes padecen hemocromatosis deben evitar especialmente metales reactivos sin certificación.',
    ],
    faqs: [
      { question: '¿Por qué retiraron las bolas metálicas decorativas en RASFF #2026.10974?', answer: 'Francia detectó 143,9 mg/kg de hierro migrado desde bolas decorativas fabricadas en China, 3,6× sobre el límite de 40 mg/kg del EDQM 2.ª ed. (2024) / CoE CM/Res(2020)9, activando retirada, reetiquetado y trazabilidad en 10 mercados.' },
      { question: '¿40 mg/kg de hierro es un límite de intoxicación aguda?', answer: 'No; es un límite técnico ALARA (lo más bajo razonablemente alcanzable). Los aceros alimentarios bien pasivados quedan muy por debajo de esa cifra, por lo que superar el 360% indica un material inapropiado para alimentos.' },
      { question: '¿Conviene elegir acero 304 o 316L en utensilios de cocina?', answer: 'El acero 304 (18/8) es óptimo para uso doméstico general. Conviene 316L (con 2%–3% de molibdeno) cuando haya salmuera, cítricos, vinagre concentrado o lavados comerciales agresivos.' },
    ],
    relatedComparisons: ['304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier', '420-stainless-knife-vs-rust-prone-carbon-steel-knife', '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', 'raw-cast-iron-vs-stainless-steel-acidic-tomato-sauce'],
    relatedItems: ['/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-316l-stainless-vs-decorative-metal-food-contact'],
  },
  {
    slug: 'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box',
    category: 'container-material',
    item1: 'Caja de Pizza de Fibra Virgen Certificada (BfR XXXVI)',
    item2: 'Caja de Cartón Reciclado Sin Barrera (EU RASFF #2026.11025)',
    winner: 'item1',
    verdict: 'Las cajas de pizza de fibra virgen certificada (o con lámina interior virgen sin PFAS) ganan frente al cartón reciclado sin barrera en contacto directo con pizza caliente y grasa. El 10 de diciembre de 2026, Francia emitió la alerta grave EU RASFF #2026.11025 por plomo y ftalatos DBP (alto), DEHP y DIBP en cajas procedentes de Rumanía. El aceite caliente (65°C–85°C+) arrastra residuos de tintas, adhesivos y plastificantes del papel reciclado directamente a la masa.',
    table: [
      { aspect: 'Cumplimiento de Plomo (Pb)', item1Value: 'Fibra virgen trazable según BfR XXXVI (extracto frío Pb ≤10 µg/L, Cd ≤5 µg/L)', item2Value: 'EU RASFF #2026.11025 detectó plomo excesivo en cajas de Rumanía (10 dic 2026)' },
      { aspect: 'Ftalatos (DBP, DEHP, DIBP)', item1Value: 'Sin plastificantes heredados de tintas recicladas', item2Value: 'DBP elevado más DEHP y DIBP; referencia estricta UE 2023/1442' },
      { aspect: 'Migración por Grasa Caliente', item1Value: 'Carga mínima de contaminantes incluso con aceite filtrado', item2Value: 'La grasa caliente extrae ftalatos lipofílicos y tintas hacia la corteza' },
      { aspect: 'Exigencia de Ensayos (BfR XXXVI)', item1Value: 'Declaración de Conformidad estándar para fibra virgen', item2Value: 'Exige análisis cuantitativo riguroso de ftalatos, metales y barrera' },
      { aspect: 'Estrategia de Sostenibilidad', item1Value: 'Hoja interior virgen + carcasa exterior reciclada segura', item2Value: 'Apta solo como embalaje exterior seco sin contacto graso' },
      { aspect: 'Control PFAS', item1Value: 'Verificar acabado libre de PFAS (Reg. UE PPWR vigente desde 12 ago 2026)', item2Value: 'Riesgo combinado de recubrimientos antiguos y pulpa mezclada' },
    ],
    item1Pros: [
      'Evita la contaminación cruzada por tintas, colas, plomo y ftalatos de papel recuperado',
      'Cumple con BfR XXXVI (Pb ≤10 µg/L) y FDA 21 CFR § 176.170',
      'Protege alimentos grasos calientes sin envoltorios plásticos innecesarios',
    ],
    item2Pros: [
      'Menor coste y buen perfil circular para embalajes exteriores secos',
      'Segura si incluye una lámina interior de fibra virgen certificada sin PFAS',
    ],
    useCases: [
      'Contacto directo con pizza caliente y calzones: exige caja virgen BfR XXXVI o base interior de fibra virgen.',
      'Pizzerías sostenibles: combina exterior reciclado con disco o papel vegetal virgen libre de PFAS.',
      'Sobras en casa: saca las porciones de la caja cuanto antes y guárdalas o recaliéntalas en vidrio o acero.',
    ],
    safetyNotes: [
      'La alerta grave EU RASFF #2026.11025 (10 dic 2026, Francia; origen Rumanía) reportó plomo junto con DBP (alto), DEHP y DIBP en cajas de pizza de papel/cartón.',
      'La Recomendación alemana BfR XXXVI limita en extracto acuoso frío el plomo a ≤10 µg/L (0,01 mg/L) y el cadmio a ≤5 µg/L, con control específico de ftalatos si se emplean fibras recicladas.',
      'El Reglamento (UE) 2023/1442 aplica directamente a plásticos (SML DBP 0,12 mg/kg, DEHP 0,6 mg/kg y suma acumulativa Grupo 36), pero sirve como referencia toxicológica bajo el Reg. (CE) 1935/2004.',
      'No recalientes pizza dentro de la caja de cartón en horno ni microondas.',
    ],
    faqs: [
      { question: '¿Por qué aparecieron plomo y ftalatos en cajas de pizza?', answer: 'La pulpa reciclada puede arrastrar restos de tintas, pegamentos y recubrimientos antiguos con plomo, DBP, DEHP y DIBP. En diciembre de 2026, EU RASFF #2026.11025 alertó sobre cajas procedentes de Rumanía con esos contaminantes.' },
      { question: '¿Todas las cajas recicladas son inseguras?', answer: 'No; BfR XXXVI permite fibras recicladas cuando superan pruebas estrictas de metales (Pb ≤10 µg/L) y ftalatos o cuentan con barrera funcional certificada. El mayor riesgo proviene del cartón reciclado sin certificar en contacto directo con grasa caliente.' },
      { question: '¿Se deben guardar las sobras de pizza dentro de la caja en la nevera?', answer: 'Conviene evitarlo: la grasa prolongada favorece la transferencia de contaminantes y la caja absorbe humedad y olores. Pasa las porciones a un recipiente hermético de vidrio o acero inoxidable.' },
    ],
    relatedComparisons: ['pfas-free-pizza-box-vs-greaseproof-lined-cardboard', 'unbleached-cotton-butchers-twine-vs-polyester-cooking-twine', 'microwave-vs-oven-reheating-pizza', 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box'],
  },
  {
    slug: 'riveted-pan-handle-vs-screw-cap-pan-handle',
    category: 'container-material',
    item1: 'Mango de Acero Inoxidable Remachado o Soldado Sólido',
    item2: 'Mango con Tornillo y Tapa Hueca (Retiro CPSC #26-377)',
    winner: 'item1',
    verdict: 'Los mangos sólidos remachados o soldados vencen claramente frente a los diseños con tapa metálica hueca sobre tornillo. El 2 de abril de 2026, el retiro CPSC #26-377 abarcó ~740.000 juegos de sartenes Granitestone Diamond Pro Blue (10" y 11,5", UPC 0-80313-08131-6) tras 98 reportes de tapas desprendidas y expulsadas con fuerza al calentarse, provocando hematomas y quemaduras leves. Los remaches macizos y la soldadura higiénica carecen de tapas huecas que puedan salir despedidas.',
    table: [
      { aspect: 'Riesgo de Expulsión / Retiro', item1Value: 'Sin tapa hueca desmontable; unión permanente sólida o soldada', item2Value: 'CPSC #26-377 (~740.000 juegos): 98 expulsiones con quemaduras y golpes' },
      { aspect: 'Estabilidad ante Expansión Térmica', item1Value: 'Remaches y soldaduras soportan ciclos >260°C en horno y cocina', item2Value: 'Dilatación diferencial y vapor atrapado disparan la tapa al calentar' },
      { aspect: 'Resistencia Estructural', item1Value: 'Alta seguridad al levantar sartenes llenas de aceite o salsa hirviendo', item2Value: 'El tornillo oculto puede aflojarse gradualmente tras choques térmicos' },
      { aspect: 'Higiene Interior', item1Value: 'Soldado: interior totalmente liso | Remachado: frotar alrededor de remaches', item2Value: 'Aspecto liso exterior pero cavidad oculta tras la tapa que acumula humedad' },
      { aspect: 'Durabilidad a Largo Plazo', item1Value: 'Décadas de uso sin reaprietes', item2Value: 'Imposible detectar aflojamiento interno hasta que falla o salta' },
      { aspect: 'Verificación de Reembolso', item1Value: 'No afectado por CPSC #26-377 (revisar holguras periódicamente)', item2Value: 'Reembolso total vía 888-230-6698 / granitestone.com (devolución obligatoria)' },
    ],
    item1Pros: [
      'Elimina el riesgo de tapas decorativas expulsadas como proyectiles sobre fuego caliente',
      'Soporta salteados de alta temperatura y paso al horno (verificar límite del agarre)',
      'Las uniones soldadas ofrecen máxima resistencia mecánica sin ranuras interiores',
    ],
    item2Pros: [
      'Fabricación más económica y reapriete sencillo cuando el tornillo queda visible',
      'Interior libre de cabezas de remache sobresalientes',
    ],
    useCases: [
      'Sartenes diarias: prefiere mangos soldados lisos o doble remache macizo de acero inoxidable.',
      'Revisión en casa: comprueba de inmediato juegos azules Granitestone 10" y 11,5" con asa plateada y UPC 0-80313-08131-6.',
      'Cocción horno-mesa: evita tapas huecas donde se acumula agua del lavado y se expande el aire al hornear.',
    ],
    safetyNotes: [
      'CPSC Recall #26-377 (2 abr 2026) cubre ~740.000 juegos Granitestone Diamond Pro Blue (10" y 11,5", asas plateadas, UPC 0-80313-08131-6) importados por E Mishan & Sons (EMSON).',
      'Vendidos en Costco, Costco.com, Walmart.com y Amazon.com entre agosto de 2021 y febrero de 2026 (~40 USD).',
      'Deja de usarlos inmediatamente y pide reembolso íntegro en 888-230-6698 o www.granitestone.com (“RECALL INFORMATION”; requiere devolución).',
      'Retira cualquier sartén cuyo mango tenga holgura antes de que ceda con líquidos hirviendo.',
    ],
    faqs: [
      { question: '¿Qué sartenes Granitestone entran en el retiro CPSC #26-377?', answer: 'Cerca de 740.000 juegos de 2 sartenes Granitestone Diamond Pro Blue de acero inoxidable (10" y 11,5", mangos plateados, UPC 0-80313-08131-6) vendidos en Costco, Costco.com, Walmart.com y Amazon.com de agosto de 2021 a febrero de 2026.' },
      { question: '¿Cómo solicito el reembolso de Granitestone #26-377?', answer: 'Deja de usar las sartenes y llama al 888-230-6698 o entra en www.granitestone.com en la sección “RECALL INFORMATION”. El reembolso total requiere devolver el juego afectado.' },
      { question: '¿Es más seguro un mango soldado que uno remachado?', answer: 'Ambos eliminan el peligro de tapas huecas sobre tornillos. El remache macizo brinda gran respaldo mecánico y el mango soldado ofrece una superficie interior lisa sin huecos donde se acumule grasa.' },
    ],
    relatedComparisons: ['cast-iron-vs-stainless-steel', 'nonstick-vs-stainless-pan', 'ceramic-nonstick-vs-teflon-ptfe-pans', 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead'],
    relatedItems: ['/tools/product-recalls-scanner/', '/tools/pan-scratch-inspector/'],
    technicalSpecs: compareSpecs['riveted-pan-handle-vs-screw-cap-pan-handle'],
  },
];

const ptComparisons = [
  {
    slug: 'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
    category: 'appliance-safety',
    item1: 'Emissores de Nicromo Exposto (NiCr 80/20) em Torradeira de Esteira',
    item2: 'Tubos Calrod Blindados (Incoloy 800) e Quartzo Infravermelho',
    winner: 'item2',
    verdict: 'Tubos Calrod blindados de Incoloy 800 e emissores herméticos de quartzo infravermelho vencem claramente o nicromo nu NiCr 80/20 em segurança alimentar e vida útil comercial. O fio exposto sofre descamação microscópica de óxido Cr₂O₃ durante ciclos térmicos sobre o pão, elevando o risco de traços de Cr(VI) sob fluxo de ar quente (>320°C). Já Calrod selado em MgO (~12.000 h) e tubos de quartzo oferecem descamação metálica zero — mantendo a limpeza horária da bandeja de migalhas.',
    table: [
      { aspect: 'Encapsulamento e Descamação', item1Value: 'Fio exposto sobre a esteira; alto risco de lascas de Cr₂O₃', item2Value: 'Zero descamação: filamento selado em MgO (Calrod) ou quartzo hermético' },
      { aspect: 'Temperatura e Pico IR', item1Value: '~780°C | 2,75 µm pico IR | 42,5 kW/m²', item2Value: 'Calrod: ~620°C (3,25 µm, 26,8 kW/m²) | Quartzo: ~950°C (2,35 µm, 58,0 kW/m²)' },
      { aspect: 'Risco de Cr(VI)', item1Value: 'Elevado em ar >320°C; OSHA PEL 5,0 / AL 2,5 µg/m³', item2Value: 'Zero contato direto ar-filamento (emissor encapsulado)' },
      { aspect: 'Vida Útil Comercial', item1Value: '~3.500 horas (troca frequente por fadiga)', item2Value: 'Calrod: ~12.000 horas | Quartzo: ~5.000 horas (conferir integridade do tubo)' },
      { aspect: 'Controle de Tostagem', item1Value: 'Resposta rápida, porém queima bordas com oscilações', item2Value: 'Calrod: tostagem uniforme | Quartzo: exige calibração rigorosa da esteira' },
      { aspect: 'Risco de Fogo por Migalhas', item1Value: 'Alto acima de 200°C se negligenciado (~295°C em dias, NFPA 96)', item2Value: 'Mesmo risco de pirólise sem esvaziamento a cada hora (<5 g)' },
    ],
    item1Pros: [
      'Custo inicial menor e substituição simples de molas individuais',
      'Aquecimento veloz em buffets de uso intermitente',
      'Inspeção visual direta de fios cedendo ou encostando em resíduos',
    ],
    item2Pros: [
      'Elimina descamação de óxido e exposição direta ao Cr(VI) no fluxo de ar',
      'Calrod Incoloy 800 dura até ~3,4× mais (~12.000 vs. ~3.500 h)',
      'Quartzo oferece alta produtividade com superfícies fáceis de limpar',
    ],
    useCases: [
      'Hotéis, hospitais e padarias intensas: prefira Calrod Incoloy 800 pela longevidade e ausência de partículas.',
      'Linhas rápidas de pão (15 s): quartzo funciona bem com velocidade calibrada e protetores íntegros.',
      'Modelos antigos de nicromo nu: use coifa Tipo II (350+ CFM) e troque bobinas flácidas ou descascadas.',
    ],
    safetyNotes: [
      'OSHA 29 CFR 1910.1026 define PEL de Cr(VI) em 5,0 µg/m³ (TWA 8 h; AL 2,5 µg/m³); EPA IRIS lista RfC de 0,008 µg/m³ (névoas) e 0,1 µg/m³ (particulados).',
      'IARC classifica cromo hexavalente [Cr(VI)] como Grupo 1 (carcinogênico).',
      'Nenhum emissor impede incêndio na bandeja: 8 h de migalhas atingem ~218°C (acroleína) e vários dias com manteiga chegam a ~295°C (PAH, violação NFPA 96).',
      'Se um tubo de quartzo trincar, desligue o aparelho e troque imediatamente para evitar cacos no alimento.',
    ],
    faqs: [
      { question: 'Fios expostos de nicromo liberam cromo na torrada?', answer: 'O fio forma óxido Cr₂O₃, mas ciclos térmicos e vibração em bobinas nuas NiCr 80/20 podem soltar partículas sobre a esteira e elevar risco de traços de Cr(VI) acima de 320°C frente a tubos selados.' },
      { question: 'Quartzo infravermelho é melhor que tubo Calrod?', answer: 'Ambos selam o filamento contra descamação. Calrod vence em durabilidade (~12.000 h) e uniformidade; quartzo entrega mais fluxo (58 kW/m²) para alta velocidade, pedindo ajuste fino da esteira.' },
      { question: 'Qual a frequência ideal para limpar a bandeja de migalhas?', answer: 'Ao menos a cada hora (<5 g acumulados) em turnos intensos. Após 8 h chega a ~218°C liberando acroleína; após dias com manteiga atinge ~295°C com risco de fogo NFPA 96.' },
    ],
    relatedComparisons: ['light-golden-toast-vs-dark-charred-toast-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', '304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['bare-nichrome-vs-sheathed-quartz-conveyor-toaster'],
  },
  {
    slug: 'light-golden-toast-vs-dark-charred-toast-acrylamide',
    category: 'cooking-method',
    item1: 'Pão Macio Tostado Dourado Claro (Mitigação UE 2017/2158)',
    item2: 'Torrada Escura ou Carbonizada (>200°C Tempo Prolongado)',
    winner: 'item1',
    verdict: 'A torrada dourada clara vence com folga em segurança química sem perder crocância. A acrilamida (IARC Grupo 2A) surge via reação de Maillard entre asparagina livre e açúcares redutores quando a casca resseca acima de 120°C–140°C e dispara acima de 185°C–200°C. O Regulamento (UE) 2017/2158 Anexo IV fixa referência para pão macio de trigo em 50 µg/kg e outros pães macios em 100 µg/kg — bem abaixo de crackers ou café torrado (400 µg/kg).',
    table: [
      { aspect: 'Temperatura Máxima da Casca', item1Value: '~155°C–182°C (passagem comercial padrão de 30 s)', item2Value: '~215°C–265°C (ciclo longo ou travamento na esteira)' },
      { aspect: 'Referência UE 2017/2158 Pão Macio', item1Value: 'Alinhado para ficar ≤50 µg/kg (trigo) ou 100 µg/kg (outros)', item2Value: 'Alto risco de superar várias vezes o teto do Anexo IV' },
      { aspect: 'Acrilamida e Pirólise', item1Value: 'Escurecimento moderado com miolo úmido', item2Value: 'Salto exponencial de acrilamida + PAH e acroleína amargos' },
      { aspect: 'Sensibilidade da Massa', item1Value: 'Fermentação natural (pH 4,2–4,5) corta ~55%–65% da acrilamida', item2Value: 'Brioche (2,45×) e sem glúten arroz/batata (1,65×) queimam rápido' },
      { aspect: 'Sabor e Textura', item1Value: 'Exterior crocante, aroma suave e miolo macio', item2Value: 'Casca amarga, interior seco e odor queimado' },
      { aspect: 'Controle Operacional', item1Value: 'Ajuste médio / 30 s + cartão visual de cor', item2Value: 'Potência máxima ou parada sem alerta' },
    ],
    item1Pros: [
      'Reduz acrilamida (IARC Grupo 2A) preservando a crocância',
      'Segue as metas do Regulamento (UE) 2017/2158 Anexo IV para pão macio',
      'Mantém aroma agradável e umidade interna',
    ],
    item2Pros: [
      'Amargor acentuado desejado apenas em receitas específicas',
      'Secagem intensa para coberturas muito úmidas',
    ],
    useCases: [
      'Café da manhã diário: mire sempre no tom dourado claro (“dourado, nunca preto”).',
      'Buffets comerciais: use tabela de cores e reduza tempo para brioche (11,5% açúcar) e pães sem glúten.',
      'Troca inteligente: pão de fermentação natural reduz açúcares e baixa a acrilamida em ~55%–65%.',
    ],
    safetyNotes: [
      'Não misture categorias do Anexo IV (UE 2017/2158): pão macio de trigo = 50 µg/kg, outro pão macio = 100 µg/kg, biscoitos/pão crocante = 350 µg/kg, crackers/café torrado = 400 µg/kg, batata frita = 500 µg/kg.',
      'IARC classifica a acrilamida como Grupo 2A (provável carcinógeno humano).',
      'Se queimar uma fatia, raspe a crosta preta ou descarte em vez de disfarçar com manteiga.',
      'Evite ciclo de bagel congelado em fatias finas para não disparar a casca a ~265°C.',
    ],
    faqs: [
      { question: 'Comer torrada meio queimada faz mal?', answer: 'Raramente gera problema imediato, mas consumo frequente eleva a ingestão de acrilamida (Grupo 2A) e compostos de pirólise. Raspar áreas pretas e preferir dourado claro é a melhor prática.' },
      { question: 'Qual é o valor oficial da UE para acrilamida em pão macio?', answer: 'O Anexo IV do Reg. (UE) 2017/2158 define 50 µg/kg para pão macio de trigo e 100 µg/kg para outros pães macios; 350/400 µg/kg referem-se a biscoitos, crackers e café torrado.' },
      { question: 'Por que brioche e pão sem glúten queimam mais depressa?', answer: 'Brioche tem mais açúcares redutores (~11,5%) e pães sem glúten de arroz/batata têm mais asparagina (~320 mg/kg) e perdem água rápido. A fermentação natural baixa o pH (~4,2–4,5), reduzindo acrilamida ~55%–65%.' },
    ],
    relatedComparisons: ['bare-nichrome-vs-sheathed-quartz-conveyor-toaster', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'fridge-vs-counter-bread'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['light-golden-toast-vs-dark-charred-toast-acrylamide'],
  },
  {
    slug: '304-316l-stainless-vs-decorative-metal-food-contact',
    category: 'container-material',
    item1: 'Aço Inoxidável Alimentar Passivado 304 / 316L',
    item2: 'Peças Metálicas Decorativas Não Certificadas (EU RASFF #2026.10974)',
    winner: 'item1',
    verdict: 'Aço inox 304 (18/8) e 316L passivado vencem sem comparação sobre enfeites metálicos não certificados em contato com alimentos. Em 9 de dezembro de 2026, a França notificou o alerta EU RASFF #2026.10974 após bolas metálicas decorativas chinesas liberarem 143,9 mg/kg de ferro — 3,6× o limite SRL de 40 mg/kg (EDQM 2ª ed. 2024 / CoE CM/Res(2020)9) — atingindo 10 mercados. O aço 304/316L cria camada passiva estável de Cr₂O₃.',
    table: [
      { aspect: 'Migração de Ferro vs. SRL 40 mg/kg', item1Value: 'Bem abaixo de 40 mg/kg quando íntegro e passivado', item2Value: 'EU RASFF #2026.10974 registrou 143,9 mg/kg Fe (3,6× o teto ALARA)' },
      { aspect: 'Rastreabilidade Alimentar', item1Value: 'Certificado AISI 304/316L, NSF/ANSI 51 e DoC europeia', item2Value: 'Rotulagem decorativa costuma omitir ensaios de migração' },
      { aspect: 'Corrosão em Ácidos e Sal', item1Value: 'Alta resistência (316L soma 2%–3% Mo contra salmouras)', item2Value: 'Baixa: banho fino descasca e expõe núcleo ferroso reativo' },
      { aspect: 'Segurança Multimetais (CoE)', item1Value: 'Avaliado para Ni (0,14), Cr(III) (1,0), Mn (0,55) e As (0,002 mg/kg)', item2Value: 'Liga desconhecida com risco de liberar Fe, Mn, Pb ou Cd' },
      { aspect: 'Calor e Lava-Louças', item1Value: 'Seguro em forno, fervura e lava-louças', item2Value: 'Detergente alcalino corrói rapidamente o acabamento decorativo' },
      { aspect: 'Status Regulatório', item1Value: 'Padrão global de contato alimentar', item2Value: 'RASFF #2026.10974 gerou recolhimento, reetiquetagem e rastreio (10 mercados)' },
    ],
    item1Pros: [
      'Filme passivo Cr₂O₃ impede ferrugem, excesso de ferro e gosto metálico',
      'Conformidade comprovada com CoE CM/Res(2020)9, Reg. (CE) 1935/2004 e NSF 51',
      'Reutilizável indefinidamente em pratos quentes, bebidas e lava-louças',
    ],
    item2Pros: [
      'Baixo custo apenas como decoração sem contato com comida',
      'Variedade estética quando mantido longe dos alimentos',
    ],
    useCases: [
      'Topos de bolo, esferas geladas, aros e espetos: compre apenas 304 ou 316L certificado.',
      'Receitas ácidas ou salgadas: prefira 316L com molibdênio contra corrosão por pite.',
      'Enfeites festivos sem selo alimentar: use somente fora do prato ou isolados com papel manteiga.',
    ],
    safetyNotes: [
      'O alerta EU RASFF #2026.10974 (9 dez 2026, França; origem China) abrangeu 10 mercados: Bélgica, Bulgária, França, Alemanha, Polônia, Portugal, Romênia, Espanha, Suíça e Costa do Marfim.',
      'O teto de 40 mg/kg de ferro (EDQM 2ª ed. 2024 / CoE CM/Res(2020)9) é ALARA; 143,9 mg/kg evidencia passivação falha.',
      'Outros SRLs CoE CM/Res(2020)9: níquel 0,14 mg/kg, cromo(III) 1,0 mg/kg, manganês 0,55 mg/kg e arsênio 0,002 mg/kg.',
      'Pessoas com hemocromatose devem evitar metais reativos sem certificação.',
    ],
    faqs: [
      { question: 'Por que o alerta RASFF #2026.10974 recolheu bolas metálicas decorativas?', answer: 'Testes franceses mediram 143,9 mg/kg de ferro migrado de peças chinesas — 3,6× o limite de 40 mg/kg do EDQM 2ª ed. (2024) / CoE CM/Res(2020)9 — motivando retirada e rastreio em 10 mercados.' },
      { question: '40 mg/kg de ferro é um limite tóxico agudo?', answer: 'Não; é um limite ALARA de qualidade e segurança. Bons metais alimentares ficam muito abaixo disso, então 143,9 mg/kg sinaliza produto inadequado para contato com comida.' },
      { question: 'Devo escolher inox 304 ou 316L?', answer: 'O 304 (18/8) atende perfeitamente à cozinha diária. Prefira 316L (2%–3% Mo) para salmouras, vinagres, cítricos ou lavagem industrial intensa.' },
    ],
    relatedComparisons: ['304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier', '420-stainless-knife-vs-rust-prone-carbon-steel-knife', '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', 'raw-cast-iron-vs-stainless-steel-acidic-tomato-sauce'],
    relatedItems: ['/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-316l-stainless-vs-decorative-metal-food-contact'],
  },
  {
    slug: 'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box',
    category: 'container-material',
    item1: 'Caixa de Pizza de Fibra Virgem Certificada (BfR XXXVI)',
    item2: 'Caixa de Papelão Reciclado Sem Barreira (EU RASFF #2026.11025)',
    winner: 'item1',
    verdict: 'Caixas de fibra virgem certificada (ou com folha interna virgem sem PFAS) superam o papelão reciclado sem barreira no contato direto com pizza quente e gordurosa. Em 10 de dezembro de 2026, a França emitiu o alerta grave EU RASFF #2026.11025 apontando chumbo e ftalatos DBP (alto), DEHP e DIBP em caixas vindas da Romênia. Óleo quente (65°C–85°C+) arrasta tintas, colas e plastificantes residuais diretamente para a massa.',
    table: [
      { aspect: 'Chumbo (Pb)', item1Value: 'Fibra virgem rastreada sob BfR XXXVI (Pb ≤10 µg/L, Cd ≤5 µg/L)', item2Value: 'EU RASFF #2026.11025 detectou chumbo excessivo (Romênia, 10 dez 2026)' },
      { aspect: 'Ftalatos (DBP, DEHP, DIBP)', item1Value: 'Livre de plastificantes vindos de tintas recicladas', item2Value: 'DBP elevado + DEHP e DIBP; referência rigorosa UE 2023/1442' },
      { aspect: 'Migração com Gordura Quente', item1Value: 'Baixa carga residual mesmo com óleo absorvido', item2Value: 'Gordura quente extrai ftalatos lipofílicos para a crosta' },
      { aspect: 'Requisitos de Teste (BfR XXXVI)', item1Value: 'Declaração de Conformidade padrão para fibra virgem', item2Value: 'Exige análise quantitativa rigorosa de ftalatos e metais' },
      { aspect: 'Sustentabilidade Segura', item1Value: 'Base virgem interna + estrutura externa reciclada', item2Value: 'Recomendada apenas como embalagem externa seca' },
      { aspect: 'PFAS', item1Value: 'Confirmar barreira livre de PFAS (UE PPWR desde 12 ago 2026)', item2Value: 'Risco somado de revestimentos antigos e aparas mistas' },
    ],
    item1Pros: [
      'Evita contaminação por tintas, colas, chumbo e ftalatos de papel reciclado',
      'Atende BfR XXXVI (Pb ≤10 µg/L) e FDA 21 CFR § 176.170',
      'Mantém segurança em entregas quentes sem plástico extra',
    ],
    item2Pros: [
      'Custo menor e bom reuso em embalagens externas secas',
      'Adequada quando protegida por disco/folha virgem sem PFAS',
    ],
    useCases: [
      'Pizza e calzones quentes: use caixa virgem BfR XXXVI ou folha protetora virgem.',
      'Pizzarias sustentáveis: combine base externa reciclada com papel interno virgem livre de PFAS.',
      'Sobras em casa: transfira para pote de vidro ou inox antes de refrigerar ou reaquecer.',
    ],
    safetyNotes: [
      'EU RASFF #2026.11025 (10 dez 2026, França; origem Romênia) registrou risco grave por chumbo, DBP (alto), DEHP e DIBP em caixas de pizza.',
      'BfR XXXVI limita em extrato aquoso frio chumbo ≤10 µg/L e cádmio ≤5 µg/L, exigindo controle de ftalatos em fibras recicladas.',
      'Reg. (UE) 2023/1442 rege plásticos (DBP 0,12 mg/kg, DEHP 0,6 mg/kg, Grupo 36), servindo de referência toxicológica sob o Reg. (CE) 1935/2004.',
      'Nunca reaqueça pizza dentro da caixa de papelão no forno ou micro-ondas.',
    ],
    faqs: [
      { question: 'Por que foram encontrados chumbo e ftalatos em caixas de pizza?', answer: 'Fibras recicladas podem reter tintas, adesivos e plastificantes antigos (Pb, DBP, DEHP, DIBP). Em dezembro de 2026, o alerta EU RASFF #2026.11025 apontou esses contaminantes em caixas romenas.' },
      { question: 'Toda caixa reciclada é proibida para comida?', answer: 'Não; o BfR XXXVI admite fibras recicladas se aprovadas em testes estritos (Pb ≤10 µg/L e ftalatos) ou separadas por barreira funcional certificada. O perigo real é o contato direto sem certificação.' },
      { question: 'Posso guardar sobras na caixa dentro da geladeira?', answer: 'Melhor não. O contato prolongado com gordura facilita migração e o papelão úmido absorve odores. Guarde em vidro ou aço inox.' },
    ],
    relatedComparisons: ['pfas-free-pizza-box-vs-greaseproof-lined-cardboard', 'unbleached-cotton-butchers-twine-vs-polyester-cooking-twine', 'microwave-vs-oven-reheating-pizza', 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box'],
  },
  {
    slug: 'riveted-pan-handle-vs-screw-cap-pan-handle',
    category: 'container-material',
    item1: 'Cabo de Aço Inox Rebitado ou Soldado Sólido',
    item2: 'Cabo com Parafuso e Tampa Oca (Recall CPSC #26-377)',
    winner: 'item1',
    verdict: 'Cabos maciços rebitados ou soldados vencem claramente conjuntos com tampa metálica oca sobre parafuso. Em 2 de abril de 2026, o recall CPSC #26-377 atingiu ~740.000 kits de frigideiras Granitestone Diamond Pro Blue (10" e 11,5", UPC 0-80313-08131-6) após 98 relatos de tampas soltando e sendo ejetadas no calor — causando hematomas e queimaduras. Rebites sólidos e soldas não têm tampa oca sujeita a ejeção.',
    table: [
      { aspect: 'Risco de Ejeção / Recall', item1Value: 'Sem tampa oca removível; fixação permanente sólida ou soldada', item2Value: 'CPSC #26-377 (~740.000 kits): 98 ejeções com queimaduras e contusões' },
      { aspect: 'Dilatação Térmica', item1Value: 'Suporta ciclos >260°C no fogão e forno com segurança', item2Value: 'Dilatação desigual e vapor preso empurram a tampa no aquecimento' },
      { aspect: 'Resistência Estrutural', item1Value: 'Alta margem ao erguer panelas cheias de óleo ou caldo quente', item2Value: 'Parafuso oculto pode afrouxar com o uso' },
      { aspect: 'Higiene Interna', item1Value: 'Soldado: totalmente liso | Rebitado: exige escovar ao redor dos rebites', item2Value: 'Visual liso mas cavidade oculta atrás da tampa acumula umidade' },
      { aspect: 'Durabilidade', item1Value: 'Décadas sem reapertos', item2Value: 'Folga oculta até ocorrer falha súbita' },
      { aspect: 'Reembolso do Recall', item1Value: 'Não afetado pelo CPSC #26-377', item2Value: 'Reembolso integral via 888-230-6698 / granitestone.com (devolução)' },
    ],
    item1Pros: [
      'Zero risco de tampas decorativas saltarem como projéteis sobre chamas quentes',
      'Segurança em refogados fortes e uso no forno (conferir limite do punho)',
      'Cabos soldados unem resistência permanente com interior sem frestas',
    ],
    item2Pros: [
      'Menor custo e fácil reaperto quando o parafuso é exposto',
      'Interior sem cabeças de rebite',
    ],
    useCases: [
      'Frigideiras do dia a dia: prefira solda integral inox ou rebite duplo maciço.',
      'Inspeção doméstica: confira imediatamente kits azuis Granitestone 10" e 11,5" com cabo prata e UPC 0-80313-08131-6.',
      'Uso no forno: fuja de tampas ocas que retêm água da lavagem.',
    ],
    safetyNotes: [
      'CPSC #26-377 (2 abr 2026) envolve ~740.000 kits Granitestone Diamond Pro Blue (10" e 11,5", cabos prateados, UPC 0-80313-08131-6), importados por E Mishan & Sons (EMSON).',
      'Vendidos em Costco, Costco.com, Walmart.com e Amazon.com (ago 2021–fev 2026, ~$40).',
      'Pare de usar e peça reembolso total pelo 888-230-6698 ou www.granitestone.com (“RECALL INFORMATION”, devolução exigida).',
      'Aposente imediatamente qualquer panela com cabo bambo para evitar queimaduras graves.',
    ],
    faqs: [
      { question: 'Quais frigideiras Granitestone estão no recall CPSC #26-377?', answer: 'Aproximadamente 740.000 kits de 2 peças Granitestone Diamond Pro Blue (10" e 11,5", cabos prateados, UPC 0-80313-08131-6), vendidos na Costco, Costco.com, Walmart.com e Amazon.com entre agosto de 2021 e fevereiro de 2026.' },
      { question: 'Como pedir o reembolso do recall Granitestone?', answer: 'Interrompa o uso e acione 888-230-6698 ou www.granitestone.com em “RECALL INFORMATION”. É necessário devolver as panelas.' },
      { question: 'Cabo soldado é mais seguro que rebitado?', answer: 'Ambos eliminam a ejeção da tampa oca. Rebites sólidos oferecem trava mecânica visível; solda comercial deixa o interior liso sem acúmulo de gordura.' },
    ],
    relatedComparisons: ['cast-iron-vs-stainless-steel', 'nonstick-vs-stainless-pan', 'ceramic-nonstick-vs-teflon-ptfe-pans', 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead'],
    relatedItems: ['/tools/product-recalls-scanner/', '/tools/pan-scratch-inspector/'],
    technicalSpecs: compareSpecs['riveted-pan-handle-vs-screw-cap-pan-handle'],
  },
];

const zhComparisons = [
  {
    slug: 'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
    category: 'appliance-safety',
    item1: '商用链式烤面包机裸露镍铬丝（NiCr 80/20）加热体',
    item2: '护套式 Calrod（Incoloy 800）与石英红外加热管',
    winner: 'item2',
    verdict: '在商用食品安全与寿命方面，氧化镁（MgO）密封护套 Calrod Incoloy 800 管与密封石英红外管全面优于裸露 NiCr 80/20 电阻丝。裸露线圈在反复热循环下易剥落 Cr₂O₃ 氧化皮，在 >320°C 高温气流下增加微量六价铬 Cr(VI) 挥发风险；而密封护套管（寿命约 12,000 小时）与石英管可实现零金属剥落——但仍需每小时清理碎屑盘以防 >200°C 热解起火。',
    table: [
      { aspect: '封装结构与氧化皮剥落', item1Value: '电阻丝直接裸露在传送带上方，Cr₂O₃ 剥落风险高', item2Value: '零金属剥落——密封于致密 MgO 护套或石英玻璃管内' },
      { aspect: '工作温度与峰值红外波长', item1Value: '约 780°C | 2.75 µm | 42.5 kW/m²', item2Value: 'Calrod: ~620°C (3.25 µm, 26.8 kW/m²) | 石英: ~950°C (2.35 µm, 58.0 kW/m²)' },
      { aspect: 'Cr(VI) 暴露风险', item1Value: '>320°C 高温气流下风险升高；OSHA PEL 5.0 / AL 2.5 µg/m³', item2Value: '无丝体直接接触空气的 Cr(VI) 路径（灯丝完全密闭）' },
      { aspect: '商用典型寿命', item1Value: '约 3,500 小时（易下垂变形、频繁更换）', item2Value: 'Calrod: ~12,000 小时 | 石英: ~5,000 小时（须防玻管破损）' },
      { aspect: '褐变均匀性与卡带敏感度', item1Value: '升温快，但皮带降速时易局部烤焦', item2Value: 'Calrod 受热极均匀；石英管需精确设定传送速度' },
      { aspect: '碎屑盘火灾与烟雾风险', item1Value: '>200°C 热解起烟（数日堆积约 295°C，违反 NFPA 96）', item2Value: '若未每小时清理（<5 g），仍存在同等热解起火风险' },
    ],
    item1Pros: [
      '初期购置成本低，单根裸丝更换快捷',
      '间歇早餐高峰响应迅速',
      '便于目视检查是否下垂接触碎屑',
    ],
    item2Pros: [
      '彻底杜绝裸丝氧化皮剥落及空气直吹 Cr(VI) 风险',
      'Calrod Incoloy 800 寿命最高可达裸丝的 ~3.4 倍（~12,000 vs. ~3,500 小时）',
      '石英管升温快且玻璃外壳易清洁',
    ],
    useCases: [
      '高频酒店、医院及餐饮线：首选 Calrod Incoloy 800 护套管，兼顾稳定与零金属屑。',
      '15 秒极速汉堡胚通道：采用石英红外管并配合精准链速及完好防护网。',
      '现役裸露镍铬机型：置于 Type II 排烟罩（350+ CFM）下，发现剥落或下垂立即更换。',
    ],
    safetyNotes: [
      'OSHA 29 CFR 1910.1026 规定 Cr(VI) 8 小时 TWA 限值 PEL 5.0 µg/m³（行动值 2.5 µg/m³）；EPA IRIS 慢性吸入 RfC 为 0.008 µg/m³（酸雾）与 0.1 µg/m³（颗粒）。',
      'IARC 将六价铬 [Cr(VI)] 列为 1 类致癌物。',
      '任何加热管都无法免除碎屑清理：8 小时堆积可升至 ~218°C 产生丙烯醛，多日混油堆积达 ~295°C 并违反 NFPA 96。',
      '若石英管破裂应立刻断电更换，防止碎玻璃掉入面包。',
    ],
    faqs: [
      { question: '裸露镍铬丝会把铬掉到面包上吗？', answer: '完整电热丝会形成 Cr₂O₃ 保护膜，但高频热循环与震动可能导致裸丝氧化皮脱落，在 >320°C 气流下也会增加微量 Cr(VI) 风险，远不如密封 Calrod 或石英管安全。' },
      { question: '石英红外管一定比 Calrod 好吗？', answer: '两者都能完全隔绝金属剥落。Calrod 更耐用（~12,000 小时）且烘烤均匀；石英管辐射更强（58 kW/m²）、速度更快，但必须校准链速防止烤焦。' },
      { question: '商用链式烤面包机碎屑盘应多久清一次？', answer: '高峰期至少每小时清理一次（堆积 <5 g）。8 小时未清可达 ~218°C 冒丙烯醛烟，数日堆积并混有黄油可飙升至 ~295°C，构成 NFPA 96 火灾隐患。' },
    ],
    relatedComparisons: ['light-golden-toast-vs-dark-charred-toast-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', '304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['bare-nichrome-vs-sheathed-quartz-conveyor-toaster'],
  },
  {
    slug: 'light-golden-toast-vs-dark-charred-toast-acrylamide',
    category: 'cooking-method',
    item1: '浅金黄色烘烤软面包（符合 EU 2017/2158 降害导向）',
    item2: '深褐色 / 焦黑吐司（>200°C 长时间加热）',
    winner: 'item1',
    verdict: '浅金黄色吐司在大幅降低丙烯酰胺（IARC 2A 类）暴露的同时保留酥脆口感，胜出非常明显。超过 120°C–140°C 且表面失水后，游离天冬酰胺与还原糖的美拉德反应会迅速生成丙烯酰胺，并在 185°C–200°C 以上成倍飙升。欧盟法规 (EU) 2017/2158 附件 IV 将小麦软面包基准值定为 50 µg/kg、其他软面包定为 100 µg/kg，远严于饼干（350 µg/kg）或苏打饼干与烘焙咖啡（400 µg/kg）。',
    table: [
      { aspect: '表皮峰值温度', item1Value: '约 155°C–182°C（标准 30 秒通过）', item2Value: '约 215°C–265°C（深色档位或链条卡滞）' },
      { aspect: 'EU 2017/2158 软面包基准', item1Value: '易控制在小麦 50 µg/kg、其他软面包 100 µg/kg 附近', item2Value: '极易成倍超过附件 IV 软面包基准上限' },
      { aspect: '丙烯酰胺与热解产物', item1Value: '低至中度美拉德反应，内部仍保湿', item2Value: '丙烯酰胺激增并伴随苦味 PAH 与丙烯醛' },
      { aspect: '配方敏感性差异', item1Value: '天然酸面团（pH 4.2–4.5）可降约 55%–65%', item2Value: '布里欧修（2.45×）及无麸质米/马铃薯面包（1.65×）极易焦化' },
      { aspect: '风味与口感', item1Value: '外脆内软，麦香自然', item2Value: '发苦发涩，内部干硬带焦味' },
      { aspect: '操作控制', item1Value: '中档 / 30 秒链速 + 比色卡抽查', item2Value: '最高火力或卡机未及时发现' },
    ],
    item1Pros: [
      '显著降低 IARC 2A 类丙烯酰胺摄入且保持香脆',
      '契合欧盟 (EU) 2017/2158 附件 IV 软面包控制目标',
      '保留谷物芳香与松软面包芯',
    ],
    item2Pros: [
      '仅满足极少数特定菜谱的焦苦风味偏好',
      '可彻底烘干高水分面包以支撑湿润配料',
    ],
    useCases: [
      '家庭早餐：坚持“金黄即可，避免深褐或发黑”。',
      '商用自助线：粘贴颜色比对卡，并对高糖布里欧修（11.5% 糖）与无麸质吐司缩短停留时间。',
      '低丙烯酰胺替代：优先选择长发酵酸面团（低 pH 消耗游离糖，可减少 ~55%–65%）。',
    ],
    safetyNotes: [
      '切勿混淆 EU 2017/2158 附件 IV 数值：小麦软面包 50 µg/kg，其他软面包 100 µg/kg，脆面包/饼干 350 µg/kg，非马铃薯咸饼干及烘焙咖啡 400 µg/kg，炸薯条 500 µg/kg。',
      'IARC 将丙烯酰胺评定为 2A 类（对人类可能致癌），应遵循 ALARA 尽量降低原则。',
      '若烤焦变黑，请刮去焦层或丢弃，切勿涂抹黄油或果酱掩盖苦味。',
      '勿用冷冻贝果档位烘烤薄干切片，以免表温飙升至 ~265°C。',
    ],
    faqs: [
      { question: '偶尔吃到略微烤焦的面包会有危险吗？', answer: '偶尔一次通常不会引起急性问题，但长期食用焦黑淀粉食物会增加丙烯酰胺（2A 类）和热解物摄入。刮除黑边并保持浅金黄色最稳妥。' },
      { question: '欧盟软面包丙烯酰胺基准值到底是多少？', answer: '根据 (EU) 2017/2158 附件 IV，小麦软面包为 50 µg/kg，其他软面包为 100 µg/kg；350 µg/kg 适用于脆面包/饼干，400 µg/kg 适用于非马铃薯咸饼干和烘焙咖啡。' },
      { question: '为什么布里欧修和无麸质面包比酸面团更容易焦？', answer: '布里欧修还原糖高达约 11.5%，无麸质米/马铃薯淀粉含更高游离天冬酰胺（~320 mg/kg）且失水快；酸面团 pH 约 4.2–4.5，可使丙烯酰胺降低 ~55%–65%。' },
    ],
    relatedComparisons: ['bare-nichrome-vs-sheathed-quartz-conveyor-toaster', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'fridge-vs-counter-bread'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['light-golden-toast-vs-dark-charred-toast-acrylamide'],
  },
  {
    slug: '304-316l-stainless-vs-decorative-metal-food-contact',
    category: 'container-material',
    item1: '钝化食品级 304 / 316L 不锈钢',
    item2: '未认证装饰/镀层金属食品接触件（EU RASFF #2026.10974）',
    winner: 'item1',
    verdict: '食品级钝化 304（18/8）和 316L 不锈钢全面胜过未认证的装饰金属件。2026 年 12 月 9 日，法国发布 EU RASFF 通报 #2026.10974：一批中国产金属装饰球铁溶出达 143.9 mg/kg，为 EDQM 第 2 版（2024）/ CoE CM/Res(2020)9 40 mg/kg 限值的 3.6 倍，波及 10 个市场。正规 304/316L 表面钝化氧化铬膜在热酸食物中保持极高稳定性。',
    table: [
      { aspect: '铁溶出 vs. CoE 40 mg/kg 限值', item1Value: '完好钝化状态下远低于 40 mg/kg', item2Value: 'EU RASFF #2026.10974 检出 143.9 mg/kg（限值的 3.6×）' },
      { aspect: '食品接触可追溯性', item1Value: '具备 AISI 304/316L 材质证明、NSF 51 及欧盟 DoC', item2Value: '装饰品标签常缺失食品模拟液迁移检测' },
      { aspect: '耐酸碱与耐盐腐蚀', item1Value: '极佳（316L 含 2%–3% 钼，抗卤水/柠檬酸）', item2Value: '薄镀层易脱落，暴露活跃铁基体' },
      { aspect: '多金属协同限值（CoE SRL）', item1Value: '兼顾 Ni 0.14、Cr(III) 1.0、Mn 0.55、As 0.002 mg/kg', item2Value: '成分不明，可能溶出 Fe、Mn、Pb 或 Cd' },
      { aspect: '耐热与洗碗机适应性', item1Value: '可耐烤箱、沸水与洗碗机长期清洗', item2Value: '碱性洗碗剂与高温会迅速点蚀装饰镀层' },
      { aspect: '监管状态', item1Value: '全球餐饮通用食品接触标准', item2Value: 'RASFF #2026.10974 已触发 10 国召回、重贴标签与追踪' },
    ],
    item1Pros: [
      '钝化 Cr₂O₃ 氧化膜有效防止生锈、铁过量迁移与金属异味',
      '符合 CoE CM/Res(2020)9、EC 1935/2004 及 NSF/ANSI 51 标准',
      '耐高温耐洗碗机，可长期重复使用',
    ],
    item2Pros: [
      '仅在完全不接触食物的纯摆设场景下成本较低',
      '装饰造型丰富，须与食物物理隔离',
    ],
    useCases: [
      '烘焙金属球、冰球、蛋糕圈及鸡尾酒签：务必选购标注食品接触级 304 或 316L 的产品。',
      '高酸或高盐食材：优先 316L 不锈钢以防止氯离子点蚀。',
      '无食品接触标识的节日金属饰品：仅作摆盘外围装饰或用烘焙纸完全隔开。',
    ],
    safetyNotes: [
      'EU RASFF #2026.10974（2026 年 12 月 9 日，法国；产地中国）涉及 10 个市场：比利时、保加利亚、法国、德国、波兰、葡萄牙、罗马尼亚、西班牙、瑞士及科特迪瓦。',
      'EDQM 第 2 版（2024）/ CoE CM/Res(2020)9 的 40 mg/kg 铁限值属 ALARA（尽可能低）技术标准，143.9 mg/kg 说明金属稳定性严重不足。',
      '同步关注 CoE 其他金属限值：镍 0.14 mg/kg、三价铬 1.0 mg/kg、锰 0.55 mg/kg、砷 0.002 mg/kg。',
      '血色素沉着症等铁负荷敏感人群更应杜绝未认证金属溶出。',
    ],
    faqs: [
      { question: '为什么 EU RASFF #2026.10974 通报金属装饰球？', answer: '法国检测显示中国产金属装饰球铁迁移达 143.9 mg/kg，超出 EDQM 第 2 版（2024）/ CoE CM/Res(2020)9 40 mg/kg 限值 3.6 倍，监管方已在 10 个市场启动召回、重贴标签和追踪。' },
      { question: '40 mg/kg 铁限值属于急性中毒阈值吗？', answer: '不是；它属于 ALARA 技术质量限值。合格食品级金属的迁移值远低于此标准，达到 143.9 mg/kg 表明其不适合食品接触。' },
      { question: '家用选 304 还是 316L 不锈钢？', answer: '日常餐具和烘焙用具选 304（18/8）即可；若长期接触盐水、醋、柑橘酸或商用高强洗碗环境，建议升级为含钼 316L。' },
    ],
    relatedComparisons: ['304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier', '420-stainless-knife-vs-rust-prone-carbon-steel-knife', '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', 'raw-cast-iron-vs-stainless-steel-acidic-tomato-sauce'],
    relatedItems: ['/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-316l-stainless-vs-decorative-metal-food-contact'],
  },
  {
    slug: 'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box',
    category: 'container-material',
    item1: '原生木浆食品级瓦楞披萨盒（符合 BfR XXXVI）',
    item2: '无内衬再生纸板披萨盒（EU RASFF #2026.11025）',
    winner: 'item1',
    verdict: '直接接触滚烫油脂披萨时，原生木浆食品级披萨盒（或带无 PFAS 原生内衬层）明显优于无阻隔层的再生纸板盒。2026 年 12 月 10 日，法国针对罗马尼亚产披萨盒发出严重预警 EU RASFF #2026.11025，检出铅及 DBP（高）、DEHP、DIBP 邻苯二甲酸酯。65°C–85°C+ 热油脂会迅速萃取再生浆中残留的油墨、胶黏剂和增塑剂并渗入饼底。',
    table: [
      { aspect: '重金属铅合规', item1Value: '可追溯原生浆，符合 BfR XXXVI（冷水提取 Pb ≤10 µg/L，Cd ≤5 µg/L）', item2Value: 'EU RASFF #2026.11025 检出铅超标（法国严重预警）' },
      { aspect: '邻苯二甲酸酯（DBP/DEHP/DIBP）', item1Value: '无回收油墨增塑剂污染风险', item2Value: 'DBP 严重偏高并检出 DEHP 与 DIBP；比对欧盟 2023/1442' },
      { aspect: '热油脂迁移效应', item1Value: '即使油渗透纸板，本底污染物也极低', item2Value: '热油强力萃取脂溶性邻苯类物质渗入披萨饼底' },
      { aspect: 'BfR XXXVI 检测负担', item1Value: '常规食品接触原生纤维合格声明（DoC）', item2Value: '须对增塑剂、重金属及功能阻隔层进行严格定量验证' },
      { aspect: '环保兼顾策略', item1Value: '内层原生垫纸保安全 + 外壳再生瓦楞促循环', item2Value: '仅建议用于干燥非油性外包装箱' },
      { aspect: 'PFAS 管控', item1Value: '核实无 PFAS 涂布（EU PPWR 2026 年 8 月 12 日起生效）', item2Value: '旧含氟防油层与混合废纸叠加风险' },
    ],
    item1Pros: [
      '规避回收纸流中的油墨、胶水、铅与 DBP/DEHP/DIBP 污染',
      '符合德国 BfR XXXVI（Pb ≤10 µg/L）与 FDA 21 CFR § 176.170',
      '热外卖安全度高，无需额外塑料膜隔离',
    ],
    item2Pros: [
      '原料成本更低，适合干燥外包装循环使用',
      '搭配经认证的无 PFAS 原生内垫纸时可安全使用',
    ],
    useCases: [
      '热披萨、馅饼直放：选用符合 BfR XXXVI 的原生瓦楞盒或原生防油底衬。',
      '环保披萨店：外箱用再生纸板，接触面垫一张未漂白无 PFAS 原生烘焙纸。',
      '剩披萨保存：尽快取出放入玻璃或不锈钢保鲜盒，再入烤箱或平底锅复热。',
    ],
    safetyNotes: [
      'EU RASFF #2026.11025（2026 年 12 月 10 日，法国通报，产地罗马尼亚）就披萨盒中的铅及 DBP（高）、DEHP、DIBP 发出严重预警。',
      '德国 BfR 建议 XXXVI 对纸及纸板冷水提取液限定铅 ≤10 µg/L、镉 ≤5 µg/L，并在含再生纤维时强制筛查邻苯二甲酸酯。',
      '欧盟 (EU) 2023/1442 直接规范塑料（SML：DBP 0.12 mg/kg、DEHP 0.6 mg/kg 及 Group 36 累计限值），在 EC 1935/2004 框架下常被作为纸板迁移参考标尺。',
      '切勿连同纸盒放入烤箱或微波炉加热披萨。',
    ],
    faqs: [
      { question: '披萨盒为什么会检出铅和邻苯二甲酸酯？', answer: '废纸回收过程容易带入旧油墨、粘合剂和涂层中的铅与 DBP、DEHP、DIBP。2026 年 12 月的 EU RASFF #2026.11025 就针对罗马尼亚产披萨盒发出了此类严重通报。' },
      { question: '所有再生披萨盒都不安全吗？', answer: '并非如此。BfR XXXVI 允许符合重金属（Pb ≤10 µg/L）及邻苯筛查限值、或带有认证功能阻隔层的再生纸板。真正高风险的是未经认证且直接接触热油食物的裸再生纸板。' },
      { question: '剩披萨能直接放纸盒里冷藏过夜吗？', answer: '不建议。长时间接触油脂会增加污染物转移，潮湿纸盒还会吸收冰箱异味。请转存至密封玻璃或不锈钢盒。' },
    ],
    relatedComparisons: ['pfas-free-pizza-box-vs-greaseproof-lined-cardboard', 'unbleached-cotton-butchers-twine-vs-polyester-cooking-twine', 'microwave-vs-oven-reheating-pizza', 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box'],
  },
  {
    slug: 'riveted-pan-handle-vs-screw-cap-pan-handle',
    category: 'container-material',
    item1: '实心铆接或满焊不锈钢锅柄',
    item2: '空心螺丝装饰盖锅柄（CPSC 召回 #26-377）',
    winner: 'item1',
    verdict: '实心铆接或全周焊接的不锈钢锅柄安全性远胜于带空心金属螺丝盖的装配结构。2026 年 4 月 2 日，美国 CPSC 召回 #26-377 覆盖约 740,000 套 Granitestone Diamond Pro Blue 双件套煎炒锅（10" 与 11.5"，UPC 0-80313-08131-6），原因是有 98 起报告称加热时手柄螺丝金属盖脱落并用力弹出，引发淤青和轻度烫伤。实心铆钉与焊接结构没有空心盖帽可弹射。',
    table: [
      { aspect: '弹射与召回风险', item1Value: '无空心可拆卸螺帽，永久机械铆接或焊接', item2Value: 'CPSC #26-377（约 74 万套）：98 起弹射报告并致烫伤/淤青' },
      { aspect: '热膨胀稳定性', item1Value: '耐受 260°C+ 炉灶与烤箱热循环', item2Value: '受热膨胀差与水汽受困易顶飞装饰盖' },
      { aspect: '承重结构强度', item1Value: '端起满锅热油/热汤抗剪余量充足', item2Value: '隐藏螺丝经热冲击后可能逐渐松脱' },
      { aspect: '内壁清洁卫生', item1Value: '焊接：完全平滑 | 铆接：需刷净铆钉边缘', item2Value: '外表看似光滑，盖后暗腔却易藏水受潮' },
      { aspect: '长期可靠性', item1Value: '数十年稳固耐用，无需定期拧紧', item2Value: '内部松动隐蔽，往往失效弹射才被发现' },
      { aspect: '召回退款渠道', item1Value: '不在 CPSC #26-377 范围内', item2Value: '致电 888-230-6698 或 granitestone.com 退货全额退款' },
    ],
    item1Pros: [
      '彻底消除加热时螺帽如弹片飞出的伤人隐患',
      '可应对高温爆炒与进烤箱（请核对手柄耐温说明）',
      '商用级焊接款同时兼顾永久强度与无死角易洗内壁',
    ],
    item2Pros: [
      '组装成本低，明装螺丝松动时易于拧紧',
      '锅内无凸出铆钉头',
    ],
    useCases: [
      '日常炒锅与煎锅：首选全焊不锈钢柄或双实心铆钉不锈钢柄。',
      '橱柜排查：立刻核对蓝色银柄 Granitestone 10" + 11.5" 套装 UPC 0-80313-08131-6。',
      '烤箱一体烹饪：避开容易积水胀气的空心装饰盖手柄。',
    ],
    safetyNotes: [
      '美国 CPSC 召回 #26-377（2026 年 4 月 2 日）涉及约 740,000 套 Granitestone Diamond Pro Blue 两件套不锈钢煎炒锅（10" 与 11.5"，银色手柄，UPC 0-80313-08131-6），进口商为 E Mishan & Sons (EMSON)。',
      '2021 年 8 月至 2026 年 2 月在 Costco、Costco.com、Walmart.com 及 Amazon.com 销售（约 $40）。',
      '请立即停用并致电 888-230-6698 或访问 www.granitestone.com 点击“RECALL INFORMATION”申请全额退款（需寄回锅具）。',
      '凡发现锅柄松晃，无论铆接还是螺丝款，均应立即停用以防热液倾洒烫伤。',
    ],
    faqs: [
      { question: 'CPSC #26-377 召回涉及哪些 Granitestone 锅具？', answer: '约 740,000 套 Granitestone Diamond Pro Blue 两件套不锈钢煎炒锅（10 英寸与 11.5 英寸，银柄，UPC 0-80313-08131-6），于 2021 年 8 月至 2026 年 2 月在 Costco、Walmart.com 和 Amazon.com 售出。' },
      { question: '如何为被召回的 Granitestone 锅具办理退款？', answer: '请立即停用并拨打 888-230-6698，或访问 www.granitestone.com 进入“RECALL INFORMATION”页面办理。退款需按要求退回锅具。' },
      { question: '焊接锅柄和铆接锅柄哪个更安全？', answer: '两者都完全避免了空心螺丝盖弹射风险。实心铆接机械锁定可靠直观，商用满焊则消除了铆钉周围藏污缝隙。' },
    ],
    relatedComparisons: ['cast-iron-vs-stainless-steel', 'nonstick-vs-stainless-pan', 'ceramic-nonstick-vs-teflon-ptfe-pans', 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead'],
    relatedItems: ['/tools/product-recalls-scanner/', '/tools/pan-scratch-inspector/'],
    technicalSpecs: compareSpecs['riveted-pan-handle-vs-screw-cap-pan-handle'],
  },
];

const jaComparisons = [
  {
    slug: 'bare-nichrome-vs-sheathed-quartz-conveyor-toaster',
    category: 'appliance-safety',
    item1: '業務用コンベアトースターの露出ニクロム線（NiCr 80/20）',
    item2: 'シーズド Calrod（Incoloy 800）＆ 石英赤外線ヒーター',
    winner: 'item2',
    verdict: '業務用コンベアトースターでは、MgO 絶縁密閉型の Calrod Incoloy 800 管と石英赤外線チューブが露出 NiCr 80/20 コイルを安全性・寿命ともに圧倒します。露出コイルは熱サイクルで酸化被膜（Cr₂O₃）がパン上へ微細剥離しやすく、>320°C 気流下で微量の六価クロム Cr(VI) 暴露リスクが高まります。密閉型（Calrod 約12,000時間）と石英管は金属剥離ゼロを実現しますが、>200°C のパンくず発火を防ぐため毎時清掃が必須です。',
    table: [
      { aspect: '封止構造と酸化皮膜剥離', item1Value: 'コンベア直上に露出、Cr₂O₃ 剥離リスク大', item2Value: '剥離ゼロ：MgO 充填シース（Calrod）または石英管に密閉' },
      { aspect: '発熱温度とピーク波長', item1Value: '約780°C｜2.75 µm｜42.5 kW/m²', item2Value: 'Calrod: 約620°C（3.25 µm, 26.8 kW/m²）｜石英: 約950°C（2.35 µm, 58.0 kW/m²）' },
      { aspect: 'Cr(VI) 揮発リスク', item1Value: '>320°C 高温気流下で上昇（OSHA PEL 5.0 / AL 2.5 µg/m³）', item2Value: '気流と発熱線の直接接触経路ゼロ（完全密閉）' },
      { aspect: '業務用標準寿命', item1Value: '約3,500時間（垂れ・交換頻度高）', item2Value: 'Calrod: 約12,000時間｜石英: 約5,000時間（破損点検必須）' },
      { aspect: '焼き色安定性', item1Value: '立上りは早いが減速時に焦げムラ発生', item2Value: 'Calrod は極めて均一｜石英はベルト速度の精密調整が必須' },
      { aspect: 'パンくず火災リスク', item1Value: '放置で >200°C 熱分解（数日堆積で約295°C、NFPA 96 違反）', item2Value: '毎時清掃（<5 g）を怠れば同じ熱分解リスクあり' },
    ],
    item1Pros: [
      '初期導入コストが低く、単体コイル交換が容易',
      '間欠的な朝食サービスでの立ち上がりが速い',
      '目視でコイルの垂れ・異物接触を確認しやすい',
    ],
    item2Pros: [
      '露出金属からの酸化皮膜剥離と Cr(VI) 直接気流リスクを排除',
      'Calrod Incoloy 800 は露出コイル比で約3.4倍の長寿命（約12,000時間）',
      '石英管は高速トースト対応で清掃性も高い',
    ],
    useCases: [
      'ホテル・病院・高稼働ダイナー：耐久性と無剥離を兼ねる Calrod Incoloy 800 を選択。',
      '15秒高速バンズライン：速度較正とガード維持を前提に石英赤外線管が有効。',
      '既存ニクロム機：Type II 排気フード（350+ CFM）下で使用し、剥離や垂れは即交換。',
    ],
    safetyNotes: [
      'OSHA 29 CFR 1910.1026 の Cr(VI) 8時間 TWA 許容限度は PEL 5.0 µg/m³（措置値 2.5 µg/m³）；EPA IRIS 慢性吸入 RfC は 0.008 µg/m³（ミスト）・0.1 µg/m³（粒子）。',
      'IARC は六価クロム [Cr(VI)] をグループ1（ヒト発がん性）に分類しています。',
      'パンくず火災は全方式共通のリスクです。8時間放置で約218°C（アクロレイン発生）、数日分のバター混入で ~295°C（NFPA 96 違反）に達します。',
      '石英管にヒビが入ったら直ちに電源を遮断・交換し、破片混入を防いでください。',
    ],
    faqs: [
      { question: '露出ニクロム線からクロムがパンに落ちますか？', answer: '通常は Cr₂O₃ 被膜で覆われますが、繰り返しの熱サイクルと振動で微細剥離が起こり、>320°C 気流下では密閉 Calrod・石英管より微量 Cr(VI) リスクが高まります。' },
      { question: '石英管と Calrod シーズヒーターはどちらが優秀？', answer: 'どちらも金属剥離ゼロです。寿命（約12,000時間）と焼きムラ防止では Calrod、高出力高速処理（58 kW/m²）では石英管が優れます。' },
      { question: '業務用トースターのくずトレイ清掃頻度は？', answer: 'ピーク時は最低毎時1回（<5 g）。8時間放置で約218°C の煙、数日放置で約295°C の火災リスク（NFPA 96）となります。' },
    ],
    relatedComparisons: ['light-golden-toast-vs-dark-charred-toast-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', '304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['bare-nichrome-vs-sheathed-quartz-conveyor-toaster'],
  },
  {
    slug: 'light-golden-toast-vs-dark-charred-toast-acrylamide',
    category: 'cooking-method',
    item1: 'きつね色の薄焼きトースト（EU 2017/2158 低減対策）',
    item2: '黒焦げ・強焼きトースト（>200°C 長時間加熱）',
    winner: 'item1',
    verdict: '香ばしい食感と安全性の両立では、きつね色（ライトゴールド）トーストが明確に優位です。アクリルアミド（IARC グループ2A）は 120°C–140°C 超の乾燥時にアスパラギンと還元糖のメイラード反応で生成し、185°C–200°C 超で急増します。EU 規則 2017/2158 附属書 IV は軟質パンの基準値を小麦系 50 µg/kg、その他 100 µg/kg と定めており、クラッカーや焙煎コーヒー（400 µg/kg）より大幅に厳しい値です。',
    table: [
      { aspect: '表面ピーク温度', item1Value: '約155°C–182°C（標準30秒通過）', item2Value: '約215°C–265°C（強設定またはベルト詰まり）' },
      { aspect: 'EU 2017/2158 軟質パン基準', item1Value: '小麦 50 µg/kg / その他 100 µg/kg 付近に抑えやすい', item2Value: '附属書 IV 基準値を数倍上回るリスク大' },
      { aspect: 'アクリルアミドと熱分解', item1Value: '適度なメイラード反応と内部の保湿を維持', item2Value: 'アクリルアミド急増＋苦味の PAH・アクロレイン' },
      { aspect: 'パン生地による差', item1Value: 'サワードウ（pH 4.2–4.5）は約55%–65%低減', item2Value: 'ブリオッシュ（2.45×）や米粉/芋系 GF（1.65×）は焦げやすい' },
      { aspect: '風味・食感', item1Value: '外カリッと中はふんわり、甘い穀物の香り', item2Value: '苦味と焦げ臭が強く、中はパサつきやすい' },
      { aspect: '運用管理', item1Value: '中設定 / 30秒速度＋カラーチャート確認', item2Value: '最大火力放置やコンベア詰まり' },
    ],
    item1Pros: [
      'サクサク感を維持しつつ IARC グループ2A アクリルアミドを低減',
      'EU 規則 2017/2158 附属書 IV の軟質パン低減基準に整合',
      '小麦本来の香ばしさとしっとりしたクラムを両立',
    ],
    item2Pros: [
      '特殊なレシピで強い苦味を求める場合のみ適する',
      '水分量の多い具材向けに極限まで乾燥させたい用途',
    ],
    useCases: [
      '毎日の朝食：「黒や濃い茶色ではなく、きつね色」で止めるのが基本ルール。',
      '業務用ビュッフェ：色見本を設置し、糖分の多いブリオッシュ（11.5%）やグルテンフリーは時間を短縮。',
      '低リスク選択：長期発酵サワードウパンを選ぶと、低 pH によりアクリルアミドが ~55%–65% 減少。',
    ],
    safetyNotes: [
      'EU 2017/2158 附属書 IV の区分に注意：小麦軟質パン 50 µg/kg、その他軟質パン 100 µg/kg、クリスプブレッド/ビスケット 350 µg/kg、非芋系クラッカー/焙煎コーヒー 400 µg/kg、フライドポテト 500 µg/kg。',
      'IARC はアクリルアミドをグループ2A（おそらく発がん性あり）に分類しており、ALARA（可能な限り低減）が推奨されます。',
      '焦げた場合は黒い部分を削り取るか廃棄し、バターやジャムで苦味を隠さないでください。',
      '薄切り乾燥パンに冷凍ベーグル設定を使うと ~265°C 付近まで急上昇するため厳禁です。',
    ],
    faqs: [
      { question: '少し焦げたトーストを食べても大丈夫ですか？', answer: 'たまに少量なら急性リスクは低いものの、習慣的な摂取はアクリルアミド（グループ2A）や熱分解物質の摂取増につながります。黒い部分を削り、きつね色に仕上げるのが確実です。' },
      { question: 'EU の軟質パン向けアクリルアミド基準値はいくらですか？', answer: 'EU 規則 2017/2158 附属書 IV では小麦軟質パンが 50 µg/kg、その他軟質パンが 100 µg/kg です。350 µg/kg はビスケット類、400 µg/kg はクラッカーや焙煎コーヒーの基準です。' },
      { question: 'ブリオッシュや米粉パンが早く焦げる理由は？', answer: 'ブリオッシュは還元糖が約11.5%と高く、グルテンフリーの米・芋でんぷんパンは遊離アスパラギン（~320 mg/kg）が多く乾燥も速いためです。サワードウは低 pH（4.2–4.5）で約55%–65%抑えられます。' },
    ],
    relatedComparisons: ['bare-nichrome-vs-sheathed-quartz-conveyor-toaster', 'sourdough-bread-vs-yeast-bread-toasting-acrylamide', 'pop-up-toaster-vs-toaster-oven', 'fridge-vs-counter-bread'],
    relatedItems: ['/tools/commercial-conveyor-toaster-modeler/', '/tools/toaster-element-acrylamide-safety-simulator/'],
    technicalSpecs: compareSpecs['light-golden-toast-vs-dark-charred-toast-acrylamide'],
  },
  {
    slug: '304-316l-stainless-vs-decorative-metal-food-contact',
    category: 'container-material',
    item1: '不動態化 304 / 316L 食品グレードステンレス',
    item2: '未認証の装飾用・メッキ金属パーツ（EU RASFF #2026.10974）',
    winner: 'item1',
    verdict: '食品や飲料に触れる用途では、不動態化 304（18/8）・316L ステンレスが未認証の装飾金属を圧倒します。2026年12月9日、フランスは中国製の金属装飾ボールから鉄 143.9 mg/kg が溶出したとして EU RASFF #2026.10974 を通知しました。これは EDQM 第2版（2024）/ CoE CM/Res(2020)9 基準値 40 mg/kg の 3.6倍で、10市場へ流通しました。認証 304/316L は強固な Cr₂O₃ 不動態被膜を保ちます。',
    table: [
      { aspect: '鉄溶出 vs. CoE 40 mg/kg 基準', item1Value: '健常な不動態化状態で 40 mg/kg を大幅に下回る', item2Value: 'EU RASFF #2026.10974 で 143.9 mg/kg 検出（3.6×超過）' },
      { aspect: '食品接触トレーサビリティ', item1Value: 'AISI 304/316L 証明書・NSF 51・EU DoC あり', item2Value: '装飾ラベルのみで溶出試験を欠く例が多い' },
      { aspect: '酸性・塩分への耐食性', item1Value: '高耐食（316L は Mo 2%–3% 添加で塩水・酸に強い）', item2Value: '薄いメッキが剥がれ、鉄基材が容易に露出' },
      { aspect: '多元素基準（CoE SRL）', item1Value: 'Ni 0.14 / Cr(III) 1.0 / Mn 0.55 / As 0.002 mg/kg 対応', item2Value: '合金不明で Fe・Mn・Pb・Cd 溶出の恐れ' },
      { aspect: '耐熱・食洗機耐性', item1Value: 'オーブン・煮沸・食洗機対応', item2Value: 'アルカリ洗剤と熱でメッキが急速に劣化' },
      { aspect: '市場措置状況', item1Value: '世界標準の食品接触規格', item2Value: 'RASFF #2026.10974 で10市場の回収・表示変更・追跡を実施' },
    ],
    item1Pros: [
      '不動態 Cr₂O₃ 被膜によりサビ・鉄溶出・金属臭を防止',
      'CoE CM/Res(2020)9、EC 1935/2004、NSF/ANSI 51 準拠で安心',
      '熱料理・飲料・食洗機で繰り返し使用可能',
    ],
    item2Pros: [
      '食品に直接触れないディスプレイ用途なら安価',
      '隔離すれば装飾バリエーションが豊富',
    ],
    useCases: [
      'ケーキ飾り球・アイスキューブ・セルクル・ピック：食品接触表示のある 304 / 316L を徹底。',
      '塩水・柑橘・酢など酸塩の強い環境：耐孔食性の高い 316L を選択。',
      '食品表示のない金属オーナメント：飾りのみに留めるかクッキングシートで隔離。',
    ],
    safetyNotes: [
      'EU RASFF #2026.10974（2026年12月9日、フランス通知、中国原産）は10市場（ベルギー、ブルガリア、フランス、ドイツ、ポーランド、ポルトガル、ルーマニア、スペイン、スイス、コートジボワール）に流通。',
      'EDQM 第2版（2024）/ CoE CM/Res(2020)9 の鉄 40 mg/kg は ALARA（合理的に達成可能な限り低く）基準であり、143.9 mg/kg は不動態化不良を示します。',
      '関連 SRL：ニッケル 0.14 mg/kg、三価クロム 1.0 mg/kg、マンガン 0.55 mg/kg、ヒ素 0.002 mg/kg。',
      '鉄過剰症（ヘモクロマトーシス等）の方は特に未認証金属を避けてください。',
    ],
    faqs: [
      { question: 'なぜ RASFF #2026.10974 で金属装飾ボールが回収されたのですか？', answer: 'フランスの検査で中国製金属装飾ボールから 143.9 mg/kg の鉄溶出が確認され、EDQM 第2版（2024）/ CoE CM/Res(2020)9 の 40 mg/kg 基準を 3.6倍上回ったため、10市場で回収と表示是正が行われました。' },
      { question: '鉄 40 mg/kg は急性中毒の基準ですか？', answer: 'いいえ、ALARA に基づく技術・品質基準です。適切な食品用金属は十分下回るため、143.9 mg/kg は食品接触に不適格であるサインです。' },
      { question: '304 と 316L はどう使い分けるべきですか？', answer: '通常の調理・飲料には 304（18/8）で十分です。塩分・酸・業務用食洗機が過酷な場合はモリブデン入りの 316L を選んでください。' },
    ],
    relatedComparisons: ['304-stainless-brazier-grill-vs-uncoated-carbon-steel-brazier', '420-stainless-knife-vs-rust-prone-carbon-steel-knife', '304-stainless-rotisserie-drip-pan-vs-disposable-aluminum-pan', 'raw-cast-iron-vs-stainless-steel-acidic-tomato-sauce'],
    relatedItems: ['/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-316l-stainless-vs-decorative-metal-food-contact'],
  },
  {
    slug: 'virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box',
    category: 'container-material',
    item1: 'バージンパルプ食品グレードピザ箱（BfR XXXVI 準拠）',
    item2: '無内張りの再生段ボールピザ箱（EU RASFF #2026.11025）',
    winner: 'item1',
    verdict: '熱く脂分の多いピザに直接触れる箱には、バージンパルプ食品グレード箱（または PFAS フリー認証バージン内敷き紙）が無内張り再生紙箱を上回ります。2026年12月10日、フランスはルーマニア産ピザ箱から鉛とフタル酸エステル DBP（高）・DEHP・DIBP を検出し、深刻な EU RASFF #2026.11025 を発令しました。65°C–85°C 超の熱油が再生パルプのインク・接着剤・可塑剤残渣を生地へ移行させます。',
    table: [
      { aspect: '鉛（Pb）基準適合', item1Value: 'BfR XXXVI 適合バージン材（冷水抽出 Pb ≤10 µg/L, Cd ≤5 µg/L）', item2Value: 'EU RASFF #2026.11025 で鉛超過を警告（ルーマニア産）' },
      { aspect: 'フタル酸エステル（DBP/DEHP/DIBP）', item1Value: '再生インク由来の可塑剤混入なし', item2Value: 'DBP 高濃度＋DEHP・DIBP 検出（EU 2023/1442 参照）' },
      { aspect: '熱油による移行性', item1Value: '油染みが出ても汚染物質の背景値が極めて低い', item2Value: '熱油が親油性フタル酸エステルをクラストへ抽出' },
      { aspect: '検査要件（BfR XXXVI）', item1Value: '標準的なバージン繊維適合宣言（DoC）', item2Value: '再生紙使用時はフタル酸・重金属・バリア性の厳密分析が必要' },
      { aspect: '環境配慮の両立', item1Value: '内側バージンシート＋外箱再生段ボールが最適解', item2Value: '乾燥食品の二次外装箱に限定推奨' },
      { aspect: 'PFAS 確認', item1Value: 'PFAS フリー処理を確認（EU PPWR 2026年8月12日施行）', item2Value: '旧フッ素コートと混合古紙の複合リスク' },
    ],
    item1Pros: [
      '古紙由来のインク・接着剤・鉛・DBP/DEHP/DIBP 混入を回避',
      '独 BfR XXXVI（Pb ≤10 µg/L）および FDA 21 CFR § 176.170 に適合',
      'プラスチックラップ不要で熱々のテイクアウトに対応',
    ],
    item2Pros: [
      'コストが低く、油に触れない外装箱のリサイクル循環に適する',
      'PFAS フリーのバージン内敷き紙と併用すれば安全に運用可能',
    ],
    useCases: [
      '熱々ピザ・カルツォーネの直置き：BfR XXXVI 適合バージン箱かバージン敷き紙を使用。',
      '環境配慮型ピザ店：外箱を再生紙にし、接触面へ無漂白・PFAS フリーバージン紙を敷く。',
      '残りピザの保存：速やかにガラスまたはステンレス容器へ移して冷蔵・再加熱。',
    ],
    safetyNotes: [
      'EU RASFF #2026.11025（2026年12月10日、フランス通知、ルーマニア産）はピザ箱の鉛および DBP（高）・DEHP・DIBP による深刻なリスクを通知。',
      '独 BfR 勧告 XXXVI は紙・板紙の冷水抽出液で鉛 ≤10 µg/L、カドミウム ≤5 µg/L とし、再生繊維ではフタル酸検査を要求しています。',
      'EU 規則 2023/1442 はプラスチック向け（DBP 0.12 mg/kg、DEHP 0.6 mg/kg、グループ36合計値）ですが、EC 1935/2004 の安全評価でも参照されます。',
      '段ボール箱ごとオーブンや電子レンジで再加熱しないでください。',
    ],
    faqs: [
      { question: 'なぜピザ箱から鉛やフタル酸エステルが見つかるのですか？', answer: '再生パルプには過去の印刷インク・接着剤・コーティングに含まれる鉛、DBP、DEHP、DIBP が残留しやすいためです。2026年12月の EU RASFF #2026.11025 はルーマニア産ピザ箱でこの問題を警告しました。' },
      { question: 'すべての再生ピザ箱が危険ですか？', answer: 'いいえ。BfR XXXVI は重金属（Pb ≤10 µg/L）やフタル酸基準を満たすか、認証機能バリアで食品と隔離されていれば認めています。未認証で直置きされる箱が高リスクです。' },
      { question: '余ったピザは箱のまま冷蔵庫に入れてよいですか？', answer: '避けるのが賢明です。油の長時間接触で移行が増え、湿った箱が臭いや乾燥の原因にもなるため、ガラスやステンレス容器へ移してください。' },
    ],
    relatedComparisons: ['pfas-free-pizza-box-vs-greaseproof-lined-cardboard', 'unbleached-cotton-butchers-twine-vs-polyester-cooking-twine', 'microwave-vs-oven-reheating-pizza', 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['virgin-fiber-pizza-box-vs-recycled-cardboard-pizza-box'],
  },
  {
    slug: 'riveted-pan-handle-vs-screw-cap-pan-handle',
    category: 'container-material',
    item1: 'ソリッドリベット留め・全周溶接ステンレスハンドル',
    item2: '中空スクリューキャップ式ハンドル（CPSC リコール #26-377）',
    winner: 'item1',
    verdict: '日常のソテーパンでは、ソリッドリベット留めや全周溶接ハンドルが中空スクリューキャップ構造を安全性で明確に上回ります。2026年4月2日、米国 CPSC リコール #26-377 は Granitestone Diamond Pro Blue 2点セット（10"・11.5"、UPC 0-80313-08131-6）約74万セットを対象とし、加熱中に金属キャップが外れて激しく飛散した報告が98件（打撲・軽いやけど含む）ありました。リベット・溶接には飛散する中空キャップ自体が存在しません。',
    table: [
      { aspect: '飛散・リコールリスク', item1Value: '取り外せる中空キャップなし。恒久的なリベット/溶接固定', item2Value: 'CPSC #26-377（約74万セット）：98件飛散報告、やけど・打撲あり' },
      { aspect: '熱膨張への耐性', item1Value: '260°C超のコンロ・オーブン熱サイクルに安定対応', item2Value: '膨張差と内部水蒸気でキャップが押し出される危険' },
      { aspect: '構造強度', item1Value: '熱油や煮込み満載でも高いせん断強度余裕', item2Value: '隠れたネジが熱衝撃で徐々に緩む恐れ' },
      { aspect: '内部の衛生性', item1Value: '溶接：完全フラット｜リベット：周囲の丁寧な洗浄が必要', item2Value: '見た目はフラットでもキャップ裏の空洞に水分が滞留' },
      { aspect: '長期耐久性', item1Value: '締め直し不要で数十年の寿命', item2Value: '緩みが見えず破断・飛散まで気付きにくい' },
      { aspect: 'リコール返金対応', item1Value: 'CPSC #26-377 対象外', item2Value: '888-230-6698 / granitestone.com で返送後全額返金' },
    ],
    item1Pros: [
      '高温コンロ上で装飾キャップが飛び出す危険がゼロ',
      '強火調理からオーブン仕上げまで高信頼（グリップ耐熱は要確認）',
      '業務用溶接タイプなら恒久強度と汚れが溜まらない内面を両立',
    ],
    item2Pros: [
      '製造コストが低く、露出ネジであれば締め直しが簡単',
      '鍋内側にリベット頭が突出しない',
    ],
    useCases: [
      '毎日のフライパン・ソテーパン：全周溶接かダブルリベットのステンレス製を選択。',
      '自宅の点検：青色・銀ハンドルの Granitestone 10"/11.5" セット（UPC 0-80313-08131-6）を即確認。',
      'オーブン調理：洗浄水が入り込みやすい中空キャップ構造を回避。',
    ],
    safetyNotes: [
      '米国 CPSC リコール #26-377（2026年4月2日）対象は E Mishan & Sons (EMSON) 輸入の Granitestone Diamond Pro Blue 2点セット（10"・11.5"、銀ハンドル、UPC 0-80313-08131-6）約740,000セット。',
      '2021年8月〜2026年2月に Costco、Costco.com、Walmart.com、Amazon.com で販売（約$40）。',
      '直ちに使用を中止し、888-230-6698 または www.granitestone.com（「RECALL INFORMATION」）から返金手続きを行ってください（返送必須）。',
      '構造を問わず、グラつきがあるハンドルは熱湯こぼれの恐れがあるため即座に使用停止してください。',
    ],
    faqs: [
      { question: 'CPSC リコール #26-377 の対象製品は？', answer: 'Granitestone Diamond Pro Blue ステンレス製ソテーパン2点セット（10インチ＆11.5インチ、銀ハンドル、UPC 0-80313-08131-6）約740,000セットで、2021年8月〜2026年2月に Costco や Amazon.com 等で販売されました。' },
      { question: '対象パンの返金方法は？', answer: '使用を直ちにやめ、888-230-6698 または www.granitestone.com の「RECALL INFORMATION」へ連絡してください。鍋本体の返送後に全額返金されます。' },
      { question: '溶接ハンドルとリベット留めはどちらが安全？', answer: 'どちらも中空キャップ飛散リスクはありません。リベットは機械的安心感が大きく、業務用溶接は内面の段差がなく衛生的です。' },
    ],
    relatedComparisons: ['cast-iron-vs-stainless-steel', 'nonstick-vs-stainless-pan', 'ceramic-nonstick-vs-teflon-ptfe-pans', 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead'],
    relatedItems: ['/tools/product-recalls-scanner/', '/tools/pan-scratch-inspector/'],
    technicalSpecs: compareSpecs['riveted-pan-handle-vs-screw-cap-pan-handle'],
  },
];

function upsertBatch(fileRel, additions) {
  const filePath = path.resolve(__dirname, '..', fileRel);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const filtered = data.filter((item) => !wave137Slugs.includes(item.slug));
  const updated = [...filtered, ...additions];
  fs.writeFileSync(filePath, JSON.stringify(updated, null, 2) + '\n', 'utf8');
  console.log(`Updated ${fileRel}: ${data.length} -> ${updated.length}`);
}

function updateCompareSpecsCjs() {
  const specPath = path.resolve(__dirname, '../src/data/specs/compare.cjs');
  const existing = require(specPath);
  const merged = { ...existing, ...compareSpecs };
  const out = `module.exports = ${JSON.stringify(merged, null, 2)};\n`;
  fs.writeFileSync(specPath, out, 'utf8');
  console.log(`Updated src/data/specs/compare.cjs: ${Object.keys(existing).length} -> ${Object.keys(merged).length}`);
}

if (require.main === module) {
  upsertBatch('src/data/comparisons.json', enComparisons);
  upsertBatch('src/data/comparisons.es.json', esComparisons);
  upsertBatch('src/data/comparisons.pt.json', ptComparisons);
  upsertBatch('src/data/comparisons.zh-cn.json', zhComparisons);
  upsertBatch('src/data/comparisons.ja.json', jaComparisons);
  updateCompareSpecsCjs();
}

module.exports = {
  wave137Slugs,
  compareSpecs,
};
