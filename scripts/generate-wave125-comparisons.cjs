#!/usr/bin/env node
'use strict';

/**
 * Wave 125 (TOOL-CONSUMER-152):
 * Adds 5 peer-reviewed & regulatory-grounded comparisons across all 5 languages
 * (323 -> 328 comparisons, +25 localized pages -> 13,132 total pages)
 * and appends canonical technicalSpecs to src/data/specs/compare.cjs.
 *
 * Idempotent: re-running replaces matching Wave 125 slugs cleanly without duplicates.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const wave125Slugs = [
  'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
  'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
  'hot-surface-igniter-vs-spark-ignition-gas-oven',
  'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
  'dual-fuel-range-vs-all-gas-range-safety',
];

const DATA_BY_LOCALE = {
  en: [
    {
      slug: 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
      category: 'appliance-safety',
      item1: 'Gas Forced-Air Conveyor Pizza Oven',
      item2: 'Electric Commercial Deck Stone Oven',
      winner: 'depends',
      verdict:
        'For high-throughput pizzerias needing uniform bake times under strict staffing, gas forced-air conveyor ovens deliver massive hourly output—but they generate intense continuous convective plumes (100,000–195,000+ BTU/hr) and combustion carbon monoxide (CO) risks through permanently open entry and exit portals. Electric commercial deck stone ovens trade raw conveyor speed for dramatically safer indoor air quality: they emit zero indoor CO, NO₂, or benzene from fuel combustion, retain heat behind insulated doors, and can qualify for UL 710B ventless catalytic operation (≤5.0 mg/m³ EPA Method 202 grease-laden vapor at 500 CFM) when approved by the local AHJ. Choose gas conveyor units only when paired with NFPA 96 Type I hoods, ≥80% interlocked make-up air, ANSI Z83.11 / CSA 1.8 burner tuning (≤800 ppm air-free CO), and daily crumb-tray cleaning to keep staff well below OSHA 50 ppm PEL, NIOSH 35 ppm REL (10-hr TWA), and ACGIH 25 ppm TLV benchmarks.',
      table: [
        {
          aspect: 'Combustion Byproducts (CO, NO₂ & Benzene)',
          item1Value: 'Gas burners generate CO, NO₂ & flue heat; certified ≤800 ppm (0.08%) air-free CO under ANSI Z83.11 / CSA 1.8',
          item2Value: 'ZERO indoor fuel combustion byproducts (no CO or NO₂ from heating elements)',
        },
        {
          aspect: 'Enclosure Geometry & Heat Plume Loss',
          item1Value: 'Permanently open loading/unloading portals; 1,500–3,500 FPM impingement jets vent 100,000–195,000+ BTU/hr',
          item2Value: 'Insulated sealed doors open intermittently; dramatically lower continuous sensible heat spillover',
        },
        {
          aspect: 'Exhaust Hood & Ventless Eligibility',
          item1Value: 'Mandatory ducted Type I (grease/meats) or flue/Type II hood; ineligible for UL 710B electric ventless exemption',
          item2Value: 'Type I hood for fatty meats unless certified UL 710B ventless (≤5.0 mg/m³ EPA 202 @ 500 CFM) + AHJ sign-off',
        },
        {
          aspect: 'Flour Dust & Pyrolysis PM2.5 Hazard',
          item1Value: 'HIGH risk: semolina/flour clogs primary air shutters (yellow soot flames spike CO) & pyrolyzes on crumb pans',
          item2Value: 'Moderate risk: starch chars on hot stone deck, producing PM2.5, but zero burner shutter CO starvation',
        },
        {
          aspect: 'Occupational CO Limits & Interlocks',
          item1Value: 'Must maintain well below OSHA 50 ppm PEL (8-hr), NIOSH 35 ppm REL (10-hr; 200 ceiling) & ACGIH 25 ppm TLV',
          item2Value: 'Eliminates appliance CO poisoning; ventilation focus shifts solely to grease aerosol, steam & heat',
        },
      ],
      item1Pros: [
        'Unmatched continuous pie throughput with repeatable bake profiles for multi-shift delivery chains.',
        'Minimal operator skill required—no deck rotation or stone hot-spot juggling during peak rushes.',
        'Lower utility electricity demand in buildings with existing high-capacity natural gas or LP service.',
        'Easy split-belt modularity allows independent temperatures for pizzas, sides, and toasted sandwiches.',
      ],
      item2Pros: [
        'Zero indoor combustion CO, NO₂, or benzene emissions—eliminates backdrafting poisoning hazards.',
        'Sealed insulated doors dramatically lower ambient kitchen heat stress and HVAC cooling loads.',
        'Eligible for UL 710B catalytic ventless installations where model codes and local AHJ rules permit.',
        'Superior radiant cordierite/brick bottom crispness for artisan Neapolitan and sourdough crusts.',
      ],
      useCases: [
        'High-volume delivery pizzerias running gas conveyor ovens should specify 12-inch hood overhangs beyond both open portals, interlock gas valves with exhaust and ≥80% make-up air, vacuum burner shutters bi-weekly, and mount calibrated CO alarms.',
        'Urban kiosks, food halls, or low-ceiling storefronts lacking roof ductwork should prioritize electric deck ovens or UL 710B-listed electric ventless ovens rather than forcing gas combustion into tight spaces.',
        'Regardless of fuel source, baking fatty meats like pepperoni or sausage creates grease-laden vapor governed by NFPA 96 Section 5.1 and IMC Section 507.',
      ],
      safetyNotes: [
        'Negative kitchen pressure (-0.05 to -0.20 in w.c.) caused by missing or switched-off make-up air reverses natural flue drafts on gas conveyor ovens, pushing odorless CO directly into line cooks’ breathing zone.',
        'Never ignore yellow or flickering burner flames on a gas conveyor deck: even 15%–30% primary air starvation from flour dust can push flue CO past ANSI Z83.11’s 800 ppm air-free limit.',
        'Empty wire-mesh conveyor crumb pans every night—trapped cornmeal and flour undergo continuous pyrolysis at 250°C–480°C, releasing respirable PM2.5, acrolein, and combustible duct deposits.',
      ],
      faqs: [
        {
          question: 'Can a commercial gas conveyor pizza oven run ventless under UL 710B?',
          answer: 'No. Model mechanical and fire codes (IMC and NFPA 96) restrict the UL 710B ventless exemption (≤5.0 mg/m³ EPA Method 202 grease-laden vapor at 500 CFM) to electric cooking appliances. Gas-fired pizza ovens generate carbon monoxide, NO₂, and combustion flue gases that require active ducted exhaust.',
        },
        {
          question: 'What are the OSHA, NIOSH, and ACGIH carbon monoxide limits for pizzeria kitchens?',
          answer: 'OSHA enforces a 50 ppm 8-hour TWA PEL (29 CFR 1910.1000 Table Z-1). NIOSH recommends a stricter 35 ppm 10-hour TWA REL with a 200 ppm ceiling limit, and ACGIH publishes an 8-hour TWA TLV of 25 ppm.',
        },
        {
          question: 'Why does an electric deck oven stay safer in a poorly ventilated kitchen?',
          answer: 'Electric resistance elements produce zero combustion CO, NO₂, or unburned hydrocarbons, eliminating backdrafting poison hazards. Its insulated sealed doors also drastically reduce continuous convective heat plumes compared with permanently open conveyor oven portals.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Open-Portal Gas Impingement Conveyor vs. Sealed Electric Deck Stone Oven',
          threshold: 'ANSI Z83.11: ≤800 ppm Air-Free CO | OSHA 50 / NIOSH 35 (10-hr) / ACGIH 25 ppm | UL 710B: ≤5.0 mg/m³',
          details: 'Gas conveyor ovens vent 100,000–195,000+ BTU/hr continuously through open ends; electric deck ovens eliminate combustion gases and retain radiant heat behind sealed doors.',
        },
        safetyStandard: {
          organization: 'NFPA / ANSI / CSA / UL / OSHA / NIOSH',
          standard: 'NFPA 96, ANSI Z83.11 / CSA 1.8, UL 710B (EPA Method 202) & 29 CFR 1910.1000',
          citation: 'Benchmarks flue-gas air-free CO certification, kitchen grease exhaust rules, and occupational carbon monoxide TWA limits.',
        },
        applianceSpecs: {
          parameter: 'Commercial Pizza Oven Ventilation & Hygiene Protocol',
          guideline: 'Pair gas conveyors with 12-in overhang Type I hoods, ≥80% interlocked MUA, bi-weekly shutter cleaning, daily crumb-pan emptying, and wall CO monitors.',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'gas-oven-vs-electric-convection-oven',
        'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
    {
      slug: 'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
      category: 'appliance-safety',
      item1: 'Ducted NFPA 96 Type I Exhaust Hood',
      item2: 'UL 710B Ventless Catalytic Hood System',
      winner: 'depends',
      verdict:
        'A ducted NFPA 96 Type I grease exhaust hood is the universal gold standard for safety: it handles gas-fired burners, fatty meat toppings, heavy smoke, and heat outdoors while combining listed UL 1046 stainless steel baffle filters with UL 300 automatic wet-chemical fire suppression. A UL 710B ventless catalytic recirculating system is a legal, engineered alternative strictly for approved ELECTRIC ovens whose worst-case effluent tests at or below 5.0 mg/m³ of grease-laden condensable particulate vapor via EPA Method 202 at 500 CFM—and only with local Authority Having Jurisdiction (AHJ) sign-off. It cannot legally be used for gas ovens, wood-fired brick ovens, or neglected grease-filter maintenance, and it still returns sensible heat and humidity into the room. Choose Type I whenever roof ductwork is feasible or fuel combustion is present; reserve UL 710B solely for verified electric ventless-listed equipment in duct-constrained spaces.',
      table: [
        {
          aspect: 'Permitted Fuel & Equipment Types',
          item1Value: 'Gas, electric, solid-fuel (with spark arrestor), open-flame & high-grease cooking',
          item2Value: 'ELECTRIC cooking appliances ONLY with integral/listed UL 710B recirculating certification',
        },
        {
          aspect: 'Grease Effluent & Regulatory Standard',
          item1Value: 'NFPA 96, IMC § 507 & UL 710; continuous outdoor exhaust via welded grease ducts',
          item2Value: 'UL 710B / EPA Method 202: ≤5.0 mg/m³ condensable grease vapor @ 500 CFM + AHJ approval',
        },
        {
          aspect: 'Fire Suppression & Filter Media',
          item1Value: 'Listed UL 1046 stainless steel baffle filters + integrated UL 300 automatic fire suppression',
          item2Value: 'Multi-stage grease traps, catalytic converter & charcoal/HEPA media (no standalone mesh)',
        },
        {
          aspect: 'Make-Up Air (MUA) & Heat Removal',
          item1Value: 'Removes heat, steam & fumes outdoors; requires ≥80% interlocked MUA to prevent backdrafting',
          item2Value: 'Recirculates filtered air into kitchen—adds sensible heat & moisture load to HVAC',
        },
        {
          aspect: 'Ongoing Maintenance Failure Mode',
          item1Value: 'Skipped professional duct/baffle degreasing risks combustible NFPA 96 grease fires',
          item2Value: 'Fouled catalysts or saturated charcoal filters lose capture efficiency and breach 5.0 mg/m³',
        },
      ],
      item1Pros: [
        'Clears combustion gases (CO, NO₂), heat, steam, odors, and heavy grease completely outdoors.',
        'Supports gas conveyor ovens, deck ovens, pepperoni/sausage menus, and future menu expansion.',
        'Predictable AHJ inspection acceptance across virtually all North American municipalities.',
        'Integrated UL 300 fire suppression protects kitchens during high-heat grease flare-ups.',
      ],
      item2Pros: [
        'Eliminates costly welded vertical grease shafts, rooftop exhaust fans, and structural penetrations.',
        'Ideal for airports, malls, heritage buildings, and ground-floor leaseholds without roof access.',
        'Verified ≤5.0 mg/m³ EPA Method 202 grease output keeps approved electric setups code-compliant.',
        'Avoids creating strong building negative pressure when paired with properly sized room HVAC.',
      ],
      useCases: [
        'Full-service pizzerias using gas ovens, heavy mozzarella/pepperoni menus, or solid fuels must install a ducted NFPA 96 Type I hood with UL 1046 baffles, UL 300 suppression, and balanced MUA.',
        'Cafés, kiosks, and satellite pizza concepts operating electric rapid-cook or ventless-listed conveyor ovens should confirm written UL 710B EPA Method 202 documentation and prior AHJ approval before signing a lease.',
        'Remember that even UL 710B ovens require extra air-conditioning tonnage to reject recirculated heat and strict adherence to factory catalyst and filter-replacement intervals.',
      ],
      safetyNotes: [
        'Never install a gas-fired or solid-fuel pizza oven beneath a UL 710B recirculating hood: catalytic grease filters do not capture carbon monoxide or replace flue combustion venting.',
        'In ducted Type I installations, verify at least 80%–90% dedicated make-up air interlocks so dining rooms and gas oven flues never suffer negative-pressure backdrafting.',
        'Log filter washes, catalyst cleanings, and NFPA 96 duct degreasing schedules—grease buildup inside ducts or bypassed UL 710B interlock switches turns routine rushes into flash-fire events.',
      ],
      faqs: [
        {
          question: 'What is the EPA Method 202 grease limit for UL 710B ventless hoods?',
          answer: 'Under UL 710B, IMC, and NFPA 96 hood-exemption language, an approved testing laboratory must certify that grease-laden condensable particulate emissions do not exceed 5.0 mg/m³ when measured via EPA Method 202 at a 500 CFM exhaust rate.',
        },
        {
          question: 'Why does a UL 710B ventless hood still require local AHJ approval?',
          answer: 'Model codes establish the technical threshold (electric appliance, ≤5.0 mg/m³), but local Authorities Having Jurisdiction (fire marshals and building departments) enforce menu limits, spacing, air-conditioning capacity, and interlock rules specific to each building.',
        },
        {
          question: 'Can a Type I hood operate safely without interlocked Make-Up Air?',
          answer: 'No. Pulling thousands of CFM outdoors without replacing at least 80% through a tempered Make-Up Air system drops kitchen pressure negatively (-0.05 to -0.20 in w.c.), causing gas-oven CO backdrafting, slamming doors, and poor hood capture.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Ducted Welded Type I Grease Hood vs. Electric UL 710B Catalytic Recirculator',
          threshold: 'UL 710B / EPA Method 202: ≤5.0 mg/m³ @ 500 CFM | NFPA 96 MUA: ≥80% Replacement Air',
          details: 'Type I exhaust removes combustion gases, heat, and grease outdoors; UL 710B treats grease aerosols on approved electric ovens only and recirculates room heat.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / ICC / EPA',
          standard: 'NFPA 96 § 5.1, IMC § 507, UL 710 / UL 710B, UL 1046, UL 300 & EPA Method 202',
          citation: 'Governs grease-laden vapor classification, ventless electric exemptions, baffle flame arrestance, and automatic fire suppression.',
        },
        applianceSpecs: {
          parameter: 'Commercial Kitchen Hood Selection Rule',
          guideline: 'Mandate Type I hoods for all gas/solid-fuel ovens and unexempted fatty meats; verify written UL 710B listing + AHJ approval before installing electric ventless units.',
        },
      },
      relatedComparisons: [
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'hot-surface-igniter-vs-spark-ignition-gas-oven',
      category: 'appliance-safety',
      item1: 'Hot Surface Igniter (HSI) Gas Oven',
      item2: 'Direct Spark Ignition (DSI) Gas Oven',
      winner: 'depends',
      verdict:
        'Both hot-surface igniters (HSI) and direct spark ignition (DSI) can safely light residential and professional gas ovens—until degradation or misalignment causes delayed ignition, where unburned natural gas or LP pools inside the closed cavity and deflagrates suddenly. That exact failure mode triggered CPSC Recall #26-419 (April 16, 2026) covering ~433 U.S. (+70 Canada) Fisher & Paykel 30", 36", and 48" RGV3 freestanding professional gas ranges, where faulty oven ignitor assemblies led to 16 U.S. and 2 Canadian delayed-ignition reports (including 1 minor burn injury). Silicon carbide/nitride HSIs act as series thermal switches that degrade gradually, slowing heat-up and creating gassy light-off lags as resistance drifts. Direct spark systems eliminate aging glow-bars and enforce tight electronic trial-for-ignition lockouts, but dirty, damp, or bent ceramic electrodes can still misfire and trigger puffs. Prioritize models with robust flame-proving lockouts, immediate smell-of-gas shutoffs, and prompt recall checks.',
      table: [
        {
          aspect: 'Ignition Physics & Component',
          item1Value: 'Silicon carbide or silicon nitride glow-bar heated >1,000°C (>1,200°F+ surface)',
          item2Value: 'High-voltage intermittent electric spark arc across ceramic-insulated electrode',
        },
        {
          aspect: 'Gas Valve Safety Interlock',
          item1Value: 'Wired in series with bimetal safety valve; relies on sufficient amperage draw to open gas',
          item2Value: 'Electronic control module opens valve & times fixed trial-for-ignition lockout window',
        },
        {
          aspect: 'Primary Delayed-Ignition Failure Mode',
          item1Value: 'Gradual aging: glows red yet heats too slowly / drifts electrically, delaying snap light-off',
          item2Value: 'Binary or fouling: grease, moisture, or bent electrode misses gas stream during spark',
        },
        {
          aspect: 'Recent Regulatory Recall Context (2026)',
          item1Value: 'CPSC #26-419 (Apr 16, 2026): Fisher & Paykel RGV3 delayed oven ignition (free ignitor repair)',
          item2Value: 'Recall inspections apply across any gas oven igniter/electrode fault allowing gas pooling',
        },
        {
          aspect: 'Environmental Draft Sensitivity',
          item1Value: 'CPSC notes strong exhaust hoods/drafts can cool glow-bar plumes & delay light-off',
          item2Value: 'High-velocity drafts can deflect thin gas ribbons past spark gap before flame proving',
        },
      ],
      item1Pros: [
        'Simple series bimetal valve interlock prevents raw gas flow when an HSI breaks open-circuit.',
        'Quiet operation with no repetitive clicking sound during bake-burner cycling.',
        'Widely available replacement glow-bars and straightforward diagnostic amperage checks.',
        'Proven track record across decades of standard domestic gas ovens when replaced proactively.',
      ],
      item2Pros: [
        'Eliminates gradual silicon-carbide thermal degradation and slow-glow lag over years of baking.',
        'Crisp, near-instant ignition reduces raw gas odor at start-up.',
        'Strict electronic trial-for-ignition timers cut the gas valve and trigger lockout upon failed lighting.',
        'Lower continuous electrical draw during bake cycles compared with energized hot-surface bars.',
      ],
      useCases: [
        'Owners of Fisher & Paykel 30", 36", or 48" RGV3 freestanding professional gas ranges should inspect the rating plate (behind the front lower kickstrip or rear panel) for serial prefixes EEV, ERV, EAV, EYV, EUV, ELV, or RFV under CPSC Recall #26-419.',
        'Any household noticing a "whoosh," boom, flickering orange flare, door pop, or raw gas smell exceeding 4–5 seconds when preheating a gas oven should turn the knob OFF, vent the room, and schedule technician service before baking again.',
        'Note that under Recall #26-419, affected RGV3 owners must stop using the oven cavity only while stovetop burners remain safe to operate pending free in-home ignitor repair.',
      ],
      safetyNotes: [
        'Never attempt to light a malfunctioning gas oven manually with a long lighter or match while troubleshooting a delayed-ignition defect.',
        'Keep oven bottoms clean of spilled grease, foil liners that block airflow ports, and harsh caustic cleaners that corrode fragile igniter ceramics or spark electrodes.',
        'If replacing a gas range altogether, consider dual-fuel (electric oven) or full induction to eliminate enclosed gas-oven combustion and delayed-ignition risks completely.',
      ],
      faqs: [
        {
          question: 'Which gas ranges are covered by CPSC Recall #26-419 for delayed oven ignition?',
          answer: 'Issued April 16, 2026, Recall #26-419 covers ~433 U.S. and 70 Canada Fisher & Paykel 30", 36", and 48" freestanding professional gas ranges (RGV3 series) with serial prefixes EEV, ERV, EAV, EYV, EUV, ELV, or RFV. Affected ovens require free in-home ignitor repair; cooktops remain safe to use.',
        },
        {
          question: 'Can a glowing red hot-surface igniter still cause dangerous delayed ignition?',
          answer: 'Yes. Aging silicon-carbide/nitride igniters lose electrical conductivity and heat slower even while visibly glowing orange-red. If they draw just enough current to crack the safety valve without instant flame ignition, gas pools inside the cavity before igniting with a sudden boom or door pop.',
        },
        {
          question: 'Why are direct spark ignition lockouts helpful for oven safety?',
          answer: 'Electronic DSI modules open the gas valve only during a brief fixed trial-for-ignition window (typically a few seconds). If the flame sensor does not detect established combustion before timeout, the module shuts off gas immediately rather than letting fuel accumulate.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Silicon Carbide/Nitride HSI (>1,000°C) vs. Direct Spark Electrode (DSI)',
          threshold: 'CPSC #26-419: ~433 US + 70 CA RGV3 Units | 18 Delayed-Ignition Reports | 1 Minor Burn',
          details: 'Aging HSIs lag below snap-ignition temperature while partially energizing bimetal valves; dirty or bent DSI electrodes can misfire before flame-sensor lockout.',
        },
        safetyStandard: {
          organization: 'US CPSC / ANSI / CSA',
          standard: 'CPSC Recall #26-419 (Apr 16, 2026) & ANSI Z21.1 / CSA 1.1 Gas Range Standards',
          citation: 'Covers Fisher & Paykel RGV3 serial prefixes EEV, ERV, EAV, EYV, EUV, ELV, RFV and delayed oven ignition burn prevention.',
        },
        applianceSpecs: {
          parameter: 'Gas Oven Delayed-Ignition Action Protocol',
          guideline: 'Stop oven use immediately on any "whoosh," door pop, or >5s gas odor; verify RGV3 serial plates and schedule free authorized ignitor repair.',
        },
      },
      relatedComparisons: [
        'dual-fuel-range-vs-all-gas-range-safety',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
        'gas-oven-vs-electric-convection-oven',
        'induction-vs-gas-stove',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
      category: 'appliance-safety',
      item1: 'Concealed Handle Float Valve Cooker',
      item2: 'UL 1026 Visible Lid-Lock Electric Cooker',
      winner: 'item2',
      verdict:
        'A UL 1026 certified electric pressure cooker featuring a clearly visible top-lid float valve, redundant mechanical lid-locking pin, and accurately etched MAX-fill lines is decisively safer than budget models with concealed handle valves or flawed volume markings. On February 24, 2026, the U.S. CPSC issued unilateral Safety Warning #26-280 covering ~43,500 Gourmia 6-quart digital pressure cookers (Model GPC625, sold 2017–2020 mainly at Best Buy for $50–$80) after both Steelstone Group LLC and Best Buy declined an acceptable recall remedy. Three compounding flaws drove severe second-degree burns: the lid could unlock while pressurized, the float valve was hidden inside the handle where cooks could not verify depressurization, and inaccurate inner-pot markings risked overfilling. Dispose of flagged units immediately—never resell or donate them—and verify UL 1026 (electrical + harmonized pressure containment equivalent to stovetop UL 136) when choosing a replacement.',
      table: [
        {
          aspect: 'Float Valve Visibility & Status Check',
          item1Value: 'Concealed inside lid handle recess—users cannot readily tell if pressure pin is UP or DOWN',
          item2Value: 'Exposed high-contrast top-lid pin clearly signals pressurized vs. safe-to-open state',
        },
        {
          aspect: 'Pressurized Lid-Unlock Interlock',
          item1Value: 'Defective designs (e.g. GPC625) allow lid rotation & opening under steam pressure',
          item2Value: 'Redundant mechanical lock physically blocks lid twist until internal pressure drops to zero',
        },
        {
          aspect: 'Inner-Pot Fill-Line Accuracy',
          item1Value: 'Inaccurate GPC625 markings encourage accidental overfilling & steam-vent clogging',
          item2Value: 'Verified laser-etched marks enforce ≤2/3 full (solids) & ≤1/2 full (foaming beans/grains)',
        },
        {
          aspect: 'Certification & Regulatory Action',
          item1Value: 'CPSC Safety Warning #26-280 (Feb 24, 2026): ~43,500 GPC625 units, NO recall refund/fix',
          item2Value: 'Third-party UL 1026 certification (harmonized pressure safety aligned with UL 136)',
        },
        {
          aspect: 'Flash-Boiling Second-Degree Burn Risk',
          item1Value: 'HIGH: superheated liquid (>100°C) erupts instantaneously when lid releases under pressure',
          item2Value: 'Low when vents are clean, fill lines honored, and pressure releases naturally/safely',
        },
      ],
      item1Pros: [
        'Slightly sleeker exterior handle aesthetics when manufacturers tuck hardware out of sight.',
        'Lower retail clearance pricing ($50–$80 historic range)—though severe burn risk outweighs savings.',
      ],
      item2Pros: [
        'Instant visual confirmation from across the kitchen whether the top-mounted float pin has dropped.',
        'Redundant pressure-actuated lock prevents forced lid opening while steam remains inside.',
        'Independent UL 1026 listing validates electrical insulation, thermal cutoffs, and pressure containment.',
        'Accurate inner-pot graduations keep beans, rice, and broths below foaming vent-clog thresholds.',
      ],
      useCases: [
        'Check the bottom/rear nameplate of any stored Gourmia electric pressure cooker for Model GPC625 (6-quart, sold 2017–2020 mainly at Best Buy). Do not confuse GPC625 (#26-280) with the separate Gourmia GTF7530 air fryer oven recall (#27-069).',
        'If you own a GPC625, stop using it immediately, recycle/dispose of it responsibly per local e-waste rules, and never donate, gift, or sell it secondhand—no refund or repair kit exists under unilateral Warning #26-280.',
        'When cooking foaming legumes, oats, or pasta in any UL 1026 multi-cooker, fill no higher than 1/2 full and allow a 10–15 minute natural pressure release before venting.',
      ],
      safetyNotes: [
        'Never force a pressure cooker lid open if it resists twisting—resistance means trapped superheated steam above 100°C (212°F) can flash-boil violently across face, chest, and arms.',
        'Inspect the silicone sealing ring, anti-block shield, and float-valve silicone gasket before every cook; food starch lodged beneath the pin can mimic depressurization or block venting.',
        'Note that UL 136 governs non-electric stovetop pressure cookers (≤15 psig), whereas UL 1026 governs electric countertop multi-cookers with harmonized mechanical lid-lock and pressure-relief tests.',
      ],
      faqs: [
        {
          question: 'Why did CPSC issue unilateral Safety Warning #26-280 instead of a recall for Gourmia GPC625?',
          answer: 'Neither importer Steelstone Group LLC (Gourmia) nor primary retailer Best Buy Co., Inc. agreed to an acceptable voluntary recall remedy. CPSC therefore published Safety Warning #26-280 on February 24, 2026 directly advising immediate disposal with no manufacturer refund or repair.',
        },
        {
          question: 'Can I donate or sell a Gourmia GPC625 pressure cooker that still works?',
          answer: 'No. CPSC warns owners never to resell, donate, or give away appliances subject to unilateral burn-hazard safety warnings because secondhand recipients rarely learn about the lid-opening defect.',
        },
        {
          question: 'What is the difference between UL 1026 and UL 136 pressure cooker certifications?',
          answer: 'UL 136 covers externally heated stovetop pressure cookers (≤15 psig / 103 kPa), while UL 1026 covers plug-in electric pressure cookers and multi-cookers, combining electrical/thermal cutoff tests with harmonized mechanical pressure-relief and lid-interlock safeguards.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Concealed Handle Float Valve vs. UL 1026 Exposed Top-Lid Interlock Pin',
          threshold: 'CPSC #26-280: ~43,500 GPC625 Units | MAX Fill: ≤2/3 Solids, ≤1/2 Foaming Foods',
          details: 'Superheated liquid >100°C (212°F) flash-boils instantly if a lid unlocks under pressure; exposed float pins and accurate pot markings prevent premature opening and vent fouling.',
        },
        safetyStandard: {
          organization: 'US CPSC / UL',
          standard: 'CPSC Safety Warning #26-280 (Feb 24, 2026), UL 1026 (Electric) & UL 136 (Stovetop)',
          citation: 'Documents Steelstone Group LLC / Best Buy Gourmia GPC625 unilateral warning (distinct from GTF7530 recall #27-069) and third-party interlock standards.',
        },
        applianceSpecs: {
          parameter: 'Electric Pressure Cooker Inspection & Replacement Rule',
          guideline: 'Retire and safely dispose of GPC625 immediately (do not donate); buy UL 1026 models with exposed top float pins, anti-block shields, and etched fill lines.',
        },
      },
      relatedComparisons: [
        'stovetop-pressure-cooker-vs-electric-pressure-cooker',
        'pressure-canner-vs-instant-pot-canning',
        'aluminum-vs-stainless-steel-pressure-cooker',
        'slow-cooker-vs-instant-pot',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/instant-pot-pressure-release-checker/',
        '/tools/pressure-cooker-instant-pot-safety-simulator/',
      ],
    },
    {
      slug: 'dual-fuel-range-vs-all-gas-range-safety',
      category: 'appliance-safety',
      item1: 'Dual-Fuel Range (Gas Top + Electric Oven)',
      item2: 'All-Gas Range (Gas Top + Gas Oven)',
      winner: 'item1',
      verdict:
        'For indoor air quality and oven ignition safety, a dual-fuel range (gas cooktop paired with an enclosed electric oven) is measurably safer than an all-gas range. Because all-gas ovens fire a 15,000–30,000 BTU enclosed gas burner repeatedly during preheating and roasting, they continuously release nitrogen dioxide (NO₂), carbon monoxide (CO), and trace combustion pollutants directly into the kitchen—and carry an extra oven gas valve and igniter subject to delayed-ignition failures (as seen in CPSC Recall #26-419 on Fisher & Paykel RGV3 ranges). A dual-fuel range produces ZERO NO₂, CO, or benzene inside its electric oven cavity while offering even dry convection baking. However, because BOTH ranges still burn gas on the cooktop, neither matches an induction range for total indoor air protection: always run an outdoor-ducted range hood whenever lighting stovetop burners.',
      table: [
        {
          aspect: 'Oven Combustion Emissions (NO₂, CO, Benzene)',
          item1Value: 'ZERO fuel combustion emissions—enclosed electric bake, broil & convection elements',
          item2Value: 'Active 15,000–30,000 BTU gas burner releases NO₂, CO & water vapor during bake cycles',
        },
        {
          aspect: 'Stovetop Combustion Emissions',
          item1Value: 'Identical gas burner NO₂, benzene & trace methane leak risk (requires vented hood)',
          item2Value: 'Identical gas burner NO₂, benzene & trace methane leak risk (requires vented hood)',
        },
        {
          aspect: 'Oven Delayed-Ignition / Gas Valve Risk',
          item1Value: 'ELIMINATED: no oven gas valve, glow-bar HSI, or spark electrode to pool unburned gas',
          item2Value: 'Present: aging igniters can cause delayed ignition (e.g., CPSC #26-419 RGV3 recall class)',
        },
        {
          aspect: 'Electrical & Gas Hookup Requirements',
          item1Value: 'Requires BOTH gas supply line AND dedicated 240V high-voltage electrical circuit',
          item2Value: 'Gas supply line + standard 120V outlet (lights, clock, igniters & control board)',
        },
        {
          aspect: 'Ventilation Mitigation Mandate',
          item1Value: 'Still requires outdoor-ducted hood (≥100 CFM ASHRAE 62.2) whenever cooktop is active',
          item2Value: 'Requires outdoor-ducted hood for BOTH cooktop cooking AND long oven roasting sessions',
        },
      ],
      item1Pros: [
        'Eliminates enclosed gas-oven NO₂, CO, and benzene emissions during long roasting and baking runs.',
        'Removes the oven gas valve and igniter completely—zero risk of gas-oven delayed-ignition pops.',
        'Delivers drier, more uniform electric convection heat for browning pastries and sheet-pan meals.',
        'Allows gradual transition toward full-electric kitchens because the 240V oven circuit is already wired.',
      ],
      item2Pros: [
        'Lower upfront purchase price and avoids costly 240V electrical panel upgrades in older kitchens.',
        'Runs basic stovetop ignition with only a 120V outlet (simpler backup power load).',
        'Slightly moister combustion heat environment favored by some home cooks for braising meats.',
      ],
      useCases: [
        'Bakers, households with children or asthma, and remodelers already installing a 240V line should pick dual-fuel over all-gas (or step all the way to induction to eliminate cooktop NO₂ and benzene as well).',
        'If keeping an all-gas range, run an exterior-ducted range hood on medium-high throughout BOTH stovetop cooking and oven preheating/roasting—especially in tight, weatherized apartments.',
        'Check CPSC recall notices promptly for gas ovens (including Fisher & Paykel RGV3 #26-419) and test functioning carbon monoxide detectors on every floor near kitchens and bedrooms.',
      ],
      safetyNotes: [
        'Stanford University and PSE Healthy Energy studies demonstrate that gas combustion emits NO₂ (linked to pediatric asthma) and benzene (a known carcinogen) at levels that rapidly exceed health benchmarks in unventilated kitchens.',
        'Never use a gas oven—or gas cooktop burners—for emergency space heating: prolonged unvented gas combustion causes dangerous CO and NO₂ accumulation.',
        'Remember dual-fuel ranges still carry cooktop gas-line leak risks and front-knob accidental bump hazards; look for rear-elevated controls or knob locks when children or pets share the kitchen.',
      ],
      faqs: [
        {
          question: 'Does a dual-fuel range eliminate all gas-stove indoor air pollution?',
          answer: 'No. Switching the oven cavity to electric eliminates 100% of oven NO₂, CO, and benzene emissions during baking and roasting, plus eliminates oven delayed-ignition risks. However, the gas cooktop burners still emit NO₂ and benzene, so an outdoor-ducted range hood remains essential.',
        },
        {
          question: 'Why are dual-fuel ovens safer against delayed ignition than all-gas ovens?',
          answer: 'A dual-fuel range has no gas line, safety valve, hot-surface igniter, or spark electrode inside the oven cavity. That structurally prevents raw gas from pooling and deflagrating inside a closed oven door—the hazard targeted by gas-range recalls such as CPSC #26-419.',
        },
        {
          question: 'What utility hookup is needed to upgrade from all-gas to dual-fuel?',
          answer: 'An all-gas range uses a gas line plus a standard 120V outlet. Upgrading to dual-fuel requires keeping the gas supply line for the cooktop AND installing a dedicated 240V circuit (typically 30–50 amps) for the electric oven elements.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Gas Cooktop + Electric Oven (Dual-Fuel) vs. 15k–30k BTU All-Gas Range',
          threshold: 'WHO 24-hr NO₂: 25 µg/m³ | EPA 1-hr NO₂: 100 ppb | ASHRAE 62.2 Exhaust: ≥100 CFM',
          details: 'Dual-fuel eliminates oven combustion NO₂, CO, benzene, and oven delayed ignition while retaining gas cooktop emissions that still require outdoor venting.',
        },
        safetyStandard: {
          organization: 'WHO / US EPA / ASHRAE / US CPSC',
          standard: 'WHO 2021 AQG, EPA NAAQS, ASHRAE 62.2 & ANSI Z21.1 / CPSC #26-419 Context',
          citation: 'Synthesizes Stanford / PSE Healthy Energy indoor gas combustion findings with oven delayed-ignition recall engineering controls.',
        },
        applianceSpecs: {
          parameter: 'Residential Range Air-Quality & Venting Rule',
          guideline: 'Install outdoor-ducted exhaust whenever gas burners fire; favor 240V dual-fuel (or full induction) to cut oven NO₂/benzene and remove oven gas-valve hazards.',
        },
      },
      relatedComparisons: [
        'induction-vs-gas-stove',
        'gas-oven-vs-electric-convection-oven',
        'hot-surface-igniter-vs-spark-ignition-gas-oven',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
      ],
      relatedItems: [
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/product-recalls-scanner/',
      ],
    },
  ],

  es: [
    {
      slug: 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
      category: 'appliance-safety',
      item1: 'Horno de Cinta Transportadora a Gas',
      item2: 'Horno Comercial Eléctrico de Piso (Piedra)',
      winner: 'depends',
      verdict:
        'Para pizzerías de alto volumen que exigen tiempos de cocción uniformes, los hornos de cinta a gas ofrecen enorme producción horaria, pero descargan penachos convectivos continuos (100.000–195.000+ BTU/h) y riesgo de monóxido de carbono (CO) por portales permanentemente abiertos. Los hornos eléctricos de piso sacrifican velocidad de cinta a cambio de aire interior mucho más seguro: producen CERO CO, NO₂ ni benceno por combustión, conservan calor tras puertas selladas y pueden optar a sistemas sin conducto UL 710B (≤5,0 mg/m³ EPA Método 202 a 500 CFM) con aprobación de la autoridad local (AHJ). Elija cinta a gas solo con campana Tipo I NFPA 96, aire de reposición ≥80%, ajuste ANSI Z83.11 (≤800 ppm CO libre de aire) y limpieza diaria para respetar OSHA 50 ppm, NIOSH 35 ppm (10 h) y ACGIH 25 ppm.',
      table: [
        {
          aspect: 'Subproductos de Combustión (CO, NO₂ y Benceno)',
          item1Value: 'Genera CO, NO₂ y calor; certificado ≤800 ppm (0,08%) CO libre de aire (ANSI Z83.11 / CSA 1.8)',
          item2Value: 'CERO gases de combustión en interior (sin CO ni NO₂ por resistencias)',
        },
        {
          aspect: 'Geometría y Pérdida de Pluma Térmica',
          item1Value: 'Portales siempre abiertos; chorros 1.500–3.500 FPM expulsan 100.000–195.000+ BTU/h',
          item2Value: 'Puertas selladas aisladas con apertura breve; derrame térmico continuo mucho menor',
        },
        {
          aspect: 'Campana Extractora y Opción Sin Conducto',
          item1Value: 'Exige campana Tipo I con conducto (o Tipo II/tiro según uso); NO apto para exención UL 710B',
          item2Value: 'Tipo I para carnes grasas salvo certificación UL 710B (≤5,0 mg/m³ EPA 202 a 500 CFM) + AHJ',
        },
        {
          aspect: 'Polvo de Harina y Pirólisis PM2.5',
          item1Value: 'Riesgo ALTO: la harina tapa tomas de aire primario (llama amarilla eleva CO) y humea en bandejas',
          item2Value: 'Riesgo moderado: el almidón se carboniza en piedra (PM2.5), sin fallo de combustión ni CO',
        },
        {
          aspect: 'Límites Laborales de CO',
          item1Value: 'Mantener bajo OSHA 50 ppm PEL (8 h), NIOSH 35 ppm REL (10 h; 200 techo) y ACGIH 25 ppm TLV',
          item2Value: 'Elimina intoxicación por CO del horno; ventilación enfocada solo en grasa, vapor y calor',
        },
      ],
      item1Pros: [
        'Rendimiento continuo inigualable y cocción reproducible en cadenas con alto reparto.',
        'Requiere menor pericia del operador durante horas punta sin rotar pizzas sobre piedra.',
        'Menor demanda eléctrica en locales con acometida de gas natural o LP existente.',
        'Configuraciones de doble cinta permiten temperaturas independientes para lados y pizzas.',
      ],
      item2Pros: [
        'Cero emisiones interiores de CO, NO₂ o benceno: elimina el riesgo de revoco tóxico.',
        'Puertas aisladas reducen drásticamente el estrés térmico y la carga del aire acondicionado.',
        'Elegible para instalación catalítica sin conducto UL 710B donde la AHJ local lo permita.',
        'Excelente horneado radiante en piedra cordierita o ladrillo para masas artesanales.',
      ],
      useCases: [
        'Las pizzerías de cinta a gas deben exigir voladizos de campana de 12 pulgadas sobre ambos extremos, enclavamiento de gas con aire de reposición ≥80%, limpieza quincenal de obturadores y alarmas de CO.',
        'Los quioscos urbanos o locales sin conducto en cubierta deben elegir hornos eléctricos de piso o modelos eléctricos UL 710B aprobados por la AHJ.',
        'Cocinar pepperoni, salchicha u otras carnes grasas sigue exigiendo control de vapores de grasa conforme a NFPA 96 Sección 5.1 e IMC 507.',
      ],
      safetyNotes: [
        'La presión negativa (-0,05 a -0,20 in w.c.) por falta de aire de reposición invierte el tiro natural del gas e impulsa CO inodoro a la zona respiratoria del personal.',
        'Nunca ignore llamas amarillas en un horno de cinta a gas: una restricción del 15%–30% de aire primario por harina puede disparar el CO por encima de 800 ppm libre de aire.',
        'Vacíe a diario las bandejas recogemigas bajo la malla: la sémola y harina pirolizan entre 250°C y 480°C generando PM2.5, acroleína y depósitos combustibles en ductos.',
      ],
      faqs: [
        {
          question: '¿Puede un horno de cinta a gas operar sin conducto bajo UL 710B?',
          answer: 'No. Los códigos modelo (IMC y NFPA 96) reservan la exención sin conducto UL 710B (≤5,0 mg/m³ Método EPA 202 a 500 CFM) exclusivamente para equipos eléctricos. Los hornos a gas generan CO y NO₂ que exigen extracción activa al exterior.',
        },
        {
          question: '¿Cuáles son los límites OSHA, NIOSH y ACGIH de monóxido de carbono?',
          answer: 'OSHA fija un límite legal PEL de 50 ppm (TWA 8 h, 29 CFR 1910.1000 Tabla Z-1). NIOSH recomienda 35 ppm (TWA 10 h; techo de 200 ppm) y ACGIH establece 25 ppm (TWA 8 h).',
        },
        {
          question: '¿Por qué un horno eléctrico de piso es más seguro en cocinas con poca ventilación?',
          answer: 'Las resistencias eléctricas no producen CO, NO₂ ni hidrocarburos de combustión, eliminando el peligro de revoco tóxico. Además sus puertas aisladas retienen el calor y reducen el penacho continuo.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Horno Cinta a Gas Abierto vs. Horno Eléctrico de Piso Sellado',
          threshold: 'ANSI Z83.11: ≤800 ppm CO libre de aire | OSHA 50 / NIOSH 35 / ACGIH 25 ppm | UL 710B: ≤5,0 mg/m³',
          details: 'Los hornos de cinta descargan 100.000–195.000+ BTU/h de continuo; los eléctricos de piso eliminan gases de combustión y derrame térmico permanente.',
        },
        safetyStandard: {
          organization: 'NFPA / ANSI / CSA / UL / OSHA / NIOSH',
          standard: 'NFPA 96, ANSI Z83.11 / CSA 1.8, UL 710B (EPA Método 202) y 29 CFR 1910.1000',
          citation: 'Regula límites de CO libre de aire, campanas para grasa y exposición laboral TWA al monóxido de carbono.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Ventilación e Higiene en Hornos de Pizza',
          guideline: 'Combine cintas a gas con campana Tipo I (+12 pulg.), MUA ≥80% enclavado, limpieza quincenal de obturadores, vaciado diario de migas y alarmas de CO.',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'gas-oven-vs-electric-convection-oven',
        'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
    {
      slug: 'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
      category: 'appliance-safety',
      item1: 'Campana Extractora Tipo I (NFPA 96)',
      item2: 'Sistema Catalítico Sin Conducto UL 710B',
      winner: 'depends',
      verdict:
        'La campana Tipo I con conducto al exterior (NFPA 96) es el estándar universal de seguridad: evacua combustión de gas, humo, grasa pesada y calor fuera del edificio con filtros deflectores UL 1046 de acero inoxidable y supresión automática UL 300. Un sistema catalítico recirculante sin conducto UL 710B es una alternativa legal diseñada únicamente para hornos ELÉCTRICOS certificados cuyas emisiones no superen 5,0 mg/m³ de vapor graso condensable (Método EPA 202 a 500 CFM) y con aprobación expresa de la autoridad local (AHJ). Nunca sirve para equipos a gas, leña ni sin mantenimiento riguroso de filtros, y devuelve calor sensible y humedad al local.',
      table: [
        {
          aspect: 'Equipos y Combustibles Permitidos',
          item1Value: 'Gas, eléctrico, combustible sólido (con parachispas) y cocción de alta grasa',
          item2Value: 'SOLO equipos ELÉCTRICOS con certificación integral o listada UL 710B',
        },
        {
          aspect: 'Límite de Grasa y Norma',
          item1Value: 'NFPA 96, IMC § 507 y UL 710; descarga exterior mediante ductos soldados',
          item2Value: 'UL 710B / EPA Método 202: ≤5,0 mg/m³ de vapor graso a 500 CFM + aprobación AHJ',
        },
        {
          aspect: 'Supresión de Incendios y Filtración',
          item1Value: 'Filtros deflectores UL 1046 en acero inoxidable + supresión automática UL 300',
          item2Value: 'Trampas de grasa multietapa, catalizador y carbón/HEPA (nunca malla simple)',
        },
        {
          aspect: 'Aire de Reposición (MUA) y Calor',
          item1Value: 'Expulsa calor y humos afuera; exige ≥80% MUA enclavado contra revoco',
          item2Value: 'Recircula aire filtrado; aumenta la carga térmica y de humedad del local',
        },
        {
          aspect: 'Fallo por Falta de Mantenimiento',
          item1Value: 'Omitir desengrase profesional genera riesgo grave de incendio en ductos NFPA 96',
          item2Value: 'Catalizador o carbón saturado supera rápidamente el límite de 5,0 mg/m³',
        },
      ],
      item1Pros: [
        'Extrae completamente al exterior CO, NO₂, calor, vapor, olores y vapores de grasa.',
        'Admite hornos a gas, piso, menús ricos en embutidos y ampliaciones futuras de cocina.',
        'Amplia aceptación por inspectores municipales y cuerpos de bomberos.',
        'La supresión UL 300 contiene incendios repentinos de grasa durante picos térmicos.',
      ],
      item2Pros: [
        'Evita costosos ductos verticales soldados, extractores en azotea y obra estructural.',
        'Viable en quioscos, centros comerciales y locales históricos sin salida a cubierta.',
        'Cumple normas de grasa con prueba EPA Método 202 ≤5,0 mg/m³ para equipos eléctricos aprobados.',
        'Evita grandes depresiones negativas en el edificio si se dimensiona bien el clima interior.',
      ],
      useCases: [
        'Las pizzerías completas con hornos a gas, carnes grasas o leña deben instalar campana Tipo I NFPA 96 con deflectores UL 1046, supresión UL 300 y MUA equilibrado.',
        'Las cafeterías o quioscos con hornos eléctricos sin conducto deben verificar por escrito el informe UL 710B EPA 202 y el permiso previo de la AHJ.',
        'Calcule capacidad extra de aire acondicionado al recircular aire caliente en equipos UL 710B y respete el calendario de sustitución de catalizadores.',
      ],
      safetyNotes: [
        'Jamás instale un horno a gas o leña bajo una campana recirculante UL 710B: los catalizadores de grasa no eliminan el monóxido de carbono.',
        'En campanas Tipo I, confirme al menos 80%–90% de aire de reposición enclavado para impedir presión negativa y revoco en chimeneas de gas.',
        'Registre el lavado de filtros, mantenimiento del catalizador y limpieza de ductos NFPA 96 para evitar incendios súbitos.',
      ],
      faqs: [
        {
          question: '¿Cuál es el límite EPA Método 202 para campanas sin conducto UL 710B?',
          answer: 'Bajo UL 710B, IMC y NFPA 96, un laboratorio acreditado debe demostrar que el efluente de grasa condensable no excede 5,0 mg/m³ medido con el Método EPA 202 a un caudal de 500 CFM.',
        },
        {
          question: '¿Por qué un sistema UL 710B sigue necesitando aprobación local (AHJ)?',
          answer: 'Los códigos establecen el límite técnico base, pero cada autoridad local valida restricciones de menú, distancias, climatización e enclavamientos eléctricos del inmueble.',
        },
        {
          question: '¿Es seguro operar una campana Tipo I sin aire de reposición enclavado?',
          answer: 'No. Extraer miles de CFM sin reponer al menos el 80% genera depresión negativa (-0,05 a -0,20 in w.c.), revoco de CO desde hornos a gas y baja captura de humos.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Campana Tipo I con Ducto Soldado vs. Recirculador Catalítico UL 710B',
          threshold: 'UL 710B / EPA 202: ≤5,0 mg/m³ @ 500 CFM | MUA NFPA 96: ≥80% aire repuesto',
          details: 'Tipo I expulsa combustión y grasa afuera; UL 710B trata únicamente aerosoles de grasa en equipos eléctricos listados.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / ICC / EPA',
          standard: 'NFPA 96 § 5.1, IMC § 507, UL 710 / UL 710B, UL 1046, UL 300 y EPA Método 202',
          citation: 'Define cuándo se exige campana Tipo I, supresión automática y exenciones eléctricas sin conducto.',
        },
        applianceSpecs: {
          parameter: 'Regla de Selección de Campanas Comerciales',
          guideline: 'Use Tipo I para todo equipo a gas/leña y carnes no exentas; exija certificado UL 710B + permiso AHJ para soluciones eléctricas sin conducto.',
        },
      },
      relatedComparisons: [
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'hot-surface-igniter-vs-spark-ignition-gas-oven',
      category: 'appliance-safety',
      item1: 'Encendedor de Superficie Caliente (HSI)',
      item2: 'Encendido Directo por Chispa (DSI)',
      winner: 'depends',
      verdict:
        'Tanto los encendedores de superficie caliente (HSI) como el encendido directo por chispa (DSI) funcionan con seguridad hasta que el desgaste o desalineación provoca ignición retardada: el gas natural o LP se acumula en la cavidad cerrada y deflagra de golpe. Ese fallo exacto motivó la retirada CPSC #26-419 (16 de abril de 2026) sobre ~433 cocinas profesionales Fisher & Paykel RGV3 en EE. UU. (+70 en Canadá), con 16 reportes en EE. UU., 2 en Canadá y 1 quemadura leve. Los HSI envejecen de forma gradual elevando el retraso térmico, mientras que los DSI aplican ventanas estrictas de bloqueo electrónico pero fallan si los electrodos se ensucian o doblan. Priorice bloqueo por sensor de llama y verifique retiradas activas.',
      table: [
        {
          aspect: 'Principio de Ignición',
          item1Value: 'Resistencia de carburo o nitruro de silicio >1.000°C (>1.200°F+)',
          item2Value: 'Arco eléctrico de alta tensión entre electrodos con aislador cerámico',
        },
        {
          aspect: 'Enclavamiento de Válvula de Gas',
          item1Value: 'En serie con válvula bimetálica; exige corriente mínima para abrir el paso de gas',
          item2Value: 'Módulo electrónico controla tiempo máximo de intento y bloqueo de seguridad',
        },
        {
          aspect: 'Modo Principal de Ignición Retardada',
          item1Value: 'Degradación gradual: brilla rojo pero calienta lento y retrasa el encendido',
          item2Value: 'Suciedad, humedad o electrodo torcido desvía la chispa fuera del chorro de gas',
        },
        {
          aspect: 'Contexto de Retirada Regulatoria (2026)',
          item1Value: 'CPSC #26-419 (16 abr 2026): Fisher & Paykel RGV3 (reparación gratuita en domicilio)',
          item2Value: 'Aplicable a cualquier defecto que permita acumulación de gas antes de encender',
        },
        {
          aspect: 'Sensibilidad a Corrientes de Aire',
          item1Value: 'Extractores potentes pueden enfriar el encendedor y retrasar la llama (CPSC)',
          item2Value: 'Corrientes fuertes pueden desviar la mezcla de gas lejos de la chispa',
        },
      ],
      item1Pros: [
        'El circuito en serie impide flujo de gas cuando el encendedor se abre por completo.',
        'Operación silenciosa sin chasquidos repetidos durante el ciclo de horneado.',
        'Repuestos ampliamente disponibles y comprobación rápida mediante amperímetro.',
        'Historial fiable durante décadas con mantenimiento preventivo oportuno.',
      ],
      item2Pros: [
        'Evita la degradación eléctrica progresiva típica de barras incandescentes HSI.',
        'Ignición nítida e inmediata con menor olor inicial a gas sin quemar.',
        'Temporizadores electrónicos estrictos cierran el gas y bloquean ante fallos.',
        'Menor consumo eléctrico continuo frente a barras incandescentes activas.',
      ],
      useCases: [
        'Los propietarios de cocinas profesionales Fisher & Paykel RGV3 de 30", 36" y 48" deben revisar la placa (tras el zócalo inferior o panel trasero) buscando prefijos EEV, ERV, EAV, EYV, EUV, ELV o RFV (CPSC #26-419).',
        'Si su horno hace un "puf", explosión sorda, empuja la puerta o huele a gas más de 4–5 segundos al encender, apague el mando, ventile y solicite servicio técnico antes de volver a hornear.',
        'En la retirada #26-419 solo se detiene el uso del horno; los quemadores superiores siguen siendo seguros mientras llega el técnico gratuito.',
      ],
      safetyNotes: [
        'Nunca intente encender manualmente con fósforos o encendedor un horno a gas con fallo de ignición retardada.',
        'No cubra el piso del horno con papel aluminio ni acumule grasa cerca de electrodos cerámicos o encendedores.',
        'Al renovar su cocina, valorar una estufa de combustible dual (horno eléctrico) o inducción elimina la ignición de gas dentro del horno.',
      ],
      faqs: [
        {
          question: '¿Qué estufas cubre la retirada CPSC #26-419 por ignición retardada?',
          answer: 'Anunciada el 16 de abril de 2026, abarca ~433 unidades en EE. UU. y 70 en Canadá de cocinas profesionales Fisher & Paykel RGV3 (30", 36" y 48") con prefijos EEV, ERV, EAV, EYV, EUV, ELV o RFV. El arreglo es gratuito a domicilio; la placa superior puede seguir usándose.',
        },
        {
          question: '¿Puede un encendedor HSI que brilla rojo causar ignición retardada?',
          answer: 'Sí. Al envejecer, la barra de carburo/nitruro pierde eficiencia y tarda más en alcanzar temperatura de ignición instantánea aunque brille. Si abre parcialmente la válvula antes de encender, el gas se acumula y estalla de golpe.',
        },
        {
          question: '¿Por qué mejora la seguridad el bloqueo electrónico en sistemas DSI?',
          answer: 'El módulo DSI permite flujo de gas solo durante una ventana corta fija. Si el sensor de llama no detecta combustión a tiempo, corta el suministro de inmediato evitando acumulación peligrosa.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Encendedor HSI (>1.000°C) vs. Electrodo de Chispa Directa (DSI)',
          threshold: 'CPSC #26-419: ~433 EE. UU. + 70 CA RGV3 | 18 Reportes | 1 Quemadura Leve',
          details: 'El desgaste lento de HSI retrasa la ignición mientras la válvula bimetálica abre; electrodos DSI sucios o doblados fallan antes del bloqueo.',
        },
        safetyStandard: {
          organization: 'US CPSC / ANSI / CSA',
          standard: 'Retirada CPSC #26-419 (16 abr 2026) y ANSI Z21.1 / CSA 1.1',
          citation: 'Abarca prefijos Fisher & Paykel RGV3 (EEV, ERV, EAV, EYV, EUV, ELV, RFV) y prevención de quemaduras por ignición retardada.',
        },
        applianceSpecs: {
          parameter: 'Protocolo ante Ignición Retardada en Hornos a Gas',
          guideline: 'Detenga el horno ante cualquier "puf", apertura súbita de puerta u olor a gas >5 s; verifique series RGV3 y solicite reparación oficial gratuita.',
        },
      },
      relatedComparisons: [
        'dual-fuel-range-vs-all-gas-range-safety',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
        'gas-oven-vs-electric-convection-oven',
        'induction-vs-gas-stove',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
      category: 'appliance-safety',
      item1: 'Olla con Válvula Flotadora Oculta en el Asa',
      item2: 'Olla Eléctrica UL 1026 con Pasador Visible',
      winner: 'item2',
      verdict:
        'Una olla a presión eléctrica certificada UL 1026 con válvula flotadora superior visible, bloqueo mecánico redundante y marcas MAX precisas es claramente más segura que modelos económicos con válvulas ocultas en el asa. El 24 de febrero de 2026, la CPSC emitió la advertencia unilateral #26-280 sobre ~43.500 ollas digitales Gourmia GPC625 de 6 cuartos (Best Buy, 2017–2020, $50–$80) porque ni Steelstone Group LLC ni Best Buy aceptaron un reembolso o reparación. Tres fallos combinados causaron quemaduras de segundo grado: apertura de la tapa bajo presión, válvula oculta y marcas de llenado erróneas. Deseche las unidades afectadas de inmediato —sin revender ni donar— y exija certificación UL 1026 al reemplazar.',
      table: [
        {
          aspect: 'Visibilidad de la Válvula Flotadora',
          item1Value: 'Oculta dentro del asa: difícil ver si la olla sigue presurizada',
          item2Value: 'Pasador superior expuesto de alto contraste que indica al instante el estado real',
        },
        {
          aspect: 'Interbloqueo contra Apertura con Presión',
          item1Value: 'Fallos como GPC625 permiten girar y abrir la tapa mientras hay vapor presurizado',
          item2Value: 'Pasador mecánico redundante bloquea físicamente la tapa hasta llegar a presión cero',
        },
        {
          aspect: 'Precisión de las Marcas de Llenado',
          item1Value: 'Marcas inexactas en GPC625 favorecen sobrellenado y taponamiento de válvulas',
          item2Value: 'Grabado verificado: ≤2/3 para sólidos y ≤1/2 para legumbres o cereales espumosos',
        },
        {
          aspect: 'Certificación y Acción Regulatoria',
          item1Value: 'Advertencia unilateral CPSC #26-280 (24 feb 2026): ~43.500 unidades SIN reembolso',
          item2Value: 'Certificación externa UL 1026 (seguridad de presión armonizada con UL 136)',
        },
        {
          aspect: 'Riesgo de Quemaduras por Ebullición Súbita',
          item1Value: 'ALTO: el líquido sobrecalentado (>100°C) estalla al soltarse la tapa con presión',
          item2Value: 'Bajo manteniendo válvulas limpias y respetando marcas y despresurización',
        },
      ],
      item1Pros: [
        'Estética ligeramente más lisa en el asa al esconder componentes mecánicos.',
        'Precios antiguos más bajos ($50–$80), aunque no compensan el riesgo de quemadura grave.',
      ],
      item2Pros: [
        'Verificación visual instantánea a distancia de que el pasador flotador ya bajó.',
        'Interbloqueo redundante impide forzar el giro de la tapa con vapor retenido.',
        'El listado UL 1026 valida aislamiento eléctrico, corte térmico y contención de presión.',
        'Marcas internas fiables previenen obstrucciones de espuma en granos y caldos.',
      ],
      useCases: [
        'Revise la etiqueta inferior o trasera de cualquier olla Gourmia para identificar el modelo GPC625 (6 cuartos, 2017–2020). No lo confunda con la freidora Gourmia GTF7530 (#27-069).',
        'Si posee una GPC625, deje de usarla hoy, recíclela conforme a normas locales de residuos electrónicos y jamás la done, regale ni revenda.',
        'Para frijoles, lentejas, avena o caldos espumosos, nunca llene más de la mitad (1/2) y permita 10–15 minutos de liberación natural.',
      ],
      safetyNotes: [
        'Jamás fuerce la tapa de una olla a presión si opone resistencia: el líquido >100°C (212°F) hierve instantáneamente al caer la presión y proyecta vapor ardiente.',
        'Limpie e inspeccione la junta de silicona, el escudo antibloqueo y el sello de la válvula flotadora antes de cada cocción.',
        'Recuerde que UL 136 aplica a ollas de estufa (≤15 psig) y UL 1026 a ollas eléctricas con pruebas mecánicas armonizadas de tapa y alivio.',
      ],
      faqs: [
        {
          question: '¿Por qué Gourmia GPC625 es una advertencia (#26-280) y no una retirada voluntaria?',
          answer: 'Porque Steelstone Group LLC (Gourmia) y Best Buy no aceptaron una solución de retirada aceptable. Por ello la CPSC emitió el aviso unilateral el 24 de febrero de 2026 pidiendo su desecho inmediato sin reembolso.',
        },
        {
          question: '¿Puedo donar o vender mi olla Gourmia GPC625 si aún enciende?',
          answer: 'No. Nunca done, regale ni revenda un electrodoméstico señalado por la CPSC por riesgo de quemaduras de segundo grado: los compradores secundarios rara vez ven el aviso.',
        },
        {
          question: '¿Cuál es la diferencia entre UL 1026 y UL 136 en ollas a presión?',
          answer: 'UL 136 regula ollas a presión no eléctricas de estufa (≤15 psig / 103 kPa); UL 1026 cubre ollas eléctricas digitales integrando seguridad eléctrica y controles armonizados de presión e interbloqueo de tapa.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Válvula Flotadora Oculta vs. Pasador Superior Visible UL 1026',
          threshold: 'CPSC #26-280: ~43.500 Unidades GPC625 | Máx. Llenado: ≤2/3 sólidos, ≤1/2 espumosos',
          details: 'El líquido >100°C hierve de forma explosiva al abrir bajo presión; un pasador visible y marcas precisas evitan accidentes y obstrucciones.',
        },
        safetyStandard: {
          organization: 'US CPSC / UL',
          standard: 'Advertencia CPSC #26-280 (24 feb 2026), UL 1026 (Eléctrica) y UL 136 (Estufa)',
          citation: 'Documenta la alerta unilateral sobre Gourmia GPC625 (distinta de GTF7530 #27-069) y requisitos de interbloqueo de tapa.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Retiro y Reemplazo Seguro',
          guideline: 'Retire y deseche GPC625 sin donar; elija modelos UL 1026 con pasador superior visible, escudo antibloqueo y marcas grabadas exactas.',
        },
      },
      relatedComparisons: [
        'stovetop-pressure-cooker-vs-electric-pressure-cooker',
        'pressure-canner-vs-instant-pot-canning',
        'aluminum-vs-stainless-steel-pressure-cooker',
        'slow-cooker-vs-instant-pot',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/instant-pot-pressure-release-checker/',
        '/tools/pressure-cooker-instant-pot-safety-simulator/',
      ],
    },
    {
      slug: 'dual-fuel-range-vs-all-gas-range-safety',
      category: 'appliance-safety',
      item1: 'Cocina Dual-Fuel (Gas Arriba + Horno Eléctrico)',
      item2: 'Cocina Totalmente a Gas (Placa + Horno a Gas)',
      winner: 'item1',
      verdict:
        'Para la calidad del aire interior y la seguridad del encendido del horno, una cocina dual-fuel (quemadores a gas con horno eléctrico sellado) supera claramente a una cocina totalmente a gas. Los hornos a gas encienden un quemador interno de 15.000–30.000 BTU durante largos asados, liberando dióxido de nitrógeno (NO₂), CO y contaminantes directamente a la cocina e incorporando válvulas e ignitores expuestos a ignición retardada (como CPSC #26-419 en Fisher & Paykel RGV3). El horno eléctrico de una dual-fuel genera CERO NO₂, CO ni benceno. Aun así, ambas conservan quemadores a gas arriba, por lo que exigen campana extractora con conducto al exterior.',
      table: [
        {
          aspect: 'Emisiones del Horno (NO₂, CO, Benceno)',
          item1Value: 'CERO combustión interior: resistencias eléctricas selladas de horneado y convección',
          item2Value: 'Quemador de 15.000–30.000 BTU emite NO₂, CO y vapor durante cada cocción',
        },
        {
          aspect: 'Emisiones de la Placa Superior',
          item1Value: 'Misma carga de NO₂, benceno y fugas traza de metano (exige campana al exterior)',
          item2Value: 'Misma carga de NO₂, benceno y fugas traza de metano (exige campana al exterior)',
        },
        {
          aspect: 'Riesgo de Ignición Retardada en Horno',
          item1Value: 'ELIMINADO: sin válvula de gas ni encendedor que puedan acumular combustible',
          item2Value: 'Presente: encendedores envejecidos provocan deflagraciones (ej. CPSC #26-419)',
        },
        {
          aspect: 'Acometidas Necesarias',
          item1Value: 'Requiere línea de gas Y circuito eléctrico dedicado de 240V',
          item2Value: 'Línea de gas + toma estándar de 120V (reloj, luz y chispas)',
        },
        {
          aspect: 'Ventilación Obligatoria',
          item1Value: 'Campana al exterior (≥100 CFM ASHRAE 62.2) siempre que arda la placa',
          item2Value: 'Campana al exterior tanto para hornillas como para horneados largos',
        },
      ],
      item1Pros: [
        'Elimina por completo NO₂, CO y benceno emitidos por el horno durante asados largos.',
        'Suprime la válvula de gas y el encendedor del horno, anulando su ignición retardada.',
        'Ofrece convección eléctrica más seca y uniforme para repostería.',
        'Deja preinstalado el circuito de 240V si en el futuro cambia a inducción total.',
      ],
      item2Pros: [
        'Menor costo inicial y evita actualizar el tablero eléctrico a 240V en casas antiguas.',
        'Funciona con enchufe de 120V para controles e ignición electrónica.',
        'Cocción a gas ligeramente más húmeda preferida por algunos cocineros para estofados.',
      ],
      useCases: [
        'Hogares con niños, asma o reformas que ya disponen de 240V deben preferir dual-fuel frente a todo gas (o inducción total para eliminar también emisiones en hornillas).',
        'Si conserva cocina totalmente a gas, mantenga la campana exterior encendida durante cocción superior y precalentamiento/horneado.',
        'Verifique retiradas CPSC (incluida Fisher & Paykel RGV3 #26-419) y mantenga detectores de CO operativos.',
      ],
      safetyNotes: [
        'Estudios de Stanford y PSE Healthy Energy confirman que el gas doméstico emite NO₂ (asociado al asma infantil) y benceno (carcinógeno) por encima de umbrales seguros sin ventilación.',
        'Nunca use el horno ni hornillas a gas para calentar la vivienda: provoca acumulación mortal de CO y NO₂.',
        'Las cocinas dual-fuel siguen teniendo riesgos de fuga de gas en la placa y encendido accidental de perillas frontales.',
      ],
      faqs: [
        {
          question: '¿Una cocina dual-fuel elimina toda la contaminación del gas en casa?',
          answer: 'No. Elimina el 100% de emisiones de NO₂, CO y benceno provenientes del horno y su riesgo de ignición retardada, pero los quemadores superiores de gas siguen contaminando y exigen campana al exterior.',
        },
        {
          question: '¿Por qué un horno eléctrico evita la ignición retardada de los hornos a gas?',
          answer: 'Porque carece de válvula de gas, encendedor HSI o electrodo de chispa en la cavidad, impidiendo estructuralmente que se acumule gas sin quemar detrás de la puerta.',
        },
        {
          question: '¿Qué instalación eléctrica hace falta para pasar de todo gas a dual-fuel?',
          answer: 'Además de la línea de gas existente para los quemadores superiores, deberá instalar un circuito dedicado de 240V (habitualmente 30–50 A) para alimentar el horno eléctrico.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Dual-Fuel (Placa Gas + Horno Eléctrico) vs. Todo Gas (15k–30k BTU)',
          threshold: 'OMS NO₂ 24 h: 25 µg/m³ | EPA 1 h: 100 ppb | ASHRAE 62.2: ≥100 CFM',
          details: 'Dual-fuel suprime emisiones e ignición retardada del horno; la placa a gas sigue requiriendo extracción exterior.',
        },
        safetyStandard: {
          organization: 'OMS / US EPA / ASHRAE / US CPSC',
          standard: 'Guías OMS 2021, EPA NAAQS, ASHRAE 62.2 y contexto ANSI Z21.1 / CPSC #26-419',
          citation: 'Integra evidencia Stanford / PSE Healthy Energy sobre combustión doméstica con control de retiradas de encendido.',
        },
        applianceSpecs: {
          parameter: 'Regla de Calidad del Aire para Cocinas Residenciales',
          guideline: 'Active campana exterior siempre que arda gas; priorice dual-fuel 240V (o inducción total) para reducir NO₂/benceno y eliminar válvulas de horno.',
        },
      },
      relatedComparisons: [
        'induction-vs-gas-stove',
        'gas-oven-vs-electric-convection-oven',
        'hot-surface-igniter-vs-spark-ignition-gas-oven',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
      ],
      relatedItems: [
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/product-recalls-scanner/',
      ],
    },
  ],

  pt: [
    {
      slug: 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
      category: 'appliance-safety',
      item1: 'Forno de Esteira a Gás com Ar Forçado',
      item2: 'Forno Comercial Elétrico de Lastro (Pedra)',
      winner: 'depends',
      verdict:
        'Para pizzarias de alto volume que exigem tempo de assamento uniforme, fornos de esteira a gás entregam altíssima produção — porém lançam plumas contínuas (100.000–195.000+ BTU/h) e risco de monóxido de carbono (CO) por portais permanentemente abertos. Já o forno elétrico de lastro reduz a velocidade de esteira em troca de ar interior muito mais seguro: ZERO CO, NO₂ ou benzeno de combustão, portas vedadas isoladas e elegibilidade para operação sem duto UL 710B (≤5,0 mg/m³ Método EPA 202 a 500 CFM) com aprovação da autoridade local (AHJ). Use esteira a gás apenas com coifa Tipo I NFPA 96, ar de reposição ≥80%, ajuste ANSI Z83.11 (≤800 ppm CO livre de ar) e limpeza diária para ficar abaixo de OSHA 50 ppm, NIOSH 35 ppm (10 h) e ACGIH 25 ppm.',
      table: [
        {
          aspect: 'Subprodutos da Combustão (CO, NO₂ e Benzeno)',
          item1Value: 'Queimadores geram CO e NO₂; limite certificado ≤800 ppm (0,08%) livre de ar (ANSI Z83.11)',
          item2Value: 'ZERO gases de combustão internos (sem CO nem NO₂ das resistências)',
        },
        {
          aspect: 'Geometria e Pluma Térmica',
          item1Value: 'Portais abertos continuamente; jatos 1.500–3.500 FPM liberam 100.000–195.000+ BTU/h',
          item2Value: 'Portas isoladas abertas só na carga/descarga; derrame térmico contínuo bem menor',
        },
        {
          aspect: 'Coifa e Isenção Sem Duto',
          item1Value: 'Exige coifa dutada Tipo I (gordura/carnes) ou chaminé; NÃO elegível ao UL 710B elétrico',
          item2Value: 'Tipo I para carnes gordas salvo certificação UL 710B (≤5,0 mg/m³ EPA 202) + AHJ',
        },
        {
          aspect: 'Poeira de Farinha e Pirólise PM2.5',
          item1Value: 'ALTO risco: farinha obstrui entradas de ar primário (chama amarela eleva CO) e queima migalhas',
          item2Value: 'Risco moderado: amido carboniza na pedra (PM2.5), sem privação de ar em queimadores',
        },
        {
          aspect: 'Limites Ocupacionais de CO',
          item1Value: 'Respeitar OSHA 50 ppm (8 h), NIOSH 35 ppm (10 h; teto 200) e ACGIH 25 ppm TLV',
          item2Value: 'Elimina intoxicação por CO do forno; exaustão focada em gordura, vapor e calor',
        },
      ],
      item1Pros: [
        'Produtividade contínua imbatível e padrão uniforme em grandes redes de delivery.',
        'Baixa dependência de habilidade manual no pico do turno.',
        'Menor demanda elétrica em imóveis com rede de gás natural ou GLP instalada.',
        'Esteiras duplas permitem temperaturas distintas para acompanhamentos e pizzas.',
      ],
      item2Pros: [
        'Zero emissões internas de CO, NO₂ ou benzeno — elimina risco de retorno de fumaça tóxica.',
        'Portas vedadas reduzem drasticamente estresse térmico e carga de ar-condicionado.',
        'Elegível para instalação catalítica sem duto UL 710B onde a AHJ permitir.',
        'Assamento radiante superior em pedra refratária para massas artesanais.',
      ],
      useCases: [
        'Operações com esteira a gás devem usar coifa com avanço de 12 pol. sobre ambas as pontas, intertravamento de gás com ar de reposição ≥80%, limpeza quinzenal de obturadores e detectores de CO.',
        'Quiosques em shoppings ou lojas sem duto até a cobertura devem adotar fornos elétricos de lastro ou modelos elétricos UL 710B aprovados pela AHJ.',
        'Assar calabresa, pepperoni ou carnes gordas ainda exige controle de gordura segundo NFPA 96 Seção 5.1 e IMC 507.',
      ],
      safetyNotes: [
        'Pressão negativa (-0,05 a -0,20 in w.c.) por falta de ar de reposição reverte a exaustão natural do gás e joga CO inodoro na respiração da equipe.',
        'Nunca ignore chamas amareladas em forno de esteira: 15%–30% de falta de ar primário por farinha elevam CO além de 800 ppm livre de ar.',
        'Esvazie diariamente bandejas coletoras sob a tela: farinha e sêmola sofrem pirólise entre 250°C e 480°C liberando PM2.5, acroleína e resíduos inflamáveis.',
      ],
      faqs: [
        {
          question: 'Um forno de esteira a gás pode operar sem duto sob UL 710B?',
          answer: 'Não. Códigos modelo (IMC e NFPA 96) restringem a isenção UL 710B (≤5,0 mg/m³ Método EPA 202 a 500 CFM) a equipamentos elétricos. Fornos a gás emitem CO e NO₂ e exigem exaustão dutada.',
        },
        {
          question: 'Quais são os limites OSHA, NIOSH e ACGIH para monóxido de carbono?',
          answer: 'A OSHA exige PEL de 50 ppm (TWA 8 h). O NIOSH recomenda REL de 35 ppm (TWA 10 h; teto 200 ppm) e a ACGIH adota TLV de 25 ppm (TWA 8 h).',
        },
        {
          question: 'Por que o forno elétrico de lastro é mais seguro com pouca ventilação?',
          answer: 'Resistências elétricas não geram CO, NO₂ nem hidrocarbonetos de combustão, eliminando envenenamento por retorno de chaminé. Portas vedadas também contêm plumas contínuas.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Forno Esteira a Gás Aberto vs. Forno Elétrico de Lastro Vedado',
          threshold: 'ANSI Z83.11: ≤800 ppm CO livre de ar | OSHA 50 / NIOSH 35 / ACGIH 25 ppm | UL 710B: ≤5,0 mg/m³',
          details: 'Esteiras a gás descarregam 100.000–195.000+ BTU/h contínuos; fornos elétricos de lastro eliminam combustão interna.',
        },
        safetyStandard: {
          organization: 'NFPA / ANSI / CSA / UL / OSHA / NIOSH',
          standard: 'NFPA 96, ANSI Z83.11 / CSA 1.8, UL 710B (EPA 202) e 29 CFR 1910.1000',
          citation: 'Estabelece limites de CO livre de ar, regras de coifas de gordura e exposição ocupacional TWA.',
        },
        applianceSpecs: {
          parameter: 'Protocolo de Ventilação e Higiene para Fornos de Pizza',
          guideline: 'Combine esteiras a gás com coifa Tipo I (+12 pol.), MUA ≥80% intertravado, limpeza quinzenal de entradas de ar e alarme de CO.',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'gas-oven-vs-electric-convection-oven',
        'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
    {
      slug: 'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
      category: 'appliance-safety',
      item1: 'Coifa Exaustora Dutada Tipo I (NFPA 96)',
      item2: 'Sistema Catalítico Sem Duto UL 710B',
      winner: 'depends',
      verdict:
        'A coifa dutada Tipo I (NFPA 96) é o padrão máximo de segurança: remove combustão de gás, fumaça, gordura pesada e calor para fora do imóvel com filtros chicanas UL 1046 de inox e supressão automática UL 300. O sistema catalítico recirculante UL 710B é uma alternativa válida exclusivamente para fornos ELÉTRICOS certificados com emissão ≤5,0 mg/m³ de vapor gorduroso condensável (Método EPA 202 a 500 CFM) mediante aprovação prévia da autoridade local (AHJ). Não serve para gás, lenha nem filtros negligenciados, e devolve calor e umidade à cozinha.',
      table: [
        {
          aspect: 'Combustíveis e Equipamentos Permitidos',
          item1Value: 'Gás, elétrico, lenha (com fagulheiro) e cocção com alta gordura',
          item2Value: 'Somente equipamentos ELÉTRICOS com listagem UL 710B recirculante',
        },
        {
          aspect: 'Norma e Limite de Gordura',
          item1Value: 'NFPA 96, IMC § 507 e UL 710; exaustão externa por dutos soldados',
          item2Value: 'UL 710B / EPA 202: ≤5,0 mg/m³ condensável a 500 CFM + aprovação AHJ',
        },
        {
          aspect: 'Supressão e Filtragem',
          item1Value: 'Filtros chicana UL 1046 em aço inox + supressão automática UL 300',
          item2Value: 'Coletores multiestágio, catalisador e carvão/HEPA (sem malha simples)',
        },
        {
          aspect: 'Ar de Reposição (MUA) e Calor',
          item1Value: 'Expulsa calor e gases para fora; exige ≥80% MUA intertravado',
          item2Value: 'Recircula ar filtrado — eleva carga térmica e umidade no salão',
        },
        {
          aspect: 'Risco por Falta de Manutenção',
          item1Value: 'Falta de desengraxamento de dutos gera incêndio súbito NFPA 96',
          item2Value: 'Catalisador ou carvão saturado excede o teto de 5,0 mg/m³',
        },
      ],
      item1Pros: [
        'Remove completamente CO, NO₂, calor, vapor, odores e gordura para fora.',
        'Atende fornos a gás, lastro, cardápios com embutidos e expansão futura.',
        'Alta aceitação em vistorias municipais e corpo de bombeiros.',
        'Supressão UL 300 controla chamas de gordura em alta temperatura.',
      ],
      item2Pros: [
        'Dispensa dutos verticais soldados e exaustores de cobertura.',
        'Ideal para aeroportos, galerias e imóveis tombados sem saída no telhado.',
        'Atende limite EPA Método 202 ≤5,0 mg/m³ em equipamentos elétricos aprovados.',
        'Evita forte pressão negativa estrutural quando o ar-condicionado é dimensionado.',
      ],
      useCases: [
        'Pizzarias completas com gás, carnes gordas ou lenha exigem coifa Tipo I NFPA 96 com filtros UL 1046, supressão UL 300 e MUA equilibrado.',
        'Cafeterias e quiosques com fornos elétricos sem duto devem exigir laudo UL 710B EPA 202 e autorização escrita da AHJ antes da locação.',
        'Dimensione ar-condicionado adicional para o calor recirculado e siga rigorosamente o cronograma de troca de filtros.',
      ],
      safetyNotes: [
        'Jamais coloque forno a gás ou lenha sob coifa recirculante UL 710B: catalisadores não removem monóxido de carbono.',
        'Em coifas Tipo I, confirme 80%–90% de ar de reposição intertravado para evitar pressão negativa e retorno de chaminé.',
        'Documente limpezas de filtros, catalisadores e dutos NFPA 96 para prevenir incêndios rápidos.',
      ],
      faqs: [
        {
          question: 'Qual o limite EPA Método 202 para coifas sem duto UL 710B?',
          answer: 'Sob UL 710B, IMC e NFPA 96, laboratório credenciado deve provar emissão ≤5,0 mg/m³ de vapor gorduroso condensável pelo Método EPA 202 a 500 CFM.',
        },
        {
          question: 'Por que sistemas UL 710B ainda precisam de aprovação da AHJ local?',
          answer: 'As normas fixam o critério técnico base, mas a autoridade local avalia restrições de cardápio, ventilação do salão e intertravamentos elétricos.',
        },
        {
          question: 'É seguro operar coifa Tipo I sem ar de reposição intertravado?',
          answer: 'Não. Exaustão sem pelo menos 80% de reposição gera pressão negativa (-0,05 a -0,20 in w.c.), causando retorno de CO de fornos a gás e baixa captura.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Coifa Tipo I Soldada vs. Recirculador Catalítico UL 710B',
          threshold: 'UL 710B / EPA 202: ≤5,0 mg/m³ @ 500 CFM | MUA NFPA 96: ≥80% reposição',
          details: 'Tipo I descarta combustão e gordura externamente; UL 710B trata apenas aerossóis gordurosos em fornos elétricos certificados.',
        },
        safetyStandard: {
          organization: 'NFPA / UL / ICC / EPA',
          standard: 'NFPA 96 § 5.1, IMC § 507, UL 710 / UL 710B, UL 1046, UL 300 e EPA 202',
          citation: 'Regulamenta exaustão de gordura, isenções elétricas sem duto e supressão automática.',
        },
        applianceSpecs: {
          parameter: 'Regra de Seleção de Coifas Comerciais',
          guideline: 'Exija Tipo I para gás/lenha e carnes não isentas; verifique certificado UL 710B + aval AHJ para opções elétricas sem duto.',
        },
      },
      relatedComparisons: [
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'hot-surface-igniter-vs-spark-ignition-gas-oven',
      category: 'appliance-safety',
      item1: 'Acendedor de Superfície Quente (HSI)',
      item2: 'Ignição Direta por Centelha (DSI)',
      winner: 'depends',
      verdict:
        'Tanto o acendedor de superfície quente (HSI) quanto a ignição direta por centelha (DSI) acendem fornos a gás com segurança — até que desgaste ou desalinhamento provoquem ignição retardada, acumulando gás dentro da cavidade fechada. Esse defeito motivou o recall CPSC #26-419 (16 de abril de 2026) envolvendo ~433 fogões profissionais Fisher & Paykel RGV3 nos EUA (+70 no Canadá), com 16 relatos nos EUA, 2 no Canadá e 1 queimadura leve. HSIs envelhecem gradualmente atrasando o acendimento; DSIs aplicam bloqueio eletrônico rígido, mas exigem eletrodos limpos e alinhados. Priorize bloqueio por sensor de chama e monitore recalls ativos.',
      table: [
        {
          aspect: 'Princípio de Ignição',
          item1Value: 'Barra de carbeto/nitreto de silício >1.000°C (>1.200°F+)',
          item2Value: 'Arco elétrico de alta tensão entre eletrodo cerâmico e queimador',
        },
        {
          aspect: 'Intertravamento da Válvula',
          item1Value: 'Em série com válvula bimetálica; exige corrente mínima para abrir o gás',
          item2Value: 'Módulo eletrônico limita tempo de tentativa e executa bloqueio automático',
        },
        {
          aspect: 'Falha Típica de Ignição Retardada',
          item1Value: 'Desgaste gradual: brilha vermelho mas aquece devagar e atrasa chama',
          item2Value: 'Sujeira, umidade ou eletrodo torto desvia a centelha do fluxo de gás',
        },
        {
          aspect: 'Recall Regulatório Recente (2026)',
          item1Value: 'CPSC #26-419 (16 abr 2026): Fisher & Paykel RGV3 (reparo grátis em casa)',
          item2Value: 'Qualquer falha de ignitor que acumule gás requer verificação de recall',
        },
        {
          aspect: 'Sensibilidade a Correntes de Ar',
          item1Value: 'Coifas muito fortes podem resfriar a pluma do ignitor e atrasar ignição (CPSC)',
          item2Value: 'Ventos fortes podem desviar o filete de gás para fora da centelha',
        },
      ],
      item1Pros: [
        'Circuito em série impede liberação de gás se o ignitor romper totalmente.',
        'Operação silenciosa sem estalos contínuos durante o assamento.',
        'Peças fáceis de encontrar e diagnóstico direto por amperímetro.',
        'Histórico consagrado quando substituído preventivamente.',
      ],
      item2Pros: [
        'Elimina degradação térmica lenta das barras incandescentes HSI.',
        'Acendimento rápido e limpo com menos cheiro inicial de gás.',
        'Temporizador eletrônico fecha o gás e entra em bloqueio em falha de chama.',
        'Menor consumo elétrico contínuo ao longo do ciclo do forno.',
      ],
      useCases: [
        'Donos de fogões Fisher & Paykel RGV3 (30", 36", 48") devem checar a etiqueta (atrás do rodapé frontal ou painel traseiro) para prefixos EEV, ERV, EAV, EYV, EUV, ELV ou RFV (CPSC #26-419).',
        'Ao notar estrondo ("uf"), abertura repentina da porta ou cheiro de gás por mais de 4–5 s, desligue, ventile e acione assistência técnica.',
        'No recall #26-419, interrompa apenas o uso do forno; os queimadores superiores seguem seguros até o reparo gratuito.',
      ],
      safetyNotes: [
        'Nunca acenda manualmente com isqueiro ou fósforo um forno com suspeita de ignição retardada.',
        'Evite forrar o fundo com papel alumínio ou acumular gordura sobre eletrodos cerâmicos.',
        'Ao substituir o fogão, modelos dual-fuel (forno elétrico) ou indução eliminam gás confinado no forno.',
      ],
      faqs: [
        {
          question: 'Quais fogões fazem parte do recall CPSC #26-419?',
          answer: 'Anunciado em 16 de abril de 2026, cobre ~433 unidades nos EUA e 70 no Canadá da linha Fisher & Paykel RGV3 (30", 36" e 48") com prefixos EEV, ERV, EAV, EYV, EUV, ELV ou RFV. O reparo é gratuito; o cooktop pode continuar sendo usado.',
        },
        {
          question: 'Um ignitor HSI que ainda brilha vermelho pode atrasar a ignição?',
          answer: 'Sim. Mesmo brilhando, o elemento envelhecido perde corrente e demora a atingir temperatura de ignição, permitindo acúmulo momentâneo de gás que explode ao acender.',
        },
        {
          question: 'Como o bloqueio eletrônico DSI aumenta a segurança?',
          answer: 'O módulo DSI libera gás apenas durante uma janela curta fixa. Sem confirmação do sensor de chama, ele corta a válvula imediatamente.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Acendedor HSI (>1.000°C) vs. Eletrodo de Centelha Direta (DSI)',
          threshold: 'CPSC #26-419: ~433 EUA + 70 CA RGV3 | 18 Relatos | 1 Queimadura Leve',
          details: 'HSIs gastos atrasam a chama enquanto abrem válvulas bimetálicas; eletrodos DSI sujos podem falhar antes do bloqueio.',
        },
        safetyStandard: {
          organization: 'US CPSC / ANSI / CSA',
          standard: 'Recall CPSC #26-419 (16 abr 2026) e ANSI Z21.1 / CSA 1.1',
          citation: 'Cobre prefixos Fisher & Paykel RGV3 (EEV, ERV, EAV, EYV, EUV, ELV, RFV) e prevenção de ignição retardada.',
        },
        applianceSpecs: {
          parameter: 'Protocolo para Ignição Retardada em Forno a Gás',
          guideline: 'Pare o forno ao ouvir estrondo, ver porta abrir ou sentir gás >5 s; confira etiqueta RGV3 e agende reparo gratuito.',
        },
      },
      relatedComparisons: [
        'dual-fuel-range-vs-all-gas-range-safety',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
        'gas-oven-vs-electric-convection-oven',
        'induction-vs-gas-stove',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
      category: 'appliance-safety',
      item1: 'Panela com Válvula Flutuante Oculta na Alça',
      item2: 'Panela Elétrica UL 1026 com Pino Visível',
      winner: 'item2',
      verdict:
        'Uma panela de pressão elétrica certificada UL 1026 com pino flutuante superior visível, trava mecânica redundante e marcações MAX exatas é decididamente mais segura que modelos com válvula escondida na alça. Em 24 de fevereiro de 2026, a CPSC publicou o alerta unilateral #26-280 para ~43.500 panelas digitais Gourmia GPC625 de 6 quartos (Best Buy, 2017–2020, US$ 50–80) após Steelstone Group LLC e Best Buy recusarem acordo de recall. Três falhas somadas causaram queimaduras de segundo grau: abertura sob pressão, válvula oculta e marcas imprecisas. Descarte imediatamente — nunca doe nem revenda — e exija certificação UL 1026 na substituta.',
      table: [
        {
          aspect: 'Visibilidade da Válvula Flutuante',
          item1Value: 'Escondida na alça — difícil confirmar se ainda há pressão interna',
          item2Value: 'Pino superior exposto de alto contraste indica estado seguro ou pressurizado',
        },
        {
          aspect: 'Trava contra Abertura sob Pressão',
          item1Value: 'Falhas como GPC625 permitem girar e abrir a tampa ainda pressurizada',
          item2Value: 'Trava mecânica redundante bloqueia giro até pressão cair a zero',
        },
        {
          aspect: 'Precisão das Marcas de Nível',
          item1Value: 'Marcações falhas na GPC625 induzem enchimento excessivo e entupimento',
          item2Value: 'Marcas gravadas confiáveis: ≤2/3 sólidos e ≤1/2 alimentos espumosos',
        },
        {
          aspect: 'Certificação e Ação Regulatória',
          item1Value: 'Alerta unilateral CPSC #26-280 (24 fev 2026): ~43.500 unidades SEM reembolso',
          item2Value: 'Listagem UL 1026 (segurança mecânica de pressão harmonizada à UL 136)',
        },
        {
          aspect: 'Risco de Queimaduras Graves',
          item1Value: 'ALTO: líquido >100°C entra em ebulição instantânea ao destravar sob pressão',
          item2Value: 'Baixo com válvulas limpas, nível correto e alívio controlado',
        },
      ],
      item1Pros: [
        'Visual de tampa discretamente mais liso ao ocultar ferragens.',
        'Preço histórico baixo (US$ 50–80), superado pelo alto risco de queimadura.',
      ],
      item2Pros: [
        'Confirmação visual imediata à distância de que o pino baixou.',
        'Trava redundante impede forçar abertura com vapor retido.',
        'Certificação UL 1026 cobre isolamento elétrico, corte térmico e pressão.',
        'Marcações precisas evitam obstrução por espuma de grãos e caldos.',
      ],
      useCases: [
        'Confira a etiqueta inferior/traseira de panelas Gourmia para modelo GPC625 (6 qt, 2017–2020). Não confunda com a air fryer Gourmia GTF7530 (#27-069).',
        'Se possuir uma GPC625, pare imediatamente, descarte em reciclagem eletrônica e nunca doe, presenteie ou revenda.',
        'Ao cozinhar feijão, lentilha ou aveia, preencha até no máximo 1/2 e aguarde 10–15 minutos de despressurização natural.',
      ],
      safetyNotes: [
        'Nunca force a tampa se oferecer resistência: líquido >100°C (212°F) projeta vapor escaldante instantaneamente.',
        'Verifique anel de vedação de silicone, protetor antibloqueio e gaxeta do pino antes de cada uso.',
        'UL 136 cobre panelas de fogão (≤15 psig), enquanto UL 1026 abrange panelas elétricas com travas e alívio harmonizados.',
      ],
      faqs: [
        {
          question: 'Por que a Gourmia GPC625 gerou alerta (#26-280) em vez de recall?',
          answer: 'Porque Steelstone Group LLC (Gourmia) e Best Buy não concordaram com uma solução aceitável. A CPSC emitiu o aviso unilateral em 24 de fevereiro de 2026 recomendando descarte sem reembolso.',
        },
        {
          question: 'Posso doar ou vender uma Gourmia GPC625 funcionando?',
          answer: 'Não. Nunca doe ou revenda itens sob alerta unilateral de queimadura grave — o novo dono raramente toma conhecimento do defeito.',
        },
        {
          question: 'Qual a diferença entre UL 1026 e UL 136?',
          answer: 'UL 136 aplica-se a panelas de pressão de fogão (≤15 psig); UL 1026 aplica-se a panelas elétricas digitais unindo segurança elétrica e testes mecânicos de trava e alívio.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Válvula Oculta na Alça vs. Pino Superior Visível UL 1026',
          threshold: 'CPSC #26-280: ~43.500 Unidades GPC625 | Máx.: ≤2/3 sólidos, ≤1/2 espumosos',
          details: 'Líquido >100°C explode em vapor se destravado sob pressão; pino exposto e marcas precisas previnem queimaduras.',
        },
        safetyStandard: {
          organization: 'US CPSC / UL',
          standard: 'Alerta CPSC #26-280 (24 fev 2026), UL 1026 (Elétrica) e UL 136 (Fogão)',
          citation: 'Documenta alerta unilateral da Gourmia GPC625 (distinto de GTF7530 #27-069) e padrões de intertravamento.',
        },
        applianceSpecs: {
          parameter: 'Regra de Descarte e Substituição Segura',
          guideline: 'Descarte GPC625 imediatamente sem doar; adote modelos UL 1026 com pino visível, protetor antibloqueio e marcações gravadas.',
        },
      },
      relatedComparisons: [
        'stovetop-pressure-cooker-vs-electric-pressure-cooker',
        'pressure-canner-vs-instant-pot-canning',
        'aluminum-vs-stainless-steel-pressure-cooker',
        'slow-cooker-vs-instant-pot',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/instant-pot-pressure-release-checker/',
        '/tools/pressure-cooker-instant-pot-safety-simulator/',
      ],
    },
    {
      slug: 'dual-fuel-range-vs-all-gas-range-safety',
      category: 'appliance-safety',
      item1: 'Fogão Dual-Fuel (Gás + Forno Elétrico)',
      item2: 'Fogão Totalmente a Gás (Bocas + Forno)',
      winner: 'item1',
      verdict:
        'Em qualidade do ar interno e segurança de ignição do forno, o fogão dual-fuel (bocas a gás com forno elétrico vedado) é mensuravelmente mais seguro que um fogão totalmente a gás. Fornos a gás disparam queimadores de 15.000–30.000 BTU durante assados longos, liberando NO₂, CO e poluentes na cozinha — além de somar válvula e ignitor sujeitos a ignição retardada (como CPSC #26-419 na linha Fisher & Paykel RGV3). O forno elétrico dual-fuel gera ZERO NO₂, CO ou benzeno. Como ambos ainda usam gás nas bocas superiores, mantenha sempre coifa com duto externo ligada.',
      table: [
        {
          aspect: 'Emissões do Forno (NO₂, CO, Benzeno)',
          item1Value: 'ZERO combustão interna — resistências elétricas fechadas',
          item2Value: 'Queimador de 15.000–30.000 BTU libera NO₂, CO e vapor durante o uso',
        },
        {
          aspect: 'Emissões das Bocas Superiores',
          item1Value: 'Mesma emissão de NO₂, benzeno e traços de metano (exige exaustão externa)',
          item2Value: 'Mesma emissão de NO₂, benzeno e traços de metano (exige exaustão externa)',
        },
        {
          aspect: 'Risco de Ignição Retardada no Forno',
          item1Value: 'ELIMINADO: sem válvula de gás nem ignitor dentro da cavidade',
          item2Value: 'Presente: ignitores gastos causam deflagração (ex. CPSC #26-419)',
        },
        {
          aspect: 'Infraestrutura Necessária',
          item1Value: 'Exige linha de gás E circuito elétrico dedicado 240V',
          item2Value: 'Linha de gás + tomada simples 120V (luz, painel e faísca)',
        },
        {
          aspect: 'Exigência de Ventilação',
          item1Value: 'Coifa com saída externa (≥100 CFM ASHRAE 62.2) sempre que usar gás',
          item2Value: 'Coifa externa nas bocas E durante assados prolongados',
        },
      ],
      item1Pros: [
        'Zera NO₂, CO e benzeno emitidos pelo forno em assados demorados.',
        'Remove válvula de gás e ignitor da cavidade, zerando ignição retardada.',
        'Convecção elétrica mais seca e uniforme para bolos e pães.',
        'Já deixa circuito 240V pronto caso migre para indução total.',
      ],
      item2Pros: [
        'Menor custo inicial e dispensa adaptação elétrica 240V em imóveis antigos.',
        'Opera comandos e ignição com apenas tomada 120V.',
        'Calor um pouco mais úmido apreciado em alguns ensopados.',
      ],
      useCases: [
        'Famílias com crianças, asma ou reformas que já tenham rede 240V devem escolher dual-fuel sobre todo gás (ou indução total).',
        'Se mantiver fogão totalmente a gás, ligue coifa com saída externa tanto no cooktop quanto ao pré-aquecer e assar.',
        'Acompanhe recalls da CPSC (incluindo Fisher & Paykel RGV3 #26-419) e mantenha detectores de CO ativos.',
      ],
      safetyNotes: [
        'Pesquisas de Stanford e PSE Healthy Energy mostram que a queima de gás doméstico libera NO₂ (ligado à asma infantil) e benzeno (carcinógeno).',
        'Jamais use forno ou bocas a gás para aquecer o ambiente: causa acúmulo fatal de CO e NO₂.',
        'Modelos dual-fuel ainda exigem cuidado contra vazamentos na tubulação e giro acidental de botões frontais.',
      ],
      faqs: [
        {
          question: 'Um fogão dual-fuel elimina toda a poluição do gás na cozinha?',
          answer: 'Não. Ele elimina 100% do NO₂, CO e benzeno vindos do forno e zera ignição retardada nele, mas as bocas a gás continuam emitindo poluentes e exigem coifa externa.',
        },
        {
          question: 'Por que fornos elétricos evitam ignição retardada?',
          answer: 'Porque não existe válvula de gás, barra HSI nem eletrodo de faísca na cavidade, impossibilitando acúmulo de gás cru atrás da porta.',
        },
        {
          question: 'Que instalação preciso para trocar todo gás por dual-fuel?',
          answer: 'Mantenha a linha de gás para as bocas superiores e instale circuito elétrico dedicado de 240V (tipicamente 30–50 A) para o forno.',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'Dual-Fuel (Gás + Forno Elétrico) vs. Todo Gás (15k–30k BTU)',
          threshold: 'OMS NO₂ 24 h: 25 µg/m³ | EPA 1 h: 100 ppb | ASHRAE 62.2: ≥100 CFM',
          details: 'Dual-fuel zera emissões e ignição retardada do forno; o cooktop a gás ainda demanda exaustão externa.',
        },
        safetyStandard: {
          organization: 'OMS / US EPA / ASHRAE / US CPSC',
          standard: 'Diretrizes OMS 2021, EPA NAAQS, ASHRAE 62.2 e contexto ANSI Z21.1 / CPSC #26-419',
          citation: 'Integra dados Stanford / PSE Healthy Energy com mitigação de recalls de ignição.',
        },
        applianceSpecs: {
          parameter: 'Regra de Qualidade do Ar para Fogões Residenciais',
          guideline: 'Use exaustão externa ao acender gás; prefira dual-fuel 240V (ou indução) para cortar NO₂/benzeno e remover válvulas do forno.',
        },
      },
      relatedComparisons: [
        'induction-vs-gas-stove',
        'gas-oven-vs-electric-convection-oven',
        'hot-surface-igniter-vs-spark-ignition-gas-oven',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
      ],
      relatedItems: [
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/product-recalls-scanner/',
      ],
    },
  ],

  'zh-cn': [
    {
      slug: 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
      category: 'appliance-safety',
      item1: '燃气强制对流链式披萨烤炉',
      item2: '商用电热石板层炉（Deck Oven）',
      winner: 'depends',
      verdict:
        '对于追求极高出餐量与稳定烘焙曲线的外卖连锁披萨店，燃气链式烤炉产能突出，但其永久敞开的进出口会持续喷出强对流热羽流（100,000–195,000+ BTU/hr）并带来一氧化碳（CO）积聚风险。商用电热石板层炉以较低流水速度换取显著更优的室内空气安全：零燃气燃烧 CO、NO₂ 或苯排放，密封保温炉门大幅减少持续溢热，并在取得当地主管部门（AHJ）批准后可申请 UL 710B 无烟道催化认证（EPA Method 202 ≤5.0 mg/m³，500 CFM）。仅在配备 NFPA 96 I 型排烟罩、≥80% 连锁补风、ANSI Z83.11 燃烧调校（空气无关 CO ≤800 ppm）及每日清渣条件下选用燃气链式炉，确保低于 OSHA 50 ppm、NIOSH 35 ppm（10 小时 TWA）及 ACGIH 25 ppm 限值。',
      table: [
        {
          aspect: '燃烧废气（CO、NO₂ 与苯）',
          item1Value: '燃烧产生 CO 与 NO₂；ANSI Z83.11 / CSA 1.8 要求无空气 CO ≤800 ppm（0.08%）',
          item2Value: '室内零燃料燃烧废气（电加热管无 CO 与 NO₂ 产生）',
        },
        {
          aspect: '炉口结构与热羽流溢出',
          item1Value: '双端永久敞开；1,500–3,500 FPM 射流持续外泄 100,000–195,000+ BTU/hr',
          item2Value: '隔热密封炉门仅间歇开启，持续热负荷溢出显著更低',
        },
        {
          aspect: '排烟罩与无烟道合规性',
          item1Value: '必须配置外排 I 型油烟罩或烟道；不可适用电动设备 UL 710B 无烟道豁免',
          item2Value: '烤制高脂肉类需 I 型罩，除非具备 UL 710B 认证（≤5.0 mg/m³）并获 AHJ 批准',
        },
        {
          aspect: '面粉积尘与热解 PM2.5 风险',
          item1Value: '高风险：面粉堵塞一次进风口产生黄焰导致 CO 飙升，并在接屑盘持续热解',
          item2Value: '中等风险：石板残粉碳化产生 PM2.5，但无燃烧缺氧 CO 中毒风险',
        },
        {
          aspect: '职业 CO 暴露控制目标',
          item1Value: '须严控低于 OSHA 50 ppm（8 h）、NIOSH 35 ppm（10 h；上限 200）及 ACGIH 25 ppm',
          item2Value: '彻底消除烤炉 CO 中毒源，通风仅需处理油脂气溶胶、蒸汽与热量',
        },
      ],
      item1Pros: [
        '高峰期连续出饼产能极高，成品成熟度高度一致，适合连锁外卖厨房。',
        '降低人员操作难度，无需频繁转炉控温即可保证出餐效率。',
        '在已有大容量天然气或液化气管道的建筑中可降低电力增容压力。',
        '双层或分带设计可独立控温，兼顾披萨与配餐烘烤。',
      ],
      item2Pros: [
        '室内零燃烧 CO、NO₂ 或苯排放，从源头杜绝烟道倒灌中毒隐患。',
        '密封炉门显著降低厨房人员热应激与空调制冷负荷。',
        '符合条件时可选用 UL 710B 无烟道催化方案，适应无屋顶烟道铺位。',
        '堇青石或耐火砖底板辐射热出色，更适合手工酸面团与那不勒斯风味。',
      ],
      useCases: [
        '使用燃气链式披萨炉时，排烟罩须超出两侧敞口至少 12 英寸，燃气阀须与排风机及 ≥80% 补风联锁，每两周清理进风滤网并配备校准 CO 报警器。',
        '商场亭位、无外排屋顶烟道的小店或低层高厨房应优先选用电热石板层炉或经 AHJ 书面批准的 UL 710B 无烟道电炉。',
        '无论燃气还是电热，烘烤意式辣香肠、培根等油脂食材均受 NFPA 96 第 5.1 节及 IMC 507 油脂排放规范约束。',
      ],
      safetyNotes: [
        '若缺失或关闭补风系统造成厨房负压（-0.05 至 -0.20 in w.c.），燃气烤炉自然烟道会发生倒灌，将无色无味的 CO 直接吸入厨师呼吸区。',
        '切勿忽视燃气火苗发黄或跳动：面粉仅堵塞 15%–30% 一次空气即可使烟气 CO 突破 ANSI Z83.11 的 800 ppm 无空气限值。',
        '每晚必须清空传送网带下方的接屑盘——玉米粉与面粉在 250°C–480°C 持续热解会释放可吸入 PM2.5、丙烯醛及易燃风管油垢。',
      ],
      faqs: [
        {
          question: '商用燃气链式披萨炉可以按 UL 710B 无烟道安装吗？',
          answer: '不可以。IMC 与 NFPA 96 等规范将 UL 710B 无烟道豁免（500 CFM 下 EPA Method 202 油脂气溶胶 ≤5.0 mg/m³）严格限定于电动烹饪设备。燃气炉产生的 CO 与 NO₂ 必须通过机械排烟系统排至室外。',
        },
        {
          question: 'OSHA、NIOSH 和 ACGIH 对厨房一氧化碳的职业限值分别是多少？',
          answer: 'OSHA 法规限值（PEL）为 50 ppm（8 小时 TWA，29 CFR 1910.1000 Table Z-1）；NIOSH 推荐限值（REL）为 35 ppm（10 小时 TWA，峰值上限 200 ppm）；ACGIH 限值（TLV）为 25 ppm（8 小时 TWA）。',
        },
        {
          question: '为什么电热层炉在通风受限厨房中更安全？',
          answer: '电加热元件不产生任何 CO、NO₂ 或未燃烃类，消除了烟道倒灌中毒风险；其隔热密封门也大幅减少了持续热羽流外溢。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '敞口燃气冲击链式烤炉 vs. 密封商用电热石板层炉',
          threshold: 'ANSI Z83.11: ≤800 ppm 无空气 CO | OSHA 50 / NIOSH 35 / ACGIH 25 ppm | UL 710B: ≤5.0 mg/m³',
          details: '燃气链式炉持续排出 100,000–195,000+ BTU/hr 热羽流；电热层炉彻底消除室内燃料燃烧废气。',
        },
        safetyStandard: {
          organization: 'NFPA / ANSI / CSA / UL / OSHA / NIOSH',
          standard: 'NFPA 96, ANSI Z83.11 / CSA 1.8, UL 710B (EPA Method 202) 与 29 CFR 1910.1000',
          citation: '规定燃气炉无空气 CO 认证限值、商用油烟罩分级及一氧化碳职业暴露标准。',
        },
        applianceSpecs: {
          parameter: '商用披萨烤炉通风与卫生规范',
          guideline: '燃气链式炉须配 12 英寸外伸 I 型罩、≥80% 联锁补风、双周风门除尘、每日清屑及墙面 CO 报警器。',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'gas-oven-vs-electric-convection-oven',
        'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
    {
      slug: 'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
      category: 'appliance-safety',
      item1: '外排式 NFPA 96 I 型排烟罩',
      item2: 'UL 710B 无烟道催化循环净烟罩',
      winner: 'depends',
      verdict:
        '外排式 NFPA 96 I 型油脂排烟罩是安全性最全面的黄金标准：可将燃气废气、重油烟、明火风险与热量全部排出室外，并整合 UL 1046 不锈钢挡板滤网及 UL 300 自动灭火系统。UL 710B 无烟道催化循环系统仅适用于通过认证的电动烤炉，须经 EPA Method 202 实测在 500 CFM 下油脂凝结颗粒物 ≤5.0 mg/m³，并获得当地主管部门（AHJ）书面批准。它严禁用于燃气炉或木柴窑，且会将显热与湿气重新排回室内。凡具备排烟竖井条件或使用燃气时务必选 I 型罩。',
      table: [
        {
          aspect: '适用能源与设备范围',
          item1Value: '燃气、电力、固体燃料（配火花捕捉器）及高油脂烹饪设备',
          item2Value: '仅限具备 UL 710B 一体式或配套认证的电动烹饪设备',
        },
        {
          aspect: '法规标准与油脂限值',
          item1Value: 'NFPA 96、IMC § 507 及 UL 710，焊接风管直接排至室外',
          item2Value: 'UL 710B / EPA Method 202：500 CFM 下 ≤5.0 mg/m³ + AHJ 批准',
        },
        {
          aspect: '灭火与滤网配置',
          item1Value: 'UL 1046 不锈钢挡板滤油网 + 内置 UL 300 自动湿化学灭火系统',
          item2Value: '多级油雾拦截、催化转化器与活性炭/HEPA（禁单独使用铝网）',
        },
        {
          aspect: '补风需求与室内热量',
          item1Value: '热量与废气排至室外，须配 ≥80% 联锁补风防负压倒灌',
          item2Value: '空气过滤后室内循环，持续增加空调制冷与除湿负荷',
        },
        {
          aspect: '疏于维护的主要风险',
          item1Value: '未定期专业清洗风管油垢易引发 NFPA 96 轰燃火灾',
          item2Value: '催化剂或活性炭饱和后效率骤降，排放突破 5.0 mg/m³',
        },
      ],
      item1Pros: [
        '将 CO、NO₂、热量、水汽、异味及油烟彻底排至建筑物外部。',
        '支持燃气链式炉、层炉、高脂肉类菜单及日后菜单扩容。',
        '各地消防与建管检查认可度最高，审批路径明确。',
        '内置 UL 300 自动灭火装置，可在油脂突发爆燃时迅速压制。',
      ],
      item2Pros: [
        '免除昂贵的垂直焊接排烟竖井、屋顶风机及主体结构开孔。',
        '适合机场、商场、历史建筑及无屋顶排烟权的一楼商铺。',
        '经 EPA 202 ≤5.0 mg/m³ 验证的电动设备可合规免设 I 型外排罩。',
        '空调设计合理时不会造成剧烈建筑负压。',
      ],
      useCases: [
        '配备燃气烤炉、大量肉类配料或木柴窑的完整披萨餐厅必须安装含 UL 1046 挡板、UL 300 灭火与平衡补风的 NFPA 96 I 型罩。',
        '无烟道条件的咖啡店或快闪亭位选用电动设备前，须核实完整 UL 710B EPA 202 报告并提前取得 AHJ 书面许可。',
        '采用 UL 710B 循环设备时须预留额外空调制冷量，并严格执行滤材与催化剂更换周期。',
      ],
      safetyNotes: [
        '严禁在 UL 710B 无烟道循环罩下安装燃气或明火烤炉：催化油烟过滤器无法清除一氧化碳。',
        'I 型外排罩必须联锁至少 80%–90% 的专用补风系统，防止负压倒灌燃气废气。',
        '保留完整的滤网清洗、催化剂保养与 NFPA 96 风管除油台账，杜绝闪燃隐患。',
      ],
      faqs: [
        {
          question: 'UL 710B 无烟道排烟罩的 EPA Method 202 油脂限值是多少？',
          answer: '依据 UL 710B、IMC 与 NFPA 96 豁免条款，权威实验室须证明在 500 CFM 排风条件下，EPA Method 202 测得的油脂凝结颗粒物不超过 5.0 mg/m³。',
        },
        {
          question: '为什么通过 UL 710B 后仍需当地 AHJ 审批？',
          answer: '国家标准规定基础技术门槛，但各地消防及建管主管机构会根据菜单脂肪量、安装间距、空调容量与联锁保护作出最终核准。',
        },
        {
          question: 'I 型排烟罩在没有联锁补风的情况下运行安全吗？',
          answer: '不安全。大风量外排若无 ≥80% 补风替换，厨房负压会达到 -0.05 至 -0.20 in w.c.，导致燃气烟道 CO 倒灌并削弱捕烟效率。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '焊接外排 I 型油脂罩 vs. 电动 UL 710B 催化循环系统',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ @ 500 CFM | NFPA 96 补风: ≥80%',
          details: 'I 型罩彻底外排燃气废气与油烟；UL 710B 仅净化认证电炉油雾并循环室内热量。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / ICC / EPA',
          standard: 'NFPA 96 § 5.1, IMC § 507, UL 710 / UL 710B, UL 1046, UL 300 与 EPA Method 202',
          citation: '明确油脂烟雾分级、电动无烟道豁免条件及自动灭火系统要求。',
        },
        applianceSpecs: {
          parameter: '商用厨房排烟罩选型准则',
          guideline: '燃气/明火及未获豁免高脂菜品强制使用 I 型罩；无烟道方案仅限持证 UL 710B 电炉并取得 AHJ 批准。',
        },
      },
      relatedComparisons: [
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'hot-surface-igniter-vs-spark-ignition-gas-oven',
      category: 'appliance-safety',
      item1: '热表面点火器（HSI）燃气烤箱',
      item2: '电子直火花点火（DSI）燃气烤箱',
      winner: 'depends',
      verdict:
        '热表面点火器（HSI）与电子直火花点火（DSI）在正常状态下都可安全点燃燃气烤箱，但一旦老化或偏移引发“延迟点火”，未燃天然气或液化气会在密闭炉腔积聚并瞬间爆燃。2026 年 4 月 16 日公布的 CPSC 召回 #26-419 正是源于该隐患，涉及美国约 433 台（加拿大 70 台）Fisher & Paykel RGV3 系列 30"/36"/48" 专业燃气灶（共 18 起报告、1 起轻度灼伤）。HSI 会随寿命逐渐阻值漂移拖慢升温，而 DSI 具备严格电子超时闭阀锁机，但电极脏污或弯曲仍可能漏点。选购与使用中应重视熄火保护并及时核对召回。',
      table: [
        {
          aspect: '点火原理与核心部件',
          item1Value: '碳化硅/氮化硅加热棒升至 >1,000°C（>1,200°F+ 高温炽热表面）',
          item2Value: '高压脉冲模块在陶瓷绝缘电极间产生间歇电火花弧',
        },
        {
          aspect: '燃气阀联锁机制',
          item1Value: '与双金属安全阀串联，达到一定工作电流才允许开阀放气',
          item2Value: '电控主板严格限制点火尝试窗口，超时未见火焰立即关阀锁机',
        },
        {
          aspect: '延迟点火主要失效模式',
          item1Value: '渐进老化：虽仍发红却升温过慢，导致燃气提前聚积后滞后爆燃',
          item2Value: '油污、受潮或电极变形导致电火花偏离燃气流',
        },
        {
          aspect: '2026 年监管召回背景',
          item1Value: 'CPSC #26-419（2026-04-16）：Fisher & Paykel RGV3 免费上门检修点火器',
          item2Value: '凡导致燃气积聚滞燃的部件缺陷均须排查召回通告',
        },
        {
          aspect: '气流干扰敏感性',
          item1Value: 'CPSC 指出强力油烟机气流可能冷却点火区热羽流并拖慢引燃',
          item2Value: '强对流气流可能把细燃气流吹偏至火花间隙之外',
        },
      ],
      item1Pros: [
        '串联电路设计在点火棒完全断路时可物理阻断燃气阀门开启。',
        '烘烤保温循环安静，没有连续的打火咔嗒声。',
        '配件通用性高，专业人员通过测量工作电流即可快速判断老化程度。',
        '按周期预防性更换时在传统家用燃气烤箱上表现成熟。',
      ],
      item2Pros: [
        '避免碳化硅点火棒长期阻值漂移造成的慢热滞燃现象。',
        '启动瞬间点火干脆利落，减少初期生燃气味逸散。',
        '内置电子试燃倒计时，未检测到火焰立刻切断气源锁机保护。',
        '烘烤期间持续功耗低于长时间通电发热的 HSI 点火棒。',
      ],
      useCases: [
        'Fisher & Paykel RGV3（30"/36"/48"）用户须检查前底踢脚板后方或背板铭牌，确认序列号前缀是否为 EEV、ERV、EAV、EYV、EUV、ELV 或 RFV（CPSC #26-419）。',
        '任何家庭若发现预热烤箱出现“呼轰”爆响、震开门缝或生燃气味超过 4–5 秒，必须立即关阀通风并停用烤箱报修。',
        '根据 CPSC #26-419 指引，受影响 RGV3 仅需停用烤箱炉腔，等待免费上门维修期间灶面燃烧器仍可安全使用。',
      ],
      safetyNotes: [
        '切勿在疑似延迟点火故障时使用打火机或火柴手动伸入烤箱强行点火。',
        '勿在烤箱底板铺设铝箔堵塞进气孔，并及时清除油垢以防腐蚀陶瓷电极或点火棒。',
        '若计划全面升级，选用双燃料（电烤箱）或电磁灶可从根本上消除密闭炉腔燃气爆燃风险。',
      ],
      faqs: [
        {
          question: 'CPSC #26-419 延迟点火召回涵盖哪些型号和序列号？',
          answer: '2026 年 4 月 16 日发布的召回 #26-419 涵盖美国约 433 台及加拿大 70 台 Fisher & Paykel RGV3 专业独立燃气灶（30"/36"/48"），序列号前缀为 EEV、ERV、EAV、EYV、EUV、ELV 或 RFV。官方提供免费上门检修，灶面可继续安全使用。',
        },
        {
          question: '热表面点火棒明明发红，为什么仍会导致危险延迟点火？',
          answer: '老化后的碳化硅/氮化硅元件电流下降、升温滞后，虽肉眼发红却未达到瞬间点燃气体的温度。若此时刚好顶开双金属气阀，未燃燃气会在炉腔内积聚后骤然爆燃震开炉门。',
        },
        {
          question: '电子直火花 DSI 系统的超时锁机有何安全优势？',
          answer: 'DSI 主板只在极短的固定试燃窗口（通常数秒）内开阀，若火焰感应针未及时回传有效燃烧信号，系统会立即切断气阀停止供气，防止燃气继续蓄积。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '热表面点火棒 HSI (>1,000°C) vs. 电子直火花电极 DSI',
          threshold: 'CPSC #26-419：美 433 + 加 70 台 RGV3 | 18 起报告 | 1 起轻度灼伤',
          details: 'HSI 渐进老化会拉长点火延迟；DSI 电极积碳偏移也可能在锁机前产生短暂漏点。',
        },
        safetyStandard: {
          organization: 'US CPSC / ANSI / CSA',
          standard: 'CPSC 召回 #26-419（2026-04-16）与 ANSI Z21.1 / CSA 1.1',
          citation: '涵盖 Fisher & Paykel RGV3 受影响序列前缀（EEV/ERV/EAV/EYV/EUV/ELV/RFV）与延迟点火防护。',
        },
        applianceSpecs: {
          parameter: '燃气烤箱延迟点火应急准则',
          guideline: '出现“呼轰”响声、震门或 >5 秒生燃气味立刻停用烤箱；核对 RGV3 铭牌并预约官方免费维修。',
        },
      },
      relatedComparisons: [
        'dual-fuel-range-vs-all-gas-range-safety',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
        'gas-oven-vs-electric-convection-oven',
        'induction-vs-gas-stove',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
      category: 'appliance-safety',
      item1: '把手隐藏式浮子阀电压力锅',
      item2: 'UL 1026 顶置可见锁扣电压力锅',
      winner: 'item2',
      verdict:
        '具备顶置清晰可见浮子阀、冗余机械防开盖锁销以及精准刻线内胆的 UL 1026 认证电压力锅，安全性远胜将浮子阀藏在把手内部的低价隐患机型。2026 年 2 月 24 日，美国 CPSC 绕过自愿召回发布单方面安全警告 #26-280，涉及约 43,500 台 Gourmia GPC625（6 夸脱，2017–2020 年 Best Buy 售出，$50–$80），因进口商 Steelstone Group LLC 与零售商 Best Buy 均拒绝提供可接受的召回方案。该机三重缺陷导致二度烫伤：带压即可开盖、浮子阀隐藏难以判断气压、刻度误差诱发过量装填。请立即停用并环保报废，严禁转卖或捐赠。',
      table: [
        {
          aspect: '浮子阀状态可视性',
          item1Value: '隐藏于顶盖把手凹槽内，难以肉眼判断是否已彻底泄压',
          item2Value: '顶部醒目外露浮子销，一眼确认升压锁定或安全开盖状态',
        },
        {
          aspect: '带压防开盖联锁保护',
          item1Value: '缺陷设计（如 GPC625）允许在尚存蒸汽压力时旋开锅盖',
          item2Value: '冗余机械锁销物理阻断锅盖旋转，直至内压完全归零',
        },
        {
          aspect: '内胆 MAX 刻度准确度',
          item1Value: 'GPC625 容量刻度不准，极易过量装填并堵塞排气管',
          item2Value: '激光精准刻度：固态 ≤2/3，豆类/燕麦等易起泡食物 ≤1/2',
        },
        {
          aspect: '安全认证与监管措施',
          item1Value: 'CPSC 单方警告 #26-280（2026-02-24）：约 43,500 台，无退款或维修',
          item2Value: '第三方 UL 1026 认证（机械压力联锁要求与明火 UL 136 协调）',
        },
        {
          aspect: '闪沸二度烫伤风险',
          item1Value: '高风险：>100°C 过热液体在带压开盖瞬间暴沸喷溅致伤',
          item2Value: '清洁排气孔、严守水位并自然泄压时风险极低',
        },
      ],
      item1Pros: [
        '隐藏机械零件后把手外观略微平滑简洁。',
        '历史上售价偏低（$50–$80），但完全无法抵消严重烫伤代价。',
      ],
      item2Pros: [
        '无需凑近即可远距离直观确认顶置浮子销是否完全落下。',
        '冗余机械防开盖锁可杜绝带压误拧导致的蒸汽爆炸喷溅。',
        'UL 1026 独立认证覆盖电气绝缘、温控断电及机械压力安全。',
        '精准内胆水位线有效减少淀粉泡沫堵塞防堵罩。',
      ],
      useCases: [
        '请检查家中 Gourmia 电压力锅底部/背面铭牌是否标注型号 GPC625（6 夸脱，2017–2020）。切勿与另一起空气炸锅召回 GTF7530（#27-069）混淆。',
        '若确认属于 GPC625，应立即断电停用并按电子废弃物规范安全报废，绝不可转赠、捐赠慈善店或二手挂售。',
        '炖煮豆类、粥米等易起泡食材时装料不超过 1/2，并优先采用 10–15 分钟自然泄压后再排气。',
      ],
      safetyNotes: [
        '锅盖若遇明显阻力切勿硬拧——阻力代表锅内仍存 >100°C 高压蒸汽，强开会瞬间暴沸烫伤面部与胸臂。',
        '每次烹调前检查硅胶密封圈、防堵罩与浮子阀硅胶垫，避免米浆或残渣卡死浮子销。',
        'UL 136 针对明火炉灶压力锅（≤15 psig），而 UL 1026 规范插电式多功能压力锅并融合了等效机械防开盖要求。',
      ],
      faqs: [
        {
          question: '为什么 Gourmia GPC625 发布的是单方警告（#26-280）而非自愿召回？',
          answer: '因为 Steelstone Group LLC（Gourmia）与主要零售商 Best Buy 未同意可接受的召回补救方案，CPSC 于 2026 年 2 月 24 日直接发出单方安全警告，呼吁立即报废且无退款计划。',
        },
        {
          question: '我的 Gourmia GPC625 还能正常通电，可以捐出去或二手卖掉吗？',
          answer: '绝对不行。存在严重烫伤缺陷且受 CPSC 单方警告约束的产品严禁转售、转赠或捐赠，二手买家通常无法得知该隐患。',
        },
        {
          question: '电压力锅的 UL 1026 与炉灶压力锅的 UL 136 有何区别？',
          answer: 'UL 136 适用于燃气/电灶外部加热压力锅（≤15 psig / 103 kPa）；UL 1026 适用于插电式电压力锅，在电气安全之外同步涵盖机械泄压与防开盖联锁测试。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '隐藏式把手浮子阀 vs. UL 1026 顶置可见锁扣销',
          threshold: 'CPSC #26-280：约 43,500 台 GPC625 | 装量上限：固态 ≤2/3，易起泡 ≤1/2',
          details: '过热液体 (>100°C) 在带压开盖时瞬间闪沸喷出；清晰浮子销与准确水位线是核心物理防线。',
        },
        safetyStandard: {
          organization: 'US CPSC / UL',
          standard: 'CPSC 安全警告 #26-280（2026-02-24）、UL 1026（电）与 UL 136（炉灶）',
          citation: '记录 Gourmia GPC625 单方警告（区别于 GTF7530 #27-069）与第三方机械联锁规范。',
        },
        applianceSpecs: {
          parameter: '问题电压力锅处置与换购准则',
          guideline: '立即报废 GPC625 严禁捐赠；换购须认准 UL 1026 认证、醒目顶置浮子销、防堵罩与准确刻线。',
        },
      },
      relatedComparisons: [
        'stovetop-pressure-cooker-vs-electric-pressure-cooker',
        'pressure-canner-vs-instant-pot-canning',
        'aluminum-vs-stainless-steel-pressure-cooker',
        'slow-cooker-vs-instant-pot',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/instant-pot-pressure-release-checker/',
        '/tools/pressure-cooker-instant-pot-safety-simulator/',
      ],
    },
    {
      slug: 'dual-fuel-range-vs-all-gas-range-safety',
      category: 'appliance-safety',
      item1: '双燃料灶（燃气灶面 + 电烤箱）',
      item2: '全燃气灶（燃气灶面 + 燃气烤箱）',
      winner: 'item1',
      verdict:
        '就室内空气质量与烤箱点火安全性而言，双燃料灶（燃气灶面搭配密封电烤箱）显著优于全燃气灶。全燃气烤箱在预热和长时间烤制期间会反复启动 15,000–30,000 BTU 内部燃气炉头，持续向室内释放二氧化氮（NO₂）、一氧化碳（CO）与微量苯，并额外携带易出现延迟点火风险的烤箱气阀与点火器（例如 CPSC #26-419 Fisher & Paykel RGV3 召回）。双燃料灶电烤箱腔内零 NO₂、CO 与苯排放。不过由于两者灶面仍烧燃气，使用时均必须开启直排室外油烟机。',
      table: [
        {
          aspect: '烤箱腔内燃烧排放（NO₂、CO、苯）',
          item1Value: '零燃烧排放：密封电热管与热风对流加热',
          item2Value: '15,000–30,000 BTU 燃气炉头持续释放 NO₂、CO 及水汽',
        },
        {
          aspect: '顶部灶面燃烧排放',
          item1Value: '同样存在 NO₂、苯及微量甲烷泄漏（须开外排烟机）',
          item2Value: '同样存在 NO₂、苯及微量甲烷泄漏（须开外排烟机）',
        },
        {
          aspect: '烤箱延迟点火与气阀隐患',
          item1Value: '彻底消除：炉腔无气阀、热表面点火棒或打火电极',
          item2Value: '存在风险：点火器老化可致滞燃爆响（如 CPSC #26-419）',
        },
        {
          aspect: '气源与电路要求',
          item1Value: '须同时具备燃气管道与独立 240V 高功率电源回路',
          item2Value: '燃气管道 + 普通 120V 插座（时钟、照明与电子打火）',
        },
        {
          aspect: '通风防护要求',
          item1Value: '点燃燃气灶面时必须开启室外直排烟机（≥100 CFM）',
          item2Value: '无论是炒菜还是长时间烘烤均需开启室外直排烟机',
        },
      ],
      item1Pros: [
        '烘焙与长时间烤肉期间彻底消除烤箱产生的 NO₂、CO 与苯。',
        '移除烤箱燃气阀与点火器，杜绝密闭炉腔延迟点火爆燃。',
        '电热风对流控温更干爽均匀，提升烘焙上色稳定性。',
        '提前预留 240V 回路，日后平滑升级为全电磁灶更为便捷。',
      ],
      item2Pros: [
        '购机门槛略低，老房无需额外改造 240V 配电回路。',
        '点火与电子时钟仅需普通 120V 供电。',
        '燃烧产生轻微水汽，部分厨师偏好其焖烤湿度表现。',
      ],
      useCases: [
        '烘焙爱好者、有儿童或哮喘患者的家庭及具备 240V 线路的装修项目应优先选择双燃料灶（或直接升级全电磁灶以同时去除灶面排放）。',
        '继续使用全燃气灶时，无论使用顶部灶头还是预热烘烤，都应在中高档开启直排室外油烟机。',
        '定期核对 CPSC 召回通告（如 Fisher & Paykel RGV3 #26-419）并确保厨房邻近区域装有正常工作的 CO 报警器。',
      ],
      safetyNotes: [
        '斯坦福大学与 PSE Healthy Energy 研究证实，室内燃气燃烧释放的 NO₂（与儿童哮喘相关）和苯（已知致癌物）在通风不足时极易超标。',
        '严禁使用燃气烤箱或灶面作为冬季应急取暖，否则会造成危险的 CO 与 NO₂ 蓄积。',
        '双燃料灶仍存在燃气管道微漏及前置旋钮误触风险，有幼儿或宠物的家庭宜选旋钮锁定款。',
      ],
      faqs: [
        {
          question: '换成双燃料灶就能完全消除燃气室内空气污染吗？',
          answer: '不能。双燃料电烤箱可 100% 消除烤箱烘烤产生的 NO₂、CO、苯及延迟点火隐患，但顶部燃气灶头仍会释放上述废气，因此仍需开启室外直排油烟机。',
        },
        {
          question: '为什么双燃料灶比全燃气灶更能防范延迟点火？',
          answer: '电烤箱腔内没有燃气阀、HSI 点火棒或火花电极，从结构上杜绝了未燃气体在密闭炉门内积聚爆燃的可能。',
        },
        {
          question: '从全燃气灶升级到双燃料灶需要改造什么线路？',
          answer: '除保留给顶部灶头供气的燃气管道外，还须增设一条专用的 240V 独立回路（通常 30–50 A）为电烤箱供电。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '双燃料灶（燃气灶面+电烤箱）vs. 全燃气灶（15k–30k BTU）',
          threshold: 'WHO 24 h NO₂: 25 µg/m³ | EPA 1 h: 100 ppb | ASHRAE 62.2: ≥100 CFM',
          details: '双燃料消除烤箱燃烧废气与延迟点火风险；燃气灶面仍需外排油烟机。',
        },
        safetyStandard: {
          organization: 'WHO / US EPA / ASHRAE / US CPSC',
          standard: 'WHO 2021 准则、EPA NAAQS、ASHRAE 62.2 与 ANSI Z21.1 / CPSC #26-419 背景',
          citation: '整合斯坦福 / PSE Healthy Energy 室内燃气研究及炉腔点火召回防控要点。',
        },
        applianceSpecs: {
          parameter: '家用炉灶室内空气质量准则',
          guideline: '开火必开外排烟机；优先选择 240V 双燃料（或全电磁灶）以降低 NO₂/苯并去除烤箱气阀。',
        },
      },
      relatedComparisons: [
        'induction-vs-gas-stove',
        'gas-oven-vs-electric-convection-oven',
        'hot-surface-igniter-vs-spark-ignition-gas-oven',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
      ],
      relatedItems: [
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/product-recalls-scanner/',
      ],
    },
  ],

  ja: [
    {
      slug: 'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
      category: 'appliance-safety',
      item1: 'ガス強制対流コンベアピザ窯',
      item2: '業務用電気デッキストーン窯',
      winner: 'depends',
      verdict:
        '均一な焼き時間で大量処理を行うデリバリー系店舗ではガスコンベア窯が圧倒的な生産性を発揮しますが、常時開放された搬入出口から強烈な熱プルーム（100,000〜195,000+ BTU/hr）と一酸化炭素（CO）リスクが生じます。一方、業務用電気デッキ窯は処理速度を譲る代わりに室内空気の安全性で大きく優位です。燃焼由来の CO・NO₂・ベンゼン排出がゼロで、密閉断熱扉により持続的な排熱溢れも低く、現地監督官庁（AHJ）の承認下では UL 710B ダクトレス触媒仕様（EPA Method 202 ≤5.0 mg/m³ / 500 CFM）の対象になります。ガスコンベアは NFPA 96 Type I フード、80%以上の連動給気、ANSI Z83.11（空気フリー CO ≤800 ppm）、毎日の清掃とセットでのみ導入し、OSHA 50 ppm・NIOSH 35 ppm（10時間）・ACGIH 25 ppm を下回る運用が必要です。',
      table: [
        {
          aspect: '燃焼副生成物（CO・NO₂・ベンゼン）',
          item1Value: 'CO・NO₂を排出；ANSI Z83.11 / CSA 1.8 で空気フリー CO ≤800 ppm（0.08%）基準',
          item2Value: '室内での燃料燃焼排出ゼロ（電熱ヒーターは CO・NO₂ 非発生）',
        },
        {
          aspect: '開口構造と熱プルーム漏出',
          item1Value: '両端が常時開放；1,500〜3,500 FPM 噴流で 100,000〜195,000+ BTU/hr 放出',
          item2Value: '断熱扉を出し入れ時のみ開閉し、連続的な顕熱漏出を大幅抑制',
        },
        {
          aspect: '排気フードとダクトレス可否',
          item1Value: 'ダクト式 Type I フード等が必須；電気向け UL 710B 免除は不可',
          item2Value: '脂の多い具材は Type I 原則（UL 710B ≤5.0 mg/m³ 認証 + AHJ 承認時を除く）',
        },
        {
          aspect: '小麦粉の目詰まりと熱分解 PM2.5',
          item1Value: '高リスク：一次空気口詰まりで黄炎・CO 急増、パンくず熱分解も発生',
          item2Value: '中リスク：炉床の粉炭化で PM2.5 は出るがバーナー酸欠 CO はゼロ',
        },
        {
          aspect: '職場 CO 許容基準との適合',
          item1Value: 'OSHA 50 ppm (8h)、NIOSH 35 ppm (10h; 上限200)、ACGIH 25 ppm 以下が必須',
          item2Value: '窯からの CO 中毒源を排除；換気は油煙・蒸気・熱処理に集中可能',
        },
      ],
      item1Pros: [
        'ピーク時も焼きムラなく連続大量焼成でき、多店舗デリバリーに最適。',
        '熟練技術が不要で、アルバイト中心のシフトでも品質を均一化しやすい。',
        '既存ガス容量に余裕がある物件では電気増設負担を抑えられる。',
        '2段・分割ベルトによりサイドメニューとの個別温度管理が可能。',
      ],
      item2Pros: [
        '燃焼由来の CO・NO₂・ベンゼンがゼロで逆流中毒リスクを根本排除。',
        '密閉断熱扉により厨房の熱ストレスと空調負荷を大幅に削減。',
        '物件条件・AHJ 許可が揃えば UL 710B 触媒ダクトレス設置が可能。',
        '石床の輻射熱により職人仕立てのサワードウやナポリ系クラストに適する。',
      ],
      useCases: [
        'ガスコンベア窯は両端から12インチ以上張り出したフード、80%以上の連動給気（MUA）、隔週の空気口清掃、毎日のくず受け清掃、CO 警報器設置を徹底してください。',
        '屋上ダクト工事が困難な商業施設や小規模路面店では、電気デッキ窯または AHJ 承認済み UL 710B 電気窯を優先してください。',
        'ペパロニやソーセージ等、脂を含む具材を焼く場合は燃料を問わず NFPA 96・IMC 507 の油煙基準に従う必要があります。',
      ],
      safetyNotes: [
        '給気不足による厨房負圧（-0.05〜-0.20 in w.c.）はガス窯の自然排気を逆流させ、無臭の CO を調理人の呼吸域へ押し戻します。',
        'ガスバーナーの黄炎や揺らぎを放置しないでください：小麦粉による15〜30%の吸気低下でも CO が ANSI Z83.11 の 800 ppm を突破し得ます。',
        '網ベルト下のパンくず受けを毎晩空にしてください：250〜480°C の連続加熱で粉が熱分解し PM2.5・アクロレイン・可燃ダクト堆積物を生みます。',
      ],
      faqs: [
        {
          question: '業務用ガスコンベアピザ窯は UL 710B ダクトレス運用できますか？',
          answer: 'いいえ。IMC や NFPA 96 の UL 710B ダクトレス免除（500 CFM・EPA Method 202 ≤5.0 mg/m³）は電気調理機器に限定されています。ガス窯は CO や NO₂ を排出するためダクト排気が必須です。',
        },
        {
          question: '厨房の CO に関する OSHA・NIOSH・ACGIH の基準値は？',
          answer: 'OSHA の法的上限 PEL は 50 ppm（8時間 TWA）、NIOSH 推奨値 REL は 35 ppm（10時間 TWA・天井値 200 ppm）、ACGIH TLV は 25 ppm（8時間 TWA）です。',
        },
        {
          question: '換気が限られる厨房で電気デッキ窯の方が安全な理由は？',
          answer: '電熱式は CO・NO₂・未燃炭化水素を発生させないため排気逆流中毒が起こらず、断熱扉により持続的な熱気流出も小さく抑えられます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '開口型ガスコンベア窯 vs. 密閉型電気デッキストーン窯',
          threshold: 'ANSI Z83.11: ≤800 ppm 空気フリーCO | OSHA 50 / NIOSH 35 / ACGIH 25 ppm | UL 710B: ≤5.0 mg/m³',
          details: 'ガスコンベアは 100,000〜195,000+ BTU/hr の熱流を常時放出；電気デッキは燃焼ガスと開放ロスを大幅に抑制します。',
        },
        safetyStandard: {
          organization: 'NFPA / ANSI / CSA / UL / OSHA / NIOSH',
          standard: 'NFPA 96, ANSI Z83.11 / CSA 1.8, UL 710B (EPA 202) & 29 CFR 1910.1000',
          citation: '空気フリー CO 基準、業務用油煙排気ルール、および労働環境 CO 許容濃度を規定。',
        },
        applianceSpecs: {
          parameter: '業務用ピザ窯 換気・衛生基準',
          guideline: 'ガスコンベアは12インチ張出 Type I フード、80%以上連動給気、隔週吸気掃除、毎日くず清掃、CO警報器と併用。',
        },
      },
      relatedComparisons: [
        'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
        'infrared-charbroiler-vs-radiant-gas-charbroiler-pah',
        'gas-oven-vs-electric-convection-oven',
        'pfas-free-pizza-box-vs-greaseproof-lined-cardboard',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/gas-stove-benzene-no2-calculator/',
      ],
    },
    {
      slug: 'type-1-hood-vs-ventless-ul-710b-pizza-oven-hood',
      category: 'appliance-safety',
      item1: 'ダクト式 NFPA 96 Type I 排気フード',
      item2: 'UL 710B ダクトレス触媒循環フード',
      winner: 'depends',
      verdict:
        '安全性が最も包括的な標準はダクト式 NFPA 96 Type I グリースフードです。UL 1046 ステンレス製バッフルフィルターと UL 300 自動消火設備を組み合わせ、ガス燃焼排気・重油煙・熱を確実に屋外へ排出します。一方 UL 710B ダクトレス触媒循環方式は、EPA Method 202（500 CFM）で油脂凝縮粒子 ≤5.0 mg/m³ を実証した「電気調理機器」専用の選択肢で、現地監督官庁（AHJ）の許可が不可欠です。ガス窯・薪窯には使用できず、室内に熱と湿度が戻ります。',
      table: [
        {
          aspect: '使用可能な熱源・機器',
          item1Value: 'ガス・電気・固形燃料（火花防止付）・高油脂調理全般',
          item2Value: 'UL 710B 認証済みの電気調理機器のみ',
        },
        {
          aspect: '適用規格と油脂基準',
          item1Value: 'NFPA 96・IMC § 507・UL 710（溶接グリースダクトで屋外排出）',
          item2Value: 'UL 710B / EPA Method 202：500 CFM 下で ≤5.0 mg/m³ + AHJ 承認',
        },
        {
          aspect: '消火設備とフィルター',
          item1Value: 'UL 1046 ステンレスバッフル + UL 300 自動消火装置一体型',
          item2Value: '多段油捕集・触媒・活性炭/HEPA（アルミメッシュ単体は不可）',
        },
        {
          aspect: '給気（MUA）と室内熱負荷',
          item1Value: '熱・蒸気を屋外排出；逆流防止のため 80%以上の連動給気が必須',
          item2Value: 'ろ過空気を室内循環するため空調・除湿負荷が増加',
        },
        {
          aspect: 'メンテナンス怠慢リスク',
          item1Value: 'ダクト清掃放置は NFPA 96 基準の重大火災原因',
          item2Value: '触媒・活性炭飽和により 5.0 mg/m³ 基準を超過',
        },
      ],
      item1Pros: [
        'CO・NO₂・熱・水蒸気・臭気・油脂をすべて建物外へ排除。',
        'ガスコンベア・デッキ窯・肉系メニュー・将来の増設に幅広く対応。',
        '消防・建築検査の適合性が極めて高い標準構成。',
        'UL 300 自動消火装置が万一の油火災拡大を抑止。',
      ],
      item2Pros: [
        '高価な溶接立上がりダクトや屋上ファン工事が不要。',
        '空港・商業施設・歴史的建造物など屋上排気できない物件で有効。',
        'EPA 202 ≤5.0 mg/m³ 実証の電気機器で法令適合可能。',
        '適切な空調下では建物全体の極端な負圧化を回避しやすい。',
      ],
      useCases: [
        'ガス窯・脂身の多い具材・薪窯を扱う店舗では UL 1046 バッフル・UL 300 消火・連動給気付き Type I フードが必須です。',
        'ダクト不可のキオスク等で電気窯を導入する際は、契約前に UL 710B EPA 202 試験書類と AHJ 承認を確認してください。',
        'UL 710B 運用時は排熱還流に見合う空調余裕とメーカー指定の触媒交換周期を厳守します。',
      ],
      safetyNotes: [
        'ガス式・薪式ピザ窯に UL 710B 循環フードを組み合わせてはいけません：油煙触媒は一酸化炭素を除去できません。',
        'Type I フードでは必ず 80〜90% の連動給気を確保し、負圧によるガス排気逆流を防ぎます。',
        'フィルター洗浄・触媒保守・ダクト脱脂記録を残して閃絡火災を防止してください。',
      ],
      faqs: [
        {
          question: 'UL 710B ダクトレスフードの EPA Method 202 基準値は？',
          answer: 'UL 710B・IMC・NFPA 96 の免除要件では、公認試験機関が 500 CFM 排気下で油脂凝縮粒子排出 ≤5.0 mg/m³（EPA Method 202）を証明する必要があります。',
        },
        {
          question: 'なぜ UL 710B 認証品でも現地 AHJ の許可が必要ですか？',
          answer: '基準は全国共通の技術要件を定めますが、メニューの油脂量、離隔距離、空調能力、電気インターロックなどは現地消防・建築担当官が個別審査します。',
        },
        {
          question: '連動給気なしで Type I フードを運転しても安全ですか？',
          answer: '危険です。80%以上の給気なく大風量排気すると負圧（-0.05〜-0.20 in w.c.）が生じ、ガス機器の CO 逆流や捕煙不良を招きます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: '溶接屋外排気 Type I フード vs. 電気 UL 710B 触媒循環システム',
          threshold: 'UL 710B / EPA 202: ≤5.0 mg/m³ @ 500 CFM | NFPA 96 給気: ≥80%',
          details: 'Type I は燃焼ガスと油煙を屋外へ排出；UL 710B は認証電気機器の油煙のみを処理し熱を室内循環します。',
        },
        safetyStandard: {
          organization: 'NFPA / UL / ICC / EPA',
          standard: 'NFPA 96 § 5.1, IMC § 507, UL 710 / UL 710B, UL 1046, UL 300 & EPA 202',
          citation: '油煙排気義務、電気ダクトレス免除要件、自動消火基準を体系化。',
        },
        applianceSpecs: {
          parameter: '業務用フード選定基準',
          guideline: 'ガス・薪・非免除肉調理は Type I 必須；ダクトレスは UL 710B 電気認証 + AHJ 許可取得時のみ適用。',
        },
      },
      relatedComparisons: [
        'gas-conveyor-pizza-oven-vs-electric-deck-pizza-oven',
        'stainless-baffle-filter-vs-aluminum-mesh-range-hood-filter',
        'ducted-range-hood-vs-recirculating-charcoal-filter',
        'over-the-range-microwave-vs-under-cabinet-range-hood',
      ],
      relatedItems: [
        '/tools/commercial-conveyor-pizza-oven-modeler/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'hot-surface-igniter-vs-spark-ignition-gas-oven',
      category: 'appliance-safety',
      item1: 'ホットサーフェスイグナイタ（HSI）式ガスオーブン',
      item2: 'ダイレクトスパーク点火（DSI）式ガスオーブン',
      winner: 'depends',
      verdict:
        'HSI（赤熱点火）と DSI（電子火花点火）はいずれも正常時は安全ですが、劣化や位置ずれで「遅延点火」が起きると未燃ガスが閉鎖庫内に滞留し急激な爆燃を起こします。実際に 2026年4月16日の CPSC リコール #26-419 では、Fisher & Paykel 製 RGV3 プロ用ガスレンジ（米国約433台＋カナダ70台）で遅延点火が米国16件・カナダ2件（軽いやけど1件）報告されました。HSI は経年劣化で昇温が遅れがち、DSI は電子ロックアウトが強みですが電極汚れや曲がりに注意が必要です。',
      table: [
        {
          aspect: '点火機構',
          item1Value: '炭化ケイ素・窒化ケイ素ヒーターを >1,000°C（>1,200°F+）へ赤熱',
          item2Value: 'セラミック絶縁電極間で高電圧スパークアークを発生',
        },
        {
          aspect: 'ガス弁インターロック',
          item1Value: 'バイメタル安全弁と直列接続し必要電流でガスを開放',
          item2Value: '電子基板が点火試行時間を厳密制御し不着火時は即時ロックアウト',
        },
        {
          aspect: '遅延点火の主な故障パターン',
          item1Value: '徐々の劣化：赤く光っても高温到達が遅れ、ガスが滞留後ボッと点火',
          item2Value: '油汚れ・湿気・電極歪みで火花がガス流から外れる',
        },
        {
          aspect: '2026年リコール事例',
          item1Value: 'CPSC #26-419（2026-04-16）：RGV3 遅延点火（無償出張修理）',
          item2Value: 'ガス滞留を招く点火部品不具合全般がリコール対象になり得る',
        },
        {
          aspect: '換気気流の影響',
          item1Value: '強いレンジフード排気が熱流を冷やし遅延点火を誘発（CPSC指摘）',
          item2Value: '強気流がガス筋をスパーク隙間から逸らす恐れ',
        },
      ],
      item1Pros: [
        '直列安全弁構成のため、点火棒の完全断線時にはガスが流れない。',
        '焼成サイクル中にカチカチと鳴らず静音性が高い。',
        '汎用部品が流通しており電流測定で劣化診断しやすい。',
        '予防交換を行えば家庭用ガスオーブンで長年の実績がある。',
      ],
      item2Pros: [
        'HSI 特有の長期的な抵抗値ドリフトと緩慢な点火遅れがない。',
        '着火が鋭く立ち上がり時の生ガス臭を抑えられる。',
        '短時間の試行タイマー超過で即ガス遮断・ロックアウト作動。',
        '焼成中の継続電力消費が赤熱ヒーターより少ない。',
      ],
      useCases: [
        'Fisher & Paykel の 30"/36"/48" RGV3 レンジ所有者は下部キックパネル裏または背面の銘板で、製造番号プレフィックス EEV/ERV/EAV/EYV/EUV/ELV/RFV を確認してください（CPSC #26-419）。',
        '予熱時に「ボフッ」と鳴る、扉が揺れる、または 4〜5秒超ガス臭がする場合は直ちに消火・換気し、オーブン使用を停止して修理を依頼してください。',
        'CPSC #26-419 ではオーブン庫内のみ使用停止とし、上面バーナーは修理待ちの間も安全に使用可能です。',
      ],
      safetyNotes: [
        '遅延点火が疑われるガスオーブンをライターやマッチで手動点火しないでください。',
        '底面にアルミホイルを敷いて通気を塞いだり、電極に油汚れや強アルカリ洗剤を残したりしないでください。',
        '買い替え時はデュアルフューエル（電気オーブン）や IH なら庫内ガス爆燃を構造的に排除できます。',
      ],
      faqs: [
        {
          question: 'CPSC リコール #26-419 の対象機種と製造番号は？',
          answer: '2026年4月16日発表。米国約433台・カナダ70台の Fisher & Paykel RGV3（30"/36"/48"）で、シリアル接頭辞 EEV、ERV、EAV、EYV、EUV、ELV、RFV が対象です。無償出張修理が提供され、上面コンロは使用可能です。',
        },
        {
          question: '赤く光っている HSI 点火棒でも遅延点火は起きますか？',
          answer: 'はい。老化した炭化ケイ素/窒化ケイ素素子は目視で赤熱していても昇温速度が落ち、安全弁がわずかに開いて滞留したガスに遅れて着火することで衝撃音や扉開きが起きます。',
        },
        {
          question: 'DSI 方式のロックアウト制御は何が安全ですか？',
          answer: '電子モジュールが数秒間の点火試行時間のみガス弁を開き、炎検知できなければ即時遮断するため庫内へのガス滞留を防げます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'HSI 赤熱点火棒 (>1,000°C) vs. DSI 電子火花電極',
          threshold: 'CPSC #26-419: 米433 + 加70台 RGV3 | 報告18件 | 軽いやけど1件',
          details: '劣化した HSI はバイメタル弁を開きつつ着火遅延を発生；汚損・変形した DSI 電極も不着火リスクがあります。',
        },
        safetyStandard: {
          organization: 'US CPSC / ANSI / CSA',
          standard: 'CPSC リコール #26-419（2026-04-16）& ANSI Z21.1 / CSA 1.1',
          citation: 'Fisher & Paykel RGV3 対象プレフィックス（EEV/ERV/EAV/EYV/EUV/ELV/RFV）と遅延点火防止策を網羅。',
        },
        applianceSpecs: {
          parameter: 'ガスオーブン遅延点火 対応ルール',
          guideline: '異音・扉開き・5秒超ガス臭時は即オーブン停止；RGV3 銘板を確認して公式無償修理を申し込むこと。',
        },
      },
      relatedComparisons: [
        'dual-fuel-range-vs-all-gas-range-safety',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
        'gas-oven-vs-electric-convection-oven',
        'induction-vs-gas-stove',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/kitchen-fire-emergency-guide/',
      ],
    },
    {
      slug: 'concealed-float-valve-vs-visible-lid-lock-pressure-cooker',
      category: 'appliance-safety',
      item1: 'ハンドル内蔵フロート弁の電気圧力鍋',
      item2: 'UL 1026 視認可能ロックピン付電気圧力鍋',
      winner: 'item2',
      verdict:
        '蓋上面に明確に見えるフロート弁、冗長機械ロックピン、正確な MAX 目盛りを備えた UL 1026 認証電気圧力鍋は、弁をハンドル内に隠した低価格機より決定的に安全です。2026年2月24日、米国 CPSC は Steelstone Group LLC と Best Buy が自主リコール案に合意しなかったため、Gourmia GPC625（6クォート、2017〜2020年 Best Buy 等で販売、約43,500台、$50〜$80）に対し一方的安全警告 #26-280 を発出しました。加圧下の開蓋、視認困難な隠れフロート弁、不正確な水位線の三重欠陥により二度熱傷が報告されています。直ちに廃棄し譲渡・寄付は厳禁です。',
      table: [
        {
          aspect: 'フロート弁の視認性',
          item1Value: 'ハンドル内部に隠れており圧力が残っているか分かりにくい',
          item2Value: '蓋上面に露出配置され加圧／安全状態を即座に確認可能',
        },
        {
          aspect: '加圧時の開蓋ロック機構',
          item1Value: 'GPC625 等では加圧中でも蓋が回転・開放してしまう欠陥',
          item2Value: '冗長機械ロックが圧力ゼロになるまで物理的に開蓋を阻止',
        },
        {
          aspect: '内釜 MAX 目盛りの正確さ',
          item1Value: '不正確な目盛りにより過充填・蒸気口詰まりを誘発',
          item2Value: '検証済みの刻印：固形物 ≤2/3、豆類・発泡食品 ≤1/2',
        },
        {
          aspect: '認証と規制対応',
          item1Value: 'CPSC 一方警告 #26-280（2026-02-24）：約43,500台、返金・修理なし',
          item2Value: '第三者 UL 1026 認証（UL 136 と整合した圧力封止安全基準）',
        },
        {
          aspect: 'フラッシュ沸騰熱傷リスク',
          item1Value: '高：100°C超の過熱液体が加圧開蓋で瞬間噴出し二度熱傷を誘発',
          item2Value: '弁清掃・水位遵守・自然減圧を守れば極めて低リスク',
        },
      ],
      item1Pros: [
        '機構を隠すことでハンドルの見た目がわずかにすっきりする点のみ。',
        '旧販売価格の安さ（$50〜$80）は重篤な熱傷リスクに見合わない。',
      ],
      item2Pros: [
        '離れた位置からでも上面ピンの降下を一目で確認できる。',
        '冗長ロックにより蒸気残存中の無理な回転開蓋を防止。',
        'UL 1026 が電気絶縁・温度遮断・圧力安全を総合検証。',
        '正確な目盛りが豆類やスープの吹きこぼれ詰まりを防止。',
      ],
      useCases: [
        '手持ちの Gourmia 電気圧力鍋の底面・背面銘板で型番 GPC625（6QT、2017〜2020）か確認してください。エアフライヤー GTF7530 リコール（#27-069）とは別件です。',
        '該当する場合は直ちに使用停止し小型家電リサイクル等で廃棄してください。寄付・譲渡・フリマ転売は絶対に避けてください。',
        '豆類・オートミール・パスタ等の発泡食品は 1/2 以下に抑え、10〜15 分の自然減圧後に排気してください。',
      ],
      safetyNotes: [
        '蓋が固くて回らない時は絶対に力で開けないでください：100°C 超の熱水が急減圧で爆発的に沸騰噴出します。',
        '毎回、シリコーンパッキン・目詰まり防止カバー・フロート弁ガスケットを点検・洗浄してください。',
        'UL 136 はガス/コンロ用圧力鍋（≤15 psig）、UL 1026 は電気式マルチクッカー向けで圧力ロック要件を統合しています。',
      ],
      faqs: [
        {
          question: 'なぜ Gourmia GPC625 はリコールではなく「一方的安全警告（#26-280）」なのですか？',
          answer: 'Steelstone Group LLC（Gourmia）と Best Buy が妥当なリコール救済策に合意しなかったため、CPSC が 2026年2月24日に返金・修理なしの即時廃棄警告を直接発表しました。',
        },
        {
          question: 'まだ動く Gourmia GPC625 を寄付や転売してもいいですか？',
          answer: 'いいえ。二度熱傷リスクで一方的安全警告が出ている製品の譲渡・寄付・転売は厳禁です。次の所有者が危険に気づかない恐れがあります。',
        },
        {
          question: 'UL 1026 と UL 136 の違いは何ですか？',
          answer: 'UL 136 はコンロ加熱式圧力鍋（≤15 psig / 103 kPa）の規格、UL 1026 は電源コード付の電気圧力鍋を対象とし、電気安全に加えて整合した圧力安全・蓋ロック試験を含みます。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'ハンドル内蔵フロート弁 vs. UL 1026 上面露出ロックピン',
          threshold: 'CPSC #26-280: 約43,500台 GPC625 | 最大量: 固形 ≤2/3・発泡 ≤1/2',
          details: '100°C超の液体は加圧開蓋で瞬間噴騰します。視認可能なピンと正確な水位線が最大の安全策です。',
        },
        safetyStandard: {
          organization: 'US CPSC / UL',
          standard: 'CPSC 安全警告 #26-280（2026-02-24）、UL 1026（電気）& UL 136（コンロ）',
          citation: 'Gourmia GPC625 一方警告（GTF7530 #27-069 と区別）および蓋ロック規格を整理。',
        },
        applianceSpecs: {
          parameter: '対象電気圧力鍋の廃棄・買い替え基準',
          guideline: 'GPC625 は寄付せず即廃棄；後継機は UL 1026・露出ピン・防詰まりカバー・刻印目盛り付を選ぶこと。',
        },
      },
      relatedComparisons: [
        'stovetop-pressure-cooker-vs-electric-pressure-cooker',
        'pressure-canner-vs-instant-pot-canning',
        'aluminum-vs-stainless-steel-pressure-cooker',
        'slow-cooker-vs-instant-pot',
      ],
      relatedItems: [
        '/tools/product-recalls-scanner/',
        '/tools/instant-pot-pressure-release-checker/',
        '/tools/pressure-cooker-instant-pot-safety-simulator/',
      ],
    },
    {
      slug: 'dual-fuel-range-vs-all-gas-range-safety',
      category: 'appliance-safety',
      item1: 'デュアルフューエルレンジ（ガスコンロ + 電気オーブン）',
      item2: 'オールガスレンジ（ガスコンロ + ガスオーブン）',
      winner: 'item1',
      verdict:
        '室内空気質とオーブン点火の安全性では、デュアルフューエル（ガスコンロ＋密閉電気オーブン）がオールガスより明確に優れます。オールガスは予熱・長時間ロースト中に 15,000〜30,000 BTU の庫内ガスバーナーを繰り返し燃やすため、NO₂・CO・微量ベンゼンを室内に排出し続け、さらに CPSC #26-419（Fisher & Paykel RGV3）のような遅延点火リスクを持つガス弁・点火棒も抱えます。電気オーブン部は排出ゼロですが、上面コンロは依然ガスのため屋外排気フードの使用が必須です。',
      table: [
        {
          aspect: 'オーブン庫内の燃焼排出（NO₂・CO・ベンゼン）',
          item1Value: '燃焼排出ゼロ（密閉電気ヒーター・コンベクション）',
          item2Value: '15,000〜30,000 BTU ガスバーナーが NO₂・CO・水蒸気を放出',
        },
        {
          aspect: '上面コンロの燃焼排出',
          item1Value: 'NO₂・ベンゼン・微量メタン漏出リスクは同一（屋外排気必須）',
          item2Value: 'NO₂・ベンゼン・微量メタン漏出リスクは同一（屋外排気必須）',
        },
        {
          aspect: 'オーブン遅延点火・ガス弁リスク',
          item1Value: '完全排除：庫内にガス弁・HSI 点火棒・電極なし',
          item2Value: 'あり：点火器劣化による爆燃リスク（例 CPSC #26-419）',
        },
        {
          aspect: '必要設備（ガス・電源）',
          item1Value: 'ガス配管と専用 240V 回路の両方が必要',
          item2Value: 'ガス配管 + 標準 120V コンセントのみ',
        },
        {
          aspect: '換気要件',
          item1Value: 'コンロ点火時は必ず屋外排気フード稼働（≥100 CFM）',
          item2Value: 'コンロ調理および長時間オーブン調理の双方で屋外排気必須',
        },
      ],
      item1Pros: [
        '長時間のロースト・製菓でオーブン由来の NO₂・CO・ベンゼンをゼロにできる。',
        'オーブンガス弁・点火器がなく遅延点火による衝撃事故を構造的に排除。',
        '乾燥した均一な電気対流熱で焼き菓子やローストが安定しやすい。',
        '240V 配線が整うため将来のフル IH 化への移行がスムーズ。',
      ],
      item2Pros: [
        '本体価格を抑えやすく既存住宅で 240V 増設工事が不要。',
        '点火と表示は一般的な 120V 電源のみで動作。',
        'わずかな燃焼水蒸気が煮込み料理に適すると好む層もいる。',
      ],
      useCases: [
        '子どもや喘息のある家庭・240V 対応のリフォームではオールガスよりデュアルフューエルを推奨します（コンロの NO₂ も消したい場合はフル IH）。',
        'オールガスを継続使用する場合はコンロだけでなく予熱・オーブン調理中も屋外排気フードを中〜強で運転してください。',
        'CPSC リコール情報（RGV3 #26-419 等）を定期確認し、CO 警報器を正常稼働させてください。',
      ],
      safetyNotes: [
        'スタンフォード大学および PSE Healthy Energy の研究は、換気不足のキッチンでガス燃焼による NO₂（小児喘息関連）とベンゼン（発がん性物質）が基準を超えやすいと示しています。',
        'ガスオーブンやコンロを暖房代わりに使うことは CO・NO₂ 中毒を招くため厳禁です。',
        'デュアルフューエルでも上面コンロの配管漏れや前面ノブ誤操作リスクには注意が必要です。',
      ],
      faqs: [
        {
          question: 'デュアルフューエルならガスによる室内空気汚染をゼロにできますか？',
          answer: 'いいえ。オーブン側の NO₂・CO・ベンゼンと遅延点火は 100% 排除できますが、上面ガスコンロの燃焼排出は残るため屋外排気フードの併用が欠かせません。',
        },
        {
          question: 'なぜ電気オーブンは遅延点火が起きないのですか？',
          answer: '庫内にガス弁・HSI 点火棒・スパーク電極が一切存在しないため、閉じた扉の中に未燃ガスが溜まって爆燃する構造自体がありません。',
        },
        {
          question: 'オールガスからデュアルフューエルへ替える工事要件は？',
          answer: '上面コンロ用のガス配管を残したうえで、電気オーブン専用の 240V 回路（通常 30〜50 A）を新設する必要があります。',
        },
      ],
      technicalSpecs: {
        materialThermal: {
          property: 'デュアルフューエル（ガス+電気オーブン）vs. オールガス（15k〜30k BTU）',
          threshold: 'WHO 24h NO₂: 25 µg/m³ | EPA 1h: 100 ppb | ASHRAE 62.2: ≥100 CFM',
          details: 'デュアルフューエルはオーブン燃焼排出と遅延点火をゼロ化；ガスコンロは引き続き屋外排気が必要です。',
        },
        safetyStandard: {
          organization: 'WHO / US EPA / ASHRAE / US CPSC',
          standard: 'WHO 2021 基準、EPA NAAQS、ASHRAE 62.2 & ANSI Z21.1 / CPSC #26-419 文脈',
          citation: 'スタンフォード / PSE Healthy Energy 室内燃焼データと遅延点火リコール対策を統合。',
        },
        applianceSpecs: {
          parameter: '家庭用レンジ空気質・換気ルール',
          guideline: 'ガス点火時は屋外排気を常時稼働；NO₂/ベンゼン削減とオーブンガス弁排除に 240V デュアルフューエル（または IH）を選択。',
        },
      },
      relatedComparisons: [
        'induction-vs-gas-stove',
        'gas-oven-vs-electric-convection-oven',
        'hot-surface-igniter-vs-spark-ignition-gas-oven',
        'front-control-gas-range-vs-rear-control-gas-range-safety',
      ],
      relatedItems: [
        '/tools/gas-stove-benzene-no2-calculator/',
        '/tools/range-hood-extraction-efficiency-modeler/',
        '/tools/product-recalls-scanner/',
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
    const filtered = existing.filter((item) => !wave125Slugs.includes(item.slug));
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
    console.log('src/data/specs/compare.cjs already contains all 5 Wave 125 entries.');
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

module.exports = { wave125Slugs, DATA_BY_LOCALE };
