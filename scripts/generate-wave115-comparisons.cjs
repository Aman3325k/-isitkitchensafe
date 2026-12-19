'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave115Slugs = [
  'steam-kettle-prv-vs-vacuum-breaker-safety',
  'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
  'front-control-gas-range-vs-rear-control-gas-range-safety',
  'wheat-straw-tableware-vs-stainless-steel-kids-plates',
  'copper-water-bottle-vs-stainless-steel-water-bottle',
];

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'steam-kettle-prv-vs-vacuum-breaker-safety',
      category: 'appliance-safety',
      item1: 'ASME Pressure Relief Valve (PRV — UV/HV Stamped)',
      item2: 'Spring-Loaded Vacuum Breaker (Negative-Pressure Check Valve)',
      winner: 'depends',
      verdict:
        'On a commercial steam-jacketed kettle governed by ASME Boiler & Pressure Vessel Code Section VIII, Division 1 and the National Board Inspection Code (NBIC), a pressure relief valve (PRV) and a vacuum breaker are strictly non-interchangeable and both mandatory for safe operation. The ASME-stamped PRV opens outward to vent saturated steam whenever jacket pressure exceeds Maximum Allowable Working Pressure (MAWP, typically 15–50 PSI), preventing catastrophic vessel rupture and scalding explosions. The spring-loaded vacuum breaker opens inward when condensing steam pulls the jacket below atmospheric pressure after shutdown or cold-water flushing, admitting ambient air to prevent inward collapse (implosion) of the thin 316L stainless inner liner. Never cap, plug, or substitute one valve for the other.',
      table: [
        {
          aspect: 'Trigger Event & Pressure Threshold',
          item1Value: 'OVERPRESSURE (> MAWP): Calibrated at 15–50 PSI (103–345 kPa) to protect against steam-supply regulator failure',
          item2Value: 'NEGATIVE PRESSURE (< 0 PSIG / Ambient): Cracks open under slight vacuum during rapid condensation or cold-water flush',
        },
        {
          aspect: 'Flow Direction & Physical Action',
          item1Value: 'OUTWARD DISCHARGE: Vents live steam through a downward-piped, unobstructed drain line (never capped)',
          item2Value: 'INWARD INTAKE: Draws clean ambient air into the jacket cavity until pressure equalizes near atmospheric',
        },
        {
          aspect: 'Primary Failure Mode Prevented',
          item1Value: 'Rupture, seam blowout, and 250°F–298°F steam explosion causing fatal kitchen burns',
          item2Value: 'Structural buckling, denting, weld cracking, and inward implosion of the inner cooking bowl',
        },
        {
          aspect: 'Governing Code & Stamp Requirement',
          item1Value: 'ASME Sec VIII Div 1 + NBIC: Mandatory UV or HV stamp and National Board capacity certification',
          item2Value: 'Manufacturer & ASME Vessel Design Spec: Required appurtenance for thin-wall jacketed vessel longevity',
        },
        {
          aspect: 'Routine Inspection & Maintenance',
          item1Value: 'Lift test lever monthly (while pressurized per OEM), check for mineral weeping, never disassemble spring',
          item2Value: 'Check brass/stainless poppet free movement quarterly; replace if clogged by hard-water scale or corrosion',
        },
      ],
      item1Pros: [
        'Prevents catastrophic pressure-vessel burst if upstream pressure-reducing valves stick open.',
        'Independently capacity-certified by the National Board to dump full steam-input rate.',
        'Provides unmistakable audible and visual steam-vent warning of overpressure faults.',
        'Required legally by municipal boiler inspectors and commercial property insurers.',
      ],
      item2Pros: [
        'Eliminates destructive vacuum collapse during post-boilout cold-water washdowns.',
        'Protects thin-wall 316L food-contact bowls from invisible metal fatigue at rim welds.',
        'Accelerates safe condensate drainage from the steam jacket at end of shift.',
        'Passive spring-loaded check mechanism requires zero electrical power to operate.',
      ],
      useCases: [
        'Equip every 15–50 PSI direct-steam and self-contained jacketed kettle with both devices independently ported.',
        'Pipe PRV discharge safely downward near a floor drain so sudden steam venting never strikes operator legs or faces.',
        'Immediately tag out any kettle with a weeping PRV, stuck vacuum breaker, or missing ASME/NBIC nameplate.',
      ],
      safetyNotes: [
        'Never install a shutoff valve between the steam jacket and the ASME pressure relief valve.',
        'Never plug a dripping PRV with pipe tape, a cap, or a wrench; persistent weeping signals scale buildup or regulator creep.',
        'Allow steam jackets to cool naturally or confirm vacuum breaker operation before flushing the bowl with icy water.',
      ],
      faqs: [
        {
          q: 'Can a pressure relief valve prevent a steam kettle from imploding?',
          a: 'No. A standard PRV only opens outward under positive pressure above MAWP (15–50 PSI). During rapid cooling, condensing steam creates negative pressure that pulls the valve tighter shut—only a vacuum breaker lets air in to stop implosion.',
        },
        {
          q: 'Why does my steam-jacketed kettle PRV keep dripping water or hissing?',
          a: 'Weeping usually means hard-water scale is fouling the valve seat, the upstream steam pressure regulator is creeping above MAWP, or thermal expansion is lifting the disc. Shut off steam supply and have a licensed technician inspect both devices—never cap it.',
        },
        {
          q: 'How often should a commercial kettle PRV and vacuum breaker be tested?',
          a: 'Most manufacturers and NBIC guidelines recommend testing the PRV lift lever monthly at low operating pressure (using PPE) and scheduling annual third-party boiler/vessel inspections to verify poppet travel, seat tightness, and unobstructed discharge piping.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Outward Positive-Pressure Relief (15–50 PSI) vs. Inward Negative-Pressure Check (< 0 PSIG)',
          threshold: 'MAWP 15–50 PSI (250–298°F saturated steam) | Vacuum onset below atmospheric (14.7 PSIA)',
          details: 'PRVs prevent vessel rupture under overpressure; vacuum breakers admit air during rapid post-cook condensation to prevent 316L bowl implosion.',
        },
        safetyStandard: {
          organization: 'ASME / National Board (NBIC) / NSF International',
          standard: 'ASME BPVC Section VIII Div 1 (UV/HV Stamp) & NBIC Part 2 Inspection',
          citation: 'Mandates certified overpressure relief capacity, unobstructed discharge piping, and periodic valve testing on jacketed vessels.',
        },
        applianceSpecs: {
          parameter: 'Dual-Valve Inspection & Lockout Protocol',
          guideline: 'Verify both PRV and vacuum breaker are installed with zero intermediate shutoff valves; test monthly and tag out weeping valves immediately.',
        },
      },
      relatedComparisons: [
        'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
        'stovetop-pressure-cooker-vs-electric-pressure-cooker',
      ],
      relatedItems: [
        '/tools/commercial-steam-jacket-kettle-modeler/',
        '/tools/commercial-tilting-braising-pan-modeler/',
        '/tools/commercial-steam-table-spore-modeler/',
      ],
    },
    {
      slug: 'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      category: 'food-storage',
      item1: 'Uncoated Corrugated / Silicone-Free Molded-Fiber Pizza Box (Post-2024 PFAS-Free)',
      item2: 'Legacy PFAS-Treated or Contaminated Recycled Greaseproof Cardboard',
      winner: 'item1',
      verdict:
        'Following the FDA February 2024 voluntary market phase-out of PFAS grease-proofing agents and its January 2025 Federal Register action revoking 35 abandoned Food Contact Notifications (FCNs), uncoated virgin corrugated kraft or certified PFAS-free pizza boxes are clearly safer than legacy fluorochemical-treated or poorly controlled recycled cardboard. Hot pizza (140°F–185°F), fat droplets, and acidic tomato sauce accelerate migration of fluorotelomers, heavy metals, and ortho-phthalates (DBP, DEHP, DIBP)—as highlighted by EU RASFF Alert 2026.11025 flagging lead and phthalates migrating from printed pizza cartons. Always pair takeout boxes with food-safe parchment liners if oil soak-through is a concern.',
      table: [
        {
          aspect: 'PFAS / Forever Chemical Exposure',
          item1Value: 'NONE INTENTIONALLY ADDED: Post-2024 U.S. kraft boxes rely on double-wall fluting or plant-wax barriers',
          item2Value: 'HIGH RISK IN LEGACY STOCK: Pre-2024 grease-proofing fluorotelomers migrate directly into hot cheese oil',
        },
        {
          aspect: 'Heavy Metal & Phthalate Migration',
          item1Value: 'LOW (VIRGIN KRAFT / FDA 21 CFR 176.170): Minimizes recycled printing-ink solvents and residual lead',
          item2Value: 'ELEVATED IN UNTESTED RECYCLED STOCK: EU RASFF 2026.11025 flagged lead + DBP, DEHP, and DIBP phthalates',
        },
        {
          aspect: 'Thermal Reheating Safety (Oven / Microwave)',
          item1Value: 'NEVER OVEN-BAKE: Even uncoated cardboard ignites near 425°F+ broilers; transfer slices to glass or steel',
          item2Value: 'HIGH HAZARD: Heating releases VOCs, ink fumes, phthalates, and accelerates PFAS volatilization',
        },
        {
          aspect: 'Regulatory Status (U.S. & EU)',
          item1Value: 'COMPLIANT: Aligned with FDA 2024 phase-out, Jan 2025 FCN abandonment, and EU PPWR PFAS caps',
          item2Value: 'RESTRICTED / PHASED OUT: 35 U.S. grease-proofing FCNs revoked; EU bans exceeding food-contact migration limits',
        },
        {
          aspect: 'Grease Containment & Compostability',
          item1Value: 'MODERATE: Soaks oil modestly, but fully recyclable/compostable where grease-free flaps detach',
          item2Value: 'HIGH BARRIER, POOR RECYCLING: Repels grease visually while contaminating municipal compost and soils',
        },
      ],
      item1Pros: [
        'Eliminates intentional PFAS grease-proofing agents phased out by the FDA in 2024–2025.',
        'Virgin kraft or tested food-grade liners cut recycled ink mineral oil (MOSH/MOAH) and phthalate risk.',
        'Pairs safely with unbleached silicone-coated parchment circles for high-fat pies.',
        'Avoids long-term persistence of fluorochemicals in compost and groundwater streams.',
      ],
      item2Pros: [
        'Resists visible bottom oil stains during long hot delivery routes.',
        'Maintains temporary box rigidity under heavy wet toppings.',
        'Often lower unit cost in older unverified regional import supply chains.',
      ],
      useCases: [
        'Move leftover pizza off ANY cardboard carton into glass or stainless storage within 2 hours of delivery.',
        'Ask local pizzerias whether boxes carry BPI-certified PFAS-free or FDA 21 CFR 176.170 virgin-fiber compliance.',
        'Line direct oven reheats with a baking steel, stainless tray, or parchment sheet—never the delivery box.',
      ],
      safetyNotes: [
        'Do not reheat pizza inside a takeout box in a microwave or conventional oven; hot fat speeds ink/phthalate migration and risks ignition.',
        'Avoid placing pizza directly on heavily printed inner lid graphics where residual lead or plasticizers can transfer.',
        'Refrigerate perishable dairy/meat pizzas within 2 hours (1 hour above 90°F / 32°C) to prevent bacterial toxin growth.',
      ],
      faqs: [
        {
          q: 'Are pizza boxes in the U.S. completely PFAS-free now?',
          a: 'In February 2024 the FDA announced U.S. manufacturers ended sales of PFAS grease-proofing agents for paper food packaging, and in January 2025 revoked 35 related Food Contact Notifications. However, older stockpiles and unverified imported boxes can still enter supply chains, so checking vendor PFAS-free specs remains wise.',
        },
        {
          q: 'Can recycled cardboard pizza boxes contain lead or phthalates?',
          a: 'Yes, if manufacturers skip functional barriers. EU RASFF alert 2026.11025 (December 2026) specifically flagged pizza boxes migrating lead alongside DBP, DEHP, and DIBP phthalates into food simulants due to contaminated paperboard/ink inputs.',
        },
        {
          q: 'Is it safe to put a pizza box straight into a warm oven to keep slices hot?',
          a: 'No. Cardboard ignites near 425°F (218°C) and warming glued, inked cartons releases volatile organic compounds and accelerates chemical migration into hot cheese fat. Transfer slices directly to an oven-safe metal pan or baking stone.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Virgin Uncoated Corrugated Kraft vs. PFAS / Recycled Ink-Contaminated Board',
          threshold: 'Paper ignition >425°F (218°C) | Zero intentional PFAS (FDA 2024–2025 revocation)',
          details: 'Hot fatty foods (140–185°F) maximize lipophilic migration of fluorotelomers, DBP/DEHP/DIBP phthalates, and residual printing-ink heavy metals.',
        },
        safetyStandard: {
          organization: 'US FDA / EU RASFF / EC 1935/2004',
          standard: 'FDA 21 CFR 176.170, Jan 2025 FCN Revocation (35 FCNs) & RASFF 2026.11025',
          citation: 'Documents cessation of U.S. PFAS paper grease-proofers and EU enforcement against lead and phthalate migration in pizza cartons.',
        },
        applianceSpecs: {
          parameter: 'Takeout Box Storage & Reheating Safety Protocol',
          guideline: 'Transfer slices to glass/steel within 2 hours, never bake or microwave the box, and use unbleached parchment under greasy pies.',
        },
      },
      relatedComparisons: [
        'molded-fiber-takeout-bowl-vs-glass-container',
        'black-plastic-takeout-container-vs-clear-pp-microwave',
      ],
      relatedItems: [
        '/tools/plasticizer-microplastic-burden-estimator/',
        '/tools/toxic-leaching-scorecard/',
        '/tools/product-recalls-scanner/',
      ],
    },
    {
      slug: 'front-control-gas-range-vs-rear-control-gas-range-safety',
      category: 'appliance-safety',
      item1: 'Front-Control Slide-In Gas Range (Push-and-Turn Knobs)',
      item2: 'Rear-Control Freestanding Gas Range (Backguard Knobs)',
      winner: 'item2',
      verdict:
        'For households with young children, pets, or tight galley walkways, rear-control gas ranges provide a significant passive fire- and gas-leak safety advantage over front-control slide-in models. While ANSI Z21.1 / CSA 1.1 requires push-and-turn valves on North American gas stoves, front-mounted knobs sit directly at waist, elbow, and dog-paw height—driving repeated CPSC accidental-ignition fire recalls such as Recall #26-606 (Best Buy Insignia gas ranges, July 2026). Both layouts share identical indoor combustion pollutant concerns: unvented gas burners can push indoor NO₂ past WHO guidelines (25 µg/m³ 24-hour, 200 µg/m³ 1-hour), making an externally vented range hood essential regardless of knob placement.',
      table: [
        {
          aspect: 'Accidental Knob Activation / Pet & Child Risk',
          item1Value: 'HIGHER: Easily bumped by hips, sweaters, toddlers, or jumping pets; frequent driver of CPSC fire recalls',
          item2Value: 'LOW: Elevated on backguard out of easy hip/paw reach; reduces unintended valve opening and fires',
        },
        {
          aspect: 'Burn & Reaching Hazard Over Hot Pots',
          item1Value: 'SAFER REACH: Operators adjust flame without reaching arms across active steaming pots or boiling oil',
          item2Value: 'MODERATE REACH RISK: Must avoid loose sleeves when reaching over active rear burners to adjust heat',
        },
        {
          aspect: 'Governing Standards & Interlocks',
          item1Value: 'ANSI Z21.1 / CSA 1.1: Push-and-turn mandatory; look for added dual-action knob locks or smart alerts',
          item2Value: 'ANSI Z21.1 / CSA 1.1: Meets identical gas-train standards plus passive height separation',
        },
        {
          aspect: 'Indoor NO₂ & Combustion Pollutants',
          item1Value: 'IDENTICAL: Unvented burners spike NO₂ above WHO 24-hr (25 µg/m³) & 1-hr (200 µg/m³) guidelines',
          item2Value: 'IDENTICAL: Unvented burners spike NO₂ above WHO guidelines and EPA 100 ppb outdoor benchmark',
        },
        {
          aspect: 'ADA / Seated Accessibility',
          item1Value: 'SUPERIOR: Required for ADA-compliant accessible kitchens so users never reach across open flames',
          item2Value: 'POOR: Seated operators face high scald/burn hazards reaching over front cookware',
        },
      ],
      item1Pros: [
        'Prevents sleeve ignition and arm steam-burns from reaching across hot front pots.',
        'Meets ADA universal-design accessibility for seated cooks.',
        'Modern higher-tier models add electronic flame-failure shutoff and physical knob lockout covers.',
        'Creates a sleek built-in counter aesthetic with easy backsplash cleaning.',
      ],
      item2Pros: [
        'Keeps gas valves passively out of reach of toddlers, leaning hips, and dogs/cats.',
        'Significantly lower incidence of accidental knob-bump house fires in CPSC incident logs.',
        'Integrated metal backguard shields drywalls from grease splatter and radiant flame heat.',
        'Usually lower upfront purchase cost with simpler mechanical servicing.',
      ],
      useCases: [
        'Choose rear-control ranges in homes with curious toddlers, large pets, or narrow crowded aisles.',
        'If buying front-control, mandate removable childproof knob locks, automatic re-ignition, and check CPSC recalls.',
        'Pair every gas range with a ducted exterior range hood running on medium-high on all simmering and searing sessions.',
      ],
      safetyNotes: [
        'Inspect CPSC recall notices (e.g., Recall #26-606 front-knob fire hazard and #26-756 manifold test-port cap hazard) by exact model/serial.',
        'Install a hardwired or battery CO detector on the same floor and test quarterly—never use a gas oven for space heating.',
        'Always turn pot handles inward and run a vented range hood whenever cooking to keep indoor NO₂ below WHO 25 µg/m³ (24-hr).',
      ],
      faqs: [
        {
          q: 'Are front-control gas ranges prone to accidental fires?',
          a: 'Yes, CPSC data links thousands of residential stove fires to accidentally bumped front knobs—prompting recalls such as #26-606 (Insignia front-control gas ranges) and updated push-to-turn force and collar recommendations.',
        },
        {
          q: 'Do rear-control gas stoves emit less NO₂ than front-control stoves?',
          a: 'No. Knob location does not alter burner combustion chemistry. Both release identical NO₂, CO, and trace benzene unless mitigated by an externally ducted range hood or switching to induction.',
        },
        {
          q: 'How can I make an existing front-control gas stove safer around pets and kids?',
          a: 'Add heat-resistant locking knob covers, remove knobs when not actively cooking if pets jump on counters, verify dual-action push-and-turn detent tension, and keep combustibles (towels, cutting boards, oils) completely off the cooktop.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Front Waist-Height Valves vs. Elevated Backguard Valves (Shared Gas Combustion)',
          threshold: 'WHO NO₂: 25 µg/m³ (24-hr) & 200 µg/m³ (1-hr) | EPA Outdoor NAAQS: 100 ppb (1-hr)',
          details: 'Rear controls minimize accidental mechanical activation; both layouts require ducted exhaust capture to prevent indoor NO₂ accumulation.',
        },
        safetyStandard: {
          organization: 'ANSI / CSA / US CPSC / WHO',
          standard: 'ANSI Z21.1 / CSA 1.1, CPSC Recalls #26-606 & #26-756, WHO 2021 IAQ Guidelines',
          citation: 'Establishes push-and-turn mechanical knob standards, recall benchmarks for fire/leak hazards, and health-based NO₂ limits.',
        },
        applianceSpecs: {
          parameter: 'Cooktop Accidental-Ignition & Ventilation Protocol',
          guideline: 'Install locking covers on front knobs with kids/pets, verify serial against CPSC recalls, and run exterior-ducted exhaust on every cook.',
        },
      },
      relatedComparisons: [
        'induction-vs-gas-stove',
        'ducted-range-hood-vs-recirculating-charcoal-filter',
      ],
      relatedItems: [
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/product-recalls-scanner/',
      ],
    },
    {
      slug: 'wheat-straw-tableware-vs-stainless-steel-kids-plates',
      category: 'container-material',
      item1: 'Wheat-Straw / Plant-Fiber Composite Kids Plate (PP or Melamine Binder)',
      item2: 'Food-Grade 304 (18/8) / 316L Stainless Steel Kids Plate',
      winner: 'item2',
      verdict:
        'Certified 304 (18/8) or 316L stainless steel plates decisively outperform wheat-straw and bamboo-composite kids plates for chemical inertness, heat stability, and lifetime durability. Despite "eco" or "plant-based" branding, wheat-straw plates are molded plastic composites—typically wheat fibers bound in polypropylene (PP #5) or unauthorized melamine-formaldehyde resin (banned in the EU under Regulation (EU) No 10/2011 and repeatedly seized via RASFF alerts such as 2026.7922). Stainless steel contains zero synthetic polymer binders, zero formaldehyde, sheds zero microplastics during utensil scraping or dishwashing, and withstands boiling/sanitizing dishwasher cycles indefinitely.',
      table: [
        {
          aspect: 'True Chemical Composition',
          item1Value: 'PLASTIC COMPOSITE: Ground straw (~20–50%) suspended in PP #5 or melamine-formaldehyde (MF) resin',
          item2Value: 'MONOLITHIC ALLOY (304 / 316L): Solid iron-chromium-nickel food-contact steel; zero plastic binder',
        },
        {
          aspect: 'Formaldehyde / Melamine & Microplastic Risk',
          item1Value: 'ELEVATED IF MF-BOUND OR HEATED: Exceeds EU 2.5 mg/kg melamine & 15 mg/kg formaldehyde SMLs in hot/acidic food',
          item2Value: 'ZERO POLYMER/FORMALDEHYDE: Knife cuts and dishwashers release zero microplastics; minimal Cr/Ni trace release',
        },
        {
          aspect: 'Microwave Safety',
          item1Value: 'CAUTION / NEVER FOR MF: Pure PP #5 tolerated briefly; MF/unknown wheat-straw blends degrade & crack',
          item2Value: 'NOT MICROWAVE-SAFE: Metal reflects RF energy (arcing hazard); transfer food to glass before microwaving',
        },
        {
          aspect: 'Dishwasher Sanitize & Thermal Limit',
          item1Value: 'DEGRADES OVER TIME: Repeated 140°F–160°F (60–71°C) wash cycles roughen surface & accelerate leaching',
          item2Value: 'INDESTRUCTIBLE: Safe past 180°F (82°C) commercial sanitizing cycles; zero warping, staining, or odor retention',
        },
        {
          aspect: 'Regulatory Compliance (EU & U.S.)',
          item1Value: 'RESTRICTED IN EU: Unauthorized bamboo/wheat-straw plastic fillers violate (EU) No 10/2011 (RASFF 2026.7922)',
          item2Value: 'UNIVERSALLY ACCEPTED: Complies with FDA Food Code § 4-101.11 & CoE CM/Res(2020)9 (Ni ≤0.14 mg/kg)',
        },
      ],
      item1Pros: [
        'Lightweight, quiet on highchair trays, and shatterproof when dropped.',
        'Microwave-compatible only when independently verified as pure PP #5 (no melamine).',
        'Colorful matte finishes appeal visually to picky toddlers.',
      ],
      item2Pros: [
        'Zero plastic binders, zero formaldehyde, zero melamine, and zero microplastic shedding.',
        'Shatterproof and virtually impossible for toddlers to crack, chip, or chew apart.',
        'Withstands high-heat dishwasher sanitizing and acidic foods like citrus or marinara.',
        '100% endlessly recyclable scrap steel after decades of family reuse.',
      ],
      useCases: [
        'Choose 304 or 316L stainless steel divided trays for everyday toddler meals, hot soups, and acidic sauces.',
        'Plate cold/room-temp snacks only if using certified pure-PP wheat-straw plates—discard scratched or hazy pieces.',
        'Use borosilicate or tempered opal glass bowls whenever you need to reheat kids’ food directly in the microwave.',
      ],
      safetyNotes: [
        'Never microwave any plate labeled "bamboo", "wheat straw", or "melamine" unless the binder is verified pure PP #5 and manufacturer-rated microwave safe.',
        'Inspect children’s tableware recalls and avoid unbranded composite sets claiming "100% natural" or "biodegradable" without resin disclosure.',
        'Check stainless steel plates for food-grade 304 (18/8) or 316 stamping—avoid unverified decorative trays or sharp rolled rims.',
      ],
      faqs: [
        {
          q: 'Are wheat-straw kids plates actually plastic-free?',
          a: 'No. Ground wheat straw or rice husk is only a filler mixed into synthetic polymer glue—usually polypropylene (#5) or melamine-formaldehyde resin—so the plate can hold its shape and resist water.',
        },
        {
          q: 'Why does the EU restrict wheat-straw and bamboo melamine tableware?',
          a: 'Under EU Regulation (EU) No 10/2011, ground plant fibers are unauthorized additives in plastic food-contact materials. Lab testing by the German BfR and RASFF (e.g., Alert 2026.7922) showed accelerated leaching of melamine (>2.5 mg/kg) and formaldehyde (>15 mg/kg) with hot or acidic foods.',
        },
        {
          q: 'Is stainless steel safe for toddlers eating tomato sauce or citrus?',
          a: 'Yes. Certified 304 (18/8) and 316L stainless steel easily meet Council of Europe CM/Res(2020)9 release limits (nickel ≤0.14 mg/kg, chromium(III) ≤1 mg/kg under the 2024 guide) during normal room-temperature or warm meal service.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Plant-Fiber Polymer Composite (PP/MF Resin) vs. Monolithic 304/316L Stainless Steel',
          threshold: 'EU SML: Melamine 2.5 mg/kg, Formaldehyde 15 mg/kg | CoE 2024 Stainless Ni: 0.14 mg/kg',
          details: 'Composite plates risk resin hydrolysis and microplastic shedding under heat/acid; stainless steel offers zero organic binder migration.',
        },
        safetyStandard: {
          organization: 'European Commission / German BfR / CoE EDQM / FDA',
          standard: 'Reg (EU) No 10/2011, RASFF 2026.7922 & CoE CM/Res(2020)9 (2024 Ed.)',
          citation: 'Restricts unauthorized plant-fiber plastic additives and defines specific release limits for metals in food-contact stainless alloys.',
        },
        applianceSpecs: {
          parameter: 'Kids Tableware Microwave & Sanitation Protocol',
          guideline: 'Use 304/316L stainless for dishwasher sanitizing, avoid microwaving metal or composite plates, and reheat in borosilicate glass.',
        },
      },
      relatedComparisons: [
        'melamine-vs-bamboo-fiber-dinnerware',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: [
        '/tools/melamine-tableware-formaldehyde-modeler/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
        '/tools/product-recalls-scanner/',
      ],
    },
    {
      slug: 'copper-water-bottle-vs-stainless-steel-water-bottle',
      category: 'container-material',
      item1: 'Unlined Pure Copper Water Bottle (Ayurvedic / Bare Cu)',
      item2: 'Food-Grade 18/8 (304) Stainless Steel Water Bottle (Unlined)',
      winner: 'item2',
      verdict:
        'For everyday hydration across plain, sparkling, iced, hot, or citrus-infused beverages, unlined 18/8 (304) food-grade stainless steel is decisively safer and more versatile than bare copper. Under FDA Food Code § 4-101.14, bare copper is prohibited from contacting liquids below pH 6.0 because acidic drinks like lemon water (pH 2.0–3.0), vinegar, tea, or electrolytes rapidly dissolve copper ions far above the U.S. EPA action level (1.3 mg/L) and WHO provisional drinking-water guideline (2.0 mg/L), risking acute nausea, vomiting, and GI distress—and serious harm for people with Wilson’s disease. Bare copper bottles are safe only for cool, plain, neutral-pH water stored briefly.',
      table: [
        {
          aspect: 'Acidic Beverage Safety (Lemon, Citrus, Electrolytes)',
          item1Value: 'UNSAFE (PROHIBITED < pH 6.0): Lemon water (pH 2–3) rapidly dissolves toxic copper citrate salts',
          item2Value: 'EXCELLENT: Passivated Cr₂O₃ oxide layer safely holds citrus water, tea, coffee, and sports drinks',
        },
        {
          aspect: 'EPA & WHO Copper Drinking-Water Limits',
          item1Value: 'CAN EXCEED WITH LONG SOAK / ACID: EPA action level 1.3 mg/L; WHO guideline 2.0 mg/L',
          item2Value: 'NEGLIGIBLE RELEASE: Zero copper alloy hazard; Ni ≤0.14 mg/kg (CoE CM/Res(2020)9)',
        },
        {
          aspect: 'Hot Liquid & Thermal Insulation Compatibility',
          item1Value: 'POOR / HIGH BURN RISK: Conducts heat instantly; unlined copper accelerates oxidation when hot',
          item2Value: 'SUPERIOR: Vacuum-insulated 18/8 bottles safely keep coffee hot or water icy for 12–24 hours',
        },
        {
          aspect: 'Cleaning, Tarnish & Maintenance',
          item1Value: 'HIGH: Oxidizes into green-brown patina/verdigris; requires careful lemon-salt scrub & thorough rinse',
          item2Value: 'LOW: Dishwasher-safe body (check lid gasket); resists rust, corrosion, and metallic taste',
        },
        {
          aspect: 'Vulnerable Population Risk',
          item1Value: 'CONTRAINDICATED: Risky for infants, pregnant users, liver disease, or Wilson’s disease patients',
          item2Value: 'BROADLY SAFE: Standard safe vessel choice (avoid if severe systemic nickel allergy to trace ions)',
        },
      ],
      item1Pros: [
        'Mild oligodynamic antimicrobial effect against certain microbes in plain stagnant water over hours.',
        'Traditional heirloom aesthetic when limited strictly to neutral-pH cool drinking water.',
        'Naturally recyclable solid metal with zero plastic bottle liner inside the flask body.',
      ],
      item2Pros: [
        'Safe across wide pH range (lemon water, iced tea, coffee, sports drinks, carbonated water).',
        'Vacuum insulation keeps beverages hot or cold without burning hands or sweating.',
        'Complies cleanly with FDA Food Code § 4-101.11 and CoE CM/Res(2020)9 metal release limits.',
        'Easy daily sanitization with soap, bottle brush, or dishwasher—zero verdigris corrosion.',
      ],
      useCases: [
        'Choose 18/8 (304) or 316 stainless steel for gym workouts, travel, lemon water, coffee, and children’s lunches.',
        'Restrict unlined copper bottles strictly to plain, room-temperature, neutral-pH tap/filtered water—never overnight juice.',
        'Stop using any copper bottle showing blue-green verdigris crust inside or a strong bitter metallic taste.',
      ],
      safetyNotes: [
        'FDA Food Code § 4-101.14 explicitly forbids bare copper contact with acidic food/beverages below pH 6.0.',
        'Never add lemon wedges, apple cider vinegar, sparkling water, kombucha, or boiling water to unlined copper.',
        'Individuals with Wilson’s disease or chronic liver/kidney impairment must avoid copper drinking vessels entirely.',
      ],
      faqs: [
        {
          q: 'Why can’t you put lemon water in a copper water bottle?',
          a: 'Lemon juice sits around pH 2.0–3.0. That acid strips bare copper into dissolved copper salts (copper citrate), quickly exceeding the EPA 1.3 mg/L action level and WHO 2.0 mg/L guideline—which can trigger nausea, stomach cramps, and vomiting.',
        },
        {
          q: 'Is drinking plain water from a copper bottle overnight safe?',
          a: 'For healthy adults using a clean, unlined, lead-free copper bottle filled strictly with cool, plain, neutral-pH water (pH ~7), modest copper dissolution typically stays within dietary limits—though switching to stainless steel eliminates accidental acid/over-soak exposure entirely.',
        },
        {
          q: 'How do I check if a copper bottle is really pure copper vs. copper-plated steel?',
          a: 'Pure unlined copper is non-magnetic, feels heavy, develops warm orange-brown tarnish inside over time, and shows no peeling chrome/silver layer along the rim threads. Even pure copper should be verified lead-free for soldered seams.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Bare Unlined Copper (pH ≥ 6.0 Only) vs. Passivated 18/8 (304) Stainless Steel',
          threshold: 'EPA Copper Action Level: 1.3 mg/L | WHO Guideline: 2.0 mg/L | FDA Copper Cutoff: pH < 6.0',
          details: 'Low-pH drinks (lemon pH 2–3) oxidize bare copper rapidly; Cr₂O₃ passivation on 304 stainless blocks acid corrosion.',
        },
        safetyStandard: {
          organization: 'US FDA / US EPA / WHO / CoE EDQM',
          standard: 'FDA Food Code § 4-101.14, EPA Lead & Copper Rule (1.3 mg/L), WHO 2.0 mg/L & CoE CM/Res(2020)9',
          citation: 'Restricts bare copper with acidic beverages below pH 6.0 and sets health-protective drinking-water copper ceilings.',
        },
        applianceSpecs: {
          parameter: 'Safe Hydration Vessel Usage Protocol',
          guideline: 'Use 304/316 stainless for acidic, hot, or carbonated drinks; restrict bare copper solely to plain neutral-pH cool water.',
        },
      },
      relatedComparisons: [
        'borosilicate-glass-vs-stainless-steel-water-bottle',
        'copper-vs-stainless-steel-cookware',
      ],
      relatedItems: [
        '/tools/copper-cookware-toxicity-modeler/',
        '/tools/water-filter-efficiency-analyzer/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
      ],
    },
  ],

  es: [
    {
      slug: 'steam-kettle-prv-vs-vacuum-breaker-safety',
      category: 'appliance-safety',
      item1: 'Válvula de Alivio de Presión ASME (PRV — Sello UV/HV)',
      item2: 'Rompedor de Vacío con Resorte (Válvula Antirretorno de Presión Negativa)',
      winner: 'depends',
      verdict:
        'En una marmita comercial con camisa de vapor regulada por ASME Sección VIII, División 1 y el Código de Inspección del National Board (NBIC), la válvula de alivio de presión (PRV) y el rompedor de vacío NO son intercambiables y ambos son obligatorios. La PRV certificada por ASME abre hacia afuera para liberar vapor si la presión supera la presión máxima de trabajo admisible (MAWP, 15–50 PSI), evitando explosiones y quemaduras. El rompedor de vacío abre hacia adentro cuando el vapor se condensa y genera presión negativa tras el enfriamiento o lavado con agua fría, admitiendo aire para evitar la implosión de la cuba interior de acero inoxidable 316L.',
      table: [
        { aspect: 'Evento Activador y Umbral', item1Value: 'SOBREPRESIÓN (> MAWP): Calibrada a 15–50 PSI (103–345 kPa) ante fallo del regulador de vapor', item2Value: 'PRESIÓN NEGATIVA (< 0 PSIG): Se abre con vacío leve durante condensación rápida o lavado frío' },
        { aspect: 'Dirección de Flujo', item1Value: 'DESCARGA EXTERNA: Evacúa vapor por tubería despejada hacia el drenaje (nunca taponar)', item2Value: 'ENTRADA DE AIRE: Permite entrada de aire ambiente para igualar presión atmosférica' },
        { aspect: 'Fallo Principal Prevenido', item1Value: 'Ruptura de costura y explosión de vapor a 121°C–148°C', item2Value: 'Abolladura, grietas de soldadura e implosión de la cuba interna' },
        { aspect: 'Código y Certificación', item1Value: 'ASME Sec VIII Div 1 + NBIC: Sello obligatorio UV o HV y capacidad certificada', item2Value: 'Especificación OEM / ASME: Accesorio esencial para paredes delgadas de camisa' },
        { aspect: 'Inspección Periódica', item1Value: 'Probar palanca mensualmente y revisar goteos de sarro; no desmontar el resorte', item2Value: 'Revisar libre movimiento trimestralmente y sustituir si hay incrustaciones minerales' },
      ],
      item1Pros: [
        'Evita estallido catastrófico si falla el regulador reductor de presión.',
        'Capacidad de alivio certificada de forma independiente por el National Board.',
        'Alerta audible y visual inmediata ante sobrepresión.',
        'Obligatoria por inspectores de calderas y aseguradoras comerciales.',
      ],
      item2Pros: [
        'Evita colapso por vacío durante el lavado rápido con agua fría.',
        'Protege la cuba 316L contra fatiga metálica invisible en las soldaduras.',
        'Acelera el drenaje seguro del condensado al cerrar turno.',
        'Mecanismo pasivo con resorte que funciona sin energía eléctrica.',
      ],
      useCases: [
        'Instale ambos dispositivos en conexiones independientes en toda marmita de vapor de 15–50 PSI.',
        'Dirija la descarga de la PRV hacia abajo cerca de un desagüe de piso lejos del operador.',
        'Retire de servicio cualquier equipo con PRV goteando, rompedor atascado o placa ASME ilegible.',
      ],
      safetyNotes: [
        'Nunca instale una válvula de cierre entre la camisa de vapor y la PRV ASME.',
        'Nunca tapone una PRV que gotea; indica sarro en el asiento o sobrepresión del regulador.',
        'Deje enfriar la camisa o verifique el rompedor de vacío antes de verter agua helada.',
      ],
      faqs: [
        { q: '¿Una válvula de alivio de presión evita que la marmita implosione?', a: 'No. La PRV solo se abre hacia afuera ante sobrepresión positiva. Al enfriarse el vapor, el vacío cierra aún más la PRV; solo un rompedor de vacío deja entrar aire para impedir la implosión.' },
        { q: '¿Por qué mi PRV gotea o sisea constantemente?', a: 'Suele deberse a incrustaciones de cal en el asiento o un regulador de vapor defectuoso que supera la MAWP. Cierre el vapor y solicite inspección técnica; jamás la tapone.' },
        { q: '¿Con qué frecuencia se prueban ambos dispositivos?', a: 'Los fabricantes y el NBIC recomiendan probar la palanca de la PRV mensualmente con equipo de protección y realizar una inspección anual certificada del recipiente y la descarga.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Alivio de Sobrepresión (15–50 PSI) vs. Antirretorno de Vacío (< 0 PSIG)', threshold: 'MAWP 15–50 PSI (121–148°C vapor saturado) | Vacío bajo 14.7 PSIA', details: 'La PRV protege contra explosión; el rompedor de vacío admite aire para evitar el colapso de la cuba 316L.' },
        safetyStandard: { organization: 'ASME / NBIC / NSF', standard: 'ASME BPVC Sección VIII Div 1 (UV/HV) y NBIC Parte 2', citation: 'Regula capacidad de alivio, descarga despejada e inspección periódica en marmitas de vapor.' },
        applianceSpecs: { parameter: 'Protocolo de Inspección Dual', guideline: 'Instale ambos dispositivos sin válvulas de bloqueo intermedias, pruebe mensualmente y etiquete equipos con fuga.' },
      },
      relatedComparisons: ['tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety', 'stovetop-pressure-cooker-vs-electric-pressure-cooker'],
      relatedItems: ['/tools/commercial-steam-jacket-kettle-modeler/', '/tools/commercial-tilting-braising-pan-modeler/', '/tools/commercial-steam-table-spore-modeler/'],
    },
    {
      slug: 'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      category: 'food-storage',
      item1: 'Caja de Pizza de Cartón Corrugado Sin Recubrir / Libre de PFAS (Post-2024)',
      item2: 'Cartón Antigrasa Heredado con PFAS o Fibra Reciclada No Controlada',
      winner: 'item1',
      verdict:
        'Tras la eliminación voluntaria de agentes antigrasa con PFAS en EE. UU. (FDA febrero 2024) y la revocación de 35 notificaciones FCN en enero de 2025, el cartón corrugado virgen certificado sin PFAS es claramente más seguro. La pizza caliente (60°C–85°C), la grasa y la salsa ácida aceleran la migración de fluorotelómeros, metales pesados y ftalatos (DBP, DEHP, DIBP), tal como evidenció la alerta RASFF 2026.11025 de la UE por plomo y ftalatos en cajas de pizza.',
      table: [
        { aspect: 'Exposición a PFAS', item1Value: 'SIN PFAS AÑADIDOS: Cajas post-2024 usan doble pared corrugada o barreras vegetales', item2Value: 'ALTO RIESGO: Los tratamientos antigrasa heredados migran al queso graso caliente' },
        { aspect: 'Metales Pesados y Ftalatos', item1Value: 'BAJO (KRAFT VIRGEN FDA 21 CFR 176.170): Minimiza tintas recicladas y residuos de plomo', item2Value: 'ELEVADO EN RECICLADO SIN BARRERA: RASFF 2026.11025 detectó plomo, DBP, DEHP y DIBP' },
        { aspect: 'Recalentamiento en Horno/Microondas', item1Value: 'NO HORNEAR: El cartón puede arder cerca de 218°C; pase la pizza a vidrio o acero', item2Value: 'PELIGRO ALTO: Libera COV, vapores de tinta, ftalatos y volatiliza PFAS' },
        { aspect: 'Estado Regulatorio', item1Value: 'CONFORME: Alineado con fase de salida FDA 2024–2025 y normas UE', item2Value: 'RESTRINGIDO: 35 FCN revocadas en EE. UU.; retiros en aduanas de la UE' },
        { aspect: 'Contención de Grasa y Compostaje', item1Value: 'MODERADA: Absorbe algo de aceite pero se recicla/composta sin químicos eternos', item2Value: 'BARRERA ALTA, MALA RECICLABILIDAD: Contamina compost y suelos con PFAS' },
      ],
      item1Pros: [
        'Elimina tratamientos antigrasa con PFAS retirados por la FDA en 2024–2025.',
        'La fibra virgen reduce drásticamente ftalatos y aceites minerales de tintas recicladas.',
        'Combina de forma segura con papel pergamino sin blanquear bajo pizzas muy grasas.',
        'Evita la acumulación persistente de fluorados en compost y agua.',
      ],
      item2Pros: [
        'Reduce manchas visibles de aceite durante entregas largas.',
        'Mantiene rigidez temporal con ingredientes húmedos.',
        'Menor precio unitario en cadenas de importación antiguas.',
      ],
      useCases: [
        'Pase las sobras de pizza a vidrio o acero inoxidable dentro de las 2 horas posteriores.',
        'Pregunte a la pizzería si sus cajas cumplen con fibra virgen 21 CFR 176.170 o certificación libre de PFAS.',
        'Recaliente siempre sobre bandeja metálica o piedra, jamás dentro de la caja.',
      ],
      safetyNotes: [
        'Nunca meta la caja de cartón al microondas ni al horno convencional.',
        'Evite el contacto directo del queso caliente con tintas impresas en el interior.',
        'Refrigere las pizzas perecederas antes de 2 horas (1 hora si hace más de 32°C).',
      ],
      faqs: [
        { q: '¿Todas las cajas de pizza en EE. UU. ya están libres de PFAS?', a: 'Desde febrero de 2024 dejaron de venderse agentes antigrasa PFAS en EE. UU. y en enero de 2025 se revocaron 35 FCN, pero aún pueden circular inventarios antiguos o importaciones no verificadas.' },
        { q: '¿Pueden las cajas recicladas contener plomo o ftalatos?', a: 'Sí, sin barreras funcionales adecuadas. La alerta europea RASFF 2026.11025 detectó migración de plomo y ftalatos (DBP, DEHP, DIBP) en cajas de pizza.' },
        { q: '¿Es seguro mantener tibia la pizza dentro del horno en su caja?', a: 'No. El cartón puede encenderse sobre 218°C y calentar tintas o pegamentos libera compuestos orgánicos volátiles y ftalatos hacia la grasa.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Kraft Corrugado Virgen vs. Cartón con PFAS o Tintas Recicladas', threshold: 'Ignición del papel >218°C | Cero PFAS intencionales (FDA 2024–2025)', details: 'Grasa caliente (60–85°C) acelera la migración lipofílica de PFAS, ftalatos y metales residuales.' },
        safetyStandard: { organization: 'US FDA / EU RASFF / CE 1935/2004', standard: 'FDA 21 CFR 176.170, Revocación 35 FCN (2025) y RASFF 2026.11025', citation: 'Respalda la eliminación de PFAS antigrasa en EE. UU. y controles europeos contra plomo y ftalatos.' },
        applianceSpecs: { parameter: 'Protocolo de Almacenamiento y Recalentado', guideline: 'Traslade la pizza a vidrio/acero en ≤2 h, nunca hornee ni caliente la caja y use papel pergamino.' },
      },
      relatedComparisons: ['molded-fiber-takeout-bowl-vs-glass-container', 'black-plastic-takeout-container-vs-clear-pp-microwave'],
      relatedItems: ['/tools/plasticizer-microplastic-burden-estimator/', '/tools/toxic-leaching-scorecard/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'front-control-gas-range-vs-rear-control-gas-range-safety',
      category: 'appliance-safety',
      item1: 'Estufa de Gas con Perillas Frontales (Empujar y Girar)',
      item2: 'Estufa de Gas con Perillas Traseras (Panel Superior)',
      winner: 'item2',
      verdict:
        'Para hogares con niños pequeños, mascotas o pasillos estrechos, las estufas de gas con perillas traseras ofrecen una ventaja clave de seguridad pasiva frente al encendido accidental. Aunque ANSI Z21.1 / CSA 1.1 exige perillas de empuje y giro, los mandos frontales quedan a la altura de la cadera y de las mascotas, motivando retiros de la CPSC como el #26-606 (riesgo de incendio en estufas Insignia, julio 2026). Ambos diseños generan las mismas emisiones de NO₂, superando los límites de la OMS (25 µg/m³ 24 h; 200 µg/m³ 1 h) sin campana extractora con salida al exterior.',
      table: [
        { aspect: 'Riesgo de Encendido Accidental', item1Value: 'MAYOR: Vulnerable a roces de cadera, ropa, niños o mascotas; causa frecuente de retiros CPSC', item2Value: 'BAJO: Elevadas en el panel trasero fuera del alcance casual' },
        { aspect: 'Alcance Sobre Ollas Calientes', item1Value: 'MÁS SEGURO: Permite ajustar la llama sin estirar el brazo sobre vapor o aceite', item2Value: 'RIESGO MODERADO: Evite mangas sueltas al cruzar sobre quemadores traseros' },
        { aspect: 'Normas e Interbloqueos', item1Value: 'ANSI Z21.1 / CSA 1.1: Exige empuje y giro; busque seguros adicionales', item2Value: 'ANSI Z21.1 / CSA 1.1: Igual norma más separación física por altura' },
        { aspect: 'Contaminación Interior por NO₂', item1Value: 'IDÉNTICA: Supera límites OMS (25 µg/m³ 24 h) sin extracción exterior', item2Value: 'IDÉNTICA: Mismas emisiones de NO₂, CO y benceno' },
        { aspect: 'Accesibilidad Universal (ADA)', item1Value: 'SUPERIOR: Obligatoria para cocinas accesibles en silla de ruedas', item2Value: 'DEFICIENTE: Alto riesgo de quemaduras al alcanzar mandos traseros' },
      ],
      item1Pros: [
        'Evita quemaduras de antebrazo al no cruzar sobre ollas hirviendo.',
        'Cumple accesibilidad universal ADA para usuarios sentados.',
        'Modelos avanzados añaden apagado automático por falta de llama y bloqueos.',
        'Estética empotrable limpia sin panel trasero elevado.',
      ],
      item2Pros: [
        'Mantiene las perillas fuera del alcance pasivo de niños y mascotas.',
        'Menor tasa de incendios por activación accidental en reportes CPSC.',
        'El respaldo metálico protege la pared de salpicaduras y calor.',
        'Menor precio inicial y mantenimiento mecánico más sencillo.',
      ],
      useCases: [
        'Elija perillas traseras en casas con niños pequeños o perros/gatos curiosos.',
        'Si usa mandos frontales, instale tapas de seguridad y verifique retiros CPSC.',
        'Encienda siempre una campana extractora con salida al exterior al cocinar con gas.',
      ],
      safetyNotes: [
        'Verifique su modelo contra retiros CPSC como #26-606 (perillas frontales) y #26-756 (tapón del colector de gas).',
        'Instale detector de CO en la misma planta y nunca use el horno de gas para calefacción.',
        'Gire los mangos de las sartenes hacia adentro y ventile para mantener NO₂ bajo 25 µg/m³.',
      ],
      faqs: [
        { q: '¿Las estufas con perillas frontales causan más incendios?', a: 'Sí. Datos de la CPSC vinculan miles de incendios domésticos a perillas frontales accionadas por accidente, incluyendo el retiro #26-606 en 2026.' },
        { q: '¿Emiten menos NO₂ las estufas de control trasero?', a: 'No. La posición de los mandos no cambia la combustión. Ambos tipos requieren campana exterior o migrar a inducción.' },
        { q: '¿Cómo mejorar la seguridad de una estufa frontal existente?', a: 'Instale cubiertas de bloqueo resistentes al calor, retire las perillas si hay mascotas saltarinas y mantenga trapos o tablas lejos de los quemadores.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Perillas Frontales a Altura de Cadera vs. Perillas Traseras Elevadas', threshold: 'OMS NO₂: 25 µg/m³ (24 h) y 200 µg/m³ (1 h) | EPA Exterior: 100 ppb (1 h)', details: 'La ubicación trasera reduce encendidos accidentales; ambas requieren extracción exterior.' },
        safetyStandard: { organization: 'ANSI / CSA / CPSC / OMS', standard: 'ANSI Z21.1 / CSA 1.1, Retiros CPSC #26-606 y #26-756, Guía OMS 2021', citation: 'Define mandos de doble acción, retiros de seguridad y límites saludables de NO₂ interior.' },
        applianceSpecs: { parameter: 'Protocolo Anti-Encendido y Ventilación', guideline: 'Instale seguros en mandos frontales, revise alertas CPSC y active la campana exterior en cada uso.' },
      },
      relatedComparisons: ['induction-vs-gas-stove', 'ducted-range-hood-vs-recirculating-charcoal-filter'],
      relatedItems: ['/tools/gas-stove-benzene-no2-calculator/', '/tools/range-hood-extraction-efficiency-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'wheat-straw-tableware-vs-stainless-steel-kids-plates',
      category: 'container-material',
      item1: 'Plato Infantil de Paja de Trigo / Fibra Vegetal (Resina PP o Melamina)',
      item2: 'Plato Infantil de Acero Inoxidable 304 (18/8) / 316L',
      winner: 'item2',
      verdict:
        'Los platos infantiles de acero inoxidable 304 (18/8) o 316L superan ampliamente a los compuestos de paja de trigo en inercia química, estabilidad térmica y durabilidad. Aunque se promocionan como ecológicos, los platos de paja de trigo son polímeros plásticos mezclados con fibra vegetal—frecuentemente polipropileno (#5) o resina de melamina-formaldehído no autorizada en la UE bajo (UE) n.º 10/2011 (alerta RASFF 2026.7922). El acero inoxidable no contiene aglutinantes ni formaldehído y no libera microplásticos al rayarse.',
      table: [
        { aspect: 'Composición Química Real', item1Value: 'COMPUESTO PLÁSTICO: Fibra de trigo (20–50%) ligada con PP #5 o resina MF', item2Value: 'ALEACIÓN SÓLIDA (304/316L): Acero inoxidable alimentario sin aglutinantes plásticos' },
        { aspect: 'Melamina, Formaldehído y Microplásticos', item1Value: 'RIESGO CON CALOR/ÁCIDO: Puede superar 2.5 mg/kg melamina y 15 mg/kg formaldehído', item2Value: 'CERO POLÍMEROS: Sin desprendimiento de microplásticos ni formaldehído' },
        { aspect: 'Uso en Microondas', item1Value: 'PRECAUCIÓN / NO SI ES MF: Solo PP #5 verificado tolera uso breve', item2Value: 'NO APTO: El metal produce chispas; transfiera a vidrio para microondas' },
        { aspect: 'Lavavajillas de Alta Temperatura', item1Value: 'SE DEGRADA: Ciclos de 60–71°C rayan la superficie y elevan la migración', item2Value: 'INDESTRUCTIBLE: Soporta desinfección térmica superior a 82°C' },
        { aspect: 'Cumplimiento Regulatorio', item1Value: 'RESTRINGIDO EN UE: Fibra vegetal no autorizada infringe (UE) 10/2011', item2Value: 'ACEPTADO GLOBALMENTE: Cumple FDA y CoE CM/Res(2020)9 (Ni ≤0.14 mg/kg)' },
      ],
      item1Pros: [
        'Ligero, silencioso sobre la trona y resistente a caídas.',
        'Apto para microondas solo si está certificado 100% PP #5 sin melamina.',
        'Colores mate atractivos para niños.',
      ],
      item2Pros: [
        'Cero resinas plásticas, cero melamina, cero formaldehído y cero microplásticos.',
        'Irrompible y prácticamente imposible de astillar o morder.',
        'Tolera lavavajillas a alta temperatura y salsas ácidas.',
        '100% reciclable indefinidamente.',
      ],
      useCases: [
        'Use platos divididos de acero 304/316L para comidas diarias, sopas calientes y tomate.',
        'Reserve la paja de trigo certificada PP #5 para refrigerios fríos y deseche piezas rayadas.',
        'Utilice vidrio borosilicato para recalentar comida infantil en microondas.',
      ],
      safetyNotes: [
        'Jamás caliente en microondas platos de bambú, paja de trigo o melamina sin certificación PP #5.',
        'Evite productos sin declarar su resina bajo reclamos de "100% natural".',
        'Busque sello 304 (18/8) o 316 con bordes lisos para niños pequeños.',
      ],
      faqs: [
        { q: '¿Los platos de paja de trigo están libres de plástico?', a: 'No. La paja de trigo es un relleno mezclado con plástico sintético, normalmente polipropileno (#5) o resina de melamina-formaldehído.' },
        { q: '¿Por qué la UE restringe vajillas de fibra de bambú o trigo?', a: 'Bajo el Reglamento (UE) n.º 10/2011, esas fibras son aditivos no autorizados en plásticos alimentarios y los análisis BfR/RASFF (2026.7922) muestran mayor migración de melamina y formaldehído con calor.' },
        { q: '¿Es seguro el acero inoxidable para niños con tomate o cítricos?', a: 'Sí. El acero 304/316L cumple los límites de CoE CM/Res(2020)9 (níquel ≤0.14 mg/kg, cromo(III) ≤1 mg/kg según guía 2024).' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Compuesto de Fibra Vegetal/Polímero vs. Acero Inoxidable 304/316L', threshold: 'LME UE: Melamina 2.5 mg/kg, Formaldehído 15 mg/kg | CoE 2024 Ni: 0.14 mg/kg', details: 'Los compuestos plásticos pueden liberar formaldehído y microplásticos; el acero es químicamente estable.' },
        safetyStandard: { organization: 'Comisión Europea / BfR / EDQM / FDA', standard: 'Reg (UE) n.º 10/2011, RASFF 2026.7922 y CoE CM/Res(2020)9 (2024)', citation: 'Prohíbe fibras no autorizadas en plásticos y fija límites de cesión metálica en acero alimentario.' },
        applianceSpecs: { parameter: 'Protocolo de Microondas e Higiene Infantil', guideline: 'Use acero 304/316L para lavavajillas, evite microondas con metal o compuestos y use vidrio para recalentar.' },
      },
      relatedComparisons: ['melamine-vs-bamboo-fiber-dinnerware', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
      relatedItems: ['/tools/melamine-tableware-formaldehyde-modeler/', '/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'copper-water-bottle-vs-stainless-steel-water-bottle',
      category: 'container-material',
      item1: 'Botella de Agua de Cobre Puro Sin Revestir',
      item2: 'Botella de Agua de Acero Inoxidable 18/8 (304) Sin Revestir',
      winner: 'item2',
      verdict:
        'Para la hidratación diaria con agua natural, con gas, infusiones, bebidas ácidas o calientes, el acero inoxidable 18/8 (304) es mucho más seguro y versátil que el cobre desnudo. El Código Alimentario de la FDA (§ 4-101.14) prohíbe el contacto del cobre desnudo con líquidos de pH inferior a 6.0 porque el agua con limón (pH 2–3), vinagre o electrolitos disuelve rápidamente sales de cobre por encima del nivel de acción de la EPA (1.3 mg/L) y la guía de la OMS (2.0 mg/L), provocando náuseas, vómitos y malestar gastrointestinal.',
      table: [
        { aspect: 'Bebidas Ácidas (Limón, Cítricos, Isotónicas)', item1Value: 'INSEGURO (PROHIBIDO < pH 6.0): El limón disuelve sales tóxicas de cobre', item2Value: 'EXCELENTE: Capa pasiva de Cr₂O₃ resiste cítricos, café y bebidas con gas' },
        { aspect: 'Límites de Cobre EPA y OMS', item1Value: 'PUEDE SUPERARLOS: Límite EPA 1.3 mg/L; guía OMS 2.0 mg/L', item2Value: 'LIBERACIÓN DESPRECIABLE: Sin riesgo de cobre; Ni ≤0.14 mg/kg' },
        { aspect: 'Líquidos Calientes y Aislamiento', item1Value: 'DEFICIENTE: Conduce calor de inmediato y acelera oxidación', item2Value: 'SUPERIOR: Doble pared al vacío conserva frío o calor 12–24 h' },
        { aspect: 'Limpieza y Pátina', item1Value: 'ALTA: Forma cardenillo verde; requiere limpieza y enjuague cuidadoso', item2Value: 'BAJA: Apta para lavavajillas (revisar junta); no se oxida' },
        { aspect: 'Poblaciones Vulnerables', item1Value: 'CONTRAINDICADA: Riesgo en enfermedad de Wilson, hígado, embarazo o bebés', item2Value: 'AMPLIAMENTE SEGURA: Opción estándar segura para la familia' },
      ],
      item1Pros: [
        'Ligero efecto antimicrobiano en agua natural reposada durante horas.',
        'Estética tradicional cuando se limita estrictamente a agua neutra fría.',
        'Metal sólido reciclable sin recubrimientos plásticos.',
      ],
      item2Pros: [
        'Segura con limón, té helado, café, agua mineral y bebidas isotónicas.',
        'Aislamiento al vacío sin quemar las manos ni condensar.',
        'Cumple FDA § 4-101.11 y CoE CM/Res(2020)9.',
        'Limpieza diaria sencilla sin formación de cardenillo.',
      ],
      useCases: [
        'Use acero inoxidable 304/316 para gimnasio, oficina, agua con limón y bebidas calientes.',
        'Reserve el cobre desnudo solo para agua fría neutra (pH ~7).',
        'Deje de usar cualquier botella de cobre con manchas verde-azuladas o sabor metálico amargo.',
      ],
      safetyNotes: [
        'La FDA (§ 4-101.14) prohíbe el cobre desnudo con bebidas de pH menor a 6.0.',
        'Nunca ponga limón, vinagre de manzana, kombucha ni agua hirviendo en cobre desnudo.',
        'Personas con enfermedad de Wilson deben evitar recipientes de cobre.',
      ],
      faqs: [
        { q: '¿Por qué no poner agua con limón en una botella de cobre?', a: 'El limón tiene pH 2.0–3.0 y disuelve iones de cobre en minutos, superando rápidamente los límites EPA (1.3 mg/L) y OMS (2.0 mg/L), lo que causa náuseas y dolor estomacal.' },
        { q: '¿Es seguro beber agua natural guardada en cobre?', a: 'Para adultos sanos con agua neutra fría y botella sin plomo ni cardenillo, suele mantenerse bajo los límites, aunque el acero inoxidable elimina cualquier riesgo.' },
        { q: '¿Cómo saber si la botella es de cobre puro?', a: 'El cobre puro no es magnético, pesa más, desarrolla pátina cobriza natural y no muestra descascarado plateado en la rosca.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Cobre Desnudo (Solo pH ≥ 6.0) vs. Acero Inoxidable 18/8 (304)', threshold: 'EPA Cobre: 1.3 mg/L | OMS: 2.0 mg/L | Corte FDA: pH < 6.0', details: 'El pH ácido oxida y disuelve el cobre rápidamente; la pasivación del acero 304 evita la corrosión.' },
        safetyStandard: { organization: 'US FDA / US EPA / OMS / EDQM', standard: 'FDA Food Code § 4-101.14, EPA 1.3 mg/L, OMS 2.0 mg/L y CoE CM/Res(2020)9', citation: 'Limita el cobre frente a líquidos ácidos y establece techos de cobre en agua potable.' },
        applianceSpecs: { parameter: 'Protocolo de Uso Seguro', guideline: 'Use acero 304/316 para bebidas ácidas o calientes y limite el cobre únicamente a agua fría neutra.' },
      },
      relatedComparisons: ['borosilicate-glass-vs-stainless-steel-water-bottle', 'copper-vs-stainless-steel-cookware'],
      relatedItems: ['/tools/copper-cookware-toxicity-modeler/', '/tools/water-filter-efficiency-analyzer/', '/tools/stainless-steel-heavy-metal-leaching-modeler/'],
    },
  ],

  pt: [
    {
      slug: 'steam-kettle-prv-vs-vacuum-breaker-safety',
      category: 'appliance-safety',
      item1: 'Válvula de Alívio de Pressão ASME (PRV — Selo UV/HV)',
      item2: 'Quebrador de Vácuo com Mola (Válvula de Retenção Negativa)',
      winner: 'depends',
      verdict:
        'Em caldeirões comerciais com camisa de vapor regidos por ASME Seção VIII Divisão 1 e NBIC, a válvula de alívio de pressão (PRV) e o quebrador de vácuo NÃO são substituíveis e ambos são obrigatórios. A PRV abre para fora para descarregar vapor acima da MAWP (15–50 PSI), prevenindo ruptura e explosão. O quebrador de vácuo abre para dentro quando o vapor condensa e cria pressão negativa após desligamento ou enxágue frio, admitindo ar para impedir o colapso (implosão) da cuba interna de aço inox 316L.',
      table: [
        { aspect: 'Evento de Disparo e Limite', item1Value: 'SOBREPRESSÃO (> MAWP): Calibrada a 15–50 PSI (103–345 kPa)', item2Value: 'PRESSÃO NEGATIVA (< 0 PSIG): Abre sob leve vácuo no resfriamento rápido' },
        { aspect: 'Direção do Fluxo', item1Value: 'SAÍDA EXTERNA: Libera vapor por tubo desobstruído ao dreno (nunca tampar)', item2Value: 'ENTRADA DE AR: Admite ar ambiente para equalizar a pressão' },
        { aspect: 'Falha Prevenida', item1Value: 'Ruptura do vaso e explosão de vapor a 121°C–148°C', item2Value: 'Amassamento, trincas de solda e implosão da cuba interna' },
        { aspect: 'Norma e Selo', item1Value: 'ASME Sec VIII Div 1 + NBIC: Selo UV/HV e capacidade certificada', item2Value: 'Especificação do fabricante / ASME: Acessório vital contra colapso' },
        { aspect: 'Manutenção', item1Value: 'Testar alavanca mensalmente; nunca desmontar a mola', item2Value: 'Verificar movimento livre trimestralmente contra calcário' },
      ],
      item1Pros: ['Previne explosão se o regulador de vapor travar aberto.', 'Capacidade certificada pelo National Board.', 'Alerta sonoro e visual imediato de sobrepressão.', 'Exigida por seguradoras e inspetores legais.'],
      item2Pros: ['Impede implosão na lavagem pós-operação com água fria.', 'Protege soldas da cuba 316L contra fadiga mecânica.', 'Facilita drenagem completa do condensado.', 'Atuação mecânica passiva sem energia elétrica.'],
      useCases: ['Instale ambos os dispositivos em portas independentes em todo caldeirão de 15–50 PSI.', 'Direcione o escape da PRV para baixo junto ao ralo.', 'Interdite imediatamente equipamentos com PRV vazando ou placa ASME ausente.'],
      safetyNotes: ['Nunca coloque válvula de bloqueio entre a camisa de vapor e a PRV.', 'Jamais tampe uma PRV gotejante; indica calcário ou falha do regulador.', 'Aguarde o resfriamento ou confirme o quebrador de vácuo antes de jogar água gelada.'],
      faqs: [
        { q: 'Uma PRV evita a implosão do caldeirão?', a: 'Não. A PRV só abre para fora sob pressão positiva. No vácuo, ela é puxada mais firme contra o assento; apenas o quebrador de vácuo deixa o ar entrar.' },
        { q: 'Por que a PRV fica pingando ou assobiando?', a: 'Normalmente é incrustação mineral no assento ou pressão acima da MAWP. Feche o vapor e chame um técnico qualificado—nunca tampe.' },
        { q: 'Qual a frequência de teste?', a: 'Recomenda-se teste mensal da alavanca da PRV com EPI e inspeção anual certificada conforme NBIC.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Alívio de Pressão Positiva (15–50 PSI) vs. Quebra de Vácuo (< 0 PSIG)', threshold: 'MAWP 15–50 PSI (121–148°C) | Vácuo < 14.7 PSIA', details: 'A PRV impede explosão; o quebrador de vácuo evita a implosão da cuba 316L durante condensação.' },
        safetyStandard: { organization: 'ASME / NBIC / NSF', standard: 'ASME BPVC Seção VIII Div 1 (UV/HV) e NBIC Parte 2', citation: 'Regula capacidade de alívio, descarga livre e inspeção periódica.' },
        applianceSpecs: { parameter: 'Protocolo de Inspeção Dupla', guideline: 'Mantenha ambos sem bloqueios intermediários, teste mensalmente e interdite válvulas com vazamento.' },
      },
      relatedComparisons: ['tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety', 'stovetop-pressure-cooker-vs-electric-pressure-cooker'],
      relatedItems: ['/tools/commercial-steam-jacket-kettle-modeler/', '/tools/commercial-tilting-braising-pan-modeler/', '/tools/commercial-steam-table-spore-modeler/'],
    },
    {
      slug: 'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      category: 'food-storage',
      item1: 'Caixa de Pizza de Papelão Virgem Sem Revestimento / Livre de PFAS (Pós-2024)',
      item2: 'Papelão Antigordura Legado com PFAS ou Reciclado Sem Barreira',
      winner: 'item1',
      verdict:
        'Após a retirada voluntária de agentes antigordura PFAS pela FDA (fevereiro de 2024) e a revogação de 35 FCNs em janeiro de 2025, caixas de papelão kraft virgem certificadas sem PFAS são muito mais seguras. Pizza quente (60°C–85°C), gordura e molho ácido aceleram a migração de PFAS, metais pesados e ftalatos (DBP, DEHP, DIBP), como demonstrou o alerta RASFF 2026.11025 da UE por chumbo e ftalatos em caixas de pizza.',
      table: [
        { aspect: 'Exposição a PFAS', item1Value: 'SEM PFAS ADICIONADOS: Modelos pós-2024 usam ondulação dupla ou barreira vegetal', item2Value: 'ALTO RISCO: Antigordura legado migra para o queijo quente' },
        { aspect: 'Metais Pesados e Ftalatos', item1Value: 'BAIXO (KRAFT VIRGEM FDA 21 CFR 176.170): Reduz tintas recicladas e chumbo', item2Value: 'ELEVADO: RASFF 2026.11025 flagrou chumbo, DBP, DEHP e DIBP' },
        { aspect: 'Aquecimento no Forno/Micro-ondas', item1Value: 'NUNCA ASSAR: Papelão inflama perto de 218°C; passe para vidro ou aço', item2Value: 'PERIGO ALTO: Libera COVs, vapores de tinta, ftalatos e PFAS' },
        { aspect: 'Status Regulatório', item1Value: 'CONFORME: Alinhado ao fim de PFAS da FDA 2024–2025', item2Value: 'RESTRITO: 35 FCNs revogadas nos EUA; bloqueios na UE' },
        { aspect: 'Reciclagem e Compostagem', item1Value: 'BOA: Reciclável/compostável sem contaminantes eternos', item2Value: 'RUIM: Contamina compostagem com compostos fluorados' },
      ],
      item1Pros: ['Elimina agentes antigordura PFAS banidos/retirados em 2024–2025.', 'Fibra virgem reduz risco de chumbo e ftalatos de tintas recicladas.', 'Combina com papel manteiga sem PFAS para pizzas gordurosas.', 'Evita persistência química na compostagem.'],
      item2Pros: ['Esconde manchas de óleo no transporte.', 'Rigidez temporária com molhos úmidos.', 'Menor custo em lotes importados antigos.'],
      useCases: ['Transfira sobras para vidro ou aço inox em até 2 horas.', 'Prefira pizzarias que utilizam caixas certificadas livres de PFAS.', 'Reaqueça sempre em forma metálica ou pedra, nunca na caixa.'],
      safetyNotes: ['Nunca aqueça a caixa de pizza no forno ou micro-ondas.', 'Evite contato direto da pizza quente com tintas internas.', 'Refrigere sobras em até 2 horas (1 hora acima de 32°C).'],
      faqs: [
        { q: 'Todas as caixas de pizza nos EUA já são sem PFAS?', a: 'A venda de agentes antigordura PFAS encerrou em fevereiro de 2024 e 35 FCNs foram revogadas em janeiro de 2025, mas estoques antigos ou importados exigem verificação.' },
        { q: 'Caixas recicladas podem liberar chumbo e ftalatos?', a: 'Sim, sem barreira funcional adequada. O alerta europeu RASFF 2026.11025 identificou chumbo, DBP, DEHP e DIBP em caixas de pizza.' },
        { q: 'Posso deixar a caixa no forno morno?', a: 'Não. O papelão inflama perto de 218°C e o calor acelera a migração de compostos das tintas e colas.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Kraft Virgem Corrugado vs. Papelão com PFAS/Tintas Recicladas', threshold: 'Ignição >218°C | Zero PFAS intencional (FDA 2024–2025)', details: 'Gordura quente (60–85°C) acelera a migração de fluorotelômeros, ftalatos e chumbo residual.' },
        safetyStandard: { organization: 'US FDA / EU RASFF / CE 1935/2004', standard: 'FDA 21 CFR 176.170, Revogação 35 FCN (2025) e RASFF 2026.11025', citation: 'Formaliza o fim de PFAS antigordura nos EUA e alertas europeus contra chumbo e ftalatos.' },
        applianceSpecs: { parameter: 'Protocolo de Guarda e Reaquecimento', guideline: 'Passe fatias para vidro/aço em ≤2 h, nunca asse a caixa e use papel manteiga.' },
      },
      relatedComparisons: ['molded-fiber-takeout-bowl-vs-glass-container', 'black-plastic-takeout-container-vs-clear-pp-microwave'],
      relatedItems: ['/tools/plasticizer-microplastic-burden-estimator/', '/tools/toxic-leaching-scorecard/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'front-control-gas-range-vs-rear-control-gas-range-safety',
      category: 'appliance-safety',
      item1: 'Fogão a Gás com Botões Frontais (Empurrar e Girar)',
      item2: 'Fogão a Gás com Botões Traseiros (Painel Superior)',
      winner: 'item2',
      verdict:
        'Para lares com crianças pequenas, pets ou corredores estreitos, fogões com botões traseiros reduzem significativamente o risco de incêndios e vazamentos acidentais. Mesmo com a norma ANSI Z21.1 / CSA 1.1 exigindo botões de empurrar e girar, comandos frontais ficam na altura da cintura e de animais, gerando recalls como o CPSC #26-606 (julho 2026). Ambos emitem a mesma carga de NO₂, superando limites da OMS (25 µg/m³ 24 h; 200 µg/m³ 1 h) sem coifa com exaustão externa.',
      table: [
        { aspect: 'Ativação Acidental', item1Value: 'MAIOR: Fácil esbarrar com quadril, roupas, crianças ou pets', item2Value: 'BAIXO: Elevados no painel traseiro fora de alcance casual' },
        { aspect: 'Alcance Sobre Panelas Quentes', item1Value: 'MAIS SEGURO: Não exige esticar o braço sobre vapor ou óleo', item2Value: 'RISCO MODERADO: Cuidado com mangas largas sobre chamas traseiras' },
        { aspect: 'Normas e Travas', item1Value: 'ANSI Z21.1 / CSA 1.1: Dupla ação obrigatória; prefira travas extras', item2Value: 'ANSI Z21.1 / CSA 1.1: Mesma norma com separação por altura' },
        { aspect: 'Emissões de NO₂', item1Value: 'IDÊNTICA: Excede diretrizes da OMS sem exaustão externa', item2Value: 'IDÊNTICA: Requer coifa dutada ao exterior igualmente' },
        { aspect: 'Acessibilidade ADA', item1Value: 'SUPERIOR: Indispensável para usuários cadeirantes', item2Value: 'BAIXA: Risco elevado de queimadura ao alcançar atrás' },
      ],
      item1Pros: ['Evita alcançar sobre panelas quentes.', 'Atende acessibilidade universal ADA.', 'Versões premium trazem corte por falta de chama e travas.', 'Visual embutido moderno.'],
      item2Pros: ['Botões naturalmente fora do alcance de crianças e pets.', 'Menor índice de incêndios acidentais nos registros CPSC.', 'Painel traseiro protege a parede de respingos.', 'Geralmente mais acessível e simples de manter.'],
      useCases: ['Prefira controle traseiro com crianças pequenas ou pets.', 'Em fogões frontais, adicione travas nos botões e cheque recalls CPSC.', 'Use sempre coifa dutada ao exterior ao cozinhar a gás.'],
      safetyNotes: ['Confira o número de série contra os recalls CPSC #26-606 e #26-756.', 'Mantenha detector de CO instalado e nunca aqueça a casa com o forno.', 'Vire cabos das panelas para dentro e ventile bem a cozinha.'],
      faqs: [
        { q: 'Fogões frontais causam mais incêndios acidentais?', a: 'Sim. Milhares de ocorrências da CPSC envolvem botões frontais acionados sem querer, incluindo o recall #26-606 em 2026.' },
        { q: 'Fogões traseiros liberam menos NO₂?', a: 'Não. A posição do botão não altera a queima do gás; a redução exige exaustão externa ou indução.' },
        { q: 'Como proteger um fogão frontal já instalado?', a: 'Instale capas de trava resistentes ao calor, remova os botões se houver pets e mantenha tecidos longe dos queimadores.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Botões Frontais vs. Botões Traseiros Elevados', threshold: 'OMS NO₂: 25 µg/m³ (24 h) e 200 µg/m³ (1 h) | EPA: 100 ppb (1 h)', details: 'Controle traseiro reduz acionamentos acidentais; ambos exigem exaustão externa.' },
        safetyStandard: { organization: 'ANSI / CSA / CPSC / OMS', standard: 'ANSI Z21.1 / CSA 1.1, Recalls CPSC #26-606 e #26-756, OMS 2021', citation: 'Define segurança mecânica de válvulas, alertas de incêndio/vazamento e limites de NO₂.' },
        applianceSpecs: { parameter: 'Protocolo Anti-Ignição e Ventilação', guideline: 'Trave botões frontais, confira recalls e ligue coifa externa em toda refeição.' },
      },
      relatedComparisons: ['induction-vs-gas-stove', 'ducted-range-hood-vs-recirculating-charcoal-filter'],
      relatedItems: ['/tools/gas-stove-benzene-no2-calculator/', '/tools/range-hood-extraction-efficiency-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'wheat-straw-tableware-vs-stainless-steel-kids-plates',
      category: 'container-material',
      item1: 'Prato Infantil de Palha de Trigo / Fibra Vegetal (PP ou Melamina)',
      item2: 'Prato Infantil de Aço Inoxidável 304 (18/8) / 316L',
      winner: 'item2',
      verdict:
        'Pratos infantis em aço inox 304 (18/8) ou 316L superam claramente os compostos de palha de trigo em segurança química e durabilidade. Apesar do marketing ecológico, a palha de trigo é um compósito plástico moldado com polipropileno (#5) ou resina melamina-formaldeído não autorizada na UE segundo (UE) n.º 10/2011 (alerta RASFF 2026.7922). O aço inox não contém resinas nem formaldeído e não libera microplásticos.',
      table: [
        { aspect: 'Composição Real', item1Value: 'COMPÓSITO PLÁSTICO: Fibra vegetal (20–50%) com PP #5 ou resina MF', item2Value: 'LIGA MACIÇA (304/316L): Zero aglutinantes plásticos' },
        { aspect: 'Melamina, Formaldeído e Microplásticos', item1Value: 'RISCO COM CALOR: Pode exceder 2.5 mg/kg melamina e 15 mg/kg formaldeído', item2Value: 'ZERO POLÍMEROS: Sem microplásticos ou formaldeído' },
        { aspect: 'Micro-ondas', item1Value: 'CUIDADO / NÃO PARA MF: Apenas PP #5 puro tolera uso curto', item2Value: 'PROIBIDO: Metal causa faíscas; use vidro no micro-ondas' },
        { aspect: 'Lava-louças Quente', item1Value: 'DESGASTA: Ciclos de 60–71°C riscam e elevam migração', item2Value: 'INDESTRUTÍVEL: Resiste acima de 82°C' },
        { aspect: 'Conformidade', item1Value: 'RESTRITO NA UE: Fibra vegetal viola (UE) 10/2011', item2Value: 'ACEITO GLOBALMENTE: FDA e CoE CM/Res(2020)9 (Ni ≤0.14 mg/kg)' },
      ],
      item1Pros: ['Leve, silencioso e resistente a quedas.', 'Micro-ondas somente se certificado PP #5 puro.', 'Visual fosco agradável às crianças.'],
      item2Pros: ['Zero plástico, zero formaldeído, zero melamina e zero microplásticos.', 'Inquebrável e livre de lascas.', 'Aceita sanitização em lava-louças e molhos ácidos.', '100% reciclável para sempre.'],
      useCases: ['Use aço 304/316L para refeições diárias, sopas e molho de tomate.', 'Limite palha de trigo PP #5 certificada a lanches frios.', 'Reaqueça alimentos infantis em vidro borossilicato.'],
      safetyNotes: ['Nunca coloque bambu, palha de trigo ou melamina no micro-ondas sem certificação PP #5.', 'Desconfie de alegações "100% natural" sem informar a resina.', 'Prefira gravação 304 (18/8) ou 316 com bordas arredondadas.'],
      faqs: [
        { q: 'Pratos de palha de trigo são livres de plástico?', a: 'Não. A fibra vegetal é misturada a plástico sintético (PP #5 ou melamina-formaldeído) para dar forma e resistência à água.' },
        { q: 'Por que a UE restringe pratos de bambu/trigo?', a: 'O Regulamento (UE) 10/2011 não autoriza fibras vegetais em plásticos alimentários, e testes BfR/RASFF (2026.7922) registraram excesso de melamina e formaldeído com calor.' },
        { q: 'Aço inox é seguro com tomate e cítricos?', a: 'Sim. As ligas 304 e 316L atendem aos limites CoE CM/Res(2020)9 (níquel ≤0.14 mg/kg, cromo(III) ≤1 mg/kg no guia 2024).' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Compósito Fibra Vegetal/Polímero vs. Aço Inox 304/316L', threshold: 'LME UE: Melamina 2.5 mg/kg, Formaldeído 15 mg/kg | CoE 2024 Ni: 0.14 mg/kg', details: 'Compósitos plásticos podem liberar formaldeído e microplásticos; inox é estável.' },
        safetyStandard: { organization: 'Comissão Europeia / BfR / EDQM / FDA', standard: 'Reg (UE) 10/2011, RASFF 2026.7922 e CoE CM/Res(2020)9 (2024)', citation: 'Proíbe fibras não autorizadas em plásticos e fixa limites metálicos para aço alimentício.' },
        applianceSpecs: { parameter: 'Protocolo Infantil de Aquecimento e Higiene', guideline: 'Use inox 304/316L na lava-louças, evite micro-ondas com metal/compósitos e reaqueça em vidro.' },
      },
      relatedComparisons: ['melamine-vs-bamboo-fiber-dinnerware', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
      relatedItems: ['/tools/melamine-tableware-formaldehyde-modeler/', '/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'copper-water-bottle-vs-stainless-steel-water-bottle',
      category: 'container-material',
      item1: 'Garrafa de Cobre Puro Sem Revestimento',
      item2: 'Garrafa de Aço Inoxidável 18/8 (304) Sem Revestimento',
      winner: 'item2',
      verdict:
        'Para hidratação diária com água pura, com gás, cítricos ou bebidas quentes, o aço inoxidável 18/8 (304) é muito mais seguro e versátil. O Código Alimentar da FDA (§ 4-101.14) proíbe cobre puro em contato com líquidos de pH inferior a 6.0 porque limão (pH 2–3), vinagre ou eletrólitos dissolvem cobre rapidamente acima do limite da EPA (1.3 mg/L) e da OMS (2.0 mg/L), podendo causar náusea, vômito e cólicas.',
      table: [
        { aspect: 'Bebidas Ácidas (Limão, Cítricos)', item1Value: 'INSEGURO (PROIBIDO < pH 6.0): Limão dissolve sais tóxicos de cobre', item2Value: 'EXCELENTE: Camada passiva Cr₂O₃ resiste a cítricos, chá e café' },
        { aspect: 'Limites EPA e OMS', item1Value: 'PODE EXCEDER: EPA 1.3 mg/L; OMS 2.0 mg/L', item2Value: 'DESPREZÍVEL: Zero cobre; Ni ≤0.14 mg/kg' },
        { aspect: 'Bebidas Quentes e Isolamento', item1Value: 'RUIM: Conduz calor imediatamente e oxida', item2Value: 'SUPERIOR: Parede dupla a vácuo mantém 12–24 h' },
        { aspect: 'Limpeza e Oxidação', item1Value: 'ALTA: Forma zinabre verde; exige esfrega periódica', item2Value: 'BAIXA: Vai à lava-louças (ver vedação); não enferruja' },
        { aspect: 'Grupos Vulneráveis', item1Value: 'CONTRAINDICADA: Risco na doença de Wilson, fígado, gestação e bebês', item2Value: 'AMPLAMENTE SEGURA: Escolha padrão familiar' },
      ],
      item1Pros: ['Leve efeito antimicrobiano em água pura em repouso.', 'Visual artesanal quando restrita à água neutra fria.', 'Metal maciço reciclável sem verniz plástico.'],
      item2Pros: ['Segura com limão, café, chá, água com gás e isotônicos.', 'Isolamento térmico a vácuo.', 'Cumpre FDA § 4-101.11 e CoE CM/Res(2020)9.', 'Higienização fácil sem zinabre.'],
      useCases: ['Escolha aço 304/316 para academia, trabalho, água com limão e café.', 'Limite cobre sem revestimento apenas à água pura neutra (pH ~7).', 'Descarte uso se houver crosta verde-azulada ou gosto metálico amargo.'],
      safetyNotes: ['A FDA (§ 4-101.14) proíbe cobre desnudo abaixo de pH 6.0.', 'Nunca coloque limão, vinagre, kombucha ou água fervente no cobre.', 'Pacientes com doença de Wilson devem evitar recipientes de cobre.'],
      faqs: [
        { q: 'Por que não pôr água com limão em garrafa de cobre?', a: 'O limão tem pH 2–3 e dissolve cobre rapidamente acima dos limites EPA (1.3 mg/L) e OMS (2.0 mg/L), provocando náusea e vômito.' },
        { q: 'Água pura em garrafa de cobre é segura?', a: 'Para adultos saudáveis com água fria neutra e garrafa limpa sem chumbo, costuma ficar dentro do limite—mas o aço inox elimina qualquer risco.' },
        { q: 'Como reconhecer cobre puro?', a: 'Não é magnético, pesa mais, forma pátina alaranjada natural e não descasca prateado na rosca.' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'Cobre Desnudo (pH ≥ 6.0) vs. Aço Inox 18/8 (304)', threshold: 'EPA Cobre: 1.3 mg/L | OMS: 2.0 mg/L | Corte FDA: pH < 6.0', details: 'Bebidas ácidas oxidam cobre rapidamente; passivação Cr₂O₃ protege o aço 304.' },
        safetyStandard: { organization: 'US FDA / US EPA / OMS / EDQM', standard: 'FDA Food Code § 4-101.14, EPA 1.3 mg/L, OMS 2.0 mg/L e CoE CM/Res(2020)9', citation: 'Restringe cobre em meio ácido e define limites seguros de cobre em água potável.' },
        applianceSpecs: { parameter: 'Protocolo de Hidratação Segura', guideline: 'Use inox 304/316 para bebidas ácidas/quentes e restrinja cobre somente à água fria neutra.' },
      },
      relatedComparisons: ['borosilicate-glass-vs-stainless-steel-water-bottle', 'copper-vs-stainless-steel-cookware'],
      relatedItems: ['/tools/copper-cookware-toxicity-modeler/', '/tools/water-filter-efficiency-analyzer/', '/tools/stainless-steel-heavy-metal-leaching-modeler/'],
    },
  ],

  'zh-cn': [
    {
      slug: 'steam-kettle-prv-vs-vacuum-breaker-safety',
      category: 'appliance-safety',
      item1: 'ASME 安全泄压阀 (PRV — UV/HV 钢印认证)',
      item2: '弹簧式破真空阀 (负压单向进气阀)',
      winner: 'depends',
      verdict:
        '在受 ASME 第 VIII 卷第 1 册及 NBIC 规范约束的商用蒸汽夹层锅上，安全泄压阀 (PRV) 与破真空阀功能完全不同、绝不可互换，两者必须同时安装。ASME 认证 PRV 向外开启，在夹层压力超过最高允许工作压力 (MAWP，通常 15–50 PSI) 时排汽防爆；弹簧式破真空阀在停机或冷水冲洗引起蒸汽冷凝负压时向内吸气，防止 316L 薄壁内胆受大气压挤瘪内爆。',
      table: [
        { aspect: '触发条件与压力阈值', item1Value: '正压超限 (> MAWP)：15–50 PSI (103–345 kPa) 防止减压阀失效', item2Value: '负压真空 (< 0 PSIG)：快速冷凝或冷水冲洗时立即微负压开启' },
        { aspect: '气流方向', item1Value: '向外排放：经畅通向下的排水管排汽（严禁封堵）', item2Value: '向内进气：引入清洁空气使夹层回归常压' },
        { aspect: '预防的主要事故', item1Value: '焊缝爆裂与 121°C–148°C 蒸汽爆炸灼伤', item2Value: '内胆凹陷、焊缝裂纹与结构内爆' },
        { aspect: '规范与认证要求', item1Value: 'ASME Sec VIII Div 1 + NBIC：须具 UV/HV 钢印与排量认证', item2Value: '制造商与容器设计规范：薄壁夹层锅必需附件' },
        { aspect: '巡检与维护', item1Value: '每月按规拉动测试杆并排查水垢渗漏；勿拆弹簧', item2Value: '每季度检查阀芯活动是否顺畅，结垢卡滞即更换' },
      ],
      item1Pros: ['上游减压阀卡死时防止夹层超压爆裂。', 'National Board 独立排量认证可靠。', '超压泄放时提供明显声光蒸汽警示。', '满足特种设备年检与保险强制要求。'],
      item2Pros: ['杜绝停机冷水刷锅时夹层负压内爆。', '保护 316L 内胆焊缝免受隐性金属疲劳。', '加快班后冷凝水安全排尽。', '纯机械弹簧结构无需供电即可保护。'],
      useCases: ['所有 15–50 PSI 蒸汽夹层锅必须独立接管同时配备两阀。', 'PRV 排汽管向下引至地漏附近，避开人员站位。', '发现 PRV 滴漏、破真空阀卡死或铭牌缺失应立即挂牌停用。'],
      safetyNotes: ['严禁在蒸汽夹层与 ASME PRV 之间安装截止阀。', '严禁封堵渗水的 PRV；渗漏多因水垢或调压爬升。', '冷水冲刷内胆前应确认蒸汽已关闭且破真空阀正常。'],
      faqs: [
        { q: '安全泄压阀能防止夹层锅吸瘪内爆吗？', a: '不能。PRV 仅在正压超过 MAWP 时向外排汽；冷凝负压反而会将其吸得更紧，只有破真空阀能引入空气防内爆。' },
        { q: '为什么 PRV 会持续滴水或嘶嘶漏气？', a: '通常是水垢卡住阀座或前端减压阀失效导致压力逼近 MAWP。请立即关汽并通知持证技师检修，切勿封堵。' },
        { q: '两阀多久需要测试一次？', a: '按 OEM 及 NBIC 建议，每月佩戴护具测试一次 PRV 拉杆，并每年接受第三方容器检验。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '向外正压泄放 (15–50 PSI) vs. 向内负压补气 (< 0 PSIG)', threshold: 'MAWP 15–50 PSI (121–148°C 饱和蒸汽) | 真空低于 14.7 PSIA', details: 'PRV 防超压爆炸，破真空阀防冷凝负压挤瘪 316L 内胆。' },
        safetyStandard: { organization: 'ASME / NBIC / NSF', standard: 'ASME BPVC 第 VIII 卷第 1 册 (UV/HV) 及 NBIC 第 2 部分', citation: '规定安全泄放排量、畅通排汽管路及定期校验要求。' },
        applianceSpecs: { parameter: '双阀巡检与挂牌停机规程', guideline: '确保两阀无中间截止阀，按月测试，出现渗漏立即停机检修。' },
      },
      relatedComparisons: ['tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety', 'stovetop-pressure-cooker-vs-electric-pressure-cooker'],
      relatedItems: ['/tools/commercial-steam-jacket-kettle-modeler/', '/tools/commercial-tilting-braising-pan-modeler/', '/tools/commercial-steam-table-spore-modeler/'],
    },
    {
      slug: 'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      category: 'food-storage',
      item1: '无涂层原生瓦楞 / 无 PFAS 认证披萨盒 (2024 后)',
      item2: '含 PFAS 防油涂层或未控回收纸浆披萨盒',
      winner: 'item1',
      verdict:
        '随美国 FDA 于 2024 年 2 月完成 PFAS 防油剂自愿退市并在 2025 年 1 月撤销 35 项食品接触通报 (FCN) 后，经认证的无 PFAS 原生牛皮瓦楞披萨盒明显更安全。热披萨 (60°C–85°C)、油脂与酸性番茄酱会加速氟调聚物、重金属及邻苯二甲酸酯 (DBP、DEHP、DIBP) 迁移——欧盟 RASFF 2026.11025 警报即检出披萨盒迁移铅及三种邻苯二甲酸酯。',
      table: [
        { aspect: 'PFAS 永久化学品风险', item1Value: '无有意添加：2024 后依靠双瓦楞结构或植物蜡阻隔', item2Value: '高风险：旧款防油氟化物直接迁移至热芝士油脂' },
        { aspect: '重金属与塑化剂', item1Value: '低（FDA 21 CFR 176.170 原生浆）：减少油墨铅残留', item2Value: '未控回收纸较高：RASFF 2026.11025 检出铅及 DBP/DEHP/DIBP' },
        { aspect: '烤箱/微波炉复热安全', item1Value: '严禁进烤箱：约 218°C 可引燃，应转至玻璃或钢盘', item2Value: '高危：加热释放 VOC、油墨废气、塑化剂与 PFAS' },
        { aspect: '法规状态', item1Value: '合规：符合 FDA 2024–2025 退市及欧盟要求', item2Value: '受限/淘汰：35 项美国 FCN 撤销，欧盟口岸拦截' },
        { aspect: '防油与堆肥环保', item1Value: '中等：略渗油，但无永久污染物更利回收堆肥', item2Value: '防油强但污染土壤与堆肥系统' },
      ],
      item1Pros: ['消除 FDA 已于 2024–2025 年退市的 PFAS 防油剂。', '原生纸浆大幅降低回收油墨塑化剂与铅残留。', '高油披萨可搭配无漂白食品级烘焙纸垫隔。', '避免氟化物进入堆肥与地下水。'],
      item2Pros: ['外送途中盒底油渍较少。', '湿润配料下短期挺度更高。', '部分未合规旧供应链单价略低。'],
      useCases: ['送达 2 小时内将剩披萨转移至玻璃或不锈钢保鲜盒。', '优先选择标注无 PFAS 或原生纸浆的门店。', '复热时放在烤盘或披萨石上，绝不带盒加热。'],
      safetyNotes: ['切勿将披萨盒放进微波炉或烤箱加热。', '避免热披萨直接贴合盒盖内部大面积彩色印刷油墨。', '易腐披萨 2 小时内冷藏（>32°C 环境 1 小时内）。'],
      faqs: [
        { q: '市面上的披萨盒现在都完全不含 PFAS 了吗？', a: 'FDA 于 2024 年 2 月终止了美国市场 PFAS 纸质防油剂销售并于 2025 年 1 月撤销 35 项 FCN，但库存与未核验进口货仍可能残留，需看品牌声明。' },
        { q: '回收纸披萨盒真的可能含铅和邻苯二甲酸酯吗？', a: '若缺少功能阻隔层，确实可能。2026 年 12 月欧盟 RASFF 2026.11025 通报即查出披萨盒迁移铅及 DBP、DEHP、DIBP。' },
        { q: '能把披萨连盒放进微温烤箱保温吗？', a: '不能。纸板约 218°C 即可能起火，受热也会加速胶水、油墨与塑化剂向油脂迁移。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '原生无涂层瓦楞纸 vs. PFAS/回收油墨污染纸板', threshold: '纸板燃点 >218°C | 无有意 PFAS (FDA 2024–2025)', details: '60–85°C 热油脂会显著提升 PFAS、邻苯二甲酸酯及残留铅的脂溶性迁移。' },
        safetyStandard: { organization: 'US FDA / EU RASFF / EC 1935/2004', standard: 'FDA 21 CFR 176.170、2025 年撤销 35 项 FCN 及 RASFF 2026.11025', citation: '记录美国 PFAS 防油剂退市及欧盟对披萨盒铅与塑化剂的执法预警。' },
        applianceSpecs: { parameter: '外卖盒储存与复热规程', guideline: '2 小时内转移至玻璃/钢盒，严禁带盒烘烤或微波，垫烘焙纸隔油。' },
      },
      relatedComparisons: ['molded-fiber-takeout-bowl-vs-glass-container', 'black-plastic-takeout-container-vs-clear-pp-microwave'],
      relatedItems: ['/tools/plasticizer-microplastic-burden-estimator/', '/tools/toxic-leaching-scorecard/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'front-control-gas-range-vs-rear-control-gas-range-safety',
      category: 'appliance-safety',
      item1: '前置旋钮嵌入式燃气灶 (按压旋转阀)',
      item2: '后置旋钮独立式燃气灶 (背板高位控火)',
      winner: 'item2',
      verdict:
        '对于有幼儿、宠物或通道狭窄的家庭，后置旋钮燃气灶在防范误触起火与漏气方面具有显著的被动安全优势。尽管 ANSI Z21.1 / CSA 1.1 规定北美燃气灶须配按压旋转机构，但前置旋钮位于腰部与宠物爪高，屡次触发 CPSC 召回（如 2026 年 7 月 Insignia #26-606 火灾隐患）。两者燃烧排放完全相同：无外排油烟机时室内 NO₂ 均可突破世卫组织限值（24 小时 25 µg/m³、1 小时 200 µg/m³）。',
      table: [
        { aspect: '误触点火与儿童/宠物风险', item1Value: '较高：易被腰部、衣物、幼儿或宠物碰开，召回高发', item2Value: '低：位于高背板处，大幅降低误触漏气与火灾' },
        { aspect: '跨锅操作烫伤风险', item1Value: '更安全：无需越过热锅与蒸汽调火', item2Value: '中等：注意袖口避免越过开启的后炉头' },
        { aspect: '适用标准与联锁', item1Value: 'ANSI Z21.1 / CSA 1.1：按压旋转，建议加装锁扣', item2Value: 'ANSI Z21.1 / CSA 1.1：同等阀体标准外加高度隔离' },
        { aspect: '室内 NO₂ 污染', item1Value: '相同：未外排可超 WHO 25 µg/m³ (24h)', item2Value: '相同：必须配合外排油烟机或转用电磁炉' },
        { aspect: '无障碍可达性 (ADA)', item1Value: '优秀：适合轮椅使用者无需越火操作', item2Value: '差：坐姿跨越前锅风险极高' },
      ],
      item1Pros: ['无需伸手越过沸腾热锅调火。', '满足 ADA 无障碍厨房设计要求。', '高端机型常配熄火保护与儿童锁扣。', '外观齐平美观且易擦拭。'],
      item2Pros: ['被动远离幼儿与猫狗误触高度。', 'CPSC 统计中误触起火概率更低。', '金属背板阻挡油渍与火焰热辐射。', '售价更低且机械维修简便。'],
      useCases: ['有幼儿或大型宠物的家庭优先选后置旋钮。', '若买前置款，务必加装旋钮保护锁并核查 CPSC 召回。', '每次开火同步开启外排抽油烟机。'],
      safetyNotes: ['按型号/序列号核查 CPSC #26-606（前置旋钮起火）及 #26-756（气路测试口缺帽）召回。', '同层安装一氧化碳报警器，严禁用燃气烤箱取暖。', '锅柄朝内摆放并保持有效排烟，控制 NO₂ 低于 25 µg/m³。'],
      faqs: [
        { q: '前置旋钮燃气灶更容易意外起火吗？', a: '是的。CPSC 记录了数千起因误碰前置旋钮引发的火灾，并发布 #26-606 等召回警示。' },
        { q: '后置旋钮灶产生的 NO₂ 更少吗？', a: '不会。旋钮位置不影响燃烧化学反应，同样需要外排抽油烟机或改用电磁灶。' },
        { q: '如何提升现有前置旋钮灶的安全性？', a: '加装耐热旋钮防误触保护盖，宠物爱跳台面时可在不用后拔下旋钮，并远离毛巾和油瓶。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '前置腰高旋钮 vs. 后置高位背板旋钮（燃烧排放相同）', threshold: 'WHO NO₂: 25 µg/m³ (24h) / 200 µg/m³ (1h) | EPA 室外: 100 ppb (1h)', details: '后置控火减少误触火灾；两者均需外排抽油烟机控制室内 NO₂。' },
        safetyStandard: { organization: 'ANSI / CSA / CPSC / WHO', standard: 'ANSI Z21.1 / CSA 1.1、CPSC 召回 #26-606 与 #26-756、WHO 2021 指南', citation: '规范双动作阀体、火灾/泄漏召回要求与室内 NO₂ 健康阈值。' },
        applianceSpecs: { parameter: '防误触与通风规程', guideline: '前置旋钮加锁、核验召回记录，每次烹饪开启外排油烟机。' },
      },
      relatedComparisons: ['induction-vs-gas-stove', 'ducted-range-hood-vs-recirculating-charcoal-filter'],
      relatedItems: ['/tools/gas-stove-benzene-no2-calculator/', '/tools/range-hood-extraction-efficiency-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'wheat-straw-tableware-vs-stainless-steel-kids-plates',
      category: 'container-material',
      item1: '小麦秸秆/植物纤维儿童餐盘 (PP 或密胺树脂粘结)',
      item2: '食品级 304 (18/8) / 316L 不锈钢儿童餐盘',
      winner: 'item2',
      verdict:
        '在化学惰性、耐热稳定性与使用寿命方面，食品级 304 (18/8) 或 316L 不锈钢儿童餐盘全面胜过小麦秸秆餐盘。尽管常以“环保植物材质”宣传，小麦秸秆餐盘本质是塑料复合材料——通常以聚丙烯 (PP #5) 或在欧盟受 (EU) No 10/2011 禁止的未授权密胺甲醛树脂粘结（如 RASFF 2026.7922 预警）。不锈钢不含任何有机树脂与甲醛，刮擦与机洗绝不释放微塑料。',
      table: [
        { aspect: '真实材料构成', item1Value: '塑料复合材料：20–50% 植物粉体 + PP #5 或密胺甲醛 (MF) 树脂', item2Value: '纯金属合金 (304/316L)：无塑料粘结剂' },
        { aspect: '密胺、甲醛与微塑料风险', item1Value: '遇热/酸升高：可突破欧盟 2.5 mg/kg 三聚氰胺及 15 mg/kg 甲醛限值', item2Value: '零聚合物：无微塑料与甲醛析出' },
        { aspect: '微波炉适用性', item1Value: '慎用/密胺禁用：仅纯 PP #5 可短时使用', item2Value: '禁用：金属产生电弧，请换玻璃容器加热' },
        { aspect: '高温洗碗机耐久性', item1Value: '易老化：60–71°C 反复清洗会发毛并加速迁移', item2Value: '极耐用：可耐受 82°C 以上高温消毒' },
        { aspect: '法规合规性', item1Value: '欧盟受限：未授权植物纤维违反 (EU) No 10/2011', item2Value: '全球认可：符合 FDA 与 CoE CM/Res(2020)9 (Ni ≤0.14 mg/kg)' },
      ],
      item1Pros: ['轻便防摔，落在餐椅托盘上噪音小。', '仅在明确标注纯 PP #5 无密胺时可短时微波。', '哑光配色对幼儿有吸引力。'],
      item2Pros: ['零塑料粘结剂、零甲醛、零三聚氰胺、零微塑料。', '摔不碎、咬不裂，寿命长达数十年。', '无惧高温洗碗机消毒与番茄柑橘等酸性食物。', '100% 可无限循环回收。'],
      useCases: ['日常热食、汤羹及酸性酱汁首选 304/316L 不锈钢分格餐盘。', '若用小麦秸秆餐盘，仅限经认证的纯 PP #5 盛放冷食并及时更换划痕盘。', '微波加热儿童餐请使用硼硅酸玻璃碗。'],
      safetyNotes: ['未明确标注纯 PP #5 可微波的竹纤维/小麦秸秆/密胺盘严禁进微波炉。', '警惕仅宣称“100% 天然/可降解”却不披露树脂成分的产品。', '选择标有 304 (18/8) 或 316 且边缘圆润的食品级钢盘。'],
      faqs: [
        { q: '小麦秸秆儿童餐盘真的不含塑料吗？', a: '不是。秸秆粉只是填充料，必须混入合成塑料胶水（PP #5 或密胺甲醛树脂）才能成型防水。' },
        { q: '欧盟为何限制竹纤维和小麦秸秆塑料餐具？', a: '欧盟 (EU) No 10/2011 未批准这类植物纤维作为塑料添加剂；德国 BfR 与 RASFF (2026.7922) 检测显示遇热或酸时三聚氰胺与甲醛迁移易超标。' },
        { q: '不锈钢盘盛番茄酱或橘子安全吗？', a: '安全。304/316L 食品级不锈钢可轻松符合 CoE CM/Res(2020)9 及 2024 版限值（镍 ≤0.14 mg/kg、铬(III) ≤1 mg/kg）。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '植物纤维塑料复合材 vs. 单体 304/316L 不锈钢', threshold: '欧盟 SML: 三聚氰胺 2.5 mg/kg、甲醛 15 mg/kg | CoE 2024 Ni: 0.14 mg/kg', details: '复合材遇热酸有树脂水解与微塑料风险；不锈钢无任何有机粘结剂迁移。' },
        safetyStandard: { organization: '欧盟委员会 / 德国 BfR / EDQM / FDA', standard: 'Reg (EU) No 10/2011、RASFF 2026.7922 及 CoE CM/Res(2020)9 (2024)', citation: '限制塑料中未授权植物纤维并确立食品级不锈钢金属释放上限。' },
        applianceSpecs: { parameter: '儿童餐具微波与消毒规程', guideline: '高温机洗选 304/316L 不锈钢，金属和复合盘勿进微波炉，复热使用玻璃碗。' },
      },
      relatedComparisons: ['melamine-vs-bamboo-fiber-dinnerware', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
      relatedItems: ['/tools/melamine-tableware-formaldehyde-modeler/', '/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'copper-water-bottle-vs-stainless-steel-water-bottle',
      category: 'container-material',
      item1: '无内衬纯铜水壶 (裸铜)',
      item2: '无内衬食品级 18/8 (304) 不锈钢水壶',
      winner: 'item2',
      verdict:
        '对于日常饮用白水、气泡水、柠檬水、茶饮或热水，食品级 18/8 (304) 不锈钢水壶明显更安全百搭。美国 FDA 食品法典 (§ 4-101.14) 明确禁止裸铜接触 pH 低于 6.0 的酸性液体，因为柠檬汁 (pH 2–3)、醋或电解质饮料会迅速溶出铜离子，远超美国 EPA 行动限值 (1.3 mg/L) 和世卫组织 WHO 指导值 (2.0 mg/L)，可能引发恶心、呕吐与胃肠痉挛。',
      table: [
        { aspect: '酸性饮料（柠檬、果汁、运动饮）', item1Value: '不安全（pH < 6.0 禁用）：柠檬水快速溶出有毒柠檬酸铜', item2Value: '极佳：Cr₂O₃ 钝化膜耐受柠檬、咖啡、茶与苏打水' },
        { aspect: 'EPA 与 WHO 铜限值', item1Value: '可能超标：EPA 行动值 1.3 mg/L；WHO 指导值 2.0 mg/L', item2Value: '几乎为零：无铜溶出风险；Ni ≤0.14 mg/kg' },
        { aspect: '热水与保温能力', item1Value: '差：导热烫手且高温加速氧化', item2Value: '优秀：双层真空保温保冷 12–24 小时' },
        { aspect: '清洁与铜绿维护', item1Value: '高：易产生绿色铜锈，需定期柠檬盐擦洗并彻底冲净', item2Value: '低：瓶身可机洗（留意密封圈），不易生锈' },
        { aspect: '敏感人群风险', item1Value: '禁忌：肝豆状核变性 (Wilson 病)、肝病、孕妇及婴儿慎避', item2Value: '广泛安全：家庭日常首选' },
      ],
      item1Pros: ['对静置凉白水具有轻微抑菌作用。', '严格限用于中性凉水时具传统质感。', '纯金属无塑料内衬可回收。'],
      item2Pros: ['可安全盛放柠檬水、咖啡、茶与气泡水。', '真空隔热不烫手不凝水。', '符合 FDA § 4-101.11 与 CoE CM/Res(2020)9。', '日常清洗方便无铜绿风险。'],
      useCases: ['健身、通勤、柠檬水和热饮一律选 304/316 不锈钢水壶。', '裸铜水壶仅限盛放常温中性白水。', '一旦内部出现蓝绿色铜绿或明显苦涩金属味即应停用。'],
      safetyNotes: ['FDA § 4-101.14 禁止裸铜接触 pH < 6.0 的酸性饮品。', '严禁往裸铜壶中加入柠檬片、果醋、康普茶或开水。', 'Wilson 病及肝肾功能障碍者请勿使用铜制饮具。'],
      faqs: [
        { q: '为什么不能用铜水壶泡柠檬水？', a: '柠檬汁 pH 仅 2.0–3.0，会迅速腐蚀裸铜生成可溶性铜盐，轻松超过 EPA (1.3 mg/L) 与 WHO (2.0 mg/L) 上限并引起恶心呕吐。' },
        { q: '铜水壶隔夜放凉白水安全吗？', a: '健康成人使用无铅无铜绿的纯铜壶盛放凉中性白水通常在安全范围内，但改用不锈钢可彻底杜绝误放酸性饮品风险。' },
        { q: '如何辨别纯铜与镀铜水壶？', a: '纯铜无磁性、分量较沉、长期氧化呈自然暗橙色，且瓶口螺纹处不会剥落出银亮钢底。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '裸铜内壁 (仅限 pH ≥ 6.0) vs. 钝化 18/8 (304) 不锈钢', threshold: 'EPA 铜: 1.3 mg/L | WHO: 2.0 mg/L | FDA 红线: pH < 6.0', details: '低 pH 酸性液迅速氧化溶铜；304 不锈钢 Cr₂O₃ 钝化膜阻隔酸腐蚀。' },
        safetyStandard: { organization: 'US FDA / US EPA / WHO / EDQM', standard: 'FDA 食品法典 § 4-101.14、EPA 1.3 mg/L、WHO 2.0 mg/L 与 CoE CM/Res(2020)9', citation: '禁止酸性液体接触裸铜并限定饮用水铜浓度上限。' },
        applianceSpecs: { parameter: '饮水容器安全规程', guideline: '酸饮、热饮及气泡水选 304/316 不锈钢；裸铜仅用于中性常温白水。' },
      },
      relatedComparisons: ['borosilicate-glass-vs-stainless-steel-water-bottle', 'copper-vs-stainless-steel-cookware'],
      relatedItems: ['/tools/copper-cookware-toxicity-modeler/', '/tools/water-filter-efficiency-analyzer/', '/tools/stainless-steel-heavy-metal-leaching-modeler/'],
    },
  ],

  ja: [
    {
      slug: 'steam-kettle-prv-vs-vacuum-breaker-safety',
      category: 'appliance-safety',
      item1: 'ASME 安全リリーフ弁 (PRV — UV/HV 刻印認証)',
      item2: 'スプリング式バキュームブレーカー (負圧防止逆止弁)',
      winner: 'depends',
      verdict:
        'ASME セクション VIII ディビジョン 1 および NBIC の対象となる業務用蒸気二重釜では、安全リリーフ弁 (PRV) とバキュームブレーカーは全く別機能で代替不可であり、両方の装備が必須です。PRV はジャケット圧力が最高使用圧力 (MAWP：通常 15–50 PSI) を超えた際に外側へ蒸気を逃がし破裂・爆発を防ぎます。バキュームブレーカーは運転停止や冷水洗浄による急冷凝縮で負圧が生じた際に外気を取り込み、薄肉 316L 内釜の圧壊（爆縮）を防ぎます。',
      table: [
        { aspect: '作動条件としきい値', item1Value: '過圧 (> MAWP)：15–50 PSI (103–345 kPa) で蒸気減圧弁故障から保護', item2Value: '負圧 (< 0 PSIG)：急冷凝縮や冷水洗浄時のわずかな負圧で開弁' },
        { aspect: '流れの方向', item1Value: '外向き排出：閉塞のない下向き配管でドレンへ排出（封止厳禁）', item2Value: '内向き吸気：外気を取り込み大気圧付近へ均衡化' },
        { aspect: '防止する主要事故', item1Value: '溶接部破裂および 121°C–148°C 蒸気爆発熱傷', item2Value: '内釜の座屈・凹み・溶接クラック・爆縮' },
        { aspect: '準拠規格・刻印', item1Value: 'ASME Sec VIII Div 1 + NBIC：UV/HV 刻印および排出容量認証必須', item2Value: 'メーカー／ASME 設計仕様：薄肉ジャケット釜保護に必須' },
        { aspect: '点検と保守', item1Value: '月 1 回テストレバー確認、スケール滲み点検、分解禁止', item2Value: '四半期ごとに弁体可動確認、水垢固着時は交換' },
      ],
      item1Pros: ['一次減圧弁の開固着による圧力容器破裂を防止。', 'National Board による独立した排出能力認証。', '異常過圧時に明確な音と蒸気で警報。', '法規点検および商業火災保険の必須要件。'],
      item2Pros: ['作業後の冷水洗浄による負圧爆縮を防止。', '316L 内釜の溶接部疲労を抑制。', 'シフト終了時のドレン排出を円滑化。', '電源不要の機械式フェイルセーフ。'],
      useCases: ['15–50 PSI の全蒸気二重釜に独立ポートで両弁を設置する。', 'PRV の排気管は作業者の足元を避け床ドレン付近へ下向き配管。', '滲み漏れ・固着・ASME 銘板欠落があれば直ちに使用停止タグを付ける。'],
      safetyNotes: ['ジャケットと ASME PRV の間に絶対へ遮断弁を設けないこと。', '漏れのある PRV を絶対にキャップやシールテープで塞がないこと。', '冷水を流す前に蒸気を止め、バキュームブレーカーの正常性を確認すること。'],
      faqs: [
        { q: 'PRV があれば蒸気二重釜の爆縮も防げますか？', a: 'いいえ。PRV は正圧時のみ外側に開きます。冷却による負圧ではむしろ弁が強く閉じられるため、吸気用のバキュームブレーカーが必須です。' },
        { q: 'PRV から水漏れやシュー音がするのはなぜですか？', a: '弁座のスケール噛み込み、または減圧弁故障で MAWP 付近まで昇圧している恐れがあります。蒸気を遮断し有資格者へ依頼してください。' },
        { q: '点検頻度の目安は？', a: 'メーカーおよび NBIC では月次のテストレバー作動確認（保護具着用）と年 1 回の第三者検査を推奨しています。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '外向き過圧リリーフ (15–50 PSI) vs. 内向き負圧吸気 (< 0 PSIG)', threshold: 'MAWP 15–50 PSI (121–148°C 飽和蒸気) | 負圧 < 14.7 PSIA', details: 'PRV は破裂爆発を、バキュームブレーカーは急冷時の 316L 内釜爆縮を防ぎます。' },
        safetyStandard: { organization: 'ASME / NBIC / NSF', standard: 'ASME BPVC Section VIII Div 1 (UV/HV) & NBIC Part 2', citation: '認証排出容量、開放排気管、定期作動検査を規定。' },
        applianceSpecs: { parameter: 'デュアル弁点検・使用停止プロトコル', guideline: '中間遮断弁なしで両弁を装備し、月次テストと滲み時の即時停止を徹底。' },
      },
      relatedComparisons: ['tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety', 'stovetop-pressure-cooker-vs-electric-pressure-cooker'],
      relatedItems: ['/tools/commercial-steam-jacket-kettle-modeler/', '/tools/commercial-tilting-braising-pan-modeler/', '/tools/commercial-steam-table-spore-modeler/'],
    },
    {
      slug: 'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      category: 'food-storage',
      item1: '無塗装バージン段ボール / PFAS フリー認証ピザ箱 (2024 以降)',
      item2: '旧式 PFAS 耐油加工または未管理再生紙ピザ箱',
      winner: 'item1',
      verdict:
        '米国 FDA による 2024 年 2 月の PFAS 耐油剤自主撤廃完了と 2025 年 1 月の 35 件 FCN 失効を受け、認証済みの無塗装・PFAS フリーピザ箱が明確に安全です。熱いピザ (60°C–85°C)、油脂、酸性トマトソースはフッ素系物質、重金属、フタル酸エステル (DBP・DEHP・DIBP) の移行を加速します（EU RASFF 2026.11025 ではピザ箱からの鉛・フタル酸エステル移行を警告）。',
      table: [
        { aspect: 'PFAS（有機フッ素化合物）', item1Value: '意図的添加なし：二重フルートや植物系バリアを採用', item2Value: '高リスク：旧耐油加工が熱いチーズの油分へ移行' },
        { aspect: '重金属・フタル酸エステル', item1Value: '低（FDA 21 CFR 176.170 バージンパルプ）', item2Value: '未管理再生紙は高懸念：RASFF 2026.11025 で鉛・DBP/DEHP/DIBP 検出' },
        { aspect: 'オーブン/電子レンジ再加熱', item1Value: '加熱厳禁：約 218°C で発火の恐れ、ガラスや鋼皿へ移す', item2Value: '高危険：VOC・インク蒸気・フタル酸・PFAS 放出を加速' },
        { aspect: '規制適合状況', item1Value: '適合：FDA 2024–2025 撤廃・EU 基準に整合', item2Value: '規制/廃止：米国 35 件 FCN 失効、EU での違反摘発対象' },
        { aspect: '耐油性とリサイクル性', item1Value: '中程度：やや油染みするが堆肥・再生利用に有利', item2Value: '耐油性は高いが堆肥や土壌を PFAS で汚染' },
      ],
      item1Pros: ['FDA が 2024–2025 年に撤廃した PFAS 耐油剤を排除。', 'バージンパルプ採用で再生インク由来の鉛・可塑剤を低減。', '油分が多い場合は無漂白クッキングシートと併用可。', '堆肥や水系への永久残留を防止。'],
      item2Pros: ['配達中の底面の油染みを抑制。', '水分量の多い具材でも一時的に強度維持。', '古い輸入流通品では安価な場合がある。'],
      useCases: ['残りピザは 2 時間以内にガラスまたはステンレス容器へ移す。', '店舗の箱が PFAS フリー認証か原生パルプ製か確認する。', '再加熱は必ず金属トレーやピザストーンを使用し、箱ごと入れない。'],
      safetyNotes: ['ピザ箱を電子レンジ・オーブンへ絶対に入れないこと。', '蓋裏の濃い印刷インクに熱いチーズが直接触しないよう注意。', '2 時間以内（32°C 超では 1 時間以内）に冷蔵する。'],
      faqs: [
        { q: '現在のピザ箱はすべて PFAS フリーですか？', a: '米国では 2024 年 2 月に PFAS 耐油剤の販売が終了し 2025 年 1 月に 35 件の FCN が無効化されましたが、旧在庫や輸入箱の混在に備え表示確認が安心です。' },
        { q: '再生紙のピザ箱に鉛やフタル酸は含まれますか？', a: '適切なバリア層がない場合に含まれ得ます。EU RASFF 2026.11025（2026 年 12 月）で鉛と DBP/DEHP/DIBP の移行が報告されています。' },
        { q: '保温のためピザを箱ごとオーブンに入れても良い？', a: 'いいえ。段ボールは約 218°C で発火の危険があり、インクや接着剤の化学物質が油脂へ移りやすくなります。' },
      ],
      technicalSpecs: {
        materialThermal: { property: 'バージン無塗装段ボール vs. PFAS/再生インク汚染板紙', threshold: '発火点 >218°C | 意図的 PFAS ゼロ (FDA 2024–2025)', details: '60–85°C の油脂は PFAS・フタル酸エステル・残留鉛の脂溶性移行を促進します。' },
        safetyStandard: { organization: 'US FDA / EU RASFF / EC 1935/2004', standard: 'FDA 21 CFR 176.170、35 件 FCN 失効 (2025) & RASFF 2026.11025', citation: '米国の PFAS 耐油剤撤廃および欧州のピザ箱有害移行警戒を反映。' },
        applianceSpecs: { parameter: 'テイクアウト箱保管・再加熱規程', guideline: '2 時間以内にガラス/鋼容器へ移し、箱ごと加熱せずクッキングシートを併用。' },
      },
      relatedComparisons: ['molded-fiber-takeout-bowl-vs-glass-container', 'black-plastic-takeout-container-vs-clear-pp-microwave'],
      relatedItems: ['/tools/plasticizer-microplastic-burden-estimator/', '/tools/toxic-leaching-scorecard/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'front-control-gas-range-vs-rear-control-gas-range-safety',
      category: 'appliance-safety',
      item1: '前面つまみ式ガスレンジ (プッシュ＆ターン)',
      item2: '背面パネルつまみ式ガスレンジ (バックガード配置)',
      winner: 'item2',
      verdict:
        '幼児やペットがいる家庭、狭いキッチンでは、背面つまみ式が誤操作火災やガス漏れリスクを受動的に大きく下げます。ANSI Z21.1 / CSA 1.1 で押し回し機構が義務付けられているものの、前面つまみは腰・衣類・ペットの前足の高さにあり、CPSC リコール #26-606（2026 年 7 月 Insignia 前面つまみ火災リスク）など重大事故が相次いでいます。換気扇なしでの NO₂ 排出（WHO 24 時間 25 µg/m³、1 時間 200 µg/m³ 超過）は両方式とも同じです。',
      table: [
        { aspect: '誤操作・幼児/ペットリスク', item1Value: '高め：腰・袖・幼児・ペットが触れやすくリコール多発', item2Value: '低：高い背面に配置され誤点火・漏洩を抑制' },
        { aspect: '熱鍋越し操作の火傷リスク', item1Value: '安全：沸騰中の鍋の上へ腕を伸ばさずに済む', item2Value: '中程度：後部バーナー操作時は袖口に注意' },
        { aspect: '安全規格とロック', item1Value: 'ANSI Z21.1 / CSA 1.1：押し回し必須、ロック追加推奨', item2Value: 'ANSI Z21.1 / CSA 1.1：同基準に加え高さによる隔離' },
        { aspect: '室内 NO₂ 汚染', item1Value: '同一：外排換気なしでは WHO 基準超過', item2Value: '同一：外排レンジフードまたは IH 化が必要' },
        { aspect: 'バリアフリー (ADA)', item1Value: '優秀：車椅子利用者が炎を越えず操作可能', item2Value: '不向き：座位からの奥操作は火傷危険大' },
      ],
      item1Pros: ['熱い鍋越しに手を伸ばす必要がない。', 'ADA バリアフリー要件に適合。', '上位機は立消え安全装置や電子ロックを搭載。', '凹凸のないモダンな外観。'],
      item2Pros: ['幼児やペットの誤接触から自然に隔離。', 'CPSC 事故統計で誤操作火災が少なめ。', '金属バックガードが油はねと熱から壁を保護。', '本体価格が比較的安価で保守も単純。'],
      useCases: ['幼児・大型ペットがいる家庭は背面つまみ式を優先。', '前面式を選ぶ場合はロックカバー装着と CPSC リコール照合を徹底。', 'ガス調理時は毎回必ず屋外排気レンジフードを稼働させる。'],
      safetyNotes: ['型番で CPSC #26-606（前面つまみ火災）や #26-756（テストポートキャップ欠落）を確認。', '同一階に CO 警報器を設置し、ガスオーブンを暖房代わりに使用しない。', '鍋の取っ手は内側へ向け、換気で NO₂ を 25 µg/m³ 未満に保つ。'],
      faqs: [
        { q: '前面つまみガスレンジは誤火災が起きやすいですか？', a: 'はい。CPSC は腰やペットの接触による数千件の火災を報告しており、#26-606 のようなリコールも出ています。' },
        { q: '背面つまみなら NO₂ 排出は減りますか？', a: '減りません。燃焼自体は同じなので、屋外排気フードの使用または IH への切り替えが有効です。' },
        { q: '既存の前面つまみガス台を安全にする方法は？', a: '耐熱ロックカバーを取り付け、未使用時につまみを外す対策や可燃物の離隔を徹底してください。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '前面腰高つまみ vs. 背面高位パネルつまみ（燃焼排出は同一）', threshold: 'WHO NO₂: 25 µg/m³ (24h) / 200 µg/m³ (1h) | EPA 屋外: 100 ppb (1h)', details: '背面配置で誤点火を低減；両者とも屋外排気フードが不可欠です。' },
        safetyStandard: { organization: 'ANSI / CSA / CPSC / WHO', standard: 'ANSI Z21.1 / CSA 1.1、CPSC リコール #26-606 / #26-756、WHO 2021 ガイドライン', citation: '押し回し構造基準、火災・漏洩リコール、室内 NO₂ 濃度基準を定義。' },
        applianceSpecs: { parameter: '誤操作防止・換気プロトコル', guideline: '前面つまみへのロック装着、リコール確認、毎回の屋外排気稼働を実施。' },
      },
      relatedComparisons: ['induction-vs-gas-stove', 'ducted-range-hood-vs-recirculating-charcoal-filter'],
      relatedItems: ['/tools/gas-stove-benzene-no2-calculator/', '/tools/range-hood-extraction-efficiency-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'wheat-straw-tableware-vs-stainless-steel-kids-plates',
      category: 'container-material',
      item1: '小麦わら・植物繊維コンポジット子ども用皿 (PP/メラミン樹脂)',
      item2: '食品グレード 304 (18/8) / 316L ステンレス子ども用皿',
      winner: 'item2',
      verdict:
        '化学的安定性・耐熱性・耐久性のすべてで 304 (18/8) または 316L ステンレス皿が小麦わら皿を大きく上回ります。「エコ・植物由来」と宣伝されていても、小麦わら皿はポリプロピレン (PP #5) や EU 規則 (EU) No 10/2011 で未認可のメラミン・ホルムアルデヒド樹脂で固めた複合プラスチックです（RASFF 2026.7922 違反警戒）。ステンレスは樹脂やホルムアルデヒドを一切含まずマイクロプラスチックも放出しません。',
      table: [
        { aspect: '実際の材質構成', item1Value: '複合プラスチック：植物粉 20–50% ＋ PP #5 または MF 樹脂', item2Value: '単一金属合金 (304/316L)：プラスチック結合剤ゼロ' },
        { aspect: 'メラミン・ホルムアルデヒド・MP', item1Value: '熱・酸で上昇：EU 上限 (メラミン 2.5・ホルムアルデヒド 15 mg/kg) 超過リスク', item2Value: 'ポリマーゼロ：マイクロプラスチック・ホルムアルデヒド溶出なし' },
        { aspect: '電子レンジ加熱', item1Value: '注意/MF 不可：認証 PP #5 のみ短時間可', item2Value: '使用不可：火花危険のためガラス容器へ移す' },
        { aspect: '食洗機高温殺菌', item1Value: '経年劣化：60–71°C 反復で表面が荒れ溶出増', item2Value: '極めて強固：82°C 超の高温殺菌にも対応' },
        { aspect: '法規適合性', item1Value: 'EU で規制：未認可植物繊維は (EU) No 10/2011 違反', item2Value: '世界的に適合：FDA・CoE CM/Res(2020)9 (Ni ≤0.14 mg/kg)' },
      ],
      item1Pros: ['軽く落としても静かで割れにくい。', '純 PP #5 認証品なら短時間レンジ可。', 'マットな色合いで幼児に親しまれやすい。'],
      item2Pros: ['樹脂・メラミン・ホルムアルデヒド・マイクロプラスチックゼロ。', '割れず噛み欠けしない高耐久。', '高温食洗機とトマト・柑橘など酸味食材に対応。', '100% 半永久リサイクル可能。'],
      useCases: ['日々の温かい食事・スープ・酸味ソースには 304/316L ステンレス仕切り皿を推奨。', '小麦わら皿は純 PP #5 認証品を冷食限定にし傷がついたら廃棄。', '電子レンジ再加熱はホウケイ酸ガラス器を使う。'],
      safetyNotes: ['純 PP #5 認証のない竹・小麦わら・メラミン皿は絶対にレンジ加熱しないこと。', '樹脂成分を伏せた「100% 天然」「生分解性」表記に注意。', '304 (18/8) または 316 刻印と滑らかな縁仕上げを確認。'],
      faqs: [
        { q: '小麦わら子ども用皿はプラスチックフリーですか？', a: 'いいえ。小麦わら粉は充填材に過ぎず、PP #5 やメラミン樹脂で成形された複合プラスチックです。' },
        { q: 'なぜ EU は竹や小麦わら入り樹脂食器を規制するのですか？', a: '(EU) No 10/2011 で未認可の添加物にあたり、BfR/RASFF (2026.7922) で高温・酸条件下のメラミンおよびホルムアルデヒド溶出超過が確認されたためです。' },
        { q: 'ステンレス皿にトマトソースや柑橘を盛っても安全ですか？', a: '安全です。304/316L 食品級ステンレスは CoE CM/Res(2020)9（2024 年版 Ni ≤0.14 mg/kg、Cr(III) ≤1 mg/kg）を十分に満たします。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '植物繊維プラスチック複合材 vs. 304/316L ステンレス単材', threshold: 'EU SML: メラミン 2.5 mg/kg・ホルムアルデヒド 15 mg/kg | CoE 2024 Ni: 0.14 mg/kg', details: '複合材は熱・酸で樹脂劣化とマイクロプラスチックリスクあり；ステンレスは結合剤ゼロ。' },
        safetyStandard: { organization: '欧州委員会 / 独 BfR / EDQM / FDA', standard: 'Reg (EU) No 10/2011、RASFF 2026.7922 & CoE CM/Res(2020)9 (2024)', citation: '未認可植物繊維プラスチックの規制と食品接触ステンレス金属溶出上限を規定。' },
        applianceSpecs: { parameter: '子ども用食器の加熱・殺菌規程', guideline: '高温食洗機は 304/316L ステンレス、金属・複合皿はレンジ不可としガラスで温め直し。' },
      },
      relatedComparisons: ['melamine-vs-bamboo-fiber-dinnerware', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
      relatedItems: ['/tools/melamine-tableware-formaldehyde-modeler/', '/tools/stainless-steel-heavy-metal-leaching-modeler/', '/tools/product-recalls-scanner/'],
    },
    {
      slug: 'copper-water-bottle-vs-stainless-steel-water-bottle',
      category: 'container-material',
      item1: '無塗装・純銅ウォーターボトル (裸銅)',
      item2: '食品グレード 18/8 (304) ステンレスボトル (無塗装)',
      winner: 'item2',
      verdict:
        '冷水・炭酸水・レモン水・茶・温かい飲み物まで日常使いするなら、18/8 (304) ステンレスボトルが圧倒的に安全で万能です。米国 FDA 食品法典 (§ 4-101.14) は pH 6.0 未満の液体と裸銅の接触を禁止しています。レモン水 (pH 2–3) や酢・スポーツドリンクは銅イオンを急速に溶出させ、EPA 措置基準 (1.3 mg/L) や WHO 指針値 (2.0 mg/L) を大きく超え、吐き気・嘔吐・腹痛のリスクを高めます。',
      table: [
        { aspect: '酸性飲料 (レモン・柑橘・電解質)', item1Value: '危険 (pH < 6.0 禁止)：レモン水で有害なクエン酸銅が溶出', item2Value: '優秀：Cr₂O₃ 不動態皮膜が柑橘・お茶・コーヒーに耐える' },
        { aspect: 'EPA / WHO 銅基準値', item1Value: '超過の恐れ：EPA 1.3 mg/L、WHO 2.0 mg/L', item2Value: '極微量：銅リスクゼロ、Ni ≤0.14 mg/kg' },
        { aspect: '熱い飲み物と保温性', item1Value: '不良：即座に熱くなり酸化を加速', item2Value: '優秀：真空二重構造で 12–24 時間保冷・保温' },
        { aspect: '手入れ・緑青 (ろくしょう)', item1Value: '手間大：緑青が発生しレモン塩洗浄と完全すすぎが必要', item2Value: '容易：食洗機対応本体（パッキン確認）、錆びにくい' },
        { aspect: 'ハイリスク層', item1Value: '禁忌：ウィルソン病・肝疾患・妊婦・乳児は回避', item2Value: '広く安全：日常の標準選択' },
      ],
      item1Pros: ['中性冷水で一定時間静置時の穏やかな抗菌作用。', '常温の普通の水限定なら伝統的な風合い。', 'プラスチック内張りなしの単一リサイクル金属。'],
      item2Pros: ['レモン水・紅茶・コーヒー・炭酸水すべてに対応。', '真空断熱で結露せず熱くならない。', 'FDA § 4-101.11 および CoE CM/Res(2020)9 に適合。', '緑青の心配がなく日常洗浄が簡単。'],
      useCases: ['ジム・通勤・レモン水・熱い飲み物には 304/316 ステンレスを選ぶ。', '裸銅ボトルは常温の中性水道水／浄水のみに限定する。', '内側に青緑の緑青や強い金属苦味が出たら使用を中止する。'],
      safetyNotes: ['FDA § 4-101.14 により pH 6.0 未満の飲料と裸銅の接触は禁止。', 'レモン・リンゴ酢・コンブチャ・熱湯は絶対に入れないこと。', 'ウィルソン病や肝腎機能障害の方は銅製容器を避けること。'],
      faqs: [
        { q: 'なぜ銅ボトルにレモン水を入れてはいけないのですか？', a: 'レモン汁は pH 2.0–3.0 と強酸性で、裸銅を溶かしクエン酸銅として EPA (1.3 mg/L)・WHO (2.0 mg/L) を容易に超え、吐き気や嘔吐を引き起こします。' },
        { q: '普通の冷水を銅ボトルに一晩入れるのは安全ですか？', a: '鉛フリーで緑青のない純銅ボトルに中性冷水のみを入れる場合、健康な成人なら通常許容範囲内ですが、ステンレスなら誤使用リスクを完全に防げます。' },
        { q: '純銅と銅メッキ鋼の見分け方は？', a: '純銅は非磁性で重量感があり、経年で落ち着いた赤茶に変色し、ねじ山に銀色の剥がれが出ません。' },
      ],
      technicalSpecs: {
        materialThermal: { property: '無塗装裸銅 (pH ≥ 6.0 限定) vs. 不動態化 18/8 (304) ステンレス', threshold: 'EPA 銅: 1.3 mg/L | WHO: 2.0 mg/L | FDA 下限: pH < 6.0', details: '酸性液は裸銅を急速に酸化溶解します；304 ステンレスの Cr₂O₃ 皮膜が酸腐食を遮断します。' },
        safetyStandard: { organization: 'US FDA / US EPA / WHO / EDQM', standard: 'FDA 食品法典 § 4-101.14、EPA 1.3 mg/L、WHO 2.0 mg/L & CoE CM/Res(2020)9', citation: 'pH 6.0 未満の飲料に対する裸銅制限と飲料水中の銅濃度上限を規定。' },
        applianceSpecs: { parameter: '飲料ボトル安全使用プロトコル', guideline: '酸性・高温・炭酸飲料には 304/316 ステンレスを使用し、裸銅は中性常温水のみに限定。' },
      },
      relatedComparisons: ['borosilicate-glass-vs-stainless-steel-water-bottle', 'copper-vs-stainless-steel-cookware'],
      relatedItems: ['/tools/copper-cookware-toxicity-modeler/', '/tools/water-filter-efficiency-analyzer/', '/tools/stainless-steel-heavy-metal-leaching-modeler/'],
    },
  ],
};

const LOCALE_FILES = {
  en: 'src/data/comparisons.json',
  es: 'src/data/comparisons.es.json',
  pt: 'src/data/comparisons.pt.json',
  'zh-cn': 'src/data/comparisons.zh-cn.json',
  ja: 'src/data/comparisons.ja.json',
};

function run() {
  for (const [locale, relPath] of Object.entries(LOCALE_FILES)) {
    const fullPath = path.join(ROOT, relPath);
    const arr = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    const existing = new Set(arr.map((c) => c.slug));
    let added = 0;
    for (const item of DATA_BY_LOCALE[locale]) {
      if (!existing.has(item.slug)) {
        arr.push(item);
        existing.add(item.slug);
        added++;
      }
    }
    fs.writeFileSync(fullPath, JSON.stringify(arr, null, 2) + '\n', 'utf8');
    console.log(`[${locale}] ${relPath}: total=${arr.length} (added=${added})`);
  }

  const specsPath = path.join(ROOT, 'src/data/specs/compare.cjs');
  const existingSpecs = require(specsPath);
  const missingSpecs = DATA_BY_LOCALE.en.filter((c) => !existingSpecs[c.slug]);
  if (missingSpecs.length > 0) {
    let src = fs.readFileSync(specsPath, 'utf8');
    const eol = src.includes('\r\n') ? '\r\n' : '\n';
    const idx = src.lastIndexOf('};');
    if (idx === -1) throw new Error('Could not find closing }; in src/data/specs/compare.cjs');
    const additions = missingSpecs
      .map((c) => `  ${JSON.stringify(c.slug)}: ${JSON.stringify(c.technicalSpecs, null, 4).replace(/\n/g, eol + '  ')}`)
      .join(',' + eol);
    const before = src.slice(0, idx).replace(/\s*$/, '');
    const needsComma = !before.endsWith(',');
    src = before + (needsComma ? ',' : '') + eol + additions + eol + src.slice(idx);
    fs.writeFileSync(specsPath, src, 'utf8');
    console.log(`[specs] Added ${missingSpecs.length} entries to src/data/specs/compare.cjs`);
  } else {
    console.log('[specs] All 5 Wave 115 specs already in src/data/specs/compare.cjs');
  }
}

if (require.main === module) {
  run();
}

module.exports = { wave115Slugs };
