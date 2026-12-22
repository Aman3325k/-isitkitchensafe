#!/usr/bin/env node
'use strict';

/**
 * Wave 121 (TOOL-CONSUMER-148):
 * Adds 5 peer-reviewed & regulatory-grounded comparisons across all 5 languages
 * (313 -> 318 comparisons, +25 localized pages -> 13,052 total pages)
 * and appends canonical technicalSpecs to src/data/specs/compare.cjs.
 *
 * Idempotent: re-running replaces matching Wave 121 slugs cleanly without duplicates.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave121Slugs = [
  'phosphoric-acid-vs-citric-acid-dishwasher-descaling',
  '304-stainless-vs-aluminum-serving-utensils',
  'borosilicate-glass-vs-glazed-ceramic-baking-dish',
  'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
  'silicone-induction-mat-vs-bare-glass-cooktop',
];

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'phosphoric-acid-vs-citric-acid-dishwasher-descaling',
      category: 'appliance-safety',
      item1: 'Inhibited Phosphoric Acid Descaler (Commercial)',
      item2: 'Food-Grade Citric Acid Descaler (Home)',
      winner: 'depends',
      verdict:
        'Choose food-grade citric acid (FDA 21 CFR § 184.1033 GRAS) for residential dishwashers, light mineral haze, and low-ventilation kitchens: it chelates calcium carbonate cleanly with virtually zero volatile acid vapor and minimal seal wear. Reserve inhibited phosphoric acid strictly for heavy CaCO₃ scale inside commercial rack- or flight-conveyor warewashers with tank heaters OFF (50°C–55°C / 122°F–131°F), active mechanical exhaust, FKM/Viton pump seals, chemical splash PPE, and strict compliance with OSHA 29 CFR 1910.1000 Table Z-1 (1.0 mg/m³ 8-hr TWA) and NIOSH 3.0 mg/m³ 15-min STEL mist limits. Never mix acidic descalers with chlorine sanitizer or alkaline detergent, and always run a neutralizing clear-water flush before food-contact service.',
      table: [
        {
          aspect: 'Regulatory Classification & Exposure Limit',
          item1Value: 'OSHA 29 CFR 1910.1000 Table Z-1: 1.0 mg/m³ TWA · NIOSH 3.0 mg/m³ STEL · 1,000 mg/m³ IDLH',
          item2Value: 'FDA 21 CFR § 184.1033 GRAS direct food ingredient; non-volatile solid powder with no OSHA PEL',
        },
        {
          aspect: 'Limescale Removal Speed (Heavy CaCO₃)',
          item1Value: 'VERY FAST: Clears thick boiler/conveyor tank crust in 15–30 min at 50°C–55°C (122°F–131°F)',
          item2Value: 'MODERATE: Ideal for light cloudy film, spray arms & home stainless tubs in 30–60 min hot cycles',
        },
        {
          aspect: 'Aerosol Mist & Inhalation Risk',
          item1Value: 'HIGH if overheated (>60°C) or sheared through 30–45 PSI spray jets; exhaust hood mandatory',
          item2Value: 'VERY LOW: Non-volatile organic acid; minimal airborne irritation during normal home use',
        },
        {
          aspect: 'Pump Seal & Elastomer Compatibility',
          item1Value: 'Requires FKM (Viton) / EPDM chemical-grade seals; attacks standard NBR/nitrile over repeated cycles',
          item2Value: 'Gentle on EPDM, silicone, and common residential dishwasher gaskets when diluted properly',
        },
        {
          aspect: 'Stainless Steel & CO₂ Cavitation Risk',
          item1Value: 'Inhibited formulas protect 304/316L steel; rapid CO₂ fizz on thick scale can cavitate pump impellers',
          item2Value: 'Safe on 304/316L tubs and passivates iron oxide; gentle gas release avoids violent cavitation',
        },
      ],
      item1Pros: [
        'Rapidly dissolves dense carbonate and calcium phosphate scale that clogs commercial NSF/ANSI 3 spray nozzles.',
        'Inhibited commercial blends passivate austenitic 304/316L stainless surfaces when held at 50°C–55°C.',
        'Restores heating-element thermal transfer and cuts commercial energy waste from insulated scale layers.',
        'Well-defined statutory workplace monitoring benchmarks under OSHA Table Z-1 and NIOSH methods.',
      ],
      item2Pros: [
        'FDA GRAS (21 CFR § 184.1033) food-grade solid crystals dissolve easily without pungent vapor or mist.',
        'Eliminates heavy respiratory PPE requirements for residential stainless-tub dishwashers and glassware.',
        'Biodegradable chelating agent gentle on residential hoses, silicone seals, and household drains.',
        'Zero risk of phosphate nutrient loading in septic systems or sensitive municipal waterways.',
      ],
      useCases: [
        'Use food-grade citric acid (1–2 tbsp in an empty hot cycle with detergent cup empty) for monthly home dishwasher descaling.',
        'Use OEM-approved inhibited phosphoric acid ONLY in drained, heat-OFF (50°C–55°C) commercial conveyor tanks under active exhaust ventilation.',
        'Immediately perform two full potable-water rinse cycles and verify neutral pH (~6.5–8.0) on tank discharge before returning to service.',
      ],
      safetyNotes: [
        'NEVER mix phosphoric or citric acid descalers with chlorine bleach sanitizers or sodium hydroxide detergents—mixing generates toxic chlorine gas or violent exothermic splashes.',
        'Shut off tank heaters before circulating commercial acid: running 65°C–82°C wash/sanitize temperatures spikes airborne phosphoric mist past the 1.0 mg/m³ TWA.',
        'Heavy effervescent CO₂ release during sudden acid dosing starves booster pumps of liquid head, causing mechanical seal burn-out and cavitation pitting.',
      ],
      faqs: [
        {
          question: 'Can you use commercial phosphoric acid descaler in a home dishwasher?',
          answer: 'No. Residential kitchens lack commercial exhaust hoods, FKM chemical-grade pump seals, and dedicated floor drains. Food-grade citric acid removes household hard-water lime film safely without toxic acid mist or gasket damage.',
        },
        {
          question: 'What is the OSHA limit for phosphoric acid vapor during deliming?',
          answer: 'OSHA 29 CFR 1910.1000 Table Z-1 caps phosphoric acid (CAS 7664-38-2) at 1.0 mg/m³ as an 8-hour TWA. NIOSH sets a matching 1.0 mg/m³ REL, a 15-minute STEL of 3.0 mg/m³, and an IDLH of 1,000 mg/m³.',
        },
        {
          question: 'Why must commercial dishwasher tank heaters be turned off before descaling?',
          answer: 'Operating at standard 65°C–82°C wash or sanitize temperatures increases acid volatility and sprays fine respirable droplets through 30–45 PSI nozzles, raising inhalation hazards and accelerating corrosion. Keeping baths at 50°C–55°C cleans safely.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Inhibited Phosphoric Acid (H₃PO₄) vs. Food-Grade Citric Acid (C₆H₈O₇)',
          threshold: 'Safe Delime Bath: 50°C–55°C (122°F–131°F) | OSHA TWA: 1.0 mg/m³ | NIOSH STEL: 3.0 mg/m³',
          details: 'Heater-OFF temperature control suppresses mist volatility and limits CO₂ cavitation spikes; citric acid chelates light scale safely in residential stainless tubs.',
        },
        safetyStandard: {
          organization: 'OSHA / NIOSH / US FDA / NSF',
          standard: 'OSHA 29 CFR 1910.1000 Table Z-1, NIOSH REL/STEL, FDA 21 CFR § 184.1033 & NSF/ANSI 3',
          citation: 'Separates regulated commercial phosphoric acid deliming limits from GRAS citric acid descaling for residential appliances.',
        },
        applianceSpecs: {
          parameter: 'Safe Warewasher Deliming & Flush Protocol',
          guideline: 'Verify detergent/chlorine reservoirs disconnected, shut heaters OFF (≤55°C), run exhaust ventilation, then flush twice to neutral pH before dishware enters.',
        },
      },
      relatedComparisons: [
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
        'citric-acid-vs-vinegar-descaling',
      ],
      relatedItems: [
        '/tools/commercial-dishwasher-acidic-descaler-modeler/',
        '/tools/appliance-descaling-calculator/',
        '/tools/dishwasher-detergent-dosage-calculator/',
      ],
    },
    {
      slug: '304-stainless-vs-aluminum-serving-utensils',
      category: 'container-material',
      item1: '18/8 (304) Stainless Steel Serving Spoon',
      item2: 'Bare / Plated Aluminum Serving Spoon',
      winner: 'item1',
      verdict:
        'A verified 18/8 (304) or 18/10 (316) stainless steel serving spoon is clearly safer and more durable than bare or plated aluminum serving utensils. On August 7, 2026, Slovakia issued EU RASFF alert 2026.7016 after food-simulant testing found excessive aluminium AND nickel migration from Chinese-made serving spoons sold via Germany—triggering consumer recalls and sales bans. Council of Europe CM/Res(2020)9 and EDQM Technical Guide (2nd Edition, 2024) cap metal release at 5.0 mg/kg aluminium, 0.14 mg/kg nickel, 1.0 mg/kg chromium(III), and 0.55 mg/kg manganese. Bare aluminum oxide breaks down quickly in hot tomato, citrus, or salted sauces, whereas properly passivated 304 stainless steel resists acid pitting, high-heat dishwasher cycles, and metallic leaching.',
      table: [
        {
          aspect: 'EDQM 2nd Ed. (2024) / CoE Release Limit',
          item1Value: 'Passivated 304/316 meets Ni ≤0.14, Cr(III) ≤1.0 & Mn ≤0.55 mg/kg SRLs when certified',
          item2Value: 'Bare/poor alloys breach Al 5.0 mg/kg SRL rapidly in acidic foods (cf. RASFF 2026.7016)',
        },
        {
          aspect: 'Acidic Sauce & Citrus Reactivity',
          item1Value: 'EXCELLENT: Inert Cr₂O₃ passive film resists tomato, vinegar, chili & salted stews',
          item2Value: 'REACTIVE: pH < 4.5 strips native Al₂O₃ (~2–5 nm), accelerating Al³⁺ ion transfer',
        },
        {
          aspect: 'Nickel Sensitization & Recall History',
          item1Value: 'Verify 304/316 stamp; use nickel-free 18/0 (430) steel for severe nickel allergies',
          item2Value: 'Mixed/plated mystery alloys flagged in RASFF 2026.7016 for BOTH Al and Ni release',
        },
        {
          aspect: 'Dishwasher Alkaline Detergent Safety',
          item1Value: 'SAFE: Survives 180°F (82°C) commercial sanitize cycles & enzymatic pods cleanly',
          item2Value: 'UNSAFE: High-pH detergent etches aluminum into powdery gray chalk and pits surfaces',
        },
        {
          aspect: 'Mechanical Wear & Lifespan',
          item1Value: 'Decades of service; no peeling plating, bending, or chemical breakdown',
          item2Value: 'Soft metal dents and scratches easily; decorative plating flakes into hot food',
        },
      ],
      item1Pros: [
        'Self-healing chromium-oxide (Cr₂O₃) passive layer blocks heavy-metal leaching in hot, salty, and acidic dishes.',
        'Fully dishwasher-safe including NSF/ANSI 184 sanitize cycles without oxidation or dark residue.',
        'Single-piece forged 304/316L spoons eliminate welded rivets, hollow-handle water traps, and flaking chrome plating.',
        'Traceable grade stamping ("18/8", "18/10", or "304") helps verify compliance versus unmarked discount utensils.',
      ],
      item2Pros: [
        'Extremely lightweight for high-volume dry pantry scooping (flour, rice, dry beans, ice).',
        'Low upfront cost for strictly non-acidic, cold, short-contact dry serving tasks.',
        'Conducts cold quickly for serving ice cream or dry chilled garnishes when coated safely.',
      ],
      useCases: [
        'Use stamped, one-piece 18/8 (304) or 18/10 (316) stainless steel spoons for simmering tomato sauce, curry, soup, chili, and buffet hot-holding.',
        'Choose nickel-free 18/0 (430) stainless steel or solid hardwood utensils if someone in your household has documented systemic nickel allergy.',
        'Limit aluminum scoops exclusively to dry pantry staples (sugar, oats, coffee beans) and hand-wash gently.',
      ],
      safetyNotes: [
        'Never leave any metal serving spoon sitting continuously inside a simmering acidic pot or alkaline-brined crock for hours; remove after dishing.',
        'If an unmarked or plated metal spoon turns dark gray, feels chalky after washing, or flakes shiny specks, discard it—damaged plating exposes reactive base alloys.',
        'Note EFSA’s aluminium Tolerable Weekly Intake (TWI) is 1 mg/kg body weight per week across ALL dietary and cookware sources combined.',
      ],
      faqs: [
        {
          question: 'Why were serving spoons recalled under EU RASFF 2026.7016?',
          answer: 'On August 7, 2026, Slovakia reported EU RASFF 2026.7016 after lab migration testing found excessive aluminium and nickel leaching from Chinese-made serving spoons sold via Germany, prompting recalls and trade bans.',
        },
        {
          question: 'What metal release limits apply to stainless and aluminum utensils in Europe?',
          answer: 'Council of Europe CM/Res(2020)9 and the EDQM Technical Guide (2nd Edition, 2024) set Specific Release Limits of 5.0 mg/kg for aluminium, 0.14 mg/kg for nickel, 1.0 mg/kg for chromium(III), and 0.55 mg/kg for manganese.',
        },
        {
          question: 'Which serving spoon is safest if I have a nickel sensitivity?',
          answer: 'Choose certified nickel-free 18/0 (430) stainless steel, solid one-piece hardwood (maple, beech, cherry), or BfR XV platinum-cured silicone instead of 18/8 or 18/10 austenitic steel when cooking acidic tomato dishes.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Passivated 304 (18/8) Cr₂O₃ Stainless Steel vs. Bare/Plated Aluminum Alloy',
          threshold: 'EDQM 2024 SRLs: Al ≤5.0 mg/kg · Ni ≤0.14 mg/kg · Cr(III) ≤1.0 mg/kg · Mn ≤0.55 mg/kg',
          details: 'Hot acidic foods (pH < 4.5) and chlorides strip aluminum oxide rapidly; verified 304/316 steel maintains inertness across dishwasher sanitize cycles.',
        },
        safetyStandard: {
          organization: 'EDQM / Council of Europe / EU RASFF / EFSA',
          standard: 'EDQM 2nd Ed. (2024), CoE CM/Res(2020)9, EU RASFF 2026.7016 & EFSA Al TWI (1 mg/kg bw/wk)',
          citation: 'Benchmarks triple-contact metal release thresholds after Slovakia/Germany serving spoon recalls for aluminium and nickel migration.',
        },
        applianceSpecs: {
          parameter: 'Safe Serving Utensil Selection Protocol',
          guideline: 'Use stamped one-piece 304/316 stainless (or 18/0 for nickel allergy) for hot acidic food; restrict aluminum scoops strictly to dry cold pantry staples.',
        },
      },
      relatedComparisons: [
        'hard-anodized-vs-bare-aluminum-cookware',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
      ],
    },
    {
      slug: 'borosilicate-glass-vs-glazed-ceramic-baking-dish',
      category: 'container-material',
      item1: 'Type 3.3 Borosilicate Glass Baking Dish',
      item2: 'Glazed Ceramic / Earthenware Baking Dish',
      winner: 'item1',
      verdict:
        'For chemical inertness, zero heavy-metal glaze risk, and oven-to-table thermal shock resilience, a Type 3.3 borosilicate glass baking dish outperforms glazed ceramic or earthenware bakeware. On July 23, 2026, Germany filed EU RASFF alert 2026.6556 against a ceramic baking dish from Portugal (distributed via the Netherlands) for releasing arsenic, aluminium, and lead—proving even European-made glazes can fail under sustained 180°C–220°C acidic roasting. While EU Directive 84/500/EEC only harmonizes lead and cadmium caps (Category 3 cookware: 1.5 mg/L Pb, 0.1 mg/L Cd), arsenic and aluminium require Regulation (EC) 1935/2004 Article 3 safety action. Uncoated clear Type 3.3 borosilicate contains zero lead/cadmium/arsenic fluxes and resists ΔT ~150°C–160°C thermal shocks cleanly.',
      table: [
        {
          aspect: 'Heavy-Metal & Glaze Migration Risk',
          item1Value: 'NEAR-ZERO: Uncoated clear SiO₂/B₂O₃ matrix; no lead, cadmium, or arsenic glaze pigments',
          item2Value: 'GLAZE-DEPENDENT: Under-fired or unstabilized fluxes leached As, Al & Pb in RASFF 2026.6556',
        },
        {
          aspect: 'Regulatory Coverage (EU / US)',
          item1Value: 'Inert food-contact silicate glass compliant with FDA & Reg. (EC) 1935/2004 without glaze DoC risk',
          item2Value: 'EU 84/500/EEC caps Pb (1.5 mg/L) & Cd (0.1 mg/L) Cat. 3; As & Al lack harmonized ceramic caps',
        },
        {
          aspect: 'Thermal Shock Limit (ΔT)',
          item1Value: 'ISO 3585 Type 3.3: α = 3.3 × 10⁻⁶ K⁻¹, ΔT ~150°C–160°C (verify true borosilicate mark)',
          item2Value: 'MODERATE/LOW: Rapid temperature swings trigger hairline glaze crazing opening porous clay',
        },
        {
          aspect: 'Acidic Lasagna & Overnight Storage',
          item1Value: 'EXCELLENT: Bake, cool, refrigerate & reheat tomato/citrus dishes with zero leaching or stains',
          item2Value: 'CAUTION: Extended overnight acidic contact amplifies leaching in crazed or uncertified glazes',
        },
        {
          aspect: 'Heat Retention & Crust Browning',
          item1Value: 'Even visibility from bottom crust; drops ~25°F (14°C) baking temp for faster radiant edge browning',
          item2Value: 'Thick stoneware walls keep casseroles piping hot longer at the table when fully verified Pb/Cd-free',
        },
      ],
      item1Pros: [
        'Completely free of colored decorative ceramic fluxes, eliminating arsenic, lead, and cadmium glaze uncertainty.',
        'Transparent sides reveal browning progress and oil bubbling without opening the oven door.',
        'Non-porous surface never crazes, absorbs garlic/tomato odors, or exposes underlying clay to bacteria.',
        'Transitions seamlessly from refrigerator to preheated oven (allow normal brief equilibration) and dishwasher.',
      ],
      item2Pros: [
        'Higher thermal mass holds casseroles and gratins warmer on the dining table after leaving the oven.',
        'Opaque artisanal aesthetics double nicely as dry serving platters when certified lead- and cadmium-free.',
        'Slower conductive edge heating can prevent delicate custards and soufflés from over-browning on rims.',
      ],
      useCases: [
        'Use verified Type 3.3 borosilicate glass baking dishes (or uncoated 304 stainless roasting pans) for acidic tomato lasagnas, citrus fish bakes, and overnight fridge storage.',
        'Only bake in glazed ceramic dishes backed by written Declaration of Compliance (DoC) / ASTM C738 / Prop 65 testing and zero surface cracks or crazing.',
        'Never transfer any hot glass or ceramic dish directly onto a wet countertop, cold marble slab, or under a running faucet.',
      ],
      safetyNotes: [
        'Inspect ceramic baking dishes under bright light: fine spiderweb lines (crazing) mean thermal stress broke the glass seal, letting acidic juices pull clay contaminants into food.',
        'Confirm glass bakeware actually specifies "Borosilicate 3.3" (e.g., European Pyrex/Simax/Duran lines); standard tempered soda-lime glass shatters at much smaller ΔT swings (~40°C–60°C).',
        'Avoid broiler flames directly above either glass or ceramic dishes unless the manufacturer explicitly certifies broiler use—most rate dishes for bake mode only.',
      ],
      faqs: [
        {
          question: 'Why was a European ceramic baking dish flagged in EU RASFF 2026.6556?',
          answer: 'On July 23, 2026, Germany reported EU RASFF 2026.6556 for a Portuguese-made ceramic baking dish distributed via the Netherlands that released arsenic, aluminium, and lead during testing—showing kiln firing and glaze formulation matter more than country of origin.',
        },
        {
          question: 'Does EU ceramic directive 84/500/EEC regulate arsenic and aluminium in bakeware?',
          answer: 'No. Directive 84/500/EEC (amended by 2005/31/EC) only sets harmonized migration caps for lead and cadmium (Category 3 cookware: 1.5 mg/L Pb, 0.1 mg/L Cd). Arsenic and aluminium rely on broader Regulation (EC) No 1935/2004 Article 3 safety rules.',
        },
        {
          question: 'Is Type 3.3 borosilicate safer than regular tempered soda-lime glass for baking?',
          answer: 'Both are chemically inert without heavy-metal glazes, but ISO 3585 Type 3.3 borosilicate has roughly one-third the thermal expansion of soda-lime glass, making it dramatically more resistant to shattering from sudden oven temperature shifts.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'ISO 3585 Type 3.3 Borosilicate Glass vs. Glazed Ceramic/Earthenware',
          threshold: 'Type 3.3 ΔT: ~150°C–160°C | EU 84/500 Cat. 3: Pb 1.5 mg/L, Cd 0.1 mg/L',
          details: 'Uncoated borosilicate glass eliminates glaze crazing and flux migration; sustained 180°C–220°C acidic roasting intensifies metal diffusion from defective ceramic glazes.',
        },
        safetyStandard: {
          organization: 'ISO / European Commission / US FDA / EU RASFF',
          standard: 'ISO 3585, Dir. 84/500/EEC & 2005/31/EC, Reg. (EC) 1935/2004 Art. 3, RASFF 2026.6556 & FDA CPG 7117.06/07',
          citation: 'Contrasts inert silicate baking glass against multi-metal ceramic bakeware migration risks documented in July 2026.',
        },
        applianceSpecs: {
          parameter: 'Safe Oven Roasting & Storage Rule',
          guideline: 'Bake acidic dishes in uncoated Type 3.3 borosilicate or DoC-certified uncrazed ceramic; cool on dry wood trivets and retire crazed stoneware from hot food.',
        },
      },
      relatedComparisons: [
        'ceramic-vs-glass-bakeware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/thermal-shock-simulator/',
        '/tools/cookware-oven-temp-lookup/',
      ],
    },
    {
      slug: 'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
      category: 'cooking-method',
      item1: 'Heavy-Gauge 304 Stainless Steel Grill Tray',
      item2: 'Disposable Aluminum BBQ Plate / Grill Pan',
      winner: 'item1',
      verdict:
        'A reusable heavy-gauge 304 stainless steel grill tray is the decisive winner over thin disposable aluminum BBQ plates. On May 4, 2026, Belgium triggered EU RASFF alert 2026.3907 after barbecue plates originating in China and sold across Austria, Finland, France, Germany, and the Netherlands breached food-contact aluminium release limits. Under high grilling heat (200°C–260°C+), salted lemon marinades, vinegar glazes, and tomato BBQ sauces strip bare aluminum’s thin native oxide film, accelerating dietary Al³⁺ uptake against EFSA’s strict 1 mg/kg body weight/week TWI and EDQM 2024’s 5.0 mg/kg SRL. Perforated 304 stainless grill baskets resist acid pitting, eliminate warping drips, and wash cleanly for years.',
      table: [
        {
          aspect: 'Aluminium Migration & Alert Risk',
          item1Value: 'NONE: 304 (18/8) stainless steel contains zero bulk aluminum food-contact layer',
          item2Value: 'ELEVATED: Thin bare trays flagged in RASFF 2026.3907 across 5 EU states (>5.0 mg/kg SRL)',
        },
        {
          aspect: 'Marinade Acid & Salt Tolerance',
          item1Value: 'EXCELLENT: Resists lemon juice, vinegar, soy sauce, wine & brines at grilling heat',
          item2Value: 'POOR: Organic acids + NaCl trigger rapid aluminum pitting and chelation into food',
        },
        {
          aspect: 'High-Heat Warp & Grease Fire Risk',
          item1Value: 'RIGID: Heavy-gauge tray holds shape at 260°C+ without collapsing over open burners',
          item2Value: 'FLEXIBLE: Buckles easily when loaded, spilling hot grease directly onto flames/coals',
        },
        {
          aspect: 'Cleanability & Cost Over Time',
          item1Value: 'Dishwasher-safe; one tray replaces hundreds of single-use landfill foil pans',
          item2Value: 'Single-use waste; food sticks tightly and burned corners tear into grilled meat',
        },
        {
          aspect: 'PAH / Flare-Up Drip Control',
          item1Value: 'Fine-perforated rimmed steel catches drippings or channels smoke evenly without tearing',
          item2Value: 'Shallow stamped foil pools boiling fat that ignites if punctured or tilted',
        },
      ],
      item1Pros: [
        'Zero dietary aluminum contribution even with prolonged lemon, vinegar, or BBQ-sauce contact.',
        'Rigid welded frame lifts cleanly with tongs without spilling scorching grease onto gas burners.',
        'Withstands indirect and direct charcoal/gas heat up to 500°C+ without melting or flaking.',
        'Saves money and single-use aluminum mining waste over decades of seasonal grilling.',
      ],
      item2Pros: [
        'Ultra-lightweight and stackable for occasional dry, cold transport or non-acidic catering display.',
        'Zero post-event scrubbing needed when strictly used offline to hold pre-cooked room-temp breads.',
      ],
      useCases: [
        'Use a perforated 304 stainless steel grill basket/tray for marinated chicken, citrus fish, salted vegetables, and sticky tomato BBQ glazes.',
        'Reserve disposable foil trays strictly for catching grease BELOW the grate (no food contact) or transporting cool, dry, low-acid baked goods.',
        'If using foil trays for cooking in an emergency, line the bottom fully with PFAS-free parchment paper below 220°C (away from open flames) to block acid contact.',
      ],
      safetyNotes: [
        'EFSA sets a Tolerable Weekly Intake (TWI) of 1 mg Al/kg body weight/week—a 20 kg child hits the entire weekly cap from just 20 mg of cumulative dietary aluminium.',
        'Never expose bare aluminum foil pans directly to open charcoal flames or roaring grill flare-ups; localized temperatures exceed 660°C and warp/melt thin foil.',
        'Clean stainless grill trays promptly with warm soapy water or a stainless scrubber—avoid chlorine bleach so the Cr₂O₃ passive layer stays pit-free.',
      ],
      faqs: [
        {
          question: 'Why were disposable BBQ plates flagged in EU RASFF 2026.3907?',
          answer: 'On May 4, 2026, Belgium reported EU RASFF 2026.3907 covering Chinese-made barbecue plates sold across Austria, Finland, France, Germany, and the Netherlands that migrated excessive aluminium exceeding European release expectations.',
        },
        {
          question: 'Does marinating meat in lemon juice or BBQ sauce increase aluminum leaching?',
          answer: 'Yes. High heat combined with organic acids (citric, acetic, tomato) and chloride salts dissolves aluminum’s protective native oxide film, dramatically increasing aluminum ion transfer into grilled fish, meat, and vegetables.',
        },
        {
          question: 'Is 304 stainless steel safe for indirect and direct grill cooking?',
          answer: 'Yes. Heavy-gauge 304 (18/8) stainless steel tolerates grill temperatures easily, resists acidic marinades without flaking or transferring aluminum, and cleans in the dishwasher without warping.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Heavy-Gauge 304 Stainless Steel Tray vs. Thin Bare Aluminum Foil Pan',
          threshold: 'EDQM 2024 Al SRL: ≤5.0 mg/kg | EFSA TWI: 1 mg/kg bw/wk | Al Melt: ~660°C',
          details: 'Acidic marinades and NaCl strip thin aluminum oxide rapidly at 200°C–260°C grilling temperatures; stainless 304 remains inert and rigid.',
        },
        safetyStandard: {
          organization: 'EDQM / CoE / EFSA / EU RASFF',
          standard: 'EU RASFF 2026.3907, EDQM 2nd Ed. (2024) CM/Res(2020)9 & EFSA Al TWI (2008)',
          citation: 'Documented multi-country European aluminum migration alert across disposable barbecue trays.',
        },
        applianceSpecs: {
          parameter: 'Acid-Safe Outdoor Grilling Protocol',
          guideline: 'Grill acidic/marinated proteins on perforated 304 stainless trays; use foil pans only below grates as non-food drip catchers.',
        },
      },
      relatedComparisons: [
        'butcher-paper-vs-aluminum-foil-smoking-meat',
        'aluminum-foil-vs-glass-baking-dish-acidic-foods',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
      ],
    },
    {
      slug: 'silicone-induction-mat-vs-bare-glass-cooktop',
      category: 'appliance-safety',
      item1: 'Fiberglass-Core Silicone Induction Mat',
      item2: 'Bare Glass-Ceramic Induction Cooktop',
      winner: 'depends',
      verdict:
        'A fiberglass-core platinum silicone induction mat works ONLY for low-to-medium wet simmering (boiling water, soups, gentle sauces) below 450°F–480°F (230°C–250°C) on verified magnetic induction zones—never on radiant electric glass stoves, never under empty pans, and never during searing or Power Boost mode. Because silicone and fiberglass are non-magnetic, induction fields pass straight through; however, trapped heat from dry/high-heat pans rapidly scorches silicone onto the glass and creates sensor lag against OEM thermal limiters. For searing, cast-iron preheating, wok cooking, or preserving manufacturer warranties, cook directly on the bare SCHOTT CERAN / EuroKera glass-ceramic cooktop and simply lift (never slide) clean dry pots.',
      table: [
        {
          aspect: 'Max Continuous Operating Temperature',
          item1Value: 'LIMITED: ~230°C–250°C (450°F–480°F); scorches or melts into glass above threshold',
          item2Value: 'HIGH: Glass-ceramic tolerates ~700°C thermal gradients; safe for high-heat searing & cast iron',
        },
        {
          aspect: 'Radiant / Halogen Glass Stove Safety',
          item1Value: 'FIRE HAZARD: STRICTLY UNSAFE on glowing coil/radiant ceramic glass—induction only',
          item2Value: 'UNIVERSAL: Engineered for both induction coils and glowing radiant electric elements',
        },
        {
          aspect: 'Anti-Scratch & Slip Protection',
          item1Value: 'EXCELLENT: Cushions rough cast-iron bottoms & catches splatters during low simmering',
          item2Value: 'VULNERABLE: Salt grains, sand-cast grit, or dragged pots leave permanent Griffith scratches',
        },
        {
          aspect: 'Pan Thermal Sensor & Boost Accuracy',
          item1Value: 'INSULATING LAG: Delays underside thermistor cutoffs; can trigger error codes or overheat',
          item2Value: 'OPTIMAL: Direct pan-to-glass contact lets OEM temperature sensors react accurately',
        },
        {
          aspect: 'OEM Appliance Warranty Impact',
          item1Value: 'Check manual: several brands explicitly void warranties when third-party mats sit under pots',
          item2Value: '100% COMPLIANT with all induction range manufacturers and UL 858 testing',
        },
      ],
      item1Pros: [
        'Non-magnetic silicone + fiberglass core transmits magnetic induction energy without blocking heating of wet pots.',
        'Protects expensive glass-ceramic tops from scratches caused by unenameled cast iron or salt-grit sliding.',
        'Anti-slip surface stabilizes lightweight stainless saucepans while whisking soups and sauces.',
        'Dishwasher-safe spill barrier peels off cleanly after messy low-temperature tomato or milk simmers.',
      ],
      item2Pros: [
        'Required for safe high-heat searing, stir-frying, frying oil, cast-iron preheating, and Power Boost modes.',
        'Zero risk of silicone thermal degradation, off-gassing fumes, or fused plastic cleanup on glass.',
        'Preserves accurate cooktop thermal-limiter feedback and complies with every OEM warranty manual.',
        'Zero consumable layer between ferromagnetic base and coil for fastest boil response.',
      ],
      useCases: [
        'Use a thin translucent/fiberglass-core platinum silicone mat ONLY on induction zones for wet simmering, boiling pasta, or oatmeal at low-medium settings (≤230°C / 450°F).',
        'Remove the mat completely before preheating empty pans, searing steaks, deep-frying, pressure cooking, or engaging Boost.',
        'Always cook on bare glass-ceramic if your stove is radiant electric (glowing red coils) rather than magnetic induction.',
      ],
      safetyNotes: [
        'WARNING: Placing a silicone mat on a conventional smooth-top radiant electric stove (which glows red underneath) ignites or melts the silicone immediately—perform the magnet check and confirm "Induction" before ever using one.',
        'Never leave an empty pot on a silicone mat: induction heats bare steel past 260°C–300°C in seconds, fusing scorched silicone permanently into glass-ceramic.',
        'Check your cooktop user manual: brands including Bosch, Miele, and GE warn against placing mats or foil sheets between cookware and glass sensors.',
      ],
      faqs: [
        {
          question: 'Do silicone induction mats block magnetic heat transfer?',
          answer: 'No. Both food-grade silicone and internal fiberglass mesh cores are non-magnetic and electrically insulating, so alternating magnetic fields pass straight through to heat your ferromagnetic pan. However, the mat thermally insulates the pan base from the cooktop’s overheat sensor.',
        },
        {
          question: 'Can you use a silicone protector mat on a regular glass-top electric stove?',
          answer: 'Never. Regular smooth-top radiant electric stoves generate intense infrared heat (500°C+) directly through the glass surface. A silicone induction mat will char, emit smoke, melt onto the glass, or catch fire immediately on a radiant coil.',
        },
        {
          question: 'Why did my silicone induction mat turn brown or melt under a pan?',
          answer: 'Even wet simmering keeps the pan bottom near 100°C, but empty preheating, shallow dry roasting, Boost mode, or high-heat searing pushes pan steel past 250°C–300°C (480°F–570°F), rapidly degrading silicone polymers beyond their safe limit.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Silicone + Fiberglass Core Induction Mat vs. Bare Glass-Ceramic (SCHOTT/EuroKera)',
          threshold: 'Mat Max: ~230°C–250°C (450°F–480°F) | Bare Glass Thermal Gradient: ~700°C',
          details: 'Non-magnetic silicone permits induction coupling for wet cooking yet creates thermistor sensor lag and melts rapidly under empty or searing pans.',
        },
        safetyStandard: {
          organization: 'UL / IEC / Cooktop OEMs',
          standard: 'UL 858, IEC 60335-2-6 & Manufacturer Glass-Ceramic Operating Manuals',
          citation: 'Highlights strict induction-only compatibility, thermal-sensor feedback limits, and prohibitions on radiant electric glass.',
        },
        applianceSpecs: {
          parameter: 'Safe Induction Glass Protection Protocol',
          guideline: 'Use mats solely for low-medium wet induction cooking (≤230°C); lift (never slide) dry clean pots on bare glass for searing, Boost, or warranty compliance.',
        },
      },
      relatedComparisons: [
        'induction-adapter-plate-vs-induction-ready-cookware',
        'cast-iron-vs-stainless-steel-glass-cooktop',
      ],
      relatedItems: [
        '/tools/induction-cooktop-delamination-modeler/',
        '/tools/induction-cookware-compatibility-checker/',
        '/tools/glass-cooktop-fracture-simulator/',
      ],
    },
  ],

  es: [
    {
      slug: 'phosphoric-acid-vs-citric-acid-dishwasher-descaling',
      category: 'appliance-safety',
      item1: 'Descalcificador de Ácido Fosfórico Inhibido (Comercial)',
      item2: 'Ácido Cítrico de Grado Alimentario (Hogar)',
      winner: 'depends',
      verdict:
        'Elige ácido cítrico de grado alimentario (FDA 21 CFR § 184.1033 GRAS) para lavavajillas domésticos, velos calcáreos ligeros y cocinas sin extracción industrial: quelata el carbonato cálcico con vapores prácticamente nulos y mínimo desgaste de juntas. Reserva el ácido fosfórico inhibido únicamente para sarro severo de CaCO₃ en lavavajillas comerciales de cinta o arrastre con calentadores APAGADOS (50°C–55°C), extracción mecánica activa, juntas FKM/Viton, EPI químico y cumplimiento estricto de OSHA 29 CFR 1910.1000 Tabla Z-1 (1,0 mg/m³ TWA de 8 h) y NIOSH STEL de 3,0 mg/m³ (15 min). Jamás mezcles descalcificadores ácidos con lejía ni detergente alcalino.',
      table: [
        {
          aspect: 'Clasificación Regulatoria y Límite de Exposición',
          item1Value: 'OSHA 29 CFR 1910.1000 Tabla Z-1: 1,0 mg/m³ TWA · NIOSH 3,0 mg/m³ STEL · 1.000 mg/m³ IDLH',
          item2Value: 'FDA 21 CFR § 184.1033 GRAS para alimentos; sólido no volátil sin PEL de OSHA',
        },
        {
          aspect: 'Velocidad frente a Sarro Grueso (CaCO₃)',
          item1Value: 'MUY RÁPIDA: Disuelve costras comerciales en 15–30 min a 50°C–55°C',
          item2Value: 'MODERADA: Ideal para cal ligera, brazos aspersores y cubas de acero en 30–60 min',
        },
        {
          aspect: 'Niebla Ácida y Riesgo por Inhalación',
          item1Value: 'ALTO si supera 60°C o se pulveriza a 30–45 PSI; requiere campana extractora',
          item2Value: 'MUY BAJO: Ácido orgánico no volátil con irritación mínima en uso doméstico',
        },
        {
          aspect: 'Compatibilidad con Juntas y Bombas',
          item1Value: 'Exige juntas FKM (Viton)/EPDM; degrada nitrilo (NBR) con uso repetido',
          item2Value: 'Suave con EPDM, silicona y juntas domésticas cuando se diluye correctamente',
        },
        {
          aspect: 'Acero Inoxidable y Cavitación por CO₂',
          item1Value: 'Fórmulas inhibidas protegen acero 304/316L; CO₂ súbito puede cavitar bombas',
          item2Value: 'Seguro en 304/316L y pasiva óxido férrico; burbujeo suave sin cavitación violenta',
        },
      ],
      item1Pros: [
        'Disuelve rápidamente incrustaciones densas de carbonato y fosfato cálcico que obstruyen boquillas NSF/ANSI 3.',
        'Las mezclas comerciales inhibidas protegen acero 304/316L operando a 50°C–55°C.',
        'Restaura la transferencia térmica de resistencias y reduce el consumo energético.',
        'Cuenta con límites ocupacionales claros bajo OSHA Tabla Z-1 y NIOSH.',
      ],
      item2Pros: [
        'Cristales FDA GRAS (21 CFR § 184.1033) sin vapores pungentes ni nieblas ácidas.',
        'Evita EPI respiratorio pesado en lavavajillas domésticos de acero inoxidable.',
        'Quelante biodegradable suave con mangueras, juntas de silicona y desagües.',
        'Cero carga de fosfatos en fosas sépticas o cuencas municipales sensibles.',
      ],
      useCases: [
        'Usa ácido cítrico alimentario (1–2 cucharadas en ciclo caliente vacío) una vez al mes en casa.',
        'Usa ácido fosfórico inhibido SOLO en tanques comerciales drenados, sin calefacción (50°C–55°C) y bajo extracción activa.',
        'Realiza dos enjuagues completos con agua potable y verifica pH neutro (~6,5–8,0) antes de lavar vajilla.',
      ],
      safetyNotes: [
        'NUNCA mezcles ácido fosfórico o cítrico con lejía/cloro ni sosa cáustica: libera gas cloro tóxico o salpicaduras exotérmicas.',
        'Apaga las resistencias antes de recircular ácido comercial: a 65°C–82°C la niebla ácida supera fácilmente el límite TWA de 1,0 mg/m³.',
        'La liberación brusca de CO₂ sobre sarro grueso cavita impulsores y quema sellos mecánicos de bomba.',
      ],
      faqs: [
        {
          question: '¿Puedo usar descalcificador comercial de ácido fosfórico en casa?',
          answer: 'No. Las cocinas domésticas carecen de campanas de extracción industrial y juntas FKM resistentes a químicos. El ácido cítrico alimentario elimina la cal doméstica con seguridad.',
        },
        {
          question: '¿Cuál es el límite OSHA para la niebla de ácido fosfórico?',
          answer: 'OSHA 29 CFR 1910.1000 Tabla Z-1 fija 1,0 mg/m³ TWA (8 h). NIOSH establece REL de 1,0 mg/m³, STEL de 3,0 mg/m³ (15 min) e IDLH de 1.000 mg/m³.',
        },
        {
          question: '¿Por qué hay que apagar las resistencias antes de descalcificar?',
          answer: 'A 65°C–82°C aumenta la volatilidad ácida y las boquillas de 30–45 PSI atomizan gotas respirables. Mantener 50°C–55°C descalcifica de forma segura.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Ácido Fosfórico Inhibido (H₃PO₄) vs. Ácido Cítrico Alimentario (C₆H₈O₇)',
          threshold: 'Baño seguro: 50°C–55°C | OSHA TWA: 1,0 mg/m³ | NIOSH STEL: 3,0 mg/m³',
          details: 'El control sin calefacción suprime nieblas y cavitación por CO₂; el cítrico quelata cal ligera con seguridad doméstica.',
        },
        safetyStandard: {
          organization: 'OSHA / NIOSH / US FDA / NSF',
          standard: 'OSHA 29 CFR 1910.1000 Tabla Z-1, NIOSH REL/STEL, FDA 21 CFR § 184.1033 y NSF/ANSI 3',
          citation: 'Diferencia límites industriales de ácido fosfórico frente al ácido cítrico GRAS doméstico.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Descalcificación y Enjuague',
          guideline: 'Desconecta cloro/detergente, apaga resistencias (≤55°C), activa extracción y enjuaga dos veces hasta pH neutro.',
        },
      },
      relatedComparisons: [
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
        'citric-acid-vs-vinegar-descaling',
      ],
      relatedItems: [
        '/tools/commercial-dishwasher-acidic-descaler-modeler/',
        '/tools/appliance-descaling-calculator/',
        '/tools/dishwasher-detergent-dosage-calculator/',
      ],
    },
    {
      slug: '304-stainless-vs-aluminum-serving-utensils',
      category: 'container-material',
      item1: 'Cuchara de Servir de Acero Inoxidable 18/8 (304)',
      item2: 'Cuchara de Servir de Aluminio Desnudo o Chapado',
      winner: 'item1',
      verdict:
        'Una cuchara certificada de acero inoxidable 18/8 (304) o 18/10 (316) es claramente más segura y duradera que el aluminio desnudo o chapado. El 7 de agosto de 2026, Eslovaquia emitió la alerta EU RASFF 2026.7016 tras detectar migración excesiva de aluminio Y níquel en cucharas de servir chinas distribuidas vía Alemania, provocando retiradas y prohibiciones de venta. La Guía Técnica EDQM (2.ª ed., 2024) y CM/Res(2020)9 fijan límites específicos de 5,0 mg/kg (Al), 0,14 mg/kg (Ni), 1,0 mg/kg (Cr III) y 0,55 mg/kg (Mn). El acero 304 pasivado resiste tomate, cítricos y ciclos de lavavajillas a 82°C.',
      table: [
        {
          aspect: 'Límite de Liberación EDQM (2024) / CoE',
          item1Value: 'Acero 304/316 certificado cumple Ni ≤0,14, Cr(III) ≤1,0 y Mn ≤0,55 mg/kg',
          item2Value: 'Aleaciones pobres superan Al 5,0 mg/kg rápidamente en ácidos (RASFF 2026.7016)',
        },
        {
          aspect: 'Reactividad con Tomate, Cítricos y Sal',
          item1Value: 'EXCELENTE: La capa pasiva de Cr₂O₃ resiste pH ácido y guisos salados',
          item2Value: 'REACTIVO: pH < 4,5 disuelve la fina capa Al₂O₃ acelerando migración de Al³⁺',
        },
        {
          aspect: 'Sensibilización al Níquel y Alertas',
          item1Value: 'Busca sello 304/316; usa 18/0 (430) sin níquel en alergias severas',
          item2Value: 'Aleaciones/chapados sin control fallaron en RASFF 2026.7016 por Al y Ni',
        },
        {
          aspect: 'Lavavajillas y Detergente Alcalino',
          item1Value: 'SEGURO: Resiste ciclos sanitizantes de 82°C y pastillas enzimáticas',
          item2Value: 'NO APTO: El pH alto corroe aluminio dejando polvillo gris y picaduras',
        },
        {
          aspect: 'Durabilidad y Desgaste Mecánico',
          item1Value: 'Décadas de uso sin descascarillado ni deformación',
          item2Value: 'Metal blando que se raya; el recubrimiento puede desprenderse en comida',
        },
      ],
      item1Pros: [
        'La película autorreparable de óxido de cromo (Cr₂O₃) bloquea la migración metálica en salsas ácidas.',
        'Totalmente apta para lavavajillas y ciclos sanitizantes NSF/ANSI 184.',
        'Fabricación de una pieza sin remaches ni chapados que se pelen con el tiempo.',
        'El grabado "18/8", "18/10" o "304" facilita verificar la aleación frente a piezas anónimas.',
      ],
      item2Pros: [
        'Muy ligera para dosificar ingredientes secos y fríos de despensa (harina, arroz, hielo).',
        'Bajo coste inicial en tareas secas, frías y de contacto breve.',
        'Transmite rápido el frío para servir alimentos secos refrigerados si está recubierta.',
      ],
      useCases: [
        'Usa cucharas de una pieza 18/8 (304) o 18/10 (316) para salsas de tomate, sopas, currys y bufés calientes.',
        'Si tienes alergia al níquel, elige acero 18/0 (430) o madera maciza sin barniz tóxico.',
        'Reserva los cucharones de aluminio exclusivamente para secos fríos y lávalos siempre a mano.',
      ],
      safetyNotes: [
        'No dejes ninguna cuchara metálica sumergida durante horas en ollas hirviendo ácidas o saladas.',
        'Desecha cucharas anónimas que se oscurezcan, se vuelvan tizosas o pierdan el brillo del chapado.',
        'Recuerda que la IST (TWI) de la EFSA para aluminio es 1 mg/kg de peso corporal/semana sumando todas las fuentes.',
      ],
      faqs: [
        {
          question: '¿Por qué se retiraron cucharas de servir en EU RASFF 2026.7016?',
          answer: 'El 7 de agosto de 2026, Eslovaquia notificó RASFF 2026.7016 por migración excesiva de aluminio y níquel en cucharas fabricadas en China distribuidas vía Alemania.',
        },
        {
          question: '¿Qué límites metálicos rigen en Europa para utensilios?',
          answer: 'CoE CM/Res(2020)9 y EDQM (2.ª ed., 2024) fijan 5,0 mg/kg para aluminio, 0,14 mg/kg para níquel, 1,0 mg/kg para cromo(III) y 0,55 mg/kg para manganeso.',
        },
        {
          question: '¿Qué cuchara es más segura para alergia al níquel?',
          answer: 'Acero inoxidable 18/0 (430) libre de níquel, madera dura maciza o silicona curada con platino BfR XV.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Acero Inoxidable 304 (18/8) Pasivado vs. Aluminio Desnudo/Chapado',
          threshold: 'SRL EDQM 2024: Al ≤5,0 · Ni ≤0,14 · Cr(III) ≤1,0 · Mn ≤0,55 mg/kg',
          details: 'El calor ácido (pH < 4,5) disuelve la capa nativa de aluminio; el acero 304/316 mantiene inercia química.',
        },
        safetyStandard: {
          organization: 'EDQM / Consejo de Europa / EU RASFF / EFSA',
          standard: 'EDQM 2.ª ed. (2024), CoE CM/Res(2020)9, RASFF 2026.7016 y TWI EFSA (1 mg Al/kg/semana)',
          citation: 'Establece límites de liberación tras retiradas europeas por aluminio y níquel en cucharas.',
        },
        applianceSpecs: {
          parameter: 'Regla de Selección de Utensilios de Servir',
          guideline: 'Usa acero 304/316 (o 18/0 si hay alergia al níquel) en comida caliente ácida; aluminio solo para secos fríos.',
        },
      },
      relatedComparisons: [
        'hard-anodized-vs-bare-aluminum-cookware',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
      ],
    },
    {
      slug: 'borosilicate-glass-vs-glazed-ceramic-baking-dish',
      category: 'container-material',
      item1: 'Fuente de Horno de Vidrio Borosilicato Tipo 3.3',
      item2: 'Fuente de Horno de Cerámica o Loza Esmaltada',
      winner: 'item1',
      verdict:
        'Por inercia química, ausencia de esmaltes con metales pesados y resistencia al choque térmico, el vidrio borosilicato Tipo 3.3 supera a la cerámica esmaltada. El 23 de julio de 2026, Alemania emitió la alerta EU RASFF 2026.6556 por una fuente de cerámica de Portugal (vía Países Bajos) que liberaba arsénico, aluminio y plomo. Aunque la Directiva 84/500/EEC solo armoniza plomo (1,5 mg/L) y cadmio (0,1 mg/L) en categoría 3, el arsénico y el aluminio se controlan bajo el Reglamento (CE) 1935/2004 art. 3. El borosilicato 3.3 sin esmalte evita fundentes tóxicos y soporta ΔT ~150°C–160°C.',
      table: [
        {
          aspect: 'Riesgo de Migración de Esmaltes y Metales',
          item1Value: 'CASI NULO: Matriz SiO₂/B₂O₃ transparente sin pigmentos ni fundentes de Pb/Cd/As',
          item2Value: 'DEPENDIENTE DEL ESMALTE: Cocción deficiente liberó As, Al y Pb en RASFF 2026.6556',
        },
        {
          aspect: 'Cobertura Regulatoria (UE / EE. UU.)',
          item1Value: 'Silicato inerte conforme a FDA y Reg. (CE) 1935/2004 sin riesgo de esmalte',
          item2Value: 'Dir. 84/500 limita Pb (1,5 mg/L) y Cd (0,1 mg/L); As y Al sin tope armonizado',
        },
        {
          aspect: 'Choque Térmico Máximo (ΔT)',
          item1Value: 'ISO 3585 Tipo 3.3: α = 3,3 × 10⁻⁶ K⁻¹, ΔT ~150°C–160°C',
          item2Value: 'MODERADO/BAJO: Cambios bruscos crean microgrietas (crazing) en el esmalte',
        },
        {
          aspect: 'Lasaña Ácida y Guardado Nocturno',
          item1Value: 'EXCELENTE: Hornear, enfriar, refrigerar y recalentar sin manchas ni lixiviación',
          item2Value: 'PRECAUCIÓN: El frío prolongado con tomate potencia migración si hay grietas',
        },
        {
          aspect: 'Retención Térmica y Visibilidad',
          item1Value: 'Permite ver el dorado del fondo; suele bajarse ~14°C (25°F) en horno',
          item2Value: 'Retiene calor más tiempo en la mesa si está certificada libre de Pb/Cd',
        },
      ],
      item1Pros: [
        'Libre por completo de esmaltes decorativos y dudas sobre arsénico, plomo o cadmio.',
        'Transparencia lateral para controlar la cocción sin abrir el horno.',
        'No poroso: nunca se cuartea ni absorbe olores de tomate o ajo.',
        'Apto para nevera, horno y lavavajillas evitando choques extremos con agua fría.',
      ],
      item2Pros: [
        'Mayor inercia térmica para mantener gratinados calientes al servir.',
        'Estética opaca elegante para presentación seca si cuenta con certificado libre de Pb/Cd.',
        'Calentamiento lateral gradual que ayuda en flanes o postres delicados.',
      ],
      useCases: [
        'Usa borosilicato Tipo 3.3 (o acero 304 sin recubrimiento) para lasañas de tomate, cítricos y guardado nocturno.',
        'Hornea en cerámica esmaltada solo con Declaración de Conformidad (DoC) vigente y sin craquelado.',
        'Nunca apoyes fuentes calientes sobre encimeras mojadas, mármol frío ni bajo el grifo.',
      ],
      safetyNotes: [
        'Revisa la cerámica bajo luz intensa: finas líneas tipo telaraña indican craquelado y filtración hacia la arcilla.',
        'Confirma la marca "Borosilicate 3.3"; el vidrio soda-cal templado tolera choques mucho menores (~40°C–60°C).',
        'Evita el gratinador/broiler directo salvo aprobación expresa del fabricante.',
      ],
      faqs: [
        {
          question: '¿Qué pasó en la alerta europea RASFF 2026.6556?',
          answer: 'El 23 de julio de 2026, Alemania notificó que una fuente de cerámica fabricada en Portugal (vía Países Bajos) liberó arsénico, aluminio y plomo durante pruebas de contacto alimentario.',
        },
        {
          question: '¿La Directiva 84/500/EEC fija límites de arsénico y aluminio?',
          answer: 'No. Solo armoniza plomo y cadmio (categoría 3: 1,5 mg/L Pb y 0,1 mg/L Cd). Arsénico y aluminio se evalúan bajo el artículo 3 del Reglamento (CE) 1935/2004.',
        },
        {
          question: '¿Es más seguro el borosilicato 3.3 que el vidrio soda-cal?',
          answer: 'Ambos carecen de esmaltes con metales pesados, pero el borosilicato Tipo 3.3 se dilata unas tres veces menos, reduciendo drásticamente el riesgo de estallido térmico.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Vidrio Borosilicato ISO 3585 Tipo 3.3 vs. Cerámica/Loza Esmaltada',
          threshold: 'ΔT Tipo 3.3: ~150°C–160°C | Dir. 84/500 Cat. 3: Pb 1,5 mg/L, Cd 0,1 mg/L',
          details: 'El vidrio sin recubrimiento elimina grietas de esmalte y migración de fundentes bajo horneado ácido a 180°C–220°C.',
        },
        safetyStandard: {
          organization: 'ISO / Comisión Europea / US FDA / EU RASFF',
          standard: 'ISO 3585, Dir. 84/500/EEC, 2005/31/EC, Reg. (CE) 1935/2004 art. 3, RASFF 2026.6556 y FDA CPG 7117.06/07',
          citation: 'Contrasta borosilicato inerte frente a riesgos multimetal en cerámica esmaltada documentados en julio de 2026.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Horneado Ácido',
          guideline: 'Hornea recetas ácidas en borosilicato 3.3 o cerámica sin grietas certificada; enfría sobre salvamanteles seco de madera.',
        },
      },
      relatedComparisons: [
        'ceramic-vs-glass-bakeware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/thermal-shock-simulator/',
        '/tools/cookware-oven-temp-lookup/',
      ],
    },
    {
      slug: 'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
      category: 'cooking-method',
      item1: 'Bandeja de Parrilla de Acero Inoxidable 304',
      item2: 'Plato/Bandeja Desechable de Aluminio para Barbacoa',
      winner: 'item1',
      verdict:
        'Una bandeja reutilizable de acero inoxidable 304 de calibre grueso supera rotundamente a las bandejas desechables de aluminio para barbacoa. El 4 de mayo de 2026, Bélgica emitió la alerta EU RASFF 2026.3907 por platos/bandejas de barbacoa chinos vendidos en Austria, Finlandia, Francia, Alemania y Países Bajos que excedieron la migración de aluminio. Bajo calor de parrilla (200°C–260°C+), marinados salados, limón, vinagre y salsa BBQ eliminan el óxido nativo del aluminio y elevan la carga frente a la TWI de la EFSA (1 mg/kg peso/semana).',
      table: [
        {
          aspect: 'Migración de Aluminio y Alertas',
          item1Value: 'NULA: El acero 304 (18/8) no tiene aluminio en contacto con alimentos',
          item2Value: 'ELEVADA: Señalada en RASFF 2026.3907 en 5 países europeos (>5,0 mg/kg SRL)',
        },
        {
          aspect: 'Resistencia a Marinados Ácidos y Sal',
          item1Value: 'EXCELENTE: Resiste limón, vinagre, soja y adobos salados a alta temperatura',
          item2Value: 'BAJA: Ácidos orgánicos + NaCl provocan picaduras y liberación rápida de Al³⁺',
        },
        {
          aspect: 'Deformación y Riesgo de Llamaradas',
          item1Value: 'RÍGIDA: Mantiene forma a más de 260°C sin volcar grasa al fuego',
          item2Value: 'BLANDA: Se dobla fácilmente y derrama grasa caliente sobre brasas o quemadores',
        },
        {
          aspect: 'Limpieza y Coste a Largo Plazo',
          item1Value: 'Apta para lavavajillas; sustituye cientos de bandejas desechables',
          item2Value: 'Residuo de un solo uso; la comida se pega y las esquinas se rasgan',
        },
        {
          aspect: 'Control de Grasa y Humo (PAH)',
          item1Value: 'Borde elevado y perforación fina que drenan sin romperse',
          item2Value: 'Acumula grasa hirviendo que se inflama si se perfora o inclina',
        },
      ],
      item1Pros: [
        'Cero aporte de aluminio dietético incluso con limón, vinagre o salsa BBQ.',
        'Marco rígido que se levanta con pinzas sin derramar grasa hirviendo.',
        'Soporta calor directo e indirecto por encima de 500°C sin derretirse.',
        'Reduce costes y residuos de aluminio de un solo uso durante años.',
      ],
      item2Pros: [
        'Ultraligera y apilable para transporte ocasional en frío de alimentos secos.',
        'Sin fregado cuando solo recoge grasa debajo de la rejilla sin tocar comida.',
      ],
      useCases: [
        'Usa bandeja perforada de acero 304 para pollo marinado, pescado con limón, verduras saladas y glaseados ácidos.',
        'Limita bandejas desechables a recoger grasa BAJO la parrilla o transportar panes fríos y secos.',
        'En caso de urgencia, forra la base con papel de hornear libre de PFAS (<220°C y lejos de llama directa).',
      ],
      safetyNotes: [
        'La TWI de la EFSA es 1 mg Al/kg/semana: un niño de 20 kg alcanza todo su tope semanal con solo 20 mg.',
        'No expongas bandejas finas de aluminio a llamas abiertas (>660°C funde el metal).',
        'Evita lejía al lavar el acero 304 para preservar la capa pasiva Cr₂O₃.',
      ],
      faqs: [
        {
          question: '¿Por qué se alertaron platos de barbacoa en EU RASFF 2026.3907?',
          answer: 'El 4 de mayo de 2026, Bélgica notificó que bandejas chinas distribuidas en AT, FI, FR, DE y NL migraban aluminio en exceso.',
        },
        {
          question: '¿El limón o la salsa BBQ aumentan la migración de aluminio?',
          answer: 'Sí. El calor junto con ácidos cítrico/acético/tomate y sal disuelve la película protectora de óxido y libera iones de aluminio en el alimento.',
        },
        {
          question: '¿El acero 304 es seguro en parrilla de gas o carbón?',
          answer: 'Sí. Soporta altas temperaturas sin deformarse ni liberar aluminio y es totalmente apto para lavavajillas.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Bandeja de Acero 304 vs. Plato Desechable de Aluminio',
          threshold: 'SRL Al EDQM 2024: ≤5,0 mg/kg | TWI EFSA: 1 mg/kg/sem | Fusión Al: ~660°C',
          details: 'Marinados ácidos y sal destruyen el óxido nativo del aluminio a 200°C–260°C; el acero 304 permanece inerte.',
        },
        safetyStandard: {
          organization: 'EDQM / CoE / EFSA / EU RASFF',
          standard: 'EU RASFF 2026.3907, EDQM 2.ª ed. (2024) CM/Res(2020)9 y EFSA TWI (2008)',
          citation: 'Alerta europea multinacional por exceso de aluminio en bandejas de barbacoa.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro para Parrilla',
          guideline: 'Cocina marinados ácidos en acero 304 perforado; usa aluminio solo como bandeja inferior antigrasa sin contacto alimentario.',
        },
      },
      relatedComparisons: [
        'butcher-paper-vs-aluminum-foil-smoking-meat',
        'aluminum-foil-vs-glass-baking-dish-acidic-foods',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
      ],
    },
    {
      slug: 'silicone-induction-mat-vs-bare-glass-cooktop',
      category: 'appliance-safety',
      item1: 'Tapete de Silicona con Núcleo de Fibra de Vidrio',
      item2: 'Placa de Inducción de Vitrocerámica Desnuda',
      winner: 'depends',
      verdict:
        'Un tapete de silicona platino con fibra de vidrio funciona SOLO para cocciones húmedas a fuego bajo-medio (hervir agua, sopas, salsas suaves) por debajo de 230°C–250°C en zonas de inducción magnética — jamás en vitrocerámicas radiantes, jamás con ollas vacías y jamás al sellar o usar modo Boost. Aunque el campo magnético atraviesa la silicona, el calor atrapado derrite el polímero sobre el vidrio y desfasa el sensor térmico. Para sellar, precalentar hierro fundido o conservar la garantía oficial, cocina directamente sobre la placa desnuda levantando (sin arrastrar) las ollas limpias.',
      table: [
        {
          aspect: 'Temperatura Máxima Continua',
          item1Value: 'LIMITADA: ~230°C–250°C; se quema o funde sobre el vidrio si se excede',
          item2Value: 'ALTA: La vitrocerámica tolera gradientes ~700°C para sellado y hierro fundido',
        },
        {
          aspect: 'Seguridad en Vitrocerámica Radiante',
          item1Value: 'PELIGRO DE INCENDIO: TOTALMENTE INSEGURO en resistencia roja radiante',
          item2Value: 'UNIVERSAL: Diseñada tanto para inducción como para cocinas radiantes',
        },
        {
          aspect: 'Protección contra Rayones y Deslizamiento',
          item1Value: 'EXCELENTE: Amortigua bases rugosas de hierro y contiene salpicaduras',
          item2Value: 'VULNERABLE: Sal, arenilla o arrastre generan rayones permanentes',
        },
        {
          aspect: 'Precisión del Sensor Térmico y Boost',
          item1Value: 'RETARDO AISLANTE: Puede provocar errores o sobrecalentamiento oculto',
          item2Value: 'ÓPTIMA: Contacto directo para lectura precisa de los termistores',
        },
        {
          aspect: 'Impacto en la Garantía del Fabricante',
          item1Value: 'Revisa el manual: varias marcas anulan la garantía con tapetes bajo ollas',
          item2Value: '100% CONFORME con UL 858 y manuales oficiales de inducción',
        },
      ],
      item1Pros: [
        'La silicona y la fibra de vidrio no son magnéticas y permiten el acoplamiento de inducción.',
        'Evita rayones costosos por bases ásperas de hierro fundido o granos de sal.',
        'Superficie antideslizante que estabiliza cacerolas ligeras al remover sopas.',
        'Apto para lavavajillas tras salpicaduras de salsa a fuego suave.',
      ],
      item2Pros: [
        'Imprescindible para sellado fuerte, frituras, precalentado en seco y modo Boost.',
        'Cero riesgo de degradación de silicona, humo o plástico fundido en el cristal.',
        'Mantiene intacta la respuesta de los sensores térmicos y la garantía oficial.',
        'Transferencia directa sin capas intermedias para ebullición rápida.',
      ],
      useCases: [
        'Usa tapete fino de silicona solo en inducción para hervir pasta, caldos o avena a fuego bajo-medio (≤230°C).',
        'Retíralo antes de precalentar sartenes vacías, sellar carne, freír o activar Boost.',
        'Usa siempre el vidrio desnudo si la cocina es eléctrica radiante (halógena/brillante).',
      ],
      safetyNotes: [
        'ADVERTENCIA: En una placa eléctrica radiante que se pone roja, el tapete se funde o incendia de inmediato.',
        'Nunca apoyes una olla vacía sobre el tapete: supera 260°C–300°C en segundos y funde la silicona al vidrio.',
        'Marcas como Bosch, Miele o GE desaconsejan láminas entre la olla y los sensores de temperatura.',
      ],
      faqs: [
        {
          question: '¿Los tapetes de silicona bloquean la inducción magnética?',
          answer: 'No. Silicona y fibra de vidrio no son magnéticas, así que el campo atraviesa el tapete. Sin embargo, sí retardan la lectura del sensor térmico bajo el cristal.',
        },
        {
          question: '¿Puedo usar tapete de silicona en vitrocerámica eléctrica normal?',
          answer: 'Jamás. Las resistencias radiantes alcanzan 500°C+ directamente sobre el vidrio y quemarán, derretirán o incendiarán la silicona.',
        },
        {
          question: '¿Por qué se puso marrón o se derritió mi tapete de inducción?',
          answer: 'Precalentar sartenes vacías, usar modo Boost o sellar supera los 250°C–300°C y degrada la silicona más allá de su límite térmico.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Tapete de Silicona + Fibra de Vidrio vs. Vitrocerámica Desnuda',
          threshold: 'Límite tapete: ~230°C–250°C | Gradiente vidrio: ~700°C',
          details: 'Transmite inducción en cocción húmeda pero aísla el termistor y se funde con ollas vacías o a fuego alto.',
        },
        safetyStandard: {
          organization: 'UL / IEC / Fabricantes OEM',
          standard: 'UL 858, IEC 60335-2-6 y manuales de vitrocerámica',
          citation: 'Uso exclusivo en inducción a baja-media temperatura y prohibición absoluta en radiantes.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Protección en Inducción',
          guideline: 'Usa tapete solo en hervores suaves (≤230°C); levanta sin arrastrar las ollas limpias al sellar o usar Boost.',
        },
      },
      relatedComparisons: [
        'induction-adapter-plate-vs-induction-ready-cookware',
        'cast-iron-vs-stainless-steel-glass-cooktop',
      ],
      relatedItems: [
        '/tools/induction-cooktop-delamination-modeler/',
        '/tools/induction-cookware-compatibility-checker/',
        '/tools/glass-cooktop-fracture-simulator/',
      ],
    },
  ],

  pt: [
    {
      slug: 'phosphoric-acid-vs-citric-acid-dishwasher-descaling',
      category: 'appliance-safety',
      item1: 'Descalcificante de Ácido Fosfórico Inibido (Comercial)',
      item2: 'Ácido Cítrico de Grau Alimentício (Doméstico)',
      winner: 'depends',
      verdict:
        'Escolha ácido cítrico alimentício (FDA 21 CFR § 184.1033 GRAS) para lava-louças residenciais, incrustação leve e cozinhas sem exaustão industrial: ele quelata carbonato de cálcio praticamente sem névoa ácida e com mínimo desgaste de vedações. Reserve o ácido fosfórico inibido exclusivamente para crostas pesadas de CaCO₃ em lava-louças comerciais com aquecedores DESLIGADOS (50°C–55°C), exaustão mecânica ativa, vedações FKM/Viton, EPI químico e cumprimento da OSHA 29 CFR 1910.1000 Tabela Z-1 (1,0 mg/m³ TWA de 8 h) e NIOSH STEL de 3,0 mg/m³ (15 min). Nunca misture ácidos com cloro ou detergente alcalino.',
      table: [
        {
          aspect: 'Classificação Regulatória e Limite Ocupacional',
          item1Value: 'OSHA 29 CFR 1910.1000 Tabela Z-1: 1,0 mg/m³ TWA · NIOSH 3,0 mg/m³ STEL · 1.000 mg/m³ IDLH',
          item2Value: 'FDA 21 CFR § 184.1033 GRAS alimentício; sólido não volátil sem PEL da OSHA',
        },
        {
          aspect: 'Velocidade contra Crosta Pesada (CaCO₃)',
          item1Value: 'MUITO RÁPIDA: Remove incrustação densa comercial em 15–30 min a 50°C–55°C',
          item2Value: 'MODERADA: Ótima para filme leve, braços aspersores e cubas domésticas em 30–60 min',
        },
        {
          aspect: 'Névoa Ácida e Risco de Inalação',
          item1Value: 'ALTO acima de 60°C ou em bicos de 30–45 PSI; exige coifa/exaustor',
          item2Value: 'MUITO BAIXO: Ácido orgânico não volátil com irritação mínima em casa',
        },
        {
          aspect: 'Compatibilidade com Vedações e Bombas',
          item1Value: 'Exige vedações FKM (Viton)/EPDM; ataca borracha nitrílica (NBR)',
          item2Value: 'Suave em EPDM, silicone e borrachas residenciais quando bem diluído',
        },
        {
          aspect: 'Aço Inox e Cavitação por CO₂',
          item1Value: 'Inibidores protegem inox 304/316L; CO₂ intenso pode cavitar bombas',
          item2Value: 'Seguro em 304/316L; efervescência suave evita cavitação violenta',
        },
      ],
      item1Pros: [
        'Remove rapidamente crostas densas de carbonato e fosfato que entopem bicos NSF/ANSI 3.',
        'Fórmulas comerciais inibidas preservam o inox 304/316L operando entre 50°C e 55°C.',
        'Recupera a troca térmica das resistências e reduz consumo elétrico.',
        'Possui limites legais objetivos sob OSHA Tabela Z-1 e NIOSH.',
      ],
      item2Pros: [
        'Cristais FDA GRAS (21 CFR § 184.1033) sem vapores fortes ou névoa irritante.',
        'Dispensa respiradores industriais em lava-louças domésticas de aço inox.',
        'Quelante biodegradável seguro para mangueiras, silicone e encanamentos.',
        'Sem carga de fosfato em fossas sépticas ou mananciais.',
      ],
      useCases: [
        'Use ácido cítrico alimentício (1–2 colheres de sopa em ciclo quente vazio) mensalmente em casa.',
        'Use ácido fosfórico inibido SOMENTE em tanques comerciais drenados, sem aquecimento (50°C–55°C) e com exaustão ligada.',
        'Faça dois enxágues completos com água potável e confira pH neutro (~6,5–8,0) antes de voltar a lavar louças.',
      ],
      safetyNotes: [
        'NUNCA misture ácidos com água sanitária/cloro ou soda cáustica: gera gás cloro tóxico e respingos exotérmicos.',
        'Desligue o aquecimento antes de circular ácido comercial: em 65°C–82°C a névoa ultrapassa o TWA de 1,0 mg/m³.',
        'A liberação súbita de CO₂ em crosta grossa cavita rotores e queima selos mecânicos da bomba.',
      ],
      faqs: [
        {
          question: 'Posso usar descalcificante comercial de ácido fosfórico em casa?',
          answer: 'Não. Cozinhas residenciais não têm exaustão industrial nem vedações FKM. Use ácido cítrico alimentício para remover calcário com segurança.',
        },
        {
          question: 'Qual é o limite da OSHA para névoa de ácido fosfórico?',
          answer: 'A OSHA 29 CFR 1910.1000 Tabela Z-1 define 1,0 mg/m³ TWA (8 h). A NIOSH define REL de 1,0 mg/m³, STEL de 3,0 mg/m³ (15 min) e IDLH de 1.000 mg/m³.',
        },
        {
          question: 'Por que desligar os aquecedores antes de descalcificar?',
          answer: 'Temperaturas de 65°C–82°C elevam a volatilidade ácida e os jatos de 30–45 PSI geram gotículas respiráveis. Manter 50°C–55°C evita riscos.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Ácido Fosfórico Inibido (H₃PO₄) vs. Ácido Cítrico Alimentício (C₆H₈O₇)',
          threshold: 'Banho seguro: 50°C–55°C | OSHA TWA: 1,0 mg/m³ | NIOSH STEL: 3,0 mg/m³',
          details: 'Desligar aquecedores reduz névoa e cavitação por CO₂; o cítrico remove depósitos leves em casa com segurança.',
        },
        safetyStandard: {
          organization: 'OSHA / NIOSH / US FDA / NSF',
          standard: 'OSHA 29 CFR 1910.1000 Tabela Z-1, NIOSH REL/STEL, FDA 21 CFR § 184.1033 e NSF/ANSI 3',
          citation: 'Separa limites ocupacionais comerciais do ácido cítrico GRAS residencial.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro de Descalcificação e Enxágue',
          guideline: 'Desconecte cloro/detergente, desligue aquecedores (≤55°C), ligue exaustão e enxágue duas vezes até pH neutro.',
        },
      },
      relatedComparisons: [
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
        'citric-acid-vs-vinegar-descaling',
      ],
      relatedItems: [
        '/tools/commercial-dishwasher-acidic-descaler-modeler/',
        '/tools/appliance-descaling-calculator/',
        '/tools/dishwasher-detergent-dosage-calculator/',
      ],
    },
    {
      slug: '304-stainless-vs-aluminum-serving-utensils',
      category: 'container-material',
      item1: 'Colher de Servir de Aço Inox 18/8 (304)',
      item2: 'Colher de Servir de Alumínio Puro ou Folheado',
      winner: 'item1',
      verdict:
        'Uma colher certificada de aço inoxidável 18/8 (304) ou 18/10 (316) é claramente mais segura e durável que alumínio puro ou folheado. Em 7 de agosto de 2026, a Eslováquia notificou o alerta EU RASFF 2026.7016 após testes detectarem migração excessiva de alumínio E níquel em colheres de servir chinesas vendidas via Alemanha, gerando recalls e proibições. O guia EDQM (2.ª ed., 2024) e a CM/Res(2020)9 limitam Al a 5,0 mg/kg, Ni a 0,14 mg/kg, Cr(III) a 1,0 mg/kg e Mn a 0,55 mg/kg. O inox 304 passivado resiste a molhos ácidos e ciclos de lava-louças a 82°C.',
      table: [
        {
          aspect: 'Limite EDQM (2024) / CoE',
          item1Value: 'Inox 304/316 certificado atende Ni ≤0,14, Cr(III) ≤1,0 e Mn ≤0,55 mg/kg',
          item2Value: 'Ligas ruins violam Al 5,0 mg/kg em alimentos ácidos (RASFF 2026.7016)',
        },
        {
          aspect: 'Reatividade com Tomate, Cítricos e Sal',
          item1Value: 'EXCELENTE: Camada passiva de Cr₂O₃ resiste a pH baixo e cozidos salgados',
          item2Value: 'REATIVO: pH < 4,5 remove a fina película Al₂O₃ e libera íons Al³⁺',
        },
        {
          aspect: 'Alergia ao Níquel e Recalls',
          item1Value: 'Confira marcação 304/316; prefira inox 18/0 (430) se houver alergia ao níquel',
          item2Value: 'Ligas/banhos sem controle foram flagrados no RASFF 2026.7016 por Al e Ni',
        },
        {
          aspect: 'Lava-Louças e Detergente Alcalino',
          item1Value: 'SEGURO: Suporta ciclos sanitizantes de 82°C sem corrosão',
          item2Value: 'NÃO RECOMENDADO: pH alto corrói alumínio criando resíduo cinza',
        },
        {
          aspect: 'Vida Útil e Resistência',
          item1Value: 'Décadas de uso sem descascar ou entortar',
          item2Value: 'Metal macio que risca fácil; banhos metálicos soltam lascas no prato',
        },
      ],
      item1Pros: [
        'Camada autorreparadora de Cr₂O₃ bloqueia lixiviação metálica em molhos quentes e ácidos.',
        'Totalmente própria para lava-louças e sanitização NSF/ANSI 184.',
        'Peça única sem rebites nem revestimentos que descascam.',
        'Gravação "18/8", "18/10" ou "304" facilita conferir procedência.',
      ],
      item2Pros: [
        'Muito leve para ingredientes secos e frios da despensa (farinha, grãos, gelo).',
        'Custo inicial baixo para uso seco e rápido.',
        'Resfria rapidamente ao servir sobremesas frias secas se revestida.',
      ],
      useCases: [
        'Use colheres inteiriças de inox 18/8 (304) ou 18/10 (316) em molho de tomate, sopas, ensopados e bufês.',
        'Em caso de alergia ao níquel, opte por inox 18/0 (430) ou madeira maciça.',
        'Restrinja conchas de alumínio a itens secos frios com lavagem manual.',
      ],
      safetyNotes: [
        'Não deixe colheres metálicas mergulhadas por horas em panelas ácidas fervendo.',
        'Descarte utensílios sem marcação que escureçam, soltem pó cinza ou descasquem.',
        'A TWI da EFSA para alumínio é 1 mg/kg de peso corporal/semana somando todas as fontes.',
      ],
      faqs: [
        {
          question: 'Por que houve recall de colheres no EU RASFF 2026.7016?',
          answer: 'Em 7 de agosto de 2026, a Eslováquia reportou excesso de alumínio e níquel em colheres de servir chinesas vendidas via Alemanha.',
        },
        {
          question: 'Quais são os limites europeus de liberação metálica?',
          answer: 'CM/Res(2020)9 e EDQM (2.ª ed., 2024) estabelecem 5,0 mg/kg (Al), 0,14 mg/kg (Ni), 1,0 mg/kg (Cr III) e 0,55 mg/kg (Mn).',
        },
        {
          question: 'Qual colher é melhor para quem tem alergia ao níquel?',
          answer: 'Inox 18/0 (430) sem níquel, madeira dura maciça ou silicone curado com platina BfR XV.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Aço Inox 304 (18/8) Passivado vs. Alumínio Puro/Folheado',
          threshold: 'SRL EDQM 2024: Al ≤5,0 · Ni ≤0,14 · Cr(III) ≤1,0 · Mn ≤0,55 mg/kg',
          details: 'Ácidos quentes (pH < 4,5) dissolvem óxido de alumínio; inox 304/316 mantém estabilidade química.',
        },
        safetyStandard: {
          organization: 'EDQM / Conselho da Europa / EU RASFF / EFSA',
          standard: 'EDQM 2.ª ed. (2024), CoE CM/Res(2020)9, RASFF 2026.7016 e TWI EFSA (1 mg Al/kg/sem)',
          citation: 'Referência de segurança após recalls europeus de colheres com alumínio e níquel.',
        },
        applianceSpecs: {
          parameter: 'Regra Segura para Utensílios de Servir',
          guideline: 'Use inox 304/316 (ou 18/0 para alergia ao níquel) em pratos quentes ácidos; alumínio apenas para secos frios.',
        },
      },
      relatedComparisons: [
        'hard-anodized-vs-bare-aluminum-cookware',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
      ],
    },
    {
      slug: 'borosilicate-glass-vs-glazed-ceramic-baking-dish',
      category: 'container-material',
      item1: 'Assadeira de Vidro Borossilicato Tipo 3.3',
      item2: 'Assadeira de Cerâmica ou Faiança Esmaltada',
      winner: 'item1',
      verdict:
        'Para inércia química, risco zero de esmaltes com metais pesados e resistência ao choque térmico, o vidro borossilicato Tipo 3.3 supera a cerâmica esmaltada. Em 23 de julho de 2026, a Alemanha emitiu o alerta EU RASFF 2026.6556 sobre uma assadeira cerâmica de Portugal (via Países Baixos) liberando arsênio, alumínio e chumbo. A Diretiva 84/500/EEC harmoniza apenas Pb (1,5 mg/L) e Cd (0,1 mg/L) na categoria 3, enquanto As e Al dependem do Reg. (CE) 1935/2004 art. 3. O borossilicato 3.3 sem esmalte suporta ΔT ~150°C–160°C.',
      table: [
        {
          aspect: 'Risco de Migração de Esmalte e Metais',
          item1Value: 'QUASE ZERO: Matriz SiO₂/B₂O₃ sem pigmentos nem fundentes de Pb/Cd/As',
          item2Value: 'DEPENDE DO ESMALTE: Falha de queima liberou As, Al e Pb no RASFF 2026.6556',
        },
        {
          aspect: 'Cobertura Legal (UE / EUA)',
          item1Value: 'Silicato inerte compatível com FDA e Reg. (CE) 1935/2004',
          item2Value: 'Dir. 84/500 limita Pb (1,5 mg/L) e Cd (0,1 mg/L); As e Al sem teto único',
        },
        {
          aspect: 'Choque Térmico Máximo (ΔT)',
          item1Value: 'ISO 3585 Tipo 3.3: α = 3,3 × 10⁻⁶ K⁻¹, ΔT ~150°C–160°C',
          item2Value: 'MODERADO/BAIXO: Variação brusca gera microfissuras (craquelamento) no esmalte',
        },
        {
          aspect: 'Lasanha Ácida e Armazenamento',
          item1Value: 'EXCELENTE: Assar, esfriar, refrigerar e reaquecer sem lixiviação nem manchas',
          item2Value: 'CUIDADO: Pernoite ácido agrava migração em esmaltes fissurados',
        },
        {
          aspect: 'Retenção de Calor e Visibilidade',
          item1Value: 'Permite ver o dourado por baixo; reduza ~14°C (25°F) no forno',
          item2Value: 'Conserva calor por mais tempo à mesa se certificada livre de Pb/Cd',
        },
      ],
      item1Pros: [
        'Totalmente livre de esmaltes decorativos e incertezas quanto a arsênio, chumbo e cádmio.',
        'Laterais transparentes permitem acompanhar o ponto sem abrir o forno.',
        'Superfície não porosa que nunca craquela nem absorve odores.',
        'Vai da geladeira ao forno e lava-louças evitando choque extremo com água fria.',
      ],
      item2Pros: [
        'Maior massa térmica mantém gratinados quentes por mais tempo ao servir.',
        'Estética opaca elegante quando certificada livre de chumbo e cádmio.',
        'Aquecimento gradual nas bordas ajuda em receitas delicadas.',
      ],
      useCases: [
        'Use borossilicato Tipo 3.3 (ou inox 304) para lasanhas, peixes cítricos e pernoite na geladeira.',
        'Asse em cerâmica esmaltada somente com Declaração de Conformidade (DoC) e sem craquelamento.',
        'Nunca coloque assadeiras quentes sobre bancadas molhadas, mármore gelado ou água fria.',
      ],
      safetyNotes: [
        'Examine a cerâmica contra a luz: teias finas (craquelamento) expõem a argila a molhos ácidos.',
        'Verifique a marcação "Borosilicate 3.3"; vidro soda-cal comum quebra em ΔT bem menor (~40°C–60°C).',
        'Evite grill/broiler direto sem autorização expressa do fabricante.',
      ],
      faqs: [
        {
          question: 'O que motivou o alerta europeu RASFF 2026.6556?',
          answer: 'Em 23 de julho de 2026, a Alemanha apontou que uma assadeira de cerâmica de Portugal (via Países Baixos) liberou arsênio, alumínio e chumbo.',
        },
        {
          question: 'A Diretiva 84/500/EEC cobre arsênio e alumínio em assadeiras?',
          answer: 'Não. Ela fixa apenas chumbo e cádmio (categoria 3: 1,5 mg/L Pb e 0,1 mg/L Cd). As e Al exigem ação pelo artigo 3 do Reg. (CE) 1935/2004.',
        },
        {
          question: 'Borossilicato 3.3 é mais seguro que vidro temperado comum?',
          answer: 'Ambos não têm esmaltes tóxicos, mas o borossilicato 3.3 dilata cerca de três vezes menos, resistindo muito melhor ao choque térmico.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Vidro Borossilicato ISO 3585 Tipo 3.3 vs. Cerâmica Esmaltada',
          threshold: 'ΔT Tipo 3.3: ~150°C–160°C | Dir. 84/500 Cat. 3: Pb 1,5 mg/L, Cd 0,1 mg/L',
          details: 'Vidro sem esmalte elimina craquelamento e difusão de metais pesados em assados ácidos a 180°C–220°C.',
        },
        safetyStandard: {
          organization: 'ISO / Comissão Europeia / US FDA / EU RASFF',
          standard: 'ISO 3585, Dir. 84/500/EEC, 2005/31/EC, Reg. (CE) 1935/2004 art. 3, RASFF 2026.6556 e FDA CPG 7117.06/07',
          citation: 'Compara vidro silicato inerte frente ao alerta multimetal de julho de 2026 em assadeiras cerâmicas.',
        },
        applianceSpecs: {
          parameter: 'Regra Segura para Assados Ácidos',
          guideline: 'Prefira borossilicato 3.3 ou cerâmica sem fissuras certificada; esfrie sobre apoio seco de madeira.',
        },
      },
      relatedComparisons: [
        'ceramic-vs-glass-bakeware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/thermal-shock-simulator/',
        '/tools/cookware-oven-temp-lookup/',
      ],
    },
    {
      slug: 'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
      category: 'cooking-method',
      item1: 'Bandeja de Churrasqueira em Aço Inox 304',
      item2: 'Bandeja Descartável de Alumínio para Churrasco',
      winner: 'item1',
      verdict:
        'Uma bandeja reutilizável de aço inox 304 de espessura reforçada supera claramente as bandejas descartáveis de alumínio para churrasco. Em 4 de maio de 2026, a Bélgica lançou o alerta EU RASFF 2026.3907 por pratos/bandejas chineses vendidos em AT, FI, FR, DE e NL com excesso de migração de alumínio. No calor da brasa (200°C–260°C+), marinadas com limão, vinagre, molho BBQ e sal removem a fina camada de óxido e aumentam o alumínio frente à TWI da EFSA (1 mg/kg/semana).',
      table: [
        {
          aspect: 'Migração de Alumínio e Alertas',
          item1Value: 'ZERO: O inox 304 (18/8) não possui alumínio em contato com o alimento',
          item2Value: 'ELEVADA: Flagada no RASFF 2026.3907 em 5 países da UE (>5,0 mg/kg SRL)',
        },
        {
          aspect: 'Resistência a Marinadas Ácidas e Sal',
          item1Value: 'EXCELENTE: Suporta limão, vinagre, shoyu e temperos salgados no calor',
          item2Value: 'FRACA: Ácidos orgânicos + NaCl corroem rapidamente e liberam Al³⁺',
        },
        {
          aspect: 'Empenamento e Risco de Labaredas',
          item1Value: 'RÍGIDA: Mantém formato acima de 260°C sem derramar gordura na chama',
          item2Value: 'FRÁGIL: Dobra com peso e derrama gordura quente sobre a brasa',
        },
        {
          aspect: 'Limpeza e Custo a Longo Prazo',
          item1Value: 'Vai à lava-louças; substitui centenas de formas descartáveis',
          item2Value: 'Lixo de uso único; alimentos grudam e cantos rasgam',
        },
        {
          aspect: 'Controle de Gordura e Fumaça (PAH)',
          item1Value: 'Perfuração fina e bordas altas drenam sem rasgar',
          item2Value: 'Acumula gordura fervente que pega fogo se furar ou inclinar',
        },
      ],
      item1Pros: [
        'Zero adição de alumínio na dieta mesmo com limão, vinagre ou molho barbecue.',
        'Estrutura rígida segura para levantar com pegador sem derramar gordura.',
        'Suporta calor acima de 500°C sem derreter ou descascar.',
        'Economiza dinheiro e evita resíduos descartáveis por décadas.',
      ],
      item2Pros: [
        'Muito leve para transporte frio ocasional de alimentos secos.',
        'Prática apenas abaixo da grelha como coletor de gordura sem tocar comida.',
      ],
      useCases: [
        'Use bandeja perfurada de inox 304 para frango marinado, peixe com limão, vegetais e molhos ácidos.',
        'Reserve formas de alumínio para coletar gordura ABAIXO da grelha ou pães frios e secos.',
        'Em emergência, forre com papel manteiga sem PFAS (<220°C longe da chama direta).',
      ],
      safetyNotes: [
        'A TWI da EFSA é 1 mg Al/kg/semana: uma criança de 20 kg atinge o limite semanal inteiro com 20 mg.',
        'Nunca exponha bandejas finas diretamente a chamas abertas (>660°C derrete o alumínio).',
        'Evite cloro ao lavar o inox 304 para manter intacta a camada protetora Cr₂O₃.',
      ],
      faqs: [
        {
          question: 'Por que bandejas de churrasco foram alertadas no RASFF 2026.3907?',
          answer: 'Em 4 de maio de 2026, a Bélgica informou migração excessiva de alumínio em bandejas chinesas comercializadas em AT, FI, FR, DE e NL.',
        },
        {
          question: 'Limão e molho BBQ aumentam o alumínio na comida?',
          answer: 'Sim. Calor alto somado a ácidos e sal dissolve o óxido protetor e acelera a passagem de alumínio para carnes e vegetais.',
        },
        {
          question: 'O aço inox 304 aguenta churrasqueira a gás ou carvão?',
          answer: 'Sim. Tolera temperaturas altas sem empenar nem liberar alumínio e limpa facilmente na lava-louças.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Bandeja de Inox 304 vs. Forma Descartável de Alumínio',
          threshold: 'SRL Al EDQM 2024: ≤5,0 mg/kg | TWI EFSA: 1 mg/kg/sem | Fusão Al: ~660°C',
          details: 'Marinadas ácidas e sal removem óxido de alumínio a 200°C–260°C; o inox 304 permanece inerte.',
        },
        safetyStandard: {
          organization: 'EDQM / CoE / EFSA / EU RASFF',
          standard: 'EU RASFF 2026.3907, EDQM 2.ª ed. (2024) CM/Res(2020)9 e EFSA TWI (2008)',
          citation: 'Alerta multinacional europeu sobre excesso de alumínio em pratos descartáveis para churrasco.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro na Churrasqueira',
          guideline: 'Asse carnes marinadas em inox 304 perfurado; use alumínio apenas como coletor inferior sem contato alimentar.',
        },
      },
      relatedComparisons: [
        'butcher-paper-vs-aluminum-foil-smoking-meat',
        'aluminum-foil-vs-glass-baking-dish-acidic-foods',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
      ],
    },
    {
      slug: 'silicone-induction-mat-vs-bare-glass-cooktop',
      category: 'appliance-safety',
      item1: 'Tapete de Silicone com Fibra de Vidro (Indução)',
      item2: 'Cooktop de Indução em Vitrocerâmica Pura',
      winner: 'depends',
      verdict:
        'O tapete de silicone platino com fibra de vidro serve APENAS para cozimentos úmidos em fogo baixo-médio (água, sopas, molhos leves) até 230°C–250°C em zonas de indução magnética — nunca em fogão elétrico radiante, nunca com panela vazia e nunca em selagem ou modo Boost. Campos magnéticos atravessam o silicone, mas o calor retido derrete o polímero no vidro e atrasa sensores térmicos. Para selar, pré-aquecer ferro fundido ou manter a garantia de fábrica, cozinhe diretamente no vidro erguendo as panelas sem arrastar.',
      table: [
        {
          aspect: 'Temperatura Máxima Contínua',
          item1Value: 'LIMITADA: ~230°C–250°C; queima ou funde no vidro acima disso',
          item2Value: 'ALTA: Vitrocerâmica suporta gradientes ~700°C para selagem forte',
        },
        {
          aspect: 'Segurança em Fogão Elétrico Radiante',
          item1Value: 'RISCO DE INCÊNDIO: PROIBIDO em resistência vermelha radiante',
          item2Value: 'UNIVERSAL: Feita para indução e elementos radiantes',
        },
        {
          aspect: 'Proteção contra Riscos e Deslize',
          item1Value: 'EXCELENTE: Amortece bases ásperas de ferro e retém respingos',
          item2Value: 'VULNERÁVEL: Grãos de sal ou arraste riscam permanentemente',
        },
        {
          aspect: 'Precisão do Sensor Térmico e Boost',
          item1Value: 'ATRASO ISOLANTE: Pode gerar códigos de erro ou superaquecimento',
          item2Value: 'ÓTIMA: Contato direto garante leitura fiel dos termistores',
        },
        {
          aspect: 'Garantia do Fabricante',
          item1Value: 'Confira o manual: várias marcas invalidam a garantia com tapetes',
          item2Value: '100% CONFORME UL 858 e manuais de fábrica',
        },
      ],
      item1Pros: [
        'Silicone e fibra de vidro não bloqueiam o campo magnético da indução.',
        'Protege o vidro contra riscos de panelas de ferro fundido ou sal.',
        'Antiderrapante que estabiliza panelas leves ao mexer sopas.',
        'Lavável na lava-louças após respingos de molhos brandos.',
      ],
      item2Pros: [
        'Obrigatória para selar, fritar, aquecer panela seca e usar Boost.',
        'Risco zero de cheiro químico ou silicone derretido no cristal.',
        'Resposta imediata dos sensores e garantia integral mantida.',
        'Eficiência máxima sem barreira entre panela e bobina.',
      ],
      useCases: [
        'Use tapete fino somente na indução para cozimento úmido suave (≤230°C).',
        'Retire antes de pré-aquecer panelas vazias, selar carnes, fritar ou ligar Boost.',
        'Cozinhe sempre direto no vidro caso o cooktop seja elétrico radiante.',
      ],
      safetyNotes: [
        'AVISO: Em fogão elétrico radiante (que fica vermelho), o tapete queima ou incendeia imediatamente.',
        'Nunca deixe panela vazia sobre o tapete: ultrapassa 260°C–300°C em segundos e cola no vidro.',
        'Fabricantes como Bosch, Miele e GE desaconselham colocar tapetes sob panelas.',
      ],
      faqs: [
        {
          question: 'Tapetes de silicone impedem o aquecimento por indução?',
          answer: 'Não, pois não são magnéticos. Porém, isolam parcialmente o fundo da panela do sensor de superaquecimento do cooktop.',
        },
        {
          question: 'Posso usar esse tapete em cooktop elétrico de vidro comum?',
          answer: 'Nunca. Elementos radiantes geram calor direto acima de 500°C e vão derreter ou incendiar o silicone.',
        },
        {
          question: 'Por que meu tapete de indução ficou marrom ou derreteu?',
          answer: 'Panela vazia, modo Boost ou selagem elevam o metal acima de 250°C–300°C, degradando o silicone rapidamente.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Tapete de Silicone + Fibra de Vidro vs. Vitrocerâmica Pura',
          threshold: 'Limite tapete: ~230°C–250°C | Gradiente vidro: ~700°C',
          details: 'Acopla indução em cocção úmida, mas gera atraso no sensor e derrete sob panelas vazias ou selagem.',
        },
        safetyStandard: {
          organization: 'UL / IEC / Fabricantes OEM',
          standard: 'UL 858, IEC 60335-2-6 e manuais de vitrocerâmica',
          citation: 'Restrição exclusiva para indução úmida branda e proibição em placas radiantes.',
        },
        applianceSpecs: {
          parameter: 'Protocolo Seguro para Proteger a Indução',
          guideline: 'Use tapete só em fervura branda (≤230°C); erga panelas limpas sem arrastar ao selar ou usar Boost.',
        },
      },
      relatedComparisons: [
        'induction-adapter-plate-vs-induction-ready-cookware',
        'cast-iron-vs-stainless-steel-glass-cooktop',
      ],
      relatedItems: [
        '/tools/induction-cooktop-delamination-modeler/',
        '/tools/induction-cookware-compatibility-checker/',
        '/tools/glass-cooktop-fracture-simulator/',
      ],
    },
  ],

  'zh-cn': [
    {
      slug: 'phosphoric-acid-vs-citric-acid-dishwasher-descaling',
      category: 'appliance-safety',
      item1: '缓蚀磷酸除垢剂（商用洗碗机）',
      item2: '食品级柠檬酸除垢剂（家用/轻度）',
      winner: 'depends',
      verdict:
        '家用洗碗机、轻度水垢雾膜及无工业排风的厨房请选择食品级柠檬酸（FDA 21 CFR § 184.1033 GRAS）：它能温和螯合碳酸钙，几乎不产生挥发性酸雾且保护密封圈。缓蚀磷酸仅限用于商用长龙/揭盖洗碗机重度 CaCO₃ 结垢清理，且必须关闭水箱加热（50°C–55°C）、开启机械排风、配备 FKM/氟橡胶密封件与防化护具，并严格遵循 OSHA 29 CFR 1910.1000 表 Z-1（1.0 mg/m³ 8h TWA）与 NIOSH 3.0 mg/m³（15 min STEL）限值。严禁将酸性除垢剂与含氯消毒剂或强碱洗剂混合。',
      table: [
        {
          aspect: '法规分类与职业接触限值',
          item1Value: 'OSHA 29 CFR 1910.1000 表 Z-1：1.0 mg/m³ TWA · NIOSH 3.0 mg/m³ STEL · 1,000 mg/m³ IDLH',
          item2Value: 'FDA 21 CFR § 184.1033 GRAS 食品添加剂；不挥发固体粉末，无 OSHA PEL',
        },
        {
          aspect: '重度碳酸钙除垢速度',
          item1Value: '极快：50°C–55°C 下 15–30 分钟清除锅炉与输送缸厚垢',
          item2Value: '适中：30–60 分钟热水空洗适合轻度水膜、喷臂与家用不锈钢内胆',
        },
        {
          aspect: '酸雾与吸入风险',
          item1Value: '高温（>60°C）或 30–45 PSI 喷嘴雾化后风险高，必须强排风',
          item2Value: '极低：非挥发性有机酸，家用几乎无刺激性酸雾',
        },
        {
          aspect: '泵体密封圈与弹性体兼容性',
          item1Value: '需 FKM（氟橡胶）/EPDM 密封；多次接触会腐蚀普通 NBR 丁腈胶圈',
          item2Value: '按比例稀释时对 EPDM、硅胶与家用密封条非常温和',
        },
        {
          aspect: '不锈钢保护与 CO₂ 气蚀风险',
          item1Value: '缓蚀配方保护 304/316L，但剧烈产气可能引发水泵气蚀',
          item2Value: '保护 304/316L 并温和钝化，产气缓和避免剧烈气蚀',
        },
      ],
      item1Pros: [
        '可快速溶解堵塞 NSF/ANSI 3 喷淋嘴的厚重碳酸盐和磷酸钙硬垢。',
        '在 50°C–55°C 下，商用缓蚀配方可保护 304/316L 奥氏体不锈钢。',
        '恢复加热管传热效率，降低水垢隔热造成的能耗浪费。',
        '具有清晰的 OSHA 表 Z-1 与 NIOSH 空气监测法定基准。',
      ],
      item2Pros: [
        'FDA GRAS（21 CFR § 184.1033）食品级结晶，无刺鼻酸雾。',
        '家用不锈钢内胆维护无需佩戴重型呼吸防护装备。',
        '可生物降解螯合剂，对软管、硅胶圈和下水道友好。',
        '不含磷元素，不会增加化粪池或水体富营养化负荷。',
      ],
      useCases: [
        '家用洗碗机每月空机热水程序投放 1–2 汤匙食品级柠檬酸即可去垢。',
        '商用洗碗机仅在排水后关闭加热（50°C–55°C）并开启强排风时使用缓蚀磷酸。',
        '除垢后务必进行两次完整清水冲洗并确认出水呈中性（pH ~6.5–8.0）再恢复使用。',
      ],
      safetyNotes: [
        '严禁将磷酸或柠檬酸除垢剂与含氯漂白消毒剂或苛性钠混用，以免产生有毒氯气或剧烈放热飞溅。',
        '循环商用酸液前必须关闭加热器：65°C–82°C 洗涤温度会使磷酸雾突破 1.0 mg/m³ TWA。',
        '突然投酸引发剧烈 CO₂ 气泡会让水泵吸空气蚀并烧毁机械密封。',
      ],
      faqs: [
        {
          question: '家用洗碗机能用商用磷酸除垢剂吗？',
          answer: '不能。家庭厨房没有工业排风和 FKM 耐化密封圈，使用食品级柠檬酸既安全又足以清除日常水垢。',
        },
        {
          question: 'OSHA 对磷酸酸雾的职业限值是多少？',
          answer: 'OSHA 29 CFR 1910.1000 表 Z-1 规定 8 小时 TWA 为 1.0 mg/m³；NIOSH REL 为 1.0 mg/m³，15 分钟 STEL 为 3.0 mg/m³，IDLH 为 1,000 mg/m³。',
        },
        {
          question: '为什么商用除垢前必须关闭水箱加热器？',
          answer: '65°C–82°C 会加剧酸液挥发并通过 30–45 PSI 喷头雾化成可吸入微滴，同时加快金属腐蚀。保持 50°C–55°C 更安全。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '缓蚀磷酸 (H₃PO₄) vs. 食品级柠檬酸 (C₆H₈O₇)',
          threshold: '安全除垢槽温：50°C–55°C | OSHA TWA：1.0 mg/m³ | NIOSH STEL：3.0 mg/m³',
          details: '关加热控温抑制酸雾挥发与 CO₂ 气蚀；柠檬酸适合家用轻度除垢。',
        },
        safetyStandard: {
          organization: 'OSHA / NIOSH / US FDA / NSF',
          standard: 'OSHA 29 CFR 1910.1000 表 Z-1、NIOSH REL/STEL、FDA 21 CFR § 184.1033 与 NSF/ANSI 3',
          citation: '明确区分商用受管制磷酸除垢与家用 GRAS 柠檬酸护理标准。',
        },
        applianceSpecs: {
          parameter: '安全除垢与冲洗规程',
          guideline: '确认断开氯剂/碱剂，关闭加热（≤55°C），开排风，结束后双次清水冲至中性 pH。',
        },
      },
      relatedComparisons: [
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
        'citric-acid-vs-vinegar-descaling',
      ],
      relatedItems: [
        '/tools/commercial-dishwasher-acidic-descaler-modeler/',
        '/tools/appliance-descaling-calculator/',
        '/tools/dishwasher-detergent-dosage-calculator/',
      ],
    },
    {
      slug: '304-stainless-vs-aluminum-serving-utensils',
      category: 'container-material',
      item1: '18/8（304）不锈钢分餐勺',
      item2: '裸铝或电镀铝制分餐勺',
      winner: 'item1',
      verdict:
        '通过认证的 18/8（304）或 18/10（316）不锈钢分餐勺在安全性与耐用度上明显优于裸铝或电镀铝勺。2026 年 8 月 7 日，斯洛伐克发出欧盟 RASFF 2026.7016 警报，检出经德国分销的中国产分餐勺同时存在铝与镍超标迁移，引发召回与禁售。欧洲理事会 CM/Res(2020)9 及 EDQM 2024 第 2 版指南规定铝 ≤5.0、镍 ≤0.14、铬(III) ≤1.0、锰 ≤0.55 mg/kg。钝化良好的 304 不锈钢耐受番茄酸性汤汁与 82°C 高温洗碗机消毒。',
      table: [
        {
          aspect: 'EDQM 2024 / 欧洲理事会析出限值',
          item1Value: '认证 304/316 符合 Ni ≤0.14、Cr(III) ≤1.0、Mn ≤0.55 mg/kg',
          item2Value: '劣质合金遇酸迅速超过 Al 5.0 mg/kg（参考 RASFF 2026.7016）',
        },
        {
          aspect: '番茄、柠檬与高盐热汤反应',
          item1Value: '极佳：自修复 Cr₂O₃ 钝化膜抵御低 pH 酸性炖煮',
          item2Value: '高反应性：pH < 4.5 破坏原生 Al₂O₃ 膜，加速 Al³⁺ 析出',
        },
        {
          aspect: '镍致敏与召回记录',
          item1Value: '认准 304/316 钢印；严重镍过敏者选无镍 18/0（430）钢',
          item2Value: '无标识混合/电镀合金在 RASFF 2026.7016 同时检出铝镍超标',
        },
        {
          aspect: '洗碗机碱性洗剂耐受性',
          item1Value: '安全：耐受 82°C 商用消毒程序与酶洗剂',
          item2Value: '不安全：高 pH 洗剂蚀刻铝面产生灰白粉霜与点蚀',
        },
        {
          aspect: '寿命与磨损',
          item1Value: '可用数十年，无镀层剥落与变形',
          item2Value: '质地偏软易划伤，表面镀层剥落混入热食',
        },
      ],
      item1Pros: [
        '自愈氧化铬钝化膜在酸咸热汤中稳定抑制重金属迁移。',
        '完全兼容洗碗机与 NSF/ANSI 184 高温消毒循环。',
        '一体成型 304/316L 无铆钉缝隙，不会像电镀勺那样掉皮。',
        '清晰钢印（18/8、18/10、304）比三无低价餐具更易追溯。',
      ],
      item2Pros: [
        '重量极轻，适合舀取面粉、大米、干豆或冰块等干燥冷料。',
        '初期采购成本低，仅适用于非酸性短时干料分装。',
        '导冷迅速，合规涂覆后可用于短时冷食舀取。',
      ],
      useCases: [
        '番茄酱、咖喱、热汤与酸辣菜肴务必使用带钢印的一体成型 304/316 不锈钢勺。',
        '对镍敏感的家庭成员建议改用无镍 18/0（430）钢勺或整块硬木勺。',
        '铝制量勺仅限盛舀干冷食材，且必须手洗。',
      ],
      safetyNotes: [
        '不要将任何金属分餐勺长时间浸泡在沸腾酸性锅具中。',
        '发现不明金属勺发暗、发粉或镀层剥落时应立即淘汰。',
        'EFSA 对铝的每周耐受摄入量（TWI）为 1 mg/kg 体重/周，涵盖所有饮食与炊具来源。',
      ],
      faqs: [
        {
          question: '欧盟 RASFF 2026.7016 为什么召回分餐勺？',
          answer: '2026 年 8 月 7 日，斯洛伐克通报经德国分销的中国产分餐勺在模拟液测试中检出铝和镍迁移超标。',
        },
        {
          question: '欧洲对金属餐具的析出限值是多少？',
          answer: 'CM/Res(2020)9 与 EDQM（2024 第 2 版）限值为铝 5.0、镍 0.14、铬(III) 1.0、锰 0.55 mg/kg。',
        },
        {
          question: '镍过敏人群该选哪种分餐勺？',
          answer: '建议选无镍 18/0（430）不锈钢、整木硬木勺或符合 BfR XV 标准的铂金硫化硅胶勺。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '钝化 304 (18/8) 不锈钢 vs. 裸铝/电镀铝合金',
          threshold: 'EDQM 2024 SRL：Al ≤5.0 · Ni ≤0.14 · Cr(III) ≤1.0 · Mn ≤0.55 mg/kg',
          details: '热酸（pH < 4.5）迅速剥蚀氧化铝薄膜；认证 304/316 不锈钢长期保持惰性。',
        },
        safetyStandard: {
          organization: 'EDQM / 欧洲理事会 / EU RASFF / EFSA',
          standard: 'EDQM 2024 第 2 版、CoE CM/Res(2020)9、RASFF 2026.7016 及 EFSA Al TWI（1 mg/kg/周）',
          citation: '基于 2026 年 8 月斯洛伐克/德国分餐勺铝镍超标召回事件制定比对指标。',
        },
        applianceSpecs: {
          parameter: '安全分餐勺选购规范',
          guideline: '热酸菜肴用带钢印一体 304/316（镍过敏用 18/0）；铝勺仅限干冷食材。',
        },
      },
      relatedComparisons: [
        'hard-anodized-vs-bare-aluminum-cookware',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
      ],
    },
    {
      slug: 'borosilicate-glass-vs-glazed-ceramic-baking-dish',
      category: 'container-material',
      item1: '3.3 高硼硅玻璃烤盘',
      item2: '施釉陶瓷/陶土烤盘',
      winner: 'item1',
      verdict:
        '就化学惰性、无重金属釉面风险与抗热震性能而言，3.3 高硼硅玻璃烤盘明显胜过施釉陶瓷或陶土烤盘。2026 年 7 月 23 日，德国通报 EU RASFF 2026.6556，指出一款葡萄牙产（经荷兰分销）陶瓷烤盘析出砷、铝与铅。欧盟 84/500/EEC 仅统一规定了铅（1.5 mg/L）与镉（0.1 mg/L）限值，砷与铝需依 (EC) 1935/2004 第 3 条执行。无釉透明 3.3 高硼硅玻璃不含铅镉砷助熔剂，抗温差达 ΔT ~150°C–160°C。',
      table: [
        {
          aspect: '重金属与釉面迁移风险',
          item1Value: '近乎为零：纯 SiO₂/B₂O₃ 无釉玻璃，无铅镉砷色素助熔剂',
          item2Value: '视釉面而定：烧成不足或助熔剂不稳在 RASFF 2026.6556 析出砷、铝、铅',
        },
        {
          aspect: '欧盟/美国法规覆盖',
          item1Value: '惰性硅酸盐符合 FDA 与 (EC) 1935/2004，无釉面合规风险',
          item2Value: '84/500/EEC 仅限 Pb（1.5 mg/L）与 Cd（0.1 mg/L），As/Al 缺统一限值',
        },
        {
          aspect: '抗热震极限 (ΔT)',
          item1Value: 'ISO 3585 Type 3.3：α = 3.3 × 10⁻⁶ K⁻¹，ΔT ~150°C–160°C',
          item2Value: '中低：急冷急热易引发釉面开片（龟裂）暴露内部陶土',
        },
        {
          aspect: '酸性千层面与隔夜冷藏',
          item1Value: '极佳：烘焙、冷藏、复热番茄/柑橘菜肴零析出不串味',
          item2Value: '谨慎：龟裂或未认证釉面隔夜盛放酸液会放大析出',
        },
        {
          aspect: '保温与上色观察',
          item1Value: '侧底透明方便看火候，烤箱温度通常需下调约 14°C（25°F）',
          item2Value: '厚胎保温更久，前提是通过无铅无镉检测',
        },
      ],
      item1Pros: [
        '完全不含彩色釉料助熔剂，杜绝砷、铅、镉析出隐患。',
        '透明侧壁无需开门即可观察底部上色与汤汁沸腾状态。',
        '无孔不龟裂、不吸附蒜香和番茄色素。',
        '兼容冷藏到烤箱及洗碗机（避免刚出炉遇冷水）。',
      ],
      item2Pros: [
        '热容量大，端上餐桌后能更久保持焗烤温度。',
        '通过无铅无镉检测的前提下外观典雅适合上桌。',
        '边缘传热较缓，适合布丁等怕边缘过焦的甜点。',
      ],
      useCases: [
        '酸性番茄千层面、柑橘烤鱼和隔夜冷藏请选用 3.3 高硼硅玻璃烤盘或 304 不锈钢盘。',
        '仅在具备书面符合性声明（DoC）且无开片裂纹时使用施釉陶瓷烤盘。',
        '严禁将刚出炉的玻璃或陶瓷烤盘直接放上湿台面、冰凉大理石或水龙头下。',
      ],
      safetyNotes: [
        '在强光下检查陶瓷内壁：若出现蛛网状细纹（开片），酸汁会渗入陶土带出重金属，应停止烘焙食物。',
        '请认准“Borosilicate 3.3”标识；普通钢化钠钙玻璃抗热震温差小得多（约 40°C–60°C）。',
        '除非厂商明确标注，否则避免紧贴烤箱顶部炙烤管（Broiler）使用。',
      ],
      faqs: [
        {
          question: '欧盟 RASFF 2026.6556 通报了什么问题？',
          answer: '2026 年 7 月 23 日，德国通报一款葡萄牙产（经荷兰流通）陶瓷烤盘在检测中析出砷、铝与铅。',
        },
        {
          question: '84/500/EEC 是否涵盖陶瓷中的砷和铝？',
          answer: '不包含。该指令仅统一铅和镉（第 3 类炊具 1.5 mg/L Pb、0.1 mg/L Cd），砷和铝依据 (EC) 1935/2004 第 3 条监管。',
        },
        {
          question: '3.3 高硼硅玻璃比普通钠钙钢化玻璃更安全吗？',
          answer: '两者均无重金属彩釉，但 ISO 3585 3.3 高硼硅膨胀系数仅约后者三分之一，抗热震炸裂能力远高于普通玻璃。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'ISO 3585 Type 3.3 高硼硅玻璃 vs. 施釉陶瓷/陶土烤盘',
          threshold: 'Type 3.3 ΔT：~150°C–160°C | 84/500 第 3 类：Pb 1.5 mg/L，Cd 0.1 mg/L',
          details: '无釉高硼硅消除开片与助熔剂迁出；180°C–220°C 酸性烘烤会加剧缺陷釉面的金属扩散。',
        },
        safetyStandard: {
          organization: 'ISO / 欧盟委员会 / US FDA / EU RASFF',
          standard: 'ISO 3585、84/500/EEC、2005/31/EC、(EC) 1935/2004 第 3 条、RASFF 2026.6556 与 FDA CPG 7117.06/07',
          citation: '对比惰性硅酸盐烤盘与 2026 年 7 月陶瓷烤盘多金属析出通报。',
        },
        applianceSpecs: {
          parameter: '安全酸性烘烤与收纳准则',
          guideline: '酸性菜肴使用 3.3 高硼硅或有 DoC 且无裂纹的陶瓷；出炉置于干燥木隔热垫冷却。',
        },
      },
      relatedComparisons: [
        'ceramic-vs-glass-bakeware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/thermal-shock-simulator/',
        '/tools/cookware-oven-temp-lookup/',
      ],
    },
    {
      slug: 'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
      category: 'cooking-method',
      item1: '加厚 304 不锈钢烧烤盘',
      item2: '一次性铝箔烧烤盘/烤肉碟',
      winner: 'item1',
      verdict:
        '可重复使用的加厚 304 不锈钢烧烤盘完胜一次性铝箔烤盘。2026 年 5 月 4 日，比利时发出欧盟 RASFF 2026.3907 警报，指出在奥地利、芬兰、法国、德国与荷兰销售的中国产烧烤盘铝迁移超标。在 200°C–260°C+ 烧烤高温下，含盐柠檬腌料、醋汁与番茄烧烤酱会剥除裸铝原生氧化膜，使膳食铝摄入逼近 EFSA 1 mg/kg 体重/周 TWI 限值。打孔 304 不锈钢盘抗酸不变形且更安全环保。',
      table: [
        {
          aspect: '铝迁移与召回风险',
          item1Value: '零风险：304（18/8）不锈钢不含接触层铝金属',
          item2Value: '偏高：RASFF 2026.3907 横跨欧盟 5 国通报（超 5.0 mg/kg SRL）',
        },
        {
          aspect: '酸性腌料与食盐耐受度',
          item1Value: '极佳：高温下抵御柠檬、食醋、酱油与盐卤',
          item2Value: '差：有机酸 + NaCl 快速点蚀并析出 Al³⁺',
        },
        {
          aspect: '抗变形与油火风险',
          item1Value: '坚固：260°C+ 稳固不变形，防止热油泼向明火',
          item2Value: '软塌：承重易弯折，导致热油泼洒引发窜火',
        },
        {
          aspect: '清洁与长期成本',
          item1Value: '可入洗碗机；一盘替代数百个一次性锡纸盘',
          item2Value: '一次性垃圾；易粘焦、边缘撕裂混入烤肉',
        },
        {
          aspect: '滴油控制与 PAH 风险',
          item1Value: '细孔与卷边导流油脂不撕裂',
          item2Value: '浅箔积聚滚烫油脂，刺破即易爆燃',
        },
      ],
      item1Pros: [
        '即使长时间接触柠檬、醋或烧烤酱也零铝析出。',
        '刚性边框便于烤钳端取，不洒滚油。',
        '可耐受 500°C 以上炭火或燃气高温而不熔化。',
        '多年使用显著节省开销并减少铝材浪费。',
      ],
      item2Pros: [
        '极轻可叠放，仅适合临时冷放干燥非酸性熟食。',
        '仅放于烤网下方接油且不接触食物时免刷洗。',
      ],
      useCases: [
        '腌制鸡肉、柠檬烤鱼、咸味蔬菜与烧烤酱菜品请用打孔 304 不锈钢烤盘。',
        '一次性铝盘仅限置于烤网下方接油，或冷放低酸干燥面包。',
        '应急烘烤时务必在底部铺无 PFAS 烘焙纸（220°C 以下且远离明火）。',
      ],
      safetyNotes: [
        'EFSA 铝 TWI 为 1 mg/kg 体重/周——20 kg 儿童仅需 20 mg 即触及整周上限。',
        '切勿将薄铝盘直接贴近明火炭焰（>660°C 即熔化）。',
        '清洗 304 烤盘避免使用漂白水，保护 Cr₂O₃ 钝化膜。',
      ],
      faqs: [
        {
          question: '欧盟 RASFF 2026.3907 为什么通报烧烤盘？',
          answer: '2026 年 5 月 4 日，比利时通报流通于奥、芬、法、德、荷五国的中国产烧烤盘铝迁移超标。',
        },
        {
          question: '柠檬汁和烧烤酱真的会增加铝析出吗？',
          answer: '会的。高温叠加有机酸与食盐会迅速破坏氧化铝保护膜，显著升高食物中的铝含量。',
        },
        {
          question: '304 不锈钢盘能直接上燃气或炭火烤架吗？',
          answer: '可以。它耐高温不变形、不析出铝，用后可放心放入洗碗机清洗。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '加厚 304 不锈钢烤盘 vs. 一次性裸铝箔盘',
          threshold: 'EDQM 2024 铝 SRL：≤5.0 mg/kg | EFSA TWI：1 mg/kg/周 | 铝熔点：~660°C',
          details: '200°C–260°C 酸性腌料与食盐迅速腐蚀氧化铝；304 不锈钢稳定惰性。',
        },
        safetyStandard: {
          organization: 'EDQM / 欧洲理事会 / EFSA / EU RASFF',
          standard: 'EU RASFF 2026.3907、EDQM 2024 第 2 版 CM/Res(2020)9 与 EFSA TWI（2008）',
          citation: '覆盖欧盟五国的一次性烧烤盘铝析出安全警报。',
        },
        applianceSpecs: {
          parameter: '耐酸户外烧烤准则',
          guideline: '酸性腌料食材选用打孔 304 不锈钢盘；铝盘仅置烤网下方接油。',
        },
      },
      relatedComparisons: [
        'butcher-paper-vs-aluminum-foil-smoking-meat',
        'aluminum-foil-vs-glass-baking-dish-acidic-foods',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
      ],
    },
    {
      slug: 'silicone-induction-mat-vs-bare-glass-cooktop',
      category: 'appliance-safety',
      item1: '玻纤芯硅胶电磁炉保护垫',
      item2: '裸露微晶玻璃电磁炉面板',
      winner: 'depends',
      verdict:
        '带玻纤芯的铂金硅胶电磁炉垫仅适用于 ≤230°C–250°C 的中低火湿式炖煮（烧水、煲汤、慢熬酱汁），且仅限磁感应电磁炉——严禁用于电陶炉/辐射式玻璃灶，严禁空锅干烧，严禁猛火煎烤或 Boost 爆炒。硅胶与玻纤不导磁不会阻挡磁场，但蓄热会导致硅胶碳化粘连玻璃并让底部温控传感器滞后。煎牛排、预热铸铁锅或保留原厂保修时，请直接放在裸露微晶玻璃上并注意抬起移动。',
      table: [
        {
          aspect: '连续耐温上限',
          item1Value: '受限：~230°C–250°C，超温会焦化并熔粘在玻璃上',
          item2Value: '极高：微晶玻璃耐 ~700°C 热梯度，适合猛火煎烙',
        },
        {
          aspect: '电陶炉/发光玻璃灶安全性',
          item1Value: '火灾隐患：严禁用于发红加热的辐射式玻璃灶',
          item2Value: '通用：兼顾电磁炉与电陶炉辐射加热',
        },
        {
          aspect: '防刮花与防滑保护',
          item1Value: '优秀：缓冲粗糙铸铁锅底并拦截低火飞溅',
          item2Value: '易划伤：盐粒或拖拽锅底易留下永久划痕',
        },
        {
          aspect: '温控传感器与 Boost 精度',
          item1Value: '隔热滞后：可能触发报错或局部过热',
          item2Value: '最佳：锅底直触确保原厂热敏保护准确',
        },
        {
          aspect: '原厂保修影响',
          item1Value: '请查说明书：部分品牌明确禁用第三方垫片',
          item2Value: '100% 符合 UL 858 与原厂规范',
        },
      ],
      item1Pros: [
        '硅胶与玻璃纤维不导磁，磁场可穿透加热带水锅具。',
        '有效防止无釉铸铁锅底或盐粒刮花昂贵微晶玻璃。',
        '防滑表面稳固轻质不锈钢奶锅便于搅拌。',
        '低温炖煮溢出后可直接入洗碗机清洗。',
      ],
      item2Pros: [
        '高温煎烙、油炸、干预热与 Boost 模式的唯一安全选择。',
        '零硅胶老化烟味或熔粘玻璃风险。',
        '保证温控探头精准反应并保留完整原厂保修。',
        '无额外隔热层，烧水响应更快。',
      ],
      useCases: [
        '仅在电磁炉中低火煮水、煲汤或煮燕麦时使用薄款玻纤硅胶垫（≤230°C）。',
        '空锅预热、煎牛排、油炸或开启 Boost 前务必移开保护垫。',
        '若灶具为发光的电陶炉，全程只能使用裸玻璃面板。',
      ],
      safetyNotes: [
        '警告：在会发红的传统辐射玻璃灶上垫硅胶垫会立刻烤焦甚至起火。',
        '切勿将空锅放在硅胶垫上加热：几秒钟即可升至 260°C–300°C 并将硅胶熔死在玻璃上。',
        '博世、美诺、GE 等品牌均警告不要在锅具与玻璃传感器间垫异物。',
      ],
      faqs: [
        {
          question: '硅胶电磁炉垫会阻挡磁场加热吗？',
          answer: '不会。硅胶与玻纤都不导磁，交变磁场会直接穿透加热铁磁性锅底，但垫片会隔绝锅底热量从而延误传感器保护。',
        },
        {
          question: '普通发光玻璃电陶炉能用硅胶保护垫吗？',
          answer: '绝对不能。电陶炉通过玻璃直接辐射 500°C+ 高温，硅胶垫会立即熔化冒烟或着火。',
        },
        {
          question: '为什么我的电磁炉硅胶垫发黄甚至熔化了？',
          answer: '空锅预热、开 Boost 或高温干煎会让锅底温度迅速突破 250°C–300°C，超出硅胶耐受极限。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '玻纤芯硅胶电磁炉垫 vs. 裸露微晶玻璃面板',
          threshold: '保护垫上限：~230°C–250°C | 裸玻璃热梯度：~700°C',
          details: '湿式低火可透磁使用，但存在传感器滞后及空锅干烧熔粘风险。',
        },
        safetyStandard: {
          organization: 'UL / IEC / 灶具厂商',
          standard: 'UL 858、IEC 60335-2-6 与微晶玻璃灶具说明书',
          citation: '限定仅用于电磁炉中低火湿煮，严禁用于电陶炉。',
        },
        applianceSpecs: {
          parameter: '电磁炉面板安全保护规程',
          guideline: '垫片仅用于 ≤230°C 湿煮；煎炸与 Boost 务必直放裸玻璃并抬起移动锅具。',
        },
      },
      relatedComparisons: [
        'induction-adapter-plate-vs-induction-ready-cookware',
        'cast-iron-vs-stainless-steel-glass-cooktop',
      ],
      relatedItems: [
        '/tools/induction-cooktop-delamination-modeler/',
        '/tools/induction-cookware-compatibility-checker/',
        '/tools/glass-cooktop-fracture-simulator/',
      ],
    },
  ],

  ja: [
    {
      slug: 'phosphoric-acid-vs-citric-acid-dishwasher-descaling',
      category: 'appliance-safety',
      item1: '腐食抑制リン酸系スケール除去剤（業務用）',
      item2: '食品グレード クエン酸（家庭用・軽度）',
      winner: 'depends',
      verdict:
        '家庭用食洗機や軽い水垢、機械換気のない環境では食品グレードのクエン酸（FDA 21 CFR § 184.1033 GRAS）が最適です。揮発性酸ミストがほぼ出ずパッキンも傷めません。腐食抑制リン酸系薬剤は業務用コンベヤ洗浄機の重度 CaCO₃ スケール限定で使用し、ヒーター停止（50°C–55°C）、局所排気稼働、FKM/バイトン製シール、保護具着用のもと OSHA 29 CFR 1910.1000 表 Z-1（1.0 mg/m³ 8時間TWA）および NIOSH STEL 3.0 mg/m³（15分）を厳守してください。塩素系漂白剤やアルカリ洗剤との混合は厳禁です。',
      table: [
        {
          aspect: '規制区分とばく露限界値',
          item1Value: 'OSHA 29 CFR 1910.1000 表 Z-1：1.0 mg/m³ TWA · NIOSH 3.0 mg/m³ STEL · 1,000 mg/m³ IDLH',
          item2Value: 'FDA 21 CFR § 184.1033 GRAS 食品成分；不揮発性結晶で OSHA PEL なし',
        },
        {
          aspect: '重度スケール（CaCO₃）除去速度',
          item1Value: '非常に高速：50°C–55°C で 15–30 分で厚いスケールを分解',
          item2Value: '中程度：30–60 分の空洗いで家庭の白曇り・ノズル汚れを解消',
        },
        {
          aspect: '酸ミストと吸入リスク',
          item1Value: '60°C 超や 30–45 PSI ノズル噴霧で高リスク；排気フード必須',
          item2Value: '極低：不揮発性有機酸で家庭使用の刺激臭が極めて少ない',
        },
        {
          aspect: 'ポンプシール・パッキン適合性',
          item1Value: 'FKM（バイトン）/EPDM 必須；NBR（ニトリル）は繰返し使用で劣化',
          item2Value: '適正希釈で EPDM・シリコーン・家庭用ガスケットに優しい',
        },
        {
          aspect: 'ステンレス保護と CO₂ キャビテーション',
          item1Value: '抑制剤入りは 304/316L を保護；急激な CO₂ 発生はポンプ空回りを誘発',
          item2Value: '304/316L に安全で発泡が穏やかなためキャビテーションを抑制',
        },
      ],
      item1Pros: [
        'NSF/ANSI 3 ノズルを詰まらせる厚い炭酸塩・リン酸塩スケールを迅速に除去。',
        '50°C–55°C 運転で抑制剤入りリン酸が 304/316L ステンレスを保護。',
        'ヒーターの伝熱効率を回復しエネルギーロスを削減。',
        'OSHA 表 Z-1 と NIOSH の明確な労働衛生基準が存在。',
      ],
      item2Pros: [
        'FDA GRAS（21 CFR § 184.1033）食品グレードで刺激臭や酸ミストが出ない。',
        '家庭用ステンレス庫内の手入れに重防毒装備が不要。',
        '生分解性が高くホース・シリコーン部品・排水管に穏やか。',
        'リンを含まず浄化槽や下水への環境負荷が少ない。',
      ],
      useCases: [
        '家庭用食洗機は月1回、空の高温コースで食品用クエン酸（大さじ1〜2）を使う。',
        'リン酸系はヒーター OFF（50°C–55°C）と強制換気下の業務用機でのみ使用。',
        '完了後は上水で2回すすぎ、中性（pH ~6.5–8.0）を確認してから食器を投入。',
      ],
      safetyNotes: [
        '塩素系漂白剤や水酸化ナトリウム洗剤と絶対混ぜない（有毒な塩素ガス・発熱飛散の危険）。',
        '65°C–82°C の洗浄温度で酸を回すとリン酸ミストが 1.0 mg/m³ TWA を超過しやすい。',
        '急激な CO₂ 発泡はポンプ吸込圧を奪いメカニカルシールの焼損原因になる。',
      ],
      faqs: [
        {
          question: '業務用リン酸スケール除去剤を家庭用食洗機で使えますか？',
          answer: 'いいえ。家庭には業務用排気設備や FKM シールがないため、食品グレードのクエン酸で安全に除去してください。',
        },
        {
          question: 'リン酸ミストの OSHA 基準値は？',
          answer: 'OSHA 29 CFR 1910.1000 表 Z-1 の 8時間 TWA は 1.0 mg/m³、NIOSH REL 1.0 mg/m³、STEL 3.0 mg/m³（15分）、IDLH 1,000 mg/m³ です。',
        },
        {
          question: 'なぜ除去前にタンクヒーターを切るのですか？',
          answer: '65°C–82°C では揮発が増し 30–45 PSI の噴射で吸入しやすい微細ミストが発生するためです。50°C–55°C を上限にしてください。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '腐食抑制リン酸 (H₃PO₄) vs. 食品用クエン酸 (C₆H₈O₇)',
          threshold: '安全温度：50°C–55°C | OSHA TWA：1.0 mg/m³ | NIOSH STEL：3.0 mg/m³',
          details: 'ヒーター停止で酸ミストと CO₂ キャビテーションを抑制；クエン酸は家庭用に安全。',
        },
        safetyStandard: {
          organization: 'OSHA / NIOSH / US FDA / NSF',
          standard: 'OSHA 29 CFR 1910.1000 表 Z-1、NIOSH REL/STEL、FDA 21 CFR § 184.1033、NSF/ANSI 3',
          citation: '業務用リン酸管理値と家庭用 GRAS クエン酸を明確に区別。',
        },
        applianceSpecs: {
          parameter: '安全スケール除去・すすぎ手順',
          guideline: '塩素/アルカリ供給を遮断しヒーター OFF（≤55°C）・換気稼働後、2回すすぎで中性確認。',
        },
      },
      relatedComparisons: [
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
        'citric-acid-vs-vinegar-descaling',
      ],
      relatedItems: [
        '/tools/commercial-dishwasher-acidic-descaler-modeler/',
        '/tools/appliance-descaling-calculator/',
        '/tools/dishwasher-detergent-dosage-calculator/',
      ],
    },
    {
      slug: '304-stainless-vs-aluminum-serving-utensils',
      category: 'container-material',
      item1: '18/8（304）ステンレス サービングスプーン',
      item2: '無塗装・メッキ アルミ製サービングスプーン',
      winner: 'item1',
      verdict:
        '認証済みの 18/8（304）または 18/10（316）ステンレス製サービングスプーンは、裸アルミやメッキ製より安全性・耐久性ともに圧倒的に優れます。2026年8月7日、スロバキアはドイツ経由で流通した中国製スプーンからアルミとニッケルの双方で過剰溶出を検出し EU RASFF 2026.7016（回収・販売禁止）を通知しました。EDQM 第2版（2024）/ CM/Res(2020)9 の溶出上限は Al 5.0・Ni 0.14・Cr(III) 1.0・Mn 0.55 mg/kg です。304 ステンレスはトマト酸や 82°C 食洗機にも安定です。',
      table: [
        {
          aspect: 'EDQM 2024 / CoE 溶出上限値',
          item1Value: '認証 304/316 は Ni ≤0.14、Cr(III) ≤1.0、Mn ≤0.55 mg/kg に適合',
          item2Value: '粗悪合金は酸で Al 5.0 mg/kg を容易に超過（RASFF 2026.7016）',
        },
        {
          aspect: 'トマト・柑橘・塩分との反応性',
          item1Value: '優秀：Cr₂O₃ 不動態皮膜が酸性煮込みに耐える',
          item2Value: '高反応：pH < 4.5 で Al₂O₃ 皮膜が溶け Al³⁺ が溶出',
        },
        {
          aspect: 'ニッケルアレルギー・回収歴',
          item1Value: '304/316 刻印確認；重度アレルギーはニッケルフリー 18/0（430）推奨',
          item2Value: 'RASFF 2026.7016 でアルミ・ニッケル同時違反が発生',
        },
        {
          aspect: '食洗機アルカリ洗剤耐性',
          item1Value: '安全：82°C 消毒サイクルや酵素洗剤に対応',
          item2Value: '非対応：高 pH 洗剤で白粉化・腐食が発生',
        },
        {
          aspect: '耐久性と摩耗',
          item1Value: 'メッキ剥がれなく数十年使用可能',
          item2Value: '傷つきやすくメッキが熱い食品へ剥がれ落ちる恐れ',
        },
      ],
      item1Pros: [
        '自己修復する Cr₂O₃ 皮膜が酸性・塩分食品での金属溶出を防止。',
        '食洗機・NSF/ANSI 184 高温消毒に完全対応。',
        '一体成形品ならリベット隙間やメッキ剥がれの心配なし。',
        '「18/8」「18/10」「304」刻印で材質を確認しやすい。',
      ],
      item2Pros: [
        '非常に軽量で小麦粉・米・氷など乾いた冷たい食品の取り分けに向く。',
        '初期価格が安く短期の乾燥用途に使いやすい。',
        '適切に塗装されたものは冷菓用途で素早く冷える。',
      ],
      useCases: [
        'トマトソース・カレー・スープ・保温料理には刻印付き一体成形 304/316 ステンレスを使用。',
        'ニッケル過敏症の方は 18/0（430）ステンレスまたは無塗装硬木スプーンを選択。',
        'アルミ製スクープは乾燥食材専用にし、必ず手洗い。',
      ],
      safetyNotes: [
        '酸性の煮込み鍋に金属スプーンを長時間差しっぱなしにしないこと。',
        '刻印不明のスプーンが黒ずんだり粉を吹いたりメッキが剥がれたら即廃棄。',
        'EFSA のアルミ耐容週間摂取量（TWI）は全食事合計で 1 mg/kg 体重/週です。',
      ],
      faqs: [
        {
          question: 'EU RASFF 2026.7016 でスプーンが回収された理由は？',
          answer: '2026年8月7日、スロバキアがドイツ経由の中国製サービングスプーンからアルミとニッケルの過剰溶出を報告しました。',
        },
        {
          question: '欧州の金属製カトラリー溶出上限は？',
          answer: 'CM/Res(2020)9 および EDQM 第2版（2024）では Al 5.0、Ni 0.14、Cr(III) 1.0、Mn 0.55 mg/kg が基準です。',
        },
        {
          question: 'ニッケルアレルギーがある場合の代替は？',
          answer: '無ニッケル 18/0（430）ステンレス、無垢の硬木、または BfR XV 適合プラチナシリコーンが安全です。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '不動態化 304 (18/8) ステンレス vs. 裸アルミ/メッキ合金',
          threshold: 'EDQM 2024 SRL：Al ≤5.0 · Ni ≤0.14 · Cr(III) ≤1.0 · Mn ≤0.55 mg/kg',
          details: '熱酸（pH < 4.5）は酸化アルミ皮膜を破壊；認証 304/316 は長期安定。',
        },
        safetyStandard: {
          organization: 'EDQM / 欧州評議会 / EU RASFF / EFSA',
          standard: 'EDQM 第2版（2024）、CoE CM/Res(2020)9、RASFF 2026.7016、EFSA TWI（1 mg/kg/週）',
          citation: '2026年8月のサービングスプーン回収事例に基づく安全基準。',
        },
        applianceSpecs: {
          parameter: 'サービングスプーン選定基準',
          guideline: '熱酸料理は刻印入り 304/316（Ni過敏症は 18/0）；アルミは乾冷専用。',
        },
      },
      relatedComparisons: [
        'hard-anodized-vs-bare-aluminum-cookware',
        'nylon-slotted-turner-vs-stainless-steel-turner',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/stainless-steel-heavy-metal-leaching-modeler/',
        '/tools/aluminum-foil-acidic-leaching-simulator/',
      ],
    },
    {
      slug: 'borosilicate-glass-vs-glazed-ceramic-baking-dish',
      category: 'container-material',
      item1: '3.3 ホウケイ酸ガラス 耐熱皿',
      item2: '釉薬付き陶器・ストーンウェア耐熱皿',
      winner: 'item1',
      verdict:
        '化学的不活性、重金属釉薬リスクの排除、熱衝撃耐性の面で 3.3 ホウケイ酸ガラスが陶器製耐熱皿を上回ります。2026年7月23日、ドイツはポルトガル製（オランダ経由）の陶器耐熱皿からヒ素・アルミ・鉛が溶出する EU RASFF 2026.6556 を通知しました。EU 指令 84/500/EEC は鉛（1.5 mg/L）とカドミウム（0.1 mg/L）のみを統一規制しており、ヒ素とアルミは (EC) 1935/2004 第3条の適用が必要です。無釉 3.3 ホウケイ酸は鉛・カドミウム・ヒ素釉薬が不要で ΔT ~150°C–160°C に耐えます。',
      table: [
        {
          aspect: '重金属・釉薬溶出リスク',
          item1Value: '極小：無釉 SiO₂/B₂O₃ ガラスで Pb/Cd/As 顔料不使用',
          item2Value: '釉薬次第：焼成不良品で As/Al/Pb が検出（RASFF 2026.6556）',
        },
        {
          aspect: '規制カバー範囲（EU / 米国）',
          item1Value: 'FDA および (EC) 1935/2004 に適合する不活性ケイ酸塩ガラス',
          item2Value: '84/500/EEC は Pb（1.5）・Cd（0.1 mg/L）のみ；As/Al 統一値なし',
        },
        {
          aspect: '耐熱衝撃（ΔT）',
          item1Value: 'ISO 3585 Type 3.3：α = 3.3 × 10⁻⁶ K⁻¹、ΔT ~150°C–160°C',
          item2Value: '中〜低：急温変化で貫入（微細ヒビ）が入り素地が露出',
        },
        {
          aspect: 'トマト料理・翌日まで冷蔵保存',
          item1Value: '優秀：焼成・冷却・冷蔵・再加熱まで溶出や臭い移りなし',
          item2Value: '注意：貫入・未認証釉薬の長時間酸接触は溶出を助長',
        },
        {
          aspect: '保温性と焼き色の確認',
          item1Value: '側面から底の焼き色が見える；設定温度は −14°C 程度が目安',
          item2Value: '厚手陶器は食卓での保温性が高い（Pb/Cd フリー証明前提）',
        },
      ],
      item1Pros: [
        '着色釉薬やフラックスを使わないためヒ素・鉛・カドミウム懸念がない。',
        '透明で扉を開けずに底面の焦げ具合を確認可能。',
        '無孔質で貫入せずニンニクやトマトの臭いも残らない。',
        '冷蔵庫からオーブン・食洗機まで幅広く使える（急冷は回避）。',
      ],
      item2Pros: [
        '熱容量が大きく食卓でグラタンを温かく保ちやすい。',
        '鉛・カドミウムフリー証明があれば見た目の高級感がある。',
        '縁が緩やかに温まり繊細な焼き菓子に向く。',
      ],
      useCases: [
        'トマト系ラザニア、柑橘グリル、冷蔵保存には 3.3 ホウケイ酸ガラス（または 304 ステンレス）を使用。',
        '陶器皿は適合宣言（DoC）があり貫入のない製品に限定。',
        '熱い皿を濡れた天板・冷たい大理石・流水に直接置かないこと。',
      ],
      safetyNotes: [
        '強い光で網目状の貫入（ヒビ）が見えたら酸性汁が素地へ浸透するため加熱調理から外す。',
        '「Borosilicate 3.3」表示を確認すること。一般的な強化ソーダライムガラスは ΔT 耐性が低い（~40°C–60°C）。',
        'メーカー指定がない限り直火や強いブロイラー直下では使用しない。',
      ],
      faqs: [
        {
          question: 'EU RASFF 2026.6556 の陶器耐熱皿問題とは？',
          answer: '2026年7月23日、ドイツがポルトガル製（オランダ経由）陶器耐熱皿からのヒ素・アルミ・鉛溶出を通知した事例です。',
        },
        {
          question: '84/500/EEC はヒ素やアルミも規制していますか？',
          answer: 'いいえ。統一上限は鉛（1.5 mg/L）とカドミウム（0.1 mg/L）のみで、ヒ素とアルミは (EC) 1935/2004 第3条が根拠となります。',
        },
        {
          question: '3.3 ホウケイ酸と強化ソーダライムガラスの違いは？',
          answer: 'どちらも釉薬由来金属の心配はありませんが、3.3 ホウケイ酸は熱膨張率が約3分の1で熱衝撃破損に圧倒的に強いです。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'ISO 3585 Type 3.3 ホウケイ酸ガラス vs. 釉薬付き陶器耐熱皿',
          threshold: 'Type 3.3 ΔT：~150°C–160°C | 84/500 第3分類：Pb 1.5、Cd 0.1 mg/L',
          details: '無釉ホウケイ酸は貫入と釉薬溶出を排除；180°C–220°C 酸性加熱は不良釉薬の拡散を促進。',
        },
        safetyStandard: {
          organization: 'ISO / 欧州委員会 / US FDA / EU RASFF',
          standard: 'ISO 3585、84/500/EEC、2005/31/EC、(EC) 1935/2004 第3条、RASFF 2026.6556、FDA CPG 7117.06/07',
          citation: '2026年7月の陶器耐熱皿3元素溶出アラートを受けた比較指針。',
        },
        applianceSpecs: {
          parameter: '安全な酸性オーブン調理ルール',
          guideline: '酸性料理は 3.3 ホウケイ酸または貫入なし認証陶器で焼き、乾いた木製鍋敷きで冷ます。',
        },
      },
      relatedComparisons: [
        'ceramic-vs-glass-bakeware',
        'bone-china-vs-porcelain-dinnerware-lead-cadmium',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/thermal-shock-simulator/',
        '/tools/cookware-oven-temp-lookup/',
      ],
    },
    {
      slug: 'disposable-aluminum-bbq-plate-vs-304-stainless-grill-tray',
      category: 'cooking-method',
      item1: '厚手 304 ステンレス グリルプレート',
      item2: '使い捨てアルミ BBQ プレート・皿',
      winner: 'item1',
      verdict:
        '繰り返し使える厚手 304 ステンレス製グリルトレイが使い捨てアルミ BBQ プレートを大きく上回ります。2026年5月4日、ベルギーはオーストリア・フィンランド・フランス・ドイツ・オランダへ流通した中国製 BBQ プレートでアルミ溶出基準超過（EU RASFF 2026.3907）を報告しました。200°C–260°C+ の高温にレモン・酢・塩・BBQ ソースが加わるとアルミの酸化皮膜が破壊され、EFSA TWI（1 mg/kg 体重/週）に対する摂取量が増大します。',
      table: [
        {
          aspect: 'アルミ溶出と回収リスク',
          item1Value: 'なし：304（18/8）ステンレスはアルミ接触層なし',
          item2Value: '高：RASFF 2026.3907 で EU 5か国通知（5.0 mg/kg SRL 超過）',
        },
        {
          aspect: '酸性マリネ・塩分への耐性',
          item1Value: '優秀：レモン汁・酢・醤油・塩ダレに高温でも安定',
          item2Value: '低い：有機酸＋NaCl が酸化皮膜を溶かし Al³⁺ が溶出',
        },
        {
          aspect: '熱変形と油脂火災リスク',
          item1Value: '頑丈：260°C+ でも歪まず炎へ油をこぼしにくい',
          item2Value: '脆弱：重みで折れ熱い油が火元に落ちやすい',
        },
        {
          aspect: '清掃性と長期コスト',
          item1Value: '食洗機対応；1枚で数百枚の使い捨てを代替',
          item2Value: '使い捨てゴミ；焦げ付きや破片混入が起きやすい',
        },
        {
          aspect: '脂落ち・PAH 対策',
          item1Value: '細孔と立ち上がり縁で破れず安全に煙を通す',
          item2Value: '浅い箔に油が溜まり穴が空くと炎上しやすい',
        },
      ],
      item1Pros: [
        'レモン・酢・BBQ ソースを長時間使ってもアルミ摂取ゼロ。',
        '剛性の高い縁でトング持ち上げ時に熱油がこぼれない。',
        '500°C 超の炭火・ガス火熱でも溶けず変形しにくい。',
        '長年使えてゴミと費用を大幅削減。',
      ],
      item2Pros: [
        '非常に軽く、非酸性で冷めた乾物の運搬だけに便利。',
        '網下の油受け専用（食品非接触）なら洗い物不要。',
      ],
      useCases: [
        'マリネした鶏肉・柑橘魚・塩野菜・BBQ ソース焼きにはパンチング 304 ステンレスを使用。',
        '使い捨てアルミ皿は網下の油受けか冷たい乾パン置きに限定。',
        'やむを得ず使う場合は直火を避け 220°C 以下で PFAS フリー紙を敷く。',
      ],
      safetyNotes: [
        'EFSA の TWI は 1 mg Al/kg/週：体重 20 kg の子どもは 20 mg で1週間分の上限に到達。',
        '薄いアルミ皿を直火に当てないこと（660°C 超で溶融）。',
        '304 ステンレスは不動態膜保護のため塩素系漂白剤を避けて洗う。',
      ],
      faqs: [
        {
          question: 'EU RASFF 2026.3907 の BBQ プレート違反とは？',
          answer: '2026年5月4日、ベルギーが欧州5か国へ流通していた中国製 BBQ プレートの過剰アルミ溶出を通知した事案です。',
        },
        {
          question: 'レモン汁や BBQ ソースでアルミ溶出は増えますか？',
          answer: 'はい。高温に酸と塩が重なると保護酸化皮膜が壊れ、魚や肉へのアルミ移行量が急増します。',
        },
        {
          question: '304 ステンレスは炭火・ガスグリル両方で安全ですか？',
          answer: 'はい。高温でも反りにくくアルミ溶出ゼロで食洗機で清潔に洗えます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '厚手 304 ステンレストレイ vs. 使い捨てアルミ皿',
          threshold: 'EDQM 2024 Al SRL：≤5.0 mg/kg | EFSA TWI：1 mg/kg/週 | Al 融点：~660°C',
          details: '200°C–260°C の酸性マリネと塩で酸化アルミが破壊；304 ステンレスは不活性。',
        },
        safetyStandard: {
          organization: 'EDQM / 欧州評議会 / EFSA / EU RASFF',
          standard: 'EU RASFF 2026.3907、EDQM 第2版（2024）CM/Res(2020)9、EFSA TWI（2008）',
          citation: '欧州5か国で共有された使い捨て BBQ プレートのアルミ溶出警備事例。',
        },
        applianceSpecs: {
          parameter: '耐酸アウトドア BBQ ルール',
          guideline: '酸性マリネは 304 ステンレス孔あきトレイで焼き、アルミ皿は網下の非接触油受け限定。',
        },
      },
      relatedComparisons: [
        'butcher-paper-vs-aluminum-foil-smoking-meat',
        'aluminum-foil-vs-glass-baking-dish-acidic-foods',
      ],
      relatedItems: [
        '/tools/aluminum-foil-acidic-leaching-simulator/',
        '/tools/outdoor-grill-bbq-safety-checker/',
        '/tools/charcoal-gas-grill-pah-hca-modeler/',
      ],
    },
    {
      slug: 'silicone-induction-mat-vs-bare-glass-cooktop',
      category: 'appliance-safety',
      item1: 'ガラス繊維芯シリコーン IH 保護マット',
      item2: 'ガラストップ IH 直接使用（マットなし）',
      winner: 'depends',
      verdict:
        'ガラス繊維入りプラチナシリコーンマットは、IH クッキングヒーターでの ≤230°C–250°C の中低温・水気調理（湯沸かし・スープ・弱火煮込み）限定で使用できます。赤く光るラジエント/電気ガラストップ、空焚き、高温焼き付け、ブースト機能では絶対不可です。非磁性のため磁力は透過しますが、断熱で温度センサー反応が遅れ過熱時にガラスへ溶着します。強火焼き付けやメーカー保証維持には、清潔な鍋を持ち上げて直接置いてください。',
      table: [
        {
          aspect: '連続耐熱上限',
          item1Value: '制限あり：~230°C–250°C（超過で焦げ・ガラス溶着）',
          item2Value: '高温対応：結晶化ガラスは ~700°C の熱勾配に耐え強火可',
        },
        {
          aspect: 'ラジエント式ガラスヒーター適性',
          item1Value: '火災危険：赤く発熱するラジエント・電熱式は絶対使用不可',
          item2Value: '全方式対応：IH とラジエント双方に適合',
        },
        {
          aspect: '傷・滑り防止',
          item1Value: '優秀：鋳鉄底の擦り傷や弱火の吹きこぼれ汚れを保護',
          item2Value: '注意：塩粒や引きずりで恒久的な傷が残る恐れ',
        },
        {
          aspect: '温度センサー精度・ブースト',
          item1Value: '断熱遅延：エラー表示や過熱保護遅れの原因になり得る',
          item2Value: '最適：鍋底直結でサーミスターが正確に検知',
        },
        {
          aspect: 'メーカー保証への影響',
          item1Value: '要確認：一部メーカーは社外マット使用で保証対象外',
          item2Value: 'UL 858 および全メーカー仕様に100%適合',
        },
      ],
      item1Pros: [
        '非磁性シリコーンとガラス繊維は IH の磁力線を遮らない。',
        '鋳鉄鍋底や塩粒による高価なトッププレートの傷を防止。',
        '軽いステンレス鍋の滑りを抑え混ぜやすい。',
        '低温調理の汚れは食洗機で丸洗い可能。',
      ],
      item2Pros: [
        '焼き付け・揚げ物・空予熱・ブースト機能の唯一の安全な方法。',
        'シリコーン劣化臭や溶着トラブルのリスクゼロ。',
        '温度検知の応答精度とメーカー保証を完全維持。',
        '断熱層ゼロで沸騰が最速。',
      ],
      useCases: [
        'IH で湯沸かし・スープ・おかゆ等の中低温湿式調理（≤230°C）のみ薄型マットを使用。',
        '予熱・肉焼き・揚げ物・ブースト前には必ず外す。',
        'ラジエント式コンロでは必ずマットなしで直接調理。',
      ],
      safetyNotes: [
        '警告：赤く光るラジエント式コンロではシリコーンマットが即座に発煙・溶融・発火します。',
        '空鍋を載せて加熱すると数秒で 260°C–300°C を超えガラスに固着します。',
        'Bosch・Miele・GE など各社はセンサー上のシート類使用を非推奨としています。',
      ],
      faqs: [
        {
          question: 'シリコーンマットは IH の加熱を妨げますか？',
          answer: '磁力は透過しますが、鍋底とトップの間の断熱層が過熱防止センサーの検知を遅らせます。',
        },
        {
          question: '普通の電気ガラストップ（ラジエント）にも使えますか？',
          answer: 'いいえ。ラジエントはガラス表面を 500°C 以上に加熱するため溶融・火災の原因になります。',
        },
        {
          question: 'マットが茶色く焦げたり溶けた理由は？',
          answer: '空予熱やブースト、焼き付けで鍋底が 250°C–300°C を超えたためです。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'ガラス繊維芯シリコーン IH マット vs. 無保護結晶化ガラス',
          threshold: 'マット上限：~230°C–250°C | ガラス熱勾配：~700°C',
          details: '湿式低温では磁力透過するが、センサー遅延と空鍋溶着リスクを伴う。',
        },
        safetyStandard: {
          organization: 'UL / IEC / 各家電メーカー',
          standard: 'UL 858、IEC 60335-2-6 および IH 取扱説明書',
          citation: 'IH 中低温湿式調理限定およびラジエント式での厳禁を明示。',
        },
        applianceSpecs: {
          parameter: 'IH ガラストップ安全保護手順',
          guideline: 'マットは ≤230°C 湿式調理のみ；焼き付けやブーストは直置きし鍋は引きずらず持ち上げる。',
        },
      },
      relatedComparisons: [
        'induction-adapter-plate-vs-induction-ready-cookware',
        'cast-iron-vs-stainless-steel-glass-cooktop',
      ],
      relatedItems: [
        '/tools/induction-cooktop-delamination-modeler/',
        '/tools/induction-cookware-compatibility-checker/',
        '/tools/glass-cooktop-fracture-simulator/',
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
    const filtered = existing.filter((c) => !wave121Slugs.includes(c.slug));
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
  const missingKeys = wave121Slugs.filter((slug) => !Object.prototype.hasOwnProperty.call(currentSpecs, slug));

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
    console.log('[compare.cjs] All 5 Wave 121 technicalSpecs entries already present.');
  }
}

if (require.main === module) {
  run();
}

module.exports = { wave121Slugs, DATA_BY_LOCALE };
