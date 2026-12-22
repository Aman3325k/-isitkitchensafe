#!/usr/bin/env node
'use strict';

/**
 * Wave 123 (TOOL-CONSUMER-150):
 * Adds 5 peer-reviewed & regulatory-grounded comparisons across all 5 languages
 * (318 -> 323 comparisons, +25 localized pages -> 13,092 total pages)
 * and appends canonical technicalSpecs to src/data/specs/compare.cjs.
 *
 * Idempotent: re-running replaces matching Wave 123 slugs cleanly without duplicates.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave123Slugs = [
  'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
  'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
  'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
  'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
  'lump-charcoal-vs-charcoal-briquettes-pah-safety',
];

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      category: 'cooking-method',
      item1: 'Ceramic / Metal-Mesh Infrared Charbroiler',
      item2: 'Radiant / Lava-Rock Gas Charbroiler',
      winner: 'depends',
      verdict:
        'For lower smoke, fewer open-flame flare-ups, and reduced airborne Polycyclic Aromatic Hydrocarbon (PAH) particulate load in commercial kitchens, infrared charbroilers outperform traditional radiant or lava-rock gas units. By converting combustion energy into high-intensity infrared radiation at ceramic tile or metal-mesh emitters rather than heating fat-coated rocks around open flames, infrared burners cut convective flare-ups sharply. However, neither system eliminates PAH formation completely when rendered animal fat hits extreme temperatures: high-fat cuts still vaporize lipids into smoke containing IARC Group 1 benzo[a]pyrene (BaP). Keep exhaust ventilation active under NFPA 96 / UL 710, monitor worker exposure against the NIOSH REL (0.10 mg/m³ TWA) and OSHA 29 CFR 1910.1000 Table Z-1 (0.20 mg/m³ TWA), and trim excess fat to stay comfortably below Commission Regulation (EU) 2023/915 benchmarks (5.0 µg/kg BaP and 30.0 µg/kg PAH4 for grilled meats).',
      table: [
        {
          aspect: 'Heat Transfer & Flare-Up Mechanism',
          item1Value: 'High-intensity infrared ceramic tiles/mesh; vaporizes surface droplets rapidly with minimal open flame',
          item2Value: 'Angled metal radiants or porous lava rocks over open gas flames; grease pools ignite flare-ups',
        },
        {
          aspect: 'PAH / Benzo[a]pyrene (IARC Group 1) Smoke Profile',
          item1Value: 'LOWER airborne smoke & soot-bound PAH yield when fat is trimmed and emitter screens stay clean',
          item2Value: 'HIGHER smoke & lipid-pyrolysis PAH deposition during sustained dripping onto hot shields/rocks',
        },
        {
          aspect: 'EU 2023/915 Food Contaminant Benchmark',
          item1Value: 'Easier control under 5.0 µg/kg BaP / 30.0 µg/kg PAH4 (heat-treated grilled meat)',
          item2Value: 'Higher risk of exceeding 5.0 µg/kg BaP / 30.0 µg/kg PAH4 if flare-ups char meat surfaces',
        },
        {
          aspect: 'Occupational Air Limits (Staff Exposure)',
          item1Value: 'Requires NFPA 96 hood capture to stay well below NIOSH REL 0.10 mg/m³ & OSHA 0.20 mg/m³ TWA',
          item2Value: 'Demands heavier exhaust CFM/makeup air to control denser grease-laden particulate plumes',
        },
        {
          aspect: 'Thermal Cleaning & Maintenance Risk',
          item1Value: 'Fragile ceramic ports clog if grease cakes on cool emitters; avoid water sprays (flash-steam risk)',
          item2Value: 'Lava rocks absorb grease like sponges and require periodic full replacement to curb rancid smoke',
        },
      ],
      item1Pros: [
        'Fast radiant searing reaches cooking temperatures rapidly and locks moisture into lean proteins.',
        'Substantially fewer open-flame flare-ups compared with lava rocks or saturated metal radiants.',
        'Lower grease-smoke particulate load helps kitchens meet indoor air quality and exhaust filtration targets.',
        'Even radiant distribution reduces cold spots and accidental surface charring of thin cuts.',
      ],
      item2Pros: [
        'Lower upfront capital cost and simpler mechanical burner replacement parts.',
        'Rugged cast-iron or heavy steel radiants tolerate rough commercial brush-downs better than ceramic tiles.',
        'Produces pronounced traditional smoky char flavor profile sought in classic steakhouses.',
        'Wide modular availability across standard countertop and heavy-duty restaurant cooklines.',
      ],
      useCases: [
        'High-volume open kitchens or urban storefronts targeting lower smoke plumes, faster ticket times, and reduced PAH particulate exposure should prioritize infrared charbroilers paired with trimmed cuts.',
        'Traditional steakhouses using radiant or lava-rock charbroilers must pair them with heavy-duty NFPA 96 exhaust hoods, UL 1046 baffle filters, frequent radiant burn-offs, and scheduled lava-rock replacement.',
        'Regardless of burner type, trim visible fat caps, pat marinades dry, flip proteins frequently, and avoid pouring water onto grease flare-ups.',
      ],
      safetyNotes: [
        'Never spray water directly onto grease flare-ups inside either charbroiler type: liquid water flashes to ~1,700× steam volume and violently aerosolizes burning oil.',
        'Do not rely on visual smoke level alone to assess worker safety—organic cooking-fume aerosols carry PAHs and fine particulates regulated via OSHA 29 CFR 1910.1000 Table Z-1 (0.20 mg/m³) and NIOSH REL (0.10 mg/m³) benchmarks.',
        'Remember Regulation (EU) 2023/915 enforces stricter limits on smoked meats (2.0 µg/kg BaP / 12.0 µg/kg PAH4) than heat-treated grilled meats (5.0 µg/kg BaP / 30.0 µg/kg PAH4).',
      ],
      faqs: [
        {
          question: 'Do infrared charbroilers eliminate PAHs like benzo[a]pyrene?',
          answer: 'No. Infrared burners reduce open-flame flare-ups and typically generate less dense smoke than lava-rock or radiant gas units, but animal fat hitting superheated emitters or grates can still undergo pyrolysis and produce PAHs including benzo[a]pyrene. Trimming fat and keeping emitters clean remain essential.',
        },
        {
          question: 'Why are lava-rock charbroilers harder to keep low-smoke?',
          answer: 'Porous volcanic rocks trap rendered animal fat inside cavities where it repeatedly re-heats, oxidizes, and burns during later shifts. Unless rocks are turned and replaced frequently, accumulated grease drives heavy flare-ups and elevated particulate smoke.',
        },
        {
          question: 'Which ventilation standard applies to commercial charbroilers?',
          answer: 'In the United States, commercial charbroilers require Type I exhaust hoods built to NFPA 96 and UL 710 standards with listed UL 1046 grease baffle filters, continuous exhaust airflow, and fire-suppression coverage sized for high-heat grease-laden vapors.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Infrared Ceramic/Mesh Emitter vs. Gas Radiant/Lava-Rock Charbroiler',
          threshold: 'EU 2023/915 Grilled Meat: ≤5.0 µg/kg BaP, ≤30.0 µg/kg PAH4 | Smoked: 2.0 / 12.0 µg/kg',
          details: 'Infrared systems reduce direct fat-on-flame flare-ups yet still require lipid management and clean emitter shields to limit IARC Group 1 BaP aerosols.',
        },
        safetyStandard: {
          organization: 'IARC / EU / OSHA / NIOSH / NFPA',
          standard: 'Reg. (EU) 2023/915, OSHA 29 CFR 1910.1000 Table Z-1, NIOSH REL & NFPA 96 / UL 710',
          citation: 'Benchmarks occupational coal-tar-pitch-volatile equivalents (0.10 mg/m³ NIOSH REL; 0.20 mg/m³ OSHA PEL) and commercial grease exhaust controls.',
        },
        applianceSpecs: {
          parameter: 'Commercial Charbroiler Smoke & PAH Protocol',
          guideline: 'Operate Type I NFPA 96 exhaust with UL 1046 stainless baffles, trim excess fat, never spray water on flare-ups, and replace grease-soaked lava rocks.',
        },
      },
      relatedComparisons: [
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'lump-charcoal-vs-charcoal-briquettes-pah-safety',
        'propane-gas-grill-vs-charcoal-grill',
      ],
      relatedItems: [
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
      ],
    },
    {
      slug: 'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      category: 'appliance-safety',
      item1: 'Bristle-Free 316L Stainless Helix Grill Brush',
      item2: 'Synthetic Nylon-Bristle Grill Brush (Cold Grates Only)',
      winner: 'depends',
      verdict:
        'Following massive 2026 CPSC recalls of ~13.8 million metal wire-bristle grill brushes—Nexgrill #26-339 (~10.2M units) and Cuisinart #26-601/#26-717 (~3.6M units total)—both bristle-free stainless helix coils and nylon-bristle brushes eliminate sharp metal wire ingestion. Choose a welded 316L bristle-free stainless helix brush (often paired with a notch scraper) for warm-to-hot grate cleaning: continuous coiled wire cannot shed sharp individual needles into steaks or burgers. Reserve nylon-bristle brushes strictly for completely cooled grates (well below 90°C / 200°F): standard nylon melts around 175°C–220°C (350°F–425°F) and heavy-duty Nylon 6,6 softens and melts near 260°C (500°F), fusing invisible polymer residue onto grates if applied hot.',
      table: [
        {
          aspect: 'Metal Wire Ingestion Hazard',
          item1Value: 'ELIMINATED: Continuous coiled helix/spring design has no cut loose wire bristles',
          item2Value: 'ELIMINATED: Soft polymer bristles contain no rigid metal wires',
        },
        {
          aspect: 'Safe Grate Temperature Window',
          item1Value: 'HIGH HEAT SAFE: Cleans warm or hot grates directly (stainless steel intact >500°C)',
          item2Value: 'COLD GRATES ONLY: Allow grates to cool fully (<90°C / 200°F) before scrubbing',
        },
        {
          aspect: 'Melt / Thermal Degradation Limit',
          item1Value: 'None in normal BBQ use; inspect welds periodically for mechanical fatigue',
          item2Value: 'Standard nylon melts ~175°C–220°C (350°F–425°F); Nylon 6,6 ~260°C (500°F)',
        },
        {
          aspect: 'Cleaning Power on Baked Carbon',
          item1Value: 'VERY HIGH: Rigid coiled stainless edges conform to round/triangular bars + scraper blade',
          item2Value: 'MODERATE: Gentle on porcelain-enameled grates; best paired with warm soapy soak',
        },
        {
          aspect: 'Porcelain-Enamel Scratch Risk',
          item1Value: 'LOW-MODERATE: Use steady pressure; avoid bashing brittle chipped enamel',
          item2Value: 'VERY LOW: Flexible bristles protect intact porcelain-coated cast iron finishes',
        },
      ],
      item1Pros: [
        'Eliminates the loose metal wire-bristle GI perforation hazard driving CPSC Recalls #26-339, #26-601, and #26-717.',
        'Works safely on hot or warm grates right after preheating or cooking without melting.',
        'Corrosion-resistant 304/316L stainless coils withstand moisture, grease, and outdoor storage.',
        'Built-in side scrapers tackle crusted carbon between grill bars without loose filaments.',
      ],
      item2Pros: [
        'Gentle on delicate porcelain-enameled cast iron grates, avoiding coating scratches.',
        'Zero risk of rigid metal shards detaching into food during scrubbing.',
        'Lightweight, affordable, and easy to rinse in warm soapy water after cold-grate cleaning.',
        'Often features bright red/colored filaments that improve visual inspection on dark grates.',
      ],
      useCases: [
        'Use a bristle-free 316L stainless helix brush with integrated scraper when you need to clean hot grates right before grilling or immediately after searing.',
        'Use a bright-colored nylon-bristle brush exclusively on completely cold grates alongside mild soap or baking soda paste—never hang it on a hot grill handle.',
        'For ultra-minimal maintenance, pair either tool with a wipe-down using an oiled folded paper towel held in long locking tongs before placing food on the grates.',
      ],
      safetyNotes: [
        'Stop using recalled metal wire-bristle grill brushes immediately—check CPSC #26-339 (Nexgrill models 530-0024 to 530-0042) and Conair/Cuisinart #26-601 / #26-717 (~3.6M units combined).',
        'Never apply a nylon-bristle brush to hot or recently extinguished grill grates; melted nylon strands can stick to grates and transfer into subsequent meals.',
        'Inspect even bristle-free coil brushes before each grilling season: replace any brush with broken welded rings, frayed frames, or deformed/melted nylon tufts.',
      ],
      faqs: [
        {
          question: 'Which grill brushes were recalled by the CPSC in 2026?',
          answer: 'In March 2026, CPSC Recall #26-339 covered approximately 10.2 million Nexgrill metal wire-bristle grill brushes sold at Home Depot. In July and August 2026, Conair/Cuisinart Recalls #26-601 (~1.7 million) and #26-717 (+~1.9 million, ~3.6 million total) recalled wire-bristle brushes because loose bristles can detach and cause serious internal injuries if swallowed.',
        },
        {
          question: 'Can you use a nylon grill brush on a hot grill?',
          answer: 'No. Standard nylon melts around 350°F–425°F (175°C–220°C), and even heat-stabilized Nylon 6,6 melts near 500°F (260°C)—well within active grill grate temperatures. Always let the grill cool completely before using a nylon brush.',
        },
        {
          question: 'Are bristle-free stainless helix brushes completely risk-free?',
          answer: 'They eliminate the sharp loose wire-bristle hazard associated with traditional tufted brushes, making them substantially safer. Still inspect coils and welds periodically for metal fatigue and wipe grates with a damp/oiled cloth before cooking.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Continuous 316L Stainless Helix Coil vs. PA6 / PA66 Nylon Bristles',
          threshold: 'Nylon Melt: ~175°C–220°C (PA6) / ~260°C (PA66) | 316L Safe: >500°C',
          details: 'Eliminates loose wire-bristle detachment while separating hot-grate stainless cleaning from strictly cold-grate (<90°C) nylon polymer brushing.',
        },
        safetyStandard: {
          organization: 'US CPSC',
          standard: 'CPSC Recalls #26-339 (Nexgrill, ~10.2M), #26-601 & #26-717 (Cuisinart, ~3.6M)',
          citation: '2026 federal recall actions targeting wire-bristle grill brush detachment and GI perforation injuries.',
        },
        applianceSpecs: {
          parameter: 'Safe Grill Grate Cleaning Protocol',
          guideline: 'Use welded bristle-free stainless coils or wood scrapers for warm grates; reserve bright nylon brushes strictly for completely cold grates and inspect before cooking.',
        },
      },
      relatedComparisons: [
        'wire-grill-brush-vs-wooden-scraper',
        'cast-iron-vs-stainless-steel-grill-grates',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
    {
      slug: 'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
      category: 'appliance-safety',
      item1: 'UL 1046 Stainless Steel Grease Baffle Filter',
      item2: 'Woven Aluminum Mesh Range Hood Filter',
      winner: 'item1',
      verdict:
        'UL 1046-listed stainless steel grease baffle filters win decisively for fire safety, durability, and commercial code compliance. Under NFPA 96, standalone woven aluminum mesh filters are explicitly prohibited as primary grease-removal devices in commercial hoods because they trap grease inside a wire matrix directly in the airstream and fail to block open flames from entering exhaust ducts. Stainless steel baffles force grease-laden air through overlapping S-shaped channels so condensed oil drains continuously into a trough while providing a certified flame arrestor. They also survive alkaline dishwasher detergents that rapidly pit and oxidize bare aluminum mesh.',
      table: [
        {
          aspect: 'NFPA 96 / UL 1046 Code Compliance',
          item1Value: 'REQUIRED & COMPLIANT: Certified flame arrestor & primary grease removal device',
          item2Value: 'PROHIBITED standalone in commercial hoods (allowed only downstream or factory-listed)',
        },
        {
          aspect: 'Open-Flame Duct Barrier',
          item1Value: 'HIGH: Overlapping steel channels divert & extinguish rising stove/grill flames',
          item2Value: 'POOR: Grease-soaked wire strands ignite & transmit flames straight into ductwork',
        },
        {
          aspect: 'Grease Storage Behavior',
          item1Value: 'Continuously drains liquid grease downward into a removable hood cup/trough',
          item2Value: 'Traps oil inside tangled wire layers right inside the hot exhaust airflow',
        },
        {
          aspect: 'Dishwasher Detergent Durability',
          item1Value: 'EXCELLENT: 304/430 stainless withstands hot caustic alkaline wash & soak tanks',
          item2Value: 'POOR: High-pH dishwasher tabs oxidize, darken & corrode bare aluminum mesh',
        },
        {
          aspect: 'Airflow Resistance Over Time',
          item1Value: 'STABLE: Open directional channels maintain consistent CFM capture between cleanings',
          item2Value: 'DEGRADES FAST: Internal grease clogs narrow pores, starving range-hood CFM',
        },
      ],
      item1Pros: [
        'Certified flame-arresting geometry keeps flash fires out of ceiling exhaust ducts under UL 1046 and NFPA 96.',
        'Smooth heavy-gauge stainless steel channels release grease easily in dishwashers or commercial soak tanks.',
        'Maintains predictable static pressure and steady hood CFM capture across busy cooking cycles.',
        'Impervious to alkaline dishwasher detergent oxidation and lasts decades with routine care.',
      ],
      item2Pros: [
        'Lightweight, inexpensive replacement panels for light-duty residential range hoods.',
        'High fine-aerosol surface area when clean—useful only as a secondary layer in listed designs.',
        'Standard OEM fit inside many budget under-cabinet and over-the-range home microwaves.',
      ],
      useCases: [
        'All commercial kitchens, food trucks, and high-heat residential gas ranges should use UL 1046 stainless steel baffle filters sized to hood manufacturer static-pressure specs.',
        'If your home hood only accepts aluminum mesh panels, hand-wash them gently in warm water with mild dish soap + baking soda (never harsh alkaline dishwasher pods) and replace clogged or bent panels.',
        'Clean baffle filters weekly to monthly depending on frying/charbroiling volume—never operate a range hood with missing or misaligned baffle filters leaving open gaps.',
      ],
      safetyNotes: [
        'NFPA 96 prohibits leaving gaps between baffle filters or substituting uncertified residential mesh panels in commercial Type I hoods—either violation voids fire suppression protection.',
        'Bare aluminum mesh filters placed in automatic dishwashers undergo alkaline corrosion, producing powdery residue and weakening wire strands that shed fragments.',
        'Degrease the hidden hood grease trough/cup simultaneously with filters; overflowing drain cups are a leading ignition source above high-heat burners.',
      ],
      faqs: [
        {
          question: 'Are aluminum mesh grease filters allowed in commercial kitchens?',
          answer: 'No. NFPA 96 prohibits standalone mesh filters as primary grease-removal devices in commercial cooking exhaust hoods because they hold grease inside the airstream and fail flame-arrestance tests. Commercial hoods must use listed grease removal devices—typically UL 1046 stainless steel baffle filters—unless a mesh unit is tested as an integral part of a factory-listed assembly or secondary downstream stage.',
        },
        {
          question: 'Can I put aluminum range hood mesh filters in the dishwasher?',
          answer: 'Avoid harsh alkaline dishwasher detergents on bare aluminum mesh filters. High-pH detergents react with aluminum, causing dark discoloration, white oxidation powder, and premature structural weakening. Soak in hot water with mild liquid dish soap and baking soda instead; stainless steel baffles, by contrast, are dishwasher-safe.',
        },
        {
          question: 'Can I upgrade my home mesh range hood to stainless baffle filters?',
          answer: 'Only if a baffle filter kit is approved for your hood’s exact dimensions, frame mounting clips, and blower static pressure curve. Residential hoods with weak fans may lose capture efficiency if retrofitted with heavier baffles designed for higher-CFM ducted canopies.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Heavy-Gauge Stainless Steel Baffle vs. Knitted Bare Aluminum Mesh',
          threshold: 'UL 1046 Flame Arrestance & Grease Extraction | Commercial pH-Safe Dishwasher Care',
          details: 'Smooth stainless baffle channels drain liquid grease continuously away from flames; aluminum mesh holds fuel internally and corrodes in alkaline wash.',
        },
        safetyStandard: {
          organization: 'NFPA / UL',
          standard: 'NFPA 96 (Ventilation Control & Fire Protection) & UL 1046 Grease Filter Standard',
          citation: 'Mandates listed flame-arresting grease filters in commercial hoods and prohibits standalone primary mesh panels.',
        },
        applianceSpecs: {
          parameter: 'Hood Filter Maintenance & Fire Barrier Rule',
          guideline: 'Keep UL 1046 stainless baffles snugly installed with zero gaps, empty grease cups regularly, and wash bare aluminum home mesh by hand in mild soap.',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'hard-anodized-vs-bare-aluminum-cookware',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      category: 'container-material',
      item1: 'Uncertified Imported Aluminum / Hindalium Milk Pan',
      item2: 'Certified 18/8 (304) Stainless Steel Milk Pan / Saucepan',
      winner: 'item2',
      verdict:
        'Certified 18/8 (304) stainless steel milk pans and saucepans are overwhelmingly safer than uncertified imported aluminum, brass, or Hindalium/Indalium alloy vessels. Across 2025–2026 safety alerts and recalls, the US FDA flagged multiple imported brands—including Sonex, Silver Horse (Caldero 28, Degda 20/24, milk pans, Kadai 26), Chef Brand (24-cm milk pans), IKM, Tiger White, A-Cook, Dolphin, and JK Vallabhdas—for leaching dangerous levels of lead directly into food. Because there is NO known safe level of lead exposure (especially for infants, children, and pregnant individuals), immediately stop using matching recalled cookware, dispose of it securely without donating it, and switch to certified 304/316L stainless steel or Borosilicate glass.',
      table: [
        {
          aspect: 'Lead (Pb) Leaching Risk',
          item1Value: 'HIGH in flagged unrefined/recycled alloys (FDA 2025–2026 recalls & alerts)',
          item2Value: 'NONE expected from certified austenitic 18/8 (304) / 316L food-grade steel',
        },
        {
          aspect: 'Aluminum Migration (EFSA TWI: 1 mg/kg bw/wk)',
          item1Value: 'HIGH when simmering acidic milk/tomato/tamarind sauces or salty broths',
          item2Value: 'NEGLIGIBLE: Passivated chromium-oxide layer seals reactive core metals',
        },
        {
          aspect: 'Regulatory Traceability & Testing',
          item1Value: 'Often lacks third-party migration DoC, alloy stamp, or traceable US/EU recall contact',
          item2Value: 'Meets FDA, NSF/ANSI 51, and EDQM 2nd Ed. (2024) CM/Res(2020)9 SRL standards',
        },
        {
          aspect: 'Acidic Simmering & Food Storage',
          item1Value: 'UNSAFE: Accelerates metal dissolution and pitting inside soft aluminum matrix',
          item2Value: 'SAFE for simmering chai, sauces & broth (cool quickly & avoid storing high-salt brine)',
        },
        {
          aspect: 'Recommended Action for Recalled Units',
          item1Value: 'STOP use immediately; discard securely—FDA warns NEVER donate or gift',
          item2Value: 'Dishwasher-safe, durable lifelong cookware; passivates naturally with normal use',
        },
      ],
      item1Pros: [
        'Low retail cost and light handling weight in small neighborhood markets.',
        'Fast initial heating on gas burners due to high bare-aluminum thermal conductivity.',
        'Familiar traditional shapes (calderos, milk pans, kadais, topes) for cultural dishes.',
      ],
      item2Pros: [
        'Zero lead contamination hazard from unrefined recycled scrap alloys when sourced from certified brands.',
        'Non-reactive passive Cr₂O₃ film resists tomato, citrus, vinegar, tamarind, and milk acidity.',
        'Dishwasher-safe, dent-resistant, and compatible with gas, electric, and (with 430 base) induction.',
        'Clear stainless alloy grading (18/8, 304, 316L) and traceable manufacturer warranty documentation.',
      ],
      useCases: [
        'Boiling milk, making chai/sauces, preparing baby food, or simmering acidic curries and broths should strictly use certified 304/316L stainless steel (tri-ply or encapsulated base) or borosilicate glass.',
        'Audit older unbranded or Hindalium/Indalium aluminum milk pans, calderos, degdas, and kadais against the FDA lead cookware alert list before cooking again.',
        'If your household regularly cooked in a recalled aluminum or brass pan—especially for young children or during pregnancy—discuss blood lead screening with a healthcare provider.',
      ],
      safetyNotes: [
        'FDA lead cookware alerts explicitly include items branded Sonex, Silver Horse, Chef Brand (24-cm milk pan), IKM, Tiger White, A-Cook, Dolphin, and JK Vallabhdas—check exact model/distributor notices.',
        'Never donate, thrift, resell, or repurpose lead-leaching cookware for gardening or pet bowls; dispose of it safely so nobody else can reuse it.',
        'For rare severe nickel allergies, opt for nickel-free ferritic 18/0 stainless steel or uncoated borosilicate glass/enameled cast iron rather than uncertified aluminum.',
      ],
      faqs: [
        {
          question: 'Why did the FDA warn against Hindalium and certain imported aluminum milk pans?',
          answer: 'Laboratory testing revealed that several imported aluminum, brass, and Hindalium/Indalium alloy vessels—including milk pans, calderos, degdas, and kadais—can leach unsafe levels of lead into food during cooking and storage, likely due to contaminated scrap or unrefined alloy feedstocks.',
        },
        {
          question: 'Can you test an aluminum pot for lead accurately with a home swab kit?',
          answer: 'Consumer hardware-store lead swabs are generally designed for painted surfaces and can give false negatives or unreliable results on bare metal alloys under simmering heat. If a pan matches an FDA-flagged brand/alloy or is unbranded Hindalium, the FDA advises discarding it outright rather than relying on home swabs.',
        },
        {
          question: 'What is the safest affordable replacement for a recalled aluminum milk pan?',
          answer: 'Choose a certified 18/8 (304) or 316L stainless steel saucepan with a bonded aluminum core fully sealed inside stainless steel—it heats evenly without exposing food to bare aluminum or uncontrolled scrap alloys—or use thermal-shock-rated Type 3.3 borosilicate glass.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Uncertified Imported Aluminum / Hindalium Alloy vs. Certified 18/8 (304) Stainless Steel',
          threshold: 'FDA Lead: Zero Safe Exposure Level | EFSA Al TWI: 1 mg/kg bw/wk | EDQM 2024 Ni: 0.14 mg/kg',
          details: 'Encapsulated 304 stainless steel eliminates direct alloy contact and scrap-metal lead leaching while resisting acidic milk, tomato, and tamarind simmers.',
        },
        safetyStandard: {
          organization: 'US FDA / EDQM / CoE',
          standard: 'US FDA 2025–2026 Imported Cookware Lead Alerts & EDQM 2nd Ed. (2024) CM/Res(2020)9',
          citation: 'Covers FDA safety alerts/recalls involving Sonex, Silver Horse, Chef Brand, IKM, Tiger White, A-Cook, Dolphin, and JK Vallabhdas.',
        },
        applianceSpecs: {
          parameter: 'Cookware Recall Disposal & Replacement Protocol',
          guideline: 'Stop using flagged aluminum/Hindalium pans immediately, dispose securely (never donate), and replace with certified 304/316L stainless steel or borosilicate glass.',
        },
      },
      relatedComparisons: [
        '304-stainless-vs-aluminum-serving-utensils',
        'hard-anodized-vs-bare-aluminum-cookware',
        'multi-ply-stainless-steel-vs-coated-aluminum-cookware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      ],
    },
    {
      slug: 'lump-charcoal-vs-charcoal-briquettes-pah-safety',
      category: 'cooking-method',
      item1: 'Pure Hardwood Lump Charcoal',
      item2: 'Standard Charcoal Briquettes (Binder-Formulated)',
      winner: 'item1',
      verdict:
        'For cleaner combustion, zero synthetic binders, and lower particulate-bound Polycyclic Aromatic Hydrocarbon (PAH) emissions, certified pure hardwood lump charcoal wins over standard charcoal briquettes. Pure lump charcoal is carbonized wood meeting EN 1860-2 benchmarks (≥75% fixed carbon, ≤8% ash, ≤8% moisture, zero chemical accelerants). By contrast, compressed briquettes contain binders, mineral fillers, and—in low-cost or non-compliant products—unintended coal, coke, or resin impurities that raise total Σ16PAH smoke, ash (up to 18%), and carbon monoxide output. However, remember that dripping meat fat onto ANY glowing coal drives the biggest food-borne benzo[a]pyrene spike; use two-zone indirect heat and stay clear of match-light lighter-fluid briquettes.',
      table: [
        {
          aspect: 'EN 1860-2 Fixed Carbon & Ash Spec',
          item1Value: '≥75% fixed carbon · ≤8% ash (dry basis) · ≤8% total moisture',
          item2Value: '≥60% fixed carbon · ≤18% ash (dry basis) · higher mineral filler load',
        },
        {
          aspect: 'Binders, Additives & Impurity Risk',
          item1Value: '100% pure carbonized hardwood (when certified scrap-free); zero binders',
          item2Value: 'Requires starch/clay/pitch binders; cheap imports may include coal, coke, or resins',
        },
        {
          aspect: 'Airborne Σ16PAH & Smoke Particulate Load',
          item1Value: 'LOWER soot-bound PAH yield per cook when fully ashed before food hits grates',
          item2Value: 'HIGHER particulate & volatile PAH emissions, especially during startup ignition',
        },
        {
          aspect: 'Burn Profile & Heat Control',
          item1Value: 'Ignites quickly, burns hotter for fast searing; irregular chunks burn less uniformly',
          item2Value: 'Long, even steady heat ideal for low-and-slow indirect smoking (avoid starter-soaked types)',
        },
        {
          aspect: 'Lighter-Fluid / Accelerant Warning',
          item1Value: 'Light with chimney starter + plain paper/paraffin cubes (zero petroleum VOCs)',
          item2Value: 'NEVER use instant/match-light briquettes soaked in petroleum distillates for high-heat grilling',
        },
      ],
      item1Pros: [
        'Pure carbonized hardwood composition eliminates starch, coal-dust, borax, or sodium-nitrate binders.',
        'Lower ash volume (≤8% under EN 1860-2) improves grill airflow and reduces soot resuspension onto food.',
        'Reaches searing heat faster in a chimney starter without petroleum starter fluid.',
        'Higher fixed-carbon ratio (≥75%) typically yields cleaner flames and less unburned volatile smoke.',
      ],
      item2Pros: [
        'Uniform pillow shape delivers predictable temperatures and long burn duration for indirect BBQ.',
        'Widely available and generally lower cost per pound than restaurant-grade hardwood lump.',
        'Additive-free natural briquettes (food-grade starch binder only) offer a cleaner middle-ground option.',
      ],
      useCases: [
        'Use 100% certified hardwood lump charcoal (FSC/EN 1860-2 verified, free of construction scrap) for direct high-heat searing and cleaner smoke profiles.',
        'If you prefer briquettes for multi-hour indirect smoking, select natural 100% hardwood + food-starch briquettes—never instant/self-lighting coal-dust bricks.',
        'Regardless of fuel choice, cook over a two-zone fire, wait until coals glow white-gray with blue-clear exhaust, and use an indirect drip pan to intercept fat before it vaporizes into BaP smoke.',
      ],
      safetyNotes: [
        'Never grill indoors, inside garages, or under unvented awnings: charcoal combustion emits lethal odorless carbon monoxide (CO) regardless of lump vs. briquette purity.',
        'Avoid petroleum lighter fluids and instant-light briquettes—incomplete combustion transfers volatile petroleum hydrocarbons directly onto food surfaces.',
        'PubMed petrographic audits show cheap uncertified lump charcoals can also contain painted scrap wood or plastics; buy single-origin hardwood brands listing compliance with EN 1860-2 or equivalent purity tests.',
      ],
      faqs: [
        {
          question: 'Do charcoal briquettes produce more PAHs than lump charcoal?',
          answer: 'Comparative combustion and inhalation-exposure studies indexed in PubMed generally find higher particulate matter and total Σ16PAH emissions from standard binder-formulated briquettes—especially low-cost brands containing coal dust, mineral fillers, or resin impurities—than from pure hardwood lump charcoal.',
        },
        {
          question: 'What does EN 1860-2 require for safe barbecue charcoal?',
          answer: 'European standard EN 1860-2 specifies ≥75% fixed carbon and ≤8% ash (dry basis) for lump charcoal versus ≥60% fixed carbon and ≤18% ash for briquettes, alongside moisture controls (≤8%) and prohibitions against harmful chemical additives, plastics, glues, and toxic fillers screened via petrographic microscopy.',
        },
        {
          question: 'What causes most of the benzo[a]pyrene on grilled meat?',
          answer: 'Fuel purity matters, yet the largest single spike in food-bound benzo[a]pyrene occurs when rendered animal fat drips directly onto glowing coals, triggering flare-ups and thick pyrolysis smoke that coats meat. Two-zone indirect cooking with a foil drip pan cuts BaP deposition sharply.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Certified Hardwood Lump Charcoal vs. Binder-Formulated Charcoal Briquettes',
          threshold: 'EN 1860-2: Lump ≥75% C / ≤8% ash | Briquettes ≥60% C / ≤18% ash | EU BaP ≤5.0 µg/kg',
          details: 'Pure carbonized wood avoids coal/resin binder contaminants; fat pyrolysis onto hot coals remains the dominant driver of food-surface BaP/PAH4.',
        },
        safetyStandard: {
          organization: 'CEN / EU / PubMed Literature',
          standard: 'EN 1860-2:2023 & Commission Regulation (EU) 2023/915 (BaP 5.0 / PAH4 30.0 µg/kg)',
          citation: 'Synthesizes EN 1860-2 charcoal purity limits and comparative PubMed Σ16PAH inhalation/binder impurity audits.',
        },
        applianceSpecs: {
          parameter: 'Low-PAH Outdoor Charcoal Grilling Protocol',
          guideline: 'Ignite certified lump charcoal in a steel chimney (zero lighter fluid), wait until fully ashed, grill over indirect two-zone heat with a drip pan, and keep strictly outdoors.',
        },
      },
      relatedComparisons: [
        'propane-gas-grill-vs-charcoal-grill',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      ],
      relatedItems: [
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
  ],
  es: [
    {
      slug: 'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      category: 'cooking-method',
      item1: 'Parrilla Charbroiler Infrarroja (Cerámica / Malla Metálica)',
      item2: 'Parrilla Charbroiler de Gas Radiante / Piedra Volcánica',
      winner: 'depends',
      verdict:
        'Para menos humo, menos llamaradas y menor carga de hidrocarburos aromáticos policíclicos (HAP) en el aire de cocinas comerciales, las parrillas infrarrojas superan a las radiantes tradicionales o de piedra volcánica. Al convertir el gas en radiación infrarroja intensa en emisores cerámicos en lugar de calentar piedras impregnadas de grasa sobre llama abierta, reducen drásticamente las llamaradas convectivas. Sin embargo, ninguno de los dos sistemas elimina los HAP cuando la grasa animal toca superficies extremas: los cortes grasos siguen generando humo con benzo[a]pireno (BaP, Grupo 1 de la IARC). Mantenga activa la campana NFPA 96 / UL 710, vigile la exposición laboral frente al REL de NIOSH (0,10 mg/m³ TWA) y OSHA 29 CFR 1910.1000 Tabla Z-1 (0,20 mg/m³ TWA), y recorte la grasa para mantenerse bajo el Reglamento (UE) 2023/915 (5,0 µg/kg BaP y 30,0 µg/kg HAP4 en carnes asadas).',
      table: [
        {
          aspect: 'Mecanismo de Calor y Llamaradas',
          item1Value: 'Emisores infrarrojos de cerámica/malla; vaporizan gotas rápido con mínima llama abierta',
          item2Value: 'Deflectores metálicos o piedra volcánica porosa sobre llama abierta; la grasa provoca llamaradas',
        },
        {
          aspect: 'Humo y Benzo[a]pireno (IARC Grupo 1)',
          item1Value: 'MENOR humo y partículas HAP si se recorta la grasa y se limpian los emisores',
          item2Value: 'MAYOR depósito de humo y HAP por pirólisis lipídica al gotear sobre deflectores/piedras',
        },
        {
          aspect: 'Límite Alimentario UE 2023/915',
          item1Value: 'Control más sencillo por debajo de 5,0 µg/kg BaP / 30,0 µg/kg HAP4 (carne a la parrilla)',
          item2Value: 'Mayor riesgo de superar 5,0 µg/kg BaP / 30,0 µg/kg HAP4 si las llamaradas carbonizan la carne',
        },
        {
          aspect: 'Límites de Aire Laboral',
          item1Value: 'Exige extracción NFPA 96 para quedar muy por debajo de NIOSH 0,10 mg/m³ y OSHA 0,20 mg/m³ TWA',
          item2Value: 'Requiere mayor caudal CFM y aire de reposición para capturar plumas densas de grasa',
        },
        {
          aspect: 'Limpieza y Mantenimiento',
          item1Value: 'Los poros cerámicos frágiles se obstruyen con grasa fría; prohibido rociar agua (vapor súbito)',
          item2Value: 'La piedra volcánica absorbe grasa y exige reemplazo periódico para evitar humo rancio',
        },
      ],
      item1Pros: [
        'Sellado radiante ultrarrápido que retiene jugos en proteínas magras.',
        'Significativamente menos llamaradas de llama abierta que la piedra volcánica o radiantes saturados.',
        'Menor carga de partículas y humo graso para cumplir metas de calidad del aire interior.',
        'Distribución térmica uniforme que reduce puntos fríos y carbonización accidental.',
      ],
      item2Pros: [
        'Menor inversión inicial y repuestos de quemadores mecánicos más sencillos.',
        'Radiantes robustos de hierro o acero soportan cepillados comerciales intensos mejor que la cerámica.',
        'Aporta el perfil clásico de ahumado intenso buscado en asadores tradicionales.',
        'Amplia disponibilidad modular en líneas comerciales de encimera o suelo.',
      ],
      useCases: [
        'Cocinas abiertas de alto volumen o locales urbanos que buscan menos humo y menor exposición a HAP deben priorizar equipos infrarrojos con cortes recortados.',
        'Los asadores tradicionales con equipos radiantes o piedra volcánica deben combinarlos con campanas NFPA 96, filtros deflectores UL 1046 y reemplazo programado de piedras.',
        'En cualquier parrilla, recorte grasa visible, seque adobos, voltee con frecuencia y nunca arroje agua sobre llamaradas de grasa.',
      ],
      safetyNotes: [
        'Nunca rocíe agua sobre llamaradas de grasa en ninguna parrilla: el agua se expande ~1.700× en vapor y proyecta aceite hirviendo.',
        'No evalúe el riesgo laboral solo por humo visible: los aerosoles grasos transportan HAP vigilados bajo OSHA Tabla Z-1 (0,20 mg/m³) y NIOSH REL (0,10 mg/m³).',
        'Recuerde que el Reglamento (UE) 2023/915 fija límites más estrictos para carnes ahumadas (2,0 µg/kg BaP / 12,0 µg/kg HAP4) que para carnes asadas (5,0 / 30,0 µg/kg).',
      ],
      faqs: [
        {
          question: '¿Las parrillas infrarrojas eliminan por completo los HAP como el benzo[a]pireno?',
          answer: 'No. Los quemadores infrarrojos reducen llamaradas abiertas y generan menos humo denso que la piedra volcánica, pero la grasa animal que toca rejillas o emisores muy calientes sigue sufriendo pirólisis y forma HAP como el benzo[a]pireno. Recortar grasa y limpiar emisores sigue siendo indispensable.',
        },
        {
          question: '¿Por qué las parrillas de piedra volcánica generan tanto humo?',
          answer: 'Las piedras porosas atrapan grasa fundida en sus cavidades, donde se recalienta, oxida y quema repetidamente. Si no se rotan y sustituyen con frecuencia, disparan las llamaradas y las emisiones de partículas.',
        },
        {
          question: '¿Qué norma de ventilación aplica a un charbroiler comercial?',
          answer: 'En Estados Unidos se exigen campanas Tipo I según NFPA 96 y UL 710 con filtros deflectores listados UL 1046, extracción continua y supresión automática contra incendios dimensionada para vapores cargados de grasa.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Emisor Infrarrojo Cerámico/Malla vs. Charbroiler Radiante / Piedra Volcánica',
          threshold: 'UE 2023/915 Asado: ≤5,0 µg/kg BaP, ≤30,0 µg/kg HAP4 | Ahumado: 2,0 / 12,0 µg/kg',
          details: 'El sistema infrarrojo frena llamaradas directas, pero exige control de grasa y escudos limpios para limitar aerosoles de BaP (IARC Grupo 1).',
        },
        safetyStandard: {
          organization: 'IARC / UE / OSHA / NIOSH / NFPA',
          standard: 'Reg. (UE) 2023/915, OSHA 29 CFR 1910.1000 Tabla Z-1, NIOSH REL y NFPA 96 / UL 710',
          citation: 'Establece referencias ocupacionales (0,10 mg/m³ NIOSH REL; 0,20 mg/m³ OSHA PEL) y control comercial de extracción de grasa.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Humo y HAP en Charbroiler Comercial',
          guideline: 'Opere extracción Tipo I NFPA 96 con deflectores UL 1046, recorte grasa, jamás rocíe agua sobre llamas y sustituya piedras saturadas.',
        },
      },
      relatedComparisons: [
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'lump-charcoal-vs-charcoal-briquettes-pah-safety',
        'propane-gas-grill-vs-charcoal-grill',
      ],
      relatedItems: [
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
      ],
    },
    {
      slug: 'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      category: 'appliance-safety',
      item1: 'Cepillo Helicoidal sin Cerdas de Acero 316L',
      item2: 'Cepillo de Cerdas de Nailon (Solo Rejillas Frías)',
      winner: 'depends',
      verdict:
        'Tras los retiros masivos de la CPSC en 2026 de ~13,8 millones de cepillos con cerdas metálicas —Nexgrill #26-339 (~10,2 M) y Cuisinart #26-601/#26-717 (~3,6 M en total)—, tanto los cepillos helicoidales sin cerdas como los de nailon eliminan la ingestión de alambres afilados. Elija un cepillo helicoidal soldado de acero 316L para limpiar rejillas tibias o calientes: su espiral continua no puede soltar agujas metálicas en la comida. Reserve los cepillos de nailon únicamente para rejillas totalmente frías (<90 °C / 200 °F): el nailon estándar se funde a 175 °C–220 °C y el Nailon 6,6 cerca de 260 °C, dejando polímero fundido invisible sobre la parrilla si se usa en caliente.',
      table: [
        {
          aspect: 'Riesgo de Ingestión de Alambres',
          item1Value: 'ELIMINADO: Diseño helicoidal continuo sin cerdas metálicas cortadas sueltas',
          item2Value: 'ELIMINADO: Cerdas poliméricas blandas sin alambre rígido',
        },
        {
          aspect: 'Temperatura Segura de la Rejilla',
          item1Value: 'APTO EN CALIENTE: Limpia rejillas tibias o calientes (acero intacto >500 °C)',
          item2Value: 'SOLO EN FRÍO: Deje enfriar la parrilla totalmente (<90 °C / 200 °F)',
        },
        {
          aspect: 'Límite de Fusión Térmica',
          item1Value: 'Sin fusión en uso BBQ normal; revise soldaduras por fatiga',
          item2Value: 'Nailon estándar funde ~175 °C–220 °C; Nailon 6,6 ~260 °C (500 °F)',
        },
        {
          aspect: 'Poder de Limpieza en Costra',
          item1Value: 'MUY ALTO: Los anillos de acero se adaptan a barrotes + espátula lateral',
          item2Value: 'MODERADO: Suave con esmalte porcelánico; mejor con agua jabonosa tibia',
        },
        {
          aspect: 'Riesgo de Rayar Porcelana',
          item1Value: 'BAJO-MODERADO: Aplique presión constante sin golpear esmalte astillado',
          item2Value: 'MUY BAJO: Cerdas flexibles protegen acabados porcelánicos intactos',
        },
      ],
      item1Pros: [
        'Elimina el peligro de perforación gastrointestinal por alambres sueltos de los retiros #26-339, #26-601 y #26-717.',
        'Permite limpiar rejillas calientes o tibias justo antes o después de asar sin derretirse.',
        'El acero inoxidable 304/316L resiste humedad, grasa e intemperie.',
        'Las rasquetas integradas quitan carbón adherido sin filamentos sueltos.',
      ],
      item2Pros: [
        'Cuida rejillas de hierro fundido con esmalte porcelánico delicado sin rayarlas.',
        'Cero riesgo de fragmentos metálicos rígidos en los alimentos.',
        'Ligero, económico y fácil de enjuagar con jabón en limpieza en frío.',
        'Las cerdas de colores brillantes facilitan la inspección visual sobre rejillas oscuras.',
      ],
      useCases: [
        'Use un cepillo helicoidal 316L sin cerdas con rasqueta integrada cuando necesite limpiar rejillas calientes inmediatamente antes o después de cocinar.',
        'Use cepillos de nailon de color llamativo exclusivamente en rejillas totalmente frías con jabón suave o pasta de bicarbonato.',
        'Como paso final seguro, pase una servilleta de papel doblada y aceitada sujeta con pinzas largas antes de apoyar alimentos.',
      ],
      safetyNotes: [
        'Deje de usar de inmediato cepillos metálicos retirados: verifique CPSC #26-339 (Nexgrill 530-0024 a 530-0042) y Conair/Cuisinart #26-601 / #26-717 (~3,6 M combinados).',
        'Nunca apoye cepillos de nailon sobre parrillas calientes ni recién apagadas; el plástico derretido puede adherirse e ingerirse.',
        'Inspeccione cada temporada incluso los cepillos helicoidales: reemplace cualquiera con soldaduras rotas o cerdas de nailon deformadas.',
      ],
      faqs: [
        {
          question: '¿Qué cepillos de parrilla retiró la CPSC en 2026?',
          answer: 'En marzo de 2026, el retiro CPSC #26-339 abarcó ~10,2 millones de cepillos Nexgrill con cerdas metálicas vendidos en Home Depot. En julio y agosto de 2026, Conair/Cuisinart retiró ~3,6 millones en total (#26-601 y ampliación #26-717) porque los alambres sueltos causan lesiones internas graves.',
        },
        {
          question: '¿Se puede usar un cepillo de nailon con la parrilla caliente?',
          answer: 'No. El nailon estándar se derrite entre 175 °C y 220 °C (350 °F–425 °F) y el Nailon 6,6 cerca de 260 °C (500 °F). Espere siempre a que la parrilla se enfríe completamente.',
        },
        {
          question: '¿Son totalmente seguros los cepillos helicoidales sin cerdas?',
          answer: 'Eliminan el grave riesgo de cerdas metálicas sueltas, siendo mucho más seguros. Aun así, revise las soldaduras antes de cada uso y limpie la rejilla con un paño aceitado antes de cocinar.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Espiral Continua de Acero 316L vs. Cerdas de Nailon PA6 / PA66',
          threshold: 'Fusión Nailon: ~175 °C–220 °C (PA6) / ~260 °C (PA66) | 316L Seguro: >500 °C',
          details: 'Elimina el desprendimiento de cerdas metálicas separando la limpieza en caliente (acero) de la limpieza estrictamente en frío (<90 °C, nailon).',
        },
        safetyStandard: {
          organization: 'US CPSC',
          standard: 'Retiros CPSC #26-339 (Nexgrill, ~10,2 M), #26-601 y #26-717 (Cuisinart, ~3,6 M)',
          citation: 'Acciones federales de 2026 contra el desprendimiento de cerdas metálicas y perforaciones gastrointestinales.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Limpieza de Rejillas',
          guideline: 'Use espirales sin cerdas o raspadores de madera en caliente; reserve el nailon para rejillas completamente frías e inspeccione antes de asar.',
        },
      },
      relatedComparisons: [
        'wire-grill-brush-vs-wooden-scraper',
        'cast-iron-vs-stainless-steel-grill-grates',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
    {
      slug: 'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
      category: 'appliance-safety',
      item1: 'Filtro Deflector de Grasa en Acero Inoxidable UL 1046',
      item2: 'Filtro de Malla Tejida de Aluminio para Campana',
      winner: 'item1',
      verdict:
        'Los filtros deflectores de acero inoxidable listados UL 1046 ganan con rotundidad en seguridad contra incendios, durabilidad y cumplimiento comercial. Bajo NFPA 96, los filtros de malla de aluminio independientes están explícitamente prohibidos como dispositivo principal en campanas comerciales porque retienen grasa dentro del flujo de aire y no bloquean llamas hacia los conductos. Los deflectores de acero redirigen el aire por canales en S para drenar la grasa hacia una bandeja y actúan como barrera cortallamas certificada. Además, resisten detergentes alcalinos de lavavajillas que corroen rápidamente la malla de aluminio desnudo.',
      table: [
        {
          aspect: 'Cumplimiento NFPA 96 / UL 1046',
          item1Value: 'OBLIGATORIO Y CONFORME: Cortallamas certificado y extracción primaria de grasa',
          item2Value: 'PROHIBIDO como filtro primario independiente en campanas comerciales',
        },
        {
          aspect: 'Barrera Cortallamas en Conducto',
          item1Value: 'ALTA: Canales metálicos superpuestos desvían y apagan llamas ascendentes',
          item2Value: 'BAJA: Malla impregnada de grasa arde y deja pasar fuego al conducto',
        },
        {
          aspect: 'Comportamiento con la Grasa',
          item1Value: 'Drena continuamente la grasa líquida hacia la bandeja recolectora',
          item2Value: 'Atrapa aceite dentro del entramado en medio del flujo de aire caliente',
        },
        {
          aspect: 'Resistencia al Lavavajillas',
          item1Value: 'EXCELENTE: El acero 304/430 soporta detergentes alcalinos y tanques de remojo',
          item2Value: 'BAJA: Detergentes de pH alto oxidan, ennegrecen y corroen el aluminio desnudo',
        },
        {
          aspect: 'Flujo de Aire (CFM) Sostenido',
          item1Value: 'ESTABLE: Canales abiertos mantienen extracción constante entre limpiezas',
          item2Value: 'CAE RÁPIDO: La grasa interna obstruye poros y reduce el caudal CFM',
        },
      ],
      item1Pros: [
        'Geometría cortallamas certificada UL 1046 y NFPA 96 que protege los conductos.',
        'Canales lisos de acero grueso fáciles de lavar en lavavajillas o tanques de remojo.',
        'Presión estática predecible y captura CFM estable en cocciones intensas.',
        'Resiste la corrosión alcalina durante décadas con limpieza rutinaria.',
      ],
      item2Pros: [
        'Paneles ligeros y económicos para campanas domésticas de uso suave.',
        'Buena superficie de retención cuando está limpio (solo como etapa secundaria certificada).',
        'Ajuste estándar en numerosos microondas sobre cocina y campanas económicas.',
      ],
      useCases: [
        'Todas las cocinas comerciales, food trucks y fogones domésticos de gas intensos deben usar filtros deflectores de acero UL 1046 compatibles.',
        'Si su campana doméstica solo admite malla de aluminio, lávela a mano con agua caliente, jabón suave y bicarbonato (evite pastillas de lavavajillas).',
        'Limpie los deflectores semanal o mensualmente según volumen de fritura; jamás opere la campana con filtros faltantes o huecos abiertos.',
      ],
      safetyNotes: [
        'NFPA 96 prohíbe huecos entre deflectores o sustituirlos por mallas domésticas sin certificar en campanas Tipo I comerciales.',
        'Lavar mallas de aluminio desnudo en lavavajillas provoca oxidación alcalina, polvo blanco y pérdida de resistencia estructural.',
        'Vacíe y desengrase también la copa/canaleta oculta de drenaje junto con los filtros para evitar incendios.',
      ],
      faqs: [
        {
          question: '¿Están permitidos los filtros de malla de aluminio en cocinas comerciales?',
          answer: 'No. NFPA 96 prohíbe los filtros de malla independientes como dispositivo primario en campanas comerciales porque acumulan grasa en el flujo de aire y no frenan llamas. Deben usarse dispositivos listados, generalmente deflectores de acero inoxidable UL 1046.',
        },
        {
          question: '¿Se puede meter el filtro de malla de aluminio en el lavavajillas?',
          answer: 'Evite detergentes alcalinos agresivos en aluminio desnudo: oscurecen, oxidan y debilitan la malla. Remoje en agua caliente con jabón neutro y bicarbonato; los deflectores de acero inoxidable sí son aptos para lavavajillas.',
        },
        {
          question: '¿Puedo cambiar los filtros de malla de casa por deflectores de acero?',
          answer: 'Solo si el kit está homologado para las dimensiones, anclajes y presión estática de su ventilador doméstico. Los extractores débiles pueden perder succión con deflectores pesados.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Deflector de Acero Inoxidable Grueso vs. Malla Tejida de Aluminio Desnudo',
          threshold: 'UL 1046 Cortallamas y Extracción de Grasa | Resistencia a Detergente Alcalino',
          details: 'Los canales lisos drenan grasa líquida fuera de las llamas; la malla retiene combustible dentro del flujo y se corroe en lavavajillas.',
        },
        safetyStandard: {
          organization: 'NFPA / UL',
          standard: 'NFPA 96 (Control de Ventilación y Protección contra Incendios) y UL 1046',
          citation: 'Exige filtros cortallamas listados en campanas comerciales y prohíbe mallas primarias independientes.',
        },
        applianceSpecs: {
          parameter: 'Regla de Mantenimiento y Barrera Ignífuga',
          guideline: 'Mantenga deflectores UL 1046 ajustados sin huecos, vacíe recolectores de grasa y lave a mano las mallas domésticas de aluminio.',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'hard-anodized-vs-bare-aluminum-cookware',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      category: 'container-material',
      item1: 'Cazo / Olla Lechera Importada de Aluminio o Hindalium sin Certificar',
      item2: 'Cazo / Olla Lechera Certificada de Acero Inoxidable 18/8 (304)',
      winner: 'item2',
      verdict:
        'Los cazos y ollas lecheras certificados de acero inoxidable 18/8 (304) son muchísimo más seguros que las piezas importadas sin certificar de aluminio, latón o aleaciones Hindalium/Indalium. En alertas y retiros de 2025–2026, la FDA de EE. UU. señaló marcas como Sonex, Silver Horse (Caldero 28, Degda 20/24, ollas lecheras, Kadai 26), Chef Brand (24 cm), IKM, Tiger White, A-Cook, Dolphin y JK Vallabhdas por lixiviar plomo peligroso a los alimentos. Como no existe un nivel seguro de exposición al plomo (especialmente en bebés, niños y embarazadas), deje de usar cualquier pieza afectada, deséchela de forma segura sin donarla y cambie a acero 304/316L certificado o vidrio borosilicato.',
      table: [
        {
          aspect: 'Riesgo de Lixiviación de Plomo (Pb)',
          item1Value: 'ALTO en aleaciones recicladas señaladas (retiros y alertas FDA 2025–2026)',
          item2Value: 'NULO esperado en acero austenítico certificado 18/8 (304) / 316L',
        },
        {
          aspect: 'Migración de Aluminio (IST EFSA: 1 mg/kg pc/sem)',
          item1Value: 'ALTA al hervir preparaciones ácidas (tomate, tamarindo, caldos salados)',
          item2Value: 'DESPRECIABLE: Capa pasiva Cr₂O₃ sella los metales base',
        },
        {
          aspect: 'Trazabilidad y Pruebas',
          item1Value: 'Suele carecer de declaración de conformidad, sello de aleación o contacto de retiro',
          item2Value: 'Cumple FDA, NSF/ANSI 51 y límites SRL EDQM 2.ª Ed. (2024) CM/Res(2020)9',
        },
        {
          aspect: 'Cocción Ácida y Almacenamiento',
          item1Value: 'INSEGURO: Acelera la disolución metálica y picaduras en el aluminio blando',
          item2Value: 'SEGURO para leche, chai, salsas y caldos (enfriar rápido y evitar salmueras prolongadas)',
        },
        {
          aspect: 'Acción ante Unidades Retiradas',
          item1Value: 'DEJAR de usar de inmediato; desechar con seguridad — jamás donar ni regalar',
          item2Value: 'Apto para lavavajillas, duradero y se autopasiva con el uso normal',
        },
      ],
      item1Pros: [
        'Bajo precio inicial y peso ligero en comercios locales.',
        'Calentamiento rápido en gas gracias a la alta conductividad del aluminio desnudo.',
        'Formas tradicionales familiares (calderos, kadais, cazos lecheros, topes).',
      ],
      item2Pros: [
        'Elimina el riesgo de plomo procedente de chatarra no refinada en marcas certificadas.',
        'Película pasiva Cr₂O₃ resistente a tomate, cítricos, vinagre, tamarindo y lácteos.',
        'Apto para lavavajillas, resistente a golpes y compatible con inducción si lleva base 430.',
        'Marcado claro de grado alimentario (18/8, 304, 316L) y garantía trazable.',
      ],
      useCases: [
        'Use estrictamente acero inoxidable 304/316L certificado o vidrio borosilicato para hervir leche, preparar comida infantil, chai o salsas ácidas.',
        'Revise ollas lecheras, calderos, degdas y kadais antiguos sin marca o de Hindalium/Indalium frente a la lista de alertas de plomo de la FDA.',
        'Si su familia cocinó con regularidad en un utensilio retirado —especialmente niños o embarazadas—, consulte con su médico sobre un análisis de plomo en sangre.',
      ],
      safetyNotes: [
        'Las alertas de la FDA incluyen explícitamente marcas como Sonex, Silver Horse, Chef Brand (24 cm), IKM, Tiger White, A-Cook, Dolphin y JK Vallabhdas.',
        'Nunca done, revenda ni reutilice utensilios contaminados con plomo para mascotas ni huertos; tírelos de forma segura.',
        'En casos raros de alergia grave al níquel, elija acero ferrítico 18/0 sin níquel, vidrio borosilicato o hierro fundido esmaltado.',
      ],
      faqs: [
        {
          question: '¿Por qué la FDA alertó sobre el Hindalium y ciertos cazos importados de aluminio?',
          answer: 'Las pruebas de laboratorio detectaron que varias ollas lecheras, calderos, degdas y kadais importados de aluminio, latón o Hindalium/Indalium lixivian niveles peligrosos de plomo en la comida al cocinar o almacenar, probablemente por chatarra contaminada o aleaciones sin refinar.',
        },
        {
          question: '¿Sirven los hisopos caseros para detectar plomo en una olla de aluminio?',
          answer: 'Los kits domésticos están pensados para pintura y suelen dar falsos negativos en aleaciones metálicas expuestas al calor. Si la pieza coincide con una marca alertada por la FDA o es Hindalium sin marca, se recomienda desecharla directamente.',
        },
        {
          question: '¿Cuál es el reemplazo más seguro y asequible?',
          answer: 'Un cazo certificado de acero inoxidable 18/8 (304) o 316L con núcleo de aluminio encapsulado —distribuye bien el calor sin contacto directo con aluminio ni chatarra— o vidrio borosilicato Tipo 3.3.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Aluminio / Hindalium Importado sin Certificar vs. Acero Inoxidable 18/8 (304)',
          threshold: 'Plomo FDA: Sin Nivel Seguro | IST Al EFSA: 1 mg/kg pc/sem | EDQM 2024 Ni: 0,14 mg/kg',
          details: 'El acero 304 encapsulado evita el contacto directo con aleaciones dudosas y resiste cocciones ácidas de leche, tomate y tamarindo.',
        },
        safetyStandard: {
          organization: 'US FDA / EDQM / CoE',
          standard: 'Alertas FDA 2025–2026 de Plomo en Utensilios Importados y EDQM 2.ª Ed. (2024) CM/Res(2020)9',
          citation: 'Incluye alertas y retiros de Sonex, Silver Horse, Chef Brand, IKM, Tiger White, A-Cook, Dolphin y JK Vallabhdas.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Descarte y Reemplazo',
          guideline: 'Suspenda de inmediato el uso de piezas señaladas, deséchelas con seguridad (jamás done) y sustitúyalas por acero 304/316L certificado o borosilicato.',
        },
      },
      relatedComparisons: [
        '304-stainless-vs-aluminum-serving-utensils',
        'hard-anodized-vs-bare-aluminum-cookware',
        'multi-ply-stainless-steel-vs-coated-aluminum-cookware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      ],
    },
    {
      slug: 'lump-charcoal-vs-charcoal-briquettes-pah-safety',
      category: 'cooking-method',
      item1: 'Carbón Vegetal en Trozos (100 % Madera Dura)',
      item2: 'Briquetas de Carbón Estándar (con Aglutinantes)',
      winner: 'item1',
      verdict:
        'Para una combustión más limpia, sin aglutinantes sintéticos y con menores emisiones de HAP adheridos a partículas, el carbón vegetal certificado de madera dura supera a las briquetas estándar. Cumple los parámetros EN 1860-2 (≥75 % carbono fijo, ≤8 % ceniza, ≤8 % humedad, sin acelerantes). En cambio, las briquetas prensadas incorporan aglutinantes, rellenos minerales y —en lotes baratos no conformes— trazas de carbón mineral o resinas que elevan Σ16HAP, cenizas (hasta 18 %) y CO. No obstante, el mayor pico de benzo[a]pireno ocurre cuando la grasa gotea sobre cualquier brasa: use fuego indirecto de dos zonas y evite briquetas preimpregnadas.',
      table: [
        {
          aspect: 'Carbono Fijo y Ceniza (EN 1860-2)',
          item1Value: '≥75 % carbono fijo · ≤8 % ceniza (base seca) · ≤8 % humedad total',
          item2Value: '≥60 % carbono fijo · ≤18 % ceniza (base seca) · mayor carga mineral',
        },
        {
          aspect: 'Aglutinantes e Impurezas',
          item1Value: '100 % madera dura carbonizada (certificada sin desechos); cero aglutinantes',
          item2Value: 'Requiere almidón/arcilla/brea; lotes baratos pueden contener carbón mineral o resinas',
        },
        {
          aspect: 'Carga de Σ16HAP y Humo Particulado',
          item1Value: 'MENOR emisión de HAP particulados cuando la brasa está cubierta de ceniza blanca',
          item2Value: 'MAYOR emisión de partículas y HAP volátiles, sobre todo durante el encendido',
        },
        {
          aspect: 'Perfil de Combustión y Calor',
          item1Value: 'Enciende rápido y arde más caliente para sellar; trozos irregulares',
          item2Value: 'Calor largo y uniforme para ahumado indirecto lento (evitar versiones con líquido)',
        },
        {
          aspect: 'Riesgo de Líquidos Encendedores',
          item1Value: 'Encienda con chimenea metálica + papel o cubos naturales (cero COV del petróleo)',
          item2Value: 'NUNCA use briquetas autoinflamables con destilados de petróleo a fuego directo',
        },
      ],
      item1Pros: [
        'Madera dura carbonizada pura sin almidones, polvo de carbón ni nitratos.',
        'Menor ceniza (≤8 % EN 1860-2) que mejora el flujo de aire y reduce hollín sobre la comida.',
        'Alcanza temperatura de sellado rápido en chimenea sin fluidos inflamables.',
        'Mayor carbono fijo (≥75 %) para una combustión más limpia.',
      ],
      item2Pros: [
        'Forma uniforme ideal para mantener temperaturas estables en cocciones indirectas largas.',
        'Amplia disponibilidad y menor precio por kilo que el carbón de restaurante.',
        'Las briquetas naturales (solo almidón alimentario) son una alternativa intermedia más limpia.',
      ],
      useCases: [
        'Elija carbón en trozos 100 % madera dura certificado (EN 1860-2 / FSC) para sellado directo y menos humo.',
        'Si prefiere briquetas para ahumados largos, elija briquetas 100 % naturales con aglutinante de almidón alimentario.',
        'Use siempre configuración de dos zonas con bandeja colectora de grasa y espere a que las brasas estén grises/blancas antes de cocinar.',
      ],
      safetyNotes: [
        'Nunca ase en interiores, garajes ni toldos cerrados: ambos combustibles liberan monóxido de carbono (CO) mortal e inodoro.',
        'Evite líquidos encendedores derivados del petróleo y briquetas instantáneas; transfieren hidrocarburos volátiles a los alimentos.',
        'Estudios petrográficos en PubMed detectan ocasionalmente madera pintada o plásticos en carbón barato sin certificar: compre marcas con trazabilidad EN 1860-2.',
      ],
      faqs: [
        {
          question: '¿Las briquetas de carbón generan más HAP que el carbón en trozos?',
          answer: 'Los estudios de combustión y exposición en PubMed suelen registrar mayores partículas y Σ16HAP totales en briquetas estándar con aglutinantes —sobre todo las económicas con polvo de carbón o resinas— frente al carbón vegetal puro de madera dura.',
        },
        {
          question: '¿Qué exige la norma EN 1860-2 para carbón de barbacoa?',
          answer: 'Exige ≥75 % de carbono fijo y ≤8 % de ceniza para carbón en trozos frente a ≥60 % y ≤18 % para briquetas, ≤8 % de humedad y prohibición de aditivos tóxicos, plásticos, colas o rellenos dañinos verificados mediante microscopía petrográfica.',
        },
        {
          question: '¿Qué causa la mayor parte del benzo[a]pireno en la carne asada?',
          answer: 'Más allá del combustible, el pico principal ocurre cuando la grasa gotea directamente sobre las brasas calientes generando humo de pirólisis que recubre la carne. Cocinar a fuego indirecto con bandeja reduce drásticamente el BaP.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Carbón Vegetal de Madera Dura vs. Briquetas con Aglutinantes',
          threshold: 'EN 1860-2: Trozos ≥75 % C / ≤8 % ceniza | Briquetas ≥60 % C / ≤18 % ceniza | BaP UE ≤5,0 µg/kg',
          details: 'La madera pura evita contaminantes de carbón mineral o resinas; la pirólisis de grasa en brasas domina el depósito de BaP/HAP4.',
        },
        safetyStandard: {
          organization: 'CEN / UE / Literatura PubMed',
          standard: 'EN 1860-2:2023 y Reglamento (UE) 2023/915 (BaP 5,0 / HAP4 30,0 µg/kg)',
          citation: 'Integra los límites de pureza EN 1860-2 y estudios comparativos PubMed de Σ16HAP e impurezas.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Parrilla al Carbón con Bajos HAP',
          guideline: 'Encienda carbón certificado en chimenea (sin líquido), espere brasas blancas, ase en calor indirecto con bandeja y siempre al aire libre.',
        },
      },
      relatedComparisons: [
        'propane-gas-grill-vs-charcoal-grill',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      ],
      relatedItems: [
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
  ],
  pt: [
    {
      slug: 'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      category: 'cooking-method',
      item1: 'Charbroiler Infravermelho (Cerâmica / Malha Metálica)',
      item2: 'Charbroiler a Gás Radiante / Pedra Vulcânica',
      winner: 'depends',
      verdict:
        'Para menos fumaça, menos labaredas abertas e menor carga aérea de hidrocarbonetos aromáticos policíclicos (HPA) em cozinhas comerciais, os charbroilers infravermelhos superam os modelos radiantes ou de pedra vulcânica. Ao converter energia em radiação infravermelha nos emissores cerâmicos em vez de aquecer pedras encharcadas de gordura sobre chama aberta, reduzem drasticamente as labaredas. Contudo, nenhum sistema zera os HPA quando a gordura animal atinge calor extremo: cortes gordurosos continuam gerando benzo[a]pireno (BaP, Grupo 1 da IARC). Mantenha exaustão NFPA 96 / UL 710 ativa, monitore a exposição frente ao NIOSH REL (0,10 mg/m³ TWA) e OSHA 29 CFR 1910.1000 Tabela Z-1 (0,20 mg/m³ TWA), e apare gorduras para ficar abaixo do Regulamento (UE) 2023/915 (5,0 µg/kg BaP e 30,0 µg/kg HPA4 em carnes grelhadas).',
      table: [
        {
          aspect: 'Transferência de Calor e Labaredas',
          item1Value: 'Emissores infravermelhos de cerâmica/malha; vaporização rápida com mínima chama aberta',
          item2Value: 'Defletores metálicos ou pedra vulcânica porosa sobre chamas abertas; gordura gera labaredas',
        },
        {
          aspect: 'Fumaça e Benzo[a]pireno (IARC Grupo 1)',
          item1Value: 'MENOR fumaça e HPA particulado com gordura aparada e emissores limpos',
          item2Value: 'MAIOR deposição de fumaça e HPA por pirólise lipídica em pedras/defletores quentes',
        },
        {
          aspect: 'Referência Alimentar UE 2023/915',
          item1Value: 'Controle mais fácil abaixo de 5,0 µg/kg BaP / 30,0 µg/kg HPA4 (carne grelhada)',
          item2Value: 'Maior risco de exceder 5,0 µg/kg BaP / 30,0 µg/kg HPA4 com labaredas carbonizantes',
        },
        {
          aspect: 'Limites Ocupacionais de Ar',
          item1Value: 'Requer coifa NFPA 96 para permanecer abaixo de NIOSH 0,10 mg/m³ e OSHA 0,20 mg/m³ TWA',
          item2Value: 'Exige maior vazão CFM e ar de reposição para capturar nuvens densas de gordura',
        },
        {
          aspect: 'Limpeza e Manutenção',
          item1Value: 'Portas cerâmicas frágeis entopem com gordura fria; proibido borrifar água (vapor súbito)',
          item2Value: 'Pedras vulcânicas absorvem gordura e exigem troca periódica para evitar fumaça rançosa',
        },
      ],
      item1Pros: [
        'Selagem radiante rápida que preserva a suculência de carnes magras.',
        'Muito menos labaredas abertas em comparação a pedras vulcânicas ou radiantes saturados.',
        'Menor carga de fumaça gordurosa facilita metas de qualidade do ar interno.',
        'Distribuição térmica uniforme evita pontos frios e carbonização acidental.',
      ],
      item2Pros: [
        'Menor custo inicial e reposição mais simples de queimadores mecânicos.',
        'Defletores robustos de ferro ou aço toleram escovação comercial pesada melhor que cerâmica.',
        'Entrega o sabor defumado clássico desejado em churrascarias tradicionais.',
        'Ampla disponibilidade modular em linhas comerciais de bancada ou piso.',
      ],
      useCases: [
        'Cozinhas abertas de alto volume ou urbanas que buscam menos fumaça e menor exposição a HPA devem priorizar modelos infravermelhos com cortes aparados.',
        'As churrascarias que usam pedra vulcânica ou radiantes devem associar coifas NFPA 96, filtros chicanas UL 1046 e substituição programada das pedras.',
        'Em qualquer equipamento, apare a gordura visível, seque marinadas, vire com frequência e jamais borrife água em labaredas de óleo.',
      ],
      safetyNotes: [
        'Nunca jogue água diretamente em labaredas de gordura: a água se expande ~1.700× em vapor e espalha óleo em chamas.',
        'Não avalie a segurança apenas pela fumaça visível: aerossóis orgânicos carregam HPA regidos por OSHA Tabela Z-1 (0,20 mg/m³) e NIOSH REL (0,10 mg/m³).',
        'O Regulamento (UE) 2023/915 impõe limites mais rígidos para carnes defumadas (2,0 µg/kg BaP / 12,0 µg/kg HPA4) do que para grelhadas (5,0 / 30,0 µg/kg).',
      ],
      faqs: [
        {
          question: 'Charbroilers infravermelhos eliminam totalmente os HPA como o benzo[a]pireno?',
          answer: 'Não. Queimadores infravermelhos reduzem labaredas e geram menos fumaça densa que pedra vulcânica, mas a gordura animal sobre emissores ou grelhas quentes ainda sofre pirólise e forma benzo[a]pireno. Aparar gordura e limpar os emissores continua essencial.',
        },
        {
          question: 'Por que a pedra vulcânica produz tanta fumaça?',
          answer: 'As pedras porosas retêm gordura derretida em seus poros, onde ela reaquece, oxida e queima repetidamente em turnos seguintes, gerando labaredas e fuligem.',
        },
        {
          question: 'Qual norma de ventilação se aplica a charbroilers comerciais?',
          answer: 'Nos EUA, aplicam-se coifas Tipo I conforme NFPA 96 e UL 710, com filtros chicanas listados UL 1046, exaustão contínua e supressão automática de incêndio.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Emissor Infravermelho Cerâmica/Malha vs. Charbroiler Radiante / Pedra Vulcânica',
          threshold: 'UE 2023/915 Grelhado: ≤5,0 µg/kg BaP, ≤30,0 µg/kg HPA4 | Defumado: 2,0 / 12,0 µg/kg',
          details: 'O sistema infravermelho reduz labaredas diretas, mas ainda exige controle de gordura e limpeza para conter aerossóis de BaP (IARC Grupo 1).',
        },
        safetyStandard: {
          organization: 'IARC / UE / OSHA / NIOSH / NFPA',
          standard: 'Reg. (UE) 2023/915, OSHA 29 CFR 1910.1000 Tabela Z-1, NIOSH REL e NFPA 96 / UL 710',
          citation: 'Define limites ocupacionais (0,10 mg/m³ NIOSH REL; 0,20 mg/m³ OSHA PEL) e controle comercial de exaustão.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Fumaça e HPA para Charbroiler',
          guideline: 'Mantenha exaustão Tipo I NFPA 96 com chicanas UL 1046, apare gorduras, nunca use água em labaredas e troque pedras saturadas.',
        },
      },
      relatedComparisons: [
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'lump-charcoal-vs-charcoal-briquettes-pah-safety',
        'propane-gas-grill-vs-charcoal-grill',
      ],
      relatedItems: [
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
      ],
    },
    {
      slug: 'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      category: 'appliance-safety',
      item1: 'Escova Helicoidal sem Cerdas de Aço 316L',
      item2: 'Escova de Cerdas de Náilon (Apenas Grelhas Frias)',
      winner: 'depends',
      verdict:
        'Após os recalls massivos da CPSC em 2026 envolvendo ~13,8 milhões de escovas com cerdas metálicas — Nexgrill #26-339 (~10,2 M) e Cuisinart #26-601/#26-717 (~3,6 M no total) — tanto a escova helicoidal sem cerdas quanto a de náilon eliminam o risco de ingestão de arames. Escolha a espiral soldada de aço 316L para limpar grelhas mornas ou quentes: ela não solta agulhas metálicas na comida. Reserve o náilon estritamente para grelhas totalmente frias (<90 °C / 200 °F): o náilon comum derrete a 175 °C–220 °C e o Náilon 6,6 próximo de 260 °C, fundindo plástico invisível na grelha se usado quente.',
      table: [
        {
          aspect: 'Risco de Ingestão de Arame',
          item1Value: 'ELIMINADO: Espiral contínua sem cerdas metálicas soltas',
          item2Value: 'ELIMINADO: Cerdas de polímero macio sem arame rígido',
        },
        {
          aspect: 'Temperatura Segura da Grelha',
          item1Value: 'ALTO CALOR: Limpa grelhas mornas ou quentes (aço intacto >500 °C)',
          item2Value: 'SOMENTE FRIO: Espere a grelha esfriar completamente (<90 °C / 200 °F)',
        },
        {
          aspect: 'Limite de Fusão Térmica',
          item1Value: 'Não derrete no uso BBQ; verifique soldas contra fadiga',
          item2Value: 'Náilon padrão funde ~175 °C–220 °C; Náilon 6,6 ~260 °C (500 °F)',
        },
        {
          aspect: 'Poder de Remoção de Crostas',
          item1Value: 'MUITO ALTO: Molas de aço se ajustam às barras + espátula lateral',
          item2Value: 'MODERADO: Suave em porcelana esmaltada; ideal com água morna e sabão',
        },
        {
          aspect: 'Risco ao Esmalte Porcelânico',
          item1Value: 'BAIXO-MODERADO: Use pressão uniforme sem bater em lascas',
          item2Value: 'MUITO BAIXO: Cerdas flexíveis preservam esmaltes intactos',
        },
      ],
      item1Pros: [
        'Elimina o risco de perfuração gastrointestinal por cerdas metálicas soltas dos recalls #26-339, #26-601 e #26-717.',
        'Limpa grelhas quentes ou mornas logo antes ou depois do churrasco sem derreter.',
        'Aço inoxidável 304/316L resiste à umidade, gordura e área externa.',
        'Raspadores integrados removem carvão aderido sem filamentos soltos.',
      ],
      item2Pros: [
        'Protege grelhas delicadas de ferro fundido esmaltado contra riscos.',
        'Zero risco de fragmentos metálicos rígidos na comida.',
        'Leve, acessível e fácil de lavar em água morna com sabão.',
        'Cerdas coloridas facilitam a inspeção visual sobre grelhas escuras.',
      ],
      useCases: [
        'Use uma escova helicoidal 316L sem cerdas com raspador quando precisar limpar grelhas ainda quentes.',
        'Use escovas de náilon colorido exclusivamente em grelhas frias com sabão suave ou pasta de bicarbonato.',
        'Finalize passando papel-toalha dobrado e levemente untado com pinças longas antes de colocar alimentos.',
      ],
      safetyNotes: [
        'Interrompa imediatamente o uso de escovas de arame alvo de recall: CPSC #26-339 (Nexgrill 530-0024 a 530-0042) e Conair/Cuisinart #26-601 / #26-717 (~3,6 M combinadas).',
        'Nunca use escova de náilon em grelha quente; fios derretidos grudam e contaminam a próxima refeição.',
        'Inspecione soldas e cerdas antes de cada temporada e descarte peças danificadas.',
      ],
      faqs: [
        {
          question: 'Quais escovas de churrasqueira tiveram recall da CPSC em 2026?',
          answer: 'Em março de 2026, o recall CPSC #26-339 abrangeu ~10,2 milhões de escovas Nexgrill com cerdas de metal vendidas na Home Depot. Em julho e agosto de 2026, a Conair/Cuisinart recolheu ~3,6 milhões no total (#26-601 e expansão #26-717) devido a cerdas soltas.',
        },
        {
          question: 'Posso usar escova de náilon com a grelha quente?',
          answer: 'Não. O náilon comum derrete entre 175 °C e 220 °C e o Náilon 6,6 próximo de 260 °C. Aguarde a grelha esfriar completamente antes de escovar.',
        },
        {
          question: 'Escovas helicoidais sem cerdas são 100% livres de risco?',
          answer: 'Elas eliminam o grave risco das cerdas metálicas soltas, sendo muito mais seguras. Ainda assim, verifique soldas periodicamente e passe um pano úmido ou untado antes de grelhar.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Espiral Contínua de Aço 316L vs. Cerdas de Náilon PA6 / PA66',
          threshold: 'Fusão Náilon: ~175 °C–220 °C (PA6) / ~260 °C (PA66) | 316L Seguro: >500 °C',
          details: 'Elimina cerdas metálicas soltas separando limpeza a quente (aço) de limpeza estritamente fria (<90 °C, náilon).',
        },
        safetyStandard: {
          organization: 'US CPSC',
          standard: 'Recalls CPSC #26-339 (Nexgrill, ~10,2 M), #26-601 e #26-717 (Cuisinart, ~3,6 M)',
          citation: 'Ações federais de 2026 contra desprendimento de cerdas metálicas e perfurações gastrointestinais.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Limpeza de Grelhas',
          guideline: 'Use espiral sem cerdas ou raspador de madeira em grelhas mornas; reserve o náilon para grelhas totalmente frias.',
        },
      },
      relatedComparisons: [
        'wire-grill-brush-vs-wooden-scraper',
        'cast-iron-vs-stainless-steel-grill-grates',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
    {
      slug: 'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
      category: 'appliance-safety',
      item1: 'Filtro Defletor (Chicana) de Aço Inox UL 1046',
      item2: 'Filtro de Malha de Alumínio para Coifa',
      winner: 'item1',
      verdict:
        'Os filtros chicana de aço inoxidável listados UL 1046 vencem com folga em segurança contra incêndio, durabilidade e conformidade comercial. Pela NFPA 96, filtros de malha de alumínio avulsos são proibidos como retenção primária em coifas comerciais porque acumulam gordura no fluxo de ar e não barram chamas até o duto. Os defletores em aço conduzem a gordura líquida até a bandeja coletora e atuam como corta-chamas certificado. Também suportam detergentes alcalinos de lava-louças que corroem rapidamente a malha de alumínio.',
      table: [
        {
          aspect: 'Conformidade NFPA 96 / UL 1046',
          item1Value: 'OBRIGATÓRIO E CONFORME: Corta-chamas certificado e filtro primário',
          item2Value: 'PROIBIDO avulso em coifas comerciais (apenas secundário ou homologado na fábrica)',
        },
        {
          aspect: 'Barreira Corta-Chamas no Duto',
          item1Value: 'ALTA: Canais metálicos sobrepostos desviam e contêm chamas ascendentes',
          item2Value: 'BAIXA: Malha encharcada de gordura queima e propaga fogo para o duto',
        },
        {
          aspect: 'Acúmulo de Gordura',
          item1Value: 'Escoa continuamente o óleo líquido para o coletor da coifa',
          item2Value: 'Retém óleo dentro da trama metálica no meio do fluxo quente',
        },
        {
          aspect: 'Durabilidade em Lava-Louças',
          item1Value: 'EXCELENTE: Aço 304/430 suporta detergente alcalino e tanques de imersão',
          item2Value: 'BAIXA: Detergente de pH alto oxida, escurece e corrói o alumínio',
        },
        {
          aspect: 'Vazão de Ar (CFM) Estável',
          item1Value: 'ESTÁVEL: Canais abertos mantêm a sucção constante entre limpezas',
          item2Value: 'CAI RÁPIDO: Gordura interna entope poros e reduz a eficiência CFM',
        },
      ],
      item1Pros: [
        'Geometria corta-chamas certificada UL 1046 e NFPA 96 protegendo dutos.',
        'Canais lisos fáceis de higienizar na lava-louças ou em tanques de desengraxe.',
        'Pressão estática previsível e captura CFM constante.',
        'Imune à corrosão alcalina por décadas com manutenção periódica.',
      ],
      item2Pros: [
        'Painéis leves e baratos para coifas residenciais de uso leve.',
        'Boa área de retenção quando limpo (apenas em estágios secundários listados).',
        'Encaixe padrão em muitos micro-ondas depuradores e coifas simples.',
      ],
      useCases: [
        'Cozinhas comerciais, food trucks e fogões domésticos de alta potência devem usar filtros chicana de aço UL 1046.',
        'Em coifas residenciais que aceitam apenas malha de alumínio, lave à mão com água quente, detergente neutro e bicarbonato.',
        'Higienize os defletores semanal ou mensalmente conforme a fritura e nunca opere a coifa sem filtros encaixados.',
      ],
      safetyNotes: [
        'A NFPA 96 proíbe vãos abertos entre filtros ou substituição por malhas domésticas sem certificação em coifas comerciais Tipo I.',
        'Colocar malha de alumínio na lava-louças gera corrosão alcalina, pó branco e enfraquecimento da trama.',
        'Esvazie e desengordure sempre a bandeja/coletor oculto junto com os filtros.',
      ],
      faqs: [
        {
          question: 'Filtros de malha de alumínio são permitidos em cozinhas comerciais?',
          answer: 'Não. A NFPA 96 proíbe filtros de malha avulsos como proteção primária em coifas comerciais por acumularem gordura no fluxo de ar e falharem na barreira corta-chamas. Use filtros listados, geralmente chicanas de aço inox UL 1046.',
        },
        {
          question: 'Posso lavar filtro de malha de alumínio na lava-louças?',
          answer: 'Evite detergentes alcalinos fortes no alumínio puro: escurecem, oxidam e degradam a estrutura. Prefira água quente, sabão neutro e bicarbonato. Já as chicanas de aço inox vão tranquilamente na lava-louças.',
        },
        {
          question: 'Posso trocar a malha da coifa residencial por defletores de inox?',
          answer: 'Apenas se houver kit compatível com dimensões, travas e curva de pressão do exaustor. Motores fracos podem perder eficiência com chicanas mais pesadas.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Defletor (Chicana) de Aço Inox vs. Malha de Alumínio Puro',
          threshold: 'UL 1046 Corta-Chamas e Extração | Resistência a Detergente Alcalino',
          details: 'Canais lisos drenam gordura líquida para longe das chamas; a malha retém combustível no fluxo e corrói na lava-louças.',
        },
        safetyStandard: {
          organization: 'NFPA / UL',
          standard: 'NFPA 96 (Ventilação e Proteção Contra Incêndio) e UL 1046',
          citation: 'Exige filtros corta-chamas certificados em coifas comerciais e veta malhas primárias avulsas.',
        },
        applianceSpecs: {
          parameter: 'Manutenção e Barreira Contra Fogo',
          guideline: 'Mantenha chicanas UL 1046 firmes sem frestas, esvazie coletores de óleo e lave malhas domésticas de alumínio à mão.',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'hard-anodized-vs-bare-aluminum-cookware',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      category: 'container-material',
      item1: 'Fervedor / Leiteira Importada de Alumínio ou Hindalium sem Certificação',
      item2: 'Fervedor / Leiteira Certificada de Aço Inox 18/8 (304)',
      winner: 'item2',
      verdict:
        'Leiteiras e panelas certificadas em aço inox 18/8 (304) são muito mais seguras que utensílios importados sem certificação de alumínio, latão ou Hindalium/Indalium. Entre 2025 e 2026, a FDA dos EUA emitiu alertas e recalls contra marcas como Sonex, Silver Horse (Caldero 28, Degda 20/24, leiteiras, Kadai 26), Chef Brand (24 cm), IKM, Tiger White, A-Cook, Dolphin e JK Vallabhdas por lixiviarem chumbo nos alimentos. Como não há nível seguro de exposição ao chumbo (especialmente para bebês, crianças e gestantes), interrompa o uso imediatamente, descarte com segurança sem doar e migre para aço 304/316L certificado ou vidro borossilicato.',
      table: [
        {
          aspect: 'Risco de Lixiviação de Chumbo (Pb)',
          item1Value: 'ALTO em ligas recicladas alertadas (recalls e alertas FDA 2025–2026)',
          item2Value: 'NULO esperado em aço austenítico certificado 18/8 (304) / 316L',
        },
        {
          aspect: 'Migração de Alumínio (TWI EFSA: 1 mg/kg pc/sem)',
          item1Value: 'ALTA ao ferver receitas ácidas (tomate, tamarindo, caldos salgados)',
          item2Value: 'INSIGNIFICANTE: Filme passivo Cr₂O₃ sela os metais internos',
        },
        {
          aspect: 'Rastreabilidade e Certificação',
          item1Value: 'Frequentemente sem declaração de conformidade, carimbo de liga ou SAC de recall',
          item2Value: 'Atende FDA, NSF/ANSI 51 e limites SRL EDQM 2.ª Ed. (2024) CM/Res(2020)9',
        },
        {
          aspect: 'Cozimento Ácido e Armazenamento',
          item1Value: 'INSEGURO: Acelera corrosão e dissolução metálica no alumínio macio',
          item2Value: 'SEGURO para leite, chai, molhos e caldos (esfriar rápido e evitar salmoura longa)',
        },
        {
          aspect: 'Ação Recomendada em Caso de Recall',
          item1Value: 'PARAR o uso na hora; descartar com segurança — nunca doar ou presentear',
          item2Value: 'Próprio para lava-louças, durável e se autopassiva no uso cotidiano',
        },
      ],
      item1Pros: [
        'Preço inicial baixo e peso reduzido em mercados locais.',
        'Aquecimento rápido no gás pela alta condutividade térmica do alumínio puro.',
        'Formatos tradicionais populares (calderos, kadais, leiteiras e topes).',
      ],
      item2Pros: [
        'Elimina o risco de chumbo vindo de sucata reciclada sem controle.',
        'Camada passiva Cr₂O₃ resistente a tomate, limão, vinagre, tamarindo e leite.',
        'Vai à lava-louças, resiste a amassados e funciona em indução com fundo 430.',
        'Classificação clara de grau alimentar (18/8, 304, 316L) e garantia rastreável.',
      ],
      useCases: [
        'Para ferver leite, preparar papinhas, chai ou molhos ácidos, utilize estritamente aço inox 304/316L certificado ou vidro borossilicato.',
        'Verifique leiteiras, calderos, degdas e kadais antigos sem marca ou de Hindalium/Indalium na lista de alertas de chumbo da FDA.',
        'Caso a família tenha cozinhado regularmente em peças recolhidas — sobretudo crianças ou gestantes — consulte um médico sobre exame de chumbo no sangue.',
      ],
      safetyNotes: [
        'Os alertas da FDA citam explicitamente Sonex, Silver Horse, Chef Brand (24 cm), IKM, Tiger White, A-Cook, Dolphin e JK Vallabhdas.',
        'Jamais doe, revenda ou reutilize panelas contaminadas com chumbo para animais ou plantas; descarte com segurança.',
        'Em alergias severas ao níquel, prefira aço ferrítico 18/0 sem níquel, borossilicato ou ferro fundido esmaltado.',
      ],
      faqs: [
        {
          question: 'Por que a FDA emitiu alerta sobre Hindalium e leiteiras de alumínio importadas?',
          answer: 'Análises laboratoriais comprovaram que diversas leiteiras, calderos, degdas e kadais importados de alumínio, latão ou Hindalium/Indalium lixiviam níveis perigosos de chumbo na comida durante o preparo e armazenamento.',
        },
        {
          question: 'Posso usar cotonete teste caseiro de chumbo na panela de alumínio?',
          answer: 'Testes rápidos de loja foram feitos para tintas e costumam falhar em ligas metálicas aquecidas. Se o utensílio for de marca alertada pela FDA ou Hindalium sem certificação, descarte diretamente.',
        },
        {
          question: 'Qual é a substituição mais segura e econômica?',
          answer: 'Uma leiteira ou caçarola certificada em aço inox 18/8 (304) ou 316L com núcleo de alumínio encapsulado — que aquece por igual sem expor a comida ao metal reativo — ou vidro borossilicato Tipo 3.3.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Alumínio / Hindalium Importado sem Certificação vs. Aço Inox 18/8 (304)',
          threshold: 'Chumbo FDA: Sem Nível Seguro | TWI Al EFSA: 1 mg/kg pc/sem | EDQM 2024 Ni: 0,14 mg/kg',
          details: 'O aço 304 encapsulado impede o contato com sucatas duvidosas e resiste a fervuras ácidas de leite, tomate e tamarindo.',
        },
        safetyStandard: {
          organization: 'US FDA / EDQM / CoE',
          standard: 'Alertas FDA 2025–2026 de Chumbo em Panelas Importadas e EDQM 2.ª Ed. (2024) CM/Res(2020)9',
          citation: 'Reúne alertas e recalls envolvendo Sonex, Silver Horse, Chef Brand, IKM, Tiger White, A-Cook, Dolphin e JK Vallabhdas.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Descarte e Substituição',
          guideline: 'Interrompa imediatamente o uso de peças listadas, descarte com segurança (nunca doe) e substitua por inox 304/316L certificado ou borossilicato.',
        },
      },
      relatedComparisons: [
        '304-stainless-vs-aluminum-serving-utensils',
        'hard-anodized-vs-bare-aluminum-cookware',
        'multi-ply-stainless-steel-vs-coated-aluminum-cookware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      ],
    },
    {
      slug: 'lump-charcoal-vs-charcoal-briquettes-pah-safety',
      category: 'cooking-method',
      item1: 'Carvão Vegetal em Pedaços (100% Madeira Dura)',
      item2: 'Briquetes de Carvão Padrão (com Aglutinantes)',
      winner: 'item1',
      verdict:
        'Para queima mais limpa, sem aglutinantes sintéticos e com menores emissões de HPA ligados a partículas, o carvão vegetal certificado de madeira dura supera os briquetes comuns. Ele segue a norma EN 1860-2 (≥75% carbono fixo, ≤8% cinza, ≤8% umidade, sem aceleradores). Já os briquetes prensados levam aglutinantes, cargas minerais e — em versões baratas não conformes — resíduos de carvão mineral ou resinas que elevam Σ16HPA, cinzas (até 18%) e CO. Ainda assim, o maior pico de benzo[a]pireno vem da gordura pingando em qualquer brasa: prefira fogo indireto em duas zonas e evite briquetes autoacendíveis.',
      table: [
        {
          aspect: 'Carbono Fixo e Cinza (EN 1860-2)',
          item1Value: '≥75% carbono fixo · ≤8% cinza (base seca) · ≤8% umidade total',
          item2Value: '≥60% carbono fixo · ≤18% cinza (base seca) · maior carga mineral',
        },
        {
          aspect: 'Aglutinantes e Impurezas',
          item1Value: '100% madeira dura carbonizada (sem sucata); zero aglutinantes',
          item2Value: 'Requer amido/argila/piche; lotes baratos podem conter carvão mineral ou resinas',
        },
        {
          aspect: 'Carga de Σ16HPA e Fuligem',
          item1Value: 'MENOR emissão de HPA particulados quando a brasa está cinza-esbranquiçada',
          item2Value: 'MAIOR emissão de partículas e HPA voláteis, principalmente no acendimento',
        },
        {
          aspect: 'Perfil de Queima e Calor',
          item1Value: 'Acende rápido e aquece mais para selar; pedaços irregulares',
          item2Value: 'Calor longo e constante para defumação indireta (evite versões com fluido)',
        },
        {
          aspect: 'Alerta de Acendedor Líquido',
          item1Value: 'Acenda com chaminé de aço + papel ou cubos naturais (zero COV de petróleo)',
          item2Value: 'NUNCA use briquetes instantâneos embebidos em destilados de petróleo',
        },
      ],
      item1Pros: [
        'Madeira dura pura carbonizada sem amidos, pó de carvão mineral ou nitratos.',
        'Menos cinzas (≤8% EN 1860-2), melhorando o fluxo de ar e reduzindo fuligem.',
        'Atinge temperatura de selagem mais rápido na chaminé sem álcool/petróleo.',
        'Maior teor de carbono fixo (≥75%) garante queima mais limpa.',
      ],
      item2Pros: [
        'Formato uniforme mantém temperatura estável em preparos indiretos longos.',
        'Ampla disponibilidade e menor preço por quilo que carvão de restaurante.',
        'Briquetes 100% naturais (apenas amido alimentar) são boa opção intermediária.',
      ],
      useCases: [
        'Use carvão vegetal 100% madeira dura certificado (EN 1860-2 / FSC) para selar cortes diretamente com menos fumaça.',
        'Se preferir briquetes em defumações longas, opte pelos naturais sem carvão mineral nem aditivos químicos.',
        'Mantenha grelha em duas zonas com bandeja coletora de gordura e aguarde brasas brancas/cinzentas antes de assar.',
      ],
      safetyNotes: [
        'Nunca faça churrasco em ambientes fechados, garagens ou sob toldos sem ventilação: o monóxido de carbono (CO) é letal e inodoro.',
        'Evite fluidos inflamáveis de petróleo e briquetes autoacendíveis, que transferem hidrocarbonetos voláteis à carne.',
        'Estudos petrográficos no PubMed detectam ocasionalmente madeira pintada ou plásticos em lotes baratos sem certificação: prefira marcas EN 1860-2.',
      ],
      faqs: [
        {
          question: 'Briquetes de carvão liberam mais HPA do que carvão vegetal em pedaços?',
          answer: 'Estudos comparativos de combustão e inalação no PubMed geralmente encontram mais partículas e Σ16HPA totais em briquetes convencionais — especialmente econômicos com pó de carvão ou resinas — do que em carvão puro de madeira dura.',
        },
        {
          question: 'O que a norma EN 1860-2 exige para carvão seguro?',
          answer: 'Exige ≥75% de carbono fixo e ≤8% de cinza para carvão em pedaços versus ≥60% e ≤18% para briquetes, ≤8% de umidade e proibição de aditivos tóxicos, plásticos ou colas verificados por microscopia petrográfica.',
        },
        {
          question: 'Qual é a principal causa do benzo[a]pireno na carne grelhada?',
          answer: 'Além da pureza do combustível, o maior pico ocorre quando a gordura pinga direto nas brasas quentes e gera fumaça de pirólise que reveste o alimento. Grelhar no calor indireto com bandeja reduz drasticamente o BaP.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Carvão de Madeira Dura Certificado vs. Briquetes com Aglutinantes',
          threshold: 'EN 1860-2: Pedaços ≥75% C / ≤8% cinza | Briquetes ≥60% C / ≤18% cinza | BaP UE ≤5,0 µg/kg',
          details: 'Madeira pura evita contaminantes de carvão/resina; pirólise de gordura nas brasas lidera a formação de BaP/HPA4.',
        },
        safetyStandard: {
          organization: 'CEN / UE / Literatura PubMed',
          standard: 'EN 1860-2:2023 e Regulamento (UE) 2023/915 (BaP 5,0 / HPA4 30,0 µg/kg)',
          citation: 'Integra os padrões de pureza EN 1860-2 e estudos comparativos PubMed de Σ16HPA e impurezas.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Churrasco com Baixos HPA',
          guideline: 'Acenda carvão certificado em chaminé (sem fluido), aguarde brasas brancas, use duas zonas com bandeja e sempre ao ar livre.',
        },
      },
      relatedComparisons: [
        'propane-gas-grill-vs-charcoal-grill',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      ],
      relatedItems: [
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
  ],
  'zh-cn': [
    {
      slug: 'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      category: 'cooking-method',
      item1: '陶瓷/金属网红外线商用炭烤炉',
      item2: '传统燃气辐射板/火山石炭烤炉',
      winner: 'depends',
      verdict:
        '如果商用厨房希望减少油烟、明火窜燃以及空气中的多环芳烃（PAHs）颗粒负荷，红外线炭烤炉优于传统辐射板或火山石燃气炉。红外炉通过陶瓷板或金属网辐射加热，避免油脂滴在明火周围的多孔石头上反复燃烧起火。然而，只要动物脂肪接触超高温表面，两者都无法彻底消除 PAHs：高脂肉类仍会热解产生含 IARC 1 类致癌物苯并[a]芘（BaP）的烟雾。务必开启符合 NFPA 96 / UL 710 标准的排烟罩，按 NIOSH REL（0.10 mg/m³ TWA）与 OSHA 29 CFR 1910.1000 Table Z-1（0.20 mg/m³ TWA）控制员工暴露，并修剪肥油以符合欧盟 (EU) 2023/915 烤肉限值（BaP ≤5.0 µg/kg、PAH4 ≤30.0 µg/kg）。',
      table: [
        {
          aspect: '加热原理与窜燃机制',
          item1Value: '高强度红外陶瓷/金属网；迅速汽化表面油滴，明火窜燃极少',
          item2Value: '明火上方放置斜置金属辐射板或多孔火山石；积油极易起火',
        },
        {
          aspect: '油烟与苯并[a]芘（IARC 1 类）',
          item1Value: '修剪肥油并保持辐射网清洁时，烟雾及颗粒结合态 PAHs 更低',
          item2Value: '油脂持续滴落热挡板/火山石发生热解，油烟和 PAHs 更高',
        },
        {
          aspect: '欧盟 2023/915 食品限值',
          item1Value: '更容易控制在烤肉 BaP ≤5.0 µg/kg / PAH4 ≤30.0 µg/kg 以下',
          item2Value: '若频繁明火烧焦肉面，更易超过 5.0 / 30.0 µg/kg 限值',
        },
        {
          aspect: '职业空气暴露限值',
          item1Value: '须配合 NFPA 96 抽排以远低于 NIOSH 0.10 mg/m³ 及 OSHA 0.20 mg/m³ TWA',
          item2Value: '需要更大排风量（CFM）和补风以捕集浓重油脂颗粒烟羽',
        },
        {
          aspect: '清洁与维护风险',
          item1Value: '脆性陶瓷微孔易被冷油堵塞；严禁直接喷水灭火（防瞬时爆蒸）',
          item2Value: '火山石如海绵般吸油，必须定期整批更换以防酸败浓烟',
        },
      ],
      item1Pros: [
        '高强度辐射快速锁汁，特别适合瘦肉高效出品。',
        '明火窜燃显著少于火山石及积油金属辐射板。',
        '油烟颗粒更低，有助于改善室内空气质量并达标排放。',
        '辐射热分布均匀，减少冷点与肉面局部焦糊。',
      ],
      item2Pros: [
        '初期采购成本更低，机械式燃烧器配件更易更换。',
        '厚重铸铁/钢制辐射板比陶瓷板更耐粗犷商用刷洗。',
        '更容易营造传统牛排馆标志性的浓郁烟熏炭香。',
        '台式与落地式模块化机型选择极为丰富。',
      ],
      useCases: [
        '高客流明档或城区门店若需降低油烟羽流和 PAHs 暴露，应优先选择红外线炭烤炉并修剪多余脂肪。',
        '使用辐射板或火山石的传统餐厅必须配齐 NFPA 96 排烟系统、UL 1046 不锈钢挡板滤网，并按计划更换火山石。',
        '无论哪种炉型，均应切去可见厚肥油、擦干腌料表面、勤翻面，绝不要向油火喷水。',
      ],
      safetyNotes: [
        '严禁向任一炭烤炉的油脂火苗直接喷水：水遇高温瞬间膨胀约 1,700 倍化为蒸汽，会将燃脂剧烈雾化爆溅。',
        '切勿单凭肉眼判断烟雾是否安全；烹调油烟含受 OSHA Table Z-1（0.20 mg/m³）和 NIOSH REL（0.10 mg/m³）约束的 PAHs 气溶胶。',
        '欧盟 (EU) 2023/915 对熏肉限值更严（BaP 2.0 / PAH4 12.0 µg/kg），高于热加工烤肉（5.0 / 30.0 µg/kg）。',
      ],
      faqs: [
        {
          question: '红外线炭烤炉能完全消除苯并[a]芘等 PAHs 吗？',
          answer: '不能。红外炉减少明火窜燃且烟雾通常更淡，但动物脂肪滴落高温烤网或辐射体仍会发生热解生成苯并[a]芘等 PAHs，修剪油脂并保持清洁依然必不可少。',
        },
        {
          question: '为什么火山石炭烤炉更容易冒浓烟？',
          answer: '多孔火山石会吸收熔化脂肪并在后续班次反复受热氧化燃烧，若不勤翻面和定期更换，会产生剧烈窜燃与高颗粒烟雾。',
        },
        {
          question: '商用炭烤炉适用哪项排风规范？',
          answer: '美国商用炭烤炉须配备符合 NFPA 96 和 UL 710 的 I 类排烟罩、UL 1046 认证挡油滤网、持续排风及专用自动灭火系统。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '红外陶瓷/金属网辐射体 vs. 燃气辐射板/火山石炭烤炉',
          threshold: 'EU 2023/915 烤肉：BaP ≤5.0 µg/kg、PAH4 ≤30.0 µg/kg | 熏肉：2.0 / 12.0 µg/kg',
          details: '红外设计减少明火窜燃，但仍需控油和保持辐射板洁净以抑制 IARC 1 类 BaP 气溶胶。',
        },
        safetyStandard: {
          organization: 'IARC / EU / OSHA / NIOSH / NFPA',
          standard: 'Reg. (EU) 2023/915、OSHA 29 CFR 1910.1000 Table Z-1、NIOSH REL 与 NFPA 96 / UL 710',
          citation: '对应职业煤焦油沥青挥发物限值（NIOSH 0.10 mg/m³；OSHA 0.20 mg/m³）与商用油脂排烟规范。',
        },
        applianceSpecs: {
          parameter: '商用炭烤炉油烟与 PAHs 管控规范',
          guideline: '开启 NFPA 96 I 类排烟与 UL 1046 挡板滤网，修剪肥油，严禁泼水灭火，定期更换浸油火山石。',
        },
      },
      relatedComparisons: [
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'lump-charcoal-vs-charcoal-briquettes-pah-safety',
        'propane-gas-grill-vs-charcoal-grill',
      ],
      relatedItems: [
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
      ],
    },
    {
      slug: 'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      category: 'appliance-safety',
      item1: '无刷毛 316L 不锈钢螺旋烤炉刷',
      item2: '合成尼龙毛烤炉刷（仅限冷烤网）',
      winner: 'depends',
      verdict:
        '继 2026 年美国 CPSC 大规模召回约 1,380 万把金属钢丝烤炉刷（Nexgrill #26-339 约 1,020 万把；Cuisinart #26-601/#26-717 合计约 360 万把）之后，无刷毛不锈钢螺旋刷与尼龙毛刷都能杜绝锋利钢丝误吞风险。如需在温热或高温烤网上直接刷洗，请选焊接 316L 无刷毛螺旋刷（带刮板）：连续螺旋钢丝不会脱落断针混入肉类。尼龙毛刷则必须严格用于完全冷却的烤网（远低于 90°C / 200°F）：普通尼龙约 175°C–220°C 熔化，耐热尼龙 6,6 约 260°C 熔化，若趁热刷洗会把隐形塑料融粘在烤网上。',
      table: [
        {
          aspect: '钢丝误吞风险',
          item1Value: '已消除：连续螺旋线圈结构无剪断松散金属丝',
          item2Value: '已消除：柔软高分子刷毛不含刚性金属丝',
        },
        {
          aspect: '安全烤网温度范围',
          item1Value: '耐高温：可直接清洁温热或炙热烤网（不锈钢 >500°C 完好）',
          item2Value: '仅限冷网：必须待烤网完全冷却（<90°C / 200°F）后使用',
        },
        {
          aspect: '熔化与热降解限值',
          item1Value: '常规烧烤无熔化风险；定期检查焊点是否疲劳',
          item2Value: '普通尼龙约 175°C–220°C 熔化；尼龙 6,6 约 260°C（500°F）',
        },
        {
          aspect: '顽固焦垢清洁力',
          item1Value: '极强：刚性螺旋边贴合烤条，常配侧面金属刮刀',
          item2Value: '中等：温和护搪瓷；配合温肥皂水浸泡效果更好',
        },
        {
          aspect: '搪瓷烤网刮伤风险',
          item1Value: '低至中：保持均匀力度，避免猛击崩瓷边缘',
          item2Value: '极低：柔韧刷毛保护完好搪瓷铸铁涂层',
        },
      ],
      item1Pros: [
        '彻底规避 CPSC #26-339、#26-601、#26-717 涉及的松散钢丝消化道穿孔隐患。',
        '烧烤前后均可安全清洁温热烤网，绝不熔化。',
        '304/316L 不锈钢耐潮耐油，户外存放不易生锈。',
        '一体式刮刀可铲除烤条间焦炭且无脱落丝线。',
      ],
      item2Pros: [
        '呵护娇嫩的搪瓷铸铁烤网，减少表面划痕。',
        '零刚性金属碎片脱落风险。',
        '轻便实惠，冷洗后易用温肥皂水冲净。',
        '鲜艳亮色刷毛在深色烤网上更便于目视排查。',
      ],
      useCases: [
        '需要在开烤前或刚煎完趁热清理烤网时，选用带刮板的 316L 无刷毛螺旋刷。',
        '仅在彻底冷却的烤网上使用亮色尼龙毛刷配温和洗洁精或小苏打糊，切勿挂在高温炉把手上。',
        '无论用哪种刷具，下锅前最好用长夹夹取沾油折纸擦拭一遍烤网。',
      ],
      safetyNotes: [
        '立即停用被召回的金属钢丝刷：核查 CPSC #26-339（Nexgrill 型号 530-0024 至 530-0042）和 Conair/Cuisinart #26-601 / #26-717（合计约 360 万把）。',
        '严禁把尼龙刷接触发热或刚熄火的烤网；熔融塑料会粘附烤条并混入食物。',
        '每季检查工具：一旦发现螺旋焊点断裂或尼龙毛变形熔缩立即更换。',
      ],
      faqs: [
        {
          question: '2026 年 CPSC 召回了哪些烤炉刷？',
          answer: '2026 年 3 月 CPSC #26-339 召回在 Home Depot 销售的约 1,020 万把 Nexgrill 钢丝烤炉刷；7 月和 8 月 Conair/Cuisinart #26-601（约 170 万）与 #26-717（追加约 190 万，合计约 360 万）召回钢丝刷，因刷毛易脱落导致严重内伤。',
        },
        {
          question: '尼龙烤炉刷能趁热刷吗？',
          answer: '不能。普通尼龙在 175°C–220°C（350°F–425°F）就会熔化，耐热尼龙 6,6 熔点也在 260°C（500°F）左右，低于明火烤网温度。务必完全冷却后再用。',
        },
        {
          question: '无刷毛不锈钢螺旋刷完全没有风险吗？',
          answer: '它消除了传统剪断钢丝脱落穿刺的高风险，安全性大幅提升。但仍建议定期检查焊接环完好度，并在烤前擦拭确认无杂物。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '连续 316L 不锈钢螺旋线圈 vs. PA6 / PA66 尼龙刷毛',
          threshold: '尼龙熔点：~175°C–220°C (PA6) / ~260°C (PA66) | 316L 耐温：>500°C',
          details: '消除钢丝脱落隐患，同时明确区分高温金属刷洗与严格冷网（<90°C）尼龙清洗。',
        },
        safetyStandard: {
          organization: 'US CPSC',
          standard: 'CPSC 召回 #26-339（Nexgrill 约 1,020 万）、#26-601 及 #26-717（Cuisinart 约 360 万）',
          citation: '2026 年针对钢丝刷毛脱落及消化道穿孔伤害的联邦召回行动。',
        },
        applianceSpecs: {
          parameter: '烤网安全清洁规范',
          guideline: '热网用焊接无刷毛螺旋刷或木刮板；亮色尼龙刷仅限冷网并在开烤前目视复查。',
        },
      },
      relatedComparisons: [
        'wire-grill-brush-vs-wooden-scraper',
        'cast-iron-vs-stainless-steel-grill-grates',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
    {
      slug: 'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
      category: 'appliance-safety',
      item1: 'UL 1046 不锈钢挡板式（油网）滤网',
      item2: '编织铝丝网家用抽油烟机滤网',
      winner: 'item1',
      verdict:
        'UL 1046 认证不锈钢挡板式滤网在防火安全、耐用性和商用合规上完胜。根据 NFPA 96 规定，独立编织铝网严禁作为商用排烟罩的主油脂过滤装置，因为油脂会直接滞留在通风路径内的丝网中且无法阻断明火窜入风管。不锈钢挡板利用重叠 S 形通道让油雾冷凝并持续流入接油槽，同时充当认证阻火器。它还能耐受高碱性洗碗机洗涤剂，而裸铝网入机极易氧化腐蚀。',
      table: [
        {
          aspect: 'NFPA 96 / UL 1046 合规性',
          item1Value: '强制且合规：认证阻火与主除油装置',
          item2Value: '严禁作为商用主滤网独立使用（仅限次级或整机认证组件）',
        },
        {
          aspect: '风管明火阻断能力',
          item1Value: '高：重叠钢板通道偏转并熄灭窜升火舌',
          item2Value: '差：浸油丝网极易被引燃并将火焰导入排风管',
        },
        {
          aspect: '油脂滞留方式',
          item1Value: '冷凝油液持续顺流排入集油槽/油杯',
          item2Value: '油脂滞留在高温气流中央的金属丝缝隙里',
        },
        {
          aspect: '洗碗机耐腐蚀性',
          item1Value: '优异：304/430 不锈钢耐受强碱洗剂与浸泡槽',
          item2Value: '差：高 pH 洗碗块迅速氧化、发黑并腐蚀裸铝丝网',
        },
        {
          aspect: '持续风量（CFM）表现',
          item1Value: '稳定：开放导流通道在清洗间隔内保持风量',
          item2Value: '衰减快：内部积油堵塞细孔，显著削弱抽排 CFM',
        },
      ],
      item1Pros: [
        '通过 UL 1046 与 NFPA 96 阻火认证，防止闪燃蔓延至天花板风管。',
        '厚实光滑的不锈钢导槽易于在洗碗机或除油槽彻底洗净。',
        '风阻稳定，在高强度煎炸时段维持持续捕集风量。',
        '不怕碱性洗剂腐蚀，日常保养可用数十年。',
      ],
      item2Pros: [
        '轻量廉价，适合轻油烟家用吸油烟机替换。',
        '洁净状态下表面积大（仅在认证复合设计中作次级过滤）。',
        '常见于许多预算型下挂式及炉灶上方微波油烟机。',
      ],
      useCases: [
        '所有商用厨房、餐车及高频燃气爆炒家用厨房均应优先选用匹配规格的 UL 1046 不锈钢挡板滤网。',
        '若家用油烟机仅兼容铝丝网，请用热水加温和洗洁精与小苏打手洗，切忌放进洗碗机用强碱洗块。',
        '按油烟量每周至每月清洗挡板，严禁缺装滤网或留有缝隙开机运行。',
      ],
      safetyNotes: [
        'NFPA 96 禁止挡板间留缝或在商用 I 类烟罩中私换未认证家用铝网。',
        '裸铝网放进洗碗机会引发碱性腐蚀并产生白粉、削弱丝网强度。',
        '清洗滤网时务必同步倒空并去油清洗隐藏接油槽，防止满溢起火。',
      ],
      faqs: [
        {
          question: '商用厨房允许使用铝丝网油烟滤网吗？',
          answer: '不允许。NFPA 96 明确禁止将独立丝网作为商用排烟罩的主油脂过滤器，因其内部积油且无法有效阻火。商用烟罩必须采用认证装置（通常为 UL 1046 不锈钢挡板滤网）。',
        },
        {
          question: '铝丝油网能放进洗碗机清洗吗？',
          answer: '请避免强碱洗碗块接触裸铝丝网，否则会导致发黑、白霜氧化和金属脆化。建议热水加温和洗洁精和小苏打手洗；不锈钢挡板滤网则可放心机洗。',
        },
        {
          question: '家用铝网油烟机能自行换成不锈钢挡板吗？',
          answer: '仅在存在匹配尺寸、卡扣及风机静压曲线的专用改装套件时可行。风压较弱的家用电机装重型挡板反而会降低吸力。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '厚壁不锈钢挡板滤网 vs. 编织裸铝丝网',
          threshold: 'UL 1046 阻火与除油标准 | 耐受高碱商用洗剂',
          details: '光滑不锈钢导流槽将油脂持续排离火焰区；铝网将燃料滞留于气流内且不耐碱洗。',
        },
        safetyStandard: {
          organization: 'NFPA / UL',
          standard: 'NFPA 96（通风控制与消防规范）及 UL 1046 油脂滤网标准',
          citation: '规定商用烟罩必须采用认证阻火除油滤网，禁止独立使用主铝丝网。',
        },
        applianceSpecs: {
          parameter: '滤网维护与阻火规范',
          guideline: '确保 UL 1046 不锈钢挡板紧贴无缝安装，定期清理集油杯，家用裸铝网仅温和手洗。',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'hard-anodized-vs-bare-aluminum-cookware',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      category: 'container-material',
      item1: '未认证进口铝制/Hindalium 奶锅',
      item2: '认证 18/8 (304) 不锈钢奶锅/汤锅',
      winner: 'item2',
      verdict:
        '认证 18/8 (304) 不锈钢奶锅的安全性远超未认证进口铝、黄铜或 Hindalium/Indalium 合金锅具。在 2025–2026 年的警报与召回中，美国 FDA 通报了 Sonex、Silver Horse（Caldero 28、Degda 20/24、奶锅、Kadai 26）、Chef Brand（24 cm 奶锅）、IKM、Tiger White、A-Cook、Dolphin 和 JK Vallabhdas 等品牌存在严重铅析出风险。由于铅不存在安全暴露阈值（婴幼儿与孕妇风险最高），应立即停用涉事锅具并安全丢弃、切勿转赠捐献，改用认证 304/316L 不锈钢或硼硅玻璃。',
      table: [
        {
          aspect: '铅（Pb）析出风险',
          item1Value: '高：涉事回收杂铝/合金多次触发 FDA 2025–2026 召回预警',
          item2Value: '预期为零：认证奥氏体 18/8 (304) / 316L 食品级钢材',
        },
        {
          aspect: '铝迁移（EFSA TWI: 1 mg/kg 体重/周）',
          item1Value: '高：炖煮番茄、酸奶、罗望子或咸汤时显著溶出',
          item2Value: '极低：致密 Cr₂O₃ 钝化膜隔绝基材金属',
        },
        {
          aspect: '溯源与检测认证',
          item1Value: '往往缺乏符合性声明、材质钢印及可溯源召回渠道',
          item2Value: '符合 FDA、NSF/ANSI 51 及 EDQM 第 2 版 (2024) CM/Res(2020)9 限值',
        },
        {
          aspect: '酸性炖煮与暂存',
          item1Value: '不安全：加速软铝基体点蚀与金属溶出',
          item2Value: '安全：适合煮奶、奶茶与酱汁（迅速冷却并避免长期存高盐卤水）',
        },
        {
          aspect: '召回处置措施',
          item1Value: '立即停用并安全废弃——FDA 明确警告严禁转赠或捐献',
          item2Value: '可机洗、耐用且日常使用可自然再钝化',
        },
      ],
      item1Pros: [
        '部分街边杂货店售价低廉且重量轻。',
        '裸铝导热快，燃气上升温迅速。',
        '符合 caldero、kadai、奶锅等传统烹饪器型习惯。',
      ],
      item2Pros: [
        '认证品牌杜绝来历不明回收废料带来的铅污染。',
        'Cr₂O₃ 钝化层耐番茄、柑橘、醋、罗望子及牛奶酸度。',
        '耐磕碰、可入洗碗机，配 430 复合底可兼容电磁炉。',
        '标明食品级钢号（18/8、304、316L）与清晰售后溯源。',
      ],
      useCases: [
        '煮牛奶、熬辅食、煮奶茶或炖酸性咖喱酱汁，务必使用认证 304/316L 不锈钢或硼硅玻璃。',
        '对照 FDA 含铅锅具预警名单逐一排查家中无标或 Hindalium/Indalium 进口铝锅、奶锅和 caldero。',
        '若全家曾长期使用被召回的铝/黄铜锅（尤其含儿童或孕妇），请咨询医生是否需要血铅检测。',
      ],
      safetyNotes: [
        'FDA 警示明确涉及 Sonex、Silver Horse、Chef Brand（24 cm）、IKM、Tiger White、A-Cook、Dolphin 和 JK Vallabhdas 等品牌。',
        '切勿将含铅召回锅具捐献、二手转卖或改作宠物碗/花盆，请直接安全报废。',
        '极少数严重镍过敏者可选无镍 18/0 铁素体不锈钢、硼硅玻璃或搪瓷铸铁。',
      ],
      faqs: [
        {
          question: '为什么 FDA 对 Hindalium 和部分进口铝奶锅发出警报？',
          answer: '实验室检测显示，部分进口铝、黄铜及 Hindalium/Indalium 合金奶锅、caldero、degda 和 kadai 在烹饪与储藏时会析出危险浓度的铅，可能源于受污染的回收废料。',
        },
        {
          question: '家用测铅棉签能准确测出铝锅含铅吗？',
          answer: '五金店测铅棉签通常针对油漆表面设计，在受热金属合金上容易出现假阴性。若锅具命中 FDA 预警品牌或属无标 Hindalium，建议直接淘汰。',
        },
        {
          question: '最安全实惠的替代品是什么？',
          answer: '选择带封闭夹芯铝底的认证 18/8 (304) 或 316L 不锈钢奶锅——既受热均匀又绝不暴露裸铝或杂料——或 3.3 型硼硅玻璃锅。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '未认证进口铝 / Hindalium 合金 vs. 认证 18/8 (304) 不锈钢',
          threshold: 'FDA 铅：无安全暴露阈值 | EFSA 铝 TWI：1 mg/kg 体重/周 | EDQM 2024 镍：0.14 mg/kg',
          details: '全包裹 304 不锈钢隔绝劣质杂料铅析出，耐受牛奶、番茄及酸味慢炖。',
        },
        safetyStandard: {
          organization: 'US FDA / EDQM / CoE',
          standard: '美国 FDA 2025–2026 进口锅具铅警报与 EDQM 第 2 版 (2024) CM/Res(2020)9',
          citation: '涵盖 Sonex、Silver Horse、Chef Brand、IKM、Tiger White、A-Cook、Dolphin 及 JK Vallabhdas 相关预警/召回。',
        },
        applianceSpecs: {
          parameter: '召回锅具报废与更换规范',
          guideline: '立即停用涉事铝/Hindalium 锅具，安全废弃（严禁捐献），更换为认证 304/316L 不锈钢或硼硅玻璃。',
        },
      },
      relatedComparisons: [
        '304-stainless-vs-aluminum-serving-utensils',
        'hard-anodized-vs-bare-aluminum-cookware',
        'multi-ply-stainless-steel-vs-coated-aluminum-cookware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      ],
    },
    {
      slug: 'lump-charcoal-vs-charcoal-briquettes-pah-safety',
      category: 'cooking-method',
      item1: '纯硬木块状木炭（Lump Charcoal）',
      item2: '普通压制炭球/煤球型炭块（含粘合剂）',
      winner: 'item1',
      verdict:
        '就燃烧洁净度、无合成粘合剂及更低的颗粒结合态 PAHs 排放而言，经认证的纯硬木块炭胜过普通炭块。纯木炭符合 EN 1860-2 指标（固定碳 ≥75%、灰分 ≤8%、水分 ≤8%、无化学助燃剂）。相比之下，普通压制炭块含粘合剂与矿物填料，廉价劣质品甚至混入煤粉或树脂，显著抬高 Σ16PAH、灰分（最高 18%）和 CO。不过，食物表面苯并[a]芘的最大来源仍是油脂滴落在炽热炭火上——务必采用双区间接火并远离易燃助燃炭块。',
      table: [
        {
          aspect: 'EN 1860-2 固定碳与灰分指标',
          item1Value: '固定碳 ≥75% · 灰分 ≤8%（干基） · 总水分 ≤8%',
          item2Value: '固定碳 ≥60% · 灰分 ≤18%（干基） · 矿物填料更高',
        },
        {
          aspect: '粘合剂与杂质风险',
          item1Value: '100% 纯碳化硬木（认证无废料）；零粘合剂',
          item2Value: '含淀粉/黏土/沥青粘合剂；劣质货可能混有煤、焦炭或树脂',
        },
        {
          aspect: '空气 Σ16PAH 与烟尘负荷',
          item1Value: '完全燃透覆盖白灰后颗粒结合态 PAHs 更低',
          item2Value: '颗粒物及挥发性 PAHs 更高，尤其在点火初期',
        },
        {
          aspect: '燃烧特性与控温',
          item1Value: '引燃快、温度更高适合猛火锁汁；块形不均',
          item2Value: '耐烧均匀，适合长时间低温间接烟熏（避开浸泡助燃液型）',
        },
        {
          aspect: '助燃剂警示',
          item1Value: '用不锈钢点火筒+废纸或天然引火块（零石油 VOC）',
          item2Value: '严禁使用浸泡石油馏分的一键自燃炭块直接烤肉',
        },
      ],
      item1Pros: [
        '纯硬木碳化，无淀粉、煤粉、硼砂或硝酸钠等添加物。',
        '灰分更低（EN 1860-2 ≤8%），通风更好且扬灰更少。',
        '无需助燃液即可在点火筒内快速升至高温。',
        '固定碳更高（≥75%），燃烧相对更洁净。',
      ],
      item2Pros: [
        '规格均匀，长时间间接慢烤控温稳定。',
        '常见易购，单价通常低于餐厅级硬木块炭。',
        '仅用食品级淀粉粘合的天然炭块是较洁净的折中选择。',
      ],
      useCases: [
        '直火猛烤优先选用通过 EN 1860-2 / FSC 认证的 100% 纯硬木块炭。',
        '如需多小时慢熏，选 100% 天然硬木+食品淀粉粘合的无化学添加炭块。',
        '始终采用双区布火并置滴油盘接住肉脂，待炭面呈白灰色后再上肉。',
      ],
      safetyNotes: [
        '严禁在室内、车库或半封闭雨棚下烧烤：无论哪种木炭都会释放致命无色无味的一氧化碳（CO）。',
        '避免石油基液体助燃剂和自燃炭块，其不完全燃烧会把挥发性烃类沾染到食材上。',
        'PubMed 岩相研究显示廉价无标木炭偶尔混有油漆废木或塑料；务必选购标注 EN 1860-2 纯度标准的产品。',
      ],
      faqs: [
        {
          question: '炭块产生的 PAHs 比纯木块炭更多吗？',
          answer: 'PubMed 检索到的多项燃烧与吸入风险评估表明，含粘合剂的普通炭块（尤其是含煤粉、矿粉或树脂杂质的廉价品）总体颗粒物和 Σ16PAH 排放通常高于纯硬木块炭。',
        },
        {
          question: 'EN 1860-2 对安全烧烤炭有何要求？',
          answer: '该标准要求块状木炭固定碳 ≥75%、灰分 ≤8%，炭块固定碳 ≥60%、灰分 ≤18%，控制水分 ≤8%，并禁止有害化学添加剂、塑料、胶水等杂物（经岩相显微检验）。',
        },
        {
          question: '烤肉上的苯并[a]芘主要来自哪里？',
          answer: '燃料纯度固然重要，但最大峰值源于肥油直接滴落到通红炭火上引发浓烟热解并反沉积到肉面。使用双区间接火加接油盘可大幅降低 BaP。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '认证硬木块炭 vs. 含粘合剂压制炭块',
          threshold: 'EN 1860-2：块炭 ≥75% C / ≤8% 灰分 | 炭块 ≥60% C / ≤18% 灰分 | 欧盟 BaP ≤5.0 µg/kg',
          details: '纯木炭避免煤炭/树脂杂质污染；肉脂滴炭热解仍是烤肉表面 BaP/PAH4 的主导来源。',
        },
        safetyStandard: {
          organization: 'CEN / EU / PubMed 文献',
          standard: 'EN 1860-2:2023 与欧盟法规 (EU) 2023/915（BaP 5.0 / PAH4 30.0 µg/kg）',
          citation: '整合 EN 1860-2 纯度指标及 PubMed 关于 Σ16PAH 吸入风险与杂质的对比研究。',
        },
        applianceSpecs: {
          parameter: '低 PAHs 户外炭烤守则',
          guideline: '用点火筒引燃认证块炭（禁助燃液），待完全发白后双区间接烤制并配接油盘，严格仅限户外通风处使用。',
        },
      },
      relatedComparisons: [
        'propane-gas-grill-vs-charcoal-grill',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      ],
      relatedItems: [
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
  ],
  ja: [
    {
      slug: 'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      category: 'cooking-method',
      item1: '赤外線チャーブロイラー（セラミック / メッシュ）',
      item2: 'ガス放射板 / 溶岩ロック式チャーブロイラー',
      winner: 'depends',
      verdict:
        '業務用厨房で煙・炎の吹き上がり・空気中の多環芳香族炭化水素（PAHs）粒子負荷を抑えるなら、赤外線式チャーブロイラーが従来のガス放射板・溶岩ロック式より優れています。裸火の周囲の油まみれの石を加熱するのではなく、セラミックや金属メッシュから高強度赤外線を照射するため、対流型のフレアアップを大幅に抑制できます。ただし動物性脂が高温面に触れればどちらの方式でも PAHs は発生します（IARC グループ 1 のベンゾ[a]ピレン＝BaP）。NFPA 96 / UL 710 換気を稼働させ、NIOSH REL（0.10 mg/m³ TWA）および OSHA 29 CFR 1910.1000 Table Z-1（0.20 mg/m³ TWA）基準で作業者ばく露を抑え、余分な脂を落として EU 規則 2023/915（グリル肉 BaP ≤5.0 µg/kg、PAH4 ≤30.0 µg/kg）を大きく下回る運用を徹底してください。',
      table: [
        {
          aspect: '加熱方式と炎の吹き上がり',
          item1Value: '高強度赤外線セラミック/メッシュ；油滴を迅速気化し裸火フレアアップが極少',
          item2Value: '裸火上に金属放射板や多孔質溶岩を配置；滞留油脂で激しい炎が発生',
        },
        {
          aspect: '煙とベンゾ[a]ピレン（IARC グループ 1）',
          item1Value: '脂身トリミングと清掃で煙・粒子結合型 PAHs を低く抑制可能',
          item2Value: '脂が熱放射板/溶岩へ連続滴下・熱分解し、煙と PAHs 沈着が多い',
        },
        {
          aspect: 'EU 2023/915 食品基準',
          item1Value: 'グリル肉基準 BaP 5.0 / PAH4 30.0 µg/kg 以下に管理しやすい',
          item2Value: '炎による表面焦げが生じると 5.0 / 30.0 µg/kg 超過リスクが高い',
        },
        {
          aspect: '作業環境ばく露基準',
          item1Value: 'NFPA 96 排気により NIOSH 0.10 mg/m³・OSHA 0.20 mg/m³ TWA 以下を維持',
          item2Value: '濃い油煙プルームの捕集にさらに大きな排気風量（CFM）と給気が必要',
        },
        {
          aspect: '清掃・メンテナンス性',
          item1Value: '脆いセラミック孔は冷油で詰まりやすい；水噴霧厳禁（急速蒸気爆発）',
          item2Value: '溶岩ロックが油をスポンジ状に吸収し、定期全交換が不可欠',
        },
      ],
      item1Pros: [
        '強力な赤外線で素早く焼き付け、赤身肉の肉汁を保持しやすい。',
        '溶岩や油を含んだ放射板と比べて裸火の吹き上がりが大幅に少ない。',
        '油煙粒子負荷が低く、厨房の室内空気質と排気濾過目標に貢献。',
        '輻射熱が均一で焼きムラや偶発的な焦げを抑制。',
      ],
      item2Pros: [
        '初期導入コストが安く、機械式バーナー部品の交換が容易。',
        '頑丈な鋳鉄・鋼製放射板はセラミックより強めの業務用ブラッシングに耐える。',
        '伝統的ステーキハウスが求める濃厚なスモーク香を得やすい。',
        '卓上型・据置型のモジュールラインナップが非常に豊富。',
      ],
      useCases: [
        'オープンキッチンや都市部店舗で煙と PAHs ばく露を下げたい場合は、赤外線式と脂身トリミングの組み合わせを推奨。',
        '放射板・溶岩式を使う場合は、NFPA 96 排気フード、UL 1046 バッフルフィルター、定期的な溶岩交換を必ず組み合わせること。',
        'どの方式でも可視脂肪を削ぎ、マリネ液の水気を拭き取り、こまめに返し、油の炎に絶対に水をかけないでください。',
      ],
      safetyNotes: [
        '油の吹き上がりに直接水をかけてはいけません。水が約 1,700 倍の蒸気となり燃える油を飛散させます。',
        '作業者の安全性は煙の見た目だけで判断できません。調理油煙エアロゾルには OSHA Table Z-1（0.20 mg/m³）や NIOSH REL（0.10 mg/m³）対象の PAHs が含まれます。',
        'EU 規則 2023/915 では燻製肉の方が基準が厳格（BaP 2.0 / PAH4 12.0 µg/kg）で、加熱グリル肉は 5.0 / 30.0 µg/kg です。',
      ],
      faqs: [
        {
          question: '赤外線チャーブロイラーならベンゾ[a]ピレンなど PAHs はゼロになりますか？',
          answer: 'いいえ。裸火フレアアップと濃煙は減りますが、動物性脂肪が超高温の網やエミッターに触れれば熱分解で BaP など PAHs が生成されます。脂身の除去と清掃が不可欠です。',
        },
        {
          question: 'なぜ溶岩ロック式は煙が多くなるのですか？',
          answer: '多孔質の溶岩が溶けた脂を内部に溜め込み、翌営業以降に繰り返し酸化・燃焼させるため、激しい炎と粒子煙を引き起こします。',
        },
        {
          question: '業務用チャーブロイラーに必要な換気規格は？',
          answer: '米国では NFPA 96 および UL 710 適合のタイプ I 排気フード、UL 1046 認証グリスバッフル、連続排気および自動消火設備が求められます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '赤外線セラミック/メッシュ vs. ガス放射板/溶岩チャーブロイラー',
          threshold: 'EU 2023/915 グリル肉: BaP ≤5.0 µg/kg, PAH4 ≤30.0 µg/kg | 燻製: 2.0 / 12.0 µg/kg',
          details: '赤外線方式は直接の炎上を抑えるが、IARC 1 類 BaP 抑制には脂管理と清掃が依然必須。',
        },
        safetyStandard: {
          organization: 'IARC / EU / OSHA / NIOSH / NFPA',
          standard: 'Reg. (EU) 2023/915, OSHA 29 CFR 1910.1000 Table Z-1, NIOSH REL & NFPA 96 / UL 710',
          citation: '作業環境指標（NIOSH 0.10 mg/m³; OSHA 0.20 mg/m³）と業務用グリス排気管理基準。',
        },
        applianceSpecs: {
          parameter: '業務用チャーブロイラー煙・PAHs 管理手順',
          guideline: 'NFPA 96 タイプ I 排気＋UL 1046 バッフル稼働、脂身トリミング、水消火厳禁、油浸溶岩の定期交換。',
        },
      },
      relatedComparisons: [
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'lump-charcoal-vs-charcoal-briquettes-pah-safety',
        'propane-gas-grill-vs-charcoal-grill',
      ],
      relatedItems: [
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
      ],
    },
    {
      slug: 'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      category: 'appliance-safety',
      item1: '毛なし 316L ステンレス螺旋グリルブラシ',
      item2: '合成ナイロン毛グリルブラシ（冷めた網専用）',
      winner: 'depends',
      verdict:
        '2026 年に米国 CPSC が金属ワイヤーブラシ計約 1,380 万本を大規模リコール（Nexgrill #26-339 約 1,020 万本、Cuisinart #26-601/#26-717 計約 360 万本）したのを踏まえ、螺旋型もナイロン型も鋭利な金属毛の誤飲リスクを解消します。温かい網や高温網を掃除するなら溶接 316L 毛なし螺旋ブラシを選んでください。連続コイルのため針状のワイヤーが食材へ脱落しません。一方ナイロンブラシは完全に冷えた網（90°C / 200°F 未満）専用です。一般ナイロンは 175°C〜220°C、耐熱ナイロン 6,6 でも約 260°C で溶け、熱い網で使うと樹脂が網に焼き付きます。',
      table: [
        {
          aspect: '金属ワイヤー誤飲リスク',
          item1Value: '解消：連続コイル構造のため切断されたバラ毛が存在しない',
          item2Value: '解消：柔らかい樹脂毛で硬質金属針なし',
        },
        {
          aspect: '使用可能な網温度',
          item1Value: '高温対応：温熱・高温の網でも使用可（ステンレス >500°C）',
          item2Value: '冷網専用：完全に冷ましてから使用（<90°C / 200°F）',
        },
        {
          aspect: '融解・熱劣化限界',
          item1Value: '通常 BBQ では融解なし。溶接部の疲労を定期点検',
          item2Value: '一般ナイロン約 175°C〜220°C / ナイロン 6,6 約 260°C で融解',
        },
        {
          aspect: '焦げ付き除去力',
          item1Value: '非常に高い：剛性コイルがバーに密着＋サイドスクレーパー',
          item2Value: '中程度：ホーロー網に優しい。温石鹸水併用が効果的',
        },
        {
          aspect: 'ホーロー網への傷リスク',
          item1Value: '低〜中：一定の圧で動かし欠けた箇所を叩かない',
          item2Value: '極めて低い：柔軟な毛が傷のないホーロー表面を保護',
        },
      ],
      item1Pros: [
        'CPSC リコール #26-339・#26-601・#26-717 で問題となった金属毛による消化管穿孔を排除。',
        '予熱直後や調理後の温かい網でも融解せず清掃可能。',
        '耐食性 304/316L ステンレスで屋外保管・湿気・油に強い。',
        '一体型スクレーパーで固着した炭カスを毛抜けゼロで除去。',
      ],
      item2Pros: [
        '繊細なホーロー加工鋳鉄グレートを傷つけにくい。',
        '硬質金属破片が食材へ混入する心配がない。',
        '軽量・安価で冷網清掃後に温石鹸水で簡単にすすげる。',
        '鮮やかなカラー毛は暗い網の上で目視確認しやすい。',
      ],
      useCases: [
        '調理前後のまだ温かい網を手早く掃除したい時は、スクレーパー付きの 316L 毛なし螺旋ブラシを選択。',
        '明るい色のナイロン毛ブラシは完全に冷めた網＋中性洗剤・重曹ペースト専用にし、熱い本体ハンドルに掛けないこと。',
        '仕上げに長いトングで油を含ませたキッチンペーパーを挟み網を拭うとさらに安全です。',
      ],
      safetyNotes: [
        'リコール対象の金属毛ブラシは直ちに使用中止：CPSC #26-339（Nexgrill 530-0024〜530-0042）および Conair/Cuisinart #26-601 / #26-717（計約 360 万本）。',
        '高温または消火直後の網にナイロンブラシを絶対に当てないでください。溶けた樹脂が網に付着します。',
        '螺旋型であってもシーズン毎に溶接割れ・変形がないか点検し、劣化したナイロン毛もすぐ交換してください。',
      ],
      faqs: [
        {
          question: '2026 年に CPSC がリコールしたグリルブラシは？',
          answer: '2026 年 3 月の CPSC #26-339 で Home Depot 販売の Nexgrill 金属ワイヤーブラシ約 1,020 万本、7〜8 月の Conair/Cuisinart #26-601（約 170 万本）および #26-717（追加約 190 万本、計約 360 万本）が毛抜け・誤飲による重篤な内傷のためリコールされました。',
        },
        {
          question: 'ナイロン製グリルブラシは熱い網に使えますか？',
          answer: '使えません。一般ナイロンは 175°C〜220°C、耐熱ナイロン 6,6 でも約 260°C で融解するため、必ず網を完全に冷ましてから使用してください。',
        },
        {
          question: '毛なしステンレス螺旋ブラシなら完全に無リスクですか？',
          answer: '鋭利な抜け毛のリスクは大幅に解消されますが、溶接部の疲労破損を定期点検し、調理前に布やペーパーで拭き上げてから焼くのが安全です。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '連続 316L ステンレス螺旋コイル vs. PA6 / PA66 ナイロン毛',
          threshold: 'ナイロン融解: ~175°C–220°C (PA6) / ~260°C (PA66) | 316L 耐熱: >500°C',
          details: 'バラ針脱落を排除しつつ、高温対応のステンレスと冷網専用（<90°C）のナイロンを明確に分離。',
        },
        safetyStandard: {
          organization: 'US CPSC',
          standard: 'CPSC リコール #26-339（Nexgrill 約 1,020 万本）、#26-601 & #26-717（Cuisinart 約 360 万本）',
          citation: '2026 年の金属ワイヤー脱落・消化管穿孔リスクに対する米国連邦リコール。',
        },
        applianceSpecs: {
          parameter: 'グリル網の安全清掃プロトコル',
          guideline: '温かい網には溶接毛なし螺旋型か木製スクレーパーを用い、ナイロンは完全冷却時のみ使用し調理前に目視確認。',
        },
      },
      relatedComparisons: [
        'wire-grill-brush-vs-wooden-scraper',
        'cast-iron-vs-stainless-steel-grill-grates',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
    {
      slug: 'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
      category: 'appliance-safety',
      item1: 'UL 1046 ステンレス製グリスバッフルフィルター',
      item2: '編み込みアルミメッシュ製レンジフードフィルター',
      winner: 'item1',
      verdict:
        '防火性能・耐久性・業務用法規適合のすべてで UL 1046 適合ステンレスバッフルフィルターが圧倒的に優れています。NFPA 96 は、単体のアルミメッシュフィルターを業務用フードの主グリス除去装置として使うことを明示的に禁止しています。油を気流内の網目内部へ溜め込み、炎がダクトへ侵入するのを止められないためです。ステンレスバッフルは S 字の重なり流路で液化した油を連続的に受け皿へ排出し、認証済み防火ダンパー機能も果たします。食洗機のアルカリ洗剤にも侵されにくく、アルミメッシュのような腐食が起きません。',
      table: [
        {
          aspect: 'NFPA 96 / UL 1046 適合性',
          item1Value: '必須・適合：認証済み防火性能と主グリス除去装置',
          item2Value: '業務用主フィルター単体使用禁止（二次補助または工場一体認証のみ）',
        },
        {
          aspect: 'ダクトへの延焼防止力',
          item1Value: '高い：重なり合う鋼板流路が立ち上る炎を遮断・鎮静',
          item2Value: '低い：油を含んだ網が燃え炎をダクトへ通しやすい',
        },
        {
          aspect: '油脂の保持構造',
          item1Value: '液状油をフード内のグリス受け皿へ連続排出',
          item2Value: '高温気流内の編み込み金属線内部へ油を保持',
        },
        {
          aspect: '食洗機洗剤への耐久性',
          item1Value: '優秀：304/430 ステンレスは強アルカリ洗剤・浸漬槽に強い',
          item2Value: '低い：高 pH 食洗機洗剤でアルミが黒変・白粉酸化・腐食',
        },
        {
          aspect: '排気風量（CFM）の安定性',
          item1Value: '安定：開放流路により清掃間も吸引力を維持',
          item2Value: '低下早い：網目詰まりで急速に排気 CFM が落ちる',
        },
      ],
      item1Pros: [
        'UL 1046 / NFPA 96 認証の阻火構造でダクト火災リスクを低減。',
        '滑らかな厚手ステンレス流路は食洗機や浸漬槽で徹底洗浄可能。',
        '静圧が安定し、強火・揚げ物調理中も高い捕集効率を維持。',
        'アルカリ腐食に強く、日常整備で長期使用が可能。',
      ],
      item2Pros: [
        '軽量・安価で軽調理向けの家庭用フード交換品に適する。',
        '新品時は表面積が大きい（認証複合構造の二次層用途に限定）。',
        '安価なビルトイン・電子レンジ一体型フードで標準採用例が多い。',
      ],
      useCases: [
        '業務用厨房・フードトラック・強火ガス使用の家庭では、規格適合した UL 1046 ステンレスバッフルを採用。',
        '家庭用フードがアルミメッシュ専用なら、食洗機を避け湯＋中性洗剤＋重曹で優しく手洗い。',
        '揚げ物・炙り量に応じ週次〜月次で洗浄し、フィルター未装着や隙間のあるまま運転しないこと。',
      ],
      safetyNotes: [
        'NFPA 96 ではバッフル間の隙間放置や無認証メッシュへの置き換えを禁止しています。',
        '無塗装アルミメッシュを食洗機に入れるとアルカリ腐食し白粉や破損を招きます。',
        'フィルター清掃と同時に隠れた油受けカップ／溝の廃油も必ず除去してください。',
      ],
      faqs: [
        {
          question: '業務用厨房でアルミメッシュフィルターは使えますか？',
          answer: 'いいえ。NFPA 96 では油を気流内に溜め込み防火試験を満たせない単体メッシュを主フィルターとして使用禁止としています。UL 1046 適合ステンレスバッフル等の認証品を使用してください。',
        },
        {
          question: 'アルミ製レンジフード網は食洗機で洗えますか？',
          answer: '強アルカリ性の食洗機用洗剤はアルミを黒変・酸化させ強度を落とすため避けてください。お湯と中性洗剤・重曹で手洗いし、ステンレスバッフルのみ食洗機洗いを行ってください。',
        },
        {
          question: '自宅のメッシュ網をステンレスバッフルへ変更できますか？',
          answer: '寸法・固定金具・ファン静圧に適合した専用キットがある場合のみ可能です。非力な家庭用モーターに重いバッフルを付けると排気効率が落ちる恐れがあります。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '厚手ステンレス製バッフル vs. 無塗装アルミメッシュ',
          threshold: 'UL 1046 阻火・グリス捕集基準 | アルカリ洗剤耐性',
          details: '平滑なステンレス流路が油を炎から逃がし連続排出。メッシュは燃料を保持しアルカリで腐食。',
        },
        safetyStandard: {
          organization: 'NFPA / UL',
          standard: 'NFPA 96（換気管理・防火規定）および UL 1046 グリスフィルター規格',
          citation: '業務用フードへの認証阻火フィルター義務付けと単体主メッシュ禁止規定。',
        },
        applianceSpecs: {
          parameter: 'フィルター保守・防火プロトコル',
          guideline: 'UL 1046 バッフルを隙間なく装着し油受けを定期清掃、家庭用アルミメッシュは中性洗剤で手洗い。',
        },
      },
      relatedComparisons: [
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'hard-anodized-vs-bare-aluminum-cookware',
      ],
      relatedItems: [
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/commercial-charbroiler-pah-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'imported-aluminum-milk-pan-vs-304-stainless-milk-pan-lead',
      category: 'container-material',
      item1: '未認証の輸入アルミ・Hindalium ミルクパン',
      item2: '認証済み 18/8 (304) ステンレス製ミルクパン／片手鍋',
      winner: 'item2',
      verdict:
        '認証 18/8 (304) ステンレス製ミルクパンは、未認証の輸入アルミ・真鍮・Hindalium/Indalium 合金鍋より圧倒的に安全です。2025〜2026 年の警告・リコールで米国 FDA は Sonex、Silver Horse（Caldero 28、Degda 20/24、ミルクパン、Kadai 26）、Chef Brand（24 cm ミルクパン）、IKM、Tiger White、A-Cook、Dolphin、JK Vallabhdas などを食品への鉛溶出リスクで公表しました。鉛に安全なばく露量は存在しないため（乳幼児・妊婦は特に高リスク）、対象鍋は直ちに使用中止・譲渡せず安全に廃棄し、304/316L ステンレスまたはホウケイ酸ガラスへ切り替えてください。',
      table: [
        {
          aspect: '鉛（Pb）溶出リスク',
          item1Value: '高：警告対象の再生合金等で FDA 2025–2026 リコール続出',
          item2Value: '想定ゼロ：認証済みオーステナイト系 18/8 (304) / 316L 鋼',
        },
        {
          aspect: 'アルミ溶出（EFSA TWI: 1 mg/kg 体重/週）',
          item1Value: '高：トマト・タマリンド・塩分煮込みで急増',
          item2Value: '極小：不動態皮膜 Cr₂O₃ が基材金属を封止',
        },
        {
          aspect: 'トレーサビリティと検査証明',
          item1Value: '適合宣言・鋼種刻印・リコール窓口がない例が多い',
          item2Value: 'FDA・NSF/ANSI 51・EDQM 第 2 版 (2024) CM/Res(2020)9 準拠',
        },
        {
          aspect: '酸性煮込み・保存',
          item1Value: '危険：軟質アルミの腐食と金属溶出を加速',
          item2Value: '安全：ミルク・チャイ・ソース可（急速冷却し長期塩蔵は回避）',
        },
        {
          aspect: 'リコール該当時の対応',
          item1Value: '即使用中止・安全廃棄（FDA は譲渡・寄付を厳禁）',
          item2Value: '食洗機対応・高耐久で日常使用中に再不動態化',
        },
      ],
      item1Pros: [
        '地域商店での購入価格が安く軽量。',
        '無垢アルミの熱伝導率が高くガス火で素早く沸く。',
        'caldero や kadai、ミルクパンなど伝統的形状に馴染みやすい。',
      ],
      item2Pros: [
        '認証メーカー品なら不純な再生スクラップ由来の鉛リスクを排除。',
        'Cr₂O₃ 不動態皮膜がトマト・柑橘・酢・タマリンド・乳製品に耐性。',
        '食洗機可・頑丈で、430 底仕様なら IH 調理器にも対応。',
        '鋼種表示（18/8、304、316L）と保証窓口が明確。',
      ],
      useCases: [
        '牛乳の沸騰、離乳食、チャイ、酸性カレー・ソースには認証 304/316L ステンレスまたはホウケイ酸ガラスを厳選。',
        '古い無銘または Hindalium/Indalium 製の輸入ミルクパン・caldero・degda・kadai は FDA 鉛警告リストと必ず照合。',
        'リコール対象鍋を日常的に使っていた家庭（特に子ども・妊婦）は医療機関へ血中鉛検査を相談。',
      ],
      safetyNotes: [
        'FDA 警告は Sonex、Silver Horse、Chef Brand（24 cm）、IKM、Tiger White、A-Cook、Dolphin、JK Vallabhdas を明示しています。',
        '鉛溶出鍋を寄付・転売・ペット用や園芸用に流用せず、他者が使えないよう確実に廃棄してください。',
        '重度のニッケルアレルギーがある方は無ニッケル 18/0 フェライト鋼・ホウケイ酸ガラス・ホーロー鋳鉄を選択。',
      ],
      faqs: [
        {
          question: 'なぜ FDA は Hindalium や輸入アルミ製ミルクパンに警告を出したのですか？',
          answer: '検査で複数の輸入アルミ・真鍮・Hindalium/Indalium 合金鍋（ミルクパン、caldero、degda、kadai）から調理・保存中に高濃度の鉛が溶出することが判明したためです。不純な再生原料混入が疑われています。',
        },
        {
          question: '市販の鉛検査綿棒キットでアルミ鍋を正確に判定できますか？',
          answer: '塗装面向けの簡易綿棒は加熱時の金属合金では偽陰性が起きやすく信頼できません。FDA 警告ブランドや無銘 Hindalium 品は試験に頼らず廃棄が推奨されます。',
        },
        {
          question: '最も安全で手頃な代替品は？',
          answer: 'アルミ芯を完全にステンレスで封止した認証 18/8 (304) または 316L 片手鍋（均一加熱かつ金属露出なし）、もしくは Type 3.3 ホウケイ酸ガラス鍋です。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '未認証輸入アルミ / Hindalium 合金 vs. 認証 18/8 (304) ステンレス',
          threshold: 'FDA 鉛: 安全閾値なし | EFSA アルミ TWI: 1 mg/kg/週 | EDQM 2024 Ni: 0.14 mg/kg',
          details: '封止型 304 ステンレスが再生スクラップの鉛溶出を遮断し、酸性の牛乳・トマト煮込みにも耐える。',
        },
        safetyStandard: {
          organization: 'US FDA / EDQM / CoE',
          standard: '米国 FDA 2025–2026 輸入鍋鉛警告 & EDQM 第 2 版 (2024) CM/Res(2020)9',
          citation: 'Sonex、Silver Horse、Chef Brand、IKM、Tiger White、A-Cook、Dolphin、JK Vallabhdas 関連警告・リコール。',
        },
        applianceSpecs: {
          parameter: 'リコール鍋廃棄・交換プロトコル',
          guideline: '該当アルミ/Hindalium 鍋を即停止し安全廃棄（寄付厳禁）、認証 304/316L ステンレスまたはホウケイ酸ガラスへ交換。',
        },
      },
      relatedComparisons: [
        '304-stainless-vs-aluminum-serving-utensils',
        'hard-anodized-vs-bare-aluminum-cookware',
        'multi-ply-stainless-steel-vs-coated-aluminum-cookware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      ],
    },
    {
      slug: 'lump-charcoal-vs-charcoal-briquettes-pah-safety',
      category: 'cooking-method',
      item1: '純広葉樹・塊炭（ランプチャコール）',
      item2: '一般成形チャコールブリケット（バインダー配合）',
      winner: 'item1',
      verdict:
        '燃焼のクリーンさ、合成バインダー不使用、粒子結合型 PAHs 排出低減の面で、認証済みの純広葉樹ランプチャコールが一般ブリケットを上回ります。EN 1860-2 基準（固定炭素 ≥75%、灰分 ≤8%、水分 ≤8%、着火助剤ゼロ）に適合します。一方ブリケットには結着材・鉱物充填材が含まれ、低品質品では石炭や樹脂不純物が混じり Σ16PAH・灰分（最大 18%）・CO を増やします。ただし食材上のベンゾ[a]ピレン最大の要因は、どの炭でも高温炭へ脂が滴下することです。二ゾーン間接火＋油受け皿を使い、着火剤入りブリケットは避けてください。',
      table: [
        {
          aspect: 'EN 1860-2 固定炭素・灰分基準',
          item1Value: '固定炭素 ≥75% · 灰分 ≤8%（乾量基準） · 総水分 ≤8%',
          item2Value: '固定炭素 ≥60% · 灰分 ≤18%（乾量基準） · 鉱物充填材が多い',
        },
        {
          aspect: '結着材・不純物リスク',
          item1Value: '100% 純炭化広葉樹（廃材なし認証）；バインダーゼロ',
          item2Value: 'デンプン/粘土/ピッチ等が必要；安価品は石炭・コークス・樹脂混入例あり',
        },
        {
          aspect: 'Σ16PAH と煙粒子負荷',
          item1Value: '白灰が回り切った後は粒子結合型 PAHs が低め',
          item2Value: '特に着火初期に微粒子・揮発性 PAHs 排出が多い傾向',
        },
        {
          aspect: '燃焼プロファイル',
          item1Value: '着火速く高温で焼き付けに好適。形状不揃いで火持ち短め',
          item2Value: '長時間均一発熱で低温間接燻製向き（着火剤浸漬品は回避）',
        },
        {
          aspect: '着火剤リスク',
          item1Value: 'チムニースターター＋無漂白紙/天然着火剤（石油系 VOC ゼロ）',
          item2Value: '石油蒸留物を染み込ませた即着火ブリケットの直火調理は厳禁',
        },
      ],
      item1Pros: [
        '純広葉樹のみを炭化しており、デンプン・石炭粉・硝酸塩等の添加物ゼロ。',
        '低灰分（EN 1860-2 ≤8%）で通気性が良く、灰の舞い上がりを抑制。',
        '着火剤不要でスターターから迅速に強火化。',
        '高固定炭素（≥75%）で比較的クリーンな燃焼。',
      ],
      item2Pros: [
        '均一な形状で長時間の間接 BBQ 温度を安定維持しやすい。',
        '入手しやすく、業務用塊炭より単価を抑えやすい。',
        '食品由来デンプンのみの天然ブリケットは中間的なクリーン選択肢。',
      ],
      useCases: [
        '直火で素早く焼き付けたい時は EN 1860-2 / FSC 認証 100% 広葉樹塊炭を選択。',
        '長時間の間接スモークでブリケットを使うなら、石炭粉・化学添加物ゼロの天然品に限定。',
        '二ゾーン配置とドリップパンで脂受けを行い、炭が白灰色に落ち着いてから調理開始。',
      ],
      safetyNotes: [
        '屋内・車庫・密閉タープ下での炭火使用は厳禁：無色無臭の致死性一酸化炭素（CO）が発生します。',
        '石油系着火液や即着火炭は不完全燃焼で揮発性炭化水素を食材に移します。',
        'PubMed の岩石学的検査では安価な無認証炭に塗装廃材やプラスチック混入も報告されています。EN 1860-2 準拠品を選んでください。',
      ],
      faqs: [
        {
          question: 'ブリケットは塊炭より PAHs を多く出しますか？',
          answer: 'PubMed 掲載の燃焼・吸入リスク比較研究では、一般のバインダー配合ブリケット（特に石炭粉・鉱物・樹脂を含む廉価品）の方が純広葉樹塊炭より微粒子や Σ16PAH が高くなる傾向が報告されています。',
        },
        {
          question: 'EN 1860-2 が求める安全基準は？',
          answer: '塊炭は固定炭素 ≥75%・灰分 ≤8%、ブリケットは固定炭素 ≥60%・灰分 ≤18%、水分 ≤8% を基準とし、有害添加剤・プラスチック・接着剤等の混入を岩石顕微鏡検査で排除します。',
        },
        {
          question: '焼き肉のベンゾ[a]ピレン最大の発生源は何ですか？',
          answer: '燃料純度に加え、最も大きく BaP を跳ね上げるのは肉脂が熾火へ直接滴下して上がる熱分解の煙です。二ゾーン間接火と油受け皿が最も有効です。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '認証広葉樹塊炭 vs. バインダー配合ブリケット',
          threshold: 'EN 1860-2: 塊炭 ≥75% C / ≤8% 灰分 | ブリケット ≥60% C / ≤18% 灰分 | EU BaP ≤5.0 µg/kg',
          details: '純木炭は石炭・樹脂不純物を回避。炭火上の脂熱分解が表面 BaP/PAH4 の主因。',
        },
        safetyStandard: {
          organization: 'CEN / EU / PubMed 文献',
          standard: 'EN 1860-2:2023 および EU 規則 2023/915（BaP 5.0 / PAH4 30.0 µg/kg）',
          citation: 'EN 1860-2 純度規格と PubMed の Σ16PAH 吸入・不純物比較研究を統合。',
        },
        applianceSpecs: {
          parameter: '低 PAHs 屋外炭火プロトコル',
          guideline: '認証塊炭をチムニーで着火（着火液ゼロ）、白灰後に油受け付き二ゾーン間接焼き、厳格に屋外専用。',
        },
      },
      relatedComparisons: [
        'propane-gas-grill-vs-charcoal-grill',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
        'bristle-free-helix-grill-brush-vs-nylon-grill-brush',
      ],
      relatedItems: [
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/commercial-charbroiler-pah-modeler/',
      ],
    },
  ],
};

function run() {
  const files = {
    en: 'src/data/comparisons.json',
    es: 'src/data/comparisons.es.json',
    pt: 'src/data/comparisons.pt.json',
    'zh-cn': 'src/data/comparisons.zh-cn.json',
    ja: 'src/data/comparisons.ja.json',
  };

  for (const [locale, relPath] of Object.entries(files)) {
    const absPath = path.join(ROOT, relPath);
    const existing = JSON.parse(fs.readFileSync(absPath, 'utf8'));
    const filtered = existing.filter((c) => !wave123Slugs.includes(c.slug));
    const additions = DATA_BY_LOCALE[locale];
    const updated = [...filtered, ...additions];
    fs.writeFileSync(absPath, JSON.stringify(updated, null, 2) + '\n', 'utf8');
    console.log(`[${locale}] Updated ${relPath}: ${existing.length} -> ${updated.length}`);
  }

  // Update src/data/specs/compare.cjs canonically
  const specsPath = path.join(ROOT, 'src/data/specs/compare.cjs');
  const currentSpecs = require(specsPath);
  const specAdditions = {};
  for (const entry of DATA_BY_LOCALE.en) {
    specAdditions[entry.slug] = entry.technicalSpecs;
  }

  let specsContent = fs.readFileSync(specsPath, 'utf8');
  const missingKeys = wave123Slugs.filter((slug) => !Object.prototype.hasOwnProperty.call(currentSpecs, slug));

  if (missingKeys.length > 0) {
    const closeIdx = specsContent.lastIndexOf('};');
    if (closeIdx === -1) {
      throw new Error('Could not locate closing }; in src/data/specs/compare.cjs');
    }
    const block = missingKeys
      .map((slug) => {
        const pretty = JSON.stringify(specAdditions[slug], null, 4)
          .split('\n')
          .map((line, i) => (i === 0 ? line : '  ' + line))
          .join('\n');
        return `  "${slug}": ${pretty}`;
      })
      .join(',\n');

    const prefix = specsContent.slice(0, closeIdx).trimEnd();
    const needsComma = !prefix.endsWith(',');
    specsContent = `${prefix}${needsComma ? ',' : ''}\n${block}\n};\n`;
    fs.writeFileSync(specsPath, specsContent, 'utf8');
    console.log(`[compare.cjs] Added ${missingKeys.length} canonical technicalSpecs entries.`);
  } else {
    console.log('[compare.cjs] All 5 Wave 123 technicalSpecs entries already present.');
  }
}

if (require.main === module) {
  run();
}

module.exports = { wave123Slugs, DATA_BY_LOCALE };
