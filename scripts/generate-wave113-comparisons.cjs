'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave113Slugs = [
  'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
  'ro-reverse-osmosis-vs-activated-carbon-pitcher-pfas-lead',
  'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
  'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
  'quartz-countertop-vs-granite-countertop-silicosis-radon-safety',
];

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
      category: 'appliance-safety',
      item1: 'Commercial Tilting Braising Pan (Tilt Skillet / Direct-Heated Flat Deck)',
      item2: 'Commercial Steam-Jacketed Kettle (ASME Section VIII Indirect Steam Vessel)',
      winner: 'depends',
      verdict:
        'Tilting braising pans (tilt skillets) and steam-jacketed kettles serve complementary commercial roles under NSF/ANSI 4 and ASME Boiler & Pressure Vessel Code Section VIII, Division 1. A tilting braising pan uses a thick 3/8-to-5/8-inch clad stainless or steel deck heated directly from below (250°F–450°F) for high-heat searing, browning, shallow frying, and braising, requiring strict trunnion-tilt interlocks (UL 197) and splash-guard pouring into shallow hotel pans. A steam-jacketed kettle surrounds an inner 316L stainless bowl with a 15–50 PSI saturated-steam jacket (250°F–298°F), eliminating hot spots and scorching for high-viscosity stocks, sauces, custards, and chili—provided the pressure-relief valve (PRV), sight glass, and condensate trap are inspected per ASME/NBIC rules.',
      table: [
        {
          aspect: 'Heat Transfer & Surface Temperature',
          item1Value: 'DIRECT BOTTOM DECK (250°F–450°F): Ideal for Maillard searing & browning; higher scorching risk on thick dairy/starch sauces',
          item2Value: 'INDIRECT STEAM JACKET (250°F–298°F @ 15–50 PSI): Uniform 360° wall heating; virtually zero scorching or hot spots',
        },
        {
          aspect: 'Primary Governing Safety Codes',
          item1Value: 'NSF/ANSI 4, UL 197 / ANSI Z83.11: Focuses on tilt-interlock cutoff, burner/element thermal limit, and NSF cleanability',
          item2Value: 'ASME BPVC Section VIII Div 1 + NSF/ANSI 4: Certified pressure vessel with calibrated spring-loaded PRV and vacuum breaker',
        },
        {
          aspect: 'Pouring & Scald / Splash Hazard',
          item1Value: 'MODERATE-HIGH: Wide flat lip pours rapidly; requires slow gear-driven tilt wheel and splash-shielded floor trough',
          item2Value: 'CONTROLLED: Either tangent draw-off valve (2"–3" sanitary butterfly/ball valve) or geared trunnion lip for smooth transfer',
        },
        {
          aspect: 'Chemical & Acidic Food Compatibility',
          item1Value: '304/316 CLAD DECK: Resists short braises; prolonged high-acid simmering requires 316L stainless to prevent pitting',
          item2Value: '316L MOLYBDENUM LINER STANDARD: Superior resistance to tomato, vinegar, and high-salt reductions under prolonged simmer',
        },
        {
          aspect: 'Rapid Cooling & HACCP Danger Zone (135°F→70°F→41°F)',
          item1Value: 'POOR IN-PAN COOLING: Thick thermal mass retains heat; must transfer to ≤2-inch hotel pans or blast chiller immediately',
          item2Value: 'EXCELLENT (CHILLED-WATER JACKET): Dual-purpose kettles circulate cold water/glycol through jacket after venting steam',
        },
      ],
      item1Pros: [
        'Replaces griddle, fry pan, braiser, and shallow steamer in one footprint (250°F–450°F).',
        'No pressurized steam jacket or ASME Section VIII pressure-vessel annual inspection required.',
        'Wide flat deck simplifies scraping fond, deglazing, and pan-searing proteins at scale.',
        'Open-top geometry allows immediate visual inspection and easy deck scrubbing.',
      ],
      item2Pros: [
        'Uniform 360° indirect steam heating prevents scorching of roux, béchamel, and tomato bases.',
        '316L stainless inner bowl resists acidic pitting and chloride corrosion.',
        'Tangent draw-off valve enables closed-transfer pumping without lifting heavy hot liquids.',
        'Cold-water jacket option accelerates FDA Food Code § 3-501.14 two-stage cooling.',
      ],
      useCases: [
        'Choose a tilting braising pan for batch searing, carnitas, stir-fries, and shallow braises.',
        'Choose a steam-jacketed kettle for stocks, soups, sauces, oatmeal, and cook-chill operations.',
        'Never stand directly in front of the pour lip or draw-off valve when venting or tilting above 160°F.',
      ],
      safetyNotes: [
        'Test the kettle ASME pressure-relief valve (PRV) lever periodically and never plug or cap a weeping relief valve.',
        'Verify tilting braising pan burner/element automatic shutoff engages as soon as the pan tilts past 5°–10°.',
        'Transfer cooked batches to shallow pans or activate jacket cooling immediately to clear 135°F→70°F within 2 hours.',
      ],
      faqs: [
        {
          q: 'Why is a steam-jacketed kettle safer for thick sauces than a tilt skillet?',
          a: 'A steam jacket wraps the bowl in saturated steam (typically 15–50 PSI, 250°F–298°F), so wall temperature never spikes to 450°F+. That prevents carbonized scorching and sudden steam-pocket eruption ("volcanoing") in thick chili or polenta.',
        },
        {
          q: 'What safety certifications should a commercial tilting braising pan carry?',
          a: 'Look for NSF/ANSI 4 (commercial cooking sanitation), UL 197 (electric) or ANSI Z83.11 / CSA (gas), and a verified tilt-cutoff microswitch that kills heat before the pan pours.',
        },
        {
          q: 'Can you cool food directly inside a tilting braising pan?',
          a: 'No. The heavy clad deck retains massive thermal energy and keeps food in the 135°F–41°F bacterial danger zone too long. Always decant into shallow ≤2-inch stainless pans or use an ice-wand/blast chiller.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Direct Clad Deck (250–450°F) vs. Saturated Steam Jacket (15–50 PSI / 250–298°F)',
          threshold: 'Tilt cutoff at 5°–10° tilt | Kettle PRV calibrated to MAWP (15–50 PSI)',
          details: 'Direct braising decks enable Maillard browning above 300°F; ASME Section VIII steam jackets cap wall temp at saturation for zero-scorch simmering.',
        },
        safetyStandard: {
          organization: 'ASME / NSF International / UL',
          standard: 'ASME BPVC Section VIII Div 1, NSF/ANSI 4 & UL 197',
          citation: 'Governs pressure-vessel relief valves, 304/316L food-contact metallurgy, and tilt-interlock thermal shutoffs.',
        },
        applianceSpecs: {
          parameter: 'Batch Transfer & FDA § 3-501.14 Cooling Protocol',
          guideline: 'Verify tilt-cutoff switch daily, inspect kettle PRV & condensate trap, and cool cooked food 135°F→70°F in ≤2h and →41°F in ≤6h.',
        },
      },
      relatedComparisons: [
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
        'chlorine-bleach-vs-quat-sanitizer-food-surfaces',
      ],
      relatedItems: ['stainless-steel-pan', 'cast-iron-skillet'],
    },
    {
      slug: 'ro-reverse-osmosis-vs-activated-carbon-pitcher-pfas-lead',
      category: 'appliance-safety',
      item1: 'Point-of-Use Reverse Osmosis (NSF/ANSI 58 RO System)',
      item2: 'Activated Carbon / Ion-Exchange Filter Pitcher (NSF/ANSI 53 & 42)',
      winner: 'item1',
      verdict:
        'Under EPA’s 2024 National Primary Drinking Water Regulation for PFAS (4.0 ppt MCL for PFOA and PFOS) and the Lead and Copper Rule Improvements (10 ppb action level), NSF/ANSI 58 Reverse Osmosis (RO) is decisively superior for broad-spectrum contaminant removal. Its 0.0001-micron thin-film composite (TFC) membrane rejects >90–99% of both long-chain and stubborn short-chain PFAS (GenX, PFBS), dissolved lead, arsenic V, fluoride, nitrates, and microplastics. Standard NSF/ANSI 53 activated-carbon/ion-exchange pitchers are convenient, zero-waste-water, and effective for chlorine taste, VOCs, and certified lead—but their limited bed depth allows rapid breakthrough of short-chain PFAS and cannot remove dissolved nitrates, arsenic, or fluoride.',
      table: [
        {
          aspect: 'Pore / Rejection Mechanism',
          item1Value: '0.0001 µm TFC MEMBRANE + CARBON PRE/POST: Physical size-exclusion + charge repulsion rejects ions & tiny organics',
          item2Value: 'GRANULAR ACTIVATED CARBON (GAC) + ION EXCHANGE: Adsorption-only (~0.5–5 µm); relies on contact time',
        },
        {
          aspect: 'PFAS (PFOA, PFOS & Short-Chain GenX/PFBS)',
          item1Value: '>90%–99% REMOVAL (NSF/ANSI 58): Consistently reduces PFAS below EPA 4.0 ppt MCL across membrane life',
          item2Value: 'VARIABLE (NSF/ANSI 53 P473): Good on PFOA/PFOS when fresh, but short-chain PFAS break through early if overdue',
        },
        {
          aspect: 'Dissolved Lead, Arsenic V & Fluoride',
          item1Value: '95%–99% REMOVAL: Strips dissolved ionic lead, pentavalent arsenic, nitrates, and fluoride simultaneously',
          item2Value: 'LEAD ONLY IF NSF/ANSI 53 CERTIFIED: Standard NSF 42 taste pitchers do NOT remove lead, arsenic, or fluoride',
        },
        {
          aspect: 'Microbial / Biofilm Risk on Neglected Filters',
          item1Value: 'LOW-MODERATE: Closed pressurized system; sanitize storage tank annually & replace pre-filters every 6–12 months',
          item2Value: 'HIGH IF LEFT AT ROOM TEMP: Open-air reservoir loses chlorine residual; replace every 40 gal / 2 months & refrigerate',
        },
        {
          aspect: 'Wastewater & Mineral Content',
          item1Value: '1:1 TO 3:1 DRAIN RATIO: Strips beneficial Ca²⁺/Mg²⁺ (slightly acidic pH ~6.0–6.5 unless remineralized)',
          item2Value: 'ZERO WASTEWATER: Retains natural calcium/magnesium electrolytes and neutral pH',
        },
      ],
      item1Pros: [
        'Certified under NSF/ANSI 58 for >90–99% removal of PFOA, PFOS, short-chain PFAS, arsenic V, and nitrates.',
        '0.0001-micron membrane blocks microplastics and nanoplastics down to the sub-nanometer scale.',
        'Consistent performance across 12–24 months before membrane replacement.',
        'Optional calcite/corosex post-filter restores alkaline Ca²⁺/Mg²⁺ taste and neutral pH.',
      ],
      item2Pros: [
        'Zero installation, zero wastewater, and low upfront cost ($30–$60).',
        'Retains natural calcium and magnesium minerals.',
        'NSF/ANSI 53 models effectively reduce lead and chlorine byproducts when replaced on schedule.',
        'Ideal for renters or secondary refrigerator water.',
      ],
      useCases: [
        'Choose NSF/ANSI 58 RO if your municipal report or private well shows PFAS, arsenic, nitrates, or high TDS.',
        'Choose an NSF/ANSI 53 (not just 42) carbon/ion-exchange pitcher for basic chlorine taste and certified lead reduction in rentals.',
        'Refrigerate carbon pitchers and never exceed the manufacturer’s gallon/day limit to prevent contaminant "dumping".',
      ],
      safetyNotes: [
        'Verify the exact NSF/ANSI certification number: NSF 42 is aesthetic chlorine/taste ONLY and does not remove lead or PFAS.',
        'Once activated carbon removes chlorine, standing room-temperature pitcher water can grow heterotrophic bacteria within 48–72 hours.',
        'If using RO for infant formula, ensure the system is sanitized regularly and follow pediatric water-boiling guidance for <2-month infants.',
      ],
      faqs: [
        {
          q: 'Does a standard Brita or carbon pitcher remove PFAS and lead?',
          a: 'Only pitchers explicitly certified to NSF/ANSI 53 (for lead and PFOA/PFOS) remove them. Basic NSF/ANSI 42 pitchers only remove chlorine taste and odor. Even certified pitchers struggle with ultra-short-chain PFAS compared to NSF/ANSI 58 RO.',
        },
        {
          q: 'Is reverse osmosis water unsafe to drink because it lacks minerals?',
          a: 'No. The WHO notes that food—not drinking water—provides >95% of daily calcium and magnesium. However, an inline calcite remineralizer raises RO pH from ~6.2 back to ~7.2–7.8 and prevents acidic taste or copper-pipe corrosion.',
        },
        {
          q: 'Can an old carbon pitcher release trapped toxins back into water?',
          a: 'Yes. Once carbon adsorption sites saturate, competitive ions can displace previously bound organics and PFAS ("chromatographic peaking" or dumping), making on-time filter replacement critical.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '0.0001 µm TFC RO Membrane vs. Granular Activated Carbon / Ion-Exchange Media',
          threshold: 'EPA PFAS MCL: 4.0 ppt (PFOA/PFOS) | EPA Lead Action Level: 10 ppb',
          details: 'RO rejects dissolved ions, short-chain PFAS, arsenic V, and microplastics; GAC pitchers rely on adsorption kinetics and saturate rapidly under high TDS.',
        },
        safetyStandard: {
          organization: 'US EPA / NSF International',
          standard: 'NSF/ANSI 58 (RO), NSF/ANSI 53 (Health Effects) & NSF/ANSI 42 (Aesthetic)',
          citation: 'Distinguishes true heavy-metal/PFAS reduction (NSF 58 & 53) from taste/odor-only carbon filtration (NSF 42).',
        },
        applianceSpecs: {
          parameter: 'Filter Replacement & Biofilm Control Schedule',
          guideline: 'Replace RO pre-filters every 6–12 mo & membrane every 2–3 yr; replace pitcher cartridges every 40 gal / 2 mo and store chilled.',
        },
      },
      relatedComparisons: [
        'chlorine-bleach-vs-quat-sanitizer-food-surfaces',
        'platinum-silicone-vs-natural-latex-baby-bottle-nipples',
      ],
      relatedItems: ['hydroflask', 'stanley-cup'],
    },
    {
      slug: 'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
      category: 'cooking-method',
      item1: 'Bare Carbon Steel Wok (1.5–2.0 mm Seasoned Iron-Carbon Alloy)',
      item2: 'PTFE / Ceramic Nonstick Coated Wok',
      winner: 'item1',
      verdict:
        'For authentic high-heat stir-frying (*wok hei*), bare 1.5–2.0 mm carbon steel is the undisputed safety and performance winner. True stir-frying pushes wok surface temperatures to 550°F–750°F (288°C–399°C) over high-BTU burners so water flashes off instantly without steaming. At those temperatures, PTFE (Teflon) nonstick coatings begin thermal decomposition (>500°F/260°C), releasing fluoropolymer fumes capable of causing polymer fume fever in humans and rapid lethality in pet birds—while sol-gel ceramic coatings suffer thermal-shock micro-cracking and lose release within months. Seasoned carbon steel polymerizes cooking oil into a self-healing patina that thrives above 600°F, tolerates metal spatulas, and adds trace bioavailable iron.',
      table: [
        {
          aspect: 'Maximum Safe Surface Temperature',
          item1Value: '750°F+ (400°C+): Safe for high-BTU gas, induction, and open flame with zero synthetic off-gassing',
          item2Value: '≤450°F–500°F (232°C–260°C): PTFE off-gasses >500°F; ceramic loses nonstick matrix >450°F',
        },
        {
          aspect: 'Thermal Fume & Polymer Toxicity Risk',
          item1Value: 'ZERO SYNTHETIC FUMES: Only oil smoke-point aldehydes if oil is overheated dry',
          item2Value: 'HIGH ON HIGH-BTU BURNERS: Overheated PTFE releases fluoropolymer particulates & TFE/PFIB gases',
        },
        {
          aspect: 'Metal Spatula (Chuan) Compatibility',
          item1Value: '100% COMPATIBLE: Steel chuan glides cleanly without toxic flaking; minor scratches re-season naturally',
          item2Value: 'PROHIBITED: Metal spatulas gouge coating, shedding PTFE/ceramic micro-flakes into food',
        },
        {
          aspect: 'Acidic Simmering (Tomato, Vinegar, Tamarind)',
          item1Value: 'STRIPPING RISK: Prolonged acidic braises dissolve seasoning patina & impart metallic taste; use stainless for long simmers',
          item2Value: 'CHEMICALLY INERT (IF INTACT): Resists sweet-and-sour glazes at low-to-medium heat until coating degrades',
        },
        {
          aspect: 'Lifespan & Cost-per-Year',
          item1Value: 'DECADE-PLUS / LIFETIME: Never wears out; improves with every stir-fry',
          item2Value: '6–24 MONTHS UNDER WOK HEAT: Thin nonstick woks warp and lose release rapidly',
        },
      ],
      item1Pros: [
        'Withstands 600°F–750°F+ wok burners with zero synthetic coating breakdown or fluoropolymer fumes.',
        'Lightweight 1.5–2.0 mm gauge heats and cools instantaneously for crisp vegetables.',
        'Compatible with traditional steel wok spatulas and bamboo brushes.',
        'Naturally self-healing polymerized oil patina contains zero PFAS, PFOA, or nanoparticles.',
      ],
      item2Pros: [
        'Requires zero initial bluing or seasoning before first use.',
        'Low-oil egg scrambles and sticky sweet-and-sour glazes release easily at medium heat (<400°F).',
        'Will not rust if air-dried after washing.',
      ],
      useCases: [
        'Choose bare carbon steel for any high-heat stir-fry, dry-frying, or high-BTU gas/induction wok cooking.',
        'Reserve a nonstick pan strictly for low-to-medium heat (<400°F) eggs or delicate fish—never high-heat wok searing.',
        'Pair high-heat carbon steel stir-frying with a vented range hood (≥250–400 CFM) and high-smoke-point oil (refined avocado, peanut, or canola).',
      ],
      safetyNotes: [
        'Never preheat an empty PTFE nonstick wok on high: dry pans cross 500°F in under 90 seconds.',
        'Keep pet birds (parrots, canaries) out of the kitchen area if using any PTFE cookware.',
        'Avoid overheating refined oils past their smoke point (~450°F–520°F) to minimize cytotoxic acrolein and aldehyde fumes.',
      ],
      faqs: [
        {
          q: 'Can you use a nonstick wok for stir-frying?',
          a: 'Only at medium heat (<400°F), which produces steamed rather than seared ingredients. True high-heat stir-frying exceeds 500°F, where PTFE coatings degrade and emit toxic fumes.',
        },
        {
          q: 'Is factory-coated carbon steel safe, or does it have PFAS?',
          a: 'Many carbon steel woks ship with a temporary food-grade beeswax or soybean oil rust-preventive coat—scrub it off with hot soapy water and season with high-heat oil. Avoid "nonstick carbon steel" pans unless verified PTFE-free.',
        },
        {
          q: 'What oil is safest for high-heat carbon steel wok cooking?',
          a: 'Use high-smoke-point refined oils such as refined avocado (~520°F), refined peanut (~450°F), or refined safflower/canola (~450°F–475°F), and run your exhaust hood.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '1.5–2.0 mm Carbon Steel (750°F+ Safe) vs. PTFE/Sol-Gel Coating (450–500°F Ceiling)',
          threshold: 'PTFE pyrolysis onset: >500°F (260°C) | Refined avocado oil smoke point: ~520°F (271°C)',
          details: 'High-BTU stir-frying exceeds fluoropolymer thermal ceilings in <90 seconds dry; bare carbon steel forms an inert polymerized lipid patina.',
        },
        safetyStandard: {
          organization: 'FDA / ACGIH / NSF',
          standard: '21 CFR 175.300 (Resinous/Polymeric Coatings) & ASHRAE 62.2 Exhaust Ventilation',
          citation: 'Establishes thermal stability limits for fluoropolymer coatings and mandatory kitchen exhaust capture for high-heat oil aerosols.',
        },
        applianceSpecs: {
          parameter: 'High-Heat Stir-Fry & Ventilation Protocol',
          guideline: 'Blue and season bare carbon steel once, cook with ≥450°F smoke-point oil, run vented range hood, and never dry-preheat PTFE >450°F.',
        },
      },
      relatedComparisons: [
        'instant-read-probe-vs-infrared-thermometer-food-safety',
        'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling',
      ],
      relatedItems: ['wok', 'carbon-steel-pan', 'non-stick-pan'],
    },
    {
      slug: 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
      category: 'container-material',
      item1: 'Multi-Ply Clad 18/10 (304/316) Stainless Steel Cookware',
      item2: 'Hard-Anodized Aluminum Cookware (Type III Anodic Oxide)',
      winner: 'item1',
      verdict:
        'Multi-ply clad 18/10 (304 or 316) stainless steel is the safer, longer-lasting choice for acidic reductions, dishwasher cleanup, and induction ranges. It encapsulates an aluminum or copper heat-spreading core inside non-reactive chromium-nickel stainless steel, preventing acidic tomato or wine sauces from contacting raw aluminum—while lasting decades without surface wear. Hard-anodized aluminum (electrochemically thickened Al₂O₃ layer) conducts heat rapidly and resists corrosion far better than bare aluminum, yet two caveats limit it: most retail "hard-anodized" pans still rely on an interior PTFE/ceramic nonstick coating that wears out in 2–4 years, and bare unsealed anodized surfaces degrade in alkaline dishwasher detergents or prolonged high-acid simmers.',
      table: [
        {
          aspect: 'Food-Contact Surface Chemistry',
          item1Value: '18/10 (304) OR 316Ti STAINLESS STEEL: Inert passive Cr₂O₃ layer; zero aluminum food contact',
          item2Value: 'Al₂O₃ OXIDE OR PTFE TOPCOAT: Bare Type III oxide is hard but porous unless sealed; most retail pans add PTFE',
        },
        {
          aspect: 'Acidic Food Leaching (Tomato, Citrus, Vinegar)',
          item1Value: 'MINIMAL (TRACE Ni/Cr ONLY IN NEW/ABRADED PANS): Safe for multi-hour marinara & wine reductions',
          item2Value: 'LOW WHEN INTACT, RISES IF SCRATCHED/ETCHED: Acidic simmers slowly pit exposed aluminum (>EFSA 1 mg/kg bw/wk TWI)',
        },
        {
          aspect: 'Dishwasher & Alkaline Detergent Tolerance',
          item1Value: 'DISHWASHER SAFE: Resists alkaline dishwasher tabs without chalking or pitting',
          item2Value: 'HAND-WASH ONLY: High-pH dishwasher detergents strip the anodized oxide layer and cause white pitting',
        },
        {
          aspect: 'Induction Compatibility',
          item1Value: 'YES (430 FERRITIC EXTERIOR CLADDING): Works seamlessly on all induction cooktops',
          item2Value: 'ONLY WITH BONDED STEEL PLATE: Pure aluminum is non-magnetic and will not heat on induction',
        },
        {
          aspect: 'Expected Service Life',
          item1Value: '25+ YEARS / LIFETIME: Restorable with Bar Keepers Friend (oxalic acid)',
          item2Value: '3–7 YEARS (IF PTFE-COATED): Disposable once interior nonstick wears',
        },
      ],
      item1Pros: [
        'Encapsulated aluminum core delivers even heating with zero aluminum exposure to food.',
        'Resists acidic tomato, wine, and citrus reductions without pitting or metallic off-flavors.',
        'Dishwasher safe and compatible with induction, gas, electric, and oven broiling (>600°F).',
        'Lifetime durability; surface discoloration buffs clean without losing performance.',
      ],
      item2Pros: [
        'Superior thermal conductivity-to-weight ratio compared to heavy 5-ply stainless steel.',
        'Type III anodization is ~30% harder than stainless steel against surface abrasion.',
        'Often more affordable upfront than premium tri-ply stainless sets.',
      ],
      useCases: [
        'Choose clad 18/10 stainless steel as your primary everyday cookware for sauces, braises, searing, and boiling.',
        'Choose bare (uncoated) or verified PTFE-free hard-anodized aluminum only if you hand-wash gently and prioritize lighter weight.',
        'Never put hard-anodized aluminum in the dishwasher—alkaline detergents rapidly etch the protective Al₂O₃ film.',
      ],
      safetyNotes: [
        'Check product specs carefully: ~90% of "hard-anodized" skillets sold today actually have a PTFE or ceramic nonstick interior.',
        'If you have a severe nickel allergy, opt for 18/0 (430) nickel-free stainless or enameled cast iron rather than 18/10 (304) for long acidic simmers.',
        'Discard any anodized pan whose interior surface shows silvery bare-aluminum pitting.',
      ],
      faqs: [
        {
          q: 'Is hard-anodized aluminum safe without nonstick coating?',
          a: 'Yes, intact Type III anodized aluminum oxide (Al₂O₃) is stable and minimally reactive, though it is not naturally nonstick. However, alkaline dishwasher detergents and long acidic simmers can etch the oxide layer.',
        },
        {
          q: 'Does clad stainless steel leach aluminum into food?',
          a: 'No. In tri-ply or 5-ply clad stainless steel, the aluminum layer is completely sealed inside the 304/430 stainless steel walls (only occasionally visible at the outer rim) and never touches food.',
        },
        {
          q: 'Why did my hard-anodized pan turn chalky gray after the dishwasher?',
          a: 'Automatic dishwasher detergents have high pH (10–12) and silicates that chemically strip the anodized aluminum oxide layer, exposing raw aluminum.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Sealed 304/316L Stainless Cladding vs. Type III Anodized Al₂O₃ (~25–50 µm)',
          threshold: 'EFSA Aluminum TWI: 1 mg/kg bw/week | Stainless safe >600°F vs. PTFE-lined anodized ≤500°F',
          details: 'Clad stainless isolates the conductive aluminum core from acidic foods and alkaline detergents; anodized aluminum fails under high-pH dishwasher cycles.',
        },
        safetyStandard: {
          organization: 'EFSA / Council of Europe / NSF',
          standard: 'EFSA 2008 Aluminum TWI, CoE Metals & Alloys Resolution CM/Res(2013)9 & NSF/ANSI 51',
          citation: 'Sets tolerable weekly aluminum intake (1 mg/kg bw) and specific release limits (SRLs) for nickel/chromium in food-contact stainless alloys.',
        },
        applianceSpecs: {
          parameter: 'Acidic Simmer & Cleaning Protocol',
          guideline: 'Use clad 304/316 stainless for tomato/vinegar reductions and dishwasher cycles; hand-wash hard-anodized aluminum with neutral pH soap.',
        },
      },
      relatedComparisons: [
        'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
        'tempered-opal-glass-vs-melamine-kids-dinnerware',
      ],
      relatedItems: ['stainless-steel-pan', 'aluminum-pan', 'non-stick-pan'],
    },
    {
      slug: 'quartz-countertop-vs-granite-countertop-silicosis-radon-safety',
      category: 'container-material',
      item1: 'Natural Granite Countertop (Sealed Igneous Stone)',
      item2: 'Engineered Quartz Countertop (Resin-Bound Crushed Silica)',
      winner: 'depends',
      verdict:
        'For finished homeowner kitchen food-prep use, both sealed granite and engineered quartz are safe, NSF/ANSI 51-compatible food-contact surfaces—with granite excelling at high heat (>500°F) and quartz offering zero-porosity antimicrobial ease. However, their upstream occupational and environmental profiles differ sharply: engineered quartz typically contains 85%–93% crystalline silica bound in polyester resin, driving severe accelerated silicosis outbreaks among dry-cutting fabricators (leading Australia to ban engineered stone in 2024 and Cal/OSHA to enforce strict wet-cutting emergency standards). Meanwhile, natural granite contains 20%–45% silica and trace uranium/thorium, though EPA and AAPG studies confirm 99%+ of residential granite slabs emit negligible radon (<0.1–0.4 pCi/L) compared to soil gas.',
      table: [
        {
          aspect: 'Crystalline Silica & Fabricator Silicosis Risk',
          item1Value: '20%–45% NATURAL QUARTZ: Lower silica dust load; still requires wet-cutting & HEPA/respirator PPE',
          item2Value: '85%–93% CRYSTALLINE SILICA: Severe accelerated silicosis hazard if dry-cut/polished without wet suppression',
        },
        {
          aspect: 'Porosity & Bacterial / Mold Resistance',
          item1Value: 'MICRO-POROUS (REQUIRES SEALING): Needs penetrating fluoropolymer/silane sealer every 1–2 years',
          item2Value: 'NON-POROUS (ZERO SEALING): Resin matrix blocks moisture, raw meat juices, and staining permanently',
        },
        {
          aspect: 'Heat & Scorch Resistance (Hot Pans)',
          item1Value: 'HIGH (>1,200°F MINERAL MELT): Tolerates brief hot-pan contact (trivet still advised against thermal shock)',
          item2Value: 'MODERATE (~300°F RESIN LIMIT): Hot skillets or slow cookers can yellow, crack, or scorch polyester resin',
        },
        {
          aspect: 'Radon & Trace Radiation Concern',
          item1Value: 'NEGLIGIBLE IN 99%+ SLABS: Typical contribution <0.1 pCi/L (vs. EPA 4.0 pCi/L home action level)',
          item2Value: 'VIRTUALLY ZERO: Manufactured from purified quartz sand and polymer resin',
        },
        {
          aspect: 'Sanitizer & Acid Chemical Tolerance',
          item1Value: 'SENSITIVE TO BLEACH/VINEGAR ON SEALER: Use pH-neutral cleaner; acids/bleach strip sealer over time',
          item2Value: 'AVOID HIGH-pH BLEACH/DRAIN CLEANERS: Alkaline >pH 10 or solvents (acetone) dull/etch resin binder',
        },
      ],
      item1Pros: [
        'Withstands high kitchen heat far better than resin-bound engineered quartz.',
        'Lower crystalline silica content (20%–45%) than conventional engineered quartz (85%–93%).',
        'Zero synthetic polyester resin or VOC off-gassing.',
        'Can be polished and re-sealed indefinitely over decades.',
      ],
      item2Pros: [
        '100% non-porous surface requires zero annual sealing and resists raw meat juice absorption.',
        'Virtually zero trace uranium/thorium or radon emissions.',
        'Uniform, predictable pattern and easy daily soap-and-water sanitizing.',
        'Newer low-silica (<10%–40% crystalline silica) recycled-glass formulations reduce fabrication risk.',
      ],
      useCases: [
        'Choose sealed granite if you cook at high heat near ovens/cooktops and want zero resin scorching.',
        'Choose NSF/ANSI 51-certified low-silica engineered quartz (verified wet-fabricated) if you want zero-maintenance non-porous food prep.',
        'Always verify your fabricator uses wet-sawing, local exhaust ventilation, and OSHA-compliant silica dust controls.',
      ],
      safetyNotes: [
        'NEVER dry-cut, drill, or sand either stone indoors at home—respirable crystalline silica (<10 µm) causes irreversible lung fibrosis.',
        'Never place a hot slow cooker, air fryer, or skillet directly onto engineered quartz—thermal expansion cracks the resin.',
        'Test your home basement/ground-floor air with an EPA-approved radon kit; soil—not countertops—is the primary radon source.',
      ],
      faqs: [
        {
          q: 'Is an engineered quartz countertop toxic to prepare food on?',
          a: 'No. Once cured and installed, the crystalline silica is locked inside a solid polyester resin matrix and cannot become airborne during normal kitchen wiping or food prep. The silicosis hazard applies strictly to cutting, grinding, and polishing dust.',
        },
        {
          q: 'Do granite countertops emit dangerous levels of radon?',
          a: 'Rarely. Peer-reviewed testing (including US EPA and Health Physics studies) shows the vast majority of commercial granites contribute well under 0.1 pCi/L to indoor air—far below the EPA 4.0 pCi/L action level.',
        },
        {
          q: 'Can a hot air fryer or slow cooker crack a quartz countertop?',
          a: 'Yes. Prolonged radiant heat (>150°F–300°F) from slow cookers, electric roasters, or hot skillets can thermally shock and discolor the polyester resin binder in quartz. Always use an insulated trivet.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Natural Granite (20–45% Silica, >1,200°F) vs. Engineered Quartz (85–93% Silica, ~300°F Resin Limit)',
          threshold: 'OSHA Silica PEL: 50 µg/m³ (8-hr TWA) | EPA Radon Action Level: 4.0 pCi/L',
          details: 'Finished slabs are safe for food contact; high silica dust risk occurs during dry fabrication, while quartz resin yellows/cracks under >300°F radiant heat.',
        },
        safetyStandard: {
          organization: 'OSHA / US EPA / NSF International',
          standard: 'OSHA 29 CFR 1926.1153 / Cal/OSHA ETS, EPA Radon 4.0 pCi/L & NSF/ANSI 51',
          citation: 'Regulates respirable crystalline silica exposure during fabrication, indoor radon action thresholds, and non-porous food-zone sanitation.',
        },
        applianceSpecs: {
          parameter: 'Countertop Heat & Sealing Protocol',
          guideline: 'Use trivets under hot appliances on quartz, seal granite every 1–2 years with pH-neutral care, and forbid dry-cutting indoors.',
        },
      },
      relatedComparisons: [
        'chlorine-bleach-vs-quat-sanitizer-food-surfaces',
        'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
      ],
      relatedItems: ['ceramic-pan', 'plastic-cutting-board'],
    },
  ],
};

