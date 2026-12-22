#!/usr/bin/env node
/**
 * Wave 128 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (191 -> 194 / 970 localized articles):
 *   1. commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide
 *   2. boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide
 *   3. analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-22';
const AUTHOR = 'IsItKitchenSafe';

function prefixUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

const GUIDES = {
  en: [
    {
      slug: 'commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide',
      title: 'Commercial Conveyor Broiler Catalytic Safety: Pt/Pd Choke, Grease Autoignition & NFPA 96',
      excerpt: 'Complete engineering safety guide to commercial conveyor charbroiler catalytic converters: Pt/Pd washcoat oxidation, Darcy-Weisbach flue choking (>0.18 in. w.g.), OSHA/NIOSH/ACGIH CO & acrolein limits, >800°C thermal sintering, and NFPA 96 Sec 10.2 suppression.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'High-volume quick-service conveyor charbroilers cook 400 to 1,400 burger patties per hour under intense lipid aerosolization. Top-mounted platinum/palladium (Pt/Pd) catalytic converters destroy visible grease smoke under EPA Method 5G and SCAQMD Rule 1138—until skipped burnout cycles glaze the 1.5 mm honeycomb channels, spiking flue backpressure, starving atmospheric burners into high-CO combustion, and pushing downstream grease aerosols toward their 315°C–370°C autoignition flashover threshold.',
      sections: [
        {
          title: '1. Pt/Pd Gamma-Alumina Catalysis & Exothermic Smoke Abatement',
          type: 'science',
          boxText: '100–250 CPSI monoliths loaded at 25–45 g/ft³ Pt/Pd oxidize CO and triglycerides at 315°C–538°C under EPA Method 5G & SCAQMD Rule 1138.',
          content: 'Commercial conveyor broilers mount cordierite ceramic or stainless honeycombs impregnated with platinum and palladium (5:1 to 10:1 ratio) on a high-surface-area gamma-alumina washcoat. As vaporized triglycerides (~39.5 MJ/kg heat of combustion), acrolein, and CO pass through between 315°C and 538°C, exothermic flameless surface oxidation converts them into CO2 and water vapor—reducing visible smoke by 92%–98% when channels remain open.'
        },
        {
          title: '2. Darcy-Weisbach Channel Occlusion & Burner Flame Choking',
          type: 'science',
          boxText: 'At 30%–70% soot occlusion, static backpressure jumps from 0.04 to >0.18–0.45 in. w.g., starving Venturi gas burners of primary air.',
          content: 'Without a daily 20-minute empty-conveyor thermal burnout, carbon soot, caramelized sugars, and mineral ash (calcium, phosphorus, potassium) coat the 1.5 mm cells. Because porous pressure drop scales inversely with hydraulic diameter (ΔP = f · (L / Dh) · (ρv² / 2)), 50% occlusion triples backpressure. Above ~0.18 in. w.g., natural draft stalls, flipping blue flames yellow and spiking toxic emissions.'
        },
        {
          title: '3. OSHA, NIOSH & ACGIH Carbon Monoxide and Acrolein Limits',
          type: 'regulation',
          boxText: 'CO limits: OSHA 50 ppm PEL, NIOSH 35 ppm REL (200 ppm C), ACGIH 25 ppm TLV. Acrolein: 0.10 ppm across OSHA, NIOSH & ACGIH.',
          content: 'Choked burner combustion rapidly pushes flue and kitchen-line carbon monoxide past occupational limits: OSHA enforces a 50 ppm 8-hour TWA PEL (29 CFR 1910.1000 Table Z-1), NIOSH sets a 35 ppm 10-hour TWA REL (200 ppm ceiling), and ACGIH sets a 25 ppm 8-hour TWA TLV. Incomplete lipid pyrolysis also elevates acrolein toward or past the 0.10 ppm OSHA PEL, NIOSH REL, and ACGIH ceiling limit.'
        },
        {
          title: '4. Grease Aerosol Autoignition (315°C–370°C) & NFPA 96 Suppression',
          type: 'warning',
          boxText: 'Local hot spots >700°C plus clogged hood baffles push duct gases past 325°C, triggering flashover; NFPA 96 Sec 10.2 mandates Ansul R-102 coverage.',
          content: 'Animal fat aerosols autoignite in air between 315°C and 370°C (600°F–700°F). Normal 900–1,200 CFM Type I hoods keep plenum discharge at 220°C–270°C. When a fouled catalyst overheats past 700°C while exhaust draw sags, unburned lipid droplets hit flashover temperature inside the hood collar. UL 197, ANSI Z83.11, and NFPA 96 Sec 8.2 require differential pressure shutoff interlocks, and Sec 10.2 requires a dedicated UL 300 wet chemical nozzle above the catalyst discharge.'
        },
        {
          title: '5. Washcoat Thermal Sintering Above 800°C',
          type: 'data',
          boxText: 'Exceeding 800°C collapses γ-Al2O3 (~150 m²/g) into α-Al2O3 (<15 m²/g) and agglomerates 2–5 nm Pt/Pd crystallites via Ostwald ripening.',
          content: 'Severe grease flare-ups above 800°C (1,472°F) permanently destroy catalytic activity. Gamma-alumina sinters into low-porosity alpha-alumina while precious metal nanoparticles coalesce into inactive clusters, cutting active surface area up to 70% and raising light-off temperature from 315°C above 420°C.'
        },
        {
          title: '6. Daily Burnout & Quarterly Ultrasonic Alkaline Protocol',
          type: 'action',
          boxText: 'Run 20-min empty-belt high-fire burnout daily; soak every 90 days in non-silicated alkaline ultrasonic bath—never pressure-wash or wire-brush.',
          content: 'Protect both fire safety and catalyst lifespan with three rules: (1) execute a 20-minute empty-conveyor high-heat burnout at closing every night; (2) inspect Type I baffle filters and test the 0.18 in. w.g. differential pressure interlock switch weekly; and (3) immerse the monolith quarterly in an ultrasonic non-silicated alkaline surfactant tank to strip phosphorus and mineral ash without mechanically abrading the Pt/Pd washcoat.'
        }
      ],
      conclusion: 'Catalytic conveyor broilers stay compliant only when daily thermal regeneration, Type I exhaust CFM, differential pressure interlocks, and ultrasonic cleaning work together. Use our interactive Conveyor Broiler Catalytic Modeler to verify your backpressure, CO, and autoignition margins before fouling triggers a duct fire.',
      faqs: [
        {
          question: 'What static backpressure triggers burner choking in a catalytic conveyor broiler?',
          answer: 'Most commercial conveyor broilers operate cleanly near 0.03–0.06 in. w.g. Above 0.15–0.18 in. w.g. (depending on model), natural burner draft chokes, turning flames yellow and spiking CO and soot.'
        },
        {
          question: 'At what temperature do grease aerosols autoignite in the exhaust duct?',
          answer: 'Vaporized cooking fats autoignite between 315°C and 370°C (600°F–700°F), and high-sugar pork sausage fats can ignite near 298°C.'
        },
        {
          question: 'What happens if a broiler catalyst exceeds 800°C during a grease flare-up?',
          answer: 'Gamma-alumina collapses irreversibly into dense alpha-alumina and Pt/Pd nanoparticles sinter via Ostwald ripening, permanently raising light-off temperature above 420°C.'
        },
        {
          question: 'What are the OSHA, NIOSH, and ACGIH CO limits for commercial kitchens?',
          answer: 'OSHA enforces a 50 ppm 8-hour TWA PEL, NIOSH sets a 35 ppm 10-hour REL (200 ppm ceiling), and ACGIH sets a 25 ppm 8-hour TLV.'
        },
        {
          question: 'Can you clean a Pt/Pd catalytic honeycomb with a pressure washer or wire brush?',
          answer: 'No. Mechanical abrasion or high-pressure jets strip the fragile gamma-alumina and precious metal washcoat; use daily 20-minute thermal burnouts and quarterly ultrasonic non-silicated alkaline soaking.'
        }
      ],
      relatedTools: [
        { name: 'Conveyor Broiler Catalytic Modeler', url: prefixUrl('en', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'Commercial Charbroiler PAH Modeler', url: prefixUrl('en', 'commercial-charbroiler-pah-modeler') },
        { name: 'Commercial Ventless Hood ESP Modeler', url: prefixUrl('en', 'commercial-ventless-hood-esp-modeler') }
      ]
    },
    {
      slug: 'boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide',
      title: 'Boon NURSH Baby Bottle Recall (CPSC #26-530): Peeling Outer Shell Choking Hazard & Remedy',
      excerpt: 'Official CPSC Recall #26-530 lookup for ~40,000 TOMY International Boon NURSH 8 oz Pink Tie Dye baby bottles (Model B11654, UPC 669028116546) sold at Walmart: outer plastic shell bubbling/peeling choking hazard and $22 credit or replacement steps.',
      date: DATE,
      readTime: '6 min read',
      author: AUTHOR,
      intro: 'On June 4, 2026, the U.S. Consumer Product Safety Commission (CPSC) and TOMY International announced Recall #26-530 covering approximately 40,000 Boon NURSH 8 oz reusable baby bottles sold in 3-packs in the Pink Tie Dye colorway. The hard plastic outer shell can bubble, crack, or peel, shedding thin film-like plastic fragments that pose a severe choking hazard to infants and toddlers.',
      sections: [
        {
          title: '1. Official Recall #26-530 Identification & Store Scope',
          type: 'regulation',
          boxText: 'Issued June 4, 2026. ~40,000 units: Boon NURSH 8 oz 3-pack, Pink Tie Dye, Model B11654, UPC 669028116546.',
          content: 'The recall covers TOMY International Boon NURSH 8 oz Reusable Baby Bottles sold in 3-packs featuring the Pink Tie Dye outer shell (Model/Item Number B11654, UPC 669028116546). They were sold exclusively at Walmart stores nationwide and on Walmart.com from November 2025 through May 2026 for approximately $20.'
        },
        {
          title: '2. Why Outer Shell Bubbling & Peeling Creates a Choking Hazard',
          type: 'warning',
          boxText: 'Delaminating tie-dye film and brittle outer shell flakes detach during washing, handling, or feeding within reach of infants.',
          content: 'Boon NURSH bottles pair a collapsible silicone pouch with a rigid outer plastic shell. On affected Pink Tie Dye units, the decorated outer shell coating and plastic layer can bubble, crack, or peel away in small film-like strips. Any detached fragment picked up by a baby or toddler creates an immediate airway obstruction and choking hazard.'
        },
        {
          title: '3. Immediate Stop-Use & TOMY Remedy Steps',
          type: 'action',
          boxText: 'Stop use immediately; write "RECALL" on the bottles and submit a photo via recall.tomy.com/nursh for a $22 booninc.com credit or replacement 3-pack.',
          content: 'Remove all recalled Pink Tie Dye shells from feeding rotation immediately. Contact TOMY International at 866-725-4407 (Mon–Fri, 8 a.m.–4 p.m. CT), email cs@tomy.com, or visit recall.tomy.com/nursh (or us.tomy.com under Product Recalls). Submit a photo showing the bottles marked with "RECALL" in permanent marker to choose either a $22 booninc.com store credit or a free 3-pack replacement in another colorway.'
        },
        {
          title: '4. Dishwasher & Sterilizer Inspection for All Baby Bottles',
          type: 'science',
          boxText: 'Repeated >65°C alkaline dishwasher detergents and boiling/steam cycles accelerate film delamination on coated or printed infant drinkware.',
          content: 'High-pH dishwasher detergents, heated dry cycles, and repeated steam sterilization rapidly stress printed decorative wraps and multi-layer polymer shells. Even on non-recalled bottles, inspect collars, outer sleeves, and silicone nipples under bright light before every fill for crazing, tackiness, bubbling, or edge peeling.'
        },
        {
          title: '5. Safer Infant Feeding Vessel Choices',
          type: 'data',
          boxText: 'Prefer unpainted Type 3.3 borosilicate glass with removable silicone sleeves, or single-material platinum-cured LSR silicone.',
          content: 'Avoid baby bottles with painted exterior decals or laminated graphic films. Uncoated Type 3.3 borosilicate glass with a slip-on food-grade silicone sleeve, or unpainted 100% platinum-cured silicone pouches and passivated 304 stainless steel toddler cups, eliminate peeling coating debris completely.'
        },
        {
          title: '6. Nursery & Daycare Recall Sweep Checklist',
          type: 'action',
          boxText: 'Check diaper bags, grandparents’ kitchens, and daycare cubbies; never donate or resell recalled #26-530 bottles.',
          content: 'Because 3-packs are frequently split across home cabinets, diaper bags, and daycare centers, account for every Pink Tie Dye bottle shell before disposing of them after remedy verification. Under federal safety law, never sell, donate, or pass down recalled infant feeding products.'
        }
      ],
      conclusion: 'Check your nursery cabinets and diaper bags for Pink Tie Dye Boon NURSH 8 oz bottles (Model B11654). Stop using them immediately and claim your $22 credit or replacement 3-pack from TOMY, then run our Baby Bottle Safety Checker to audit your remaining feeding gear.',
      faqs: [
        {
          question: 'Which Boon NURSH baby bottles are recalled under CPSC #26-530?',
          answer: 'About 40,000 Boon NURSH 8 oz reusable baby bottles sold in 3-packs in the Pink Tie Dye color (Model B11654, UPC 669028116546) at Walmart stores and Walmart.com from November 2025 through May 2026.'
        },
        {
          question: 'What is the defect in the Pink Tie Dye Boon NURSH bottles?',
          answer: 'The hard plastic outer shell can bubble, crack, or peel, creating loose film-like plastic pieces that pose a choking hazard to young children.'
        },
        {
          question: 'Are other Boon NURSH colors or sizes included in Recall #26-530?',
          answer: 'No—CPSC Recall #26-530 specifically identifies the 8 oz 3-pack in Pink Tie Dye (Model B11654, UPC 669028116546); however, always inspect any outer shell for peeling.'
        },
        {
          question: 'What remedy does TOMY International offer for recalled Boon NURSH bottles?',
          answer: 'Consumers receive either a $22 booninc.com store credit or a replacement 3-pack of bottles in a different color after submitting a photo with "RECALL" written on the bottles at recall.tomy.com/nursh.'
        },
        {
          question: 'Can I return or donate recalled Boon NURSH bottles to a thrift store?',
          answer: 'Never donate or resell recalled children’s products; mark them "RECALL" as instructed by TOMY, claim your remedy, and discard them.'
        }
      ],
      relatedTools: [
        { name: 'Baby Bottle & Kids Kitchenware Checker', url: prefixUrl('en', 'baby-bottle-safety-checker') },
        { name: 'Barcode & Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Kitchen Plastic Leaching Checker', url: prefixUrl('en', 'kitchen-plastic-leaching-checker') }
      ]
    },
    {
      slug: 'analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide',
      title: 'Analemma Glass-Lined Water Bottle Recall (CPSC #26-475): Hidden Glass Breakage & Refund Guide',
      excerpt: 'Official CPSC Recall #26-475 lookup for ~800 Analemma 24 oz stainless-steel water bottles with glass inner liners sold Nov 2025–Feb 2026: 20 breakage reports including an oral injury, laceration/ingestion risk, and refund/repair kit steps.',
      date: DATE,
      readTime: '6 min read',
      author: AUTHOR,
      intro: 'On May 7, 2026, the U.S. Consumer Product Safety Commission (CPSC) and New Earth Technologies d.o.o. (doing business as Analemma) announced Recall #26-475 covering approximately 800 Analemma 24 oz stainless-steel water bottles built with an internal glass liner. Following 20 reports of the inner glass liner breaking—including one oral injury—consumers are urged to stop drinking from the bottles immediately due to severe laceration and glass-ingestion hazards.',
      sections: [
        {
          title: '1. Official Recall #26-475 Scope & Identifying Markings',
          type: 'regulation',
          boxText: 'Issued May 7, 2026. ~800 units sold Nov 2025–Feb 2026 for ~$250 at analemma-water.com in black or white.',
          content: 'The recall applies to all Analemma-branded 24 oz stainless-steel water bottles sold in black or white featuring a screw-on cap and an interior glass liner. Affected units display the Analemma logo, "24 oz", and "Analemma The Architect of Life" printed on the exterior body and were sold online at analemma-water.com from November 2025 through February 2026.'
        },
        {
          title: '2. Why Hidden Inner Glass Liners Pose Oral Ingestion Hazards',
          type: 'warning',
          boxText: '20 breakage reports including 1 oral injury: opaque stainless shells conceal internal glass cracks and floating shards.',
          content: 'Unlike transparent glass bottles where spiderweb cracks are immediately visible, a glass inner liner encased inside an opaque stainless-steel sleeve hides hairline fractures. Everyday drops, lid torque, or thermal shifts can shatter the inner glass chamber silently, releasing razor-sharp shards directly into drinking water.'
        },
        {
          title: '3. Official Refund & Mesh Repair Kit Remedy',
          type: 'action',
          boxText: 'Stop use immediately; contact New Earth Technologies at 844-841-2711, info@analemma-water.com, or analemma-water.com/pages/recall.',
          content: 'Stop drinking from the recalled 24 oz bottle immediately and keep it away from children. Contact New Earth Technologies d.o.o. toll-free at 844-841-2711, email info@analemma-water.com, or visit www.analemma-water.com/pages/recall for either a full refund of the ~$250 purchase price or a free repair kit containing a stainless-steel mesh insert and installation instructions.'
        },
        {
          title: '4. Mechanical & Thermal Shock Physics in Hybrid Glass-Steel Flasks',
          type: 'science',
          boxText: 'Differential thermal expansion between 304 steel (~17.3 µm/m·K) and glass (~3.3–9.0 µm/m·K) stresses internal seals and rims.',
          content: 'Rigid glass tubes bonded inside metal outer bodies experience concentrated shear stress whenever the bottle is bumped, chilled with ice water, or washed with hot water because stainless steel expands and contracts two to five times more per degree than glass. Any point contact against the outer shell initiates micro-cracks that propagate during normal sipping.'
        },
        {
          title: '5. Safer Reusable Bottle Alternatives (Unlined 304/316L vs. Open Glass)',
          type: 'data',
          boxText: 'Choose single-wall or vacuum-insulated unlined 18/8 (304) or 316L stainless steel, or transparent Type 3.3 borosilicate glass.',
          content: 'If you want shatterproof durability for travel and sports, select unlined passivated 18/8 (304) or 316L stainless steel—no hidden glass tube and no polymer epoxy liner (flagged in EU RASFF aluminium bottle alerts). If you prefer glass for pure taste, choose transparent Type 3.3 borosilicate glass with a removable open silicone boot so any chip or crack is 100% visible.'
        },
        {
          title: '6. Immediate Safety Check for All Glass-Lined Bottles',
          type: 'action',
          boxText: 'Never drink blindly through a narrow spout from any dropped glass-lined vacuum flask without inspecting the interior with a flashlight.',
          content: 'Before using any glass-lined carafe or thermos, shine a flashlight down the neck after any bump or temperature swing—if you hear rattling, see cloudiness, or notice hairline seams, discard the liner safely in puncture-resistant packaging.'
        }
      ],
      conclusion: 'If you own a black or white 24 oz Analemma stainless-steel water bottle, stop using it immediately and claim your full refund or repair kit under CPSC Recall #26-475. Use our Product Recalls Scanner and Thermal Shock Simulator to verify safe drinkware materials.',
      faqs: [
        {
          question: 'Which Analemma water bottles are covered by CPSC Recall #26-475?',
          answer: 'All Analemma-branded 24 oz stainless-steel water bottles with an inner glass liner sold in black or white at analemma-water.com from November 2025 through February 2026 (~800 units).'
        },
        {
          question: 'Why was the Analemma 24 oz water bottle recalled?',
          answer: 'The internal glass liner can break unexpectedly—with 20 breakage reports including one oral injury—posing serious laceration and glass-ingestion hazards.'
        },
        {
          question: 'What remedy is available under Recall #26-475?',
          answer: 'Consumers can contact New Earth Technologies (844-841-2711, info@analemma-water.com, or www.analemma-water.com/pages/recall) for a full refund or a free repair kit with a stainless-steel mesh insert.'
        },
        {
          question: 'Why are hidden glass liners inside metal sleeves risky?',
          answer: 'Opaque metal sleeves conceal hairline cracks caused by drops or thermal expansion mismatch between steel and glass, allowing broken glass shards to mix unnoticed into beverages.'
        },
        {
          question: 'What is the safest everyday reusable water bottle material?',
          answer: 'Unlined 18/8 (304) or 316L stainless steel for impact resistance, or transparent Type 3.3 borosilicate glass with a removable sleeve where the entire glass wall can be visually inspected.'
        }
      ],
      relatedTools: [
        { name: 'Barcode & Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Thermal Shock & Shatter Simulator', url: prefixUrl('en', 'thermal-shock-simulator') },
        { name: 'Toxic Leaching & PFAS Scorecard', url: prefixUrl('en', 'toxic-leaching-scorecard') }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide',
      title: 'Seguridad Catalítica en Asadores Continuos: Ahogo Pt/Pd, Autoignición de Grasa y NFPA 96',
      excerpt: 'Guía técnica sobre convertidores catalíticos Pt/Pd en asadores continuos comerciales: colmatación Darcy-Weisbach (>0.18 pulg. c.a.), límites OSHA/NIOSH/ACGIH de CO y acroleína, sinterización >800°C y extinción Ansul R-102 bajo NFPA 96.',
      date: DATE,
      readTime: '9 min de lectura',
      author: AUTHOR,
      intro: 'Los asadores continuos de cinta en restaurantes de servicio rápido cocinan de 400 a 1,400 hamburguesas por hora generando densos aerosoles de grasa. Sus convertidores catalíticos superiores de platino/paladio (Pt/Pd) eliminan el humo visible bajo EPA Método 5G y SCAQMD 1138, pero omitir el ciclo diario de regeneración térmica obstruye los canales de 1.5 mm, dispara la contrapresión, eleva el CO y acerca los vapores de grasa a su autoignición (315°C–370°C).',
      sections: [
        {
          title: '1. Catálisis Pt/Pd sobre Gamma-Alúmina y Abatimiento de Humo',
          type: 'science',
          boxText: 'Monolitos de 100–250 CPSI (25–45 g/pie³ Pt/Pd) oxidan CO y triglicéridos entre 315°C y 538°C bajo EPA 5G y SCAQMD 1138.',
          content: 'Los panales de cordierita o acero inoxidable recubiertos de gamma-alúmina con nanopartículas de platino y paladio (5:1 a 10:1) ejecutan oxidación exotérmica sin llama, convirtiendo CO en CO2 y grasas vaporizadas (~39.5 MJ/kg) en agua y CO2 con 92%–98% de reducción de humo mientras los canales permanezcan despejados.'
        },
        {
          title: '2. Oclusión Darcy-Weisbach y Ahogo de Quemadores Atmosféricos',
          type: 'science',
          boxText: 'Una oclusión del 30%–70% eleva la contrapresión de 0.04 a >0.18–0.45 pulg. c.a., asfixiando los quemadores Venturi.',
          content: 'Sin la pirólisis diaria de 20 minutos con cinta vacía, hollín, azúcares y cenizas minerales taponan las celdas de 1.5 mm. Como la caída de presión ΔP crece inversamente con el diámetro hidráulico, un 50% de oclusión triplica la contrapresión, convirtiendo la llama azul en amarilla fuliginosa.'
        },
        {
          title: '3. Límites Ocupacionales OSHA, NIOSH y ACGIH de CO y Acroleína',
          type: 'regulation',
          boxText: 'CO: OSHA 50 ppm PEL, NIOSH 35 ppm REL (200 techo), ACGIH 25 ppm TLV. Acroleína: 0.10 ppm en OSHA, NIOSH y ACGIH.',
          content: 'La combustión incompleta por ahogo eleva el monóxido de carbono sobre OSHA 50 ppm (PEL 8 h), NIOSH 35 ppm (REL 10 h, techo 200 ppm) y ACGIH 25 ppm (TLV 8 h), además de disparar vapores de acroleína sobre el umbral de 0.10 ppm.'
        },
        {
          title: '4. Autoignición de Grasa (315°C–370°C) y Supresión NFPA 96',
          type: 'warning',
          boxText: 'Puntos calientes >700°C y filtros colmatados llevan el conducto sobre 325°C; NFPA 96 Secc. 10.2 exige boquilla Ansul R-102.',
          content: 'Los aerosoles lipídicos autoignicionan entre 315°C y 370°C. Si el catalizador colmatado supera 700°C con extracción deficiente, los vapores alcanzan flashover en el collar de escape. UL 197, ANSI Z83.11 y NFPA 96 Secc. 8.2 exigen corte por presostato diferencial y Secc. 10.2 exige rociador químico húmedo UL 300 dedicado.'
        },
        {
          title: '5. Sinterización Térmica del Catalizador a >800°C',
          type: 'data',
          boxText: 'Superar 800°C colapsa γ-Al2O3 (~150 m²/g) en α-Al2O3 (<15 m²/g) y fusiona nanopartículas Pt/Pd por maduración de Ostwald.',
          content: 'Las llamaradas de grasa sobre 800°C destruyen irreversiblemente hasta el 70% del área catalítica activa y elevan la temperatura de encendido de 315°C por encima de 420°C.'
        },
        {
          title: '6. Quemado Diario y Baño Ultrasónico Alcalino Trimestral',
          type: 'action',
          boxText: 'Ejecute 20 min de quemado diario con cinta vacía y limpieza ultrasónica alcalina cada 90 días; nunca use hidrolavadora ni cepillo metálico.',
          content: 'Mantenga el cumplimiento con tres rutinas: quemado diario de 20 minutos al cierre, verificación semanal del presostato de 0.18 pulg. c.a. y limpieza ultrasónica trimestral en solución alcalina sin silicatos.'
        }
      ],
      conclusion: 'La seguridad contra incendios en asadores continuos exige regeneración diaria, caudal Tipo I verificado, enclavamientos de presión y lavado ultrasónico. Pruebe sus parámetros en el Simulador Catalítico de Asador Continuo.',
      faqs: [
        {
          question: '¿Qué contrapresión estática ahoga los quemadores de un asador continuo?',
          answer: 'Operan normalmente a 0.03–0.06 pulg. c.a.; por encima de 0.15–0.18 pulg. c.a. se ahoga el tiro natural, produciendo llamas amarillas y picos de CO.'
        },
        {
          question: '¿A qué temperatura se autoignicionan los vapores de grasa en el conducto?',
          answer: 'Entre 315°C y 370°C para grasa bovina estándar, y cerca de 298°C para mezclas ricas en grasa de cerdo y azúcares.'
        },
        {
          question: '¿Qué ocurre si el catalizador supera 800°C durante una llamarada?',
          answer: 'La gamma-alúmina colapsa en alfa-alúmina densa y las nanopartículas Pt/Pd se sinterizan, elevando la activación sobre 420°C de forma permanente.'
        },
        {
          question: '¿Cuáles son los límites de CO OSHA, NIOSH y ACGIH en cocinas?',
          answer: 'OSHA fija 50 ppm (PEL 8 h), NIOSH 35 ppm (REL 10 h, techo 200 ppm) y ACGIH 25 ppm (TLV 8 h).'
        },
        {
          question: '¿Se puede lavar el monolito Pt/Pd con hidrolavadora o cepillo de alambre?',
          answer: 'No; la abrasión mecánica arranca el recubrimiento catalítico. Use quemado térmico diario de 20 min y baño ultrasónico alcalino sin silicatos cada 90 días.'
        }
      ],
      relatedTools: [
        { name: 'Simulador Catalítico de Asador Continuo', url: prefixUrl('es', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'Simulador de Parrilla Comercial y HAP', url: prefixUrl('es', 'commercial-charbroiler-pah-modeler') },
        { name: 'Simulador ESP en Campanas Sin Ventilación', url: prefixUrl('es', 'commercial-ventless-hood-esp-modeler') }
      ]
    },
    {
      slug: 'boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide',
      title: 'Retiro Biberones Boon NURSH (CPSC #26-530): Peligro de Asfixia por Carcasa y Reembolso',
      excerpt: 'Consulta oficial del retiro CPSC #26-530 para ~40,000 biberones Boon NURSH de 8 oz Pink Tie Dye (Modelo B11654, UPC 669028116546) vendidos en Walmart: descamación de la carcasa exterior y pasos para crédito de $22 o reemplazo.',
      date: DATE,
      readTime: '6 min de lectura',
      author: AUTHOR,
      intro: 'El 4 de junio de 2026, la CPSC y TOMY International anunciaron el retiro #26-530 de aproximadamente 40,000 biberones reutilizables Boon NURSH de 8 oz (paquete de 3 unidades) en el diseño Pink Tie Dye. La carcasa rígida exterior puede formar burbujas, agrietarse o pelarse, liberando fragmentos plásticos con riesgo grave de asfixia infantil.',
      sections: [
        {
          title: '1. Alcance Oficial del Retiro #26-530',
          type: 'regulation',
          boxText: 'Emitido el 4 de junio de 2026. ~40,000 unidades: Boon NURSH 8 oz pack de 3, Pink Tie Dye, Modelo B11654, UPC 669028116546.',
          content: 'Abarca los biberones reutilizables Boon NURSH de 8 oz en paquete de 3 color Pink Tie Dye vendidos exclusivamente en tiendas Walmart y Walmart.com entre noviembre de 2025 y mayo de 2026 por ~$20.'
        },
        {
          title: '2. Por Qué el Pelado de la Carcasa Provoca Asfixia',
          type: 'warning',
          boxText: 'Las láminas plásticas y escamas desprendidas quedan al alcance de bebés y niños pequeños durante la toma o el lavado.',
          content: 'En las unidades Pink Tie Dye afectadas, el recubrimiento exterior y la carcasa plástica pueden ampollarse o despegarse en tiras finas que representan un peligro inmediato de obstrucción de vías respiratorias.'
        },
        {
          title: '3. Cómo Reclamar Crédito o Reemplazo ante TOMY',
          type: 'action',
          boxText: 'Suspenda su uso; escriba "RECALL" en los biberones y suba foto en recall.tomy.com/nursh para recibir $22 en booninc.com o un pack en otro color.',
          content: 'Contacte a TOMY International al 866-725-4407, cs@tomy.com o recall.tomy.com/nursh enviando una fotografía con la palabra "RECALL" escrita con marcador permanente.'
        },
        {
          title: '4. Efecto del Lavavajillas y Esterilizadores de Vapor',
          type: 'science',
          boxText: 'Detergentes alcalinos y ciclos >65°C aceleran la delaminación de películas decorativas en biberones plásticos.',
          content: 'Inspeccione siempre carcasas, roscas y tetinas antes de cada uso para detectar burbujas, grietas o descamación.'
        },
        {
          title: '5. Alternativas Más Seguras para Bebés',
          type: 'data',
          boxText: 'Elija vidrio borosilicato Tipo 3.3 sin pintura con funda de silicona removible o silicona platino 100% sin laminados.',
          content: 'Los envases sin películas decorativas adheridas eliminan el riesgo de desprendimiento de láminas plásticas.'
        },
        {
          title: '6. Lista de Revisión en Hogar y Guardería',
          type: 'action',
          boxText: 'Revise pañaleras, casa de abuelos y guarderías; nunca done ni revenda biberones retirados.',
          content: 'Recupere las tres unidades de cada paquete antes de desecharlas tras confirmar su reembolso o reemplazo.'
        }
      ],
      conclusion: 'Revise de inmediato sus biberones Boon NURSH de 8 oz Pink Tie Dye (Modelo B11654), suspenda su uso y tramite su crédito de $22 o reemplazo con TOMY.',
      faqs: [
        {
          question: '¿Qué biberones Boon NURSH están incluidos en el retiro CPSC #26-530?',
          answer: 'Unas 40,000 unidades del paquete de 3 biberones Boon NURSH de 8 oz en color Pink Tie Dye (Modelo B11654, UPC 669028116546) vendidos en Walmart de noviembre de 2025 a mayo de 2026.'
        },
        {
          question: '¿Cuál es el defecto de la carcasa Pink Tie Dye?',
          answer: 'La carcasa exterior de plástico duro puede formar burbujas, agrietarse o pelarse en trozos delgados que causan riesgo de asfixia.'
        },
        {
          question: '¿Qué compensación ofrece TOMY International?',
          answer: 'Un crédito de $22 en booninc.com o un paquete de 3 de reemplazo en otro color tras enviar foto con "RECALL" escrito en los biberones.'
        },
        {
          question: '¿Afecta este retiro a otros colores de Boon NURSH?',
          answer: 'El retiro #26-530 especifica el paquete de 3 de 8 oz en Pink Tie Dye (B11654), aunque siempre conviene revisar cualquier carcasa ante signos de pelado.'
        },
        {
          question: '¿Se pueden donar biberones incluidos en un retiro CPSC?',
          answer: 'Nunca; está prohibido donar o revender productos infantiles retirados.'
        }
      ],
      relatedTools: [
        { name: 'Verificador de Biberones y Vajilla Infantil', url: prefixUrl('es', 'baby-bottle-safety-checker') },
        { name: 'Escáner de Retiros de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Verificador de Lixiviación en Plásticos', url: prefixUrl('es', 'kitchen-plastic-leaching-checker') }
      ]
    },
    {
      slug: 'analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide',
      title: 'Retiro Botellas Analemma con Interior de Vidrio (CPSC #26-475): Riesgo de Rotura y Reembolso',
      excerpt: 'Guía oficial del retiro CPSC #26-475 para ~800 botellas Analemma de 24 oz con revestimiento interior de vidrio: 20 reportes de rotura incluyendo una lesión bucal, física del choque térmico y pasos para reembolso completo o kit de reparación.',
      date: DATE,
      readTime: '6 min de lectura',
      author: AUTHOR,
      intro: 'El 7 de mayo de 2026, la CPSC y New Earth Technologies d.o.o. (Analemma) emitieron el retiro #26-475 para ~800 botellas de acero inoxidable de 24 oz con cámara interior de vidrio tras 20 reportes de fractura interna, incluida una lesión bucal, por riesgo grave de laceración e ingestión de fragmentos de vidrio.',
      sections: [
        {
          title: '1. Alcance Oficial del Retiro #26-475',
          type: 'regulation',
          boxText: 'Emitido el 7 de mayo de 2026. ~800 unidades vendidas en analemma-water.com (nov 2025–feb 2026, ~$250) en negro o blanco.',
          content: 'Incluye todas las botellas de 24 oz con revestimiento interior de vidrio en color negro o blanco con el logotipo Analemma, "24 oz" y "Analemma The Architect of Life".'
        },
        {
          title: '2. Peligro Oculto de Revestimientos de Vidrio Dentro de Acero',
          type: 'warning',
          boxText: '20 reportes de rotura y 1 lesión bucal: la funda opaca de acero oculta grietas y esquirlas flotantes.',
          content: 'Una cámara de vidrio encapsulada en acero opaco impide ver fisuras capilares tras golpes o cambios térmicos, liberando fragmentos cortantes en la bebida.'
        },
        {
          title: '3. Reembolso Completo o Kit de Malla de Reparación',
          type: 'action',
          boxText: 'Suspenda su uso; contacte al 844-841-2711, info@analemma-water.com o www.analemma-water.com/pages/recall.',
          content: 'Deje de usar la botella de inmediato y solicite un reembolso completo o un kit gratuito de reparación con inserto de malla de acero inoxidable.'
        },
        {
          title: '4. Expansión Térmica Diferencial entre Acero 304 y Vidrio',
          type: 'science',
          boxText: 'El acero inoxidable (~17.3 µm/m·K) se dilata de 2 a 5 veces más que el vidrio (~3.3–9.0 µm/m·K).',
          content: 'Los cambios entre agua fría con hielo y lavado caliente concentran tensiones mecánicas sobre el tubo de vidrio interno.'
        },
        {
          title: '5. Alternativas Seguras: Acero 304/316L Sin Revestimiento o Borosilicato Transparente',
          type: 'data',
          boxText: 'Use acero 18/8 (304) o 316L sin cámara interna de vidrio ni epoxi, o vidrio borosilicato Tipo 3.3 transparente.',
          content: 'El vidrio transparente con funda abierta permite inspeccionar visualmente cualquier golpe antes de beber.'
        },
        {
          title: '6. Inspección con Linterna para Termos con Vidrio Interno',
          type: 'action',
          boxText: 'Nunca beba directamente de una botella con interior de vidrio tras una caída sin inspeccionarla con luz.',
          content: 'Deseche de forma segura en contenedor rígido cualquier revestimiento agrietado.'
        }
      ],
      conclusion: 'Si posee una botella Analemma de 24 oz negra o blanca, suspenda su uso y tramite su reembolso o kit de malla bajo el retiro CPSC #26-475.',
      faqs: [
        {
          question: '¿Qué botellas Analemma están cubiertas por el retiro CPSC #26-475?',
          answer: 'Las ~800 botellas de acero inoxidable de 24 oz con interior de vidrio vendidas en negro o blanco en analemma-water.com entre noviembre de 2025 y febrero de 2026.'
        },
        {
          question: '¿Por qué se retiró la botella Analemma de 24 oz?',
          answer: 'Su revestimiento interior de vidrio puede romperse inesperadamente (20 reportes y 1 lesión bucal), generando riesgo de corte e ingestión de vidrio.'
        },
        {
          question: '¿Qué solución ofrece New Earth Technologies?',
          answer: 'Reembolso completo o un kit gratuito con inserto de malla de acero inoxidable mediante 844-841-2711, info@analemma-water.com o analemma-water.com/pages/recall.'
        },
        {
          question: '¿Por qué son riesgosos los insertos de vidrio dentro de acero opaco?',
          answer: 'Porque ocultan grietas capilares causadas por golpes o choque térmico hasta que sueltan esquirlas en el agua.'
        },
        {
          question: '¿Qué alternativa es más segura para uso diario?',
          answer: 'Acero inoxidable 304/316L sin revestimiento o vidrio borosilicato Tipo 3.3 transparente totalmente inspeccionable.'
        }
      ],
      relatedTools: [
        { name: 'Escáner de Retiros de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Simulador de Choque Térmico', url: prefixUrl('es', 'thermal-shock-simulator') },
        { name: 'Evaluador de Lixiviación y PFAS', url: prefixUrl('es', 'toxic-leaching-scorecard') }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide',
      title: 'Segurança Catalítica em Grelhadores Contínuos: Entupimento Pt/Pd, Autoignição e NFPA 96',
      excerpt: 'Guia completo de engenharia para catalisadores Pt/Pd em grelhadores contínuos: oxidação catalítica, contrapressão Darcy-Weisbach (>0,18 pol. c.a.), limites OSHA/NIOSH/ACGIH de CO e acroleína, sinterização >800°C e proteção Ansul R-102.',
      date: DATE,
      readTime: '9 min de leitura',
      author: AUTHOR,
      intro: 'Grelhadores contínuos de alta produção assam de 400 a 1.400 hambúrgueres por hora gerando intensos aerossóis lipídicos. Seus conversores catalíticos Pt/Pd reduzem a fumaça visível conforme EPA Método 5G e SCAQMD 1138, mas omitir a queima térmica diária obstrui os canais de 1,5 mm, sufoca queimadores e eleva os vapores próximos à autoignição de 315°C–370°C.',
      sections: [
        {
          title: '1. Catálise Pt/Pd em Gama-Alumina e Abatimento de Fumaça',
          type: 'science',
          boxText: 'Monólitos de 100–250 CPSI (25–45 g/ft³ Pt/Pd) oxidam CO e triglicerídeos entre 315°C e 538°C sob EPA 5G e SCAQMD 1138.',
          content: 'Favos de cordierita ou aço inox impregnados com platina e paládio (5:1 a 10:1) realizam oxidação sem chama, convertendo CO em CO2 e gordura vaporizada (~39,5 MJ/kg) em água e CO2 com redução de 92%–98% da fumaça.'
        },
        {
          title: '2. Oclusão Darcy-Weisbach e Sufocamento dos Queimadores',
          type: 'science',
          boxText: '30%–70% de oclusão elevam a contrapressão de 0,04 para >0,18–0,45 pol. c.a., sufocando queimadores Venturi.',
          content: 'Sem o ciclo diário de queima de 20 minutos a vazio, fuligem, açúcares e cinzas obstruem os canais de 1,5 mm. Pela equação de Darcy-Weisbach, 50% de oclusão triplica a contrapressão e torna a chama amarela e fumacenta.'
        },
        {
          title: '3. Limites Ocupacionais OSHA, NIOSH e ACGIH de CO e Acroleína',
          type: 'regulation',
          boxText: 'CO: OSHA 50 ppm PEL, NIOSH 35 ppm REL (200 teto), ACGIH 25 ppm TLV. Acroleína: 0,10 ppm em OSHA, NIOSH e ACGIH.',
          content: 'A combustão incompleta eleva o CO acima dos limites OSHA (50 ppm 8 h), NIOSH (35 ppm 10 h / 200 teto) e ACGIH (25 ppm 8 h) e empurra a acroleína acima de 0,10 ppm.'
        },
        {
          title: '4. Autoignição de Gordura (315°C–370°C) e Supressão NFPA 96',
          type: 'warning',
          boxText: 'Hotspots >700°C e filtros saturados levam dutos acima de 325°C; NFPA 96 Seção 10.2 exige bico Ansul R-102.',
          content: 'Aerossóis de gordura autoignicionam entre 315°C e 370°C. UL 197, ANSI Z83.11 e NFPA 96 Seção 8.2 exigem bloqueio por pressostato diferencial e Seção 10.2 exige agente químico úmido UL 300 dedicado.'
        },
        {
          title: '5. Sinterização Térmica Acima de 800°C',
          type: 'data',
          boxText: 'Acima de 800°C, γ-Al2O3 (~150 m²/g) colapsa em α-Al2O3 (<15 m²/g) e Pt/Pd aglomeram por Ostwald ripening.',
          content: 'Labaredas acima de 800°C reduzem até 70% da área ativa e elevam a temperatura de ativação acima de 420°C.'
        },
        {
          title: '6. Queima Diária e Banho Ultrassônico Trimestral',
          type: 'action',
          boxText: 'Execute queima de 20 min a vazio diariamente e limpeza ultrassônica alcalina a cada 90 dias; nunca use jato de pressão.',
          content: 'Mantenha queima diária ao fechamento, auditoria semanal do pressostato de 0,18 pol. c.a. e imersão ultrassônica alcalina sem silicatos trimestralmente.'
        }
      ],
      conclusion: 'Grelhadores catalíticos dependem de regeneração térmica diária, exaustão Tipo I, intertravamentos diferenciais e limpeza ultrassônica. Valide seus parâmetros no Simulador Catalítico.',
      faqs: [
        {
          question: 'Qual contrapressão estática sufoca os queimadores do grelhador contínuo?',
          answer: 'Operação normal fica em 0,03–0,06 pol. c.a.; acima de 0,15–0,18 pol. c.a. a tiragem sufoca, gerando chama amarela e picos de CO.'
        },
        {
          question: 'Em que temperatura os vapores de gordura sofrem autoignição no duto?',
          answer: 'Entre 315°C e 370°C para gordura bovina, podendo cair perto de 298°C com linguiça suína rica em açúcar.'
        },
        {
          question: 'O que acontece se o catalisador ultrapassar 800°C?',
          answer: 'A gama-alumina colapsa em alfa-alúmina densa e as nanopartículas Pt/Pd sinterizam, elevando a ativação acima de 420°C.'
        },
        {
          question: 'Quais são os limites OSHA, NIOSH e ACGIH de CO?',
          answer: 'OSHA PEL 50 ppm (8 h), NIOSH REL 35 ppm (teto 200 ppm) e ACGIH TLV 25 ppm (8 h).'
        },
        {
          question: 'Pode-se limpar o catalisador Pt/Pd com lavadora de pressão ou escova de aço?',
          answer: 'Não; abrasão remove o revestimento nobre. Use queima diária de 20 min e banho ultrassônico alcalino sem silicatos a cada 90 dias.'
        }
      ],
      relatedTools: [
        { name: 'Simulador Catalítico de Grelhador Contínuo', url: prefixUrl('pt', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'Simulador de Charbroiler Comercial e HPAs', url: prefixUrl('pt', 'commercial-charbroiler-pah-modeler') },
        { name: 'Simulador ESP em Coifas Sem Duto', url: prefixUrl('pt', 'commercial-ventless-hood-esp-modeler') }
      ]
    },
    {
      slug: 'boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide',
      title: 'Recall Mamadeira Boon NURSH (CPSC #26-530): Risco de Engasgo na Casca Externa e Crédito',
      excerpt: 'Consulta oficial do recall CPSC #26-530 de ~40.000 mamadeiras Boon NURSH 8 oz Pink Tie Dye (Modelo B11654, UPC 669028116546) vendidas no Walmart: descamação do revestimento externo e crédito de $22 ou substituição.',
      date: DATE,
      readTime: '6 min de leitura',
      author: AUTHOR,
      intro: 'Em 4 de junho de 2026, a CPSC e a TOMY International anunciaram o recall #26-530 de ~40.000 mamadeiras reutilizáveis Boon NURSH 8 oz (kit com 3) na cor Pink Tie Dye devido ao risco de o invólucro plástico externo formar bolhas, rachar ou descascar, criando risco de engasgo para bebês.',
      sections: [
        {
          title: '1. Escopo Oficial do Recall #26-530',
          type: 'regulation',
          boxText: 'Emitido em 4 de junho de 2026. ~40.000 unidades: Boon NURSH 8 oz kit com 3, Pink Tie Dye, Modelo B11654, UPC 669028116546.',
          content: 'Vendido exclusivamente nas lojas Walmart e Walmart.com entre novembro de 2025 e maio de 2026 por cerca de US$ 20.'
        },
        {
          title: '2. Risco de Engasgo por Descamação',
          type: 'warning',
          boxText: 'Tiras de filme plástico solto podem ser levadas à boca por bebês e crianças.',
          content: 'A película externa pode criar bolhas e descascar durante a lavagem ou manuseio, oferecendo risco imediato de sufocamento.'
        },
        {
          title: '3. Como Solicitar Crédito de $22 ou Troca à TOMY',
          type: 'action',
          boxText: 'Interrompa o uso; escreva "RECALL" nos frascos e envie foto em recall.tomy.com/nursh.',
          content: 'Contate a TOMY (866-725-4407 ou cs@tomy.com) para receber US$ 22 de crédito em booninc.com ou um kit de 3 em outra cor.'
        },
        {
          title: '4. Impacto de Lava-Louças e Esterilização',
          type: 'science',
          boxText: 'Detergentes alcalinos e vapor >65°C aceleram a delaminação de filmes decorativos.',
          content: 'Inspecione sempre frascos e bicos sob luz forte antes de cada mamada.'
        },
        {
          title: '5. Alternativas Seguras',
          type: 'data',
          boxText: 'Prefira vidro borossilicato Tipo 3.3 sem pintura com capa de silicone ou silicone platina puro.',
          content: 'Recipientes sem películas impressas eliminam fragmentos de revestimento.'
        },
        {
          title: '6. Varredura em Casa e Creche',
          type: 'action',
          boxText: 'Verifique bolsas de bebê e creches; nunca doe itens sob recall.',
          content: 'Recolha todas as 3 unidades do pacote antes do descarte definitivo.'
        }
      ],
      conclusion: 'Confira seu estoque de mamadeiras Boon NURSH Pink Tie Dye (Modelo B11654), suspenda o uso e solicite o crédito ou troca junto à TOMY.',
      faqs: [
        {
          question: 'Quais mamadeiras Boon NURSH estão no recall CPSC #26-530?',
          answer: 'Cerca de 40.000 kits com 3 unidades de 8 oz na cor Pink Tie Dye (Modelo B11654, UPC 669028116546) vendidos no Walmart entre nov/2025 e mai/2026.'
        },
        {
          question: 'Qual é o defeito das unidades Pink Tie Dye?',
          answer: 'A casca plástica rígida externa pode criar bolhas, rachar ou descascar, liberando pedaços com risco de engasgo.'
        },
        {
          question: 'Qual remédio a TOMY International oferece?',
          answer: 'Crédito de US$ 22 em booninc.com ou kit substituto de 3 unidades em outra cor mediante foto com "RECALL" escrito nos frascos.'
        },
        {
          question: 'Outras cores de Boon NURSH estão incluídas no #26-530?',
          answer: 'Não, o recall #26-530 especifica apenas o kit 8 oz Pink Tie Dye (B11654), mas inspecione qualquer desgaste.'
        },
        {
          question: 'Posso doar mamadeiras recolhidas?',
          answer: 'Nunca doe ou revenda produtos infantis sob recall.'
        }
      ],
      relatedTools: [
        { name: 'Verificador de Mamadeiras e Utensílios Infantis', url: prefixUrl('pt', 'baby-bottle-safety-checker') },
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Verificador de Lixiviação em Plásticos', url: prefixUrl('pt', 'kitchen-plastic-leaching-checker') }
      ]
    },
    {
      slug: 'analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide',
      title: 'Recall Garrafa Analemma com Revestimento de Vidro (CPSC #26-475): Risco de Quebra e Reembolso',
      excerpt: 'Consulta oficial do recall CPSC #26-475 de ~800 garrafas Analemma de 24 oz com vidro interno: 20 relatos de quebra incluindo lesão oral, choque térmico aço-vidro e reembolso completo ou kit de reparo.',
      date: DATE,
      readTime: '6 min de leitura',
      author: AUTHOR,
      intro: 'Em 7 de maio de 2026, a CPSC e a New Earth Technologies d.o.o. (Analemma) emitiram o recall #26-475 para ~800 garrafas térmicas de aço inox de 24 oz com revestimento interno de vidro após 20 relatos de quebra do vidro interno, incluindo uma lesão oral.',
      sections: [
        {
          title: '1. Identificação Oficial do Recall #26-475',
          type: 'regulation',
          boxText: 'Emitido em 7 de maio de 2026. ~800 unidades em preto ou branco vendidas em analemma-water.com (nov/2025–fev/2026, ~US$ 250).',
          content: 'Identificadas pelo logotipo Analemma, "24 oz" e "Analemma The Architect of Life" impressos no corpo metálico.'
        },
        {
          title: '2. Risco Oculto de Cacos em Revestimentos Internos',
          type: 'warning',
          boxText: '20 quebras registradas e 1 ferimento oral: o aço opaco esconde trincas internas.',
          content: 'Trincas invisíveis liberam estilhaços cortantes diretamente na água ingerida.'
        },
        {
          title: '3. Reembolso Integral ou Kit com Malha Inox',
          type: 'action',
          boxText: 'Pare de usar imediatamente; contate 844-841-2711, info@analemma-water.com ou analemma-water.com/pages/recall.',
          content: 'Solicite reembolso integral ou kit gratuito de reparo com inserto de malha em aço inox.'
        },
        {
          title: '4. Física de Dilatação Térmica Aço vs. Vidro',
          type: 'science',
          boxText: 'Aço inox (~17,3 µm/m·K) dilata de 2 a 5 vezes mais que o vidro (~3,3–9,0 µm/m·K).',
          content: 'Choques térmicos e pequenas quedas concentram tensão na ampola interna de vidro.'
        },
        {
          title: '5. Alternativas Mais Seguras',
          type: 'data',
          boxText: 'Prefira aço inox 304/316L sem vidro interno ou vidro borossilicato Tipo 3.3 transparente.',
          content: 'Vidro transparente permite detectar qualquer trinca antes de beber.'
        },
        {
          title: '6. Inspeção com Lanterna',
          type: 'action',
          boxText: 'Nunca beba sem checar o interior de garrafas com vidro após quedas.',
          content: 'Descarte ampolas trincadas em embalagem resistente a perfuração.'
        }
      ],
      conclusion: 'Caso possua uma garrafa Analemma 24 oz preta ou branca, interrompa o uso imediatamente e solicite seu reembolso sob o recall CPSC #26-475.',
      faqs: [
        {
          question: 'Quais garrafas Analemma estão no recall CPSC #26-475?',
          answer: 'Cerca de 800 garrafas de aço inox de 24 oz com vidro interno vendidas em preto ou branco em analemma-water.com entre nov/2025 e fev/2026.'
        },
        {
          question: 'Qual é o risco principal do recall #26-475?',
          answer: 'O vidro interno pode quebrar inesperadamente (20 relatos e 1 lesão oral), causando cortes e ingestão de vidro.'
        },
        {
          question: 'Qual remédio é oferecido?',
          answer: 'Reembolso total ou kit gratuito com inserto de malha inox via 844-841-2711, info@analemma-water.com ou analemma-water.com/pages/recall.'
        },
        {
          question: 'Por que revestimentos de vidro dentro de aço são perigosos?',
          answer: 'Porque o metal opaco esconde fissuras causadas por quedas ou dilatação térmica desigual.'
        },
        {
          question: 'Qual material é mais seguro no dia a dia?',
          answer: 'Aço inox 304/316L sem revestimento ou vidro borossilicato Tipo 3.3 transparente.'
        }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Simulador de Choque Térmico', url: prefixUrl('pt', 'thermal-shock-simulator') },
        { name: 'Scorecard de Lixiviação e PFAS', url: prefixUrl('pt', 'toxic-leaching-scorecard') }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide',
      title: '商用链式烤肉机催化安全指南：铂钯积碳阻塞、油脂自燃与 NFPA 96 消防规范',
      excerpt: '深入解析商用链式汉堡烤炉铂/钯（Pt/Pd）蜂窝催化净化器安全机理：达西压降阻塞（>0.18 in. w.g.）、OSHA/NIOSH/ACGIH 一氧化碳与丙烯醛限值、>800°C 热烧结失活及 NFPA 96 第 10.2 条灭火联锁。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: AUTHOR,
      intro: '快餐连锁高负荷链式烤肉机每小时可烤制 400 至 1,400 块肉饼，释放大量高温油脂气溶胶。顶部铂/钯（Pt/Pd）催化净化器依据 EPA Method 5G 与 SCAQMD Rule 1138 高效消除可见油烟——但一旦省去每日 20 分钟高温空烧自洁，1.5 mm 蜂窝微孔便会积碳结焦，导致烟道背压飙升、燃烧器缺氧释放高浓度 CO，并将下游油烟推向 315°C–370°C 自燃闪爆临界点。',
      sections: [
        {
          title: '1. Pt/Pd-γ氧化铝催化氧化与消烟机理',
          type: 'science',
          boxText: '100–250 CPSI 蜂窝负载 25–45 g/ft³ Pt/Pd，在 315°C–538°C 无焰氧化 CO 与甘油三酯（EPA 5G / SCAQMD 1138）。',
          content: '堇青石或不锈钢蜂窝载体表面涂覆高比表面积 γ-Al2O3 及 5:1–10:1 铂钯纳米微晶，在通畅状态下可将 92%–98% 可见油脂烟雾及丙烯醛转化为水蒸气与二氧化碳。'
        },
        {
          title: '2. 达西-魏斯巴赫孔道阻塞与燃烧器缺氧窒息',
          type: 'science',
          boxText: '30%–70% 积碳堵塞使背压从 0.04 跃升至 >0.18–0.45 in. w.g.，窒息文丘里燃气喷嘴。',
          content: '油脂、焦糖化糖分与钙磷灰分使 1.5 mm 通道水力直径缩小，依 ΔP = f·(L/Dh)·(ρv²/2)，50% 堵塞可令背压翻三倍以上，蓝火退化为缺氧黄火。'
        },
        {
          title: '3. OSHA、NIOSH 与 ACGIH 一氧化碳及丙烯醛限值',
          type: 'regulation',
          boxText: 'CO：OSHA 50 ppm PEL、NIOSH 35 ppm REL（上限 200）、ACGIH 25 ppm TLV；丙烯醛三方限值均为 0.10 ppm。',
          content: '不完全燃烧会迅速突破 OSHA 50 ppm（8 小时）、NIOSH 35 ppm（10 小时）及 ACGIH 25 ppm 职业限值，并使丙烯醛逼近或超标 0.10 ppm。'
        },
        {
          title: '4. 油脂气溶胶自燃（315°C–370°C）与 NFPA 96 灭火联锁',
          type: 'warning',
          boxText: '>700°C 局部炽热点叠加排风下降令烟道超 325°C 引发闪燃；NFPA 96 第 10.2 条强制配置 Ansul R-102 喷头。',
          content: '动物油脂自燃温度为 315°C–370°C。UL 197、ANSI Z83.11 与 NFPA 96 第 8.2 条要求压差联锁断气，第 10.2 条要求催化出口正上方设置专用 UL 300 湿式化学灭火喷嘴。'
        },
        {
          title: '5. 800°C 以上催化剂超温热烧结失活',
          type: 'data',
          boxText: '超过 800°C 会使 γ-Al2O3（~150 m²/g）坍塌为 α-Al2O3（<15 m²/g），Pt/Pd 颗粒经奥斯特瓦尔德熟化团聚。',
          content: '剧烈油脂起火可永久破坏多达 70% 催化活性位点，使起燃温度永久恶化至 420°C 以上。'
        },
        {
          title: '6. 每日 20 分钟空烧与每季度超声波弱碱清洗',
          type: 'action',
          boxText: '每日闭店空烧 20 分钟、每 90 天无硅酸盐弱碱超声波浸泡；严禁高压水枪或钢丝刷。',
          content: '坚持每日空烧再生、每周校验 0.18 in. w.g. 压差开关并清理挡油板，每季度采用专用超声波弱碱槽剥离磷硫灰分。'
        }
      ],
      conclusion: '商用链式烤炉的消防安全离不开每日空烧再生、充足排风 CFM、压差联锁与超声波维护。立即使用链式烤炉催化模拟器核查背压、CO 与自燃安全裕度。',
      faqs: [
        {
          question: '多大的烟道静压背压会导致链式烤炉燃烧器窒息？',
          answer: '正常值为 0.03–0.06 in. w.g.；超过 0.15–0.18 in. w.g. 即会阻碍自然引风，导致黄火冒烟与 CO 骤升。'
        },
        {
          question: '排烟道中的油脂气溶胶在多少度会发生自燃？',
          answer: '标准牛肉油脂为 315°C–370°C，含糖猪肉香肠油脂在约 298°C 即可自燃。'
        },
        {
          question: '催化剂在油脂蹿火中超过 800°C 会发生什么？',
          answer: 'γ-氧化铝不可逆相变为致密 α-氧化铝且 Pt/Pd 微晶烧结团聚，起燃温度永久升至 420°C 以上。'
        },
        {
          question: '商用厨房 CO 的 OSHA/NIOSH/ACGIH 限值是多少？',
          answer: 'OSHA PEL 为 50 ppm（8 小时），NIOSH REL 为 35 ppm（上限 200 ppm），ACGIH TLV 为 25 ppm（8 小时）。'
        },
        {
          question: '可以用高压水枪或钢丝刷清洗 Pt/Pd 蜂窝催化剂吗？',
          answer: '绝对不行，机械刷洗会剥落贵金属涂层；应采用每日 20 分钟空烧与每 90 天无硅酸盐弱碱超声波清洗。'
        }
      ],
      relatedTools: [
        { name: '链式烤炉催化热阻塞模拟器', url: prefixUrl('zh-cn', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: '商用炭烤扒炉 PAH 模拟器', url: prefixUrl('zh-cn', 'commercial-charbroiler-pah-modeler') },
        { name: '无管道油烟罩 ESP 模拟器', url: prefixUrl('zh-cn', 'commercial-ventless-hood-esp-modeler') }
      ]
    },
    {
      slug: 'boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide',
      title: 'Boon NURSH 婴儿奶瓶召回 (CPSC #26-530)：外壳起泡剥落窒息隐患与赔付指南',
      excerpt: '美国 CPSC #26-530 官方召回查询：TOMY International 约 40,000 套沃尔玛专售 Boon NURSH 8 oz Pink Tie Dye 婴儿奶瓶（型号 B11654，UPC 669028116546）外壳起泡剥落窒息风险及 $22 抵用券/换新步骤。',
      date: DATE,
      readTime: '6 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 6 月 4 日，美国消费品安全委员会（CPSC）与 TOMY International 发布 #26-530 号召回公告，涉及约 40,000 套仅在沃尔玛销售的 Boon NURSH 8 oz 可重复使用婴儿奶瓶 3 只装（Pink Tie Dye 粉色扎染款）。硬质塑料外壳可能起泡、开裂或剥落薄片，对婴幼儿造成严重窒息风险。',
      sections: [
        {
          title: '1. CPSC #26-530 官方召回范围与型号',
          type: 'regulation',
          boxText: '2026 年 6 月 4 日发布。约 40,000 套：Boon NURSH 8 oz 3 只装 Pink Tie Dye，型号 B11654，UPC 669028116546。',
          content: '2025 年 11 月至 2026 年 5 月在全美沃尔玛门店及 Walmart.com 独家销售，售价约 20 美元。'
        },
        {
          title: '2. 外壳起泡脱皮为何构成婴儿窒息风险',
          type: 'warning',
          boxText: '剥落的薄膜与脆裂塑料片极易在喂奶或抓握时被婴幼儿误吞堵塞气道。',
          content: 'Pink Tie Dye 装饰层与硬质外壳可能成片起泡脱落，必须立即停用。'
        },
        {
          title: '3. 停用与 TOMY 赔付申领流程',
          type: 'action',
          boxText: '用记号笔写上 "RECALL" 后上传照片至 recall.tomy.com/nursh，可选 $22 booninc.com 代金券或换发其他配色 3 只装。',
          content: '也可致电 866-725-4407 或发邮件至 cs@tomy.com 办理。'
        },
        {
          title: '4. 洗碗机高温与蒸汽消毒对覆膜外壳的影响',
          type: 'science',
          boxText: '碱性洗碗机洗涤剂与 >65°C 蒸汽循环会加速装饰覆膜分层老化。',
          content: '每次灌装前请在强光下检查所有奶瓶外壳、螺纹与硅胶奶嘴。'
        },
        {
          title: '5. 更安全的婴幼儿奶瓶材质替代方案',
          type: 'data',
          boxText: '优先选择无涂层 3.3 型高硼硅玻璃配可拆硅胶套，或无覆膜 100% 铂金硫化硅胶内胆。',
          content: '无外层印花覆膜的容器可彻底杜绝剥落碎屑隐患。'
        },
        {
          title: '6. 家庭与托育机构排查清单',
          type: 'action',
          boxText: '检查妈咪包、祖辈家与托儿所储物格；严禁捐赠或转售召回产品。',
          content: '请确保三只装内的全部粉色扎染外壳均已核销并销毁处理。'
        }
      ],
      conclusion: '请立即排查家中与妈咪包中的 Pink Tie Dye Boon NURSH 8 oz 奶瓶（B11654），停用并向 TOMY 申领 $22 抵用券或换新。',
      faqs: [
        {
          question: 'CPSC #26-530 涉及哪些 Boon NURSH 婴儿奶瓶？',
          answer: '约 40,000 套在沃尔玛销售的 Boon NURSH 8 oz Pink Tie Dye 3 只装（型号 B11654，UPC 669028116546，2025 年 11 月至 2026 年 5 月售出）。'
        },
        {
          question: '召回款奶瓶存在什么缺陷？',
          answer: '硬质塑料外壳可能起泡、开裂或剥落塑料薄膜碎片，对婴幼儿构成窒息风险。'
        },
        {
          question: 'TOMY International 提供什么补偿？',
          answer: '在瓶身写上 "RECALL" 并上传照片至 recall.tomy.com/nursh 后，可获 $22 booninc.com 抵用券或免费更换其他颜色 3 只装。'
        },
        {
          question: '其他颜色的 Boon NURSH 是否受 #26-530 影响？',
          answer: '本次召回仅限 Pink Tie Dye 8 oz 3 只装（B11654），但建议定期检查所有奶瓶外壳。'
        },
        {
          question: '可以把召回奶瓶转赠给他人吗？',
          answer: '绝对不可；法律禁止转售或捐赠已召回的婴幼儿用品。'
        }
      ],
      relatedTools: [
        { name: '婴儿奶瓶与儿童餐具安全检查器', url: prefixUrl('zh-cn', 'baby-bottle-safety-checker') },
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '厨房塑料溶出检查器', url: prefixUrl('zh-cn', 'kitchen-plastic-leaching-checker') }
      ]
    },
    {
      slug: 'analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide',
      title: 'Analemma 玻璃内胆水杯召回 (CPSC #26-475)：隐蔽碎裂风险与全额退款指南',
      excerpt: 'CPSC #26-475 官方召回查询：~800 只 Analemma 24 oz 不锈钢外壳玻璃内胆水杯（黑/白色）已致 20 起内胆破裂与 1 起口腔伤害，含热膨胀错配原理及全额退款或修复套件申领方法。',
      date: DATE,
      readTime: '6 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 5 月 7 日，美国 CPSC 与 New Earth Technologies d.o.o.（Analemma）宣布召回约 800 只 Analemma 24 oz 玻璃内胆不锈钢水杯。在收到 20 起内胆破裂报告（含 1 起口腔受伤）后，官方敦促消费者立即停用以防严重割伤与误吞碎玻璃危险。',
      sections: [
        {
          title: '1. CPSC #26-475 官方召回范围与识别标识',
          type: 'regulation',
          boxText: '2026 年 5 月 7 日发布。约 800 只黑白两色水杯，2025 年 11 月至 2026 年 2 月在 analemma-water.com 售出（约 $250）。',
          content: '瓶身印有 Analemma 标志、"24 oz" 及 "Analemma The Architect of Life" 字样。'
        },
        {
          title: '2. 不透明钢壳包裹玻璃内胆的隐蔽危害',
          type: 'warning',
          boxText: '20 起破裂与 1 起口腔伤害：不透明不锈钢外壳会遮盖玻璃细微裂纹与悬浮碎屑。',
          content: '磕碰或旋盖受力后玻璃管暗裂，饮水时碎玻璃直接进入口腔。'
        },
        {
          title: '3. 全额退款与不锈钢网罩修复套件申领',
          type: 'action',
          boxText: '立即停用；联系 844-841-2711、info@analemma-water.com 或 www.analemma-water.com/pages/recall。',
          content: '消费者可选择全额退款或免费领取带不锈钢过滤网芯的官方修复套件。'
        },
        {
          title: '4. 不锈钢与玻璃的热膨胀应力错配',
          type: 'science',
          boxText: '304 不锈钢热膨胀系数（~17.3 µm/m·K）是玻璃的 2–5 倍，冰水或热水温差加剧内部应力。',
          content: '微小机械冲击配合热胀冷缩即可诱发内部玻璃壁裂纹扩展。'
        },
        {
          title: '5. 更安全的日常随行水杯选择',
          type: 'data',
          boxText: '选择无内衬 18/8（304）或 316L 不锈钢水杯，或全透明 3.3 型高硼硅玻璃水杯。',
          content: '透明高硼硅玻璃可直观检查任何磕碰裂纹，避免盲饮风险。'
        },
        {
          title: '6. 所有玻璃内胆保温瓶的安全检查习惯',
          type: 'action',
          boxText: '任何玻璃内胆瓶跌落或剧烈温变后，务必用手电筒照看内壁确认完好再饮用。',
          content: '一旦发现异响或浑浊，请做好防刺穿包裹后废弃处理。'
        }
      ],
      conclusion: '若持有黑色或白色 24 oz Analemma 水杯，请立即停用并通过 CPSC #26-475 官方渠道申请全额退款或修复套件。',
      faqs: [
        {
          question: 'CPSC #26-475 召回哪些 Analemma 水杯？',
          answer: '2025 年 11 月至 2026 年 2 月在 analemma-water.com 售出的全部黑白两色 24 oz 玻璃内胆不锈钢水杯（约 800 只）。'
        },
        {
          question: 'Analemma 24 oz 水杯为何被召回？',
          answer: '内部玻璃内胆可能突发破裂（已有 20 起报告和 1 起口腔伤害），存在割伤和误吞玻璃渣风险。'
        },
        {
          question: 'New Earth Technologies 提供哪些补偿？',
          answer: '全额退款或免费不锈钢网罩修复套件，联系 844-841-2711、info@analemma-water.com 或 www.analemma-water.com/pages/recall。'
        },
        {
          question: '金属外壳内的玻璃内胆为何危险？',
          answer: '不透明钢壳遮挡了跌落或热胀冷缩产生的微裂纹，使碎玻璃在不知情下混入饮水。'
        },
        {
          question: '哪种水杯材质更安全？',
          answer: '无环氧/无玻璃内衬的 304/316L 不锈钢，或全程肉眼可检的透明 3.3 型高硼硅玻璃。'
        }
      ],
      relatedTools: [
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '热冲击破碎模拟器', url: prefixUrl('zh-cn', 'thermal-shock-simulator') },
        { name: '有毒溶出与 PFAS 评分卡', url: prefixUrl('zh-cn', 'toxic-leaching-scorecard') }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-conveyor-broiler-catalytic-nfpa-96-safety-guide',
      title: '業務用コンベアブロイラー触媒安全ガイド：Pt/Pd閉塞、油脂自然発火とNFPA 96基準',
      excerpt: '業務用コンベア焼き機の白金・パラジウム（Pt/Pd）触媒ハニカム安全解説：ダルシー背圧上昇（>0.18 in. w.g.）、OSHA/NIOSH/ACGIH 一酸化炭素・アクロレイン基準、800°C超熱焼結、NFPA 96第10.2条Ansul R-102消火対策。',
      date: DATE,
      readTime: '9分で読める',
      author: AUTHOR,
      intro: '大型ファストフード用コンベアブロイラーは毎時 400〜1,400 枚のパティを焼成し、大量の油脂エアロゾルを発生させます。上部の白金・パラジウム（Pt/Pd）触媒は EPA 5G・SCAQMD 1138 に準拠して煙を低減しますが、毎日の空焼き再生を怠ると 1.5 mm 流路が閉塞し、排気背圧上昇・CO 急増・315°C〜370°C の油脂自然発火リスクを招きます。',
      sections: [
        {
          title: '1. Pt/Pd ガンマアルミナ触媒による無炎酸化浄化',
          type: 'science',
          boxText: '100〜250 CPSI・25〜45 g/ft³ Pt/Pd 担持ハニカムが 315°C〜538°C で CO と油脂を分解（EPA 5G / SCAQMD 1138）。',
          content: 'コージェライトやステンレス担体の Pt/Pd ナノ粒子（5:1〜10:1）が、気化脂質（約39.5 MJ/kg）と CO を CO2 と水蒸気へ酸化し、可視煙を 92%〜98% 削減します。'
        },
        {
          title: '2. ダルシー・ワイスバッハ流路閉塞とバーナー酸欠窒息',
          type: 'science',
          boxText: '30%〜70% 閉塞で背圧が 0.04 から >0.18–0.45 in. w.g. へ急上昇し、一次空気吸入が阻害されます。',
          content: '毎日の20分空焼きを怠ると炭素スス・糖分・無機灰分が 1.5 mm セルを狭小化し、50% 閉塞で圧力損失が3倍以上に跳ね上がり黄火・不完全燃焼を起こします。'
        },
        {
          title: '3. OSHA・NIOSH・ACGIH の CO・アクロレイン基準値',
          type: 'regulation',
          boxText: 'CO：OSHA 50 ppm PEL、NIOSH 35 ppm REL（上限200）、ACGIH 25 ppm TLV。アクロレイン：各基準 0.10 ppm。',
          content: '背圧過多の不完全燃焼により厨房内 CO が労働安全基準を超過し、刺激性アクロレインも 0.10 ppm 基準へ上昇します。'
        },
        {
          title: '4. 油脂自然発火（315°C–370°C）と NFPA 96 消火装置',
          type: 'warning',
          boxText: '700°C超ホットスポットと換気低下でダクトが 325°C 超へ達し自然発火；NFPA 96 第10.2条は Ansul R-102 を義務化。',
          content: 'UL 197・ANSI Z83.11・NFPA 96 第8.2条は差圧遮断インターロックを、第10.2条は触媒直上への専用 UL 300 湿式化学消火ノズル設置を要求しています。'
        },
        {
          title: '5. 800°C 超による触媒ウォッシュコート熱焼結劣化',
          type: 'data',
          boxText: '800°C超で γ-Al2O3（~150 m²/g）が α-Al2O3（<15 m²/g）へ崩壊し、Pt/Pd 微粒子がオストワルド熟成で凝集します。',
          content: '異常過熱により活性表面積の最大 70% が永久喪失し、着火開始温度が 420°C 以上へ悪化します。'
        },
        {
          title: '6. 毎日20分の空焼き再生と四半期ごとの超音波洗浄',
          type: 'action',
          boxText: '閉店時の20分空焼きと90日ごとの非ケイ酸塩系アルカリ超音波洗浄を実施。高圧洗浄・ワイヤーブラシは厳禁。',
          content: '毎週 0.18 in. w.g. 差圧スイッチとバッフルを点検し、物理摩耗を避けて触媒寿命と防火安全を守りましょう。'
        }
      ],
      conclusion: '触媒式コンベアブロイラーの安全性は、毎日の熱再生・Type I 排気風量・差圧遮断・超音波洗浄の徹底で維持されます。シミュレーターで背圧と発火余裕を確認してください。',
      faqs: [
        {
          question: 'コンベアブロイラーでバーナー窒息が起きる排気背圧の目安は？',
          answer: '正常時は 0.03–0.06 in. w.g. です。0.15–0.18 in. w.g. を超えるとドラフトが詰まり黄火・CO急増を招きます。'
        },
        {
          question: '排気ダクト内の油脂エアロゾルは何℃で自然発火しますか？',
          answer: '標準的な牛脂で 315°C〜370°C、糖分を含むポークソーセージ脂では約 298°C 付近です。'
        },
        {
          question: '油脂火災等で触媒が 800°C を超えるとどうなりますか？',
          answer: 'ガンマアルミナがアルファアルミナへ相転移して微細孔が潰れ、Pt/Pd が焼結凝集して活性が永久低下します。'
        },
        {
          question: 'OSHA・NIOSH・ACGIH の CO 許容基準値は？',
          answer: 'OSHA PEL 50 ppm（8時間）、NIOSH REL 35 ppm（上限200 ppm）、ACGIH TLV 25 ppm（8時間）です。'
        },
        {
          question: 'Pt/Pd 触媒を高圧洗浄機やワイヤーブラシで掃除できますか？',
          answer: '不可です。貴金属層が剥離するため、毎日の20分空焼きと90日ごとの超音波アルカリ洗浄を行ってください。'
        }
      ],
      relatedTools: [
        { name: 'コンベアブロイラー触媒モデラー', url: prefixUrl('ja', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: '業務用チャーブロイラー PAH診断', url: prefixUrl('ja', 'commercial-charbroiler-pah-modeler') },
        { name: '無排気フード ESP＆オゾンモデラー', url: prefixUrl('ja', 'commercial-ventless-hood-esp-modeler') }
      ]
    },
    {
      slug: 'boon-nursh-baby-bottle-cpsc-recall-26-530-safety-guide',
      title: 'Boon NURSH 哺乳瓶リコール (CPSC #26-530)：外殻剥離による窒息危険と返金手続き',
      excerpt: 'CPSC リコール #26-530 公式確認：Walmart 専売 TOMY International Boon NURSH 8 oz Pink Tie Dye 哺乳瓶3本組（型番 B11654・UPC 669028116546）約4万パックの外殻剥離窒息リスクと $22 クレジット・交換手順。',
      date: DATE,
      readTime: '6分で読める',
      author: AUTHOR,
      intro: '2026年6月4日、米国 CPSC と TOMY International は Walmart 専売の Boon NURSH 8 oz 再利用可能哺乳瓶3本組（Pink Tie Dye、約40,000パック）についてリコール #26-530 を発表しました。硬質プラスチック外殻が膨れ・ひび割れ・剥離し、乳幼児の窒息事故を引き起こす恐れがあります。',
      sections: [
        {
          title: '1. リコール #26-530 の対象型番・販売期間',
          type: 'regulation',
          boxText: '2026年6月4日発表。約40,000セット：Boon NURSH 8 oz 3本組 Pink Tie Dye（型番 B11654、UPC 669028116546）。',
          content: '2025年11月〜2026年5月に全米 Walmart 店舗および Walmart.com で約20ドルで販売されました。'
        },
        {
          title: '2. 外殻の気泡・剥離による窒息ハザード',
          type: 'warning',
          boxText: '剥がれた薄いフィルム片を乳児が誤飲・誤嚥し気道閉塞する危険があります。',
          content: '洗浄や使用中に外殻表面が剥がれる事例が報告されており、直ちに使用を中止する必要があります。'
        },
        {
          title: '3. TOMY へのクレジット・交換申請手順',
          type: 'action',
          boxText: '本体に "RECALL" と油性ペンで書き、recall.tomy.com/nursh へ写真を提出して $22 booninc.com クレジットまたは別色交換を取得。',
          content: '電話 866-725-4407 または cs@tomy.com でも対応しています。'
        },
        {
          title: '4. 食洗機・蒸気滅菌による表面劣化チェック',
          type: 'science',
          boxText: 'アルカリ性洗剤と 65°C 超の高温乾燥は外装フィルムの剥離を早めます。',
          content: '毎回授乳前に明るい場所で外殻や乳首に浮き・亀裂がないか確認してください。'
        },
        {
          title: '5. より安全な哺乳瓶素材の選び方',
          type: 'data',
          boxText: '塗装やフィルムのない 3.3型ホウケイ酸ガラス（シリコンカバー付）または単一素材のプラチナシリコーン製を推奨。',
          content: '外装フィルムを省いた構造により剥離片リスクを根絶できます。'
        },
        {
          title: '6. 自宅・保育園の回収チェック',
          type: 'action',
          boxText: 'マザーズバッグや保育園の預け品も確認し、リコール品は絶対に譲渡・転売しないでください。',
          content: '3本すべてを回収・記録のうえ廃棄してください。'
        }
      ],
      conclusion: 'お手元に Pink Tie Dye の Boon NURSH 8 oz 哺乳瓶（B11654）がないか今すぐ確認し、TOMY へ $22 クレジットまたは交換を申請してください。',
      faqs: [
        {
          question: 'CPSC #26-530 の対象となる Boon NURSH 哺乳瓶はどれですか？',
          answer: '2025年11月〜2026年5月に Walmart で販売された Boon NURSH 8 oz 3本組 Pink Tie Dye（型番 B11654、UPC 669028116546）約40,000セットです。'
        },
        {
          question: 'Pink Tie Dye モデルのリコール原因は？',
          answer: '硬質プラスチック外殻が膨張・亀裂・剥離し、小さなフィルム片による幼児の窒息危険が生じるためです。'
        },
        {
          question: 'TOMY International の補償内容は？',
          answer: 'ボトルに "RECALL" と書いて写真を提出すると、$22 の booninc.com ストアクレジットまたは別カラーの3本組交換が受けられます。'
        },
        {
          question: '他の色の Boon NURSH もリコール対象ですか？',
          answer: '#26-530 は 8 oz 3本組 Pink Tie Dye（B11654）が対象ですが、他色も剥離がないか点検してください。'
        },
        {
          question: 'リコール対象の哺乳瓶を寄付やフリマ出品できますか？',
          answer: 'いいえ。リコール対象乳幼児用品の再配布・転売は禁止されています。'
        }
      ],
      relatedTools: [
        { name: '哺乳瓶・キッズ食器安全チェッカー', url: prefixUrl('ja', 'baby-bottle-safety-checker') },
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: 'プラスチック溶出チェッカー', url: prefixUrl('ja', 'kitchen-plastic-leaching-checker') }
      ]
    },
    {
      slug: 'analemma-glass-lined-water-bottle-cpsc-recall-26-475-safety-guide',
      title: 'Analemma ガラス内瓶ボトルリコール (CPSC #26-475)：内部ガラス破損危険と全額返金ガイド',
      excerpt: 'CPSC リコール #26-475 公式解説：Analemma 24 oz ガラス内瓶ステンレスボトル（黒・白、約800本）で内部破損20件・口腔負傷1件が発生。熱膨張差の仕組みと全額返金・修理キット申請手順。',
      date: DATE,
      readTime: '6分で読める',
      author: AUTHOR,
      intro: '2026年5月7日、米国 CPSC と New Earth Technologies d.o.o.（Analemma）は内部にガラス内瓶を備えた Analemma 24 oz ステンレスボトル約800本のリコール #26-475 を発表しました。口腔内負傷1件を含む20件の内部破損が報告されており、直ちに使用を中止してください。',
      sections: [
        {
          title: '1. リコール #26-475 の対象製品と識別方法',
          type: 'regulation',
          boxText: '2026年5月7日発表。2025年11月〜2026年2月に analemma-water.com で販売された黒・白 24 oz（約800本、約$250）。',
          content: '側面に Analemma ロゴ、"24 oz"、"Analemma The Architect of Life" が印刷されています。'
        },
        {
          title: '2. 不透明金属スリーブ内のガラス破損リスク',
          type: 'warning',
          boxText: '破損報告20件・口腔負傷1件：外側のステンレスが微細亀裂を隠し、破片混入を見抜けません。',
          content: '衝撃やキャップ締付後に内瓶が割れ、ガラス片を誤飲する恐れがあります。'
        },
        {
          title: '3. 全額返金またはステンレスメッシュ修理キット申請',
          type: 'action',
          boxText: '直ちに使用中止し 844-841-2711、info@analemma-water.com または analemma-water.com/pages/recall へ連絡。',
          content: '全額返金またはステンレスメッシュインサート付き無料修理キットを選択できます。'
        },
        {
          title: '4. ステンレスとガラスの熱膨張差による応力',
          type: 'science',
          boxText: '304 ステンレス（~17.3 µm/m·K）はガラスの2〜5倍膨張収縮し、境界応力を高めます。',
          content: '氷水や温水洗浄の繰り返しと軽微な衝撃でクラックが進展します。'
        },
        {
          title: '5. より安全な代替マイボトルの選び方',
          type: 'data',
          boxText: 'ガラス内筒や樹脂塗装のない 304/316L ステンレス単体、または視認可能な透明 3.3型ホウケイ酸ガラスを推奨。',
          content: '透明ガラスなら欠けやヒビを飲用前に100%視認できます。'
        },
        {
          title: '6. ガラス内瓶ボトル共通の安全点検',
          type: 'action',
          boxText: '落下や急温変の後は懐中電灯で内部を照らし異常がないか確認してください。',
          content: '異音や曇りがあれば耐貫通容器に包んで廃棄してください。'
        }
      ],
      conclusion: '黒または白の 24 oz Analemma ボトルをお持ちの場合は直ちに使用を中止し、CPSC #26-475 に基づき全額返金または修理キットを申請してください。',
      faqs: [
        {
          question: 'CPSC #26-475 の対象となる Analemma ボトルは？',
          answer: '2025年11月〜2026年2月に analemma-water.com で販売された黒・白の 24 oz ガラス内瓶ステンレスボトル（約800本）です。'
        },
        {
          question: 'なぜ Analemma 24 oz ボトルはリコールされたのですか？',
          answer: '内部ガラスが予期せず破損する事例が20件（うち口腔負傷1件）発生し、裂傷・誤飲の危険があるためです。'
        },
        {
          question: '公式の対応内容は？',
          answer: '全額返金またはステンレスメッシュ修理キットの無償提供です（844-841-2711 / info@analemma-water.com / www.analemma-water.com/pages/recall）。'
        },
        {
          question: '金属製ボトル内のガラス内瓶が危険な理由は？',
          answer: '不透明な金属外装が落下や熱衝撃によるヒビを隠し、破片が飲料に混入しやすいためです。'
        },
        {
          question: '日常使いに最も安全な水筒素材は？',
          answer: '無塗装 304/316L ステンレスまたは全壁面を目視確認できる透明 3.3型ホウケイ酸ガラスです。'
        }
      ],
      relatedTools: [
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: '熱衝撃破損シミュレーター', url: prefixUrl('ja', 'thermal-shock-simulator') },
        { name: '有害溶出・PFASスコアカード', url: prefixUrl('ja', 'toxic-leaching-scorecard') }
      ]
    }
  ]
};

const FILE_MAP = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json'
};

for (const [lang, relPath] of Object.entries(FILE_MAP)) {
  const fullPath = path.join(ROOT, relPath);
  const existing = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const toAdd = GUIDES[lang];
  let added = 0;

  for (const guide of toAdd) {
    if (!existing.some((item) => item.slug === guide.slug)) {
      existing.push(guide);
      added++;
    }
  }

  fs.writeFileSync(fullPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`✅ ${relPath}: added ${added} guides (total ${existing.length})`);
}

console.log('\n🎉 Wave 128 guides built across all 5 languages (191 -> 194 / 970 total).');
