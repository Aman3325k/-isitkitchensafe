#!/usr/bin/env node
'use strict';

/**
 * Wave 129 (TOOL-CONSUMER-156):
 * Adds 5 peer-reviewed & regulatory-grounded comparisons across all 5 languages
 * (333 -> 338 comparisons, +25 localized pages -> 13,212 total pages)
 * and appends canonical technicalSpecs to src/data/specs/compare.cjs.
 *
 * Idempotent: re-running replaces matching Wave 129 slugs cleanly without duplicates.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave129Slugs = [
  'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
  'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle',
  'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle',
  'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle',
  'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
];

const SHARED_LINKS = {
  'catalytic-conveyor-broiler-vs-traditional-chain-broiler': {
    relatedComparisons: [
      'esp-ventless-hood-vs-catalytic-ventless-hood',
      'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
      'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
    ],
    relatedItems: [
      '/tools/commercial-conveyor-broiler-catalytic-modeler/',
      '/tools/range-hood-extraction-efficiency-modeler/',
      '/tools/commercial-charbroiler-pah-modeler/',
    ],
  },
  'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle': {
    relatedComparisons: [
      'borosilicate-glass-vs-polypropylene-baby-bottle',
      'platinum-silicone-vs-natural-latex-baby-bottle-nipples',
      'bottle-warmer-water-bath-vs-microwave-baby-bottle',
      'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
    ],
    relatedItems: [
      '/tools/product-recalls-scanner/',
      '/tools/baby-bottle-safety-checker/',
      '/tools/kitchen-plastic-leaching-checker/',
    ],
  },
  'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle': {
    relatedComparisons: [
      'borosilicate-glass-vs-stainless-steel-water-bottle',
      'lined-aluminum-water-bottle-vs-unlined-304-stainless-bottle',
      'glass-vs-tritan-water-bottle',
      'insulated-304-stainless-tumbler-vs-led-battery-plastic-tumbler',
    ],
    relatedItems: [
      '/tools/product-recalls-scanner/',
      '/tools/thermal-shock-simulator/',
      '/tools/stainless-steel-heavy-metal-leaching-modeler/',
    ],
  },
  'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle': {
    relatedComparisons: [
      'borosilicate-glass-vs-polypropylene-baby-bottle',
      'platinum-silicone-vs-natural-latex-baby-bottle-nipples',
      'bottle-warmer-water-bath-vs-microwave-baby-bottle',
      'glass-vs-stainless-steel-food-storage',
    ],
    relatedItems: [
      '/tools/baby-bottle-safety-checker/',
      '/tools/kitchen-plastic-leaching-checker/',
      '/tools/plasticizer-microplastic-burden-estimator/',
    ],
  },
  'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate': {
    relatedComparisons: [
      'ceramic-nonstick-vs-teflon-ptfe-pans',
      'scratched-ptfe-nonstick-vs-intact-ceramic-skillet',
      'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
      'hard-anodized-vs-bare-aluminum-cookware',
    ],
    relatedItems: [
      '/tools/cookware-oven-temp-lookup/',
      '/tools/air-fryer-teflon-fluoropolymer-modeler/',
      '/tools/pan-scratch-inspector/',
    ],
  },
};

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      category: 'appliance-safety',
      item1: 'Catalytic Conveyor Broiler (Pt/Pd Honeycomb)',
      item2: 'Traditional Unfiltered Chain Charbroiler',
      winner: 'depends',
      verdict:
        'A commercial conveyor broiler fitted with a platinum/palladium (Pt/Pd) gamma-alumina catalytic converter slashes visible grease smoke by 92%–98% through flameless oxidation at 315°C–538°C, helping urban kitchens meet EPA Method 5G and SCAQMD Rule 1138 particulate limits. However, catalytic monoliths demand strict maintenance: skipping the daily 20-minute empty-conveyor thermal burnout causes carbon soot and mineral ash to occlude 1.5 mm channels, driving static backpressure above 0.18 in. w.g. (choking Venturi gas burners, triggering UL 197 / NFPA 96 Sec 8.2 interlocks, and spiking CO past OSHA 50 / NIOSH 35 / ACGIH 25 ppm limits and acrolein past 0.10 ppm). Traditional unfiltered chain charbroilers avoid catalyst sintering (>800°C) and flue-choking risks entirely, but discharge raw triglyceride aerosols (~39.5 MJ/kg fuel load) straight into exhaust ducts, requiring full NFPA 96 Type I grease-extraction hoods, UL 300 suppression, and more frequent duct scraping.',
      table: [
        {
          aspect: 'Smoke & Grease Abatement',
          item1Value: '100–250 CPSI Pt/Pd honeycomb (25–45 g/ft³) oxidizes triglycerides & CO at 315°C–538°C (92%–98% smoke drop)',
          item2Value: 'Zero catalytic oxidation; raw smoke, grease vapor & acrolein exit straight to Type I hood baffle filters',
        },
        {
          aspect: 'Air Emissions & Fire Codes',
          item1Value: 'Built for EPA Method 5G & SCAQMD Rule 1138; NFPA 96 Sec 8.2 interlock + Sec 10.2 Ansul R-102 nozzle required',
          item2Value: 'Full NFPA 96 Type I grease duct, UL 1046 baffles & UL 300 suppression mandatory; may fail local urban PM rules',
        },
        {
          aspect: 'Backpressure & Burner Choking',
          item1Value: 'Soot fouling spikes ΔP from 0.04 to >0.18–0.45 in. w.g.; starves Venturi burners & flips blue flames yellow',
          item2Value: 'Open flue path eliminates catalytic monolith occlusion and Venturi backpressure stalling',
        },
        {
          aspect: 'CO & Acrolein Exposure Risk',
          item1Value: 'Low when clean; spikes rapidly when choked (>OSHA 50 / NIOSH 35 / ACGIH 25 ppm CO; >0.10 ppm acrolein)',
          item2Value: 'Continuous raw acrolein and grease plume requires aggressive Type I hood capture velocity & makeup air',
        },
        {
          aspect: 'Thermal Damage / Autoignition',
          item1Value: 'Grease autoignites at 315°C–370°C inside housing; runaway fires >800°C permanently sinter Pt/Pd washcoat',
          item2Value: 'No catalyst core to sinter, but duct grease accumulation elevates flash-fire hazard if degreasing lapses',
        },
        {
          aspect: 'Daily & Quarterly Maintenance',
          item1Value: 'Daily 20-min empty-conveyor thermal burnout + quarterly ultrasonic alkaline bath cleaning',
          item2Value: 'No burnout cycle; relies on nightly grease-tray emptying, baffle soaking & strict duct cleanings',
        },
      ],
      item1Pros: [
        'Cuts visible smoke and grease odor by 92%–98% for strict urban zoning and SCAQMD Rule 1138 compliance.',
        'Reduces downstream grease buildup inside Type I exhaust ducts when burned out daily.',
        'Destroys volatile organic compounds and acrolein before release into exterior air streams.',
      ],
      item2Pros: [
        'Zero risk of catalytic honeycomb clogging, Venturi flame-choking backpressure, or >800°C sintering damage.',
        'Lower capital cost and simpler daily shut-down without mandatory 20-minute thermal burnout cycles.',
        'Avoids quarterly ultrasonic bath downtime and expensive Pt/Pd cartridge replacements.',
      ],
      useCases: [
        'High-volume burger chains near apartments or strict municipal air-quality zones: catalytic conveyor broiler with logged daily burnouts.',
        'Remote highway kitchens or legacy ducted steakhouses without tight PM caps: traditional chain broiler under an oversized Type I hood.',
        'Any catalytic installation showing yellow lazy flames, whistling flues, or ΔP above 0.18 in. w.g.: lock out gas and service the core immediately.',
      ],
      safetyNotes: [
        'Never skip the daily 20-minute empty-conveyor burnout on a catalytic broiler—mineral ash and soot rapidly choke gas burners.',
        'Maintain functioning differential pressure switches, Ansul R-102 wet-chemical nozzles (NFPA 96 Sec 10.2), and CO alarms near crew stations.',
        'Catalytic conveyors are NOT ventless loopholes for gas combustion; full NFPA 96 exhaust venting and makeup air remain mandatory.',
      ],
      faqs: [
        {
          question: 'Can a catalytic conveyor broiler run without an exhaust hood?',
          answer: 'No. Gas-fired catalytic conveyor broilers still generate combustion gases (CO, NO2, heat) and can suffer grease ignition or soot fouling. They require compliant NFPA 96 exhaust ventilation, interlocked makeup air, and UL 300/Ansul R-102 fire suppression.',
        },
        {
          question: 'What causes a catalytic broiler converter to fail early?',
          answer: 'Two main causes destroy Pt/Pd monoliths: skipping daily thermal burnouts (which permanently clogs 1.5 mm channels with mineral ash and carbon soot past 0.18 in. w.g.) and severe grease flare-ups above 800°C that sinter the gamma-alumina washcoat.',
        },
        {
          question: 'Why does static pressure above 0.18 in. w.g. create a CO hazard?',
          answer: 'As porous channels occlude, Darcy-Weisbach pressure drop rises sharply and restricts natural draft around Venturi gas burners. Starved of primary air, combustion turns incomplete—flipping crisp blue flames yellow and driving CO and acrolein sharply upward.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Pt/Pd Gamma-Alumina Catalyst vs. Unfiltered Chain Flue',
          threshold: 'Active: 315°C–538°C | Sintering: >800°C | Choke Limit: >0.18 in. w.g. ΔP',
          details: '100–250 CPSI monoliths oxidize 92%–98% of smoke when clean; soot occlusion stalls Venturi burners and raises CO above OSHA 50 / NIOSH 35 / ACGIH 25 ppm.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / EPA / SCAQMD / OSHA',
          standard: 'NFPA 96 Sec 8.2 & 10.2, UL 197, EPA Method 5G, SCAQMD Rule 1138 & OSHA CO PEL',
          citation: 'Governs grease-laden exhaust abatement, differential pressure interlocks, Ansul R-102 fire suppression, and kitchen worker CO/acrolein limits (0.10 ppm).',
        },
        applianceSpecs: {
          parameter: 'Conveyor Broiler Preventive Maintenance Schedule',
          guideline: 'Run a 20-minute empty-conveyor thermal burnout daily, log differential pressure readings, and perform quarterly ultrasonic alkaline catalyst cleaning.',
        },
      },
      ...SHARED_LINKS['catalytic-conveyor-broiler-vs-traditional-chain-broiler'],
    },
    {
      slug: 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle',
      category: 'container-material',
      item1: 'Silicone-Pouch Baby Bottle (Rigid Plastic Shell)',
      item2: 'Single-Piece Plastic (PP) Baby Bottle',
      winner: 'depends',
      verdict:
        'Silicone-pouch baby bottles isolate warm infant milk inside a collapsible, food-grade platinum-cured liquid silicone rubber (LSR) inner bladder regulated under FDA 21 CFR 177.2600—preventing direct liquid contact with rigid polypropylene (PP) walls that shed up to 16.2 million microplastic particles per liter during 70°C–95°C sterilization and prep (Li et al., 2020, Nature Food). Yet hybrid pouch bottles introduce a secondary outer-shell risk highlighted by CPSC Recall #26-530 (June 4, 2026: ~40,000 TOMY International Boon NURSH 8 oz Pink Tie Dye 3-packs, Model B11654, UPC 669028116546), where bubbling and peeling exterior film created an infant choking hazard. Single-piece clear PP bottles eliminate painted multi-layer shell delamination and allow quick volume checks, but expose milk directly to thermal polymer shedding unless rinsed cooled in non-plastic vessels.',
      table: [
        {
          aspect: 'Milk-Contact Surface',
          item1Value: 'Platinum-cured LSR silicone pouch (FDA 21 CFR 177.2600 extractables compliance); no rigid PP wall contact',
          item2Value: 'Polypropylene (PP #5); direct thermal contact with hot water/milk',
        },
        {
          aspect: 'Microplastic Shedding (70°C–95°C)',
          item1Value: 'Dramatically lowers PP microplastic contact by sealing formula inside inert silicone liner',
          item2Value: 'Li et al. (2020, Nature Food) measured up to 16.2 million PP particles/L during boiling/hot prep',
        },
        {
          aspect: 'Exterior Coating & Choking Risk',
          item1Value: 'CPSC Recall #26-530 (Boon NURSH B11654): decorated Pink Tie Dye outer shell bubbled & peeled',
          item2Value: 'Monolithic unpainted PP reduces peeling-film risk; printed oz markings still need inspection',
        },
        {
          aspect: 'Anti-Colic Air Handling',
          item1Value: 'Collapsible pouch naturally flattens as baby feeds to reduce swallowed air bubbles',
          item2Value: 'Requires multi-piece plastic vent tubes or valve inserts (harder to dry & inspect)',
        },
        {
          aspect: 'Visual Fill & Residue Inspection',
          item1Value: 'Outer shell partially obscures pouch seams; must disassemble shell & liner for every wash',
          item2Value: 'Fully translucent body makes exact ounce reading and formula film checks effortless',
        },
        {
          aspect: 'Regulatory Small-Parts Context',
          item1Value: 'Peeled coating/shell flakes must never enter infant reach (16 CFR 1501 cylinder benchmark)',
          item2Value: 'Standard feeding bottles carry 16 CFR § 1501.3 exemption, yet cracked caps/valves pose choking risks',
        },
      ],
      item1Pros: [
        'Keeps heated formula away from rigid polypropylene walls, reducing hot-water microplastic exposure.',
        'Naturally collapses during feeding to cut gas/air intake without narrow straw vents.',
        'Undecorated medical/food-grade LSR silicone pouches handle repeated boiling and steam sterilization.',
      ],
      item2Pros: [
        'One-piece translucent construction removes nested outer shells and minimizes parts to wash.',
        'Zero risk of decorative exterior wrap delamination like the recalled Boon NURSH Pink Tie Dye shell.',
        'Lightweight, inexpensive, and widely compatible with bottle warmers and breast pumps.',
      ],
      useCases: [
        'Parents who want collapsible anti-colic feeding without milk touching PP: choose undecorated solid-color silicone-pouch bottles and verify Model/UPC against CPSC Recall #26-530.',
        'Daycare or travel setups needing fast inspection and zero trapped rinse water: single-piece clear bottles (or better, PPSU/glass) mixed in steel/glass first.',
        'Anyone owning TOMY Boon NURSH 8 oz Pink Tie Dye 3-packs (B11654, UPC 669028116546): stop using immediately and claim the $22 credit/replacement.',
      ],
      safetyNotes: [
        'Inspect all decorated plastic outer shells after every dishwasher or steam cycle; discard any bottle showing bubbling, cracking, or peeling film.',
        'Under Li et al. (2020) guidance, sterilize PP components thoroughly but rinse 3 times with cooled boiled water from a glass or stainless vessel before pouring formula.',
        'Check detachable caps, collars, and silicone pouches for bite tears that could detach pieces small enough to fit inside a 16 CFR 1501 small-parts cylinder.',
      ],
      faqs: [
        {
          question: 'Which Boon NURSH baby bottles were recalled under CPSC #26-530?',
          answer: 'CPSC Recall #26-530 (June 4, 2026) covers about 40,000 TOMY International Boon NURSH 8 oz Reusable Baby Bottles sold in 3-packs with the Pink Tie Dye outer shell (Model B11654, UPC 669028116546) sold at Walmart from November 2025 to May 2026. Solid-color shells are not part of that specific recall.',
        },
        {
          question: 'Do silicone-pouch baby bottles stop microplastics completely?',
          answer: 'They prevent heated formula from contacting the rigid polypropylene bottle wall, which avoids the main PP shedding surface measured in Nature Food (2020). However, any plastic collar, screw ring, or degraded nipple exposed to boiling water should still be cooled and rinsed carefully.',
        },
        {
          question: 'Is platinum-cured silicone safe to boil for baby bottles?',
          answer: 'Yes, when compliant with FDA 21 CFR 177.2600 (or German LFGB). Platinum-cured liquid silicone rubber is formulated for repeated boiling and steam sterilization without peroxide curing byproducts, though torn or sticky pouches must always be replaced.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Platinum-Cured LSR Pouch vs. Single-Wall Polypropylene (PP #5)',
          threshold: 'PP Shedding: up to 16.2M particles/L (70°C–95°C) | LSR: FDA 21 CFR 177.2600',
          details: 'Silicone liners isolate milk from rigid PP walls; decorated plastic outer shells risk bubbling/peeling film hazards (CPSC #26-530).',
        },
        safetyStandard: {
          organization: 'FDA / CPSC / Nature Food',
          standard: 'FDA 21 CFR 177.2600, CPSC Recall #26-530 (June 4, 2026) & 16 CFR Part 1501',
          citation: 'Regulates repeated-use food-contact silicone extractables, exterior shell peeling choking alerts (B11654), and infant small-parts hazard screening.',
        },
        applianceSpecs: {
          parameter: 'Safe Baby Bottle Prep & Inspection Protocol',
          guideline: 'Mix formula in glass/steel before cooling and transferring; inspect shells after every wash and retire bubbling, peeling, or torn parts immediately.',
        },
      },
      ...SHARED_LINKS['silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle'],
    },
    {
      slug: 'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'Glass-Lined Stainless-Steel Insulated Bottle',
      item2: 'Unlined 304 Stainless-Steel Vacuum Bottle',
      winner: 'item2',
      verdict:
        'For everyday carry, travel, and active hydration, an unlined 18/8 (304) stainless-steel vacuum bottle is decisively safer than a stainless bottle hiding a fragile glass inner liner. As documented in CPSC Recall #26-475 (May 7, 2026: ~800 Analemma 24 oz black/white glass-lined stainless-steel bottles, 20 breakage reports including 1 oral injury), an opaque metal sleeve completely conceals hairline glass cracks, thermal-shock fractures, and floating shards—turning an ordinary drop or cap torque into an invisible oral laceration and ingestion hazard. Transparent bare borosilicate glass lets you spot cracks instantly, whereas unlined 304/316L stainless steel eliminates shatter risk entirely while maintaining zero plastic contact and long-duration insulation (keeping nickel leaching well below CoE CM/Res(2020)9 limits for neutral water).',
      table: [
        {
          aspect: 'Internal Shatter & Ingestion Risk',
          item1Value: 'HIGH hidden hazard: CPSC #26-475 logged 20 glass-liner breaks & 1 oral injury inside opaque steel',
          item2Value: 'ZERO glass shatter or shard ingestion risk under drops, backpack impacts, or ice cubes',
        },
        {
          aspect: 'Crack Visibility Before Sipping',
          item1Value: 'Opaque outer steel wall masks spiderweb cracks and chipped necks until shards enter mouth',
          item2Value: 'Monolithic steel cannot crack like glass; dents are immediately visible on the exterior',
        },
        {
          aspect: 'Thermal Shock Tolerance',
          item1Value: 'Differential expansion between glass liner, gaskets & metal housing triggers sudden fracture',
          item2Value: 'Stainless steel handles rapid shifts from ice water to boiling tea with zero thermal-shock break',
        },
        {
          aspect: 'Flavor Neutrality & Metal Contact',
          item1Value: 'Glass contact gives zero metallic taste for acidic juices, coffee, or infused drinks',
          item2Value: '304 (18/8) is neutral for water; acidic/salty liquids left all day can leave slight metallic notes (Ni SRL: 0.14 mg/kg)',
        },
        {
          aspect: 'Weight & Drop Durability',
          item1Value: 'Heavy double-material build; a single hard drop onto tile/concrete can break the inner core',
          item2Value: 'Lighter, impact-tough welded vacuum wall ideal for commuting, hiking & kids’ bags',
        },
        {
          aspect: 'Recall & Repair Friction',
          item1Value: 'Analemma 24 oz recalled (~$250 retail); required refund or stainless-mesh retrofit kit',
          item2Value: 'Proven mass-market geometry; main maintenance is washing silicone cap gaskets & avoiding dents',
        },
      ],
      item1Pros: [
        'Chemically inert glass interior prevents metallic off-flavors with lemon water, coffee, or herbal infusions.',
        'Zero direct metal-ion leaching even for prolonged acidic beverage storage.',
        'Attractive exterior steel protection against minor desk bumps (though not hard drops).',
      ],
      item2Pros: [
        'Completely shatterproof—eliminates hidden glass-shard laceration and ingestion injuries.',
        'Resists thermal shock from boiling tea to ice-cold water without internal stress cracks.',
        'Lighter, simpler to sanitize, and far less likely to fail invisibly after a routine drop.',
      ],
      useCases: [
        'Commuting, gym bags, hiking, and children’s lunches: always pick an unlined 304/316L stainless-steel vacuum bottle.',
        'Desk-only acidic coffee or citrus water when glass purity is wanted: use a TRANSPARENT sleeved borosilicate bottle (never opaque steel) so cracks stay visible.',
        'Owners of Analemma 24 oz black/white glass-lined bottles (Nov 2025–Feb 2026): stop drinking immediately and request the recall refund or stainless-mesh kit.',
      ],
      safetyNotes: [
        'Never keep using a dropped insulated bottle with a glass inner liner—even if the outside looks intact or rattles only faintly.',
        'If a glass-lined bottle breaks, dump all contents immediately and never strain the liquid through a cloth hoping to drink it safely.',
        'For unlined 304 stainless steel, avoid storing highly acidic vinegar/citrus broths overnight if you are nickel-sensitive; use 316L or transparent glass instead.',
      ],
      faqs: [
        {
          question: 'Why was the Analemma 24 oz water bottle recalled (CPSC #26-475)?',
          answer: 'Issued May 7, 2026, CPSC Recall #26-475 covers ~800 Analemma 24 oz black and white stainless-steel bottles with an inner glass liner sold Nov 2025–Feb 2026 (~$250). Twenty breakage reports—including one oral injury—showed the concealed glass liner could shatter and pose ingestion/laceration hazards.',
        },
        {
          question: 'Is a glass-lined bottle safer than a stainless steel bottle for pure water?',
          answer: 'No for everyday handling. While glass is inert chemically, hiding it inside opaque steel removes your ability to detect cracks before drinking. Unlined food-grade 304/316L stainless steel is safe for potable water and removes glass-shard risk completely.',
        },
        {
          question: 'How can I tell if my insulated bottle has a broken glass liner?',
          answer: 'Stop pouring from it, shine a bright flashlight straight into the empty dry mouth opening to inspect seams and bottom glass, and listen gently for crunching/rattling grains. If you suspect any chip or hear rattling, retire the bottle immediately.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Concealed Glass Liner vs. Monolithic 304 (18/8) Stainless Steel',
          threshold: 'CPSC #26-475: 20 breaks, 1 oral injury | CoE CM/Res(2020)9 Ni SRL: 0.14 mg/kg',
          details: 'Opaque stainless sleeves hide inner glass fractures from drops or lid torque; unlined 304/316L steel eliminates shatter and ingestion hazards.',
        },
        safetyStandard: {
          organization: 'CPSC / CoE EDQM',
          standard: 'CPSC Recall #26-475 (May 7, 2026) & CoE CM/Res(2020)9 (2nd Ed. 2024)',
          citation: 'Documents hidden glass-liner laceration recalls (~800 Analemma 24 oz bottles) and metal food-contact specific release limits.',
        },
        applianceSpecs: {
          parameter: 'Hidden-Breakage Prevention Rule',
          guideline: 'Prefer unlined 304/316L steel for travel; if choosing glass, always select transparent borosilicate so hairline cracks are immediately visible.',
        },
      },
      ...SHARED_LINKS['glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle'],
    },
    {
      slug: 'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle',
      category: 'container-material',
      item1: 'Solid 304 Stainless-Steel Baby Bottle',
      item2: 'PPSU (Polyphenylsulfone) Baby Bottle',
      winner: 'depends',
      verdict:
        'Both solid 304 stainless steel and medical-grade PPSU (polyphenylsulfone) outperform ordinary polypropylene (PP) baby bottles during high-heat sterilization—yet they solve different parenting priorities. Solid 304 stainless steel guarantees zero microplastics and zero polymer extractables under any water temperature, making it the strongest material barrier against particle shedding documented in PP bottles (up to 16.2 million particles/L, Li et al., 2020, Nature Food). However, steel is opaque (forcing internal fill-line checks) and conducts heat quickly—requiring wrist-drop temperature checks to avoid scalds. PPSU, regulated under FDA 21 CFR 177.1655, features an exceptionally high glass transition temperature (Tg ~220°C) engineered for 1,000+ steam autoclave cycles (121°C–134°C) while staying lightweight, shatterproof, and honey-amber translucent for effortless ounce reading.',
      table: [
        {
          aspect: 'Microplastic & Polymer Shedding',
          item1Value: 'ZERO microplastics or plastic oligomers under boiling, steam, or hot-formula mixing',
          item2Value: 'High-stability medical thermoplastic; vastly outperforms PP with minimal thermal degradation',
        },
        {
          aspect: 'Regulatory Framework',
          item1Value: 'Food-grade 304/316 stainless steel (CoE CM/Res(2020)9 metal release benchmark) + silicone nipple',
          item2Value: 'FDA 21 CFR 177.1655 (polysulfone resins extraction testing) + FDA 21 CFR 177.2600 silicone nipple',
        },
        {
          aspect: 'High-Heat Sterilization Limit',
          item1Value: 'Unlimited boiling & dishwasher sanitizing with zero warping, clouding, or aging',
          item2Value: 'Tg ~220°C; rated for 1,000+ steam/autoclave cycles (121°C–134°C) without warping',
        },
        {
          aspect: 'Transparency & Fill Measurement',
          item1Value: 'Opaque wall; harder to monitor exact remaining mL/oz or verify residue without opening',
          item2Value: 'Honey-amber translucent body lets parents read exact intake & spot leftover milk film instantly',
        },
        {
          aspect: 'Heat Conduction & Microwave Rule',
          item1Value: 'Never microwave; rapid heat transfer can feel very hot outside—always test milk on wrist',
          item2Value: 'Slower surface heat transfer; still never microwave infant bottles due to uneven hot spots',
        },
        {
          aspect: 'Service Life & Replacement',
          item1Value: 'Indestructible metal body lasts years; replace only nipples/gaskets on wear',
          item2Value: 'Recommended replacement roughly every 12 months (or sooner if scratched/cloudy)',
        },
      ],
      item1Pros: [
        '100% plastic-free bottle body—zero risk of microplastic or bisphenol/additive shedding under any heat.',
        'Indestructible, rust-resistant, and free of scratches that harbor milk residue over years of reuse.',
        'Transitions easily into stainless sippy/straw cups with interchangeable collars.',
      ],
      item2Pros: [
        'Amber-tinted clarity lets caregivers read exact ounces and verify cleanliness at a glance.',
        'FDA 21 CFR 177.1655 medical-grade Tg ~220°C withstands 1,000+ steam sterilization cycles.',
        'Ultra-lightweight and shatterproof for newborns learning self-holding and daycare transport.',
      ],
      useCases: [
        'Families prioritizing strictly zero plastic contact at every feed: solid 304/316L stainless steel paired with FDA 21 CFR 177.2600 platinum-cured silicone nipples.',
        'Preemies, newborns, or daycares requiring exact visible intake tracking and lightweight grip: PPSU baby bottles replaced annually.',
        'Regardless of bottle body, always confirm nipples, valves, and collars are intact platinum-cured silicone and never heat formula in a microwave.',
      ],
      safetyNotes: [
        'Never put stainless steel bottles in a microwave, and avoid microwaving PPSU bottles too—uneven steam pockets can scald an infant’s mouth.',
        'Test formula temperature on the inside of your wrist before feeding, especially with conductive single-wall stainless bottles.',
        'Replace any scratched, cracked, or tacky PPSU bottle or torn silicone nipple immediately to prevent biofilm traps or small-parts hazards.',
      ],
      faqs: [
        {
          question: 'Does PPSU shed microplastics like polypropylene (PP) baby bottles?',
          answer: 'Standard PP bottles shed up to 16.2 million particles/L in the 2020 Nature Food study when exposed to 70°C–95°C water. PPSU is a far harder, higher-Tg (~220°C) medical sulfone polymer engineered for repeated autoclave cycles under FDA 21 CFR 177.1655, though only steel and glass are strictly 100% microplastic-free.',
        },
        {
          question: 'How often should PPSU baby bottles be replaced?',
          answer: 'Most pediatric and manufacturer care guides recommend replacing PPSU bottles roughly every 12 months—or immediately if cloudy, deeply scratched from brushes, or cracked—whereas stainless steel bodies last indefinitely if nipples and seals are refreshed.',
        },
        {
          question: 'Is 304 stainless steel safe for warming breast milk or formula?',
          answer: 'Yes in a warm water bath, never in a microwave. Because single-wall stainless conducts heat quickly, swirl gently after warming and test a few drops on your inner wrist before feeding.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '304 Stainless Steel vs. PPSU (Polyphenylsulfone, Tg ~220°C)',
          threshold: 'Steam Autoclave: 121°C–134°C (1,000+ cycles) | PP Baseline: 16.2M particles/L',
          details: 'Stainless guarantees zero microplastic release; PPSU offers high-Tg autoclave durability with translucent ounce visibility.',
        },
        safetyStandard: {
          organization: 'FDA / Nature Food / CoE EDQM',
          standard: 'FDA 21 CFR 177.1655 (Polysulfone), FDA 21 CFR 177.2600 (Silicone) & Li et al. (2020)',
          citation: 'Covers extraction limits for repeated-use polysulfone food articles, platinum-cured silicone nipples, and heat-driven PP shedding context.',
        },
        applianceSpecs: {
          parameter: 'Safe Infant Bottle Warming & Hygiene Standard',
          guideline: 'Use warm water baths (never microwaves), wrist-test formula temp, inspect nipples for tears, and replace scratched PPSU bottles annually.',
        },
      },
      ...SHARED_LINKS['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle'],
    },
    {
      slug: 'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
      category: 'cooking-method',
      item1: 'PTFE-Coated Broiler / Grill Grate',
      item2: 'Bare 304 Stainless-Steel Broiler Grate',
      winner: 'item2',
      verdict:
        'For high-heat broilers, salamanders, and direct-flame grills, bare 304 stainless-steel grates decisively beat PTFE-coated grates or mesh mats. Although virgin PTFE is FDA-cleared under 21 CFR 177.1550 for repeated food contact within rated temperatures, its continuous-use ceiling stops around 260°C (500°F). Above 260°C–300°C onset decomposition accelerates, and past 350°C (662°F+) rapid pyrolysis releases fluorinated fumes capable of triggering polymer fume fever ("Teflon flu"—fever, chills, headache, chest tightness; acutely fatal to pet birds). Open flames, infrared ribbons, and electric broiler elements routinely exceed 500°C–800°C, giving bare 304 stainless steel a massive thermal safety margin with zero coating flaking, zero fluorinated outgassing, and effortless high-heat brush cleaning.',
      table: [
        {
          aspect: 'Safe Continuous Temperature',
          item1Value: '~260°C (500°F) max continuous use; degrades past 260°C–300°C',
          item2Value: 'Easily endures 500°C–800°C+ radiant broiler heat without polymer breakdown',
        },
        {
          aspect: 'Overheat Fume / Toxicity Risk',
          item1Value: 'Rapid pyrolysis ≥350°C (662°F) releases fluorinated gases → polymer fume fever; lethal to pet birds',
          item2Value: 'ZERO polymer off-gassing or fluorinated fume hazard at any residential/commercial broil temp',
        },
        {
          aspect: 'FDA / NSF Compliance Context',
          item1Value: 'FDA 21 CFR 177.1550 / NSF/ANSI 51 ONLY when operated strictly below thermal ceiling',
          item2Value: 'NSF/ANSI 51 food-zone compliant stainless steel across full broiling & grilling spectrum',
        },
        {
          aspect: 'Scratch & Flake Durability',
          item1Value: 'Metal tongs, grill brushes & char scraping peel PTFE flecks straight into food',
          item2Value: 'Unlined metal withstands tongs, spatulas & bristle-free steel scrapers without flaking',
        },
        {
          aspect: 'Direct Flame & Salamander Use',
          item1Value: 'UNSAFE directly under glowing broiler elements or open charcoal/gas flames',
          item2Value: 'SAFE directly beneath infrared broilers, salamanders & open gas/charcoal fireboxes',
        },
        {
          aspect: 'High-Heat Cleaning & Burn-Off',
          item1Value: 'Cannot burn off carbon grease; harsh abrasives destroy the nonstick matrix',
          item2Value: 'Handles high-heat burn-off, alkaline soak tanks & dishwasher sanitation effortlessly',
        },
      ],
      item1Pros: [
        'Low-stick release for delicate fish fillets only when kept strictly on low/indirect heat below 260°C (500°F).',
        'Prevents small chopped vegetables from falling between wide grate bars on cool indirect zones.',
        'Lightweight and easy to wipe gently with soft nylon sponges once cooled.',
      ],
      item2Pros: [
        'Eliminates PTFE pyrolysis fumes, polymer fume fever risk, and pet-bird fatal hazards under intense broiling.',
        'Safe beneath 500°C–800°C+ salamanders, infrared emitters, and open flames with zero flaking.',
        'Endures metal utensils, high-heat burn-offs, and commercial dishwasher degreasers for decades.',
      ],
      useCases: [
        'All oven broilers, commercial salamanders, infrared charbroilers, and direct flames: strictly bare 304/316 stainless steel (or seasoned cast iron).',
        'Delicate fish or veggies needing easy release on indirect heat: lightly oiled bare stainless perforated tray or parchment below its listed temp—skip PTFE over flame.',
        'Households with pet birds: eliminate PTFE-coated broiler inserts and nonstick grill mats completely.',
      ],
      safetyNotes: [
        'Empty PTFE-coated trays or grates left under a broiler hit >350°C in minutes—ventilate immediately and move people/birds to fresh air if acrid smoke appears.',
        'Never scrub PTFE-coated grates with wire brushes or metal scrapers; retire immediately if peeling, blistering, or flaking.',
        'Keep kitchen exhaust hoods running whenever broiling meat at high heat to capture grease smoke, PM2.5, and NO2/CO from gas broilers.',
      ],
      faqs: [
        {
          question: 'At what temperature does a PTFE-coated grill grate release toxic fumes?',
          answer: 'PTFE is rated for continuous food contact up to roughly 260°C (500°F). Thermal breakdown begins accelerating between 260°C and 300°C, and rapid decomposition occurs at 350°C (662°F) and higher—releasing fluorinated gases that can cause polymer fume fever and kill pet birds.',
        },
        {
          question: 'Are FDA 21 CFR 177.1550 PTFE grill mats safe under an oven broiler?',
          answer: 'No. FDA 21 CFR 177.1550 clears virgin PTFE for food contact only within normal rated operating limits. Broiler elements and open flames routinely exceed 500°C–800°C, easily surpassing PTFE’s 260°C thermal limit.',
        },
        {
          question: 'What is the safest broiler grate material for preventing sticking without PTFE?',
          answer: 'Heavy-gauge bare 304 or 316 stainless steel—properly preheated, brushed clean with a bristle-free scraper, and lightly coated with a high-smoke-point oil (like avocado or refined safflower)—gives crisp release with zero toxic coating breakdown.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'PTFE Fluoropolymer Coating vs. Bare 304 Stainless Steel',
          threshold: 'PTFE Max: 260°C (500°F) | Rapid Pyrolysis: ≥350°C (662°F) | Broilers: 500°C–800°C+',
          details: 'Direct radiant broiler heat overwhelms PTFE limits, triggering polymer fume fever fumes; bare 304 steel remains inert with zero coating off-gassing.',
        },
        safetyStandard: {
          organization: 'FDA / NSF / CDC',
          standard: 'FDA 21 CFR 177.1550, NSF/ANSI 51 & CDC Polymer Fume Fever Guidance',
          citation: 'Defines food-contact perfluorocarbon resin limits under intended temperatures vs. high-heat thermal decomposition hazards.',
        },
        applianceSpecs: {
          parameter: 'Direct Broiler & High-Heat Grate Selection Rule',
          guideline: 'Use bare 304/316 stainless steel or cast iron under broilers and direct flames; never place PTFE mats/grates above 260°C (500°F).',
        },
      },
      ...SHARED_LINKS['ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate'],
    },
  ],

  es: [
    {
      slug: 'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      category: 'appliance-safety',
      item1: 'Asador de Cinta Catalítico (Panal Pt/Pd)',
      item2: 'Asador de Cadena Tradicional sin Filtro',
      winner: 'depends',
      verdict:
        'Un asador comercial de cinta con convertidor catalítico de platino/paladio (Pt/Pd) sobre gamma-alúmina reduce el humo visible de grasa en un 92%–98% mediante oxidación sin llama a 315°C–538°C, ayudando a cumplir EPA Method 5G y SCAQMD Rule 1138. Sin embargo, exige disciplina: omitir el quemado térmico diario de 20 minutos en vacío obstruye los canales de 1,5 mm con hollín y cenizas, elevando la contrapresión por encima de 0,18 in. w.g. (ahogando quemadores Venturi, activando enclavamientos UL 197 / NFPA 96 Sec 8.2 y disparando el CO sobre OSHA 50 / NIOSH 35 / ACGIH 25 ppm y la acroleína sobre 0,10 ppm). Los asadores tradicionales evitan la sinterización (>800°C) y el ahogamiento, pero descargan aerosoles crudos de grasa (~39,5 MJ/kg) directamente al ducto, exigiendo campana Tipo I completa, supresión UL 300 y limpiezas más frecuentes.',
      table: [
        { aspect: 'Reducción de Humo y Grasa', item1Value: 'Panal Pt/Pd de 100–250 CPSI (25–45 g/ft³) oxida triglicéridos y CO a 315°C–538°C (92%–98% menos humo)', item2Value: 'Sin oxidación catalítica; humo crudo, vapor de grasa y acroleína pasan directo a los filtros deflectores' },
        { aspect: 'Normativa de Emisiones e Incendio', item1Value: 'Diseñado para EPA Method 5G y SCAQMD Rule 1138; requiere NFPA 96 Sec 8.2 y boquilla Ansul R-102 (Sec 10.2)', item2Value: 'Exige ducto Tipo I NFPA 96, filtros UL 1046 y supresión UL 300; puede incumplir límites urbanos de partículas' },
        { aspect: 'Contrapresión y Quemadores', item1Value: 'El hollín sube la caída de presión de 0,04 a >0,18–0,45 in. w.g.; ahoga Venturi y vuelve amarilla la llama azul', item2Value: 'Tiro libre sin panal catalítico que pueda obstruirse ni ahogar el quemador Venturi' },
        { aspect: 'Riesgo de CO y Acroleína', item1Value: 'Bajo si está limpio; se dispara si se obstruye (>OSHA 50 / NIOSH 35 / ACGIH 25 ppm CO; >0,10 ppm acroleína)', item2Value: 'Penacho continuo crudo exige mayor velocidad de captura y aire de reposición en campana Tipo I' },
        { aspect: 'Daño Térmico / Autoignición', item1Value: 'La grasa se autoenciende a 315°C–370°C; incendios >800°C sinterizan el recubrimiento Pt/Pd', item2Value: 'Sin catalizador que sinterizar, pero la acumulación de grasa en ductos eleva riesgo de incendio súbito' },
        { aspect: 'Mantenimiento Diario y Trimestral', item1Value: 'Quemado térmico diario de 20 min en vacío + limpieza ultrasónica alcalina trimestral', item2Value: 'Sin ciclo de quemado; depende de vaciar bandejas a diario, lavar deflectores y limpiar ductos' },
      ],
      item1Pros: [
        'Reduce el humo visible y el olor a grasa entre un 92% y un 98% para zonas urbanas exigentes.',
        'Disminuye la grasa acumulada aguas abajo en ductos Tipo I cuando se realiza el quemado diario.',
        'Oxida compuestos orgánicos volátiles y acroleína antes de salir al exterior.',
      ],
      item2Pros: [
        'Cero riesgo de obstrucción catalítica, contrapresión Venturi o daño por sinterización >800°C.',
        'Menor inversión inicial y cierre diario más simple sin quemados de 20 minutos.',
        'Evita paradas por baño ultrasónico trimestral y costosos recambios de cartuchos Pt/Pd.',
      ],
      useCases: [
        'Cadenas de hamburguesas en zonas urbanas con reglas estrictas de humo: asador catalítico con registro diario de quemado.',
        'Cocinas rurales o asadores clásicos sin límites estrictos de PM: asador de cadena tradicional bajo campana Tipo I holgada.',
        'Si aparecen llamas amarillas flojas o presión >0,18 in. w.g.: bloquee el gas y limpie el núcleo de inmediato.',
      ],
      safetyNotes: [
        'Nunca omita el quemado diario de 20 minutos en vacío: el hollín y la ceniza mineral ahogan rápido los quemadores de gas.',
        'Mantenga operativos los presostatos diferenciales, las boquillas Ansul R-102 (NFPA 96 Sec 10.2) y los detectores de CO.',
        'Los asadores catalíticos NO eliminan la necesidad de extracción NFPA 96 ni de aire de reposición para combustión a gas.',
      ],
      faqs: [
        { question: '¿Puede operar un asador de cinta catalítico sin campana extractora?', answer: 'No. Al quemar gas produce CO, NO2 y calor, además de riesgo de ignición de grasa. Siempre exige ventilación NFPA 96, aire de reposición y supresión UL 300/Ansul R-102.' },
        { question: '¿Qué causa el fallo prematuro del convertidor catalítico?', answer: 'Omitir el quemado diario (obstruyendo canales de 1,5 mm por encima de 0,18 in. w.g.) y sufrir llamaradas >800°C que sinterizan permanentemente el recubrimiento de gamma-alúmina y Pt/Pd.' },
        { question: '¿Por qué más de 0,18 in. w.g. dispara el monóxido de carbono?', answer: 'La mayor resistencia Darcy-Weisbach restringe el tiro natural en los quemadores Venturi, privándolos de aire primario: la combustión se vuelve incompleta, la llama se torna amarilla y suben el CO y la acroleína.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Catalizador Pt/Pd Gamma-Alúmina vs. Ducto sin Filtro', threshold: 'Activo: 315°C–538°C | Sinterización: >800°C | Límite: >0,18 in. w.g. ΔP', details: 'Los monolitos de 100–250 CPSI oxidan 92%–98% del humo limpios; la obstrucción eleva el CO sobre OSHA 50 / NIOSH 35 / ACGIH 25 ppm.' },
        safetyStandard: { organization: 'NFPA / UL / EPA / SCAQMD / OSHA', standard: 'NFPA 96 Sec 8.2 y 10.2, UL 197, EPA Method 5G, SCAQMD Rule 1138 y OSHA CO PEL', citation: 'Regula el control de humo graso, enclavamientos de presión diferencial, supresión Ansul R-102 y límites laborales de CO y acroleína (0,10 ppm).' },
        applianceSpecs: { parameter: 'Programa de Mantenimiento Preventivo', guideline: 'Ejecute un quemado térmico diario de 20 min en vacío, registre ΔP y realice limpieza ultrasónica alcalina trimestral.' },
      },
      ...SHARED_LINKS['catalytic-conveyor-broiler-vs-traditional-chain-broiler'],
    },
    {
      slug: 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle',
      category: 'container-material',
      item1: 'Biberón con Bolsa de Silicona (Carcasa Plástica)',
      item2: 'Biberón de Plástico (PP) de Una Pieza',
      winner: 'depends',
      verdict:
        'Los biberones con bolsa interna de silicona líquida curada con platino (LSR) conforme a FDA 21 CFR 177.2600 aíslan la leche tibia de las paredes rígidas de polipropileno (PP), que pueden liberar hasta 16,2 millones de microplásticos por litro al esterilizar o preparar a 70°C–95°C (Li et al., 2020, Nature Food). No obstante, el diseño con carcasa externa introduce el riesgo visto en el retiro CPSC #26-530 (4 de junio de 2026: ~40.000 paquetes de 3 Boon NURSH 8 oz Pink Tie Dye, modelo B11654, UPC 669028116546), donde la película exterior se abombaba y desprendía generando riesgo de asfixia. El biberón PP de una pieza elimina carcasas decoradas multicapa y facilita medir onzas, pero expone la leche al polímero caliente salvo que se enjuague con agua fría en recipientes sin plástico.',
      table: [
        { aspect: 'Superficie en Contacto con la Leche', item1Value: 'Bolsa de silicona LSR curada con platino (FDA 21 CFR 177.2600); sin contacto con pared PP', item2Value: 'Polipropileno (PP #5); contacto térmico directo con agua y leche calientes' },
        { aspect: 'Microplásticos (70°C–95°C)', item1Value: 'Reduce drásticamente la exposición al PP al sellar la fórmula en silicona inerte', item2Value: 'Li et al. (2020, Nature Food) registró hasta 16,2 millones de partículas PP/L en agua caliente' },
        { aspect: 'Recubrimiento Externo y Asfixia', item1Value: 'Retiro CPSC #26-530 (Boon NURSH B11654): carcasa Pink Tie Dye se pelaba y burbujeaba', item2Value: 'Cuerpo liso sin láminas evita peladuras; revise siempre las marcas impresas de volumen' },
        { aspect: 'Control Anticólicos', item1Value: 'La bolsa colapsa al succionar para reducir el aire tragado', item2Value: 'Depende de tubos o válvulas plásticas internas más difíciles de secar' },
        { aspect: 'Inspección Visual y Limpieza', item1Value: 'La carcasa oculta parte de la bolsa; exige desmontar ambas piezas en cada lavado', item2Value: 'Totalmente translúcido: lectura exacta y detección rápida de restos de fórmula' },
        { aspect: 'Criterio de Piezas Pequeñas', item1Value: 'Las escamas desprendidas no deben quedar al alcance del bebé (cilindro 16 CFR 1501)', item2Value: 'Exención 16 CFR § 1501.3 para alimentación, pero tapas o válvulas rotas siguen siendo peligro' },
      ],
      item1Pros: [
        'Evita el contacto de la fórmula caliente con el polipropileno rígido y reduce microplásticos.',
        'Se colapsa naturalmente durante la toma reduciendo gases sin tubos estrechos.',
        'La silicona LSR sin decorar resiste ebulliciones y esterilización al vapor repetidas.',
      ],
      item2Pros: [
        'Construcción simple de una pieza sin carcasa externa ni recovecos adicionales.',
        'Cero riesgo de peladura decorativa como en el lote retirado Boon NURSH Pink Tie Dye.',
        'Ligero, económico y compatible con la mayoría de calentadores y extractores.',
      ],
      useCases: [
        'Si busca alimentación anticólicos sin leche en contacto con PP: elija carcasas sólidas sin estampar y verifique modelo/UPC ante CPSC #26-530.',
        'Guardería o viajes con inspección veloz: cuerpo de una pieza (mejor PPSU o vidrio) preparando la fórmula antes en acero o vidrio.',
        'Si posee Boon NURSH 8 oz Pink Tie Dye paquete de 3 (B11654, UPC 669028116546): suspenda su uso y solicite el crédito de $22.',
      ],
      safetyNotes: [
        'Inspeccione cualquier carcasa plástica decorada tras cada ciclo de vapor o lavavajillas; deseche si burbujea o se pela.',
        'Según Li et al. (2020), enjuague 3 veces las piezas PP esterilizadas con agua hervida ya enfriada guardada en vidrio o acero.',
        'Revise tapas, aros y tetinas por mordeduras que liberen fragmentos capaces de caber en el cilindro de piezas pequeñas 16 CFR 1501.',
      ],
      faqs: [
        { question: '¿Qué biberones Boon NURSH abarca el retiro CPSC #26-530?', answer: 'Abarca ~40.000 unidades del paquete de 3 Boon NURSH de 8 oz Pink Tie Dye (modelo B11654, UPC 669028116546) vendidos en Walmart de noviembre de 2025 a mayo de 2026 por burbujeo y peladura de la carcasa exterior.' },
        { question: '¿Los biberones con bolsa de silicona eliminan por completo los microplásticos?', answer: 'Evitan que la leche caliente toque la pared rígida de PP, principal fuente medida en Nature Food (2020). Aun así, cuide que los aros plásticos y tetinas se enjuaguen con agua fría tras esterilizar.' },
        { question: '¿Es segura la silicona curada con platino al hervirla?', answer: 'Sí, cuando cumple FDA 21 CFR 177.2600 (o LFGB). Resiste esterilización frecuente sin subproductos de peróxido; sustituya de inmediato cualquier bolsa rota o pegajosa.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Bolsa LSR Platino vs. Polipropileno (PP #5)', threshold: 'Liberación PP: hasta 16,2M/L (70°C–95°C) | LSR: FDA 21 CFR 177.2600', details: 'El forro de silicona aísla la fórmula del PP rígido; las carcasas externas decoradas pueden burbujear y pelarse (CPSC #26-530).' },
        safetyStandard: { organization: 'FDA / CPSC / Nature Food', standard: 'FDA 21 CFR 177.2600, CPSC #26-530 (4 jun 2026) y 16 CFR Part 1501', citation: 'Cubre extractables en silicona de uso repetido, alerta por peladura de carcasa (B11654) y evaluación de piezas pequeñas.' },
        applianceSpecs: { parameter: 'Protocolo Seguro de Preparación e Inspección', guideline: 'Prepare la fórmula en vidrio o acero antes de enfriar y trasvasar; inspeccione carcasas tras cada lavado y descarte piezas dañadas.' },
      },
      ...SHARED_LINKS['silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle'],
    },
    {
      slug: 'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'Botella Térmica de Acero con Revestimiento de Vidrio',
      item2: 'Botella Térmica de Acero Inoxidable 304 sin Forro',
      winner: 'item2',
      verdict:
        'Para uso diario, viajes y deporte, una botella térmica de acero inoxidable 18/8 (304) sin revestimiento es claramente más segura que una botella de acero que oculta un frágil interior de vidrio. Como demostró el retiro CPSC #26-475 (7 de mayo de 2026: ~800 botellas Analemma de 24 oz negras/blancas con forro de vidrio, 20 reportes de rotura incluida 1 lesión oral), la funda metálica opaca esconde fisuras internas, choque térmico y esquirlas flotantes, convirtiendo una caída común en riesgo invisible de cortes e ingestión. El vidrio borosilicato transparente sí permite ver grietas al instante, mientras que el acero 304/316L sin forro elimina la rotura y mantiene la migración de níquel muy por debajo de CoE CM/Res(2020)9 para agua potable.',
      table: [
        { aspect: 'Riesgo Interno de Rotura e Ingestión', item1Value: 'ALTO riesgo oculto: CPSC #26-475 registró 20 roturas y 1 lesión oral dentro del acero opaco', item2Value: 'CERO riesgo de esquirlas de vidrio por caídas, golpes o cubitos de hielo' },
        { aspect: 'Visibilidad de Grietas', item1Value: 'El cuerpo opaco oculta fisuras finas y cuellos astillados hasta que llegan a la boca', item2Value: 'El acero monolítico no se astilla; las abolladuras se ven de inmediato por fuera' },
        { aspect: 'Tolerancia al Choque Térmico', item1Value: 'La expansión distinta entre vidrio, juntas y acero provoca roturas súbitas', item2Value: 'Resiste cambios bruscos de agua helada a té hirviendo sin fracturarse' },
        { aspect: 'Sabor y Contacto Metálico', item1Value: 'El vidrio es totalmente neutro incluso para jugos ácidos o café', item2Value: 'El acero 304 es neutro con agua; bebidas muy ácidas todo el día pueden dejar nota metálica (SRL Ni: 0,14 mg/kg)' },
        { aspect: 'Peso y Durabilidad', item1Value: 'Más pesada; una caída dura sobre baldosa puede partir el núcleo interno', item2Value: 'Más ligera y resistente a golpes para oficina, senderismo y mochilas escolares' },
        { aspect: 'Antecedentes de Retiro', item1Value: 'Analemma 24 oz retirada (~$250); reembolso o kit de malla de acero', item2Value: 'Geometría probada; basta lavar juntas de silicona y evitar abolladuras graves' },
      ],
      item1Pros: [
        'Interior de vidrio inerte sin sabor metálico con limón, café o infusiones.',
        'Cero migración de iones metálicos incluso con líquidos ácidos prolongados.',
        'Cierta protección exterior frente a pequeños roces de escritorio.',
      ],
      item2Pros: [
        'Completamente irrompible: elimina heridas orales e ingestión oculta de vidrio.',
        'Inmune al choque térmico desde té hirviendo hasta agua helada.',
        'Más ligera, fácil de desinfectar y sin fallos invisibles tras una caída.',
      ],
      useCases: [
        'Transporte diario, gimnasio, senderismo y niños: elija siempre acero inoxidable 304/316L sin forro.',
        'Solo para escritorio con bebidas muy ácidas: use vidrio borosilicato TRANSPARENTE (nunca acero opaco) para detectar grietas.',
        'Si posee Analemma 24 oz negra o blanca (nov 2025–feb 2026): deje de beber y solicite reembolso o kit de malla.',
      ],
      safetyNotes: [
        'Nunca siga usando una botella con forro de vidrio tras una caída aunque por fuera parezca intacta.',
        'Si el vidrio interno se rompe, deseche todo el contenido y no lo cuele para intentar beberlo.',
        'Si es sensible al níquel, evite guardar caldos ácidos o cítricos toda la noche en acero 304; prefiera 316L o vidrio transparente.',
      ],
      faqs: [
        { question: '¿Por qué se retiró la botella Analemma de 24 oz (CPSC #26-475)?', answer: 'Emitido el 7 de mayo de 2026, cubre ~800 botellas Analemma de acero con forro interno de vidrio vendidas de nov 2025 a feb 2026. Hubo 20 reportes de rotura, incluida una lesión oral.' },
        { question: '¿Una botella con interior de vidrio es más segura que una de acero inoxidable?', answer: 'No para el uso diario. Ocultar el vidrio dentro de acero opaco impide ver grietas antes de beber. El acero 304/316L sin forro es seguro para agua y elimina el peligro de esquirlas.' },
        { question: '¿Cómo saber si se rompió el vidrio interior de una botella térmica?', answer: 'No beba de ella, alumbre con linterna dentro de la botella vacía y seca y escuche si hay ruido de fragmentos sueltos. Ante cualquier duda o astilla, retírela de inmediato.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Forro de Vidrio Oculto vs. Acero Inoxidable 304 (18/8)', threshold: 'CPSC #26-475: 20 roturas, 1 lesión oral | CoE CM/Res(2020)9 SRL Ni: 0,14 mg/kg', details: 'El acero opaco oculta fisuras de vidrio tras caídas o torque de la tapa; el acero 304/316L elimina el riesgo de ingestión.' },
        safetyStandard: { organization: 'CPSC / CoE EDQM', standard: 'Retiro CPSC #26-475 (7 may 2026) y CoE CM/Res(2020)9 (2.ª ed. 2024)', citation: 'Documenta retiros por rotura de forros internos de vidrio y límites específicos de liberación metálica.' },
        applianceSpecs: { parameter: 'Regla contra Roturas Ocultas', guideline: 'Use acero 304/316L sin forro al salir; si desea vidrio, elija siempre borosilicato transparente.' },
      },
      ...SHARED_LINKS['glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle'],
    },
    {
      slug: 'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle',
      category: 'container-material',
      item1: 'Biberón de Acero Inoxidable 304 Sólido',
      item2: 'Biberón de PPSU (Polifenilsulfona)',
      winner: 'depends',
      verdict:
        'Tanto el acero inoxidable 304 sólido como el PPSU de grado médico superan ampliamente al polipropileno (PP) común en la esterilización por calor, pero responden a necesidades distintas. El acero 304 garantiza cero microplásticos y cero extractables poliméricos a cualquier temperatura, eliminando por completo la liberación descrita en biberones PP (hasta 16,2 millones de partículas/L, Li et al., 2020, Nature Food). Sin embargo, es opaco y conduce rápido el calor, exigiendo probar la leche en la muñeca. El PPSU, regulado por FDA 21 CFR 177.1655, ofrece transición vítrea Tg ~220°C pensada para más de 1.000 ciclos de vapor (121°C–134°C), siendo ligero, irrompible y translúcido color miel.',
      table: [
        { aspect: 'Microplásticos y Polímeros', item1Value: 'CERO microplásticos u oligómeros plásticos al hervir, vaporizar o mezclar en caliente', item2Value: 'Termoplástico médico de alta estabilidad; muy superior al PP frente al calor' },
        { aspect: 'Marco Regulatorio', item1Value: 'Acero 304/316 (referencia CoE CM/Res(2020)9) + tetina de silicona', item2Value: 'FDA 21 CFR 177.1655 (polisulfonas) + tetina de silicona FDA 21 CFR 177.2600' },
        { aspect: 'Límite de Esterilización', item1Value: 'Ebullición y lavavajillas ilimitados sin deformación ni envejecimiento', item2Value: 'Tg ~220°C; soporta >1.000 ciclos de autoclave/vapor (121°C–134°C)' },
        { aspect: 'Transparencia y Medición', item1Value: 'Pared opaca; más difícil controlar el volumen exacto o restos sin abrir', item2Value: 'Tono ámbar translúcido para leer onzas exactas y revisar limpieza al instante' },
        { aspect: 'Calor y Microondas', item1Value: 'Nunca usar microondas; conduce calor rápido—pruebe siempre en la muñeca', item2Value: 'Menor transferencia externa; tampoco usar microondas por puntos calientes desiguales' },
        { aspect: 'Vida Útil y Reemplazo', item1Value: 'Cuerpo metálico casi eterno; solo cambie tetinas y juntas desgastadas', item2Value: 'Reemplazo recomendado cada ~12 meses (o antes si se raya o enturbia)' },
      ],
      item1Pros: [
        'Cuerpo 100% libre de plástico: cero riesgo de microplásticos o aditivos con calor.',
        'Indestructible, inoxidable y resistente a rayones que acumulan restos de leche.',
        'Se transforma fácilmente en vaso entrenador cambiando la boquilla.',
      ],
      item2Pros: [
        'Claridad color miel para controlar el consumo exacto e inspeccionar residuos.',
        'Grado médico FDA 21 CFR 177.1655 con Tg ~220°C apto para >1.000 ciclos de vapor.',
        'Ultraligero e irrompible para bebés y guarderías.',
      ],
      useCases: [
        'Familias que desean cero contacto plástico en cada toma: acero 304/316L con tetina de silicona curada con platino FDA 21 CFR 177.2600.',
        'Recién nacidos o guarderías que necesitan control visual exacto de volumen: PPSU renovado anualmente.',
        'En ambos casos, nunca caliente fórmula en microondas y revise la integridad de tetinas y válvulas.',
      ],
      safetyNotes: [
        'Jamás introduzca biberones de acero en el microondas y evite microondas también con PPSU para prevenir quemaduras por puntos calientes.',
        'Agite suavemente y verifique unas gotas en la cara interna de la muñeca, sobre todo con acero de pared simple.',
        'Deseche de inmediato cualquier biberón PPSU fisurado/rayado o tetina mordida.',
      ],
      faqs: [
        { question: '¿El PPSU libera microplásticos como el polipropileno (PP)?', answer: 'El PP liberó hasta 16,2 millones de partículas/L en el estudio Nature Food (2020) con agua a 70°C–95°C. El PPSU posee una Tg mucho más alta (~220°C) bajo FDA 21 CFR 177.1655 para vapor repetido, aunque solo acero y vidrio son 100% libres de microplásticos.' },
        { question: '¿Cada cuánto se debe cambiar un biberón PPSU?', answer: 'Se recomienda sustituirlo aproximadamente cada 12 meses o antes si presenta turbidez, rayones profundos o grietas; el cuerpo de acero dura indefinidamente renovando tetinas y sellos.' },
        { question: '¿Es seguro entibiar leche materna en acero inoxidable 304?', answer: 'Sí al baño María con agua tibia, nunca al microondas. Pruebe siempre la temperatura en la muñeca porque el metal transmite rápido el calor.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Acero 304 vs. PPSU (Polifenilsulfona, Tg ~220°C)', threshold: 'Autoclave: 121°C–134°C (>1.000 ciclos) | Base PP: 16,2M partículas/L', details: 'El acero evita todo microplástico; el PPSU combina estabilidad al vapor con visibilidad translúcida.' },
        safetyStandard: { organization: 'FDA / Nature Food / CoE EDQM', standard: 'FDA 21 CFR 177.1655 (Polisulfona), FDA 21 CFR 177.2600 (Silicona) y Li et al. (2020)', citation: 'Establece límites de extracción para polisulfonas, silicona curada con platino y referencia térmica del PP.' },
        applianceSpecs: { parameter: 'Norma Segura de Calentamiento e Higiene', guideline: 'Use baño María (sin microondas), pruebe en la muñeca y reemplace biberones PPSU rayados cada año.' },
      },
      ...SHARED_LINKS['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle'],
    },
    {
      slug: 'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
      category: 'cooking-method',
      item1: 'Rejilla de Asador / Parrilla con Recubrimiento PTFE',
      item2: 'Rejilla Desnuda de Acero Inoxidable 304',
      winner: 'item2',
      verdict:
        'Para gratinadores (broilers), salamandras y parrillas de llama directa, las rejillas desnudas de acero inoxidable 304 superan rotundamente a las rejillas o mallas recubiertas de PTFE. Aunque el PTFE virgen cuenta con autorización FDA 21 CFR 177.1550 dentro de su rango térmico, su límite continuo ronda los 260°C (500°F). Entre 260°C y 300°C comienza la degradación acelerada y desde 350°C (662°F+) la pirólisis libera gases fluorados que provocan fiebre de humos de polímeros ("gripe del teflón") y resultan letales para aves mascota. Las resistencias de broiler y llamas abiertas superan fácilmente 500°C–800°C, dando al acero 304 desnudo un margen térmico total sin desprendimientos ni vapores tóxicos.',
      table: [
        { aspect: 'Temperatura Continua Segura', item1Value: '~260°C (500°F) máx.; empieza a degradarse sobre 260°C–300°C', item2Value: 'Soporta 500°C–800°C+ de calor radiante sin degradación polimérica' },
        { aspect: 'Riesgo de Humos / Toxicidad', item1Value: 'Pirólisis rápida ≥350°C libera gases fluorados (fiebre de polímeros; mortal para aves)', item2Value: 'CERO emisión de vapores fluorados a cualquier temperatura de asado' },
        { aspect: 'Contexto FDA / NSF', item1Value: 'FDA 21 CFR 177.1550 / NSF/ANSI 51 SOLO bajo su techo térmico', item2Value: 'Acero inoxidable conforme a NSF/ANSI 51 en todo el rango de parrilla y broiler' },
        { aspect: 'Resistencia a Rayones y Escamas', item1Value: 'Pinzas y cepillos metálicos desprenden láminas de PTFE hacia el alimento', item2Value: 'Resiste utensilios metálicos y raspadores sin cerdas sin descascararse' },
        { aspect: 'Llama Directa y Salamandra', item1Value: 'INSEGURO bajo resistencias incandescentes o llamas de gas/carbón', item2Value: 'SEGURO bajo infrarrojos, salamandras y fuego abierto' },
        { aspect: 'Limpieza a Alta Temperatura', item1Value: 'No admite pirólisis de grasa ni estropajos abrasivos', item2Value: 'Admite quemado de residuos, remojo alcalino y lavavajillas comercial' },
      ],
      item1Pros: [
        'Baja adherencia para pescados delicados solo en calor bajo o indirecto (<260°C).',
        'Evita que verduras pequeñas caigan en zonas frías indirectas.',
        'Ligera y fácil de lavar con esponja suave cuando ya está fría.',
      ],
      item2Pros: [
        'Elimina humos de PTFE, fiebre de polímeros y riesgo mortal para aves.',
        'Totalmente segura bajo salamandras, infrarrojos y llamas de 500°C–800°C+.',
        'Resiste utensilios metálicos, quemados de grasa y lavavajillas durante décadas.',
      ],
      useCases: [
        'Todo gratinador de horno, salamandra, broiler infrarrojo o llama abierta: acero inoxidable 304/316 desnudo o hierro fundido curado.',
        'Pescados o verduras en calor indirecto: bandeja perforada de acero ligeramente engrasada sin recubrimiento PTFE.',
        'Hogares con aves mascota: elimine mallas y rejillas PTFE de asado por completo.',
      ],
      safetyNotes: [
        'Una rejilla PTFE vacía bajo el broiler supera 350°C en minutos; ventile y retire a personas y aves si nota humo acre.',
        'Nunca raspe superficies PTFE con cepillos de alambre; descártelas si se ampollan o descascaran.',
        'Mantenga la campana encendida al gratinar carne para capturar grasa, PM2.5 y NO2/CO.',
      ],
      faqs: [
        { question: '¿A qué temperatura emite gases tóxicos una rejilla con PTFE?', answer: 'El uso continuo seguro termina en ~260°C (500°F). La degradación se acelera entre 260°C y 300°C y a partir de 350°C (662°F) libera gases fluorados que pueden causar fiebre de humos de polímeros y matar aves mascota.' },
        { question: '¿Las mallas de parrilla PTFE con FDA 21 CFR 177.1550 sirven bajo el broiler?', answer: 'No. La FDA aprueba el PTFE virgen solo dentro de sus límites térmicos normales; un broiler eléctrico o llama directa supera fácilmente 500°C–800°C.' },
        { question: '¿Cuál es el material más seguro para evitar que se pegue la carne bajo el broiler?', answer: 'Acero inoxidable 304 o 316 grueso, bien precalentado, limpio con raspador sin cerdas y aceitado ligeramente con aceite de alto punto de humo (aguacate o cártamo refinado).' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Recubrimiento PTFE vs. Acero Inoxidable 304 Desnudo', threshold: 'Máx. PTFE: 260°C (500°F) | Pirólisis: ≥350°C (662°F) | Broiler: 500°C–800°C+', details: 'El calor radiante directo rebasa el límite del PTFE y libera gases de fiebre de polímeros; el acero 304 permanece inerte.' },
        safetyStandard: { organization: 'FDA / NSF / CDC', standard: 'FDA 21 CFR 177.1550, NSF/ANSI 51 y Guía CDC de Fiebre por Humos de Polímeros', citation: 'Delimita el uso seguro de resinas perfluorocarbonadas frente a los riesgos de descomposición térmica a alta temperatura.' },
        applianceSpecs: { parameter: 'Regla de Selección para Broiler y Parrilla', guideline: 'Use acero 304/316 desnudo o hierro fundido bajo el broiler; nunca exponga PTFE por encima de 260°C (500°F).' },
      },
      ...SHARED_LINKS['ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate'],
    },
  ],

  pt: [
    {
      slug: 'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      category: 'appliance-safety',
      item1: 'Grelhador de Esteira Catalítico (Colmeia Pt/Pd)',
      item2: 'Grelhador de Corrente Tradicional sem Filtro',
      winner: 'depends',
      verdict:
        'Um grelhador comercial de esteira com conversor catalítico de platina/paládio (Pt/Pd) em gama-alumina reduz a fumaça visível de gordura em 92%–98% por oxidação sem chama a 315°C–538°C, auxiliando no atendimento a EPA Method 5G e SCAQMD Rule 1138. Contudo, exige rotina rigorosa: pular a queima térmica diária de 20 minutos a vazio entope os canais de 1,5 mm com fuligem e cinzas minerais, elevando a contrapressão acima de 0,18 in. w.g. (sufocando queimadores Venturi, acionando travas UL 197 / NFPA 96 Sec 8.2 e elevando CO acima de OSHA 50 / NIOSH 35 / ACGIH 25 ppm e acroleína acima de 0,10 ppm). Grelhadores tradicionais evitam sinterização (>800°C) e obstrução, mas descarregam aerossóis crus (~39,5 MJ/kg) no duto, exigindo coifa Tipo I completa, supressão UL 300 e limpeza frequente.',
      table: [
        { aspect: 'Redução de Fumaça e Gordura', item1Value: 'Colmeia Pt/Pd 100–250 CPSI (25–45 g/ft³) oxida triglicerídeos e CO a 315°C–538°C (92%–98% menos fumaça)', item2Value: 'Sem oxidação catalítica; fumaça bruta, gordura e acroleína vão direto aos filtros defletores' },
        { aspect: 'Normas de Emissão e Incêndio', item1Value: 'Voltado a EPA Method 5G e SCAQMD Rule 1138; requer NFPA 96 Sec 8.2 e bico Ansul R-102 (Sec 10.2)', item2Value: 'Exige duto Tipo I NFPA 96, defletores UL 1046 e supressão UL 300; risco em áreas urbanas rígidas' },
        { aspect: 'Contrapressão e Queimadores', item1Value: 'Fuligem eleva ΔP de 0,04 para >0,18–0,45 in. w.g.; sufoca Venturi e deixa a chama amarela', item2Value: 'Fluxo aberto sem núcleo catalítico sujeito a entupimento ou perda de tiragem' },
        { aspect: 'Exposição a CO e Acroleína', item1Value: 'Baixa quando limpo; dispara se entupido (>OSHA 50 / NIOSH 35 / ACGIH 25 ppm CO; >0,10 ppm acroleína)', item2Value: 'Emissão contínua bruta exige alta velocidade de captura e ar de reposição na coifa Tipo I' },
        { aspect: 'Dano Térmico / Autoignição', item1Value: 'Autoignição de gordura a 315°C–370°C; chamas >800°C sinterizam permanentemente o Pt/Pd', item2Value: 'Sem catalisador para sinterizar, mas acúmulo no duto eleva risco de incêndio súbito' },
        { aspect: 'Manutenção Diária e Trimestral', item1Value: 'Queima térmica diária de 20 min a vazio + banho ultrassônico alcalino trimestral', item2Value: 'Sem ciclo de queima; depende de esvaziar bandejas, lavar defletores e raspar dutos' },
      ],
      item1Pros: [
        'Corta 92%–98% da fumaça visível e odor para zonas urbanas com leis ambientais rígidas.',
        'Reduz acúmulo de gordura a jusante em dutos Tipo I com queima diária disciplinada.',
        'Oxida compostos orgânicos voláteis e acroleína antes da exaustão.',
      ],
      item2Pros: [
        'Zero risco de entupimento catalítico, sufocamento Venturi ou sinterização acima de 800°C.',
        'Custo inicial menor e desligamento diário mais simples.',
        'Dispensa banho ultrassônico trimestral e troca cara de cartuchos Pt/Pd.',
      ],
      useCases: [
        'Redes de hambúrguer próximas a áreas residenciais: grelhador catalítico com registro diário de queima.',
        'Cozinhas rodoviárias ou churrascarias sem limite rígido de material particulado: modelo tradicional sob coifa Tipo I.',
        'Chama amarela frouxa ou ΔP >0,18 in. w.g.: bloqueie o gás e faça manutenção imediatamente.',
      ],
      safetyNotes: [
        'Nunca pule a queima diária de 20 minutos a vazio: fuligem e cinzas entopem rapidamente os queimadores a gás.',
        'Mantenha pressostatos diferenciais, bicos Ansul R-102 (NFPA 96 Sec 10.2) e alarmes de CO operacionais.',
        'Grelhadores catalíticos a gás NÃO dispensam coifa exaustora NFPA 96 nem ar de reposição.',
      ],
      faqs: [
        { question: 'Um grelhador catalítico de esteira pode funcionar sem coifa?', answer: 'Não. A combustão a gás gera CO, NO2 e calor com risco de ignição de gordura. Exige exaustão NFPA 96, ar de reposição e supressão UL 300/Ansul R-102.' },
        { question: 'O que estraga um conversor catalítico antes da hora?', answer: 'Pular a queima diária (entupindo canais de 1,5 mm além de 0,18 in. w.g.) e labaredas >800°C que sinterizam a cama de gama-alumina com Pt/Pd.' },
        { question: 'Por que acima de 0,18 in. w.g. o nível de CO sobe?', answer: 'A perda de carga Darcy-Weisbach estrangula o ar primário nos queimadores Venturi, gerando chama amarela, combustão incompleta e disparo de CO e acroleína.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Catalisador Pt/Pd Gama-Alumina vs. Duto sem Filtro', threshold: 'Ativo: 315°C–538°C | Sinterização: >800°C | Limite: >0,18 in. w.g. ΔP', details: 'Monolitos de 100–250 CPSI oxidam 92%–98% da fumaça; entupimento eleva CO acima de OSHA 50 / NIOSH 35 / ACGIH 25 ppm.' },
        safetyStandard: { organization: 'NFPA / UL / EPA / SCAQMD / OSHA', standard: 'NFPA 96 Sec 8.2 e 10.2, UL 197, EPA Method 5G, SCAQMD Rule 1138 e OSHA CO PEL', citation: 'Regulamenta controle de aerossóis de gordura, travas de pressão diferencial, Ansul R-102 e limites de CO/acroleína (0,10 ppm).' },
        applianceSpecs: { parameter: 'Rotina de Manutenção Preventiva', guideline: 'Execute queima térmica diária de 20 min a vazio, registre ΔP e realize limpeza ultrassônica alcalina trimestral.' },
      },
      ...SHARED_LINKS['catalytic-conveyor-broiler-vs-traditional-chain-broiler'],
    },
    {
      slug: 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle',
      category: 'container-material',
      item1: 'Mamadeira com Bolsa de Silicone (Carcaça Plástica)',
      item2: 'Mamadeira de Plástico (PP) Peça Única',
      winner: 'depends',
      verdict:
        'Mamadeiras com bolsa interna de silicone líquido curado com platina (LSR) conforme FDA 21 CFR 177.2600 mantêm o leite morno isolado das paredes rígidas de polipropileno (PP), que liberaram até 16,2 milhões de microplásticos/L em preparo e esterilização a 70°C–95°C (Li et al., 2020, Nature Food). Porém, a carcaça externa rígida traz risco secundário destacado no recall CPSC #26-530 (4 jun 2026: ~40.000 kits com 3 Boon NURSH 8 oz Pink Tie Dye, modelo B11654, UPC 669028116546), no qual o revestimento descascava gerando risco de engasgo. Já a mamadeira PP inteiriça evita camadas externas descascando e facilita ver o volume, mas exige enxágue com água fria após ferver para reduzir microplásticos.',
      table: [
        { aspect: 'Superfície em Contato com o Leite', item1Value: 'Bolsa de silicone LSR curada com platina (FDA 21 CFR 177.2600); sem contato direto com PP', item2Value: 'Polipropileno (PP #5); contato térmico direto com água e leite quentes' },
        { aspect: 'Microplásticos (70°C–95°C)', item1Value: 'Reduz fortemente a exposição ao PP ao isolar a fórmula na bolsa de silicone', item2Value: 'Li et al. (2020, Nature Food) mediu até 16,2 milhões de partículas PP/L' },
        { aspect: 'Carcaça Externa e Engasgo', item1Value: 'Recall CPSC #26-530 (Boon NURSH B11654): película Pink Tie Dye formava bolhas e soltava', item2Value: 'Corpo único sem película evita descamação; inspecione gravações de volume' },
        { aspect: 'Ação Anticólica', item1Value: 'Bolsa retrátil colapsa ao sugar, reduzindo bolhas de ar ingeridas', item2Value: 'Depende de válvulas ou tubos plásticos internos mais chatos de secar' },
        { aspect: 'Inspeção Visual', item1Value: 'Carcaça esconde parte das dobras; requer desmontar sempre ao lavar', item2Value: 'Corpo translúcido facilita medir onzas e conferir resíduos' },
        { aspect: 'Critério de Peças Pequenas', item1Value: 'Flocos soltos não podem alcançar o bebê (cilindro 16 CFR 1501)', item2Value: 'Isenção 16 CFR § 1501.3, porém tampas e válvulas rachadas oferecem risco' },
      ],
      item1Pros: [
        'Mantém o leite quente longe das paredes de polipropileno rígido.',
        'Colapsa naturalmente na mamada para reduzir gases sem tubos estreitos.',
        'Silicone LSR puro suporta fervura e vapor repetidos.',
      ],
      item2Pros: [
        'Peça única translúcida sem carcaça externa para desmontar.',
        'Zero risco de descascamento decorativo como no lote retirado Boon NURSH.',
        'Leve, barata e compatível com aquecedores comuns.',
      ],
      useCases: [
        'Anticólicas sem contato com PP: prefira carcaças sólidas lisas e cheque modelo/UPC contra CPSC #26-530.',
        'Creches e viagens: prefira peça única (de preferência PPSU ou vidro) misturando a fórmula antes em aço/vidro.',
        'Se tiver Boon NURSH 8 oz Pink Tie Dye kit com 3 (B11654, UPC 669028116546): suspenda o uso e peça o crédito de $22.',
      ],
      safetyNotes: [
        'Inspecione toda carcaça plástica decorada após lava-louças ou vapor; descarte se formar bolhas ou descascar.',
        'Seguindo Li et al. (2020), enxágue 3 vezes o PP esterilizado com água fervida já fria vinda de vidro ou aço.',
        'Verifique mordidas ou rasgos que possam soltar pedaços que caibam no cilindro 16 CFR 1501.',
      ],
      faqs: [
        { question: 'Quais mamadeiras Boon NURSH entraram no recall CPSC #26-530?', answer: 'Cerca de 40.000 kits de 3 unidades Boon NURSH 8 oz Pink Tie Dye (modelo B11654, UPC 669028116546) vendidos no Walmart entre nov 2025 e mai 2026 por bolhas e descamação externa.' },
        { question: 'A bolsa de silicone elimina 100% dos microplásticos?', answer: 'Ela impede o leite quente de tocar a parede rígida de PP, principal fonte no estudo Nature Food (2020). Ainda assim, enxágue aros plásticos e bicos com água fria após esterilizar.' },
        { question: 'Silicone curado com platina pode ferver com segurança?', answer: 'Sim, quando atende FDA 21 CFR 177.2600 (ou LFGB). Resiste à esterilização contínua sem subprodutos de peróxido; troque imediatamente se rasgar.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Bolsa LSR Platina vs. Polipropileno (PP #5)', threshold: 'PP: até 16,2M/L (70°C–95°C) | LSR: FDA 21 CFR 177.2600', details: 'O forro isola a fórmula do PP rígido; carcaças decoradas podem bolhar e descascar (CPSC #26-530).' },
        safetyStandard: { organization: 'FDA / CPSC / Nature Food', standard: 'FDA 21 CFR 177.2600, CPSC #26-530 (4 jun 2026) e 16 CFR Part 1501', citation: 'Rege extraíveis de silicone, risco de engasgo da carcaça B11654 e triagem de peças pequenas.' },
        applianceSpecs: { parameter: 'Protocolo Seguro de Preparo e Inspeção', guideline: 'Prepare em vidro/aço antes de resfriar e transferir; inspecione carcaças após cada lavagem.' },
      },
      ...SHARED_LINKS['silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle'],
    },
    {
      slug: 'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'Garrafa Térmica de Aço com Revestimento de Vidro',
      item2: 'Garrafa Térmica de Aço Inox 304 sem Forro',
      winner: 'item2',
      verdict:
        'Para rotina, viagens e mochilas, uma garrafa térmica de aço inoxidável 18/8 (304) sem forro é claramente mais segura do que uma garrafa de aço com revestimento interno de vidro. O recall CPSC #26-475 (7 mai 2026: ~800 garrafas Analemma 24 oz pretas/brancas, 20 relatos de quebra e 1 lesão oral) mostrou que o casco metálico opaco esconde microtrincas, choque térmico e cacos soltos, transformando uma queda comum em risco invisível de corte e ingestão. Já o vidro borossilicato transparente exibe trincas imediatamente, enquanto o inox 304/316L sem forro zera o risco de estilhaços e respeita o limite de níquel CoE CM/Res(2020)9 em água potável.',
      table: [
        { aspect: 'Risco Interno de Quebra e Ingestão', item1Value: 'ALTO risco oculto: CPSC #26-475 registrou 20 quebras e 1 lesão oral no casco opaco', item2Value: 'ZERO risco de cacos de vidro em quedas, transporte ou gelo' },
        { aspect: 'Visibilidade de Trincas', item1Value: 'Parede metálica opaca oculta fissuras até os cacos chegarem à boca', item2Value: 'Aço monolítico não estilhaça; amassados ficam visíveis por fora' },
        { aspect: 'Tolerância a Choque Térmico', item1Value: 'Dilatação distinta entre vidro, vedações e metal favorece fratura súbita', item2Value: 'Suporta água gelada e chá fervente sem quebrar' },
        { aspect: 'Sabor e Contato Metálico', item1Value: 'Vidro neutro mesmo para sucos ácidos ou café', item2Value: 'Inox 304 neutro para água; líquidos ácidos longos podem deixar gosto leve (SRL Ni: 0,14 mg/kg)' },
        { aspect: 'Peso e Resistência', item1Value: 'Mais pesada; uma queda firme no piso pode quebrar o vidro interno', item2Value: 'Mais leve e robusta para academia, trilhas e escola' },
        { aspect: 'Histórico de Recall', item1Value: 'Analemma 24 oz recolhida (~$250); reembolso ou kit de malha metálica', item2Value: 'Projeto consolidado; foco apenas na lavagem das borrachas de vedação' },
      ],
      item1Pros: [
        'Vidro interno totalmente inerte sem gosto metálico em café ou limão.',
        'Zero liberação de íons metálicos mesmo em bebidas ácidas.',
        'Proteção externa parcial contra pequenos impactos de mesa.',
      ],
      item2Pros: [
        'Inquebrável: elimina risco de lesão oral e ingestão oculta de vidro.',
        'Imune a choque térmico do gelo ao chá fervente.',
        'Mais leve, prática de higienizar e sem falhas ocultas após queda.',
      ],
      useCases: [
        'Uso diário, academia, trilhas e crianças: escolha inox 304/316L sem forro.',
        'Apenas na mesa para bebidas muito ácidas: use borossilicato TRANSPARENTE (nunca aço opaco).',
        'Donos da Analemma 24 oz preta/branca (nov 2025–fev 2026): interrompa o uso e peça reembolso ou kit de malha.',
      ],
      safetyNotes: [
        'Nunca continue usando garrafa com forro de vidro após queda, mesmo sem marca externa.',
        'Se o vidro interno quebrar, descarte todo o líquido; jamais tente coar para beber.',
        'Pessoas sensíveis a níquel devem evitar líquidos ácidos dormindo em inox 304; prefira 316L ou vidro transparente.',
      ],
      faqs: [
        { question: 'Por que a garrafa Analemma 24 oz sofreu recall (CPSC #26-475)?', answer: 'Publicado em 7 mai 2026, abrange ~800 garrafas Analemma de aço com vidro interno vendidas de nov 2025 a fev 2026. Houve 20 quebras, incluindo 1 ferimento oral.' },
        { question: 'Garrafa forrada de vidro é mais segura que inox?', answer: 'Não no uso diário. Esconder o vidro sob aço opaco impede ver rachaduras. O inox 304/316L sem forro é seguro para água e zera o risco de estilhaços.' },
        { question: 'Como detectar se o vidro interno trincou?', answer: 'Pare de beber, aponte lanterna para dentro da garrafa seca e ouça se há ruído de grãos/cacos soltos. Na dúvida, descarte imediatamente.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Forro de Vidro Oculto vs. Aço Inox 304 (18/8)', threshold: 'CPSC #26-475: 20 quebras, 1 lesão oral | CoE CM/Res(2020)9 SRL Ni: 0,14 mg/kg', details: 'O casco opaco esconde fraturas internas após quedas; o inox 304/316L elimina estilhaços.' },
        safetyStandard: { organization: 'CPSC / CoE EDQM', standard: 'Recall CPSC #26-475 (7 mai 2026) e CoE CM/Res(2020)9 (2ª ed. 2024)', citation: 'Documenta recalls por quebra oculta de vidro interno e limites de liberação metálica.' },
        applianceSpecs: { parameter: 'Regra contra Quebra Invisível', guideline: 'Prefira inox 304/316L sem forro fora de casa; se quiser vidro, use sempre borossilicato transparente.' },
      },
      ...SHARED_LINKS['glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle'],
    },
    {
      slug: 'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle',
      category: 'container-material',
      item1: 'Mamadeira de Aço Inox 304 Sólido',
      item2: 'Mamadeira de PPSU (Polifenilsulfona)',
      winner: 'depends',
      verdict:
        'Tanto o aço inox 304 sólido quanto o PPSU médico superam o polipropileno (PP) comum na esterilização térmica, mas atendem prioridades diferentes. O inox 304 garante zero microplásticos e zero extraíveis plásticos em qualquer temperatura, eliminando a liberação vista no PP (até 16,2 milhões/L, Li et al., 2020, Nature Food). Contudo, é opaco e conduz calor rápido—exigindo teste no pulso. O PPSU, sob FDA 21 CFR 177.1655, tem Tg ~220°C para mais de 1.000 ciclos de vapor (121°C–134°C), permanecendo leve, inquebrável e âmbar translúcido.',
      table: [
        { aspect: 'Microplásticos e Polímeros', item1Value: 'ZERO microplásticos ou oligômeros ao ferver ou vaporizar', item2Value: 'Termoplástico médico altamente estável; supera muito o PP' },
        { aspect: 'Regulamentação', item1Value: 'Inox 304/316 (CoE CM/Res(2020)9) + bico de silicone', item2Value: 'FDA 21 CFR 177.1655 (polissulfonas) + silicone FDA 21 CFR 177.2600' },
        { aspect: 'Esterilização por Calor', item1Value: 'Fervura e lava-louças ilimitadas sem deformar', item2Value: 'Tg ~220°C; suporta >1.000 ciclos de vapor/autoclave (121°C–134°C)' },
        { aspect: 'Transparência', item1Value: 'Opaca; difícil conferir mL restantes sem abrir', item2Value: 'Cor âmbar translúcida mostra nível exato e resíduos na hora' },
        { aspect: 'Calor e Micro-ondas', item1Value: 'Nunca usar micro-ondas; aquece rápido fora—teste sempre no pulso', item2Value: 'Condução mais lenta; também nunca aqueça no micro-ondas' },
        { aspect: 'Durabilidade e Troca', item1Value: 'Corpo metálico quase eterno; troque só bicos e vedações', item2Value: 'Recomenda-se trocar a cada ~12 meses (ou se riscar/turvar)' },
      ],
      item1Pros: [
        '100% livre de plástico: zero microplásticos ou aditivos sob qualquer calor.',
        'Indestrutível e resistente a riscos que retêm resíduos de leite.',
        'Converte-se em copo infantil apenas trocando a tampa.',
      ],
      item2Pros: [
        'Cor de mel translúcida facilita ler onzas e confirmar limpeza.',
        'Grau médico FDA 21 CFR 177.1655 com Tg ~220°C para >1.000 esterilizações.',
        'Ultraleve e inquebrável para recém-nascidos e creche.',
      ],
      useCases: [
        'Foco absoluto em zero plástico: inox 304/316L com bico de silicone curado com platina FDA 21 CFR 177.2600.',
        'Prematuros, recém-nascidos ou creche que exigem leitura exata de volume: PPSU trocado anualmente.',
        'Em qualquer material, nunca use micro-ondas e revise bicos e válvulas.',
      ],
      safetyNotes: [
        'Jamais coloque inox no micro-ondas e evite também PPSU para prevenir queimaduras por pontos quentes.',
        'Misture delicadamente e teste gotas no pulso interno, sobretudo com aço de parede simples.',
        'Descarte frascos PPSU riscados/trincados ou bicos mordidos.',
      ],
      faqs: [
        { question: 'O PPSU solta microplásticos como o PP?', answer: 'O PP soltou até 16,2 milhões/L no estudo Nature Food (2020) a 70°C–95°C. O PPSU tem Tg ~220°C sob FDA 21 CFR 177.1655 para vapor repetido, mas somente aço e vidro são 100% livres de microplásticos.' },
        { question: 'Quando trocar mamadeiras de PPSU?', answer: 'Em geral a cada 12 meses—ou antes se ficarem foscas, riscadas ou rachadas. O corpo de inox dura anos trocando só bicos e vedações.' },
        { question: 'É seguro amornar leite materno em aço 304?', answer: 'Sim em banho-maria morno, nunca no micro-ondas. Teste a temperatura no pulso pois o metal conduz calor rápido.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Aço 304 vs. PPSU (Polifenilsulfona, Tg ~220°C)', threshold: 'Autoclave: 121°C–134°C (>1.000 ciclos) | Base PP: 16,2M/L', details: 'O aço zera microplásticos; o PPSU une estabilidade térmica e visibilidade âmbar.' },
        safetyStandard: { organization: 'FDA / Nature Food / CoE EDQM', standard: 'FDA 21 CFR 177.1655 (Polissulfona), FDA 21 CFR 177.2600 (Silicone) e Li et al. (2020)', citation: 'Define limites de extração de polissulfonas, silicone alimentar e referência de liberação do PP.' },
        applianceSpecs: { parameter: 'Padrão Seguro de Aquecimento', guideline: 'Use banho-maria (sem micro-ondas), teste no pulso e substitua PPSU riscado anualmente.' },
      },
      ...SHARED_LINKS['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle'],
    },
    {
      slug: 'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
      category: 'cooking-method',
      item1: 'Grelha de Broiler / Churrasqueira com PTFE',
      item2: 'Grelha Pura de Aço Inox 304',
      winner: 'item2',
      verdict:
        'Em broilers de forno, salamandras e fogo direto, grelhas puras de aço inox 304 superam com folga grelhas ou telas com PTFE. Mesmo com aprovação FDA 21 CFR 177.1550 dentro da faixa indicada, o PTFE suporta continuamente no máximo ~260°C (500°F). Acima de 260°C–300°C a degradação acelera e a partir de 350°C (662°F+) a pirólise libera gases fluorados que provocam febre de fumos de polímeros ("gripe do teflon") e são fatais para aves. Como broilers e chamas abertas ultrapassam 500°C–800°C facilmente, o aço inox 304 garante total margem térmica sem descascar ou soltar fumaça tóxica.',
      table: [
        { aspect: 'Temperatura Contínua Segura', item1Value: '~260°C (500°F) máx.; degrada acima de 260°C–300°C', item2Value: 'Suporta 500°C–800°C+ de calor radiante sem decomposição' },
        { aspect: 'Risco de Vapores Tóxicos', item1Value: 'Pirólise ≥350°C libera gases fluorados (febre de polímeros; letal a aves)', item2Value: 'ZERO emissão de gases fluorados em qualquer temperatura de grelha' },
        { aspect: 'Contexto FDA / NSF', item1Value: 'FDA 21 CFR 177.1550 / NSF/ANSI 51 APENAS abaixo do teto térmico', item2Value: 'Inox NSF/ANSI 51 seguro em toda a faixa de broiler e churrasco' },
        { aspect: 'Riscos e Descamação', item1Value: 'Pegadores e escovas metálicas soltam lascas de PTFE na comida', item2Value: 'Suporta utensílios de metal e raspadores sem cerdas sem descascar' },
        { aspect: 'Chama Direta e Salamandra', item1Value: 'INSEGURO sob resistências de broiler ou chamas de gás/carvão', item2Value: 'SEGURO sob infravermelhos, salamandras e fogo aberto' },
        { aspect: 'Limpeza em Alta Temperatura', item1Value: 'Não aceita queima de gordura nem abrasivos', item2Value: 'Aceita queima de resíduos, molho alcalino e lava-louças comercial' },
      ],
      item1Pros: [
        'Baixa aderência para peixes delicados somente em calor indireto baixo (<260°C).',
        'Evita vegetais pequenos caírem em zonas frias indiretas.',
        'Leve e fácil de lavar com esponja macia após esfriar.',
      ],
      item2Pros: [
        'Elimina vapores de PTFE, febre de polímeros e risco mortal para aves.',
        'Totalmente segura sob salamandras, infravermelhos e chamas de 500°C–800°C+.',
        'Suporta utensílios metálicos, queimas e lava-louças por décadas.',
      ],
      useCases: [
        'Broilers de forno, salamandras e chama aberta: use inox 304/316 puro ou ferro fundido curado.',
        'Peixes ou vegetais em fogo indireto: bandeja perfurada de inox levemente untada sem PTFE.',
        'Casas com aves de estimação: elimine telas e grelhas PTFE de forno e churrasco.',
      ],
      safetyNotes: [
        'Uma grade PTFE vazia sob o broiler passa de 350°C em minutos; ventile imediatamente e afaste pessoas e aves.',
        'Nunca raspe PTFE com escova de aço; descarte ao primeiro sinal de bolhas ou descamação.',
        'Mantenha a coifa ligada ao grelhar para capturar fumaça, PM2.5 e NO2/CO.',
      ],
      faqs: [
        { question: 'Em que temperatura uma grelha PTFE solta gases tóxicos?', answer: 'O limite contínuo é cerca de 260°C (500°F). Entre 260°C e 300°C acelera a degradação e acima de 350°C (662°F) ocorre pirólise rápida capaz de causar febre de polímeros e matar aves.' },
        { question: 'Telas de PTFE FDA 21 CFR 177.1550 podem ir no broiler?', answer: 'Não. A liberação FDA vale apenas dentro do limite térmico normal; broilers e chamas diretas superam facilmente 500°C–800°C.' },
        { question: 'Qual o melhor material para não grudar sob o broiler?', answer: 'Aço inox 304 ou 316 espesso, pré-aquecido, limpo com raspador sem cerdas e untado levemente com óleo de alto ponto de fumaça.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Revestimento PTFE vs. Aço Inox 304 Puro', threshold: 'Máx. PTFE: 260°C (500°F) | Pirólise: ≥350°C (662°F) | Broiler: 500°C–800°C+', details: 'O calor radiante supera o limite do PTFE liberando gases tóxicos; o inox 304 permanece inerte.' },
        safetyStandard: { organization: 'FDA / NSF / CDC', standard: 'FDA 21 CFR 177.1550, NSF/ANSI 51 e Guia CDC Polymer Fume Fever', citation: 'Define os limites de contato alimentar do PTFE frente aos perigos de superaquecimento.' },
        applianceSpecs: { parameter: 'Regra para Broiler e Grelha Alta Temperatura', guideline: 'Use inox 304/316 puro ou ferro fundido sob o broiler; nunca exponha PTFE acima de 260°C (500°F).' },
      },
      ...SHARED_LINKS['ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate'],
    },
  ],

  'zh-cn': [
    {
      slug: 'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      category: 'appliance-safety',
      item1: '催化链式商用烤炉（Pt/Pd 蜂窝芯）',
      item2: '传统无催化链式扒炉烤炉',
      winner: 'depends',
      verdict:
        '配置铂/钯（Pt/Pd）γ-氧化铝催化转换器的商用链式烤炉，可在 315°C–538°C 下通过无焰氧化削减 92%–98% 的可见油烟，满足 EPA Method 5G 与 SCAQMD Rule 1138 排放要求。但该结构高度依赖纪律化维护：若跳过每日 20 分钟空载高温烧除，积碳与矿物质灰烬会堵塞 1.5 mm 微通道，使静压背压超过 0.18 in. w.g.（引发文丘里燃气燃烧器缺氧窒息、触发 UL 197 / NFPA 96 第 8.2 节联锁停机，并使 CO 突破 OSHA 50 / NIOSH 35 / ACGIH 25 ppm 限值、丙烯醛超 0.10 ppm）。传统无催化链式烤炉不会发生催化剂烧结（>800°C）或背压窒息，但会将原始油脂烟雾（~39.5 MJ/kg）直排烟道，必须配备完整 NFPA 96 I 型排烟罩、UL 300 灭火系统及更高频的烟道除油。',
      table: [
        { aspect: '油烟净化机制', item1Value: '100–250 CPSI Pt/Pd 蜂窝芯（25–45 g/ft³）于 315°C–538°C 氧化甘油三酯与 CO（降烟 92%–98%）', item2Value: '无催化氧化；油烟、油脂气溶胶与丙烯醛直排 I 型排烟罩挡油板' },
        { aspect: '排放与消防规范', item1Value: '面向 EPA Method 5G 与 SCAQMD Rule 1138；须配 NFPA 96 第 8.2 节联锁及 10.2 节 Ansul R-102 喷头', item2Value: '必须配置完整 I 型烟道、UL 1046 挡油板及 UL 300 灭火；市区环保验收受限' },
        { aspect: '背压与燃烧器风险', item1Value: '积碳使 ΔP 从 0.04 飙至 >0.18–0.45 in. w.g.；文丘里火苗缺氧发黄', item2Value: '通道完全敞开，无蜂窝堵塞或背压熄火风险' },
        { aspect: 'CO 与丙烯醛暴露', item1Value: '清洁时很低；堵塞后飙升（超 OSHA 50 / NIOSH 35 / ACGIH 25 ppm CO 与 0.10 ppm 丙烯醛）', item2Value: '持续原始油烟需更大的 I 型烟罩捕集风速与补风量' },
        { aspect: '热损伤与自燃', item1Value: '油脂 315°C–370°C 自燃；>800°C 猛火会使 Pt/Pd 涂层永久烧结失效', item2Value: '无催化芯烧结隐患，但烟道油脂堆积易诱发闪燃火灾' },
        { aspect: '日常与季度维护', item1Value: '每日 20 分钟空载高温烧除 + 每季度超声波碱性清洗', item2Value: '无需高温烧除；依赖每日清渣盘、浸洗挡油板与定期刮洗烟道' },
      ],
      item1Pros: [
        '减少 92%–98% 可见油烟与异味，满足严苛城区环保及 SCAQMD Rule 1138 标准。',
        '严格每日烧除时可大幅降低下游 I 型排烟管道油脂沉积。',
        '在排放至室外前氧化破坏 VOCs 与丙烯醛。',
      ],
      item2Pros: [
        '零催化剂堵塞、零背压窒息、零 >800°C 烧结报废风险。',
        '前期成本更低，闭店流程更简单，无需每日 20 分钟高温空烧。',
        '省去季度超声波清洗停机及昂贵的 Pt/Pd 滤芯更换费。',
      ],
      useCases: [
        '邻近住宅或严控 PM2.5 的连锁汉堡店：选用催化链式烤炉并记录每日烧除日志。',
        '郊区高速门店或无严苛排放限值的老牌牛排馆：配大风量 I 型烟罩的传统链炉。',
        '出现黄焰、哨音或 ΔP >0.18 in. w.g.：立即锁气并检修催化芯。',
      ],
      safetyNotes: [
        '切勿跳过每日 20 分钟空载烧除，灰烬和积碳会迅速憋死燃气燃烧器。',
        '确保压差开关、Ansul R-102 湿化学喷头（NFPA 96 第 10.2 节）与 CO 报警器长期有效。',
        '燃气催化烤炉绝不是免烟道借口，仍须安装合规 NFPA 96 排烟与补风系统。',
      ],
      faqs: [
        { question: '催化链式商用烤炉可以不装排烟罩吗？', answer: '不可以。燃气燃烧仍产生 CO、NO2 与高温热量，且存在油脂起火风险，必须配备 NFPA 96 排烟系统、联动补风与 UL 300 / Ansul R-102 灭火装置。' },
        { question: '催化转换器为什么会提前报废？', answer: '两大元凶：一是跳过每日高温烧除导致 1.5 mm 微通道被积碳灰烬堵死（>0.18 in. w.g.）；二是油脂剧烈轰燃超 800°C 永久烧结 Pt/Pd γ-氧化铝涂层。' },
        { question: '为什么背压高于 0.18 in. w.g. 会引发 CO 超标？', answer: '孔道堵塞推高 Darcy-Weisbach 阻力，限制文丘里燃气燃烧器自然引射空气，导致不完全燃烧、蓝焰变黄，CO 与丙烯醛骤升。' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Pt/Pd γ-氧化铝催化芯 vs. 无过滤链炉烟道', threshold: '活性：315°C–538°C | 烧结：>800°C | 堵塞警戒：>0.18 in. w.g. ΔP', details: '100–250 CPSI 蜂窝芯洁净时可去除 92%–98% 油烟；堵塞后 CO 易超 OSHA 50 / NIOSH 35 / ACGIH 25 ppm。' },
        safetyStandard: { organization: 'NFPA / UL / EPA / SCAQMD / OSHA', standard: 'NFPA 96 第 8.2/10.2 节、UL 197、EPA Method 5G、SCAQMD Rule 1138 与 OSHA CO PEL', citation: '规范商用油烟氧化、压差联锁、Ansul R-102 灭火及 CO/丙烯醛（0.10 ppm）职业限值。' },
        applianceSpecs: { parameter: '预防性维护周期', guideline: '每日执行 20 分钟空载高温烧除，记录 ΔP 压差，每季度进行超声波碱性清洗。' },
      },
      ...SHARED_LINKS['catalytic-conveyor-broiler-vs-traditional-chain-broiler'],
    },
    {
      slug: 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle',
      category: 'container-material',
      item1: '硅胶内胆奶瓶（硬质塑料外壳）',
      item2: '一体式聚丙烯（PP）塑料奶瓶',
      winner: 'depends',
      verdict:
        '硅胶内胆奶瓶采用符合 FDA 21 CFR 177.2600 的铂金硫化液态硅胶（LSR）隔绝温热配方奶，避免奶液直接接触普通聚丙烯（PP）硬壁——《Nature Food》（Li 等，2020）实测 PP 奶瓶在 70°C–95°C 冲泡与消毒时最高可析出 1,620 万颗微塑料/升。但双层外壳也带来了 CPSC 召回 #26-530（2026 年 6 月 4 日：约 40,000 组 TOMY Boon NURSH 8 oz 粉红扎染 3 只装，型号 B11654，UPC 669028116546）所暴露的次生风险：外部装饰塑料壳起泡剥落造成婴儿窒息隐患。一体式透明 PP 奶瓶没有多层外壳脱皮风险且便于看刻度，但高温冲奶会直接触发微塑料脱落。',
      table: [
        { aspect: '奶液接触材质', item1Value: '铂金硫化 LSR 硅胶内胆（FDA 21 CFR 177.2600）；不接触硬质 PP 壁', item2Value: '聚丙烯（PP #5）；热水与热奶直接接触塑料壁' },
        { aspect: '微塑料释放（70°C–95°C）', item1Value: '将热奶封存于惰性硅胶袋内，显著降低 PP 微塑料暴露', item2Value: 'Li 等（2020，Nature Food）检出最高 1,620 万颗 PP 微塑料/L' },
        { aspect: '外壳起皮与窒息风险', item1Value: 'CPSC #26-530（Boon NURSH B11654）：粉红扎染外壳起泡剥落', item2Value: '无外层复合膜，但仍需检查刻度油墨是否磨损' },
        { aspect: '防胀气结构', item1Value: '内胆随吸吮自然扁缩，减少吞咽空气', item2Value: '依赖细小塑料导气管或阀门，难彻底晾干' },
        { aspect: '目视刻度与清洗', item1Value: '外壳部分遮挡内胆；每次须拆离内外两层清洗', item2Value: '全透明瓶身，查看奶量与奶垢一目了然' },
        { aspect: '小零件安全评估', item1Value: '剥落外壳碎片严禁让婴儿接触（16 CFR 1501 小零件测试筒标准）', item2Value: '喂养器具虽有 16 CFR § 1501.3 豁免，但破损瓶盖与气阀仍有窒息风险' },
      ],
      item1Pros: [
        '阻断热奶与硬质 PP 瓶壁接触，减少高温微塑料摄入。',
        '吸吮时自然收缩排气，无需难洗的导气细管。',
        '无装饰铂金硫化硅胶耐反复水煮与蒸汽消毒。',
      ],
      item2Pros: [
        '一体透明结构简单，无须拆装双层外壳。',
        '不存在类似 Boon NURSH 粉红扎染外壳脱皮隐患。',
        '轻便实惠，适配绝大多数温奶器与吸奶器。',
      ],
      useCases: [
        '需要防胀气且隔绝 PP 瓶壁：选购纯色素面硅胶内胆款并核对 CPSC #26-530 型号与条码。',
        '托育与外出要求快速检查：选一体透明款（优选 PPSU 或玻璃），并在玻璃/不锈钢壶中先调好温奶。',
        '持有 Boon NURSH 8 oz 粉红扎染 3 只装（B11654 / UPC 669028116546）：立即停用并申请 $22 抵用券或更换。',
      ],
      safetyNotes: [
        '每次蒸汽或洗碗机清洗后都要检查彩壳表面，若起泡、开裂或脱皮立即弃用。',
        '依据 Li 等（2020）建议，PP 部件消毒后须用玻璃或不锈钢容器存放的凉白开冲洗 3 次。',
        '定期检查奶嘴、瓶盖与硅胶袋是否被咬裂，防止碎片进入婴儿口中。',
      ],
      faqs: [
        { question: 'CPSC #26-530 召回涉及哪些 Boon NURSH 奶瓶？', answer: '涉及 2025 年 11 月至 2026 年 5 月在沃尔玛销售的约 40,000 组 TOMY Boon NURSH 8 oz 粉红扎染 3 只装（型号 B11654，UPC 669028116546），因外壳起泡剥落存在窒息风险。' },
        { question: '硅胶内胆奶瓶能 100% 杜绝微塑料吗？', answer: '它能隔离热奶与 PP 硬壁（2020《Nature Food》主要释放源）。但塑料锁环与奶嘴高温消毒后仍建议冷却冲洗。' },
        { question: '铂金硫化硅胶反复煮沸安全吗？', answer: '符合 FDA 21 CFR 177.2600（或 LFGB）的产品可反复煮沸和蒸汽消毒，无过氧化物副产物；但若发黏或撕裂须立即更换。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '铂金硫化 LSR 内胆 vs. 聚丙烯（PP #5）', threshold: 'PP 析出：最高 1,620 万颗/L（70°C–95°C）| LSR：FDA 21 CFR 177.2600', details: '硅胶内胆隔绝硬质 PP；装饰性塑料外壳需警惕起泡剥落窒息隐患（CPSC #26-530）。' },
        safetyStandard: { organization: 'FDA / CPSC / Nature Food', standard: 'FDA 21 CFR 177.2600、CPSC 召回 #26-530（2026-06-04）与 16 CFR Part 1501', citation: '涵盖反复使用硅胶可萃取物限值、B11654 剥落召回与婴幼儿小零件排查标准。' },
        applianceSpecs: { parameter: '安全冲泡与检查流程', guideline: '先在玻璃或不锈钢容器中调温再倒入奶瓶；每次清洗后排查外壳起泡脱皮与奶嘴撕裂。' },
      },
      ...SHARED_LINKS['silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle'],
    },
    {
      slug: 'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: '玻璃内胆不锈钢保温杯',
      item2: '无内衬 304 不锈钢真空保温杯',
      winner: 'item2',
      verdict:
        '日常通勤、户外运动与随身饮水，无内衬 18/8（304）不锈钢真空保温杯明显比“外钢内玻”保温杯更安全。正如 CPSC 召回 #26-475（2026 年 5 月 7 日：约 800 个 Analemma 24 oz 黑/白玻璃内胆不锈钢水杯，20 起破裂报告含 1 起口腔划伤）所警示的，不透明钢壳会完全遮盖内部细微裂纹、热冲击炸裂与碎屑，让一次普通跌落变成隐形口腔割伤和吞咽风险。透明高硼硅玻璃杯能立刻发现裂纹，而无内衬 304/316L 不锈钢则彻底消除碎裂风险，且在中性饮用水中镍析出远低于 CoE CM/Res(2020)9 限值。',
      table: [
        { aspect: '内胆碎裂与吞咽风险', item1Value: '极高隐形风险：CPSC #26-475 记录 20 起破裂及 1 起口腔受伤', item2Value: '跌落、磕碰或放冰块均零玻璃碎屑风险' },
        { aspect: '饮用前裂纹可见度', item1Value: '不透明钢壳完全遮蔽网状裂纹与瓶口崩瓷', item2Value: '一体钢壁不会碎裂，凹痕从外部一目了然' },
        { aspect: '耐热冲击能力', item1Value: '玻璃、垫圈与金属热膨胀差异易致突然爆裂', item2Value: '冰水直换沸茶也绝不热震破裂' },
        { aspect: '口感与金属接触', item1Value: '玻璃内壁零金属味，适合果汁与咖啡', item2Value: '304 装水无异味；长期久放强酸饮品可能微涩（Ni SRL：0.14 mg/kg）' },
        { aspect: '重量与抗摔性', item1Value: '双材质较重；硬地跌落一次即可能震碎内芯', item2Value: '更轻巧耐摔，适合通勤、登山与学生包' },
        { aspect: '召回与维护记录', item1Value: 'Analemma 24 oz（约 $250）召回退款或加装钢网', item2Value: '成熟稳妥，只需定期清洗硅胶密封圈' },
      ],
      item1Pros: [
        '玻璃内壁惰性无异味，不改变柠檬水或咖啡风味。',
        '长时间盛放酸性饮品也无金属离子析出。',
        '外壳可阻挡桌面轻微磕碰（不含硬地跌落）。',
      ],
      item2Pros: [
        '彻底防碎，消除隐形碎玻璃口腔割伤与误吞危险。',
        '承受沸水至冰水骤变，无内应力炸裂。',
        '更轻便易洗，摔落后不存在肉眼看不见的内部破碎。',
      ],
      useCases: [
        '通勤、健身房、徒步与儿童随行：务必选择无内衬 304/316L 不锈钢保温杯。',
        '仅放桌面装酸性咖啡/柠檬水：选择“透明”护套高硼硅玻璃杯（切忌不透明钢壳包裹）。',
        'Analemma 24 oz 黑/白玻璃内胆用户（2025.11–2026.02 售出）：立即停用并申请退款或钢网改装。',
      ],
      safetyNotes: [
        '玻璃内胆保温杯跌落后即使外观无损也绝不可继续饮用。',
        '一旦疑似内胆碎裂，立刻倒掉全部液体，切勿尝试过滤饮用。',
        '对镍敏感人群避免用 304 钢杯整夜盛放柠檬醋或强酸汤汁，可选 316L 或透明玻璃。',
      ],
      faqs: [
        { question: 'Analemma 24 oz 水杯为何被 CPSC #26-475 召回？', answer: '2026 年 5 月 7 日召回约 800 个售于 2025.11–2026.02 的 Analemma 24 oz 黑/白不锈钢外包玻璃内胆水杯，共接到 20 起破裂报告含 1 起口腔划伤。' },
        { question: '玻璃内胆保温杯装纯水比不锈钢更安全吗？', answer: '日常携带并不更安全。不透明钢壳让人无法在喝水前察觉裂纹；合格 304/316L 不锈钢对饮用水安全且彻底杜绝碎玻璃伤害。' },
        { question: '如何判断保温杯里的玻璃内胆是否碎了？', answer: '停止饮用，彻底倒空晾干后用手电筒直射杯底和杯口接缝，并轻摇听有无细碎异响；有任何怀疑立即停用。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '隐蔽玻璃内胆 vs. 一体 304（18/8）不锈钢', threshold: 'CPSC #26-475：20 起破裂/1 起口腔伤 | CoE CM/Res(2020)9 Ni SRL：0.14 mg/kg', details: '不透明钢壳隐藏摔落或拧盖造成的玻璃暗裂；无内衬 304/316L 消除碎屑误吞风险。' },
        safetyStandard: { organization: 'CPSC / CoE EDQM', standard: 'CPSC 召回 #26-475（2026-05-07）与 CoE CM/Res(2020)9（2024 第 2 版）', citation: '记录隐藏玻璃内胆割伤召回及食品接触金属特定释放限量。' },
        applianceSpecs: { parameter: '防暗裂选杯准则', guideline: '外带优选无内衬 304/316L 不锈钢；若用玻璃，务必选全透明高硼硅以随时查裂。' },
      },
      ...SHARED_LINKS['glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle'],
    },
    {
      slug: 'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle',
      category: 'container-material',
      item1: '304 不锈钢实壁奶瓶',
      item2: 'PPSU（聚苯砜）医用级奶瓶',
      winner: 'depends',
      verdict:
        '在高温消毒下，304 不锈钢实壁奶瓶与医用级 PPSU 均显著优于普通聚丙烯（PP）奶瓶，但各自侧重点不同。304 不锈钢可保证任何水温下零微塑料、零聚合物析出，从根源消除 PP 奶瓶热水中高达 1,620 万颗/L 的微塑料脱落问题（Li 等，2020，Nature Food）；缺点是不透明难读剩余奶量且导热快，需滴腕测温。PPSU 受 FDA 21 CFR 177.1655 监管，玻璃化转变温度 Tg 约 220°C，可承受 1,000 次以上蒸汽高温灭菌（121°C–134°C），同时兼具轻盈耐摔与琥珀色半透明读数优势。',
      table: [
        { aspect: '微塑料与聚合物析出', item1Value: '水煮、蒸汽或热水冲泡均零微塑料、零低聚物', item2Value: '高稳定性医用工程塑料，远胜普通 PP 抗热降解能力' },
        { aspect: '合规监管标准', item1Value: '304/316 不锈钢（CoE CM/Res(2020)9 参考）+ 硅胶奶嘴', item2Value: 'FDA 21 CFR 177.1655（聚砜树脂）+ FDA 21 CFR 177.2600 硅胶' },
        { aspect: '高温消毒耐受度', item1Value: '无限次水煮与洗碗机消毒不变形、不发雾', item2Value: 'Tg ~220°C；耐受 1,000+ 次高压/蒸汽灭菌（121°C–134°C）' },
        { aspect: '透明度与刻度读取', item1Value: '不透明，难以从外部确认剩奶量及奶垢', item2Value: '琥珀蜂蜜色半透明，精准读数与查污一目了然' },
        { aspect: '导热与微波炉禁忌', item1Value: '严禁微波；单层导热快，喂前务必手腕试温', item2Value: '外壁导热较慢；同样禁用微波防止局部烫嘴' },
        { aspect: '使用寿命与更换周期', item1Value: '瓶身经久耐用，仅需定期更换奶嘴与密封圈', item2Value: '建议约每 12 个月更换（出现划痕或发雾提前淘汰）' },
      ],
      item1Pros: [
        '瓶身 100% 无塑料，任何温度下零微塑料或双酚风险。',
        '耐摔耐刮无老化，多年复用不留藏污划痕。',
        '更换杯盖即可无缝升级为儿童不锈钢水杯。',
      ],
      item2Pros: [
        '琥珀色透明瓶身方便核对精确奶量与清洗死角。',
        'FDA 21 CFR 177.1655 医用级 Tg ~220°C，扛得住上千次蒸汽消毒。',
        '超轻耐摔，适合新生儿与托育场景。',
      ],
      useCases: [
        '追求每餐绝对零塑料接触：304/316L 不锈钢配 FDA 21 CFR 177.2600 铂金硫化硅胶奶嘴。',
        '早产儿、新生儿或托育需精准记录奶量：选择 PPSU 并按年更换。',
        '无论哪种材质，切勿用微波炉热奶并定期检查奶嘴与气阀。',
      ],
      safetyNotes: [
        '不锈钢奶瓶严禁进微波炉；PPSU 同样避免微波加热以防受热不均烫伤婴儿口腔。',
        '温奶后轻摇混匀并在手腕内侧滴试温度，单层不锈钢尤须注意。',
        '发现 PPSU 深刻划痕、裂纹或奶嘴啃裂应立即淘汰。',
      ],
      faqs: [
        { question: 'PPSU 奶瓶会像 PP 奶瓶一样脱落大量微塑料吗？', answer: '2020 年《Nature Food》研究测得 PP 瓶在 70°C–95°C 水中最高析出 1,620 万颗/L。PPSU 属 Tg 约 220°C 的医用聚砜（FDA 21 CFR 177.1655），耐蒸汽稳定性高得多，但唯独不锈钢与玻璃绝对零微塑料。' },
        { question: 'PPSU 奶瓶多久需要更换？', answer: '一般建议每 12 个月更换一次，若出现严重刷痕、发雾或裂纹需提前淘汰；不锈钢瓶身则仅需更换奶嘴与硅胶圈。' },
        { question: '304 不锈钢奶瓶怎么安全温奶？', answer: '请置于温水浴中复温，绝不可进微波炉。因金属导热快，喂前务必摇匀并在手腕内侧测温。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '304 不锈钢 vs. PPSU（聚苯砜，Tg ~220°C）', threshold: '蒸汽灭菌：121°C–134°C（1,000+ 次）| PP 基准：1,620 万颗/L', details: '不锈钢杜绝微塑料；PPSU 兼顾高 Tg 耐灭菌与半透明刻度可读性。' },
        safetyStandard: { organization: 'FDA / Nature Food / CoE EDQM', standard: 'FDA 21 CFR 177.1655（聚砜）、FDA 21 CFR 177.2600（硅胶）与 Li 等（2020）', citation: '界定食品级聚砜提取限值、铂金硫化硅胶要求与 PP 热释放对照。' },
        applianceSpecs: { parameter: '婴儿奶瓶安全温热与维护规范', guideline: '采用温水浴（禁用微波）、手腕试温，并每年更换磨损的 PPSU 瓶身。' },
      },
      ...SHARED_LINKS['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle'],
    },
    {
      slug: 'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
      category: 'cooking-method',
      item1: 'PTFE 涂层烤架 / 烤网',
      item2: '无涂层 304 不锈钢烤架',
      winner: 'item2',
      verdict:
        '在烤箱上火（Broiler）、商用明火烤炉及直火烧烤场景中，无涂层 304 不锈钢烤架全面碾压 PTFE 涂层烤架或烤网垫。尽管原生 PTFE 按 FDA 21 CFR 177.1550 在额定温度内可安全接触食品，但其连续使用上限仅约 260°C（500°F）。超过 260°C–300°C 即开始加速热降解，达 350°C（662°F）以上会迅速热解并释放含氟烟气，引发“聚合物烟热”（俗称特氟龙流感，对宠物鸟类可致命）。电热上火管与明火常高达 500°C–800°C+，因此无涂层 304 不锈钢拥有压倒性的安全余量。',
      table: [
        { aspect: '安全连续耐温上限', item1Value: '约 260°C（500°F）；超过 260°C–300°C 开始降解', item2Value: '轻松承受 500°C–800°C+ 辐射高温，无聚合物分解' },
        { aspect: '过热烟气与毒性', item1Value: '≥350°C 快速热解释放含氟气体（聚合物烟热；对鸟类致命）', item2Value: '任何烧烤温度下均零含氟毒烟' },
        { aspect: 'FDA / NSF 适用前提', item1Value: 'FDA 21 CFR 177.1550 / NSF/ANSI 51 仅限低于耐温上限时成立', item2Value: 'NSF/ANSI 51 认证级不锈钢覆盖全部高温炙烤区间' },
        { aspect: '防刮与掉皮风险', item1Value: '金属夹与钢刷易刮落 PTFE 涂层碎屑混入食物', item2Value: '无涂层金属随便使用钢夹与无刷毛刮刀' },
        { aspect: '直火与上火炙烤', item1Value: '严禁置于发热管正下方或炭火/燃气明火上', item2Value: '安全适用于红外烤炉、明火及烤箱上火炙烤' },
        { aspect: '高温除垢清洗', item1Value: '无法高温烧油除碳，忌硬质清洁球', item2Value: '可高温烧除残垢、碱水浸泡及商用洗碗机直洗' },
      ],
      item1Pros: [
        '仅在低温或间接热源（<260°C）下防粘娇嫩鱼肉。',
        '低温区可防细碎蔬菜滑落格栅。',
        '冷却后轻便易用软海绵擦洗。',
      ],
      item2Pros: [
        '彻底杜绝 PTFE 热解毒烟、聚合物烟热及宠物鸟致死风险。',
        '在 500°C–800°C+ 辐射上火与明火下绝不脱皮。',
        '耐受金属夹具、高温烧焦清理与洗碗机数十年。',
      ],
      useCases: [
        '一切烤箱上火 Broiler、商用红外烤炉及直火烧烤：一律使用无涂层 304/316 不锈钢（或养好的铸铁）。',
        '间接低温区怕粘鱼蔬：微抹高烟点油的 304 不锈钢穿孔盘即可，勿将 PTFE 放上明火。',
        '养鸟家庭：请彻底移走所有 PTFE 烤网与不粘烤垫。',
      ],
      safetyNotes: [
        '空置的 PTFE 烤网在 Broiler 下数分钟即破 350°C；如闻到刺鼻烟味立即通风并转移人员与鸟类。',
        '严禁用钢丝刷刮擦 PTFE 表面；起泡、剥落立即丢弃。',
        '高温炙烤时务必开启外排抽油烟机，排除油烟、PM2.5 及燃气 NO2/CO。',
      ],
      faqs: [
        { question: 'PTFE 涂层烤网在什么温度下释放毒烟？', answer: '连续安全上限约 260°C（500°F），260°C–300°C 开始分解，350°C（662°F）及以上快速热解释放含氟气体，可引发聚合物烟热并致宠物鸟死亡。' },
        { question: '符合 FDA 21 CFR 177.1550 的 PTFE 烤垫能放烤箱 Broiler 下吗？', answer: '不能。该法规仅涵盖额定工作温度内接触食品；烤箱上火发热管和明火常超 500°C–800°C，远远突破 260°C 上限。' },
        { question: '烤箱炙烤不用 PTFE 怎么防粘？', answer: '选用厚实 304/316 不锈钢烤架，充分预热、用无钢丝刮刀清理干净后薄刷一层高烟点油（如牛油果油或精炼红花油）。' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'PTFE 氟聚合物涂层 vs. 无涂层 304 不锈钢', threshold: 'PTFE 上限：260°C（500°F）| 快速热解：≥350°C | 上火区：500°C–800°C+', details: '直火辐射远超 PTFE 耐温极限导致含氟烟气；304 不锈钢零涂层失稳风险。' },
        safetyStandard: { organization: 'FDA / NSF / CDC', standard: 'FDA 21 CFR 177.1550、NSF/ANSI 51 与 CDC 聚合物烟热指南', citation: '明确全氟树脂食品接触前提及高温分解健康风险。' },
        applianceSpecs: { parameter: '高温炙烤烤架选用准则', guideline: '直火与 Broiler 下仅用 304/316 不锈钢或铸铁；切勿在 260°C（500°F）以上使用 PTFE。' },
      },
      ...SHARED_LINKS['ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate'],
    },
  ],

  ja: [
    {
      slug: 'catalytic-conveyor-broiler-vs-traditional-chain-broiler',
      category: 'appliance-safety',
      item1: '触媒付きコンベアブロイラー（Pt/Pd ハニカム）',
      item2: '従来の無触媒チェーンブロイラー',
      winner: 'depends',
      verdict:
        '白金／パラジウム（Pt/Pd）γ-アルミナ触媒コンバーターを備えた業務用コンベアブロイラーは、315°C〜538°C の無炎酸化で可視油煙を 92%〜98% 削減し、EPA Method 5G や SCAQMD Rule 1138 の規制適合を助けます。しかし運用規律が不可欠で、毎日 20 分の空運転サーマルバーンアウトを怠ると煤と灰分が 1.5 mm セルを目詰まりさせ、静圧が 0.18 in. w.g. を超えてベンチュリガスバーナーが酸欠・失火し（UL 197 / NFPA 96 Sec 8.2 インターロック作動）、CO が OSHA 50 / NIOSH 35 / ACGIH 25 ppm、アクロレインが 0.10 ppm を上回る危険があります。従来型は触媒焼結（>800°C）や目詰まりの恐れがない一方、生の油脂煙（約 39.5 MJ/kg）がダクトへ直行するため、NFPA 96 Type I フード・UL 300 消火・高頻度のダクト清掃が必須です。',
      table: [
        { aspect: '油煙・油脂低減方式', item1Value: '100〜250 CPSI Pt/Pd ハニカム（25〜45 g/ft³）が 315°C〜538°C で酸化（92%〜98% 削減）', item2Value: '触媒酸化なし。生煙・油脂蒸気・アクロレインが Type I バッフルへ直行' },
        { aspect: '排ガス・消防基準', item1Value: 'EPA Method 5G / SCAQMD Rule 1138 対応。NFPA 96 Sec 8.2 と Ansul R-102（Sec 10.2）必須', item2Value: 'NFPA 96 Type I ダクト・UL 1046 バッフル・UL 300 消火必須。都市部の PM 規制に注意' },
        { aspect: '背圧・バーナー失火', item1Value: '目詰まりで ΔP が 0.04 → >0.18〜0.45 in. w.g. へ上昇し、青炎が黄炎化', item2Value: '触媒コアが無いため流路閉塞や背圧失火の心配なし' },
        { aspect: 'CO・アクロレイン曝露', item1Value: '清掃時は低濃度。閉塞時は急増（CO >OSHA 50/NIOSH 35/ACGIH 25 ppm、アクロレイン >0.10 ppm）', item2Value: '常時生煙が出るため強力な Type I 排気風速と給気が必要' },
        { aspect: '熱損傷・自然発火', item1Value: '油脂は 315°C〜370°C で自然発火。>800°C 火災で Pt/Pd 層が永久焼結', item2Value: '焼結対象はないがダクト内油脂蓄積で火災リスクが上昇' },
        { aspect: '日常・定期保全', item1Value: '毎日 20 分の空運転バーンアウト＋四半期ごとのアルカリ超音波洗浄', item2Value: 'バーンアウト不要。毎日の受け皿清掃・バッフル洗浄・定期ダクト清掃に依存' },
      ],
      item1Pros: [
        '可視油煙・臭気を 92%〜98% 削減し、都市部の厳しい排煙基準に適合しやすい。',
        '毎日焼却すれば下流 Type I ダクト内の油脂付着を大幅に抑えられる。',
        'VOC やアクロレインを外部放出前に酸化分解できる。',
      ],
      item2Pros: [
        '触媒の目詰まり・背圧による黄炎化・>800°C 焼結リスクがゼロ。',
        '導入費が低く、毎日の 20 分空運転手順も不要。',
        '四半期の超音波洗浄や高価な Pt/Pd カートリッジ交換費が発生しない。',
      ],
      useCases: [
        '住宅近接や厳格な PM 規制地域のチェーン店：毎日のバーンアウト記録を前提に触媒型を導入。',
        '郊外店舗や従来ダクト設備のステーキ店：余裕ある Type I フード付き従来型。',
        '黄炎や ΔP >0.18 in. w.g. が出た場合：直ちにガスを遮断し触媒コアを点検。',
      ],
      safetyNotes: [
        '毎日の 20 分空運転バーンアウトを省かないでください。煤と灰分がバーナーを急速に窒息させます。',
        '差圧スイッチ・Ansul R-102 ノズル（NFPA 96 Sec 10.2）・CO 警報器の正常動作を常時確認してください。',
        'ガス式触媒ブロイラーはダクトレス免除の対象ではなく、NFPA 96 排気と給気が引き続き必須です。',
      ],
      faqs: [
        { question: '触媒付きコンベアブロイラーは排気フード無しで使えますか？', answer: 'いいえ。ガス燃焼により CO・NO2・熱が発生し油脂発火リスクもあるため、NFPA 96 準拠排気・連動給気・UL 300/Ansul R-102 消火設備が必須です。' },
        { question: '触媒コンバーターが早期に壊れる主な原因は？', answer: '日々のバーンアウト省略による 1.5 mm セル閉塞（>0.18 in. w.g.）と、800°C 超の油脂ファイアによる γ-アルミナ／Pt/Pd 層の焼結です。' },
        { question: '静圧が 0.18 in. w.g. を超えるとなぜ CO が急増しますか？', answer: 'Darcy-Weisbach 抵抗増大でベンチュリバーナーの一次空気吸引が不足し、不完全燃焼と黄炎化を招いて CO・アクロレインが急上昇します。' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Pt/Pd γ-アルミナ触媒 vs. 無触媒ダクト排気', threshold: '活性：315°C〜538°C | 焼結：>800°C | 閉塞上限：>0.18 in. w.g. ΔP', details: '清浄時は 92%〜98% 消煙。目詰まり時は CO が OSHA 50 / NIOSH 35 / ACGIH 25 ppm を超えやすくなります。' },
        safetyStandard: { organization: 'NFPA / UL / EPA / SCAQMD / OSHA', standard: 'NFPA 96 Sec 8.2・10.2、UL 197、EPA Method 5G、SCAQMD Rule 1138、OSHA CO PEL', citation: '油煙酸化・差圧インターロック・Ansul R-102・CO/アクロレイン（0.10 ppm）許容濃度を規定。' },
        applianceSpecs: { parameter: '予防保全スケジュール', guideline: '毎日 20 分の空運転バーンアウト・ΔP 記録・四半期ごとの超音波アルカリ洗浄を実施。' },
      },
      ...SHARED_LINKS['catalytic-conveyor-broiler-vs-traditional-chain-broiler'],
    },
    {
      slug: 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle',
      category: 'container-material',
      item1: 'シリコーンパウチ哺乳瓶（硬質プラ外殻）',
      item2: '一体型プラスチック（PP）哺乳瓶',
      winner: 'depends',
      verdict:
        'FDA 21 CFR 177.2600 適合の白金硬化液状シリコーンゴム（LSR）内袋を備えた哺乳瓶は、温かいミルクと硬質ポリプロピレン（PP）壁との直接接触を防ぎます。PP 哺乳瓶は 70°C〜95°C の調乳・消毒で最大 1,620 万個/L のマイクロプラスチックを放出することが Nature Food（Li et al., 2020）で報告されています。ただし二重構造には CPSC リコール #26-530（2026年6月4日：Boon NURSH 8 oz ピンクタイダイ 3本組 約40,000点、型番 B11654、UPC 669028116546）で判明した外殻塗装の膨れ・剥がれによる誤飲窒息リスクがあります。一体型 PP 瓶は外殻剥離の心配が無く目盛りも見やすい反面、熱水による微粒子放出対策が必要です。',
      table: [
        { aspect: 'ミルク接触面', item1Value: '白金硬化 LSR シリコーン内袋（FDA 21 CFR 177.2600）。硬質 PP 非接触', item2Value: 'ポリプロピレン（PP #5）。熱水・ミルクが直接接触' },
        { aspect: 'マイクロプラスチック（70〜95°C）', item1Value: '不活性シリコーン袋で PP 壁からの溶出・剥離を大幅抑制', item2Value: 'Li et al.（2020, Nature Food）で最大 1,620 万個/L 検出' },
        { aspect: '外装剥離・窒息リスク', item1Value: 'CPSC #26-530（B11654）：装飾外殻の膨れ・剥がれでリコール', item2Value: '単層無塗装で剥離リスク低。印刷目盛りの摩耗のみ点検' },
        { aspect: 'コリック対策', item1Value: '授乳に合わせて内袋が縮み、空気の飲み込みを軽減', item2Value: '細い通気チューブや弁が必要で乾燥・洗浄がやや煩雑' },
        { aspect: '残量確認と洗浄', item1Value: '外殻で一部見えにくく、毎回分解洗浄が必須', item2Value: '全面透明で残量や洗い残しを一目で確認可能' },
        { aspect: '小部品安全基準', item1Value: '剥がれた膜片は乳児に危険（16 CFR 1501 シリンダー基準）', item2Value: '16 CFR § 1501.3 免除枠でも破損キャップ・弁は誤飲危険あり' },
      ],
      item1Pros: [
        '熱いミルクが PP 硬質壁に触れず、マイクロプラスチック曝露を減らせる。',
        '内袋が自然に縮むため細い通気管なしでガスを軽減。',
        '無装飾の白金硬化シリコーンは煮沸・蒸気消毒に強い。',
      ],
      item2Pros: [
        '一体型透明で外殻を分解せずに素早く洗浄・計量可能。',
        'Boon NURSH ピンクタイダイのような外装剥離リスクがない。',
        '軽量・安価で多くの調乳器・搾乳器に適合。',
      ],
      useCases: [
        'PP 非接触とコリック対策を両立：無地単色外殻を選び、型番/UPC を CPSC #26-530 と照合。',
        '保育園や外出時の時短管理：一体型（できれば PPSU やガラス）＋ガラス・ステンレス容器での事前調乳。',
        'Boon NURSH 8 oz ピンクタイダイ 3本組（B11654 / UPC 669028116546）：直ちに使用中止し $22 クレジット等を申請。',
      ],
      safetyNotes: [
        '装飾プラ外殻は食洗機・蒸気消毒のたびに膨れや剥がれがないか点検し、異常があれば廃棄してください。',
        'Li et al.（2020）の推奨に従い、消毒後の PP 部品はガラス・ステンレス容器で冷ました湯冷ましで 3 回すすいでください。',
        '噛み跡や裂け目のある乳首・袋・キャップは誤飲防止のため即交換してください。',
      ],
      faqs: [
        { question: 'CPSC #26-530 リコール対象の Boon NURSH はどれですか？', answer: '2025年11月〜2026年5月に Walmart で販売された約40,000点の Boon NURSH 8 oz ピンクタイダイ 3本組（型番 B11654、UPC 669028116546）で、外殻の膨れ・剥がれが理由です。' },
        { question: 'シリコーンパウチ哺乳瓶はマイクロプラスチックを完全に防げますか？', answer: '主な放出源である PP 硬質壁（2020 Nature Food）とミルクの接触を遮断できます。ただしプラ製リングや乳首は消毒後に冷却すすぎを行うのが安心です。' },
        { question: '白金硬化シリコーンは煮沸消毒しても安全ですか？', answer: 'FDA 21 CFR 177.2600（または LFGB）適合品は過酸化物副生成物がなく反復煮沸に耐えます。ベタつきや亀裂が出たら交換してください。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '白金硬化 LSR 内袋 vs. ポリプロピレン（PP #5）', threshold: 'PP 放出：最大 1,620 万個/L（70〜95°C）| LSR：FDA 21 CFR 177.2600', details: '内袋が硬質 PP 接触を遮断。装飾外殻は膨れ・剥離による窒息懸念（CPSC #26-530）に注意。' },
        safetyStandard: { organization: 'FDA / CPSC / Nature Food', standard: 'FDA 21 CFR 177.2600、CPSC リコール #26-530（2026年6月4日）、16 CFR Part 1501', citation: '反復使用シリコーン溶出基準、B11654 外殻剥離警告、乳児小部品評価を網羅。' },
        applianceSpecs: { parameter: '安全な調乳・点検手順', guideline: 'ガラス・ステンレスで調乳・冷却後に移し替え、毎回外殻の膨れや裂け目を点検。' },
      },
      ...SHARED_LINKS['silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle'],
    },
    {
      slug: 'glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle',
      category: 'container-material',
      item1: 'ガラス内瓶付きステンレス保温ボトル',
      item2: '無裏打ち 304 ステンレス真空ボトル',
      winner: 'item2',
      verdict:
        '毎日の持ち運びや外出先では、無裏打ち 18/8（304）ステンレス真空ボトルの方が、ステンレス外殻の中に割れやすいガラス内瓶を隠したボトルより明らかに安全です。CPSC リコール #26-475（2026年5月7日：Analemma 24 oz 黒/白 約800本、破損報告20件・口腔負傷1件）が示したように、不透明な金属外殻は内部のひび割れ・熱衝撃破損・破片の混入を完全に隠してしまうため、普段の落下が深刻な切創・誤飲リスクに直結します。透明なホウケイ酸ガラスなら亀裂が即座に見え、無裏打ち 304/316L ステンレスなら割れる心配ゼロで水に対するニッケル溶出も CoE CM/Res(2020)9 基準を大きく下回ります。',
      table: [
        { aspect: '破損・ガラス片誤飲リスク', item1Value: '高い隠れリスク：CPSC #26-475 で破損20件・口腔負傷1件を確認', item2Value: '落下・衝撃・氷投入でもガラス片リスクゼロ' },
        { aspect: '亀裂の視認性', item1Value: '不透明な外殻が細かなヒビや欠けを飲む直前まで隠蔽', item2Value: '一体金属は粉砕せず、凹みも外側から即判明' },
        { aspect: '熱衝撃耐性', item1Value: 'ガラス・パッキン・金属の膨張差で突然割れる恐れ', item2Value: '氷水から沸騰茶まで急激な温度差でも破損なし' },
        { aspect: '風味・金属接触', item1Value: 'ガラス面は酸性の柑橘やコーヒーでも金属臭ゼロ', item2Value: '304 は水に中立。強酸飲料の長時間保存は金属味が出る場合あり（Ni SRL：0.14 mg/kg）' },
        { aspect: '重量・耐衝撃性', item1Value: '二重素材で重く、硬い床への一回の落下で破損し得る', item2Value: '軽量頑丈で通勤・登山・通学に最適' },
        { aspect: 'リコール実績', item1Value: 'Analemma 24 oz（約$250）が返金またはメッシュ改修対象', item2Value: '実績豊富な構造。パッキン洗浄と強い凹み確認のみで運用可能' },
      ],
      item1Pros: [
        'ガラス内面でレモン水・コーヒーに金属味がつかない。',
        '強酸飲料を長く入れても金属イオン溶出がゼロ。',
        '机上での軽い接触程度は外殻でガードできる。',
      ],
      item2Pros: [
        '割れないため隠れたガラス破片による口内負傷・誤飲を完全排除。',
        '熱衝撃に強く沸騰水〜氷水で割れない。',
        '軽く洗いやすく、落下後に見えない内部破損が残らない。',
      ],
      useCases: [
        '通勤・ジム・登山・子ども用：常に無裏打ち 304/316L ステンレスボトルを選択。',
        'デスク限定で酸性飲料の純粋な味を重視：不透明鋼殻ではなく「透明」なホウケイ酸ガラスを使用。',
        'Analemma 24 oz 黒/白（2025年11月〜2026年2月購入）：直ちに使用中止し返金または改修キットを請求。',
      ],
      safetyNotes: [
        '落下させたガラス内瓶ボトルは外観が無傷でも絶対に再使用しないでください。',
        '内部が割れた場合は中身をすべて廃棄し、濾して飲む行為は厳禁です。',
        'ニッケル過敏な方は強酸飲料の長時間保存に 304 を避け、316L または透明ガラスを選んでください。',
      ],
      faqs: [
        { question: 'Analemma 24 oz ボトルがリコールされた理由は（CPSC #26-475）？', answer: '2026年5月7日発表。2025年11月〜2026年2月販売のガラス内瓶付き黒/白ステンレスボトル約800本で、20件の破損と1件の口腔負傷が報告されたためです。' },
        { question: 'ガラス内瓶ボトルはステンレスボトルより安全ですか？', answer: '日常携帯では逆です。不透明な外殻が亀裂を隠してしまいます。飲料水なら無裏打ち 304/316L ステンレスの方が破片リスクゼロで安全です。' },
        { question: '内部のガラスが割れているか確認する方法は？', answer: '飲まずに中身を空けて乾かし、ライトで底と口元を照らしながらシャリシャリという異音を確認してください。少しでも怪しければ廃棄してください。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '隠蔽ガラス内瓶 vs. 無裏打ち 304（18/8）ステンレス', threshold: 'CPSC #26-475：破損20件・負傷1件 | CoE CM/Res(2020)9 Ni SRL：0.14 mg/kg', details: '不透明外殻は落下や蓋のトルクによる内瓶割れを隠蔽します。304/316L なら破片誤飲ゼロ。' },
        safetyStandard: { organization: 'CPSC / CoE EDQM', standard: 'CPSC リコール #26-475（2026年5月7日）、CoE CM/Res(2020)9（2024年第2版）', citation: '隠れたガラス内瓶負傷リコールと食品接触金属の溶出限度を記載。' },
        applianceSpecs: { parameter: '隠れ破損防止ルール', guideline: '持ち歩きは無裏打ち 304/316L 一択。ガラスを使う場合は必ず透明なホウケイ酸を選択。' },
      },
      ...SHARED_LINKS['glass-lined-insulated-bottle-vs-unlined-304-stainless-bottle'],
    },
    {
      slug: 'solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle',
      category: 'container-material',
      item1: '304 ステンレス製哺乳瓶',
      item2: 'PPSU（ポリフェニルサルホン）哺乳瓶',
      winner: 'depends',
      verdict:
        '高温消毒下では、304 ステンレスと医療グレード PPSU のどちらも一般的なポリプロピレン（PP）哺乳瓶を大きく上回りますが、強みが異なります。304 ステンレスはいかなる温度でもマイクロプラスチックと樹脂溶出物が完全ゼロとなり、PP 哺乳瓶で報告された最大 1,620 万個/L の粒子放出（Li et al., 2020, Nature Food）を根本から回避できます。ただし不透明で熱伝導が速いため手首での温度確認が必須です。FDA 21 CFR 177.1655 準拠の PPSU はガラス転移温度 Tg 約 220°C を持ち、1,000 回以上の蒸気滅菌（121°C〜134°C）に耐えながら軽量・非破損で琥珀色の半透明視認性を備えています。',
      table: [
        { aspect: 'マイクロプラスチック・溶出', item1Value: '煮沸・蒸気・熱水調乳すべてで完全ゼロ', item2Value: '高安定医療熱可塑性樹脂。PP に比べ熱劣化が大幅に少ない' },
        { aspect: '法規制・基準', item1Value: '304/316 ステンレス（CoE CM/Res(2020)9 準拠）＋シリコーン乳首', item2Value: 'FDA 21 CFR 177.1655（ポリサルホン）＋FDA 21 CFR 177.2600 シリコーン' },
        { aspect: '高温消毒耐性', item1Value: '回数無制限で変形・白濁・劣化なし', item2Value: 'Tg 約 220°C。121°C〜134°C の蒸気／オートクレーブ 1,000 回超に耐性' },
        { aspect: '透明度・目盛り確認', item1Value: '不透明。残量や汚れは蓋を開けて確認', item2Value: '琥珀半透明で正確な目盛りとミルク膜を即座に確認可能' },
        { aspect: '熱伝導・電子レンジ', item1Value: 'レンジ厳禁。単層は外側が熱くなりやすいため手首確認必須', item2Value: '表面熱伝導は穏やか。加熱ムラ火傷防止のためレンジ非推奨' },
        { aspect: '寿命・交換目安', item1Value: '本体は半永久的。乳首とパッキンのみ定期交換', item2Value: '約 12 か月ごとの交換推奨（傷・白濁があれば前倒し）' },
      ],
      item1Pros: [
        '本体プラスチック完全ゼロで、いかなる熱でも微粒子溶出なし。',
        '割れ・錆・傷に極めて強く、長期使用でも汚れが溜まりにくい。',
        '飲み口交換でストローマグ等へ長く移行できる。',
      ],
      item2Pros: [
        'ハニーアンバーの透明感で飲んだ量と洗浄状態を正確に確認可能。',
        'FDA 21 CFR 177.1655・Tg 約 220°C で 1,000 回以上の蒸気消毒に適合。',
        '超軽量かつ割れないため新生児や保育園持ち込みに最適。',
      ],
      useCases: [
        '毎回の授乳でプラスチック完全回避を優先：304/316L ステンレス＋FDA 21 CFR 177.2600 白金硬化シリコーン乳首。',
        '新生児や保育園で正確な哺乳量管理が必須：PPSU を選び毎年更新。',
        'どちらの素材も電子レンジ加熱を避け、乳首や弁の破損を定期点検。',
      ],
      safetyNotes: [
        'ステンレス瓶はレンジ厳禁。PPSU も加熱ムラによる口内火傷を防ぐため湯煎で温めてください。',
        '軽く振り混ぜて手首内側で必ず温度を確認してください（特に単層ステンレス）。',
        '深い傷や亀裂の入った PPSU や噛み裂いた乳首は直ちに廃棄してください。',
      ],
      faqs: [
        { question: 'PPSU 哺乳瓶は PP のようにマイクロプラスチックを出しますか？', answer: 'Nature Food（2020）で PP は 70°C〜95°C で最大 1,620 万個/L を放出しました。PPSU は FDA 21 CFR 177.1655 の高 Tg（約 220°C）医療樹脂で蒸気耐久が段違いですが、完全ゼロはステンレスとガラスだけです。' },
        { question: 'PPSU 哺乳瓶の交換時期は？', answer: '一般的には約 12 か月ごと、または白濁・深い傷・ヒビが出た時点で交換します。ステンレス本体は乳首・パッキン交換のみで長期間使えます。' },
        { question: '304 ステンレス哺乳瓶で母乳を温めても安全ですか？', answer: '湯煎なら安全です（レンジは不可）。金属は熱が伝わりやすいため、必ず混ぜて手首内側で温度を確認してください。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '304 ステンレス vs. PPSU（ポリフェニルサルホン・Tg 約 220°C）', threshold: '滅菌：121°C〜134°C（1,000回超）| PP 基準：1,620 万個/L', details: 'ステンレスは微粒子ゼロ、PPSU は高 Tg 耐滅菌性と半透明視認性を両立。' },
        safetyStandard: { organization: 'FDA / Nature Food / CoE EDQM', standard: 'FDA 21 CFR 177.1655（ポリサルホン）、FDA 21 CFR 177.2600（シリコーン）、Li et al.（2020）', citation: '食品接触ポリサルホン溶出試験、白金硬化シリコーン基準、PP 比較データ。' },
        applianceSpecs: { parameter: '安全な調乳・衛生基準', guideline: '湯煎を使用（レンジ禁止）、手首で試温、傷のある PPSU は年単位で交換。' },
      },
      ...SHARED_LINKS['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle'],
    },
    {
      slug: 'ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate',
      category: 'cooking-method',
      item1: 'PTFE コーティング焼き網・グリル網',
      item2: '無塗装 304 ステンレス焼き網',
      winner: 'item2',
      verdict:
        'オーブンのブロイラー（上火焼き）、業務用サラマンダー、直火グリルでは、無塗装の 304 ステンレス焼き網が PTFE コーティング網やマットを大きく上回ります。未使用 PTFE 自体は FDA 21 CFR 177.1550 に適合しますが、連続使用上限は約 260°C（500°F）に過ぎません。260°C〜300°C で劣化が加速し、350°C（662°F）以上では急速熱分解してフッ素系ガスが発生し、ポリマーヒューム熱（テフロン熱）を引き起こしペットの鳥には致命的です。上火ヒーターや直火は 500°C〜800°C 超に達するため、無塗装 304 ステンレスが安全面で圧倒的に優位です。',
      table: [
        { aspect: '連続耐熱上限', item1Value: '約 260°C（500°F）。260°C〜300°C 超で分解加速', item2Value: '500°C〜800°C+ の輻射熱にも樹脂劣化なしで耐性' },
        { aspect: '過熱ガス・毒性リスク', item1Value: '≥350°C でフッ素系ガス発生（ポリマーヒューム熱・鳥類に致命的）', item2Value: 'あらゆる高温炙り条件でフッ素系ガス発生ゼロ' },
        { aspect: 'FDA / NSF 適合範囲', item1Value: 'FDA 21 CFR 177.1550 / NSF/ANSI 51 は上限温度内のみ有効', item2Value: 'NSF/ANSI 51 準拠ステンレスで全高温調理域をカバー' },
        { aspect: '傷・剥離耐性', item1Value: '金属トングやブラシで PTFE 片が食材へ剥離', item2Value: '金属トング・毛なしスクレーパーで剥離心配なし' },
        { aspect: '直火・サラマンダー使用', item1Value: '赤熱ヒーター直下・炭火・ガス直火は危険', item2Value: '赤外線・サラマンダー・直火グリルすべて安全' },
        { aspect: '高温洗浄・焼き切り', item1Value: '油汚れ焼き切り不可、研磨たわし厳禁', item2Value: '焼き切り・アルカリ浸け置き・業務用食洗機OK' },
      ],
      item1Pros: [
        '低温・間接加熱（<260°C）に限定すれば繊細な魚が付きにくい。',
        '低温間接ゾーンで小さな野菜の落下を防げる。',
        '冷めた後は軽く柔らかいスポンジで洗える。',
      ],
      item2Pros: [
        'PTFE 熱分解ガス・ポリマーヒューム熱・鳥類致死リスクを完全排除。',
        '500°C〜800°C+ のサラマンダー・直火でも剥離ゼロ。',
        '金属器具・焼き切り・業務用食洗機に数十年耐える。',
      ],
      useCases: [
        'オーブン上火・業務用サラマンダー・直火グリル：無塗装 304/316 ステンレスまたはシーズニング済み鋳鉄一択。',
        '間接低温ゾーンで魚・野菜を焼く場合：高煙点油を薄く塗った穴あきステンレス皿を使用。',
        '鳥を飼っている家庭：PTFE 製の焼き網・グリルマットはすべて排除。',
      ],
      safetyNotes: [
        '空の PTFE 網をブロイラー下へ置くと数分で 350°C を突破します。異臭・白煙が出たら即換気し人と鳥を退避。',
        'PTFE 面をワイヤーブラシでこすらず、膨れ・剥離があれば廃棄。',
        '高温焼きでは必ずレンジフードを稼働し、油煙・PM2.5・ガス由来の NO2/CO を屋外排気。',
      ],
      faqs: [
        { question: 'PTFE 焼き網が有害ガスを出す温度は？', answer: '連続使用上限は約 260°C（500°F）です。260°C〜300°C で分解が始まり、350°C（662°F）以上で急速熱分解してフッ素系ガスが発生し、ポリマーヒューム熱や鳥類の死亡事故を招きます。' },
        { question: 'FDA 21 CFR 177.1550 の PTFE グリルマットは上火で使えますか？', answer: '使えません。同規定は本来の耐熱上限内での接触のみを認めており、上火ヒーターや直火は容易に 500°C〜800°C を超えます。' },
        { question: 'PTFE 無しで焦げ付きを防ぐ安全な焼き網は？', answer: '厚手の無塗装 304/316 ステンレス網を十分予熱し、毛なしスクレーパーで清掃後、高煙点油（アボカド油等）を薄く塗布する方法が最も安全です。' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'PTFE フッ素樹脂塗装 vs. 無塗装 304 ステンレス', threshold: 'PTFE 上限：260°C（500°F）| 急速熱分解：≥350°C | ブロイラー：500°C〜800°C+', details: '輻射熱が PTFE 上限を超えて有害ガスを発生。304 ステンレスは被膜劣化ゼロ。' },
        safetyStandard: { organization: 'FDA / NSF / CDC', standard: 'FDA 21 CFR 177.1550、NSF/ANSI 51、CDC ポリマーヒューム熱ガイド', citation: '意図された温度域での適合と高温熱分解時の健康被害リスクを規定。' },
        applianceSpecs: { parameter: '高温ブロイラー用焼き網の選定基準', guideline: '直火・上火は必ず 304/316 ステンレスか鋳鉄を使用し、260°C（500°F）超で PTFE を使わない。' },
      },
      ...SHARED_LINKS['ptfe-coated-broiler-grate-vs-304-stainless-broiler-grate'],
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
    const filtered = existing.filter((item) => !wave129Slugs.includes(item.slug));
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
    console.log('src/data/specs/compare.cjs already contains all 5 Wave 129 entries.');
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

module.exports = { wave129Slugs, DATA_BY_LOCALE };