// Localized translations for es, pt, zh-cn, ja
DATA_BY_LOCALE.es = [
  {
    slug: 'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
    category: 'appliance-safety',
    item1: 'Sartén Basculante Comercial (Fuego Directo / Cubierta Plana)',
    item2: 'Marmita Comercial con Camisa de Vapor (ASME Sección VIII)',
    winner: 'depends',
    verdict:
      'Las sartenes basculantes comerciales y las marmitas con camisa de vapor cumplen funciones complementarias bajo NSF/ANSI 4 y ASME BPVC Sección VIII, División 1. Una sartén basculante utiliza una gruesa cubierta de acero inoxidable revestido calentada directamente por debajo (121°C–232°C / 250°F–450°F) para sellar, dorar y brasear, exigiendo enclavamiento de corte por inclinación (UL 197) y protección contra salpicaduras. Una marmita con camisa de vapor rodea un recipiente interior de acero 316L con vapor saturado a 15–50 PSI (121°C–148°C), eliminando puntos calientes y quemaduras en fondos, salsas y cremas—siempre que la válvula de alivio de presión (PRV) y la trampa de condensado se inspeccionen periódicamente.',
    table: [
      { aspect: 'Transferencia Térmica y Temperatura', item1Value: 'CUBIERTA DIRECTA (121°C–232°C): Ideal para sellado Maillard; mayor riesgo de quemado en salsas espesas', item2Value: 'CAMISA DE VAPOR INDIRECTA (121°C–148°C @ 15–50 PSI): Calentamiento uniforme 360°; casi cero quemado' },
      { aspect: 'Códigos de Seguridad Aplicables', item1Value: 'NSF/ANSI 4, UL 197 / ANSI Z83.11: Corte automático por inclinación y límite térmico', item2Value: 'ASME BPVC Sección VIII Div 1 + NSF/ANSI 4: Recipiente a presión certificado con válvula PRV' },
      { aspect: 'Riesgo de Vertido y Salpicaduras', item1Value: 'MODERADO-ALTO: Labio ancho de vertido rápido; requiere volante de engranaje lento', item2Value: 'CONTROLADO: Válvula tangencial de drenaje sanitario (2"–3") o labio basculante con engranaje' },
      { aspect: 'Compatibilidad con Alimentos Ácidos', item1Value: 'ACERO 304/316: Adecuado para braseados cortos; cocciones ácidas largas prefieren 316L', item2Value: 'RECUBRIMIENTO 316L ESTÁNDAR: Resistencia superior a tomate, vinagre y reducciones saladas' },
      { aspect: 'Enfriamiento Rápido HACCP (57°C→21°C→5°C)', item1Value: 'BAJO EN EQUIPO: La masa térmica retiene calor; trasvasar a bandejas ≤5 cm de inmediato', item2Value: 'EXCELENTE (CAMISA DE AGUA FRÍA): Circula agua fría/glicol por la camisa tras ventear vapor' },
    ],
    item1Pros: [
      'Reemplaza plancha, sartén, braseadora y vaporera en un solo equipo (121°C–232°C).',
      'No requiere inspecciones anuales de recipiente a presión ASME Sección VIII.',
      'La base plana facilita desglasar y sellar proteínas en grandes lotes.',
      'Geometría abierta de fácil inspección visual y limpieza directa.',
    ],
    item2Pros: [
      'Calentamiento indirecto 360° evita quemar roux, bechamel y bases de tomate.',
      'El recipiente interior 316L resiste picaduras por ácidos y cloruros.',
      'La válvula tangencial permite trasvase cerrado sin cargar líquidos calientes.',
      'La camisa de agua fría acelera el enfriamiento en dos etapas FDA § 3-501.14.',
    ],
    useCases: [
      'Elige sartén basculante para sellado por lotes, salteados y braseados poco profundos.',
      'Elige marmita de vapor para caldos, sopas, salsas y sistemas cook-chill.',
      'Nunca te sitúes frente al labio de vertido o válvula de drenaje por encima de 71°C.',
    ],
    safetyNotes: [
      'Prueba periódicamente la válvula de alivio de presión (PRV) ASME y nunca la bloquees.',
      'Verifica que el interruptor de corte apague quemadores/resistencias al inclinar 5°–10°.',
      'Trasvasa los lotes cocidos a bandejas poco profundas o activa la camisa fría para bajar de 57°C a 21°C en ≤2 h.',
    ],
    faqs: [
      { q: '¿Por qué es más segura una marmita de vapor para salsas espesas?', a: 'La camisa rodea el tazón con vapor saturado (15–50 PSI, 121°C–148°C), evitando picos de 230°C+ que carbonizan el fondo y generan erupciones repentinas de vapor.' },
      { q: '¿Qué certificaciones debe tener una sartén basculante comercial?', a: 'NSF/ANSI 4 en saneamiento, UL 197 (eléctrica) o ANSI Z83.11 (gas), y microinterruptor de corte térmico al inclinar.' },
      { q: '¿Se puede enfriar comida dentro de una sartén basculante?', a: 'No. Su gruesa base retiene calor en la zona de peligro (57°C–5°C). Trasvasa siempre a bandejas de ≤5 cm o usa abatidor.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Cubierta Directa (121–232°C) vs. Camisa de Vapor (15–50 PSI / 121–148°C)', threshold: 'Corte por inclinación 5°–10° | PRV calibrada a MAWP', details: 'La cubierta directa permite reacción de Maillard >150°C; el vapor ASME limita la pared a temperatura de saturación.' },
      safetyStandard: { organization: 'ASME / NSF International / UL', standard: 'ASME BPVC Sección VIII Div 1, NSF/ANSI 4 y UL 197', citation: 'Regula válvulas de alivio, metalurgia 304/316L y cortes térmicos por inclinación.' },
      applianceSpecs: { parameter: 'Protocolo de Trasvase y Enfriamiento FDA § 3-501.14', guideline: 'Verifica el corte por inclinación a diario, inspecciona la PRV y enfría 57°C→21°C en ≤2h y →5°C en ≤6h.' },
    },
    relatedComparisons: ['sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling', 'chlorine-bleach-vs-quat-sanitizer-food-surfaces'],
    relatedItems: ['stainless-steel-pan', 'cast-iron-skillet'],
  },
  {
    slug: 'ro-reverse-osmosis-vs-activated-carbon-pitcher-pfas-lead',
    category: 'appliance-safety',
    item1: 'Ósmosis Inversa Bajo Tarja (Sistema RO NSF/ANSI 58)',
    item2: 'Jarra con Filtro de Carbón Activado / Intercambio Iónico (NSF/ANSI 53 y 42)',
    winner: 'item1',
    verdict:
      'Bajo la Norma Nacional de Agua Potable 2024 de la EPA para PFAS (MCL de 4.0 ppt para PFOA y PFOS) y las mejoras de plomo (10 ppb), la ósmosis inversa (RO) certificada NSF/ANSI 58 es claramente superior. Su membrana TFC de 0.0001 micras rechaza >90%–99% de PFAS de cadena larga y corta (GenX, PFBS), plomo disuelto, arsénico V, fluoruro, nitratos y microplásticos. Las jarras NSF/ANSI 53 reducen cloro y plomo certificado, pero saturan rápido ante PFAS de cadena corta y no eliminan nitratos ni arsénico.',
    table: [
      { aspect: 'Mecanismo de Filtración / Rechazo', item1Value: 'MEMBRANA TFC 0.0001 µm + PRE/POST CARBÓN: Exclusión por tamaño y repulsión iónica', item2Value: 'CARBÓN ACTIVADO GRANULAR (GAC) + RESINA: Solo adsorción (~0.5–5 µm)' },
      { aspect: 'PFAS (PFOA, PFOS y Cadena Corta)', item1Value: '>90%–99% REMOCIÓN (NSF/ANSI 58): Reduce por debajo del límite EPA 4.0 ppt', item2Value: 'VARIABLE (NSF/ANSI 53 P473): Eficaz al inicio, pero PFAS cortos penetran si vence' },
      { aspect: 'Plomo Disuelto, Arsénico V y Fluoruro', item1Value: '95%–99% REMOCIÓN: Elimina plomo iónico, arsénico V, nitratos y fluoruro', item2Value: 'SOLO PLOMO SI ES NSF/ANSI 53: Las jarras NSF 42 NO eliminan plomo ni arsénico' },
      { aspect: 'Riesgo Microbiano / Biofilm', item1Value: 'BAJO-MODERADO: Sistema presurizado cerrado; sanitizar tanque anualmente', item2Value: 'ALTO A TEMP. AMBIENTE: Sin cloro residual crece bacteria; refrigerar y cambiar cada 2 meses' },
      { aspect: 'Agua de Rechazo y Minerales', item1Value: 'RELACIÓN 1:1 A 3:1: Elimina Ca²⁺/Mg²⁺ (pH ~6.0–6.5 sin remineralizador)', item2Value: 'CERO DESPERDICIO: Conserva calcio, magnesio y pH neutro' },
    ],
    item1Pros: [
      'Certificada NSF/ANSI 58 para >90%–99% de remoción de PFAS, arsénico V y nitratos.',
      'Membrana de 0.0001 micras bloquea micro y nanoplásticos.',
      'Rendimiento estable de 12–24 meses antes de cambiar la membrana.',
      'Post-filtro de calcita restaura Ca²⁺/Mg²⁺ y pH alcalino.',
    ],
    item2Pros: [
      'Sin instalación, cero agua de rechazo y bajo costo inicial.',
      'Conserva minerales naturales de calcio y magnesio.',
      'Modelos NSF/ANSI 53 reducen plomo y cloro si se reemplazan puntualmente.',
      'Ideal para inquilinos o agua fría de refrigerador.',
    ],
    useCases: [
      'Elige RO NSF/ANSI 58 si tu reporte municipal o pozo presenta PFAS, arsénico, nitratos o altos TDS.',
      'Elige jarra NSF/ANSI 53 (no solo 42) para sabor a cloro y reducción certificada de plomo en alquileres.',
      'Refrigera las jarras de carbón y respeta el límite de galones para evitar liberación de toxinas.',
    ],
    safetyNotes: [
      'Verifica el número exacto: NSF 42 es SOLO estética (cloro/sabor) y no elimina plomo ni PFAS.',
      'El agua filtrada sin cloro a temperatura ambiente desarrolla bacterias heterótrofas en 48–72 h.',
      'Para fórmula infantil (<2 meses), sigue la guía pediátrica de hervido y sanitiza el sistema RO.',
    ],
    faqs: [
      { q: '¿Una jarra común elimina PFAS y plomo?', a: 'Solo las certificadas explícitamente bajo NSF/ANSI 53 para plomo y PFOA/PFOS. Las jarras básicas NSF/ANSI 42 solo quitan sabor a cloro.' },
      { q: '¿Es dañino beber agua de ósmosis inversa sin minerales?', a: 'No. La OMS indica que los alimentos aportan >95% del calcio y magnesio diarios; un cartucho remineralizador ajusta el pH a ~7.2–7.8.' },
      { q: '¿Un filtro saturado puede devolver toxinas al agua?', a: 'Sí. Al saturarse los sitios de adsorción, otros iones desplazan compuestos retenidos, por lo que el reemplazo puntual es esencial.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Membrana TFC RO 0.0001 µm vs. Carbón Activado / Intercambio Iónico', threshold: 'EPA PFAS MCL: 4.0 ppt | Nivel Acción Plomo: 10 ppb', details: 'RO rechaza iones disueltos, PFAS cortos, arsénico V y microplásticos.' },
      safetyStandard: { organization: 'US EPA / NSF International', standard: 'NSF/ANSI 58 (RO), NSF/ANSI 53 (Salud) y NSF/ANSI 42 (Estética)', citation: 'Diferencia la reducción real de metales pesados/PFAS de la filtración estética de cloro.' },
      applianceSpecs: { parameter: 'Calendario de Cambio y Control de Biofilm', guideline: 'Cambia prefiltros RO cada 6–12 meses y membrana cada 2–3 años; cambia cartuchos de jarra cada 2 meses y refrigera.' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'platinum-silicone-vs-natural-latex-baby-bottle-nipples'],
    relatedItems: ['hydroflask', 'stanley-cup'],
  },
  {
    slug: 'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
    category: 'cooking-method',
    item1: 'Wok de Acero al Carbono Desnudo (1.5–2.0 mm Curado)',
    item2: 'Wok Antiadherente de PTFE / Cerámica',
    winner: 'item1',
    verdict:
      'Para salteado auténtico a fuego alto (*wok hei*), el acero al carbono de 1.5–2.0 mm es el ganador indiscutible en seguridad y desempeño. El salteado real alcanza 288°C–399°C (550°F–750°F) para evaporar humedad al instante. A esa temperatura, el PTFE (teflón) se degrada (>260°C/500°F) liberando gases fluoropoliméricos tóxicos para aves y causantes de fiebre por humos de polímeros en humanos, mientras la cerámica sol-gel sufre microfisuras por choque térmico. El acero al carbono curado polimeriza aceite en una pátina autorreparable segura por encima de 350°C.',
    table: [
      { aspect: 'Temperatura Máxima Segura', item1Value: '400°C+ (750°F+): Seguro en quemadores de alta potencia e inducción sin gases sintéticos', item2Value: '≤232°C–260°C (450°F–500°F): El PTFE emite gases >260°C; la cerámica pierde antiadherencia >232°C' },
      { aspect: 'Riesgo de Humos y Polímeros', item1Value: 'CERO HUMOS SINTÉTICOS: Solo cuidar el punto de humo del aceite', item2Value: 'ALTO EN FUEGO FUERTE: PTFE sobrecalentado libera partículas y gases TFE/PFIB' },
      { aspect: 'Uso de Espátula Metálica (Chuan)', item1Value: '100% COMPATIBLE: Tolera espátula de acero sin desprender recubrimientos tóxicos', item2Value: 'PROHIBIDO: El metal raya y libera microescamas de PTFE/cerámica en la comida' },
      { aspect: 'Cocciones Ácidas Prolongadas', item1Value: 'DESGASTA LA PÁTINA: Salsa de tomate o vinagre prolongados disuelven el curado', item2Value: 'INERTE MIENTRAS ESTÉ INTACTO: Resiste glaseados agridulces a fuego medio-bajo' },
      { aspect: 'Vida Útil', item1Value: 'TODA LA VIDA: Mejora con cada uso', item2Value: '6–24 MESES A FUEGO ALTO: Se deforma y pierde antiadherencia rápido' },
    ],
    item1Pros: [
      'Soporta 315°C–400°C+ sin degradación sintética ni humos fluoropoliméricos.',
      'Calibre ligero de 1.5–2.0 mm responde al instante al control de llama.',
      'Compatible con espátulas metálicas de wok y cepillos de bambú.',
      'Pátina natural de aceite polimerizado libre de PFAS y nanopartículas.',
    ],
    item2Pros: [
      'No requiere curado inicial antes del primer uso.',
      'Huevos y glaseados dulces se despegan fácil a fuego medio (<200°C).',
      'No se oxida al secarse al aire.',
    ],
    useCases: [
      'Elige acero al carbono para cualquier salteado a fuego alto o quemador de alta potencia.',
      'Reserva el antiadherente solo para huevos o pescados a fuego medio-bajo (<200°C).',
      'Combina el salteado con campana extractora ventilada al exterior y aceite de alto punto de humo.',
    ],
    safetyNotes: [
      'Nunca precalientes un wok antiadherente vacío a fuego alto: supera los 260°C en menos de 90 segundos.',
      'Mantén aves domésticas fuera de la cocina si utilizas utensilios con PTFE.',
      'No sobrecalientes aceites más allá de su punto de humo (~230°C–270°C) para evitar acroleína y aldehídos.',
    ],
    faqs: [
      { q: '¿Se puede saltear en un wok antiadherente?', a: 'Solo a fuego medio (<200°C), lo que cuece al vapor en vez de sellar. El salteado real supera los 260°C, donde el PTFE se descompone.' },
      { q: '¿El acero al carbono de fábrica trae PFAS?', a: 'Normalmente trae una capa temporal de cera de abeja o aceite de soja; lávala con agua caliente y jabón y cúralo antes de usar.' },
      { q: '¿Qué aceite es más seguro para wok de acero al carbono?', a: 'Aceites refinados de alto punto de humo como aguacate refinado (~271°C), cacahuate (~232°C) o canola (~230°C–245°C).' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Acero al Carbono 1.5–2.0 mm (400°C+) vs. PTFE/Cerámica (Límite 232–260°C)', threshold: 'Pirólisis PTFE: >260°C (500°F) | Punto humo aguacate refinado: ~271°C', details: 'El salteado de alta potencia supera el límite de los fluoropolímeros en <90 s en seco.' },
      safetyStandard: { organization: 'FDA / ACGIH / NSF', standard: '21 CFR 175.300 y Ventilación ASHRAE 62.2', citation: 'Define límites térmicos de recubrimientos poliméricos y extracción obligatoria de aerosoles de aceite.' },
      applianceSpecs: { parameter: 'Protocolo de Salteado Seguro y Extracción', guideline: 'Cura el acero al carbono, usa aceite ≥230°C punto de humo, enciende la campana y no precalientes PTFE en seco.' },
    },
    relatedComparisons: ['instant-read-probe-vs-infrared-thermometer-food-safety', 'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling'],
    relatedItems: ['wok', 'carbon-steel-pan', 'non-stick-pan'],
  },
  {
    slug: 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
    category: 'container-material',
    item1: 'Acero Inoxidable Multicapa 18/10 (304/316)',
    item2: 'Aluminio Anodizado Duro (Óxido Anódico Tipo III)',
    winner: 'item1',
    verdict:
      'El acero inoxidable multicapa 18/10 (304 o 316) es la opción más segura y duradera para reducciones ácidas, lavavajillas y cocinas de inducción. Encapsula un núcleo conductor de aluminio dentro de acero inoxidable inerte, evitando que el tomate o vino toquen el aluminio crudo. El aluminio anodizado duro conduce bien el calor, pero la mayoría de las sartenes comerciales incluyen un recubrimiento antiadherente interno que dura 2–4 años, y el óxido anodizado sin sellar se deteriora con detergentes alcalinos de lavavajillas.',
    table: [
      { aspect: 'Superficie de Contacto Alimentario', item1Value: 'ACERO 18/10 (304) O 316Ti: Capa pasiva Cr₂O₃ inerte; cero contacto con aluminio', item2Value: 'ÓXIDO Al₂O₃ O CAPA PTFE: El óxido Tipo III es duro pero la mayoría añade PTFE comercial' },
      { aspect: 'Lixiviación en Alimentos Ácidos', item1Value: 'MÍNIMA: Seguro para salsas de tomate y reducciones de vino prolongadas', item2Value: 'BAJA SI ESTÁ INTACTO, SUBE SI SE RAYA: Ácidos prolongados pican aluminio expuesto' },
      { aspect: 'Tolerancia al Lavavajillas', item1Value: 'APTO PARA LAVAVAJILLAS: Resiste detergentes alcalinos sin picarse', item2Value: 'SOLO LAVADO A MANO: Detergentes de alto pH destruyen la capa anodizada' },
      { aspect: 'Compatibilidad con Inducción', item1Value: 'SÍ (CAPA EXTERIOR FERRÍTICA 430): Funciona en toda placa de inducción', item2Value: 'SOLO CON DISCO DE ACERO ADHERIDO: El aluminio puro no es magnético' },
      { aspect: 'Vida Útil Esperada', item1Value: '25+ AÑOS / DE POR VIDA: Restaurable con ácido oxálico', item2Value: '3–7 AÑOS (CON PTFE): Desechable al desgastarse el antiadherente' },
    ],
    item1Pros: [
      'Núcleo de aluminio sellado brinda calor uniforme sin exponer los alimentos al aluminio.',
      'Resiste salsas ácidas de tomate, cítricos y vino sin picaduras.',
      'Apto para lavavajillas, inducción y horno (>315°C).',
      'Durabilidad de por vida sin recubrimientos que se desprendan.',
    ],
    item2Pros: [
      'Excelente relación conductividad térmica-peso frente al acero 5 capas.',
      'La anodización Tipo III es ~30% más dura que el acero contra abrasión.',
      'Menor costo inicial que juegos multicapa de gama alta.',
    ],
    useCases: [
      'Elige acero inoxidable multicapa para salsas, estofados, sellado y uso diario.',
      'Elige aluminio anodizado sin PTFE solo si lavas a mano y buscas menor peso.',
      'Nunca metas aluminio anodizado en el lavavajillas.',
    ],
    safetyNotes: [
      'Revisa la ficha técnica: ~90% de las sartenes "anodizadas duras" tienen interior de PTFE o cerámica.',
      'Ante alergia severa al níquel, prefiere acero 18/0 (430) o hierro fundido esmaltado para salsas ácidas.',
      'Desecha cualquier sartén anodizada que muestre picaduras plateadas de aluminio crudo.',
    ],
    faqs: [
      { q: '¿Es seguro el aluminio anodizado duro sin antiadherente?', a: 'Sí, el óxido Tipo III (Al₂O₃) intacto es estable, pero los detergentes alcalinos del lavavajillas y ácidos prolongados pueden erosionarlo.' },
      { q: '¿El acero multicapa libera aluminio a la comida?', a: 'No. El núcleo de aluminio queda sellado dentro de las paredes de acero inoxidable 304/430 y nunca toca los alimentos.' },
      { q: '¿Por qué mi sartén anodizada se puso gris tras el lavavajillas?', a: 'Las pastillas de lavavajillas tienen pH 10–12 y atacan químicamente la capa de óxido de aluminio.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Acero Inoxidable 304/316L Sellado vs. Al₂O₃ Anodizado Tipo III', threshold: 'EFSA TWI Aluminio: 1 mg/kg pc/semana | Inoxidable >315°C vs. PTFE ≤260°C', details: 'El acero multicapa aísla el núcleo conductor de ácidos y detergentes alcalinos.' },
      safetyStandard: { organization: 'EFSA / Consejo de Europa / NSF', standard: 'EFSA 2008 Aluminio TWI, CoE CM/Res(2013)9 y NSF/ANSI 51', citation: 'Fija ingesta semanal tolerable de aluminio y límites de liberación de níquel/cromo.' },
      applianceSpecs: { parameter: 'Protocolo de Cocción Ácida y Limpieza', guideline: 'Usa acero 304/316 para tomate/vinagre y lavavajillas; lava a mano el aluminio anodizado con jabón neutro.' },
    },
    relatedComparisons: ['carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
    relatedItems: ['stainless-steel-pan', 'aluminum-pan', 'non-stick-pan'],
  },
  {
    slug: 'quartz-countertop-vs-granite-countertop-silicosis-radon-safety',
    category: 'container-material',
    item1: 'Encimera de Granito Natural (Piedra Ígnea Sellada)',
    item2: 'Encimera de Cuarzo de Ingeniería (Sílice Triturada con Resina)',
    winner: 'depends',
    verdict:
      'Para la preparación doméstica de alimentos, tanto el granito sellado como el cuarzo de ingeniería son seguros bajo NSF/ANSI 51: el granito resiste mejor el calor alto (>260°C) y el cuarzo ofrece cero porosidad sin sellado. Sin embargo, sus perfiles ocupacionales difieren: el cuarzo de ingeniería contiene 85%–93% de sílice cristalina en resina de poliéster, causando brotes graves de silicosis acelerada en cortadores en seco (llevando a prohibiciones en Australia 2024 y normas estrictas de Cal/OSHA). El granito tiene 20%–45% de sílice y trazas de uranio/torio, aunque estudios de la EPA confirman que >99% de las losas emiten radón insignificante (<0.1–0.4 pCi/L).',
    table: [
      { aspect: 'Sílice Cristalina y Riesgo de Silicosis', item1Value: '20%–45% CUARZO NATURAL: Menor carga de sílice; exige corte húmedo y EPP respiratorio', item2Value: '85%–93% SÍLICE CRISTALINA: Riesgo severo de silicosis si se corta o pule en seco' },
      { aspect: 'Porosidad y Resistencia Bacteriana', item1Value: 'MICROPOROSO (REQUIERE SELLADO): Aplicar sellador cada 1–2 años', item2Value: 'NO POROSO (SIN SELLADO): La resina bloquea humedad, jugos crudos y manchas' },
      { aspect: 'Resistencia al Calor (Ollas Calientes)', item1Value: 'ALTA (>650°C): Tolera contacto breve (se recomienda salvamanteles por choque térmico)', item2Value: 'MODERADA (~150°C LÍMITE RESINA): Ollas o freidoras calientes amarillean o agrietan la resina' },
      { aspect: 'Preocupación por Radón', item1Value: 'INSIGNIFICANTE EN >99% LOSAS: Aporte típico <0.1 pCi/L (límite EPA 4.0 pCi/L)', item2Value: 'PRÁCTICAMENTE CERO: Fabricado con arena de cuarzo purificada y resina' },
      { aspect: 'Tolerancia a Químicos y Ácidos', item1Value: 'SENSIBLE EN EL SELLADOR: Usar limpiador pH neutro; cloro/vinagre degradan el sello', item2Value: 'EVITAR CLORO/ALCALINOS >pH 10: Solventes y lejía opacan la resina' },
    ],
    item1Pros: [
      'Resiste temperaturas de cocina mucho mayores que el cuarzo con resina.',
      'Menor contenido de sílice cristalina (20%–45%) que el cuarzo tradicional (85%–93%).',
      'Cero resinas de poliéster sintéticas ni emisiones de COV.',
      'Se puede pulir y resellar indefinidamente durante décadas.',
    ],
    item2Pros: [
      'Superficie 100% no porosa sin sellado anual; bloquea jugos de carne cruda.',
      'Emisiones de radón prácticamente nulas.',
      'Patrón uniforme y limpieza diaria sencilla con agua y jabón.',
      'Nuevas fórmulas de baja sílice (<10%–40%) reducen el riesgo de fabricación.',
    ],
    useCases: [
      'Elige granito sellado si cocinas a fuego alto cerca de hornos y buscas cero daño por calor en resinas.',
      'Elige cuarzo NSF/ANSI 51 de baja sílice (fabricado en húmedo) si prefieres cero mantenimiento de sellado.',
      'Verifica siempre que el taller utilice corte húmedo y extracción de polvo OSHA.',
    ],
    safetyNotes: [
      'NUNCA cortes, perfores ni lijes piedra en seco en casa: el polvo fino de sílice (<10 µm) causa fibrosis pulmonar irreversible.',
      'Nunca apoyes ollas lentas, freidoras de aire o sartenes calientes directo sobre cuarzo.',
      'Mide el radón en sótano/planta baja con un kit EPA; el suelo, no la encimera, es la fuente principal.',
    ],
    faqs: [
      { q: '¿Es tóxico cocinar sobre una encimera de cuarzo?', a: 'No. Una vez curada e instalada, la sílice está encapsulada en resina sólida y no se libera al limpiar ni cortar alimentos. El riesgo es exclusivo del polvo al cortar o pulir.' },
      { q: '¿Las encimeras de granito emiten niveles peligrosos de radón?', a: 'Muy rara vez. Estudios de la EPA muestran que casi todos los granitos comerciales aportan menos de 0.1 pCi/L, muy por debajo del umbral EPA de 4.0 pCi/L.' },
      { q: '¿Una freidora de aire u olla lenta puede agrietar el cuarzo?', a: 'Sí. El calor radiante prolongado (>65°C–150°C) puede decolorar o fisurar la resina de poliéster. Usa siempre salvamanteles aislante.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Granito Natural (20–45% Sílice) vs. Cuarzo Ingeniería (85–93% Sílice, Límite ~150°C)', threshold: 'OSHA Sílice PEL: 50 µg/m³ | EPA Radón: 4.0 pCi/L', details: 'Las losas terminadas son seguras para contacto alimentario; el peligro ocurre en corte en seco y choque térmico sobre resina.' },
      safetyStandard: { organization: 'OSHA / US EPA / NSF International', standard: 'OSHA 29 CFR 1926.1153, EPA Radón 4.0 pCi/L y NSF/ANSI 51', citation: 'Regula sílice cristalina respirable, umbral de radón interior y saneamiento no poroso.' },
      applianceSpecs: { parameter: 'Protocolo de Calor y Sellado en Encimeras', guideline: 'Usa salvamanteles en cuarzo, sella el granito cada 1–2 años y prohíbe corte en seco.' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware'],
    relatedItems: ['ceramic-pan', 'plastic-cutting-board'],
  },
];

DATA_BY_LOCALE.pt = [
  {
    slug: 'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
    category: 'appliance-safety',
    item1: 'Frigideira Basculante Comercial (Chapa Direta / Tilt Skillet)',
    item2: 'Caldeirão Comercial com Camisa de Vapor (ASME Seção VIII)',
    winner: 'depends',
    verdict:
      'Frigideiras basculantes comerciais e caldeirões a vapor desempenham papéis complementares sob NSF/ANSI 4 e ASME BPVC Seção VIII, Divisão 1. A frigideira basculante aquece diretamente por baixo (121°C–232°C) para selar e brasear, exigindo bloqueio de inclinação (UL 197) e proteção contra respingos. O caldeirão encamisado envolve o bojo em aço 316L com vapor saturado a 15–50 PSI (121°C–148°C), eliminando pontos quentes e queima em molhos espessos e caldos—desde que a válvula de alívio (PRV) e o purgador sejam inspecionados.',
    table: [
      { aspect: 'Transferência Térmica e Temperatura', item1Value: 'BASE DIRETA (121°C–232°C): Ideal para selagem Maillard; maior risco de queima em molhos espessos', item2Value: 'CAMISA DE VAPOR INDIRETA (121°C–148°C @ 15–50 PSI): Aquecimento 360° uniforme; quase zero queima' },
      { aspect: 'Normas de Segurança Aplicáveis', item1Value: 'NSF/ANSI 4, UL 197 / ANSI Z83.11: Corte automático ao inclinar e limite térmico', item2Value: 'ASME BPVC Seção VIII Div 1 + NSF/ANSI 4: Vaso de pressão certificado com válvula PRV' },
      { aspect: 'Risco de Despejo e Respingos', item1Value: 'MODERADO-ALTO: Bico largo despeja rápido; requer volante com engrenagem lenta', item2Value: 'CONTROLADO: Válvula tangencial sanitária (2"–3") ou bico basculante com engrenagem' },
      { aspect: 'Compatibilidade com Alimentos Ácidos', item1Value: 'AÇO 304/316: Bom para braseados curtos; ácidos prolongados exigem 316L', item2Value: 'REVESTIMENTO 316L PADRÃO: Resistência superior a tomate, vinagre e reduções salinas' },
      { aspect: 'Resfriamento Rápido HACCP (57°C→21°C→5°C)', item1Value: 'BAIXO NO EQUIPAMENTO: Massa térmica retém calor; transferir para GNs ≤5 cm', item2Value: 'EXCELENTE (CAMISA DE ÁGUA FRIA): Circula água fria/glicol na camisa após ventilar vapor' },
    ],
    item1Pros: [
      'Substitui chapa, frigideira, braseadeira e vaporizador em um só equipamento (121°C–232°C).',
      'Dispensa inspeções anuais de vaso de pressão ASME Seção VIII.',
      'Base plana facilita deglaçar e selar proteínas em larga escala.',
      'Topo aberto simplifica inspeção visual e limpeza direta.',
    ],
    item2Pros: [
      'Aquecimento indireto 360° evita queimar roux, bechamel e molhos de tomate.',
      'Bojo interno em aço 316L resiste à corrosão por ácidos e cloretos.',
      'Válvula tangencial permite transferência fechada sem erguer líquidos quentes.',
      'Opção de camisa fria acelera o resfriamento em duas etapas FDA § 3-501.14.',
    ],
    useCases: [
      'Escolha frigideira basculante para selagem em lote, salteados e braseados rasos.',
      'Escolha caldeirão a vapor para caldos, sopas, molhos e linhas cook-chill.',
      'Nunca fique na frente do bico ou válvula de drenagem acima de 71°C.',
    ],
    safetyNotes: [
      'Teste periodicamente a válvula de alívio (PRV) ASME e nunca a bloqueie.',
      'Confirme que o corte automático desliga o aquecimento ao inclinar 5°–10°.',
      'Transfira os lotes para bandejas rasas ou ative a camisa fria para cair de 57°C a 21°C em ≤2 h.',
    ],
    faqs: [
      { q: 'Por que o caldeirão a vapor é mais seguro para molhos espessos?', a: 'O vapor saturado (15–50 PSI, 121°C–148°C) aquece uniformemente sem picos de 230°C+, evitando carbonização e erupções súbitas de vapor.' },
      { q: 'Quais certificações uma frigideira basculante deve ter?', a: 'NSF/ANSI 4 (sanitização), UL 197 (elétrica) ou ANSI Z83.11 (gás) e microchave de corte na inclinação.' },
      { q: 'Posso resfriar comida dentro da frigideira basculante?', a: 'Não. A base espessa retém calor na zona de perigo (57°C–5°C). Transfira sempre para GNs ≤5 cm ou ultracongelador.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Base Direta (121–232°C) vs. Camisa de Vapor (15–50 PSI / 121–148°C)', threshold: 'Corte 5°–10° inclinação | PRV calibrada a MAWP', details: 'A base direta permite reação de Maillard >150°C; o vapor ASME limita a parede à saturação.' },
      safetyStandard: { organization: 'ASME / NSF International / UL', standard: 'ASME BPVC Seção VIII Div 1, NSF/ANSI 4 e UL 197', citation: 'Regula válvulas de alívio, metalurgia 304/316L e travas térmicas de inclinação.' },
      applianceSpecs: { parameter: 'Protocolo de Transferência e Resfriamento FDA § 3-501.14', guideline: 'Verifique a trava de inclinação diariamente, inspecione a PRV e resfrie 57°C→21°C em ≤2h e →5°C em ≤6h.' },
    },
    relatedComparisons: ['sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling', 'chlorine-bleach-vs-quat-sanitizer-food-surfaces'],
    relatedItems: ['stainless-steel-pan', 'cast-iron-skillet'],
  },
  {
    slug: 'ro-reverse-osmosis-vs-activated-carbon-pitcher-pfas-lead',
    category: 'appliance-safety',
    item1: 'Osmose Reversa Sob Pia (Sistema RO NSF/ANSI 58)',
    item2: 'Jarra com Carvão Ativado / Troca Iônica (NSF/ANSI 53 e 42)',
    winner: 'item1',
    verdict:
      'Sob o padrão EPA 2024 para PFAS (4.0 ppt para PFOA e PFOS) e limites de chumbo (10 ppb), a osmose reversa (RO) certificada NSF/ANSI 58 é decisivamente superior. Sua membrana TFC de 0.0001 mícron rejeita >90%–99% de PFAS de cadeia longa e curta (GenX, PFBS), chumbo dissolvido, arsênio V, flúor, nitratos e microplásticos. Jarras NSF/ANSI 53 reduzem cloro e chumbo certificado, mas saturam rápido para PFAS curtos e não removem nitratos ou arsênio.',
    table: [
      { aspect: 'Mecanismo de Rejeição', item1Value: 'MEMBRANA TFC 0.0001 µm + PRÉ/PÓS CARVÃO: Exclusão por tamanho e repulsão iônica', item2Value: 'CARVÃO ATIVADO GRANULAR (GAC) + RESINA: Apenas adsorção (~0.5–5 µm)' },
      { aspect: 'PFAS (PFOA, PFOS e Cadeia Curta)', item1Value: '>90%–99% REMOÇÃO (NSF/ANSI 58): Mantém abaixo do limite EPA 4.0 ppt', item2Value: 'VARIÁVEL (NSF/ANSI 53 P473): Bom no início, mas PFAS curtos vazam se vencer' },
      { aspect: 'Chumbo Dissolvido, Arsênio V e Flúor', item1Value: '95%–99% REMOÇÃO: Remove chumbo iônico, arsênio V, nitratos e flúor', item2Value: 'SOMENTE CHUMBO SE NSF/ANSI 53: Jarras NSF 42 NÃO removem chumbo nem arsênio' },
      { aspect: 'Risco Microbiano / Biofilme', item1Value: 'BAIXO-MODERADO: Sistema fechado pressurizado; sanitizar tanque anualmente', item2Value: 'ALTO EM TEMP. AMBIENTE: Sem cloro residual cresce bactéria; refrigerar e trocar a cada 2 meses' },
      { aspect: 'Água de Rejeito e Minerais', item1Value: 'RAZÃO 1:1 A 3:1: Remove Ca²⁺/Mg²⁺ (pH ~6.0–6.5 sem remineralizador)', item2Value: 'ZERO DESPERDÍCIO: Preserva cálcio, magnésio e pH neutro' },
    ],
    item1Pros: [
      'Certificada NSF/ANSI 58 para >90%–99% de remoção de PFAS, arsênio V e nitratos.',
      'Membrana de 0.0001 mícron bloqueia micro e nanoplásticos.',
      'Desempenho estável por 12–24 meses antes da troca da membrana.',
      'Pós-filtro de calcita restaura Ca²⁺/Mg²⁺ e pH alcalino.',
    ],
    item2Pros: [
      'Sem instalação, zero rejeito de água e baixo custo inicial.',
      'Preserva minerais naturais de cálcio e magnésio.',
      'Modelos NSF/ANSI 53 reduzem chumbo e cloro quando trocados no prazo.',
      'Ideal para imóveis alugados ou geladeira.',
    ],
    useCases: [
      'Escolha RO NSF/ANSI 58 se o laudo da água indicar PFAS, arsênio, nitratos ou TDS elevado.',
      'Escolha jarra NSF/ANSI 53 (não apenas 42) para gosto de cloro e chumbo certificado em aluguéis.',
      'Refrigere jarras de carvão e respeite o limite de litros para evitar dessorção.',
    ],
    safetyNotes: [
      'Confira o código exato: NSF 42 é APENAS estética (cloro/sabor) e não remove chumbo nem PFAS.',
      'Água sem cloro em temperatura ambiente pode desenvolver bactérias em 48–72 h.',
      'Para fórmulas infantis (<2 meses), siga orientação pediátrica de fervura e higienize o RO.',
    ],
    faqs: [
      { q: 'Uma jarra comum remove PFAS e chumbo?', a: 'Apenas modelos certificados explicitamente NSF/ANSI 53 para chumbo e PFOA/PFOS. Jarras NSF/ANSI 42 removem só gosto e odor de cloro.' },
      { q: 'Água de osmose reversa sem minerais faz mal?', a: 'Não. A OMS destaca que os alimentos fornecem >95% do cálcio e magnésio diários; um remineralizador eleva o pH para ~7.2–7.8.' },
      { q: 'Um filtro vencido pode devolver toxinas à água?', a: 'Sim. Ao saturar os sítios de adsorção, outros íons deslocam contaminantes retidos, exigindo troca pontual.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Membrana TFC RO 0.0001 µm vs. Carvão Ativado / Troca Iônica', threshold: 'EPA PFAS MCL: 4.0 ppt | Limite Chumbo: 10 ppb', details: 'RO rejeita íons dissolvidos, PFAS curtos, arsênio V e microplásticos.' },
      safetyStandard: { organization: 'US EPA / NSF International', standard: 'NSF/ANSI 58 (RO), NSF/ANSI 53 (Saúde) e NSF/ANSI 42 (Estética)', citation: 'Distingue redução real de metais pesados/PFAS da filtração estética de cloro.' },
      applianceSpecs: { parameter: 'Cronograma de Troca e Controle de Biofilme', guideline: 'Troque pré-filtros RO a cada 6–12 meses e membrana a cada 2–3 anos; troque refis de jarra a cada 2 meses e refrigere.' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'platinum-silicone-vs-natural-latex-baby-bottle-nipples'],
    relatedItems: ['hydroflask', 'stanley-cup'],
  },
  {
    slug: 'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
    category: 'cooking-method',
    item1: 'Wok de Aço Carbono Puro (1.5–2.0 mm Curado)',
    item2: 'Wok Antiaderente de PTFE / Cerâmica',
    winner: 'item1',
    verdict:
      'Para salteado autêntico em fogo alto (*wok hei*), o aço carbono de 1.5–2.0 mm é o vencedor absoluto em segurança e desempenho. O salteado real atinge 288°C–399°C para evaporar umidade na hora. Nessa faixa, o PTFE se degrada (>260°C) liberando gases fluoropoliméricos tóxicos para aves e humanos, enquanto a cerâmica sol-gel sofre microfissuras térmicas. O aço carbono curado forma uma pátina autorreparável segura acima de 350°C.',
    table: [
      { aspect: 'Temperatura Máxima Segura', item1Value: '400°C+ (750°F+): Seguro em queimadores altos e indução sem gases sintéticos', item2Value: '≤232°C–260°C: PTFE emite gases >260°C; cerâmica perde antiaderência >232°C' },
      { aspect: 'Risco de Fumaça e Polímeros', item1Value: 'ZERO GASES SINTÉTICOS: Apenas controlar o ponto de fumaça do óleo', item2Value: 'ALTO EM FOGO FORTE: PTFE superaquecido libera partículas e gases TFE/PFIB' },
      { aspect: 'Uso de Espátula Metálica', item1Value: '100% COMPATÍVEL: Tolera espátula de aço sem soltar revestimentos tóxicos', item2Value: 'PROIBIDO: Metal risca e libera microescamas de PTFE/cerâmica na comida' },
      { aspect: 'Cozimentos Ácidos Prolongados', item1Value: 'DESGASTA A PÁTINA: Molho de tomate ou vinagre longos removem a cura', item2Value: 'INERTE SE ÍNTEGRO: Resiste a molhos agridoces em fogo médio-baixo' },
      { aspect: 'Vida Útil', item1Value: 'VIDA TODA: Melhora a cada uso', item2Value: '6–24 MESES EM FOGO ALTO: Empena e perde antiaderência rápido' },
    ],
    item1Pros: [
      'Suporta 315°C–400°C+ sem degradação sintética ou gases fluoropoliméricos.',
      'Espessura leve de 1.5–2.0 mm responde instantaneamente ao controle de chama.',
      'Compatível com espátulas metálicas e escovas de bambu.',
      'Pátina natural de óleo polimerizado livre de PFAS e nanopartículas.',
    ],
    item2Pros: [
      'Dispensa cura inicial antes do primeiro uso.',
      'Ovos e molhos doces soltam fácil em fogo médio (<200°C).',
      'Não enferruja ao secar ao ar.',
    ],
    useCases: [
      'Escolha aço carbono para qualquer salteado em fogo alto.',
      'Reserve antiaderente apenas para ovos ou peixes em fogo médio-baixo (<200°C).',
      'Combine com coifa exaustora externa e óleo de alto ponto de fumaça.',
    ],
    safetyNotes: [
      'Nunca pré-aqueça wok antiadherente vazio em fogo alto: passa de 260°C em <90 segundos.',
      'Mantenha aves de estimação fora da cozinha ao usar panelas com PTFE.',
      'Evite aquecer óleos além do ponto de fumaça (~230°C–270°C) para reduzir acroleína e aldeídos.',
    ],
    faqs: [
      { q: 'Posso saltear em wok antiaderente?', a: 'Só em fogo médio (<200°C), o que cozinha no vapor em vez de selar. O salteado real passa de 260°C, degradando o PTFE.' },
      { q: 'Aço carbono de fábrica tem PFAS?', a: 'Normalmente traz camada temporária de cera de abelha ou óleo de soja; lave com água quente e sabão e faça a cura.' },
      { q: 'Qual o melhor óleo para wok de aço carbono?', a: 'Óleos refinados de alto ponto de fumaça como abacate refinado (~271°C), amendoim (~232°C) ou canola (~230°C–245°C).' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Aço Carbono 1.5–2.0 mm (400°C+) vs. PTFE/Cerâmica (Limite 232–260°C)', threshold: 'Pirólise PTFE: >260°C | Ponto fumaça abacate refinado: ~271°C', details: 'O salteado em alta potência excede o limite dos fluoropolímeros em <90 s a seco.' },
      safetyStandard: { organization: 'FDA / ACGIH / NSF', standard: '21 CFR 175.300 e Ventilação ASHRAE 62.2', citation: 'Define limites térmicos de revestimentos poliméricos e exaustão de aerossóis de óleo.' },
      applianceSpecs: { parameter: 'Protocolo de Salteado Seguro e Exaustão', guideline: 'Cure o aço carbono, use óleo ≥230°C, ligue a coifa e não pré-aqueça PTFE a seco.' },
    },
    relatedComparisons: ['instant-read-probe-vs-infrared-thermometer-food-safety', 'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling'],
    relatedItems: ['wok', 'carbon-steel-pan', 'non-stick-pan'],
  },
  {
    slug: 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
    category: 'container-material',
    item1: 'Aço Inoxidável Multicamadas 18/10 (304/316)',
    item2: 'Alumínio Anodizado Duro (Óxido Anódico Tipo III)',
    winner: 'item1',
    verdict:
      'O aço inoxidável multicamadas 18/10 (304 ou 316) é a escolha mais segura e durável para molhos ácidos, lava-louças e fogões de indução. Ele encapsula um núcleo condutor de alumínio dentro de aço inox inerte, impedindo contato do ácido com alumínio cru. O alumínio anodizado duro conduz bem o calor, mas cerca de 90% das frigideiras comerciais ainda usam antiaderente interno que dura 2–4 anos, e o óxido sem selagem é atacado por detergentes alcalinos de lava-louças.',
    table: [
      { aspect: 'Superfície de Contato Alimentar', item1Value: 'AÇO 18/10 (304) OU 316Ti: Camada passiva Cr₂O₃ inerte; zero contato com alumínio', item2Value: 'ÓXIDO Al₂O₃ OU CAMADA PTFE: Óxido Tipo III é duro, mas maioria adiciona PTFE' },
      { aspect: 'Lixiviação em Alimentos Ácidos', item1Value: 'MÍNIMA: Seguro para molhos de tomate e reduções de vinho longas', item2Value: 'BAIXA SE ÍNTEGRO, SOBE SE RISCAR: Ácidos longos corroem alumínio exposto' },
      { aspect: 'Tolerância à Lava-Louças', item1Value: 'PODE IR À LAVA-LOUÇAS: Resiste a detergentes alcalinos sem manchas', item2Value: 'APENAS LAVAGEM MANUAL: Detergentes alcalinos destroem a camada anodizada' },
      { aspect: 'Compatibilidade com Indução', item1Value: 'SIM (CAMADA EXTERNA FERRÍTICA 430): Funciona em qualquer indução', item2Value: 'APENAS COM DISCO DE AÇO: Alumínio puro não é magnético' },
      { aspect: 'Vida Útil Esperada', item1Value: '25+ ANOS / VIDA TODA: Restaurável com ácido oxálico', item2Value: '3–7 ANOS (COM PTFE): Descartável ao gastar o antiaderente' },
    ],
    item1Pros: [
      'Núcleo de alumínio selado entrega calor uniforme sem expor alimentos ao alumínio.',
      'Resiste a tomate, cítricos e vinho sem corrosão.',
      'Seguro para lava-louças, indução e forno (>315°C).',
      'Durabilidade vitalícia sem revestimentos que descascam.',
    ],
    item2Pros: [
      'Ótima relação condutividade térmica-peso frente ao aço 5 camadas.',
      'Anodização Tipo III é ~30% mais dura que o aço contra abrasão.',
      'Custo inicial menor que conjuntos multicamadas premium.',
    ],
    useCases: [
      'Escolha inox multicamadas para molhos, ensopados, selagem e uso diário.',
      'Escolha alumínio anodizado sem PTFE apenas se lavar à mão e preferir leveza.',
      'Nunca coloque alumínio anodizado na lava-louças.',
    ],
    safetyNotes: [
      'Leia as especificações: ~90% das panelas "anodizadas duras" têm interior de PTFE ou cerâmica.',
      'Em alergia severa ao níquel, prefira aço 18/0 (430) ou ferro fundido esmaltado para ácidos.',
      'Descarte panelas anodizadas com pontos prateados de alumínio exposto.',
    ],
    faqs: [
      { q: 'Alumínio anodizado duro sem antiaderente é seguro?', a: 'Sim, o óxido Tipo III (Al₂O₃) intacto é estável, porém detergentes alcalinos de lava-louças e ácidos longos podem corroê-lo.' },
      { q: 'Aço multicamadas libera alumínio na comida?', a: 'Não. O núcleo de alumínio fica totalmente selado dentro das paredes de aço inox 304/430.' },
      { q: 'Por que minha panela anodizada ficou cinza na lava-louças?', a: 'Tabletes de lava-louças têm pH 10–12 e removem quimicamente a camada anodizada.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Aço Inox 304/316L Selado vs. Al₂O₃ Anodizado Tipo III', threshold: 'EFSA TWI Alumínio: 1 mg/kg pc/semana | Inox >315°C vs. PTFE ≤260°C', details: 'O inox multicamadas isola o núcleo condutor de ácidos e detergentes alcalinos.' },
      safetyStandard: { organization: 'EFSA / Conselho da Europa / NSF', standard: 'EFSA 2008 Alumínio TWI, CoE CM/Res(2013)9 e NSF/ANSI 51', citation: 'Define ingestão semanal tolerável de alumínio e limites de níquel/cromo.' },
      applianceSpecs: { parameter: 'Protocolo de Cozimento Ácido e Limpeza', guideline: 'Use inox 304/316 para tomate/vinagre e lava-louças; lave o anodizado à mão com sabão neutro.' },
    },
    relatedComparisons: ['carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
    relatedItems: ['stainless-steel-pan', 'aluminum-pan', 'non-stick-pan'],
  },
  {
    slug: 'quartz-countertop-vs-granite-countertop-silicosis-radon-safety',
    category: 'container-material',
    item1: 'Bancada de Granito Natural (Rocha Ígnea Selada)',
    item2: 'Bancada de Quartzo Industrializado (Sílica com Resina)',
    winner: 'depends',
    verdict:
      'Para preparo doméstico de alimentos, tanto o granito selado quanto o quartzo industrializado são seguros sob NSF/ANSI 51: o granito suporta mais calor (>260°C) e o quartzo oferece porosidade zero sem selagem. Porém, os riscos ocupacionais diferem: o quartzo contém 85%–93% de sílica cristalina em resina de poliéster, causando surtos graves de silicose acelerada em marmorarias com corte a seco. O granito possui 20%–45% de sílica e traços de urânio/tório, mas estudos da EPA confirmam que >99% das chapas emitem radônio desprezível (<0.1–0.4 pCi/L).',
    table: [
      { aspect: 'Sílica Cristalina e Risco de Silicose', item1Value: '20%–45% QUARTZO NATURAL: Menor carga de sílice; exige corte úmido e EPI respiratório', item2Value: '85%–93% SÍLICA CRISTALINA: Risco severo de silicose se cortado/polido a seco' },
      { aspect: 'Porosidade e Resistência Bacteriana', item1Value: 'MICROPOROSO (EXIGE SELAGEM): Aplicar selador a cada 1–2 anos', item2Value: 'NÃO POROSO (SEM SELAGEM): Resina bloqueia umidade, sucos crus e manchas' },
      { aspect: 'Resistência ao Calor (Panelas Quentes)', item1Value: 'ALTA (>650°C): Tolera contato breve (use descanso por choque térmico)', item2Value: 'MODERADA (~150°C LIMITE RESINA): Panelas/air fryers quentes amarelam ou racham a resina' },
      { aspect: 'Preocupação com Radônio', item1Value: 'DESPREZÍVEL EM >99% CHAPAS: Contribuição típica <0.1 pCi/L (limite EPA 4.0 pCi/L)', item2Value: 'PRATICAMENTE ZERO: Feito de areia de quartzo purificada e resina' },
      { aspect: 'Tolerância a Químicos e Ácidos', item1Value: 'SENSÍVEL NO SELADOR: Use limpador neutro; cloro/vinagre desgastam o selo', item2Value: 'EVITAR CLORO/ALCALINOS >pH 10: Solventes e água sanitária fosqueiam a resina' },
    ],
    item1Pros: [
      'Suporta temperaturas muito maiores que o quartzo ligado por resina.',
      'Menor teor de sílica cristalina (20%–45%) que o quartzo tradicional (85%–93%).',
      'Zero resinas sintéticas de poliéster ou emissão de COVs.',
      'Pode ser polido e resselado indefinidamente.',
    ],
    item2Pros: [
      'Superfície 100% não porosa sem selagem anual; bloqueia sucos de carne crua.',
      'Emissões de radônio praticamente nulas.',
      'Padrão uniforme e limpeza diária simples com água e sabão.',
      'Novas fórmulas de baixa sílica (<10%–40%) reduzem o risco na fabricação.',
    ],
    useCases: [
      'Escolha granito selado se cozinha em alta temperatura perto do fogão sem risco à resina.',
      'Escolha quartzo NSF/ANSI 51 de baixa sílica (cortado a úmido) para zero manutenção de selagem.',
      'Exija sempre corte úmido e controle de poeira OSHA na marmoraria.',
    ],
    safetyNotes: [
      'NUNCA corte, fure ou lixe pedra a seco em casa: poeira fina de sílica (<10 µm) causa fibrose pulmonar irreversível.',
      'Nunca apoie panelas elétricas, air fryers ou frigideiras quentes direto sobre quartzo.',
      'Teste o radônio do piso térreo/porão com kit EPA; o solo é a fonte principal.',
    ],
    faqs: [
      { q: 'É tóxico preparar alimentos em bancada de quartzo?', a: 'Não. Após curada e instalada, a sílica fica presa na resina sólida e não se solta na limpeza ou corte de alimentos. O risco é apenas na poeira de corte/polimento.' },
      { q: 'Bancadas de granito emitem níveis perigosos de radônio?', a: 'Raramente. Estudos da EPA mostram que quase todos os granitos comerciais contribuem <0.1 pCi/L, bem abaixo do limite de 4.0 pCi/L.' },
      { q: 'Air fryer ou panela quente pode rachar bancada de quartzo?', a: 'Sim. Calor radiante prolongado (>65°C–150°C) pode manchar ou trincar a resina de poliéster. Use sempre descanso isolante.' },
    ],
    technicalSpecs: {
      materialThermal: { property: 'Granito Natural (20–45% Sílica) vs. Quartzo Engenharia (85–93% Sílica, Limite ~150°C)', threshold: 'OSHA Sílica PEL: 50 µg/m³ | EPA Radônio: 4.0 pCi/L', details: 'Chapas instaladas são seguras para alimentos; risco ocorre no corte a seco e choque térmico na resina.' },
      safetyStandard: { organization: 'OSHA / US EPA / NSF International', standard: 'OSHA 29 CFR 1926.1153, EPA Radônio 4.0 pCi/L e NSF/ANSI 51', citation: 'Regula sílica cristalina respirável, limite de radônio e sanitização não porosa.' },
      applianceSpecs: { parameter: 'Protocolo de Calor e Selagem em Bancadas', guideline: 'Use descanso térmico no quartzo, sele o granito a cada 1–2 anos e proíba corte a seco.' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware'],
    relatedItems: ['ceramic-pan', 'plastic-cutting-board'],
  },
];

DATA_BY_LOCALE['zh-cn'] = [
  {
    slug: 'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
    category: 'appliance-safety',
    item1: '商用可倾式煎炒锅（直火/电热平底倾倒锅）',
    item2: '商用蒸汽夹层锅（ASME 第 VIII 卷间接蒸汽压力容器）',
    winner: 'depends',
    verdict:
      '商用可倾式煎炒锅与蒸汽夹层锅在 NSF/ANSI 4 与 ASME BPVC 第 VIII 卷第 1 分册规范下各司其职。可倾式煎炒锅通过底部直接加热厚复合底板（121°C–232°C / 250°F–450°F），适合大批量煎封、美拉德上色与浅炖，必须配备倾倒断电联锁（UL 197）及防溅倾倒防护。蒸汽夹层锅以 15–50 PSI 饱和蒸汽（121°C–148°C）环绕 316L 不锈钢内胆，360° 均匀加热高汤、浓酱、卡仕达与辣椒酱而几乎不糊底，但必须定期校验弹簧安全泄压阀（PRV）和冷凝水疏水阀。',
    table: [
      { aspect: '传热方式与表面温度', item1Value: '底部直热（121°C–232°C）：适合美拉德煎封上色；浓稠淀粉/乳制品易糊底', item2Value: '间接蒸汽夹层（121°C–148°C @ 15–50 PSI）：360° 均匀加热，几乎零糊底' },
      { aspect: '核心安全法规标准', item1Value: 'NSF/ANSI 4、UL 197 / ANSI Z83.11：倾倒断电联锁与热限制保护', item2Value: 'ASME BPVC 第 VIII 卷第 1 分册 + NSF/ANSI 4：认证压力容器与标定 PRV 安全阀' },
      { aspect: '倾倒与烫伤飞溅风险', item1Value: '中高风险：宽平锅沿倾倒流速快，需慢速齿轮手轮与防溅地沟', item2Value: '可控安全：底部切向卫生放料阀（2"–3"）或齿轮倾倒唇口' },
      { aspect: '酸性食材耐腐蚀性', item1Value: '304/316 复合底：短时焖煮可靠，长时高酸炖煮建议 316L 防点蚀', item2Value: '标配 316L 含钼内胆：耐番茄、食醋及高盐浓缩长时间炖煮' },
      { aspect: 'HACCP 危险温区快速降温 (57°C→21°C→5°C)', item1Value: '锅内降温慢：厚底储热高，必须立即分装至 ≤5 cm 浅盘或速冷机', item2Value: '极佳（冷水夹层）：放汽后可向夹层通入冷水/乙二醇快速预冷' },
    ],
    item1Pros: [
      '一台设备替代扒炉、煎锅、焖锅与浅蒸锅（121°C–232°C）。',
      '无需 ASME 第 VIII 卷压力容器年度安全阀强检。',
      '宽平锅底便于大批量刮底脱釉和肉类煎封。',
      '敞口结构便于随时目视检查和直接刷洗。',
    ],
    item2Pros: [
      '360° 间接蒸汽加热避免白酱、面糊和番茄底酱焦糊喷溅。',
      '316L 不锈钢内胆耐酸蚀和氯离子点蚀。',
      '切向放料阀支持密闭泵送，避免人工端抬滚烫汤汁。',
      '冷水夹层选项可加速满足 FDA § 3-501.14 两阶段降温要求。',
    ],
    useCases: [
      '大批量煎封、炒制和浅层焖烧优先选择可倾式煎炒锅。',
      '高汤、浓汤、酱汁及中央厨房速冷（cook-chill）优先选择蒸汽夹层锅。',
      '倾倒或放料温度超过 71°C 时严禁正对锅唇或排料阀站立。',
    ],
    safetyNotes: [
      '定期测试夹层锅 ASME 泄压阀（PRV）手柄，严禁堵塞或封死渗漏的安全阀。',
      '每日确认可倾式煎炒锅倾斜 5°–10° 时加热器自动断电。',
      '出锅后立即分装至 ≤5 cm 浅盘或开启冷水夹层，确保 2 小时内从 57°C 降至 21°C。',
    ],
    faqs: [
      { q: '为什么浓稠酱汁用蒸汽夹层锅比可倾锅更安全？', a: '饱和蒸汽夹层（15–50 PSI，121°C–148°C）使锅壁温度恒定低于 150°C，不会出现 230°C+ 局部过热碳化或浓酱蒸汽爆喷。' },
      { q: '商用可倾式煎炒锅应具备哪些安全认证？', a: '应具备 NSF/ANSI 4 卫生认证、UL 197（电热）或 ANSI Z83.11（燃气）认证，以及可靠的倾倒断电微动开关。' },
      { q: '能直接在可倾式煎炒锅内冷却食物吗？', a: '不能。厚重复合锅底蓄热极大，会使食物长时间滞留 57°C–5°C 细菌危险温区，必须转入 ≤5 cm 浅盘或速冷机。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '直热复合底 (121–232°C) vs. 饱和蒸汽夹层 (15–50 PSI / 121–148°C)', threshold: '倾斜 5°–10° 断电 | PRV 按最大允许工作压力标定', details: '直热锅底支持 >150°C 美拉德褐变；ASME 夹层将壁温锁定在饱和温度防止糊底。' },
      safetyStandard: { organization: 'ASME / NSF International / UL', standard: 'ASME BPVC 第 VIII 卷第 1 分册、NSF/ANSI 4 与 UL 197', citation: '规范压力容器泄压阀、304/316L 食品接触金属与倾倒断电联锁。' },
      applianceSpecs: { parameter: '分装与 FDA § 3-501.14 降温规程', guideline: '每日检查倾倒断电开关与 PRV，确保熟食 ≤2h 从 57°C 降至 21°C、≤6h 降至 5°C。' },
    },
    relatedComparisons: ['sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling', 'chlorine-bleach-vs-quat-sanitizer-food-surfaces'],
    relatedItems: ['stainless-steel-pan', 'cast-iron-skillet'],
  },
  {
    slug: 'ro-reverse-osmosis-vs-activated-carbon-pitcher-pfas-lead',
    category: 'appliance-safety',
    item1: '厨下反渗透净水器（NSF/ANSI 58 RO 系统）',
    item2: '活性炭 / 离子交换滤水壶（NSF/ANSI 53 与 42）',
    winner: 'item1',
    verdict:
      '对照 EPA 2024 年饮用水 PFAS 强制标准（PFOA/PFOS 限值 4.0 ppt）及铅铜规范（10 ppb），通过 NSF/ANSI 58 认证的反渗透（RO）系统具有压倒性优势。其 0.0001 微米 TFC 膜可截留 >90%–99% 的长链及短链 PFAS（GenX、PFBS）、溶解态铅、五价砷、氟化物、硝酸盐及微塑料。NSF/ANSI 53 滤水壶可去除余氯和认证铅，但短链 PFAS 易穿透，且无法去除硝酸盐或砷。',
    table: [
      { aspect: '过滤孔径与截留机理', item1Value: '0.0001 µm TFC 反渗透膜 + 前后置炭：物理筛分 + 电荷排斥', item2Value: '颗粒活性炭 (GAC) + 离子交换树脂：仅吸附（~0.5–5 µm）' },
      { aspect: 'PFAS（PFOA、PFOS 与短链 GenX）', item1Value: '>90%–99% 去除率 (NSF/ANSI 58)：稳定降至 EPA 4.0 ppt 限值以下', item2Value: '波动大 (NSF/ANSI 53 P473)：新滤芯有效，超期后短链 PFAS 迅速穿透' },
      { aspect: '溶解铅、五价砷与氟化物', item1Value: '95%–99% 去除率：同步截留铅离子、砷、硝酸盐和氟化物', item2Value: '仅 NSF/ANSI 53 认证款除铅：普通 NSF 42 滤壶不除铅和砷' },
      { aspect: '细菌与生物膜风险', item1Value: '中低风险：密闭承压系统；每年消毒储水桶，6–12 月换前置滤芯', item2Value: '常温放置风险高：去氯后易滋生细菌；需冷藏且每 2 个月更换' },
      { aspect: '废水比与矿物质保留', item1Value: '1:1 至 3:1 废水比：去除钙镁离子（未矿化前 pH ~6.0–6.5）', item2Value: '零废水：保留天然钙镁电解质与中性 pH' },
    ],
    item1Pros: [
      'NSF/ANSI 58 认证可去除 >90%–99% PFAS、五价砷和硝酸盐。',
      '0.0001 微米膜可完全阻挡微塑料和纳米塑料。',
      '膜寿命长达 12–24 个月且过滤性能稳定。',
      '选配矿化滤芯可恢复钙镁口感与弱碱性 pH。',
    ],
    item2Pros: [
      '免安装、零废水、购置成本低。',
      '保留天然钙镁矿物质。',
      '按期更换的 NSF/ANSI 53 滤芯可有效除铅除氯。',
      '适合租房或冰箱冷藏直饮。',
    ],
    useCases: [
      '若水质报告含 PFAS、砷、硝酸盐或高 TDS，首选 NSF/ANSI 58 RO 系统。',
      '租房改善氯味及认证除铅可选 NSF/ANSI 53（非仅 42）滤水壶。',
      '活性炭滤水壶务必冷藏并按额定升数/天数按时更换，防止污染物反释。',
    ],
    safetyNotes: [
      '核对具体认证号：NSF 42 仅改善余氯口感，完全不除铅或 PFAS。',
      '去除余氯后的常温壶水在 48–72 小时内易滋生异养菌。',
      '冲调 2 个月内婴儿配方奶时需遵医嘱煮沸，并定期清洗 RO 储水系统。',
    ],
    faqs: [
      { q: '普通滤水壶能去除 PFAS 和铅吗？', a: '仅明确通过 NSF/ANSI 53（除铅及 PFOA/PFOS）认证的型号有效；基础 NSF/ANSI 42 仅除氯味。' },
      { q: '长期喝不含矿物质的 RO 纯水有害吗？', a: '无害。世卫组织指出 >95% 的钙镁来自日常食物；加装矿化滤芯可将 pH 调回 7.2–7.8。' },
      { q: '过期滤芯会把吸附的毒素吐回水里吗？', a: '会的。吸附位点饱和后，竞争离子会顶替已吸附污染物发生“穿透释放”，因此按期换芯至关重要。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '0.0001 µm TFC RO 膜 vs. 活性炭/离子交换介质', threshold: 'EPA PFAS MCL: 4.0 ppt | 铅行动限值: 10 ppb', details: 'RO 截留溶解离子、短链 PFAS、五价砷与微塑料。' },
      safetyStandard: { organization: 'US EPA / NSF International', standard: 'NSF/ANSI 58 (RO)、NSF/ANSI 53 (健康) 与 NSF/ANSI 42 (口感)', citation: '严格区分重金属/PFAS 健康级截留与普通除氯口感过滤。' },
      applianceSpecs: { parameter: '滤芯更换与生物膜控制周期', guideline: 'RO 前置每 6–12 月换、膜每 2–3 年换；滤水壶每 2 个月更换且冷藏存放。' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'platinum-silicone-vs-natural-latex-baby-bottle-nipples'],
    relatedItems: ['hydroflask', 'stanley-cup'],
  },
  {
    slug: 'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
    category: 'cooking-method',
    item1: '无涂层熟铁/碳钢炒锅（1.5–2.0 mm 开锅养锅）',
    item2: 'PTFE 特氟龙 / 陶瓷不粘涂层炒锅',
    winner: 'item1',
    verdict:
      '对于追求“锅气”的猛火爆炒，1.5–2.0 mm 无涂层碳钢炒锅在安全性与性能上完胜。爆炒锅面温度可达 288°C–399°C（550°F–750°F），可瞬间蒸发水分锁住脆嫩。在此高温下，PTFE 涂层开始热解（>260°C/500°F）并释放氟聚合物烟雾（可致人类聚合物烟雾热及宠物鸟急性死亡），而溶胶-凝胶陶瓷涂层也会因热震微裂而迅速失效。养好油膜的碳钢锅耐受 400°C+，不怕铁铲且不含任何 PFAS。',
    table: [
      { aspect: '最高安全耐受温度', item1Value: '400°C+ (750°F+)：猛火灶与电磁炉均无合成涂层分解风险', item2Value: '≤232°C–260°C：PTFE >260°C 释放毒烟；陶瓷 >232°C 加速失效' },
      { aspect: '热解烟雾与毒理风险', item1Value: '零合成毒烟：仅需控制食用油烟点避免油烟醛类', item2Value: '猛火高风险：过热 PTFE 释放超细颗粒与 TFE/PFIB 气体' },
      { aspect: '铁铲兼容性', item1Value: '100% 兼容：不锈钢锅铲放心翻炒，划痕可随养锅自愈', item2Value: '严禁使用：金属铲会刮落 PTFE/陶瓷微片混入菜肴' },
      { aspect: '长时间酸性炖煮', item1Value: '易退油膜：番茄、醋汁久煮会溶掉油膜并带铁腥味', item2Value: '涂层完好时呈惰性：适合中低温糖醋汁，直到涂层老化' },
      { aspect: '使用寿命', item1Value: '十年以上/终身耐用：越用越好用', item2Value: '猛火下 6–24 个月：极易变形并丧失不粘性' },
    ],
    item1Pros: [
      '耐受 315°C–400°C+ 高温爆炒，零氟聚合物热解毒烟。',
      '1.5–2.0 mm 轻薄锅体导热与降温响应极快，锁水脆爽。',
      '兼容传统铁铲与竹刷。',
      '天然聚合油脂膜自愈无 PFAS、无纳米颗粒脱落。',
    ],
    item2Pros: [
      '开箱洗净即可使用，无需开锅。',
      '中低温（<200°C）煎蛋和甜酱不易粘锅。',
      '洗后自然晾干不易生锈。',
    ],
    useCases: [
      '任何猛火爆炒、干煸或大火力燃气炒菜一律选用无涂层碳钢锅。',
      '不粘锅仅限中低温（<200°C）滑蛋或煎鱼，切忌大火爆炒。',
      '高温爆炒务必开启外排油烟机，并选用高烟点精炼油（牛油果油、花生油、菜籽油）。',
    ],
    safetyNotes: [
      '严禁大火干烧空不粘锅：干锅不到 90 秒即可突破 260°C 警戒线。',
      '使用 PTFE 锅具时请将宠物鸟远离厨房通风区域。',
      '避免油脂超过烟点（~230°C–270°C）以减少丙烯醛等有毒烟雾。',
    ],
    faqs: [
      { q: '不粘炒锅能用来大火爆炒吗？', a: '不能。不粘锅仅限中火（<200°C），无法炒出锅气；真爆炒超过 260°C 会导致 PTFE 热解产毒。' },
      { q: '新买的碳钢锅出厂防锈层含 PFAS 吗？', a: '正规无涂层碳钢锅通常只涂食品级蜂蜡或大豆油防锈，热水洗净开锅即可；购买时注意避开“不粘碳钢”涂层款。' },
      { q: '碳钢锅爆炒用什么油最安全？', a: '选用高烟点精炼油，如精炼牛油果油（~271°C）、精炼花生油（~232°C）或精炼菜籽油（~230°C–245°C）。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '1.5–2.0 mm 碳钢 (400°C+) vs. PTFE/陶瓷涂层 (232–260°C 上限)', threshold: 'PTFE 热解起点 >260°C | 精炼牛油果油烟点 ~271°C', details: '高火力爆炒在干烧 90 秒内即超氟聚合物耐温上限。' },
      safetyStandard: { organization: 'FDA / ACGIH / NSF', standard: '21 CFR 175.300 与 ASHRAE 62.2 厨房排风标准', citation: '规范聚合物涂层热稳定性及高温油烟强制排风要求。' },
      applianceSpecs: { parameter: '高温爆炒与排风规程', guideline: '碳钢锅开锅养护、使用 ≥230°C 高烟点油、开启抽油烟机并禁止干烧不粘锅。' },
    },
    relatedComparisons: ['instant-read-probe-vs-infrared-thermometer-food-safety', 'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling'],
    relatedItems: ['wok', 'carbon-steel-pan', 'non-stick-pan'],
  },
  {
    slug: 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
    category: 'container-material',
    item1: '多层复合 18/10（304/316）不锈钢锅具',
    item2: '硬质阳极氧化铝锅具（III 型氧化铝膜）',
    winner: 'item1',
    verdict:
      '多层复合 18/10（304 或 316）不锈钢在酸性炖煮、洗碗机清洗和电磁炉兼容性方面更安全、更耐用。它将导热铝芯完全封装在惰性铬镍不锈钢内，杜绝番茄或红酒直接接触铝材。硬质阳极氧化铝导热快，但市售约 90% 的“硬质氧化铝锅”内部仍带 PTFE/陶瓷不粘涂层（寿命 2–4 年），且未封孔的氧化膜会被洗碗机强碱洗涤剂腐蚀。',
    table: [
      { aspect: '食品接触层材质', item1Value: '18/10 (304) 或 316Ti 不锈钢：致密 Cr₂O₃ 钝化膜，零铝接触', item2Value: 'Al₂O₃ 氧化膜或 PTFE 面层：市售款多带 PTFE 涂层' },
      { aspect: '酸性食物析出风险', item1Value: '极低：适合长时间番茄酱和红酒炖煮', item2Value: '完好时低，划伤后升高：长时酸煮会点蚀暴露的铝基体' },
      { aspect: '洗碗机耐受性', item1Value: '可用洗碗机：耐受强碱洗碗块不腐蚀', item2Value: '仅限手洗：高 pH 洗碗剂会剥离氧化膜导致发灰点蚀' },
      { aspect: '电磁炉兼容性', item1Value: '支持（430 导磁外层）：全兼容各类电磁炉', item2Value: '需底部复合钢片：纯铝无磁性无法加热' },
      { aspect: '预期使用寿命', item1Value: '25 年以上/终身：可用草酸清洁剂翻新', item2Value: '3–7 年（带 PTFE 款）：涂层磨损即报废' },
    ],
    item1Pros: [
      '密封铝芯兼顾均匀导热与零铝析出。',
      '耐受番茄、柠檬、食醋长时间炖煮而不点蚀。',
      '支持洗碗机、电磁炉及烤箱高温炙烤（>315°C）。',
      '终身耐用，无涂层脱落隐患。',
    ],
    item2Pros: [
      '相比厚重五层不锈钢，导热重量比更轻便。',
      'III 型阳极氧化膜硬度比不锈钢高约 30%。',
      '入门采购成本通常低于高端多层不锈钢。',
    ],
    useCases: [
      '日常煎炒、酸性酱汁、炖煮及机洗首选多层复合 18/10 不锈钢。',
      '仅在坚持手洗且追求轻便时考虑无 PTFE 的纯硬质氧化铝锅。',
      '切勿将硬质氧化铝锅具放入洗碗机。',
    ],
    safetyNotes: [
      '仔细核对参数：市面上约 90% 的“硬质氧化铝锅”内壁仍喷涂了 PTFE 或陶瓷涂层。',
      '严重镍过敏人群炖煮酸性食物建议选用 18/0（430）无镍不锈钢或搪瓷铸铁锅。',
      '氧化铝锅内壁一旦出现银白色裸铝点蚀坑应立即停用。',
    ],
    faqs: [
      { q: '无涂层的硬质氧化铝锅安全吗？', a: '完好的 III 型氧化铝膜（Al₂O₃）性质稳定，但洗碗机强碱洗剂和长时酸煮会破坏氧化层。' },
      { q: '多层复合不锈钢会把铝渗进食物吗？', a: '不会。铝导热芯被完全密封在 304/430 不锈钢夹层内部，不与食材接触。' },
      { q: '为什么硬质氧化铝锅进洗碗机后变灰白？', a: '洗碗机专用洗涤剂 pH 高达 10–12，会化学溶解表面的阳极氧化铝保护层。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '密封 304/316L 不锈钢复合层 vs. III 型阳极氧化铝 (~25–50 µm)', threshold: 'EFSA 铝 TWI: 1 mg/kg 体重/周 | 不锈钢 >315°C vs. PTFE ≤260°C', details: '复合不锈钢隔离了铝芯与酸性食材及强碱洗剂。' },
      safetyStandard: { organization: 'EFSA / 欧洲理事会 / NSF', standard: 'EFSA 2008 铝 TWI、CoE CM/Res(2013)9 与 NSF/ANSI 51', citation: '规定铝每周耐受摄入量及不锈钢镍铬迁移限值。' },
      applianceSpecs: { parameter: '酸煮与清洁规范', guideline: '番茄/醋类炖煮和机洗用 304/316 不锈钢；氧化铝锅用中性洗洁精手洗。' },
    },
    relatedComparisons: ['carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
    relatedItems: ['stainless-steel-pan', 'aluminum-pan', 'non-stick-pan'],
  },
  {
    slug: 'quartz-countertop-vs-granite-countertop-silicosis-radon-safety',
    category: 'container-material',
    item1: '天然花岗岩台面（密封火成岩板材）',
    item2: '人造石英石台面（树脂粘结高纯石英砂）',
    winner: 'depends',
    verdict:
      '就日常厨房备餐而言，密封良好的花岗岩与人造石英石均符合 NSF/ANSI 51 食品接触安全要求：花岗岩更耐高温（>260°C），石英石则完全无孔免打理。但两者在加工职业健康上差异巨大：传统人造石英石含 85%–93% 结晶二氧化硅和聚酯树脂，干式切割极易引发致命的急性矽肺（导致澳大利亚于 2024 年禁用高硅人造石、Cal/OSHA 实施严格湿切标准）。天然花岗岩含 20%–45% 二氧化硅及微量铀/钍，EPA 检测证实 >99% 商业花岗岩氡气贡献微乎其微（<0.1–0.4 pCi/L）。',
    table: [
      { aspect: '结晶二氧化硅与矽肺风险', item1Value: '20%–45% 天然石英：粉尘硅负荷较低，仍需湿切与呼吸防护', item2Value: '85%–93% 结晶二氧化硅：干切/干磨可致严重急性矽肺' },
      { aspect: '孔隙率与防菌防污', item1Value: '微孔结构（需封孔）：每 1–2 年涂刷渗透型石材防护剂', item2Value: '零孔隙（免封孔）：树脂基体永久阻隔生肉血水与渗色' },
      { aspect: '耐高温性能（热锅放置）', item1Value: '高耐热（>650°C）：可短暂耐受热锅（仍建议垫隔热垫防热震）', item2Value: '中等（~150°C 树脂上限）：热锅/空气炸锅易使聚酯树脂发黄或开裂' },
      { aspect: '氡气辐射担忧', item1Value: '>99% 板材可忽略：室内贡献通常 <0.1 pCi/L（远低于 EPA 4.0 限值）', item2Value: '几乎为零：由提纯石英砂与聚合物树脂制成' },
      { aspect: '耐酸碱清洁剂性能', item1Value: '封孔层怕酸碱：日常用中性清洁剂，醋/漂白水会破坏防护层', item2Value: '避开强碱 >pH 10/溶剂：高浓漂白水或丙酮会损伤树脂光泽' },
    ],
    item1Pros: [
      '耐高温性能远超树脂粘结的人造石英石。',
      '结晶二氧化硅含量（20%–45%）显著低于传统人造石英石（85%–93%）。',
      '不含合成聚酯树脂或 VOC 挥发物。',
      '可长期反复抛光与重新封孔翻新。',
    ],
    item2Pros: [
      '100% 无孔表面无需年度封孔，彻底阻隔生肉汁液渗入。',
      '几乎无微量铀/钍或氡气释放。',
      '花色均匀，日常肥皂水擦拭即可卫生洁净。',
      '新型低硅配方（<10%–40% 结晶硅）大幅降低加工粉尘风险。',
    ],
    useCases: [
      '灶台旁高频接触高温锅具且不想担心树脂烫黄，优先选择密封花岗岩。',
      '追求免封孔防污备餐区，可选 NSF/ANSI 51 认证低硅人造石英石（确认湿法加工）。',
      '务必确认石材加工厂全程采用湿切、局部排风与 OSHA 合规防尘措施。',
    ],
    safetyNotes: [
      '严禁在室内干切、干钻或干磨任何石材——<10 µm 可吸入结晶硅粉尘会造成不可逆肺纤维化。',
      '切勿将热慢炖锅、空气炸锅或刚离火的铁锅直接放在石英石台面上。',
      '若担心室内氡气，应使用 EPA 认证检测盒测地下室/首层空气——土壤才是主要来源。',
    ],
    faqs: [
      { q: '在人造石英石台面上直接处理食物有毒吗？', a: '没有。固化安装后的二氧化硅被锁在固态聚酯树脂中，日常擦拭或切菜不会释放粉尘；矽肺风险仅存在于切割打磨粉尘。' },
      { q: '花岗岩台面会释放危险浓度的氡气吗？', a: '极少。EPA 等权威检测表明绝大部分商业花岗岩对室内氡气的贡献低于 0.1 pCi/L，远低于 EPA 4.0 pCi/L 行动值。' },
      { q: '空气炸锅或热锅会把石英石台面烫裂吗？', a: '会的。持续 >65°C–150°C 的底部辐射热会使石英石中的聚酯树脂热胀开裂或变黄，务必使用隔热垫。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '天然花岗岩 (20–45% 硅) vs. 人造石英石 (85–93% 硅, 树脂上限 ~150°C)', threshold: 'OSHA 硅尘 PEL: 50 µg/m³ | EPA 氡气行动值: 4.0 pCi/L', details: '成品台面食品接触安全；高硅粉尘风险仅在干法加工，石英石怕 >150°C 热震。' },
      safetyStandard: { organization: 'OSHA / US EPA / NSF International', standard: 'OSHA 29 CFR 1926.1153、EPA 氡气 4.0 pCi/L 与 NSF/ANSI 51', citation: '规范加工可吸入结晶硅、室内氡气限值及无孔食品区卫生标准。' },
      applianceSpecs: { parameter: '台面隔热与封孔养护规程', guideline: '石英石上使用热电器必须垫隔热垫，花岗岩每 1–2 年封孔，严禁室内干切。' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware'],
    relatedItems: ['ceramic-pan', 'plastic-cutting-board'],
  },
];

DATA_BY_LOCALE.ja = [
  {
    slug: 'tilting-braising-pan-vs-steam-jacketed-kettle-commercial-safety',
    category: 'appliance-safety',
    item1: '業務用ティルティングパン（直火/電気式傾倒平底鍋）',
    item2: '業務用蒸気二重釜（ASME Section VIII 間接蒸気圧力容器）',
    winner: 'depends',
    verdict:
      '業務用ティルティングパン（ブラットパン）と蒸気二重釜は、NSF/ANSI 4 および ASME BPVC Section VIII Div 1 のもとで補完的な役割を担います。ティルティングパンは厚いクラッド底板を直接加熱（121°C–232°C）し、焼き付け・メイラード反応・浅い煮込みに適しており、傾倒時自動遮断（UL 197）と飛散防止が必須です。蒸気二重釜は 316L ステンレス内釜を 15–50 PSI の飽和蒸気ジャケット（121°C–148°C）で包み、出汁や濃厚ソースを焦がさず均一加熱できますが、安全逃し弁（PRV）とスチームトラップの定期点検が不可欠です。',
    table: [
      { aspect: '伝熱方式と表面温度', item1Value: '底面直接加熱（121°C–232°C）：焼き付けに最適だが濃厚ソースは焦げやすい', item2Value: '間接蒸気ジャケット（121°C–148°C @ 15–50 PSI）：360° 均一加熱で焦げ付きほぼゼロ' },
      { aspect: '主な安全規格', item1Value: 'NSF/ANSI 4、UL 197 / ANSI Z83.11：傾倒遮断インターロック・温度過昇防止', item2Value: 'ASME BPVC Section VIII Div 1 + NSF/ANSI 4：認定圧力容器と PRV 安全弁' },
      { aspect: '傾倒・火傷・飛散リスク', item1Value: '中〜高：広い注ぎ口から急流出しやすいため減速ギアと床側溝が必須', item2Value: '制御しやすい：2〜3 インチサニタリー排出弁またはギア式傾倒リップ' },
      { aspect: '酸性食材への耐食性', item1Value: '304/316 クラッド底：短時間調理向き、長時間酸煮込みは 316L 推奨', item2Value: '316L モリブデン鋼標準：トマト・酢・高塩分煮詰めに優れた耐食性' },
      { aspect: 'HACCP 危険温度帯冷却 (57°C→21°C→5°C)', item1Value: '鍋内冷却は不向き：蓄熱が大きいため 5 cm 以下のホテルパンへ即移し替え', item2Value: '優秀（冷水ジャケット仕様）：蒸気排出後に冷水/ブラインを循環可能' },
    ],
    item1Pros: [
      'グリドル・フライパン・煮込み鍋・浅蒸し器を 1 台で兼用（121°C–232°C）。',
      'ASME Section VIII 圧力容器の年次法定検査が不要。',
      '広い平底で大量のメイラード焼き付けやデグレーズが容易。',
      '開放構造で目視点検と底面洗浄がしやすい。',
    ],
    item2Pros: [
      '360° 間接蒸気加熱によりベシャメルやトマトソースの焦げ・突沸を防止。',
      '316L ステンレス内釜が酸や塩化物による孔食を防止。',
      '底部排出弁により高温液体を持ち上げず密閉移送が可能。',
      '冷水ジャケット仕様で FDA § 3-501.14 の二段階冷却を高速化。',
    ],
    useCases: [
      '大量の焼き付け、炒め物、浅いブレーズにはティルティングパンを選択。',
      'スープ、出汁、濃厚ソース、クックチル工程には蒸気二重釜を選択。',
      '71°C 以上での傾倒・排出時は注ぎ口や排出弁の正面に立たないこと。',
    ],
    safetyNotes: [
      '蒸気二重釜の ASME 安全逃し弁（PRV）を定期点検し、絶対に栓をしないこと。',
      'ティルティングパンを 5°–10° 傾けた際に加熱が自動遮断されるか毎日確認すること。',
      '調理後は 2 時間以内に 57°C→21°C へ冷却するため速やかに浅型パンへ移すこと。',
    ],
    faqs: [
      { q: '濃厚ソースに蒸気二重釜が安全な理由は？', a: '15–50 PSI の飽和蒸気（121°C–148°C）で包むため壁温が 230°C 超に跳ね上がらず、焦げ付きや突沸を防げます。' },
      { q: '業務用ティルティングパンに必要な安全認証は？', a: 'NSF/ANSI 4（衛生）、UL 197（電気）または ANSI Z83.11（ガス）、および傾倒時自動電源遮断スイッチです。' },
      { q: 'ティルティングパンの中でそのまま冷却できますか？', a: '不可。厚い底板の蓄熱で危険温度帯（57°C–5°C）に長時間留まるため、必ず 5 cm 以下の浅型パン等へ移してください。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '直熱クラッド底 (121–232°C) vs. 飽和蒸気ジャケット (15–50 PSI / 121–148°C)', threshold: '5°–10° 傾倒遮断 | PRV 最高使用圧力設定', details: '直熱底は 150°C 超の焼き付けを可能にし、ASME 蒸気ジャケットは飽和温度で焦げを防止。' },
      safetyStandard: { organization: 'ASME / NSF International / UL', standard: 'ASME BPVC Section VIII Div 1、NSF/ANSI 4、UL 197', citation: '圧力逃し弁、304/316L 食品接触材質、傾倒インターロック遮断を規定。' },
      applianceSpecs: { parameter: '移し替え・FDA § 3-501.14 冷却手順', guideline: '傾倒遮断と PRV を点検し、57°C→21°C を 2 時間以内、→5°C を 6 時間以内に冷却。' },
    },
    relatedComparisons: ['sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling', 'chlorine-bleach-vs-quat-sanitizer-food-surfaces'],
    relatedItems: ['stainless-steel-pan', 'cast-iron-skillet'],
  },
  {
    slug: 'ro-reverse-osmosis-vs-activated-carbon-pitcher-pfas-lead',
    category: 'appliance-safety',
    item1: 'シンク下逆浸透膜浄水器（NSF/ANSI 58 RO システム）',
    item2: '活性炭・イオン交換ポット型浄水器（NSF/ANSI 53 / 42）',
    winner: 'item1',
    verdict:
      'EPA 2024 年飲料水 PFAS 基準（PFOA・PFOS 各 4.0 ppt）および鉛基準（10 ppb）に対しては、NSF/ANSI 58 認証の逆浸透膜（RO）が圧倒的に優れています。0.0001 ミクロンの TFC 膜が長鎖・短鎖 PFAS（GenX、PFBS）、溶解性鉛、ヒ素 V、フッ素、硝酸塩、マイクロプラスチックを 90%–99% 以上除去します。NSF/ANSI 53 ポット型は塩素臭と認証鉛に有効ですが、短鎖 PFAS が早期に破過し硝酸塩やヒ素は除去できません。',
    table: [
      { aspect: 'ろ過孔径・除去機構', item1Value: '0.0001 µm TFC 逆浸透膜 + 前後活性炭：物理的サイズ排除＋荷電反発', item2Value: '粒状活性炭 (GAC) + イオン交換樹脂：吸着のみ（~0.5–5 µm）' },
      { aspect: 'PFAS（PFOA・PFOS・短鎖 GenX）', item1Value: '>90%–99% 除去 (NSF/ANSI 58)：EPA 4.0 ppt 基準以下に安定低減', item2Value: '変動あり (NSF/ANSI 53 P473)：初期は有効だが期限超過で短鎖 PFAS が漏出' },
      { aspect: '溶解性鉛・ヒ素 V・フッ素', item1Value: '95%–99% 除去：鉛イオン・ヒ素 V・硝酸塩・フッ素を同時除去', item2Value: 'NSF/ANSI 53 認証のみ鉛対応：NSF 42 単体ポットは鉛・ヒ素を除去不可' },
      { aspect: '微生物・バイオフィルムリスク', item1Value: '低〜中：密閉加圧式（年 1 回タンク除菌、6–12 か月毎プレフィルタ交換）', item2Value: '常温放置で高リスク：脱塩素水は雑菌繁殖しやすいため冷蔵し 2 か月毎交換' },
      { aspect: '排水とミネラル', item1Value: '排水比 1:1〜3:1：Ca²⁺/Mg²⁺ も除去（再ミネラル化なしで pH ~6.0–6.5）', item2Value: '排水ゼロ：天然カルシウム・マグネシウムと中性 pH を保持' },
    ],
    item1Pros: [
      'NSF/ANSI 58 認証で PFAS、ヒ素 V、硝酸塩を 90%–99% 以上除去。',
      '0.0001 ミクロン膜によりマイクロ・ナノプラスチックを完全遮断。',
      '12〜24 か月の長寿命にわたり安定した除去率を維持。',
      'カルサイト後段フィルタで Ca²⁺/Mg²⁺ と弱アルカリ pH を復元可能。',
    ],
    item2Pros: [
      '工事不要・排水ゼロ・初期費用が低い。',
      '天然のカルシウム・マグネシウムを保持。',
      '期限内交換の NSF/ANSI 53 モデルは鉛と塩素副生成物を低減。',
      '賃貸住宅や冷蔵庫冷水用として手軽。',
    ],
    useCases: [
      '水質検査で PFAS、ヒ素、硝酸塩、高 TDS が検出された場合は NSF/ANSI 58 RO を選択。',
      '賃貸で塩素味と認証鉛対策を行う場合は NSF/ANSI 53（42 のみは不可）ポットを選択。',
      'ポット型は必ず冷蔵し、規定水量・日数を超えて使用しないこと。',
    ],
    safetyNotes: [
      '認証番号を必ず確認：NSF 42 は味・臭い（塩素）専用で鉛や PFAS は除去しません。',
      '塩素除去後の常温水は 48–72 時間で一般細菌が増殖します。',
      '生後 2 か月未満の乳児用ミルクには小児科の煮沸指導に従い RO タンクを清潔に保つこと。',
    ],
    faqs: [
      { q: '一般的なポット型浄水器で PFAS や鉛は取れますか？', a: '鉛と PFOA/PFOS について NSF/ANSI 53 認証を取得した製品のみ対応します。基礎的な NSF/ANSI 42 製品は塩素味のみ除去します。' },
      { q: 'ミネラルがない RO 水を飲み続けても大丈夫ですか？', a: '問題ありません。WHO もカルシウム・マグネシウムの 95% 以上は食事から摂取されると報告しています。再ミネラル化フィルタで pH 7.2–7.8 に調整も可能です。' },
      { q: '古い活性炭フィルタから毒素が溶け出すことはありますか？', a: 'はい。吸着サイトが飽和すると他イオンに押し出されて濃縮放出（破過）が起きるため、期限通りの交換が不可欠です。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '0.0001 µm TFC RO 膜 vs. 粒状活性炭・イオン交換樹脂', threshold: 'EPA PFAS MCL: 4.0 ppt | 鉛基準: 10 ppb', details: 'RO は溶解イオン・短鎖 PFAS・ヒ素 V・マイクロプラスチックを除去。' },
      safetyStandard: { organization: 'US EPA / NSF International', standard: 'NSF/ANSI 58 (RO)、NSF/ANSI 53 (健康影響)、NSF/ANSI 42 (味覚)', citation: '重金属・PFAS の健康リスク低減認証と単なる塩素臭除去を明確に区別。' },
      applianceSpecs: { parameter: 'フィルタ交換・バイオフィルム管理周期', guideline: 'RO 前置は 6–12 か月・膜は 2–3 年毎、ポットは 2 か月毎に交換し冷蔵保存。' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'platinum-silicone-vs-natural-latex-baby-bottle-nipples'],
    relatedItems: ['hydroflask', 'stanley-cup'],
  },
  {
    slug: 'carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry',
    category: 'cooking-method',
    item1: '無塗装カーボンスチール中華鍋（1.5–2.0 mm 油ならし済）',
    item2: 'PTFE / セラミックフッ素加工中華鍋',
    winner: 'item1',
    verdict:
      '強火の本格炒め物には、1.5–2.0 mm の無塗装カーボンスチール中華鍋が安全性・性能ともに圧倒的勝者です。強火炒めでは鍋表面が 288°C–399°C に達し水分を一瞬で飛ばします。この温度帯では PTFE（テフロン）が熱分解（>260°C）してポリマーヒューム熱や小鳥の急性死を招く有毒ガスを放出し、セラミック加工も熱衝撃で微細クラックが生じます。油ならしした鉄・カーボンスチールは 400°C 超でも安定し、金属お玉も安全に使えます。',
    table: [
      { aspect: '安全使用上限温度', item1Value: '400°C+：強火ガス・IH でも合成樹脂ガス発生ゼロ', item2Value: '≤232°C–260°C：PTFE は 260°C 超で分解ガス発生、セラミックも劣化' },
      { aspect: '熱分解ガス・毒性リスク', item1Value: '合成ガスゼロ：食用油の発煙点管理のみ注意', item2Value: '強火で高リスク：過熱 PTFE が TFE/PFIB ガスや超微粒子を放出' },
      { aspect: '金属製中華お玉の可否', item1Value: '100% 使用可能：傷がついても油膜が自然修復', item2Value: '使用厳禁：コーティングを削り PTFE/セラミック片が食品に混入' },
      { aspect: '長時間の酸性煮込み', item1Value: '油膜剥がれ注意：トマトや酢の長時間煮込みはステンレス鍋推奨', item2Value: '無傷時は不活性：中低温の甘酢あんには対応（劣化まで）' },
      { aspect: '耐用年数', item1Value: '10 年以上・一生モノ：使うほど馴染む', item2Value: '強火では 6–24 か月：反りや剥離で短命' },
    ],
    item1Pros: [
      '315°C–400°C+ の強火でも合成コーティング劣化やフッ素ガスが一切発生しない。',
      '1.5–2.0 mm の薄手鋼板が熱応答に優れシャキッと仕上がる。',
      '鉄製お玉や竹ささら（ササラ）が使用可能。',
      'PFAS やナノ粒子を含まない天然重合油膜。',
    ],
    item2Pros: [
      '購入直後から空焼き・油ならし不要で使える。',
      '中低温（<200°C）の卵料理やとろみソースがくっつきにくい。',
      '自然乾燥でも錆びにくい。',
    ],
    useCases: [
      '強火の炒め物・高火力コンロには無塗装カーボンスチールを選択。',
      'フッ素加工鍋は中低温（<200°C）の卵・魚料理専用に限定。',
      '強火調理時は換気扇を回し、高発煙点油（精製アボカド油、ピーナッツ油、キャノーラ油）を使用。',
    ],
    safetyNotes: [
      'フッ素加工中華鍋を強火で空焚きしないこと（90 秒未満で 260°C を超えます）。',
      'PTFE 鍋を使用するキッチン付近にペットの鳥を置かないこと。',
      'アクロレインやアルデヒド発生を抑えるため油の発煙点（~230°C–270°C）を超えないこと。',
    ],
    faqs: [
      { q: 'フッ素加工の中華鍋で強火炒めはできますか？', a: '中火（<200°C）までなら可能ですが蒸し焼きになりやすく、260°C を超える本格炒めでは PTFE が熱分解します。' },
      { q: 'カーボンスチール鍋の工場出荷時の防錆剤に PFAS は入っていますか？', a: '通常は食品グレードの蜜蝋や大豆油です。お湯と洗剤で洗い落としてから油ならしを行ってください。' },
      { q: '中華鍋の強火炒めに最も安全な油は？', a: '精製アボカド油（~271°C）、精製ピーナッツ油（~232°C）、精製キャノーラ油（~230°C–245°C）など高発煙点油です。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '1.5–2.0 mm カーボンスチール (400°C+) vs. PTFE/セラミック (上限 232–260°C)', threshold: 'PTFE 熱分解 >260°C | 精製アボカド油発煙点 ~271°C', details: '強火炒めは空焚き 90 秒未満でフッ素樹脂の耐熱上限を超過します。' },
      safetyStandard: { organization: 'FDA / ACGIH / NSF', standard: '21 CFR 175.300 および ASHRAE 62.2 換気基準', citation: '高分子コーティングの熱安定限界と油煙排気を規定。' },
      applianceSpecs: { parameter: '強火炒め・換気プロトコル', guideline: '油ならし済鉄鍋と発煙点 230°C 以上の油を使い、換気扇を稼働させ PTFE 空焚きを厳禁。' },
    },
    relatedComparisons: ['instant-read-probe-vs-infrared-thermometer-food-safety', 'sulfamic-acid-vs-hydrochloric-acid-combi-oven-descaling'],
    relatedItems: ['wok', 'carbon-steel-pan', 'non-stick-pan'],
  },
  {
    slug: 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware',
    category: 'container-material',
    item1: '多層クラッド 18/10（304/316）ステンレス鍋',
    item2: '硬質アルマイト加工アルミ鍋（Type III 陽極酸化皮膜）',
    winner: 'item1',
    verdict:
      '多層クラッド 18/10（304 または 316）ステンレスは、酸性の煮込み、食洗機洗浄、IH 対応において最も安全で長寿命な選択肢です。熱伝導アルミ芯を不活性なステンレスで完全に包み込むため、トマトやワインがアルミに触れません。硬質アルマイトは軽量高伝導ですが、市販品の約 90% は内部に PTFE 等が塗装されており（寿命 2–4 年）、無塗装品も食洗機のアルカリ洗剤で皮膜が侵食されます。',
    table: [
      { aspect: '食品接触面の材質', item1Value: '18/10 (304) または 316Ti ステンレス：不活性 Cr₂O₃ 皮膜、アルミ非接触', item2Value: 'Al₂O₃ 酸化皮膜または PTFE 上塗り：市販品の多くが PTFE 併用' },
      { aspect: '酸性食材での溶出リスク', item1Value: '極小：トマトソースやワインの長時間煮込みも安全', item2Value: '無傷時は低いが傷・エッチングで上昇：酸煮込みでアルミ露出' },
      { aspect: '食洗機・アルカリ洗剤耐性', item1Value: '食洗機対応：高 pH 洗剤でも腐食・白化しない', item2Value: '手洗い専用：食洗機洗剤がアルマイト皮膜を剥離し白濁孔食' },
      { aspect: 'IH クッキングヒーター対応', item1Value: '対応（430 フェライト系外層）：全 IH で加熱可能', item2Value: '底面磁性板付きのみ：純アルミは非磁性で加熱不可' },
      { aspect: '期待耐用年数', item1Value: '25 年以上・一生モノ：クエン酸やシュウ酸で再生可能', item2Value: '3–7 年（PTFE 付きの場合）：コーティング摩耗で廃棄' },
    ],
    item1Pros: [
      '封止アルミ芯により均一加熱とアルミ溶出ゼロを両立。',
      'トマト・柑橘・ワインの長時間煮込みでも腐食しない。',
      '食洗機・IH・オーブン高温（>315°C）に完全対応。',
      'コーティング剥離がなく一生使える耐久性。',
    ],
    item2Pros: [
      '厚手 5 層ステンレスより軽量で熱伝導効率が高い。',
      'Type III 硬質アルマイトはステンレスより約 30% 表面硬度が高い。',
      '高級多層ステンレスより初期価格が抑えられる場合が多い。',
    ],
    useCases: [
      '毎日の煮込み・ソース・焼き付け・食洗機利用には多層クラッドステンレスを選択。',
      '必ず手洗いし軽さを優先する場合のみ PTFE フリー硬質アルマイトを検討。',
      '硬質アルマイト鍋は絶対に食洗機に入れないこと。',
    ],
    safetyNotes: [
      '仕様確認必須：市販「ハードアノダイズド」鍋の約 9 割は内面に PTFE やセラミックを塗装しています。',
      '重度のニッケルアレルギーがある場合は 18/0（430）やホーロー鋳鉄を推奨。',
      '内面に銀色の素地アルミが点状に露出したら使用を中止してください。',
    ],
    faqs: [
      { q: 'フッ素加工なしの硬質アルマイト鍋は安全ですか？', a: 'はい、無傷の Type III 酸化アルミ皮膜（Al₂O₃）は安定していますが、食洗機のアルカリ洗剤や長時間の酸調理で劣化します。' },
      { q: 'クラッドステンレスからアルミは溶け出しますか？', a: 'いいえ。アルミ芯は 304/430 ステンレス壁の内部に密封されており食品には一切触れません。' },
      { q: '食洗機でアルマイト鍋が白く変色したのはなぜ？', a: '食洗機用洗剤は pH 10–12 の強アルカリ性で、陽極酸化皮膜を化学的に溶かすためです。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '密封 304/316L ステンレスクラッド vs. Type III 硬質アルマイト', threshold: 'EFSA アルミ TWI: 1 mg/kg 体重/週 | ステンレス >315°C vs. PTFE ≤260°C', details: 'クラッド構造がアルミ芯を酸性食材や強アルカリ洗剤から隔離。' },
      safetyStandard: { organization: 'EFSA / 欧州評議会 / NSF', standard: 'EFSA 2008 アルミ TWI、CoE CM/Res(2013)9、NSF/ANSI 51', citation: 'アルミニウム週間耐容摂取量とニッケル・クロム溶出基準を規定。' },
      applianceSpecs: { parameter: '酸調理・洗浄プロトコル', guideline: 'トマト・酢調理と食洗機は 304/316 ステンレス、アルマイトは中性洗剤で手洗い。' },
    },
    relatedComparisons: ['carbon-steel-wok-vs-nonstick-wok-high-heat-stir-fry', 'tempered-opal-glass-vs-melamine-kids-dinnerware'],
    relatedItems: ['stainless-steel-pan', 'aluminum-pan', 'non-stick-pan'],
  },
  {
    slug: 'quartz-countertop-vs-granite-countertop-silicosis-radon-safety',
    category: 'container-material',
    item1: '天然御影石（花崗岩）ワークトップ（撥水シール済）',
    item2: 'エンジニアードクォーツ（人造水晶石・樹脂結合シリカ）',
    winner: 'depends',
    verdict:
      '家庭での通常の食品調理においては、適切にシールされた御影石もエンジニアードクォーツも NSF/ANSI 51 準拠の安全な天板です（御影石は 260°C 超の耐熱に優れ、クォーツは無孔でシール不要）。ただし加工時の労働安全衛生は大きく異なります。従来型クォーツは結晶質シリカ 85%–93% をポリエステル樹脂で固めており、乾式切断による急速進行性珪肺の集団発生が問題視されています。一方、御影石はシリカ 20%–45% で微量ウランを含みますが、EPA 調査では 99% 以上の石材でラドン放出は無視できる水準（<0.1–0.4 pCi/L）です。',
    table: [
      { aspect: '結晶質シリカと珪肺リスク', item1Value: '天然石英 20%–45%：粉塵負荷は比較的低いが湿式切断と防塵マスク必須', item2Value: '結晶質シリカ 85%–93%：乾式切断・研磨で重篤な急性珪肺リスク' },
      { aspect: '吸水性・細菌耐性', item1Value: '微多孔質（シール必要）：1–2 年ごとに浸透性シーラー塗布', item2Value: '無孔質（シール不要）：樹脂マトリクスが肉汁や水分を完全遮断' },
      { aspect: '耐熱性（熱い鍋の直置き）', item1Value: '高い（>650°C）：短時間の高温に耐える（熱衝撃防止に鍋敷き推奨）', item2Value: '中程度（樹脂限界 ~150°C）：熱い鍋やノンフライヤーで樹脂が黄変・ひび割れ' },
      { aspect: 'ラドン・微量放射線懸念', item1Value: '99% 以上で無視できる水準：寄与度 <0.1 pCi/L（EPA 基準 4.0 pCi/L）', item2Value: 'ほぼゼロ：精製石英砂とポリマー樹脂から製造' },
      { aspect: '洗剤・酸への耐性', item1Value: 'シーラーは酸・塩素に弱い：中性洗剤を使用し酢や漂白剤は避ける', item2Value: '強アルカリ (>pH 10)・溶剤厳禁：高濃度漂白剤やアセトンで艶が失われる' },
    ],
    item1Pros: [
      '樹脂結合のクォーツよりはるかに高い耐熱性。',
      '従来型クォーツ（85%–93%）より結晶質シリカ含有量（20%–45%）が低い。',
      '合成ポリエステル樹脂や VOC 放散がゼロ。',
      '再研磨と再シーリングにより数十年維持可能。',
    ],
    item2Pros: [
      '100% 無孔質で年次シーリング不要、生肉汁の浸透を防止。',
      '微量ウランやラドン放出が実質ゼロ。',
      '均一な柄と中性洗剤での簡単な日常除菌。',
      '最新の低シリカ配合（<10%–40%）により加工リスクを低減。',
    ],
    useCases: [
      'コンロ周りでの高温作業や樹脂焦げリスク回避にはシール済御影石を選択。',
      'メンテナンスフリーの無孔調理台には NSF/ANSI 51 認証低シリカクォーツ（湿式加工品）を選択。',
      '加工業者には湿式切断・局所排気・OSHA 準拠の防塵対策を必ず確認。',
    ],
    safetyNotes: [
      '自宅で石材を絶対に乾式切断・穴あけ・研磨しないこと（10 µm 未満の結晶シリカ粉塵は不可逆的肺線維症の原因）。',
      'クォーツ天板の上に低温調理器・電気鍋・熱いフライパンを直置きしないこと。',
      'ラドンが心配な場合は EPA 認証キットで 1 階・地下室の空気を測定（主因は土壌ガス）。',
    ],
    faqs: [
      { q: 'クォーツ天板の上で食材を扱うと有害ですか？', a: 'いいえ。硬化・設置後はシリカが固体樹脂内に固定されており、通常の清掃や調理で飛散しません。珪肺リスクは切断・研磨粉塵に限られます。' },
      { q: '御影石の天板から危険な量のラドンが出ますか？', a: '極めて稀です。EPA の試験でも商業用御影石の大半は 0.1 pCi/L 未満で、対策基準 4.0 pCi/L を大きく下回ります。' },
      { q: 'ノンフライヤーや熱い鍋でクォーツが割れることはありますか？', a: 'あります。65°C–150°C 超の持続的な輻射熱でポリエステル樹脂が熱膨張し変色・クラックを起こすため、必ず断熱鍋敷きを使ってください。' },
    ],
    technicalSpecs: {
      materialThermal: { property: '天然御影石 (シリカ 20–45%) vs. クォーツ (シリカ 85–93%, 樹脂限界 ~150°C)', threshold: 'OSHA シリカ PEL: 50 µg/m³ | EPA ラドン: 4.0 pCi/L', details: '施工後の天板は食品接触安全。高リスクは乾式加工粉塵と樹脂の熱衝撃に限定。' },
      safetyStandard: { organization: 'OSHA / US EPA / NSF International', standard: 'OSHA 29 CFR 1926.1153、EPA ラドン 4.0 pCi/L、NSF/ANSI 51', citation: '吸入性結晶質シリカ、室内ラドン基準、無孔食品接触衛生を規定。' },
      applianceSpecs: { parameter: '天板耐熱・シーリング管理プロトコル', guideline: 'クォーツには断熱鍋敷きを必須とし、御影石は 1–2 年毎シーリング、室内乾式加工は厳禁。' },
    },
    relatedComparisons: ['chlorine-bleach-vs-quat-sanitizer-food-surfaces', 'hard-anodized-aluminum-vs-clad-stainless-steel-cookware'],
    relatedItems: ['ceramic-pan', 'plastic-cutting-board'],
  },
];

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

  // Also append canonical technicalSpecs to src/data/specs/compare.cjs
  const specsPath = path.join(ROOT, 'src/data/specs/compare.cjs');
  const existingSpecs = require(specsPath);
  const missingSpecs = DATA_BY_LOCALE.en.filter((c) => !existingSpecs[c.slug]);
  if (missingSpecs.length > 0) {
    let src = fs.readFileSync(specsPath, 'utf8');
    const eol = src.includes('\r\n') ? '\r\n' : '\n';
    const anchor = `${eol}};${eol}`;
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
    console.log('[specs] All 5 Wave 113 specs already in src/data/specs/compare.cjs');
  }
}

if (require.main === module) {
  run();
}

module.exports = { wave113Slugs };
