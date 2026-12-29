'use strict';

const fs = require('fs');
const path = require('path');

const wave147Slugs = [
  'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash',
  'venturi-cavitation-vs-bubbling-column-paw-reactor',
  'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing',
  'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula',
  '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150',
];

const compareSpecs = {
  'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash': {
    materialThermal: {
      property: 'Plasma-Activated Water (PAW RONS) vs. Aqueous Ozone (O₃) & Peroxyacetic Acid (PAA)',
      threshold: 'PAW ONOOH: pKₐ ≈ 6.8, k ≈ 1.25 s⁻¹, t½ ≈ 0.55 s @ 25°C | PAA produce wash: ≤ 80 ppm (21 CFR § 173.315)',
      details: 'Air-plasma discharge produces acidified water containing H₂O₂, NO₂⁻, NO₃⁻, O₃(aq), and transient peroxynitrous acid (ONOOH), which decays via first-order kinetics (k ≈ 1.25 s⁻¹, half-life ≈ 0.55 s at 25°C). Pilot produce washes typically show 1.0–3.5 log reductions without adding sodium hypochlorite, whereas aqueous ozone (1.5–4.5 log) decomposes to O₂ and PAA (2.5–4.8 log) resists organic load better.',
    },
    safetyStandard: {
      organization: 'U.S. FDA / USDA FSIS / NOP / European Commission',
      standard: 'FDA 21 CFR § 173.368 (O₃), § 173.315 (PAA ≤ 80 ppm produce), FSIS Directive 7120.1, NOP 7 CFR Part 205 & Reg. (EU) 2015/2283',
      citation: 'Generic PAW does NOT hold blanket FDA, USDA FSIS Directive 7120.1, USDA NOP organic, or EU Novel Food (Reg. 2015/2283) clearance—commercial deployment requires case-by-case GRAS/FCN and certifier review. In contrast, aqueous/gaseous ozone is cleared under 21 CFR § 173.368 & FSIS 7120.1, and PAA is capped at ≤ 80 ppm for fruit/vegetable wash water under 21 CFR § 173.315 (higher poultry/meat levels rely on separate FCNs).',
    },
    applianceSpecs: {
      parameter: 'Produce Wash Antimicrobial Selection Rule',
      guideline: 'Deploy aqueous ozone (§ 173.368) or PAA (≤ 80 ppm § 173.315 for produce) for regulated commercial lines requiring immediate compliance. Restrict PAW systems to pilot validation, R&D trials, or facilities holding documented case-by-case FDA FCN/GRAS, FSIS 7120.1, or NOP organic certifier approvals plus residual NO₂⁻/NO₃⁻ monitoring.',
    },
  },
  'venturi-cavitation-vs-bubbling-column-paw-reactor': {
    materialThermal: {
      property: 'Sanitary AISI 316L Venturi Hydrodynamic Cavitation vs. Conventional Bubbling Sparger Column',
      threshold: 'Venturi (20–50 µm bubbles): ~85–95% Henry’s law transfer | Bubbling column (mm bubbles): < 18–25% transfer',
      details: 'Forcing feed water through a dual-throat AISI 316L venturi constriction (e.g., 4.2 mm throat, 4:1 area ratio) drops static pressure below vapor pressure and shears air-plasma gas into 20–50 µm micro-bubbles, vastly accelerating gas-liquid absorption of short-lived O₃ (H = 0.013 mol/L·bar) and •NO (H = 0.0019 mol/L·bar). Millimeter-scale bubbles from spargers rise and escape before reactive species dissolve.',
    },
    safetyStandard: {
      organization: 'OSHA / NIOSH / 3-A Sanitary Standards',
      standard: 'OSHA O₃ 0.10 ppm 8-hr TWA (NIOSH 0.10 ppm C / 5 ppm IDLH), OSHA NO₂ 5 ppm C (NIOSH 1.0 ppm STEL), 3-A 63-04 / 74-07',
      citation: 'Poor gas-liquid transfer in open bubbling columns increases fugitive ozone and NO₂ off-gas load. Both architectures require enclosed headspace extraction through heated MnO₂/CuO (Carulite 200) catalytic destructors (99.98% efficiency) and ambient gas sensors interlocked to high-voltage relays to stay below OSHA and NIOSH limits.',
    },
    applianceSpecs: {
      parameter: 'PAW Mass-Transfer & Off-Gas Safety Rule',
      guideline: 'Specify sanitary AISI 316L venturi cavitation ejectors (with < 50 ppm Cl⁻ feed monitoring to prevent chloride pitting below pH 2.5) paired with heated Carulite 200 catalytic scrubbers and HV safety interlocks. Avoid open bubbling sparger columns in occupied food-processing rooms due to < 25% transfer efficiency and higher off-gas emissions.',
    },
  },
  'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing': {
    materialThermal: {
      property: 'In-Situ Plasma-Generated Nitrite (PAW) vs. Synthetic Sodium Nitrite (E250) & Cultured Celery Powder',
      threshold: 'PAW curing brine: 120–250 mg/L NO₂⁻ | USDA FSIS 9 CFR § 424.21: 156 ppm cooked sausage / 120 ppm pumped bacon',
      details: 'Air-plasma discharge fixes atmospheric N₂ and O₂ directly into water as dissolved nitrite (NO₂⁻) and nitrate (NO₃⁻), reacting with meat myoglobin to form cured pink nitrosylmyoglobin (MbFe²⁺-NO). While avoiding synthetic E250 salt packets or vegetable-note celery powder, PAW curing supplies functional nitrite ions—making it synthetic-additive-free, NOT truly nitrite-free.',
    },
    safetyStandard: {
      organization: 'USDA FSIS / U.S. FDA / EFSA',
      standard: 'USDA FSIS 9 CFR § 424.21 ingoing nitrite limits, C. botulinum validation, nitrosamine review & labeling rules',
      citation: 'Because functional nitrite ions govern both antimicrobial inhibition of Clostridium botulinum spores and N-nitrosamine formation risk, PAW-cured meats remain subject to full 9 CFR § 424.21 ingoing/residual ceilings (156 ppm sausage / 120 ppm pumped bacon) and require explicit FDA/FSIS petition approval plus honest consumer labeling.',
    },
    applianceSpecs: {
      parameter: 'Alternative Meat-Curing Compliance Rule',
      guideline: 'Use validated E250 or standardized cultured celery powder with strict lot-tested NO₂⁻/NO₃⁻ assays and ascorbate/erythorbate cure accelerators for commercial production. Treat in-situ PAW curing strictly as an emerging synthetic-additive-free pathway requiring FDA/FSIS authorization, C. botulinum challenge proof, and zero misleading "nitrite-free" claims.',
    },
  },
  'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula': {
    materialThermal: {
      property: 'ISO 3585 Type 3.3 Borosilicate Glass & 304 Stainless Steel vs. Reg. (EU) 2026/2412 Filled Polymers & Polyamides',
      threshold: 'Glass/304: zero oligomer/nano-filler migration | EU 2026/2412: FCM 1087 & 1090 BANNED for infant formula',
      details: 'Commission Regulation (EU) 2026/2412 (adopted Oct 28, published Oct 29, in force Nov 18, 2026) added four industrial substances to Annex I of Reg. (EU) No 10/2011: FCM 1086 (PEEK carbon fibres ≤ 40% w/w, non-nano > 100 nm), FCM 1087 (uncoated nano-CaCO₃, banned for infant formula + Note 32 acidic OML risk), FCM 1088 (PLA esters ≤ 15% w/w, SML 0.05 mg/kg, ≤ 40°C/10 d + Note 33), and FCM 1090 (NMDA/MODA polyamides, banned for infant formula & human milk, oligomers < 1,000 Da ≤ 5 mg/kg).',
    },
    safetyStandard: {
      organization: 'European Commission / EFSA / U.S. FDA',
      standard: 'Commission Regulation (EU) 2026/2412, Reg. (EU) No 10/2011 Annex I (Notes 32 & 33), Reg. (EU) 2026/2376 (recycled plastics)',
      citation: 'While EU 2026/2412 strictly governs industrial virgin plastics alongside EU 2026/2376 recycled-plastic traceability (Type P / Type C DoCs), retail labels rarely print FCM numbers. Nano-filler, acidic OML (10 mg/dm²), and polyamide oligomer restrictions explicitly highlight why regulators separate infant formula and human milk from specialty filled polymers.',
    },
    applianceSpecs: {
      parameter: 'Infant Formula & Hot Liquid Vessel Rule',
      guideline: 'Mix and warm hot infant formula, expressed human milk, and acidic purees in ISO 3585 Type 3.3 borosilicate glass or 18/8 (304) stainless steel paired with medical-grade platinum-cured silicone nipples. Avoid unverified specialty filled plastics, starch-blended PLA cups with hot liquids (> 40°C), and scratched plastic bottles.',
    },
  },
  '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150': {
    materialThermal: {
      property: '18/8 (304) Stainless Steel & Solid Hardwood Ladle vs. Dark Nylon (PA66) Ladle (RASFF #2026.8150)',
      threshold: '304 Steel: > 500°C, 0 PAA | Hardwood: 0 PAA | Nylon PAA limit: LOD 0.002 mg/kg (EU 2020/1245)',
      details: 'On September 15, 2026, Malta submitted EU RASFF Alert #2026.8150 (via Italy, China origin) flagging migration of primary aromatic amines (PAAs) from a kitchen ladle that had already reached EU markets. Incomplete polyamide curing, dark azo dyes, and recycled scrap feedstock drive PAA release into boiling broths and acidic tomato soups—unlike inert 304 steel and solid hardwood. (By contrast, border rejections like RASFF #2026.10341 on Nov 20, 2026, Croatia, stop cadmium-contaminated Chinese fresh truffles at entry.)',
    },
    safetyStandard: {
      organization: 'European Commission / Malta & Croatia Food Safety Authorities',
      standard: 'EU RASFF Alert #2026.8150, Reg. (EU) 2020/1245 (0.002 mg/kg LOD / ≤ 0.01 mg/kg sum), Reg. (EU) No 284/2011 & RASFF #2026.10341',
      citation: 'Reg. (EU) 2020/1245 prohibits detectable release (LOD 0.002 mg/kg) of REACH Annex XVII Entry 43 Appendix 8 PAAs and caps all other PAAs at ≤ 0.01 mg/kg sum. Commission Regulation (EU) No 284/2011 mandates consignment Declarations of Compliance and lab migration certificates for Chinese/Hong Kong polyamide and melamine kitchenware entering the EU.',
    },
    applianceSpecs: {
      parameter: 'Hot Soup Ladle & Heavy-Metal Vigilance Rule',
      guideline: 'Use 18/8 (304) stainless steel ladles for boiling stockpots, stainless, and cast iron, and single-piece unfinished hardwood (or verified BfR Rec. XV / FDA 21 CFR § 177.2600 platinum silicone) for nonstick pans. Discard softened, flaking, or odorous dark nylon ladles immediately, and diversify fungal/truffle sourcing to reduce cumulative soil cadmium exposure.',
    },
  },
};

const enComparisons = [
  {
    slug: 'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash',
    category: 'cooking-method',
    item1: 'Cold Plasma-Activated Water (PAW, Emerging RONS)',
    item2: 'Aqueous Ozone (§ 173.368) & PAA (≤ 80 ppm § 173.315)',
    winner: 'depends',
    verdict: 'Choose based on regulatory approval status and organic load rather than marketing headlines. Aqueous ozone (FDA 21 CFR § 173.368, USDA FSIS Directive 7120.1) and peroxyacetic acid (capped at ≤ 80 ppm for fruits/vegetables under 21 CFR § 173.315) offer immediate, well-defined legal compliance. Cold plasma-activated water (PAW) avoids added chlorine DBPs via short-lived ONOOH (pKₐ ≈ 6.8, t½ ≈ 0.55 s @ 25°C), but lacks blanket FDA, FSIS 7120.1, USDA NOP, or EU 2015/2283 authorization.',
    table: [
      { aspect: 'U.S. Regulatory Status', item1Value: 'Emerging — NO blanket FDA/FSIS 7120.1/NOP approval', item2Value: 'O₃: 21 CFR § 173.368 & 7120.1 | PAA: § 173.315 (≤ 80 ppm produce)' },
      { aspect: 'EU Authorization', item1Value: 'Requires Novel Food review (Reg. (EU) 2015/2283)', item2Value: 'Established processing-aid / biocidal pathways per matrix' },
      { aspect: 'Active Chemistry', item1Value: 'Acidified ONOOH/ONOO⁻ (pKₐ ≈ 6.8, k ≈ 1.25 s⁻¹), H₂O₂, NO₂⁻', item2Value: 'O₃ / •OH oxidation or peroxy/acetic acid radicals' },
      { aspect: 'Produce Log Reduction', item1Value: '1.0–3.5 log in pilot washes (matrix-dependent)', item2Value: 'O₃: 1.5–4.5 log | PAA: 2.5–4.8 log (organic-load stable)' },
      { aspect: 'Residues & DBPs', item1Value: 'Dissolved NO₂⁻/NO₃⁻ (zero added hypochlorite/THMs)', item2Value: 'O₃ → O₂ (watch Br⁻ → bromate) | PAA → acetic acid + H₂O₂' },
      { aspect: 'Half-Life / Persistence', item1Value: 'ONOOH t½ ≈ 0.55 s at 25°C; needs close point-of-use', item2Value: 'O₃ decays within minutes; PAA persists stably in flumes' },
    ],
    item1Pros: [
      'Generates reactive oxygen and nitrogen species from air, electricity, and water without storing bulk chlorine chemicals',
      'Eliminates added sodium hypochlorite, avoiding chlorinated trihalomethane (THM) and chlorate/perchlorate DBPs',
      'Strong activity in clean pilot CIP loops (4–6+ log) when paired with pH and ORP monitoring',
    ],
    item2Pros: [
      'Direct legal clarity under FDA 21 CFR § 173.368 / FSIS 7120.1 (ozone) and § 173.315 ≤ 80 ppm produce cap (PAA)',
      'PAA maintains 2.5–4.8 log efficacy in dirty flumes rich in leaf soil and organic matter',
      'Aqueous ozone leaves zero nitrate/nitrite ions and breaks down cleanly back to oxygen',
    ],
    useCases: [
      'Commercial regulated produce flumes needing immediate audit readiness: aqueous ozone (§ 173.368) or PAA capped at ≤ 80 ppm (§ 173.315).',
      'Poultry/meat antimicrobial interventions: explicitly listed FSIS Directive 7120.1 chemistries or separate FDA FCN-backed PAA doses—never unapproved generic PAW.',
      'R&D and pilot non-chlorine produce trials: PAW skids with ONOOH/pH telemetry, NO₂⁻/NO₃⁻ residue tracking, and case-by-case agency/organic certifier review.',
    ],
    safetyNotes: [
      'Generic PAW does NOT hold blanket FDA, USDA FSIS Directive 7120.1, USDA NOP (7 CFR Part 205), or EU Novel Food (Reg. 2015/2283) clearance—verify written approval before commercial sales.',
      'FDA 21 CFR § 173.315 caps peroxyacetic acid at ≤ 80 ppm for fruit and vegetable wash water; higher meat/poultry applications require separate FDA Food Contact Notifications (FCNs).',
      'Acidified PAW relies on transient peroxynitrous acid (ONOOH ⇌ ONOO⁻ + H⁺, pKₐ ≈ 6.8; k ≈ 1.25 s⁻¹, t½ ≈ 0.55 s at 25°C) plus longer-lived H₂O₂/NO₂⁻; treat theoretical kill curves as screening estimates only.',
      'Monitor PAW nitrate/nitrite carryover on leafy greens and check water chloride (< 50 ppm Cl⁻) to prevent pitting of AISI 316L equipment below pH 2.5.',
    ],
    faqs: [
      { question: 'Does plasma-activated water (PAW) have blanket USDA FSIS 7120.1 or organic approval?', answer: 'No. Unlike aqueous/gaseous ozone (21 CFR § 173.368 and FSIS 7120.1), generic PAW requires case-by-case FDA GRAS/FCN, FSIS 7120.1 listing, USDA NOP certifier approval, or EU 2015/2283 Novel Food evaluation.' },
      { question: 'What is the actual FDA 21 CFR § 173.315 limit for PAA produce wash water?', answer: 'FDA 21 CFR § 173.315 caps peroxyacetic acid (PAA) at ≤ 80 ppm for washing fruits and vegetables. Higher poultry or meat limits rely on separate FDA Food Contact Notifications (FCNs).' },
      { question: 'How fast does peroxynitrous acid (ONOOH) decay in PAW at 25°C?', answer: 'With pKₐ ≈ 6.8, protonated ONOOH decays by first-order kinetics at k ≈ 1.25 s⁻¹, giving a half-life of roughly 0.55 seconds at 25°C—requiring rapid point-of-use contact.' },
    ],
    relatedComparisons: ['venturi-cavitation-vs-bubbling-column-paw-reactor', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation', 'cold-plasma-vs-uv-c-thermal-sanitation'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-cold-gaseous-ozone-modeler/'],
    technicalSpecs: compareSpecs['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash'],
  },
  {
    slug: 'venturi-cavitation-vs-bubbling-column-paw-reactor',
    category: 'appliance-safety',
    item1: 'Sanitary 316L Venturi Hydrodynamic Cavitation Ejector',
    item2: 'Conventional Millimeter Bubbling Sparger Column',
    winner: 'item1',
    verdict: 'Sanitary AISI 316L venturi hydrodynamic cavitation decisively outperforms conventional bubbling columns for plasma-activated water generation. Shearing air-plasma gas into 20–50 µm micro-bubbles pushes Henry’s law transfer to ~85–95%—minimizing fugitive ozone and NO₂ off-gas compared with millimeter sparger bubbles (< 18–25% transfer) that escape before reactive species dissolve.',
    table: [
      { aspect: 'Gas-Liquid Transfer Efficiency', item1Value: '~85–95% Henry’s law transfer', item2Value: '< 18–25% transfer (rapid gas escape)' },
      { aspect: 'Bubble Diameter', item1Value: '20–50 µm sheared micro-bubbles', item2Value: '1–5 mm buoyant sparger bubbles' },
      { aspect: 'Reactor Geometry', item1Value: 'AISI 316L dual-throat (4.2 mm, 4:1 ratio)', item2Value: 'Atmospheric tank + perforated diffuser' },
      { aspect: 'Fugitive O₃ / NO₂ Load', item1Value: 'Lower — captured inside closed loop', item2Value: 'High — significant unabsorbed gas slip' },
      { aspect: 'Off-Gas Destruction Target', item1Value: 'Heated MnO₂/CuO (Carulite 200), 99.98%', item2Value: 'Needs oversized exhaust & scrubber bed' },
      { aspect: 'Cleanability & CIP Alignment', item1Value: '3-A 63-04 / 74-07 inline sanitary fittings', item2Value: 'Dead-leg tank crevices; harder CIP' },
    ],
    item1Pros: [
      'Generates 20–50 µm micro-bubbles that dramatically boost dissolution of low-solubility O₃ (0.013 mol/L·bar) and •NO (0.0019 mol/L·bar)',
      'Slashes specific energy waste (SEI) and keeps short-lived RONS concentrated right before the contact nozzle',
      'Compact closed-loop AISI 316L piping simplifies sanitary CIP and reduces exhaust O₃/NO₂ slip',
    ],
    item2Pros: [
      'Lower upfront pump pressure requirement and simpler benchtop setup for basic academic screening',
      'Easier visual bubble observation in open optical research cells when equipped with laboratory fume hoods',
    ],
    useCases: [
      'Continuous pilot or industrial PAW skids (500–1,800 L/h): dual-throat sanitary AISI 316L venturi cavitation with heated Carulite 200 off-gas scrubber.',
      'High-ORP surface CIP loops requiring rapid RONS delivery before ONOOH decays (t½ ≈ 0.55 s).',
      'Small benchtop optical diagnostics: only inside certified fume hoods with ambient O₃/NO₂ alarms and IEC 61010-1 electrical safety.',
    ],
    safetyNotes: [
      'OSHA caps workplace O₃ at 0.10 ppm 8-hr TWA (NIOSH 0.10 ppm Ceiling / 5 ppm IDLH) and NO₂ at 5 ppm Ceiling (NIOSH 1.0 ppm STEL)—interlock gas detectors to high-voltage relays.',
      'Always route reactor headspace through a heated MnO₂/CuO (Carulite 200) catalytic destructor (99.98% efficiency) rather than venting unabsorbed gas into occupied rooms.',
      'Verify chloride levels (< 50 ppm Cl⁻) when circulating acidified PAW (< pH 2.5) through AISI 316L venturi throats to avoid pitting corrosion and metal release.',
      'Prevent cavitation erosion downstream by sizing back-pressure valves cleanly and auditing gaskets/passivation during scheduled CIP cycles.',
    ],
    faqs: [
      { question: 'Why is a venturi cavitation ejector ~3.5× to 5× more efficient than a bubbling column?', answer: 'Dropping static pressure below vapor pressure shears gas into 20–50 µm micro-bubbles, boosting interfacial area for ~85–95% Henry’s law transfer versus < 18–25% for millimeter bubbles.' },
      { question: 'What off-gas exposure limits apply to indoor PAW reactors?', answer: 'OSHA sets 0.10 ppm 8-hr TWA for ozone (NIOSH 0.10 ppm C / 5 ppm IDLH) and 5 ppm Ceiling for NO₂ (NIOSH 1.0 ppm STEL), requiring heated MnO₂/CuO catalytic destructors and HV interlocks.' },
      { question: 'Can acidified PAW corrode 316L stainless steel venturi piping?', answer: 'Yes if chloride exceeds ~50 ppm Cl⁻ at low pH (< 2.5). Monitor feed water salinity, maintain passivation, and rinse thoroughly after CIP cycles.' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'hopcalite-catalyst-vs-activated-carbon-ozone-destructor', 'lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-puvc-disinfection-modeler/'],
    technicalSpecs: compareSpecs['venturi-cavitation-vs-bubbling-column-paw-reactor'],
  },
  {
    slug: 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing',
    category: 'cooking-method',
    item1: 'In-Situ Plasma-Generated Nitrite (PAW Curing Brine)',
    item2: 'Synthetic Sodium Nitrite (E250) & Cultured Celery Powder',
    winner: 'depends',
    verdict: 'Do not confuse "synthetic-additive-free" with "nitrite-free." High-nitrite PAW (120–250 mg/L NO₂⁻) synthesizes the same cured pink nitrosylmyoglobin (MbFe²⁺-NO) without mined sodium nitrite (E250) or vegetable-note celery powder, but it still delivers functional nitrite ions. Commercial meat processors must rely on authorized E250 or standardized celery powder until PAW obtains explicit FDA/FSIS petition clearance under 9 CFR § 424.21.',
    table: [
      { aspect: 'Functional Nitrite Ion', item1Value: 'YES — 120–250 mg/L in-situ plasma NO₂⁻', item2Value: 'YES — E250 salt or nitrate-reduced celery NO₂⁻' },
      { aspect: 'Honest Label Category', item1Value: 'Synthetic-additive-free (NOT nitrite-free)', item2Value: 'Cured (E250) or "No nitrates/nitrites added except…"' },
      { aspect: 'USDA FSIS 9 CFR § 424.21', item1Value: 'Subject to 156/120 ppm caps + NEW petition needed', item2Value: 'Established compliance & standardized dosing' },
      { aspect: 'C. botulinum Protection', item1Value: 'Requires full challenge validation per recipe', item2Value: 'Well-established with ascorbate/erythorbate' },
      { aspect: 'Sensory & Color Profile', item1Value: 'Clean cured pink hue; zero celery aroma', item2Value: 'E250: neutral | Celery: mild vegetable notes' },
      { aspect: 'Nitrosamine Risk', item1Value: 'Same NO₂⁻ + amine risk under high-heat frying', item2Value: 'Managed via 550 ppm ascorbate/erythorbate rules' },
    ],
    item1Pros: [
      'Generates functional nitrite on demand from air, water, and electricity without mined synthetic E250 salt shipments',
      'Eliminates grassy/vegetal flavor carryover sometimes noted with cultured celery or Swiss chard powder',
      'Allows tunable NO₂⁻ concentration for research on precision curing stoichiometry',
    ],
    item2Pros: [
      'Immediate, fully authorized compliance under USDA FSIS 9 CFR § 424.21 and EU additive rules (E250)',
      'Decades of peer-reviewed Clostridium botulinum inhibition data and standardized residual nitrite testing',
      'Zero high-voltage plasma reactor CapEx or NO₂/O₃ off-gas scrubbing infrastructure required',
    ],
    useCases: [
      'Commercial frankfurters, cooked sausage (156 ppm max), and pumped bacon (120 ppm max): authorized E250 or standardized cultured celery powder with ascorbate.',
      'Alternative-curing R&D: gliding-arc PAW nitrite reactors paired with lot-verified ion chromatography and formal FDA/FSIS petition prep.',
      'Home consumers reading labels: remember both "uncured" celery-cured meats and plasma-cured meats still contain functional nitrite.',
    ],
    safetyNotes: [
      'Calling PAW-cured meat "nitrite-free" is scientifically and legally inaccurate—plasma-fixed NO₂⁻ (120–250 mg/L) reacts identically with myoglobin and amines.',
      'USDA FSIS 9 CFR § 424.21 ingoing ceilings (156 ppm cooked sausage, 120 ppm pumped bacon) and C. botulinum outgrowth validation remain essential.',
      'High-heat pan frying of cured bacon promotes N-nitrosamine formation regardless of whether NO₂⁻ came from E250, celery powder, or air plasma.',
      'Generic PAW has NO blanket FSIS 7120.1 or FDA approval for meat curing; verify case-by-case authorization prior to interstate commerce.',
    ],
    faqs: [
      { question: 'Is meat cured with plasma-activated water truly nitrite-free?', answer: 'No. Air-PAW curing brine supplies 120–250 mg/L of dissolved nitrite (NO₂⁻). It is synthetic-additive-free, not nitrite-free, and carries the same nitrosamine and regulatory considerations.' },
      { question: 'What USDA FSIS limits apply to ingoing nitrite in cured meats?', answer: 'Under 9 CFR § 424.21, standard ingoing sodium nitrite limits include 156 ppm for cooked comminuted sausage and 120 ppm for pumped bacon, alongside Clostridium botulinum validation rules.' },
      { question: 'Why might processors study PAW instead of cultured celery powder?', answer: 'PAW avoids vegetable flavor carryover and agricultural variability, though commercial adoption awaits case-by-case FDA/FSIS approval and strict dosing control.' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'venturi-cavitation-vs-bubbling-column-paw-reactor', 'pressure-canner-vs-boiling-water-bath-canning', 'refrigerated-map-pasta-cold-chain-vs-temperature-abuse'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-retort-autoclave-botulinum-modeler/'],
    technicalSpecs: compareSpecs['in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing'],
  },
  {
    slug: 'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula',
    category: 'container-material',
    item1: 'Borosilicate Glass (Type 3.3) & 304 Stainless Steel',
    item2: 'Filled Polymers & Polyamides (EU Reg. 2026/2412)',
    winner: 'item1',
    verdict: 'For hot infant formula, expressed human milk, and acidic baby purees, Type 3.3 borosilicate glass and 18/8 (304) stainless steel are the clear safety winners. Commission Regulation (EU) 2026/2412 (in force Nov 18, 2026) added four industrial plastics entries to Annex I of Reg. (EU) No 10/2011—and explicitly BANNED two (FCM 1087 uncoated nano-CaCO₃ and FCM 1090 NMDA/MODA polyamides) from infant formula contact, underscoring why inert glass and steel remain the gold standard.',
    table: [
      { aspect: 'Infant Formula Clearance', item1Value: 'Safe — zero polymer/nano-filler restrictions', item2Value: 'FCM 1087 & 1090 EXPLICITLY BANNED for formula' },
      { aspect: 'Human Milk Contact', item1Value: 'Inert — zero oligomer or monomer leaching', item2Value: 'FCM 1090 NMDA/MODA banned for human milk' },
      { aspect: 'Acidic Food OML Risk (10 mg/dm²)', item1Value: 'Virtually zero organic migration', item2Value: 'FCM 1087 Note 32 flags acidic OML exceedance' },
      { aspect: 'Thermal Limit for Daily Use', item1Value: 'Glass: ΔT ~150°C | 304 steel: > 500°C', item2Value: 'FCM 1088 PLA esters: ≤ 40°C / 10 days max' },
      { aspect: 'Oligomer / SML Controls', item1Value: 'No organic plasticizers or co-monomers', item2Value: 'FCM 1088/1090 SML 0.05 mg/kg; < 1,000 Da ≤ 5 mg/kg' },
      { aspect: 'Drop & Portability', item1Value: 'Glass can shatter (use sleeve) | Steel unbreakable', item2Value: 'Lightweight and shatter-resistant' },
    ],
    item1Pros: [
      'Zero nano-precipitated fillers, PLA ester plasticizers, or polyamide oligomers migrating into warm fatty infant milk',
      'Withstands boiling-water sterilization and dishwashers without scratching, clouding, or shedding microplastics',
      'Unaffected by acidic fruit purees (zero Note 32 overall migration risk) and odors',
    ],
    item2Pros: [
      'Reg. (EU) 2026/2412 authorizes industrial parts (e.g., FCM 1086 non-nano carbon fibres in PEEK ≤ 40% w/w) for high-strength machinery',
      'Lightweight and shatterproof for cold non-infant dry/fresh foods within exact temperature caps',
    ],
    useCases: [
      'Hot infant formula prep (70°C water mixing) and expressed breast milk warming: ISO 3585 Type 3.3 borosilicate glass (with silicone sleeve) or 304 stainless steel.',
      'Acidic baby purees (berry, citrus, tomato): glass or 304 stainless—avoid filled polymers flagged by Note 32.',
      'Daycare / travel bottles: solid 304 stainless steel (zero microplastics) or certified medical-grade PPSU with platinum-cured silicone nipples.',
    ],
    safetyNotes: [
      'Commission Regulation (EU) 2026/2412 (adopted Oct 28, published Oct 29, in force Nov 18, 2026) updates Reg. (EU) No 10/2011 Annex I with FCM 1086 (PEEK carbon fibres > 100 nm, ≤ 40% w/w), 1087 (uncoated nano-CaCO₃), 1088 (PLA esters, ≤ 15% w/w, ≤ 40°C/10 d), and 1090 (NMDA/MODA polyamides).',
      'Both FCM 1087 (nano-CaCO₃, Note 32 acidic OML warning) and FCM 1090 (NMDA/MODA, SML 0.05 mg/kg, oligomers < 1,000 Da ≤ 5 mg/kg) are explicitly prohibited from infant formula contact (and FCM 1090 from human milk).',
      'Retail packaging rarely lists FCM entry numbers—choose inert glass or 304 stainless rather than guessing resin additives, and note Reg. (EU) 2026/2376 separately tightens recycled-plastic Type P / Type C DoCs.',
      'Inspect glass bottles for chips or rim cracks before every feeding; pair with FDA 21 CFR § 177.2600 platinum-cured silicone nipples.',
    ],
    faqs: [
      { question: 'Which substances in EU Regulation 2026/2412 are banned from infant formula contact?', answer: 'FCM No. 1087 (uncoated nano-precipitated CaCO₃) is banned from infant formula, and FCM No. 1090 (NMDA/MODA polyamide co-monomers) is banned from both infant formula and human milk.' },
      { question: 'When did Commission Regulation (EU) 2026/2412 enter into force?', answer: 'It was adopted on October 28, 2026, published October 29, 2026, and entered into force on November 18, 2026, amending Annex I of Regulation (EU) No 10/2011.' },
      { question: 'Can PLA cups containing FCM 1088 esters hold hot liquids?', answer: 'No. FCM 1088 (starch-free PLA ester plasticizer, ≤ 15% w/w, SML 0.05 mg/kg) is limited to ≤ 40°C for up to 10 days with water, fresh/chilled produce, or vinegar (Note 33 warns outside simulant B).' },
    ],
    relatedComparisons: ['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle', 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle', 'borosilicate-glass-vs-glazed-ceramic-baking-dish', 'tempered-glass-porcelain-vs-melamine-serving-tray'],
    relatedItems: ['/tools/baby-bottle-safety-checker/', '/tools/kitchen-plastic-leaching-checker/'],
    technicalSpecs: compareSpecs['borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula'],
  },
  {
    slug: '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150',
    category: 'container-material',
    item1: '18/8 (304) Stainless Steel & Solid Hardwood Ladle',
    item2: 'Dark Nylon (PA66) Soup Ladle (RASFF #2026.8150)',
    winner: 'item1',
    verdict: '18/8 (304) stainless steel and one-piece unfinished hardwood clearly beat dark nylon (PA66) ladles for boiling soups, curries, and acidic stews. EU RASFF Alert #2026.8150 (Sep 15, 2026, Malta via Italy, China origin) flagged primary aromatic amine (PAA) migration in a kitchen ladle that had already reached retail shelves—reinforcing why inert metal and wood remain the safest daily ladle choices.',
    table: [
      { aspect: 'PAA / Amine Migration Risk', item1Value: 'ZERO — no polyamide monomers or azo dyes', item2Value: 'Active alert: EU RASFF #2026.8150 (PAA)' },
      { aspect: 'Reg. (EU) 2020/1245 Threshold', item1Value: 'Exempt (non-polymeric, inert steel/wood)', item2Value: 'Restricted PAAs: LOD 0.002 mg/kg | Other ≤ 0.01 mg/kg' },
      { aspect: 'EU Border Oversight', item1Value: 'Standard steel / wood contact safety rules', item2Value: 'Reg. (EU) No 284/2011 mandatory lab docs (CN/HK)' },
      { aspect: 'Boiling Broth / Rim Heat Limit', item1Value: '304 steel > 500°C | Hardwood handles simmering', item2Value: 'Softens/melts on hot rims (> 200–250°C)' },
      { aspect: 'Nonstick Pan Safety', item1Value: 'Hardwood gentle; reserve steel for metal pots', item2Value: 'Gentle only while unmelted and unscratched' },
      { aspect: 'Related Alert Context', item1Value: 'Non-porous stainless resists odor & stains', item2Value: 'Matches #2026.9386 spatula PAA pattern' },
    ],
    item1Pros: [
      'Completely eliminates primary aromatic amine (PAA) leaching into hot soups, broths, oil, and tomato sauce',
      '304 (18/8) stainless steel handles boiling pots, dishwashers, and decades of daily service with zero warping',
      'Single-piece unfinished hardwood (maple, beech, olive wood) protects nonstick interiors without black plastic flakes',
    ],
    item2Pros: [
      'Lightweight and inexpensive for serving cool punch or chilled salads',
      'Will not scratch PTFE pans if kept away from hot rims (though verified platinum silicone is a safer upgrade)',
    ],
    useCases: [
      'Boiling stockpots, ramen broths, acidic tomato sauces, and stainless/cast-iron cookware: 18/8 (304) stainless steel ladle.',
      'Nonstick soup pots: one-piece unfinished hardwood ladle or verified BfR Rec. XV / FDA 21 CFR § 177.2600 platinum-cured silicone.',
      'Pantry & ingredient safety check: pair utensil upgrades with origin checks on cadmium-prone fungi (e.g., EU RASFF #2026.10341 Nov 20, 2026 Croatia border rejection of Chinese fresh truffles).',
    ],
    safetyNotes: [
      'EU RASFF #2026.8150 (Sep 15, 2026, alert notification by Malta via Italy, China origin): flagged PAA migration in a kitchen ladle that reached EU markets—requiring rapid withdrawal checks.',
      'Commission Regulation (EU) 2020/1245 mandates zero detectable migration (LOD 0.002 mg/kg) for REACH Annex XVII Entry 43 Appendix 8 PAAs and ≤ 0.01 mg/kg sum for other PAAs; Reg. (EU) No 284/2011 enforces strict China/HK polyamide border documentation.',
      'Do not leave nylon ladles resting on scorching pan rims or steeping in simmering acidic soups; discard melted, pitted, flaking, or foul-smelling black nylon utensils immediately.',
      'Distinct from #2026.8150 alerts, border rejections such as EU RASFF #2026.10341 (Nov 20, 2026, Croatia, Chinese fresh truffles for cadmium) stop contaminated consignments at entry—still, diversify mushroom/truffle sources since soil cadmium cannot be washed or cooked away.',
    ],
    faqs: [
      { question: 'What did EU RASFF Alert #2026.8150 report?', answer: 'On September 15, 2026, Malta issued an alert notification (imported via Italy, China origin) for primary aromatic amine (PAA) migration from a kitchen ladle requiring member-state follow-up.' },
      { question: 'How does EU RASFF #2026.8150 differ from border rejection #2026.10341?', answer: 'An alert notification (#2026.8150, ladle PAAs) signals a product already on EU markets, whereas a border rejection (#2026.10341, Nov 20, 2026, Croatia, cadmium in Chinese fresh truffles) blocks entry at the border.' },
      { question: 'What ladle should replace an older black nylon ladle for hot soup?', answer: 'Use 18/8 (304) stainless steel for metal pots, or one-piece solid hardwood / certified platinum-cured silicone (BfR Rec. XV or FDA 21 CFR § 177.2600) for nonstick cookware.' },
    ],
    relatedComparisons: ['stainless-steel-vs-nylon-cooking-ladle', '304-stainless-wood-vs-black-nylon-pa66-spatula', 'solid-hardwood-utensils-vs-black-nylon-utensils-paa', 'nylon-slotted-turner-vs-stainless-steel-turner'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150'],
  },
];

const esComparisons = [
  {
    slug: 'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash',
    category: 'cooking-method',
    item1: 'Agua Activada por Plasma Frío (PAW, RONS emergente)',
    item2: 'Ozono Acuoso (§ 173.368) y PAA (≤ 80 ppm § 173.315)',
    winner: 'depends',
    verdict: 'Elija según la situación normativa y la carga orgánica. El ozono acuoso (FDA 21 CFR § 173.368 y USDA FSIS 7120.1) y el ácido peroxiacético (PAA, tope ≤ 80 ppm para frutas y verduras en 21 CFR § 173.315) tienen cumplimiento inmediato. El agua activada por plasma (PAW) evita añadir hipoclorito gracias al ácido peroxinitroso (ONOOH, pKₐ ≈ 6,8, t½ ≈ 0,55 s a 25 °C), pero carece de aprobación general de FDA, FSIS 7120.1, USDA NOP o UE 2015/2283.',
    table: [
      { aspect: 'Estatus normativo EE. UU.', item1Value: 'Emergente: SIN aprobación general FDA/FSIS 7120.1/NOP', item2Value: 'O₃: § 173.368 y 7120.1 | PAA: § 173.315 (≤ 80 ppm)' },
      { aspect: 'Autorización en la UE', item1Value: 'Requiere evaluación Nuevo Alimento (Reg. 2015/2283)', item2Value: 'Rutas consolidadas de coadyuvante/biocida' },
      { aspect: 'Química activa', item1Value: 'ONOOH/ONOO⁻ (pKₐ ≈ 6,8, k ≈ 1,25 s⁻¹), H₂O₂, NO₂⁻', item2Value: 'Oxidación por O₃/•OH o radicales de PAA' },
      { aspect: 'Reducción en vegetales', item1Value: '1,0–3,5 log en pruebas piloto (según matriz)', item2Value: 'O₃: 1,5–4,5 log | PAA: 2,5–4,8 log' },
      { aspect: 'Residuos y subproductos', item1Value: 'NO₂⁻/NO₃⁻ disueltos (sin THM clorados añadidos)', item2Value: 'O₃ → O₂ (vigilar Br⁻) | PAA → ác. acético + H₂O₂' },
      { aspect: 'Vida media', item1Value: 'ONOOH t½ ≈ 0,55 s a 25 °C; uso inmediato', item2Value: 'O₃ dura minutos; PAA estable en canales' },
    ],
    item1Pros: [
      'Genera especies reactivas de oxígeno y nitrógeno con aire, agua y electricidad sin almacenar cloro',
      'Evita añadir hipoclorito sódico, reduciendo subproductos clorados (THM, clorato y perclorato)',
      'Buen desempeño en circuitos piloto limpios CIP (4–6+ log) con control de pH y ORP',
    ],
    item2Pros: [
      'Cobertura legal directa con ozono (§ 173.368 / FSIS 7120.1) y PAA (≤ 80 ppm en frutas y verduras § 173.315)',
      'El PAA conserva 2,5–4,8 log en agua de lavado con alta carga orgánica',
      'El ozono acuoso no aporta nitratos ni nitritos y se descompone en oxígeno',
    ],
    useCases: [
      'Líneas comerciales de lavado con auditoría inmediata: ozono acuoso (§ 173.368) o PAA ≤ 80 ppm (§ 173.315).',
      'Intervenciones en carne y aves: químicos listados en FSIS 7120.1 o FCN específicos de FDA, nunca PAW sin permiso.',
      'Ensayos piloto sin cloro: PAW con telemetría de pH/ORP, control de NO₂⁻/NO₃⁻ y revisión caso por caso.',
    ],
    safetyNotes: [
      'El PAW genérico NO posee aprobación general de FDA, USDA FSIS 7120.1, USDA NOP (7 CFR Parte 205) ni UE 2015/2283.',
      'FDA 21 CFR § 173.315 limita el PAA a ≤ 80 ppm para frutas y hortalizas; dosis mayores en carne/aves dependen de notificaciones FCN independientes.',
      'El ONOOH (pKₐ ≈ 6,8) decae rápidamente (k ≈ 1,25 s⁻¹, t½ ≈ 0,55 s a 25 °C); los modelos teóricos no sustituyen ensayos microbiológicos reales.',
      'Controle nitratos/nitritos residuales y mantenga cloruros < 50 ppm Cl⁻ para proteger el acero 316L a pH < 2,5.',
    ],
    faqs: [
      { question: '¿Tiene el agua PAW aprobación general USDA FSIS 7120.1 u orgánica?', answer: 'No. A diferencia del ozono (21 CFR § 173.368 y FSIS 7120.1), el PAW exige evaluación caso por caso FDA GRAS/FCN, FSIS 7120.1, NOP o Nuevo Alimento UE 2015/2283.' },
      { question: '¿Cuál es el límite legal de PAA para lavar frutas y verduras en 21 CFR § 173.315?', answer: 'El tope es ≤ 80 ppm de ácido peroxiacético (PAA). Niveles mayores en aves o carne requieren FCN separadas de la FDA.' },
      { question: '¿Cuál es la vida media del ácido peroxinitroso (ONOOH) a 25 °C?', answer: 'Con pKₐ ≈ 6,8 y k ≈ 1,25 s⁻¹, su vida media es de aproximadamente 0,55 segundos a 25 °C, exigiendo contacto inmediato en el punto de uso.' },
    ],
    relatedComparisons: ['venturi-cavitation-vs-bubbling-column-paw-reactor', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation', 'cold-plasma-vs-uv-c-thermal-sanitation'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-cold-gaseous-ozone-modeler/'],
    technicalSpecs: compareSpecs['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash'],
  },
  {
    slug: 'venturi-cavitation-vs-bubbling-column-paw-reactor',
    category: 'appliance-safety',
    item1: 'Eyector de Cavitación Hidrodinámica Venturi (316L)',
    item2: 'Columna Convencional de Burbujeo Milimétrico',
    winner: 'item1',
    verdict: 'La cavitación hidrodinámica venturi en acero AISI 316L supera ampliamente a las columnas de burbujeo en sistemas PAW. Al cizallar el gas en microburbujas de 20–50 µm alcanza ~85–95% de transferencia de Henry y reduce la fuga de O₃ y NO₂ frente a burbujas milimétricas (< 18–25%).',
    table: [
      { aspect: 'Eficiencia de transferencia', item1Value: '~85–95% (ley de Henry)', item2Value: '< 18–25% (escape rápido de gas)' },
      { aspect: 'Diámetro de burbuja', item1Value: '20–50 µm (microburbujas)', item2Value: '1–5 mm (difusor perforado)' },
      { aspect: 'Geometría sanitaria', item1Value: 'Doble garganta 316L (4,2 mm, 4:1)', item2Value: 'Tanque atmosférico con difusor' },
      { aspect: 'Carga fugitiva O₃ / NO₂', item1Value: 'Menor en lazo cerrado', item2Value: 'Alta fuga de gas no absorbido' },
      { aspect: 'Destructor de gases', item1Value: 'MnO₂/CuO calentado (Carulite 200, 99,98%)', item2Value: 'Requiere extracción sobredimensionada' },
      { aspect: 'Limpieza CIP', item1Value: 'Compatible con racores 3-A 63-04 / 74-07', item2Value: 'Zonas muertas más difíciles de higienizar' },
    ],
    item1Pros: [
      'Multiplica la disolución de O₃ (0,013 mol/L·bar) y •NO (0,0019 mol/L·bar) con microburbujas de 20–50 µm',
      'Reduce el desperdicio energético (SEI) y entrega especies reactivas justo antes de la boquilla',
      'El diseño cerrado en AISI 316L facilita la limpieza CIP y limita fugas de ozono/NO₂',
    ],
    item2Pros: [
      'Menor presión de bombeo inicial en ensayos académicos básicos',
      'Permite observar burbujas fácilmente dentro de vitrinas de gases de laboratorio',
    ],
    useCases: [
      'Skids piloto o continuos de PAW (500–1.800 L/h): venturi sanitario 316L con catalizador Carulite 200 calentado.',
      'Circuitos CIP de alto ORP que exigen contacto antes del decaimiento del ONOOH (t½ ≈ 0,55 s).',
      'Diagnóstico óptico de banco: solo bajo campana extractora con alarmas de O₃/NO₂ y seguridad IEC 61010-1.',
    ],
    safetyNotes: [
      'OSHA fija O₃ en 0,10 ppm TWA 8 h (NIOSH 0,10 ppm C / 5 ppm IDLH) y NO₂ en 5 ppm Techo (NIOSH 1,0 ppm STEL): enclave los sensores al relé de alta tensión.',
      'Dirija todo el gas de escape a un destructor catalítico MnO₂/CuO (Carulite 200) calentado (99,98% de eficiencia).',
      'Vigile cloruros < 50 ppm Cl⁻ con PAW ácido (< pH 2,5) para evitar picaduras en acero 316L.',
      'Inspeccione válvulas de contrapresión y juntas durante cada ciclo CIP para prevenir erosión por cavitación.',
    ],
    faqs: [
      { question: '¿Por qué el venturi es mucho más eficiente que una columna de burbujeo?', answer: 'Al reducir la presión estática, cizalla el gas en microburbujas de 20–50 µm (~85–95% de transferencia) frente a < 18–25% en burbujas milimétricas.' },
      { question: '¿Qué límites laborales de O₃ y NO₂ aplican en salas con reactores PAW?', answer: 'OSHA limita O₃ a 0,10 ppm TWA 8 h (NIOSH 5 ppm IDLH) y NO₂ a 5 ppm Techo (NIOSH 1,0 ppm STEL).' },
      { question: '¿Puede el PAW ácido corroer el acero inoxidable 316L?', answer: 'Sí si el agua tiene > 50 ppm Cl⁻ a pH < 2,5. Controle cloruros, pasivación y enjuague final tras el CIP.' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'hopcalite-catalyst-vs-activated-carbon-ozone-destructor', 'lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-puvc-disinfection-modeler/'],
    technicalSpecs: compareSpecs['venturi-cavitation-vs-bubbling-column-paw-reactor'],
  },
  {
    slug: 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing',
    category: 'cooking-method',
    item1: 'Nitrito In-Situ Generado por Plasma (Salmuera PAW)',
    item2: 'Nitrito Sódico Sintético (E250) y Apio Cultivado',
    winner: 'depends',
    verdict: 'No confunda «libre de aditivos sintéticos» con «sin nitritos». El PAW rico en nitritos (120–250 mg/L NO₂⁻) genera nitrosilmioglobina (MbFe²⁺-NO) igual que el E250 o el polvo de apio, pero sigue aportando iones nitrito funcionales. La producción comercial debe usar E250 o apio estandarizado hasta que el PAW obtenga petición FDA/FSIS bajo 9 CFR § 424.21.',
    table: [
      { aspect: 'Ión nitrito funcional', item1Value: 'SÍ: 120–250 mg/L NO₂⁻ in situ', item2Value: 'SÍ: sal E250 o apio reducido a NO₂⁻' },
      { aspect: 'Etiquetado honesto', item1Value: 'Sin aditivos sintéticos (NO «sin nitritos»)', item2Value: 'Curado (E250) o «sin nitritos añadidos salvo…»' },
      { aspect: 'Límite USDA 9 CFR § 424.21', item1Value: '156/120 ppm + nueva petición requerida', item2Value: 'Cumplimiento y dosificación establecidos' },
      { aspect: 'Control de C. botulinum', item1Value: 'Exige validación por receta', item2Value: 'Respaldado con ascorbato/eritorbato' },
      { aspect: 'Color y sabor', item1Value: 'Rosa curado limpio sin notas de apio', item2Value: 'E250 neutro | Apio con nota vegetal' },
      { aspect: 'Riesgo de nitrosaminas', item1Value: 'Mismo riesgo NO₂⁻ + aminas al freír', item2Value: 'Controlado con ascorbato/eritorbato' },
    ],
    item1Pros: [
      'Genera nitrito a demanda con aire, agua y electricidad sin almacenar sales E250',
      'Evita el aroma vegetal asociado al polvo de apio o acelga',
      'Permite investigar estequiometría de curado de alta precisión',
    ],
    item2Pros: [
      'Cumplimiento legal inmediato bajo USDA FSIS 9 CFR § 424.21 y normativa UE (E250)',
      'Décadas de datos frente a esporas de Clostridium botulinum y pruebas analíticas estándar',
      'Sin inversión en reactores de plasma de alto voltaje ni depuradores de O₃/NO₂',
    ],
    useCases: [
      'Salchichas cocidas (156 ppm máx.) y tocino inyectado (120 ppm máx.): E250 autorizado o apio estandarizado con ascorbato.',
      'I+D en curado alternativo: reactores PAW con cromatografía iónica y preparación de peticiones FDA/FSIS.',
      'Consumidores: recuerde que tanto el curado con apio como el PAW aportan nitritos funcionales.',
    ],
    safetyNotes: [
      'Etiquetar carne curada con PAW como «libre de nitritos» es científicamente incorrecto (aporta 120–250 mg/L NO₂⁻).',
      'Siguen vigentes los límites 9 CFR § 424.21 (156 ppm salchicha cocida / 120 ppm tocino) y la validación frente a C. botulinum.',
      'Freír embutidos curados a alta temperatura favorece nitrosaminas independientemente del origen del nitrito.',
      'El PAW genérico no dispone de autorización general FSIS 7120.1 ni FDA para curado cárnico.',
    ],
    faqs: [
      { question: '¿La carne curada con agua PAW está realmente libre de nitritos?', answer: 'No. El PAW de curado suministra 120–250 mg/L de NO₂⁻ disuelto; es libre de aditivos sintéticos, no libre de nitritos.' },
      { question: '¿Qué topes fija USDA 9 CFR § 424.21?', answer: 'Entre otros, 156 ppm de nitrito sódico en salchichas cocidas y 120 ppm en tocino bombeado, más validación frente a C. botulinum.' },
      { question: '¿Por qué se estudia el PAW frente al polvo de apio?', answer: 'Para evitar notas vegetales y variabilidad agrícola, aunque su uso comercial exige autorización FDA/FSIS caso por caso.' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'venturi-cavitation-vs-bubbling-column-paw-reactor', 'pressure-canner-vs-boiling-water-bath-canning', 'refrigerated-map-pasta-cold-chain-vs-temperature-abuse'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-retort-autoclave-botulinum-modeler/'],
    technicalSpecs: compareSpecs['in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing'],
  },
  {
    slug: 'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula',
    category: 'container-material',
    item1: 'Vidrio Borosilicato (Tipo 3.3) y Acero Inoxidable 304',
    item2: 'Polímeros con Carga y Poliamidas (Reg. UE 2026/2412)',
    winner: 'item1',
    verdict: 'Para leche de fórmula caliente, leche materna y purés ácidos, el vidrio borosilicato Tipo 3.3 y el acero inoxidable 304 ganan claramente. El Reglamento (UE) 2026/2412 (en vigor el 18 nov 2026) añadió cuatro entradas al Anexo I del Reg. (UE) 10/2011 y PROHIBIÓ dos (FCM 1087 nano-CaCO₃ sin recubrimiento y FCM 1090 poliamidas NMDA/MODA) en fórmula infantil.',
    table: [
      { aspect: 'Apto para fórmula infantil', item1Value: 'Sí — sin restricciones de nanopartículas/oligómeros', item2Value: 'FCM 1087 y 1090 PROHIBIDOS para fórmula' },
      { aspect: 'Contacto con leche materna', item1Value: 'Inerte — cero migración orgánica', item2Value: 'FCM 1090 NMDA/MODA prohibido en leche materna' },
      { aspect: 'Riesgo OML ácido (10 mg/dm²)', item1Value: 'Migración orgánica prácticamente nula', item2Value: 'FCM 1087 Nota 32 alerta de exceso en ácidos' },
      { aspect: 'Límite térmico diario', item1Value: 'Vidrio ΔT ~150 °C | Acero 304 > 500 °C', item2Value: 'FCM 1088 ésteres PLA: ≤ 40 °C / 10 días máx.' },
      { aspect: 'SML y oligómeros', item1Value: 'Sin plastificantes ni comonómeros orgánicos', item2Value: 'SML 0,05 mg/kg; oligómeros < 1.000 Da ≤ 5 mg/kg' },
      { aspect: 'Impacto y peso', item1Value: 'Vidrio frágil (usar funda) | Acero irrompible', item2Value: 'Ligero y resistente a caídas' },
    ],
    item1Pros: [
      'Cero nanocargas, ésteres plastificantes de PLA ni oligómeros de poliamida en leche tibia grasa',
      'Soporta esterilización con agua hirviendo y lavavajillas sin rayarse ni liberar microplásticos',
      'Inerte frente a purés ácidos de frutas y tomate (sin riesgo Nota 32)',
    ],
    item2Pros: [
      'El Reg. (UE) 2026/2412 permite usos industriales (p. ej., FCM 1086 fibras de carbono en PEEK ≤ 40% p/p)',
      'Ligereza y resistencia para alimentos fríos no infantiles dentro de sus límites térmicos',
    ],
    useCases: [
      'Preparación de fórmula infantil caliente (70 °C) y leche materna: vidrio borosilicato Tipo 3.3 con funda o acero 304.',
      'Purés ácidos infantiles: vidrio o acero inoxidable 304 para evitar el riesgo OML de Nota 32.',
      'Guardería o viajes: biberones de acero 304 o PPSU certificado con tetinas de silicona platino.',
    ],
    safetyNotes: [
      'Reg. (UE) 2026/2412 (adoptado 28 oct, publicado 29 oct, en vigor 18 nov 2026) añade FCM 1086 (fibras carbono > 100 nm en PEEK ≤ 40%), 1087 (nano-CaCO₃), 1088 (ésteres PLA ≤ 15%, ≤ 40 °C/10 d) y 1090 (NMDA/MODA).',
      'FCM 1087 (Nota 32) y FCM 1090 (SML 0,05 mg/kg, oligómeros < 1.000 Da ≤ 5 mg/kg) están prohibidos para fórmula infantil (y 1090 también para leche materna).',
      'Las etiquetas minoristas rara vez listan números FCM; el Reg. (UE) 2026/2376 reforzó paralelamente la trazabilidad del plástico reciclado (DoC Tipo P/C).',
      'Revise el vidrio antes de cada toma para descartar grietas o astillamientos.',
    ],
    faqs: [
      { question: '¿Qué sustancias del Reg. (UE) 2026/2412 se prohíben en fórmula infantil?', answer: 'FCM 1087 (nano-CaCO₃ sin recubrimiento) está prohibido en fórmula infantil y FCM 1090 (NMDA/MODA) en fórmula infantil y leche materna.' },
      { question: '¿Cuándo entró en vigor el Reglamento (UE) 2026/2412?', answer: 'Adoptado el 28 de octubre de 2026, publicado el 29 y en vigor desde el 18 de noviembre de 2026.' },
      { question: '¿Sirven los vasos PLA con FCM 1088 para bebidas calientes?', answer: 'No. FCM 1088 (≤ 15% p/p, SML 0,05 mg/kg) se limita a ≤ 40 °C durante 10 días con agua, frutas/verduras frescas o vinagre (Nota 33).' },
    ],
    relatedComparisons: ['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle', 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle', 'borosilicate-glass-vs-glazed-ceramic-baking-dish', 'tempered-glass-porcelain-vs-melamine-serving-tray'],
    relatedItems: ['/tools/baby-bottle-safety-checker/', '/tools/kitchen-plastic-leaching-checker/'],
    technicalSpecs: compareSpecs['borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula'],
  },
  {
    slug: '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150',
    category: 'container-material',
    item1: 'Cucharón de Acero 304 (18/8) y Madera Maciza',
    item2: 'Cucharón de Nylon Oscuro PA66 (RASFF #2026.8150)',
    winner: 'item1',
    verdict: 'El acero inoxidable 304 (18/8) y la madera maciza de una sola pieza superan claramente al nylon oscuro (PA66) en sopas hirviendo y salsas ácidas. La alerta EU RASFF #2026.8150 (15 sep 2026, Malta vía Italia, origen China) detectó migración de aminas aromáticas primarias (PAA) en un cucharón que ya estaba en el mercado.',
    table: [
      { aspect: 'Riesgo de migración PAA', item1Value: 'CERO — sin monómeros ni tintes azoicos', item2Value: 'Alerta activa: EU RASFF #2026.8150 (PAA)' },
      { aspect: 'Límite Reg. (UE) 2020/1245', item1Value: 'Exento (acero/madera inertes)', item2Value: 'PAA restringidas: LOD 0,002 mg/kg | Otras ≤ 0,01 mg/kg' },
      { aspect: 'Control fronterizo UE', item1Value: 'Normas generales acero/madera', item2Value: 'Reg. (UE) 284/2011 obligatorio (CN/HK)' },
      { aspect: 'Calor / borde de olla', item1Value: 'Acero 304 > 500 °C | Madera soporta hervor', item2Value: 'Se ablanda/funde (> 200–250 °C)' },
      { aspect: 'Cuidado antiadherente', item1Value: 'Madera segura; acero para ollas metálicas', item2Value: 'Solo si está intacto y sin derretir' },
      { aspect: 'Patrón de alertas', item1Value: 'Sin olores ni manchas residuales', item2Value: 'Igual patrón que espátula #2026.9386' },
    ],
    item1Pros: [
      'Elimina totalmente la migración de PAA hacia caldos hirviendo, aceite y salsas de tomate',
      'El acero 304 soporta lavavajillas, fuego alto y décadas de uso sin deformarse',
      'La madera maciza sin barniz (arce, haya, olivo) protege antiadherentes sin desprender plástico',
    ],
    item2Pros: [
      'Ligero y económico para servir bebidas frías o ensaladas',
      'No raya PTFE en frío (aunque la silicona platino certificada es más segura)',
    ],
    useCases: [
      'Caldos hirviendo, sopas ácidas y ollas de acero/hierro fundido: cucharón de acero inoxidable 304.',
      'Ollas antiadherentes: madera maciza de una pieza o silicona platino certificada (BfR XV / FDA § 177.2600).',
      'Control de ingredientes: diversifique hongos/trufas frente al cadmio del suelo (p. ej., rechazo fronterizo RASFF #2026.10341, 20 nov 2026, Croacia, trufas frescas de China).',
    ],
    safetyNotes: [
      'EU RASFF #2026.8150 (15 sep 2026, alerta de Malta vía Italia, origen China): migración de PAA en cucharón de cocina ya comercializado.',
      'Reg. (UE) 2020/1245 exige no detección (LOD 0,002 mg/kg) para PAA restringidas y ≤ 0,01 mg/kg suma para las demás; Reg. 284/2011 exige certificados fronterizos CN/HK.',
      'Nunca deje cucharones de nylon apoyados en bordes calientes ni en guisos ácidos largos; deseche los que presenten mal olor, derretimiento o escamas.',
      'A diferencia de la alerta #2026.8150, un rechazo fronterizo como #2026.10341 (cadmio en trufas frescas chinas, Croacia, 20 nov 2026) detiene el lote en aduana.',
    ],
    faqs: [
      { question: '¿Qué notificó la alerta EU RASFF #2026.8150?', answer: 'El 15 de septiembre de 2026 Malta notificó migración de aminas aromáticas primarias (PAA) en un cucharón de cocina fabricado en China (vía Italia).' },
      { question: '¿En qué se diferencia #2026.8150 de #2026.10341?', answer: '#2026.8150 es una alerta por un cucharón ya en el mercado europeo, mientras #2026.10341 (20 nov 2026, Croacia) fue un rechazo en frontera de trufas frescas chinas por cadmio.' },
      { question: '¿Por qué material debo sustituir un cucharón de nylon negro?', answer: 'Use acero 304 (18/8) para ollas metálicas, o madera maciza / silicona platino certificada (BfR XV o FDA § 177.2600) para antiadherentes.' },
    ],
    relatedComparisons: ['stainless-steel-vs-nylon-cooking-ladle', '304-stainless-wood-vs-black-nylon-pa66-spatula', 'solid-hardwood-utensils-vs-black-nylon-utensils-paa', 'nylon-slotted-turner-vs-stainless-steel-turner'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150'],
  },
];

const ptComparisons = [
  {
    slug: 'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash',
    category: 'cooking-method',
    item1: 'Água Ativada por Plasma Frio (PAW, RONS emergente)',
    item2: 'Ozônio Aquoso (§ 173.368) e PAA (≤ 80 ppm § 173.315)',
    winner: 'depends',
    verdict: 'Escolha conforme o status regulatório e a carga orgânica. Ozônio aquoso (FDA 21 CFR § 173.368 e USDA FSIS 7120.1) e ácido peracético (PAA, teto ≤ 80 ppm para frutas e hortaliças em 21 CFR § 173.315) entregam conformidade imediata. A água ativada por plasma (PAW) evita adicionar hipoclorito graças ao ONOOH (pKₐ ≈ 6,8, t½ ≈ 0,55 s a 25 °C), mas não possui aprovação geral da FDA, FSIS 7120.1, USDA NOP ou UE 2015/2283.',
    table: [
      { aspect: 'Status regulatório EUA', item1Value: 'Emergente — SEM aprovação geral FDA/FSIS 7120.1/NOP', item2Value: 'O₃: § 173.368 e 7120.1 | PAA: § 173.315 (≤ 80 ppm)' },
      { aspect: 'Autorização na UE', item1Value: 'Exige avaliação Novo Alimento (Reg. 2015/2283)', item2Value: 'Vias estabelecidas de coadjuvante/biocida' },
      { aspect: 'Química ativa', item1Value: 'ONOOH/ONOO⁻ (pKₐ ≈ 6,8, k ≈ 1,25 s⁻¹), H₂O₂, NO₂⁻', item2Value: 'Oxidação por O₃/•OH ou radicais de PAA' },
      { aspect: 'Redução em hortifrúti', item1Value: '1,0–3,5 log em testes piloto (depende da matriz)', item2Value: 'O₃: 1,5–4,5 log | PAA: 2,5–4,8 log' },
      { aspect: 'Resíduos e subprodutos', item1Value: 'NO₂⁻/NO₃⁻ dissolvidos (sem THMs clorados adicionados)', item2Value: 'O₃ → O₂ (vigiar Br⁻) | PAA → ác. acético + H₂O₂' },
      { aspect: 'Meia-vida', item1Value: 'ONOOH t½ ≈ 0,55 s a 25 °C; uso imediato', item2Value: 'O₃ dura minutos; PAA estável em lavadoras' },
    ],
    item1Pros: [
      'Gera espécies reativas de oxigênio e nitrogênio com ar, água e eletricidade sem estocar cloro',
      'Evita adicionar hipoclorito de sódio, reduzindo THMs, clorato e perclorato',
      'Bom desempenho em laços CIP piloto limpos (4–6+ log) com monitoramento de pH e ORP',
    ],
    item2Pros: [
      'Base legal imediata sob FDA § 173.368 / FSIS 7120.1 (ozônio) e § 173.315 ≤ 80 ppm para vegetais (PAA)',
      'PAA mantém 2,5–4,8 log mesmo com alta carga orgânica nos tanques',
      'Ozônio aquoso não adiciona nitritos/nitratos e se decompõe em oxigênio',
    ],
    useCases: [
      'Linhas comerciais com auditoria imediata: ozônio aquoso (§ 173.368) ou PAA ≤ 80 ppm (§ 173.315).',
      'Carnes e aves: substâncias listadas na FSIS 7120.1 ou FCNs específicas da FDA, nunca PAW sem aval.',
      'P&D e pilotos sem cloro: PAW com telemetria de pH/ORP, controle de NO₂⁻/NO₃⁻ e revisão caso a caso.',
    ],
    safetyNotes: [
      'PAW genérica NÃO tem aprovação geral FDA, USDA FSIS 7120.1, USDA NOP (7 CFR Parte 205) ou UE 2015/2283.',
      'FDA 21 CFR § 173.315 limita PAA a ≤ 80 ppm em frutas e verduras; doses maiores em aves/carnes usam FCNs separadas.',
      'ONOOH (pKₐ ≈ 6,8) decai rapidamente (k ≈ 1,25 s⁻¹, t½ ≈ 0,55 s a 25 °C); modelos teóricos não substituem testes microbiológicos.',
      'Monitore nitritos/nitratos residuais e mantenha cloretos < 50 ppm Cl⁻ para evitar corrosão em 316L abaixo de pH 2,5.',
    ],
    faqs: [
      { question: 'A PAW tem aprovação geral USDA FSIS 7120.1 ou orgânica?', answer: 'Não. Diferentemente do ozônio (§ 173.368 / FSIS 7120.1), a PAW requer análise caso a caso FDA GRAS/FCN, FSIS 7120.1, NOP ou UE 2015/2283.' },
      { question: 'Qual o limite legal do PAA para lavar frutas e verduras em 21 CFR § 173.315?', answer: '≤ 80 ppm de ácido peracético (PAA). Limites maiores para carne/aves dependem de FCNs separadas da FDA.' },
      { question: 'Qual a meia-vida do ONOOH a 25 °C?', answer: 'Com pKₐ ≈ 6,8 e k ≈ 1,25 s⁻¹, a meia-vida é cerca de 0,55 s a 25 °C, exigindo contato no ponto de uso.' },
    ],
    relatedComparisons: ['venturi-cavitation-vs-bubbling-column-paw-reactor', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation', 'cold-plasma-vs-uv-c-thermal-sanitation'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-cold-gaseous-ozone-modeler/'],
    technicalSpecs: compareSpecs['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash'],
  },
  {
    slug: 'venturi-cavitation-vs-bubbling-column-paw-reactor',
    category: 'appliance-safety',
    item1: 'Ejetor de Cavitação Hidrodinâmica Venturi (316L)',
    item2: 'Coluna Convencional de Borbulhamento Milimétrico',
    winner: 'item1',
    verdict: 'A cavitação hidrodinâmica venturi em aço AISI 316L supera amplamente colunas de borbulhamento na geração de PAW. Ao cisalhar o gás em microbolhas de 20–50 µm atinge ~85–95% de transferência de Henry e reduz escapes de O₃ e NO₂ frente a bolhas milimétricas (< 18–25%).',
    table: [
      { aspect: 'Eficiência de transferência', item1Value: '~85–95% (lei de Henry)', item2Value: '< 18–25% (escape rápido)' },
      { aspect: 'Diâmetro da bolha', item1Value: '20–50 µm (microbolhas)', item2Value: '1–5 mm (difusor perfurado)' },
      { aspect: 'Geometria sanitária', item1Value: 'Dupla garganta 316L (4,2 mm, 4:1)', item2Value: 'Tanque atmosférico com difusor' },
      { aspect: 'Fuga de O₃ / NO₂', item1Value: 'Menor em circuito fechado', item2Value: 'Alta liberação não absorvida' },
      { aspect: 'Destruidor catalítico', item1Value: 'MnO₂/CuO aquecido (Carulite 200, 99,98%)', item2Value: 'Exige exaustão superdimensionada' },
      { aspect: 'Higienização CIP', item1Value: 'Compatível com 3-A 63-04 / 74-07', item2Value: 'Zonas mortas de difícil limpeza' },
    ],
    item1Pros: [
      'Acelera a absorção de O₃ (0,013 mol/L·bar) e •NO (0,0019 mol/L·bar) via microbolhas de 20–50 µm',
      'Reduz o consumo energético específico (SEI) e concentra RONS antes do bico',
      'Tubulação fechada AISI 316L facilita CIP e minimiza escape de O₃/NO₂',
    ],
    item2Pros: [
      'Menor pressão de bombeamento em bancadas acadêmicas simples',
      'Facilita observação óptica em capelas de laboratório certificadas',
    ],
    useCases: [
      'Skids piloto/industriais PAW (500–1.800 L/h): venturi sanitário 316L com catalisador Carulite 200 aquecido.',
      'Circuitos CIP de alto ORP antes do decaimento do ONOOH (t½ ≈ 0,55 s).',
      'Diagnóstico óptico de bancada apenas em capela exaustora com sensores de O₃/NO₂.',
    ],
    safetyNotes: [
      'OSHA limita O₃ a 0,10 ppm TWA 8 h (NIOSH 0,10 ppm C / 5 ppm IDLH) e NO₂ a 5 ppm Teto (NIOSH 1,0 ppm STEL): intertrave sensores à alta tensão.',
      'Conduza os gases de escape por destruidor catalítico MnO₂/CuO aquecido (99,98%).',
      'Mantenha cloretos < 50 ppm Cl⁻ em PAW ácido (< pH 2,5) para evitar corrosão por pite em 316L.',
      'Audite válvulas de contrapressão e vedações em cada ciclo CIP contra erosão por cavitação.',
    ],
    faqs: [
      { question: 'Por que o ejetor venturi supera tanto uma coluna de borbulhamento?', answer: 'Ele cisalha o gás em microbolhas de 20–50 µm (~85–95% de transferência), contra < 18–25% nas bolhas milimétricas.' },
      { question: 'Quais os limites ocupacionais de O₃ e NO₂?', answer: 'OSHA: O₃ 0,10 ppm TWA (NIOSH 5 ppm IDLH) e NO₂ 5 ppm Teto (NIOSH 1,0 ppm STEL).' },
      { question: 'PAW ácida pode corroer o aço 316L?', answer: 'Sim se houver > 50 ppm Cl⁻ abaixo de pH 2,5. Monitore cloretos, passivação e enxágue após CIP.' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'hopcalite-catalyst-vs-activated-carbon-ozone-destructor', 'lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-puvc-disinfection-modeler/'],
    technicalSpecs: compareSpecs['venturi-cavitation-vs-bubbling-column-paw-reactor'],
  },
  {
    slug: 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing',
    category: 'cooking-method',
    item1: 'Nitrito In-Situ Gerado por Plasma (Salmoura PAW)',
    item2: 'Nitrito Sódico Sintético (E250) e Pó de Aipo',
    winner: 'depends',
    verdict: 'Não confunda "sem aditivos sintéticos" com "sem nitritos". A PAW de cura (120–250 mg/L NO₂⁻) forma a mesma nitrosilmioglobina (MbFe²⁺-NO) sem E250 ou pó de aipo, mas ainda fornece íons nitrito funcionais. Processadores comerciais devem usar E250 ou aipo padronizado até aprovação FDA/FSIS sob 9 CFR § 424.21.',
    table: [
      { aspect: 'Íon nitrito funcional', item1Value: 'SIM: 120–250 mg/L NO₂⁻ in situ', item2Value: 'SIM: sal E250 ou aipo reduzido' },
      { aspect: 'Rotulagem honesta', item1Value: 'Sem aditivo sintético (NÃO «sem nitrito»)', item2Value: 'Curado (E250) ou «sem nitrito adicionado exceto…»' },
      { aspect: 'USDA 9 CFR § 424.21', item1Value: 'Tetos 156/120 ppm + nova petição', item2Value: 'Conformidade e dosagem consolidadas' },
      { aspect: 'Controle de C. botulinum', item1Value: 'Exige validação por formulação', item2Value: 'Consolidado com ascorbato/eritorbato' },
      { aspect: 'Cor e sabor', item1Value: 'Rosa curado limpo sem gosto de aipo', item2Value: 'E250 neutro | Aipo com nota vegetal' },
      { aspect: 'Risco de nitrosaminas', item1Value: 'Mesmo risco NO₂⁻ + aminas ao fritar', item2Value: 'Controlado com ascorbato/eritorbato' },
    ],
    item1Pros: [
      'Gera nitrito sob demanda a partir de ar, água e eletricidade sem estocar sais E250',
      'Elimina notas vegetais do pó de aipo ou acelga',
      'Permite ajustar estequiometria de cura em pesquisa',
    ],
    item2Pros: [
      'Conformidade legal imediata sob USDA FSIS 9 CFR § 424.21 e regras da UE (E250)',
      'Décadas de dados contra esporos de Clostridium botulinum e análise padronizada',
      'Sem investimento em reatores de alta tensão ou catalisadores de O₃/NO₂',
    ],
    useCases: [
      'Embutidos cozidos (156 ppm máx.) e bacon injetado (120 ppm máx.): E250 autorizado ou pó de aipo padronizado com ascorbato.',
      'P&D em cura alternativa: reatores PAW com cromatografia iônica e preparação de petição FDA/FSIS.',
      'Consumidores: carnes curadas com aipo ou PAW ainda contêm nitrito funcional.',
    ],
    safetyNotes: [
      'Rotular carne curada com PAW como "sem nitritos" é incorreto — ela contém 120–250 mg/L de NO₂⁻.',
      'Continuam válidos os tetos 9 CFR § 424.21 (156 ppm salsicha / 120 ppm bacon) e validação contra C. botulinum.',
      'Fritar bacon em alta temperatura promove nitrosaminas independentemente da fonte de nitrito.',
      'PAW genérica não tem autorização FSIS 7120.1 nem FDA para cura comercial.',
    ],
    faqs: [
      { question: 'Carne curada com PAW é realmente livre de nitritos?', answer: 'Não. A salmoura PAW fornece 120–250 mg/L de NO₂⁻; é livre de aditivos sintéticos, não de nitritos.' },
      { question: 'Quais os limites de nitrito da USDA 9 CFR § 424.21?', answer: '156 ppm para salsichas cozidas e 120 ppm para bacon injetado, mais validação contra C. botulinum.' },
      { question: 'Por que pesquisar PAW em vez de pó de aipo?', answer: 'Evita sabor vegetal e variação agrícola, embora a venda comercial exija autorização caso a caso.' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'venturi-cavitation-vs-bubbling-column-paw-reactor', 'pressure-canner-vs-boiling-water-bath-canning', 'refrigerated-map-pasta-cold-chain-vs-temperature-abuse'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-retort-autoclave-botulinum-modeler/'],
    technicalSpecs: compareSpecs['in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing'],
  },
  {
    slug: 'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula',
    category: 'container-material',
    item1: 'Vidro Borossilicato (Tipo 3.3) e Aço Inox 304',
    item2: 'Polímeros com Carga e Poliamidas (Reg. UE 2026/2412)',
    winner: 'item1',
    verdict: 'Para fórmula infantil quente, leite materno e papinhas ácidas, vidro borossilicato Tipo 3.3 e aço inox 304 são os vencedores claros. O Reg. (UE) 2026/2412 (em vigor em 18 nov 2026) atualizou o Anexo I do Reg. (UE) 10/2011 e PROIBIU duas entradas (FCM 1087 nano-CaCO₃ sem revestimento e FCM 1090 poliamidas NMDA/MODA) em fórmula infantil.',
    table: [
      { aspect: 'Liberado para fórmula infantil', item1Value: 'Sim — zero restrições de nanocargas/oligômeros', item2Value: 'FCM 1087 e 1090 PROIBIDOS para fórmula' },
      { aspect: 'Contato com leite materno', item1Value: 'Inerte — zero migração orgânica', item2Value: 'FCM 1090 NMDA/MODA proibido em leite materno' },
      { aspect: 'Risco OML ácido (10 mg/dm²)', item1Value: 'Migração orgânica quase nula', item2Value: 'FCM 1087 Nota 32 alerta para risco em ácidos' },
      { aspect: 'Limite térmico diário', item1Value: 'Vidro ΔT ~150 °C | Aço 304 > 500 °C', item2Value: 'FCM 1088 ésteres PLA: ≤ 40 °C / 10 dias máx.' },
      { aspect: 'SML e oligômeros', item1Value: 'Sem plastificantes ou comonômeros', item2Value: 'SML 0,05 mg/kg; oligômeros < 1.000 Da ≤ 5 mg/kg' },
      { aspect: 'Peso e impacto', item1Value: 'Vidro quebra (use capa) | Aço inquebrável', item2Value: 'Leve e resistente a quedas' },
    ],
    item1Pros: [
      'Zero nanocargas, ésteres de PLA ou oligômeros de poliamida em leite morno gorduroso',
      'Resiste à fervura e lava-louças sem riscar nem liberar microplásticos',
      'Totalmente inerte em papinhas ácidas de frutas e tomate (sem risco Nota 32)',
    ],
    item2Pros: [
      'Reg. (UE) 2026/2412 autoriza uso industrial (ex.: FCM 1086 fibra de carbono em PEEK ≤ 40% p/p)',
      'Leveza para alimentos frios não infantis dentro dos limites térmicos',
    ],
    useCases: [
      'Fórmula infantil quente (70 °C) e leite materno: vidro borossilicato Tipo 3.3 com capa ou aço 304.',
      'Papinhas ácidas: vidro ou inox 304 para evitar o risco OML da Nota 32.',
      'Creche e passeios: aço inox 304 ou PPSU certificado com bico de silicone platina.',
    ],
    safetyNotes: [
      'Reg. (UE) 2026/2412 (adotado 28 out, publicado 29 out, vigor 18 nov 2026) inclui FCM 1086 (PEEK > 100 nm, ≤ 40%), 1087 (nano-CaCO₃), 1088 (ésteres PLA ≤ 15%, ≤ 40 °C/10 d) e 1090 (NMDA/MODA).',
      'FCM 1087 (Nota 32) e FCM 1090 (SML 0,05 mg/kg, oligômeros < 1.000 Da ≤ 5 mg/kg) são proibidos para fórmula infantil (e 1090 também para leite materno).',
      'Rótulos comuns raramente exibem números FCM; paralelamente o Reg. (UE) 2026/2376 reforçou a rastreabilidade de plásticos reciclados (DoC Tipo P/C).',
      'Inspecione mamadeiras de vidro contra lascas antes de cada uso.',
    ],
    faqs: [
      { question: 'Quais substâncias do Reg. (UE) 2026/2412 são proibidas em fórmula infantil?', answer: 'FCM 1087 (nano-CaCO₃ sem revestimento) é proibido em fórmula infantil e FCM 1090 (NMDA/MODA) em fórmula infantil e leite materno.' },
      { question: 'Quando entrou em vigor o Reg. (UE) 2026/2412?', answer: 'Adotado em 28 de outubro de 2026, publicado em 29 e em vigor em 18 de novembro de 2026.' },
      { question: 'Copos de PLA com FCM 1088 aceitam líquidos quentes?', answer: 'Não. FCM 1088 (≤ 15%, SML 0,05 mg/kg) limita-se a ≤ 40 °C por até 10 dias com água, vegetais frescos ou vinagre (Nota 33).' },
    ],
    relatedComparisons: ['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle', 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle', 'borosilicate-glass-vs-glazed-ceramic-baking-dish', 'tempered-glass-porcelain-vs-melamine-serving-tray'],
    relatedItems: ['/tools/baby-bottle-safety-checker/', '/tools/kitchen-plastic-leaching-checker/'],
    technicalSpecs: compareSpecs['borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula'],
  },
  {
    slug: '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150',
    category: 'container-material',
    item1: 'Concha de Aço Inox 304 (18/8) e Madeira Maciça',
    item2: 'Concha de Nylon Escuro PA66 (RASFF #2026.8150)',
    winner: 'item1',
    verdict: 'Aço inox 304 (18/8) e madeira maciça inteiriça superam claramente o nylon escuro (PA66) em sopas ferventes e molhos ácidos. O alerta EU RASFF #2026.8150 (15 set 2026, Malta via Itália, origem China) apontou migração de aminas aromáticas primárias (PAA) em uma concha já comercializada na UE.',
    table: [
      { aspect: 'Risco de migração PAA', item1Value: 'ZERO — sem monômeros ou corantes azo', item2Value: 'Alerta ativo: EU RASFF #2026.8150 (PAA)' },
      { aspect: 'Limite Reg. (UE) 2020/1245', item1Value: 'Isento (aço/madeira inertes)', item2Value: 'PAA restritas: LOD 0,002 mg/kg | Outras ≤ 0,01 mg/kg' },
      { aspect: 'Controle de fronteira UE', item1Value: 'Regras gerais aço/madeira', item2Value: 'Reg. (UE) 284/2011 obrigatório (CN/HK)' },
      { aspect: 'Calor / borda da panela', item1Value: 'Aço 304 > 500 °C | Madeira resiste ao cozimento', item2Value: 'Amolece/derrete (> 200–250 °C)' },
      { aspect: 'Uso em antiaderentes', item1Value: 'Madeira segura; aço para panelas metálicas', item2Value: 'Apenas se intacto e sem derretimento' },
      { aspect: 'Histórico de alertas', item1Value: 'Não retém odores nem manchas', item2Value: 'Mesmo padrão da espátula #2026.9386' },
    ],
    item1Pros: [
      'Elimina totalmente a migração de PAA em caldos ferventes, óleo e molho de tomate',
      'Aço 304 suporta lava-louças e décadas de uso sem deformar',
      'Madeira maciça sem verniz protege antiaderentes sem soltar lascas plásticas',
    ],
    item2Pros: [
      'Leve e barata para bebidas frias e saladas',
      'Não risca PTFE a frio (embora silicone platina certificado seja superior)',
    ],
    useCases: [
      'Caldos ferventes, sopas ácidas e panelas metálicas: concha de aço inox 304.',
      'Panelas antiaderentes: madeira maciça ou silicone platino certificado (BfR XV / FDA § 177.2600).',
      'Vigilância de ingredientes: diversifique fungos/trufas contra cádmio do solo (ex.: rejeição RASFF #2026.10341, 20 nov 2026, Croácia, trufas frescas da China).',
    ],
    safetyNotes: [
      'EU RASFF #2026.8150 (15 set 2026, alerta de Malta via Itália, origem China): migração de PAA em concha já distribuída na UE.',
      'Reg. (UE) 2020/1245 exige não detecção (LOD 0,002 mg/kg) para PAA restritas e ≤ 0,01 mg/kg soma para as demais; Reg. 284/2011 exige documentação de fronteira CN/HK.',
      'Evite apoiar conchas de nylon em bordas quentes ou molhos ácidos longos; descarte peças derretidas, descascando ou com mau odor.',
      'Diferente do alerta #2026.8150, rejeições de fronteira como #2026.10341 (cádmio em trufas chinesas, Croácia, 20 nov 2026) barram o lote na entrada.',
    ],
    faqs: [
      { question: 'O que informou o alerta EU RASFF #2026.8150?', answer: 'Em 15 de setembro de 2026, Malta alertou sobre migração de aminas aromáticas primárias (PAA) em uma concha chinesa importada via Itália.' },
      { question: 'Qual a diferença entre #2026.8150 e #2026.10341?', answer: '#2026.8150 é um alerta de produto já no mercado europeu; #2026.10341 (20 nov 2026, Croácia) foi uma rejeição de fronteira de trufas frescas chinesas por cádmio.' },
      { question: 'Por qual concha devo trocar uma concha de nylon preto?', answer: 'Prefira aço 304 (18/8) para panelas metálicas, ou madeira maciça / silicone platino certificado (BfR XV / FDA § 177.2600) para antiaderentes.' },
    ],
    relatedComparisons: ['stainless-steel-vs-nylon-cooking-ladle', '304-stainless-wood-vs-black-nylon-pa66-spatula', 'solid-hardwood-utensils-vs-black-nylon-utensils-paa', 'nylon-slotted-turner-vs-stainless-steel-turner'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150'],
  },
];

const zhComparisons = [
  {
    slug: 'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash',
    category: 'cooking-method',
    item1: '冷大气等离子体活化水（PAW，新兴 RONS 技术）',
    item2: '臭氧水（§ 173.368）与过氧乙酸 PAA（≤ 80 ppm § 173.315）',
    winner: 'depends',
    verdict: '请按法规批准状态与有机物负荷选择。臭氧水（FDA 21 CFR § 173.368、USDA FSIS 7120.1）与过氧乙酸（果蔬清洗上限 ≤ 80 ppm，21 CFR § 173.315）具备明确合规路径。等离子体活化水（PAW）依靠瞬态过氧亚硝酸（ONOOH，pKₐ ≈ 6.8，25°C 下 t½ ≈ 0.55 s）且不添加次氯酸钠，但目前仍缺乏 FDA、FSIS 7120.1、USDA NOP 与欧盟 2015/2283 通用批准。',
    table: [
      { aspect: '美国法规状态', item1Value: '新兴技术 — 无 FDA/FSIS 7120.1/NOP 通用批准', item2Value: 'O₃：§ 173.368 与 7120.1 | PAA：≤ 80 ppm (§ 173.315)' },
      { aspect: '欧盟准入路径', item1Value: '须按新食品条例 (EU) 2015/2283 逐案评估', item2Value: '已有成熟加工助剂/杀菌剂合规路径' },
      { aspect: '活性化学体系', item1Value: '酸化 ONOOH/ONOO⁻ (pKₐ ≈ 6.8, k ≈ 1.25 s⁻¹)、H₂O₂、NO₂⁻', item2Value: 'O₃/•OH 氧化或 PAA 过氧自由基' },
      { aspect: '果蔬对数降低', item1Value: '中试常见 1.0–3.5 log（受基质影响）', item2Value: 'O₃：1.5–4.5 log | PAA：2.5–4.8 log' },
      { aspect: '残留与副产物', item1Value: '残留 NO₂⁻/NO₃⁻（不添加含氯 THMs）', item2Value: 'O₃→O₂（关注 Br⁻）| PAA→乙酸+H₂O₂' },
      { aspect: '半衰期稳定性', item1Value: 'ONOOH 25°C t½ ≈ 0.55 s，须近点使用', item2Value: 'O₃ 数分钟分解；PAA 在水槽中较稳定' },
    ],
    item1Pros: [
      '仅以空气、水与电力现场生成活性氧氮物种，无需储存大量氯系药剂',
      '不添加次氯酸钠，可避免氯化三卤甲烷（THMs）、氯酸盐及高氯酸盐副产物',
      '洁净 CIP 中试回路配合 pH/ORP 监控可达 4–6+ log 杀菌潜能',
    ],
    item2Pros: [
      '臭氧（§ 173.368 / FSIS 7120.1）与果蔬 PAA（≤ 80 ppm § 173.315）法规清晰、可直接接受审计',
      'PAA 在高有机负荷菜叶泥沙水槽中仍可维持 2.5–4.8 log 效果',
      '臭氧水不引入硝酸盐/亚硝酸盐离子，最终分解为氧气',
    ],
    useCases: [
      '需即刻合规审计的商业果蔬清洗线：采用臭氧水（§ 173.368）或 ≤ 80 ppm PAA（§ 173.315）。',
      '肉禽加工抑菌：必须使用 FSIS 7120.1 列明药剂或专项 FDA FCN 批准的 PAA 剂量。',
      '无氯替代中试与研发：配置 pH/ORP 遥测、NO₂⁻/NO₃⁻ 监测并逐案提交机构与有机认证审核。',
    ],
    safetyNotes: [
      '通用 PAW 并未获得 FDA、USDA FSIS 7120.1、USDA NOP（7 CFR Part 205）或欧盟 2015/2283 的一揽子批准。',
      'FDA 21 CFR § 173.315 将果蔬清洗水中 PAA 上限严格限定为 ≤ 80 ppm（更高肉禽限值依赖单独的 FDA FCN）。',
      '25°C 下质子化 ONOOH 一级衰减 k ≈ 1.25 s⁻¹、半衰期约 0.55 秒；理论模拟不可替代微生物挑战试验。',
      '监控叶菜表面 NO₂⁻/NO₃⁻ 残留，并控制给水氯离子 < 50 ppm Cl⁻，防止 pH < 2.5 时点蚀 316L 管路。',
    ],
    faqs: [
      { question: 'PAW 是否已获 USDA FSIS 7120.1 或有机通用批准？', answer: '没有。与臭氧（21 CFR § 173.368 与 FSIS 7120.1）不同，通用 PAW 须逐案通过 FDA GRAS/FCN、FSIS 7120.1、NOP 或欧盟 2015/2283 评估。' },
      { question: 'FDA 21 CFR § 173.315 对果蔬清洗 PAA 的法定上限是多少？', answer: '上限为 ≤ 80 ppm 过氧乙酸（PAA）。更高肉禽浓度依据单独的 FDA 食品接触通告（FCN）。' },
      { question: '25°C 下过氧亚硝酸（ONOOH）的半衰期有多长？', answer: 'pKₐ ≈ 6.8，一级衰减速率 k ≈ 1.25 s⁻¹，半衰期约 0.55 秒，因此需近端即时接触。' },
    ],
    relatedComparisons: ['venturi-cavitation-vs-bubbling-column-paw-reactor', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation', 'cold-plasma-vs-uv-c-thermal-sanitation'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-cold-gaseous-ozone-modeler/'],
    technicalSpecs: compareSpecs['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash'],
  },
  {
    slug: 'venturi-cavitation-vs-bubbling-column-paw-reactor',
    category: 'appliance-safety',
    item1: '卫生级 316L 文丘里水动力空化射流器',
    item2: '传统毫米级曝气鼓泡柱',
    winner: 'item1',
    verdict: '卫生级 AISI 316L 文丘里空化技术在 PAW 气液传质上远超传统鼓泡柱。将等离子体气体剪切为 20–50 µm 微气泡后，亨利定律传质效率可达 ~85–95%，显著降低臭氧与 NO₂ 尾气逸散（鼓泡柱 < 18–25%）。',
    table: [
      { aspect: '气液传质效率', item1Value: '~85–95%（亨利定律强化）', item2Value: '< 18–25%（大气泡快速逃逸）' },
      { aspect: '气泡直径', item1Value: '20–50 µm 剪切微气泡', item2Value: '1–5 mm 上浮鼓泡' },
      { aspect: '卫生结构', item1Value: '316L 双喉道（4.2 mm，4:1 面积比）', item2Value: '常压储槽加多孔曝气头' },
      { aspect: 'O₃ / NO₂ 尾气负荷', item1Value: '闭环捕集，逸散更低', item2Value: '未吸收废气溢散风险高' },
      { aspect: '尾气催化销毁', item1Value: '加热型 MnO₂/CuO（99.98%）', item2Value: '需超大风量排风与催化床' },
      { aspect: 'CIP 清洁性', item1Value: '适配 3-A 63-04 / 74-07 卫生管件', item2Value: '槽体死角较多，难彻底清洗' },
    ],
    item1Pros: [
      '20–50 µm 微气泡显著提高低溶解度 O₃（0.013 mol/L·bar）与 •NO（0.0019 mol/L·bar）传质',
      '降低比能耗（SEI），在 ONOOH 衰减前把活性组分直接送达作用面',
      '密闭 AISI 316L 管路便于 CIP 并压低室内 O₃/NO₂ 泄漏',
    ],
    item2Pros: [
      '泵压要求较低，便于基础学术实验搭建',
      '在配备通风橱的实验室光学池中便于肉眼观察气泡',
    ],
    useCases: [
      '中试或连续型 PAW 撬装（500–1,800 L/h）：316L 双喉道文丘里配加热型 Carulite 200 尾气催化器。',
      '需赶在 ONOOH（t½ ≈ 0.55 s）衰减前完成接触的高 ORP 表面 CIP 回路。',
      '台面光学诊断：仅限认证通风橱内配合 O₃/NO₂ 报警联锁使用。',
    ],
    safetyNotes: [
      'OSHA 规定 O₃ 8 小时 TWA ≤ 0.10 ppm（NIOSH 0.10 ppm 上限 / 5 ppm IDLH），NO₂ 顶限 5 ppm（NIOSH 1.0 ppm STEL），气体探头必须联锁高压继电器。',
      '所有反应罐顶空尾气须经加热型 MnO₂/CuO（Carulite 200）催化分解器（99.98%）处理。',
      '循环酸化 PAW（pH < 2.5）时监控 Cl⁻ < 50 ppm，防止 316L 喉道发生氯离子点蚀。',
      '定期在 CIP 期间检查背压阀与密封件，预防空化冲蚀。',
    ],
    faqs: [
      { question: '为什么文丘里空化比传统鼓泡柱效率高出数倍？', answer: '静压骤降将气体剪切为 20–50 µm 微气泡，传质率达 ~85–95%，远高于毫米气泡的 < 18–25%。' },
      { question: '室内 PAW 反应器须遵守哪些 O₃ 与 NO₂ 限值？', answer: 'OSHA：O₃ 0.10 ppm TWA（NIOSH 5 ppm IDLH）、NO₂ 5 ppm 顶限（NIOSH 1.0 ppm STEL）。' },
      { question: '酸化 PAW 会腐蚀 316L 不锈钢吗？', answer: '若氯离子 > 50 ppm 且 pH < 2.5 会诱发点蚀，需控制水质氯离子并在 CIP 后彻底钝化与冲洗。' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'hopcalite-catalyst-vs-activated-carbon-ozone-destructor', 'lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-puvc-disinfection-modeler/'],
    technicalSpecs: compareSpecs['venturi-cavitation-vs-bubbling-column-paw-reactor'],
  },
  {
    slug: 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing',
    category: 'cooking-method',
    item1: '等离子体原位生成亚硝酸盐（PAW 腌制液）',
    item2: '合成亚硝酸钠（E250）与发酵芹菜粉',
    winner: 'depends',
    verdict: '切勿把“无合成添加剂”混淆为“无亚硝酸盐”。高亚硝酸 PAW（120–250 mg/L NO₂⁻）同样生成粉红色亚硝基肌红蛋白（MbFe²⁺-NO），只是省去了 E250 或芹菜粉，本质仍含有功能性亚硝酸根离子。商业肉制品在 PAW 获得 9 CFR § 424.21 专门批准前应继续采用合法 E250 或标准化芹菜粉。',
    table: [
      { aspect: '功能性亚硝酸根', item1Value: '有：120–250 mg/L 原位 NO₂⁻', item2Value: '有：E250 盐或芹菜粉转化 NO₂⁻' },
      { aspect: '合规标签表述', item1Value: '无合成添加剂（并非“无亚硝酸盐”）', item2Value: '传统腌制（E250）或天然来源标注' },
      { aspect: 'USDA 9 CFR § 424.21', item1Value: '受 156/120 ppm 限制且须新申请', item2Value: '已有成熟定量与法规路径' },
      { aspect: '肉毒梭菌控制', item1Value: '需按配方完成挑战验证', item2Value: '配合抗坏血酸/异抗坏血酸已成熟' },
      { aspect: '风味与呈色', item1Value: '纯正粉红，无芹菜草青味', item2Value: 'E250 中性 | 芹菜粉带轻微蔬菜香' },
      { aspect: '亚硝胺风险', item1Value: '高温煎炸仍有 NO₂⁻+胺反应风险', item2Value: '通过抗坏血酸/异抗坏血酸控制' },
    ],
    item1Pros: [
      '以空气、水与电力按需生成亚硝酸根，无需采购存储合成 E250 盐',
      '避免芹菜粉或瑞士甜菜粉带来的草青蔬菜风味',
      '便于精准调控 NO₂⁻ 化学计量开展腌制研究',
    ],
    item2Pros: [
      '符合 USDA FSIS 9 CFR § 424.21 与欧盟 E250 现行法规，可直接上市',
      '拥有数十年肉毒梭菌抑制数据与标准残留检测方法',
      '无需高压等离子体设备及 O₃/NO₂ 尾气催化销毁系统',
    ],
    useCases: [
      '商业法兰克福香肠（上限 156 ppm）与注射培根（上限 120 ppm）：合规 E250 或标准化芹菜粉配抗坏血酸。',
      '替代腌制研发：滑弧 PAW 反应器结合离子色谱定量与 FDA/FSIS 申报准备。',
      '家庭选购提醒：无论芹菜粉还是 PAW 腌制，本质都含有功能性亚硝酸盐。',
    ],
    safetyNotes: [
      '把 PAW 腌制肉宣称为“无亚硝酸盐”不符合科学与法规事实（实含 120–250 mg/L NO₂⁻）。',
      '仍必须严格执行 9 CFR § 424.21 投入上限（熟香肠 156 ppm / 注射培根 120 ppm）及肉毒梭菌验证。',
      '高温煎炸培根均可能生成 N-亚硝胺，无论亚硝酸盐来源是 E250、芹菜还是等离子体。',
      '通用 PAW 尚无 FSIS 7120.1 或 FDA 肉类腌制一揽子批准。',
    ],
    faqs: [
      { question: '用等离子体活化水腌制的肉真的“无亚硝酸盐”吗？', answer: '不是。PAW 腌制液提供 120–250 mg/L 溶解 NO₂⁻，属于“无合成添加剂”而非“无亚硝酸盐”。' },
      { question: 'USDA 9 CFR § 424.21 的亚硝酸盐投入上限是多少？', answer: '熟香肠为 156 ppm，注射培根为 120 ppm，并须符合肉毒梭菌控制验证要求。' },
      { question: '科研为何探讨用 PAW 替代芹菜粉？', answer: '可去除植物风味并降低原料批次波动，但商业应用须先通过 FDA/FSIS 逐案审批。' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'venturi-cavitation-vs-bubbling-column-paw-reactor', 'pressure-canner-vs-boiling-water-bath-canning', 'refrigerated-map-pasta-cold-chain-vs-temperature-abuse'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-retort-autoclave-botulinum-modeler/'],
    technicalSpecs: compareSpecs['in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing'],
  },
  {
    slug: 'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula',
    category: 'container-material',
    item1: '3.3 型高硼硅玻璃与 304 不锈钢',
    item2: '填充聚合物与聚酰胺（欧盟 2026/2412 条例）',
    winner: 'item1',
    verdict: '冲泡热婴儿配方奶、母乳及盛装酸性果泥时，ISO 3585 3.3 型高硼硅玻璃与 304（18/8）不锈钢明显更安全。2026 年 11 月 18 日生效的欧盟委员会条例 (EU) 2026/2412 在 (EU) 10/2011 附件 I 新增四项物质，并明确禁止其中两项（FCM 1087 未包覆纳米碳酸钙与 FCM 1090 NMDA/MODA 聚酰胺）接触婴儿配方食品。',
    table: [
      { aspect: '婴儿配方奶适用性', item1Value: '安全 — 无纳米填料或低聚物限制', item2Value: 'FCM 1087 与 1090 明令禁止接触配方奶' },
      { aspect: '母乳接触限制', item1Value: '完全惰性，零有机迁移', item2Value: 'FCM 1090 禁止用于母乳接触' },
      { aspect: '酸性食物总迁移（10 mg/dm²）', item1Value: '几乎为零', item2Value: 'FCM 1087 注 32 提示酸性食物有超标风险' },
      { aspect: '日常温度上限', item1Value: '玻璃 ΔT ~150°C | 304 钢 > 500°C', item2Value: 'FCM 1088 PLA 酯限 ≤ 40°C / 10 天' },
      { aspect: 'SML 与低聚物上限', item1Value: '无增塑剂与共聚单体', item2Value: 'SML 0.05 mg/kg；< 1,000 Da 低聚物 ≤ 5 mg/kg' },
      { aspect: '便携与抗摔', item1Value: '玻璃需保护套 | 不锈钢耐摔', item2Value: '质轻抗冲击' },
    ],
    item1Pros: [
      '杜绝纳米填料、PLA 酯增塑剂及聚酰胺低聚物迁入温热高脂配方奶',
      '可耐受沸水消毒和洗碗机，不刮花不释微塑料',
      '面对酸性果泥与番茄泥依然稳定，不存在注 32 酸性总迁移风险',
    ],
    item2Pros: [
      '欧盟 2026/2412 允许工业高强度部件应用（如 FCM 1086 PEEK 中非纳米碳纤维 ≤ 40% w/w）',
      '在严格温度上限内适合冷态非婴幼儿便携场景',
    ],
    useCases: [
      '70°C 热冲婴儿配方奶与母乳温热：带硅胶护套的 3.3 型高硼硅玻璃瓶或 304 不锈钢瓶。',
      '浆果、柑橘、番茄等酸性辅食泥：玻璃或 304 不锈钢，避免注 32 风险塑料。',
      '托育外出：304 不锈钢奶瓶或经认证医用 PPSU 搭配铂金硫化硅胶奶嘴。',
    ],
    safetyNotes: [
      '条例 (EU) 2026/2412（2026 年 10 月 28 日通过、29 日公布、11 月 18 日生效）新增 FCM 1086（碳纤维 > 100 nm、PEEK 中 ≤ 40%）、1087（纳米碳酸钙）、1088（PLA 酯 ≤ 15%、≤ 40°C/10 天）与 1090（NMDA/MODA）。',
      'FCM 1087（注 32）和 FCM 1090（SML 0.05 mg/kg，< 1,000 Da 低聚物 ≤ 5 mg/kg）明确禁止用于婴儿配方食品（1090 另禁母乳）。',
      '零售包装很少标注 FCM 编号；同期 (EU) 2026/2376 也收紧了再生塑料 P/C 型合规声明追溯要求。',
      '每次喂养前检查玻璃瓶口有无细小崩口或裂纹。',
    ],
    faqs: [
      { question: '欧盟 2026/2412 条例禁止哪两种物质接触婴儿配方奶？', answer: 'FCM 1087（未包覆纳米碳酸钙）禁止接触婴儿配方食品；FCM 1090（NMDA/MODA 聚酰胺共聚单体）同时禁止接触婴儿配方食品与母乳。' },
      { question: '(EU) 2026/2412 何时生效？', answer: '2026 年 10 月 28 日通过，10 月 29 日公布，2026 年 11 月 18 日正式生效。' },
      { question: '含 FCM 1088 酯类的 PLA 杯能装热水吗？', answer: '不能。FCM 1088（无淀粉 PLA，≤ 15% w/w，SML 0.05 mg/kg）仅限 ≤ 40°C、最长 10 天接触水、鲜果蔬或醋（注 33 警示）。' },
    ],
    relatedComparisons: ['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle', 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle', 'borosilicate-glass-vs-glazed-ceramic-baking-dish', 'tempered-glass-porcelain-vs-melamine-serving-tray'],
    relatedItems: ['/tools/baby-bottle-safety-checker/', '/tools/kitchen-plastic-leaching-checker/'],
    technicalSpecs: compareSpecs['borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula'],
  },
  {
    slug: '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150',
    category: 'container-material',
    item1: '304（18/8）不锈钢与整块实木汤勺',
    item2: '深色尼龙（PA66）汤勺（RASFF #2026.8150）',
    winner: 'item1',
    verdict: '盛取滚烫浓汤与酸性炖菜时，304（18/8）不锈钢和整块原木汤勺全面优于深色尼龙（PA66）。欧盟 RASFF #2026.8150 预警（2026 年 9 月 15 日，马耳他经意大利通报、中国产）检出厨房汤勺迁移初级芳香胺（PAA），再次表明应避免劣质尼龙长期高温接触。',
    table: [
      { aspect: 'PAA 迁移风险', item1Value: '零 — 无聚酰胺单体及偶氮染料', item2Value: '活跃预警：EU RASFF #2026.8150' },
      { aspect: '(EU) 2020/1245 限值', item1Value: '豁免（惰性金属/原木）', item2Value: '受限 PAA 检出限 0.002 mg/kg；其余合计 ≤ 0.01 mg/kg' },
      { aspect: '欧盟边境监管', item1Value: '常规金属/木质接触安全法规', item2Value: '(EU) 284/2011 强制中港批次检验证明' },
      { aspect: '滚烫锅沿耐热', item1Value: '304 钢 > 500°C | 实木耐常规炖煮', item2Value: '高于 200–250°C 易软化熔融' },
      { aspect: '不粘锅友好度', item1Value: '实木保护涂层；不锈钢适配金属锅', item2Value: '仅在完好未熔时较柔和' },
      { aspect: '预警趋势关联', item1Value: '无孔隙、不串味不染色', item2Value: '与锅铲 #2026.9386 属同类 PAA 问题' },
    ],
    item1Pros: [
      '彻底消除滚烫高汤、食用油及番茄炖菜中的初级芳香胺（PAA）迁出风险',
      '304 不锈钢耐洗碗机与高温沸煮，数十年不变形',
      '无漆整块实木（枫木、榉木、橄榄木）守护不粘涂层且不掉黑色塑料屑',
    ],
    item2Pros: [
      '轻便廉价，适合盛取凉菜或冷饮',
      '低温未损伤状态下不易刮花 PTFE（但认证铂金硅胶更安全）',
    ],
    useCases: [
      '滚汤、咖喱、番茄酱及铁锅/不锈钢锅：304（18/8）不锈钢汤勺。',
      '不粘锅炖汤：整块无漆实木汤勺或认证铂金硫化硅胶（BfR XV / FDA § 177.2600）。',
      '食材重金属意识：分散菌菇/松露来源以降低土壤镉累积风险（参见 2026 年 11 月 20 日克罗地亚边境拦截中国鲜松露镉超标 RASFF #2026.10341）。',
    ],
    safetyNotes: [
      'EU RASFF #2026.8150（2026-09-15，马耳他预警经意大利、中国产）：已进入欧盟市场的厨房汤勺被检出 PAA 迁移。',
      '法规 (EU) 2020/1245 规定受限 PAA 在 LOD 0.002 mg/kg 下不得检出，其他 PAA 总和 ≤ 0.01 mg/kg；(EU) 284/2011 对中港尼龙/密胺厨具实施边境强制查验。',
      '切勿将尼龙汤勺长期靠在滚烫锅沿或浸在沸腾酸性汤内；若出现发毛、异味或边缘熔化请立即丢弃。',
      '与预警 #2026.8150 不同，边境拦截 #2026.10341（克罗地亚，鲜松露镉超标）在口岸即阻断入境，但日常仍建议多元采购菌菇类食材。',
    ],
    faqs: [
      { question: 'EU RASFF #2026.8150 预警涉及什么问题？', answer: '2026 年 9 月 15 日马耳他通报一款经意大利进入欧盟的中国产厨房汤勺发生初级芳香胺（PAA）迁移。' },
      { question: '#2026.8150 预警与 #2026.10341 边境拦截有何区别？', answer: '#2026.8150 针对已流入市场的产品预警，而 #2026.10341（2026-11-20 克罗地亚，中国鲜松露镉超标）在边境即被拦截。' },
      { question: '旧黑尼龙汤勺最稳妥的替代材质是什么？', answer: '金属锅选 304（18/8）不锈钢，不粘锅选整块原木或通过 BfR XV / FDA § 177.2600 认证的铂金硅胶。' },
    ],
    relatedComparisons: ['stainless-steel-vs-nylon-cooking-ladle', '304-stainless-wood-vs-black-nylon-pa66-spatula', 'solid-hardwood-utensils-vs-black-nylon-utensils-paa', 'nylon-slotted-turner-vs-stainless-steel-turner'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150'],
  },
];

const jaComparisons = [
  {
    slug: 'plasma-activated-water-vs-aqueous-ozone-paa-produce-wash',
    category: 'cooking-method',
    item1: '大気圧低温プラズマ活性水（PAW・新興 RONS）',
    item2: 'オゾン水（§ 173.368）＆ 過酢酸 PAA（≤ 80 ppm § 173.315）',
    winner: 'depends',
    verdict: '法令適合性と有機物負荷で選定してください。オゾン水（FDA 21 CFR § 173.368・USDA FSIS 7120.1）および過酢酸（青果洗浄上限 ≤ 80 ppm、21 CFR § 173.315）は即座に法令適合できます。PAW はペルオキシ亜硝酸（ONOOH、pKₐ ≈ 6.8、25°C で t½ ≈ 0.55 s）を活用し次亜塩素酸を添加しませんが、FDA・FSIS 7120.1・USDA NOP・EU 2015/2283 の包括承認は未取得です。',
    table: [
      { aspect: '米国規制ステータス', item1Value: '新興技術：FDA/FSIS 7120.1/NOP 包括承認なし', item2Value: 'O₃：§ 173.368・7120.1 | PAA：≤ 80 ppm（§ 173.315）' },
      { aspect: 'EU 認可区分', item1Value: '新規食品規則 (EU) 2015/2283 の個別審査要', item2Value: '加工助剤・殺菌剤として既存手順あり' },
      { aspect: '活性化学種', item1Value: 'ONOOH/ONOO⁻（pKₐ ≈ 6.8、k ≈ 1.25 s⁻¹）、H₂O₂、NO₂⁻', item2Value: 'O₃/•OH 酸化 または PAA ラジカル' },
      { aspect: '青果対数低減', item1Value: 'パイロットで 1.0–3.5 log（食品依存）', item2Value: 'O₃：1.5–4.5 log | PAA：2.5–4.8 log' },
      { aspect: '残留・副生成物', item1Value: 'NO₂⁻/NO₃⁻ 残留（塩素系 THM 添加なし）', item2Value: 'O₃→O₂（Br⁻注意）| PAA→酢酸＋H₂O₂' },
      { aspect: '半減期・安定性', item1Value: 'ONOOH 25°C t½ ≈ 0.55 s（直近使用必須）', item2Value: 'O₃ 数分分解；PAA は水槽内で安定' },
    ],
    item1Pros: [
      '空気・水・電気のみで活性酸素・窒素種を現場生成し塩素系薬品の保管が不要',
      '次亜塩素酸ナトリウムを使わず塩素系トリハロメタン（THM）等の副生成物を回避',
      '清浄な CIP パイロット回路で pH/ORP 管理下 4–6+ log の可能性',
    ],
    item2Pros: [
      'オゾン（§ 173.368 / 7120.1）と青果 PAA（≤ 80 ppm § 173.315）は監査適合が明確',
      'PAA は土・有機物負荷の高い洗浄槽でも 2.5–4.8 log を安定維持',
      'オゾン水は硝酸・亜硝酸イオンを残さず酸素へ分解',
    ],
    useCases: [
      '監査対応が必要な商業青果洗浄ライン：オゾン水（§ 173.368）または ≤ 80 ppm PAA（§ 173.315）。',
      '食肉・鶏肉処理：FSIS 7120.1 掲載薬剤または個別 FDA FCN の PAA 濃度を使用。',
      '非塩素研究開発：pH/ORP 監視、NO₂⁻/NO₃⁻ 測定、個別当局・有機認証審査を前提とした PAW 試験。',
    ],
    safetyNotes: [
      '一般 PAW は FDA、USDA FSIS 7120.1、USDA NOP（7 CFR Part 205）、EU 2015/2283 の包括承認を持っていません。',
      'FDA 21 CFR § 173.315 の青果洗浄 PAA 上限は ≤ 80 ppm です（高濃度の食肉・鶏肉用途は別途 FDA FCN ベース）。',
      '25°C の ONOOH は k ≈ 1.25 s⁻¹、半減期約 0.55 秒で速やかに分解するため、机上モデルのみで実証試験を代替できません。',
      '葉物の NO₂⁻/NO₃⁻ 残留と供給水塩化物（< 50 ppm Cl⁻）を管理し pH < 2.5 での 316L 孔食を防いでください。',
    ],
    faqs: [
      { question: 'PAW は USDA FSIS 7120.1 や有機認証の包括承認を取得していますか？', answer: 'いいえ。オゾン（21 CFR § 173.368 / FSIS 7120.1）とは異なり、個別 FDA GRAS/FCN・FSIS 7120.1・NOP・EU 2015/2283 審査が必要です。' },
      { question: 'FDA 21 CFR § 173.315 の青果洗浄用 PAA 上限は？', answer: '≤ 80 ppm です。より高濃度の鶏肉・食肉用途は別個の FDA FCN に基づきます。' },
      { question: '25°C でのペルオキシ亜硝酸（ONOOH）の半減期は？', answer: 'pKₐ ≈ 6.8、k ≈ 1.25 s⁻¹ で約 0.55 秒のため、直近ポイントでの接触が必要です。' },
    ],
    relatedComparisons: ['venturi-cavitation-vs-bubbling-column-paw-reactor', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'gaseous-ozone-vs-aqueous-ozone-uv-c-sanitation', 'cold-plasma-vs-uv-c-thermal-sanitation'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-cold-gaseous-ozone-modeler/'],
    technicalSpecs: compareSpecs['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash'],
  },
  {
    slug: 'venturi-cavitation-vs-bubbling-column-paw-reactor',
    category: 'appliance-safety',
    item1: 'サニタリー 316L ベンチュリ流体力学的キャビテーション',
    item2: '従来のミリ径バブリングスパージャ塔',
    winner: 'item1',
    verdict: 'PAW の気液物質移動では AISI 316L ベンチュリキャビテーションが従来バブリング塔を大きく上回ります。ガスを 20–50 µm のマイクロバブルへせん断しヘンリー則移動率 ~85–95% を達成、未溶解の O₃・NO₂ 排ガス漏洩（バブリング < 18–25%）を大幅に抑制します。',
    table: [
      { aspect: '気液物質移動効率', item1Value: '〜85–95%（ヘンリー則強化）', item2Value: '< 18–25%（大気泡が即浮上逸散）' },
      { aspect: '気泡径', item1Value: '20–50 µm せん断マイクロバブル', item2Value: '1–5 mm 多孔スパージャ気泡' },
      { aspect: '機器構造', item1Value: '316L デュアルスロート（4.2 mm・4:1）', item2Value: '開放タンク＋散気管' },
      { aspect: 'O₃ / NO₂ 排ガス負荷', item1Value: '密閉ループで低漏洩', item2Value: '未吸収ガスの逸散大' },
      { aspect: '排ガス分解処理', item1Value: '加熱 MnO₂/CuO（Carulite 200・99.98%）', item2Value: '過大な排気量と触媒床が必要' },
      { aspect: 'CIP 洗浄性', item1Value: '3-A 63-04 / 74-07 適合設計', item2Value: 'タンク滞留死角が多く洗浄困難' },
    ],
    item1Pros: [
      '20–50 µm 微細気泡で難溶性の O₃（0.013 mol/L·bar）と •NO（0.0019 mol/L·bar）の溶解を促進',
      '比エネルギー（SEI）の浪費を抑え、ONOOH 分解前に活性種を供給',
      '密閉 AISI 316L 配管で CIP を容易にし O₃/NO₂ 室内漏洩を抑制',
    ],
    item2Pros: [
      '基礎研究ベンチでは低圧ポンプで簡易構築しやすい',
      '認証ドラフト内の光学セルで気泡を目視観察しやすい',
    ],
    useCases: [
      'パイロット・連続 PAW スキッド（500–1,800 L/h）：加熱 Carulite 200 触媒付き 316L ベンチュリ。',
      'ONOOH（t½ ≈ 0.55 s）失活前の接触が必要な高 ORP 表面 CIP 回路。',
      '卓上光学診断：O₃/NO₂ 警報連動の認証ドラフトチャンバー内限定。',
    ],
    safetyNotes: [
      'OSHA 基準は O₃ 0.10 ppm（8 h TWA・NIOSH 5 ppm IDLH）、NO₂ 5 ppm 上限（NIOSH 1.0 ppm STEL）であり、ガス検知器を高圧リレーへ連動させます。',
      'ヘッドスペース排ガスは必ず加熱 MnO₂/CuO（Carulite 200）触媒分解器（99.98%）へ通してください。',
      'pH < 2.5 の酸性 PAW では Cl⁻ < 50 ppm を管理し 316L 鋼の孔食を防止します。',
      'CIP ごとに背圧弁・ガスケットのキャビテーション摩耗を点検してください。',
    ],
    faqs: [
      { question: 'ベンチュリ式がバブリング塔より圧倒的に高効率な理由は？', answer: '静圧低下で 20–50 µm 微細気泡へせん断することで ~85–95% の気液移動率となり、ミリ気泡（< 18–25%）を大きく上回るためです。' },
      { question: '屋内 PAW 装置に必要な O₃・NO₂ の労働衛生上限は？', answer: 'OSHA：O₃ 0.10 ppm TWA（NIOSH 5 ppm IDLH）、NO₂ 5 ppm 天井値（NIOSH 1.0 ppm STEL）です。' },
      { question: '酸性 PAW で 316L 配管は腐食しますか？', answer: '塩化物 > 50 ppm かつ pH < 2.5 では孔食が起きうるため、水質管理・不動態化・CIP 後リンスが必須です。' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing', 'hopcalite-catalyst-vs-activated-carbon-ozone-destructor', 'lp-hg-uvc-254nm-vs-pulsed-xenon-food-safety'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-continuous-puvc-disinfection-modeler/'],
    technicalSpecs: compareSpecs['venturi-cavitation-vs-bubbling-column-paw-reactor'],
  },
  {
    slug: 'in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing',
    category: 'cooking-method',
    item1: 'プラズマその場生成亜硝酸（PAW 塩漬液）',
    item2: '合成亜硝酸ナトリウム（E250）＆ 発酵セロリ粉末',
    winner: 'depends',
    verdict: '「合成添加物フリー」と「亜硝酸フリー」を混同しないでください。高亜硝酸 PAW（120–250 mg/L NO₂⁻）は E250 やセロリ粉末を使わずに同じニトロシルミオグロビン（MbFe²⁺-NO）を生成しますが、機能性の亜硝酸イオン自体は含みます。商業用途では 9 CFR § 424.21 の個別認可が下りるまで E250 または標準化セロリ粉末を用いるべきです。',
    table: [
      { aspect: '機能性亜硝酸イオン', item1Value: 'あり：120–250 mg/L NO₂⁻', item2Value: 'あり：E250 塩またはセロリ由来 NO₂⁻' },
      { aspect: '適切な表示区分', item1Value: '合成添加物フリー（亜硝酸フリーではない）', item2Value: '塩漬（E250）または天然由来表示' },
      { aspect: 'USDA 9 CFR § 424.21', item1Value: '156/120 ppm 制限＋新規申請が必要', item2Value: '既存の基準・配合管理が確立' },
      { aspect: 'ボツリヌス菌制御', item1Value: '配合ごとのチャレンジ試験が必要', item2Value: 'アスコルビン酸併用で実績確立' },
      { aspect: '色調と風味', item1Value: 'セロリ香のないクリーンな発色', item2Value: 'E250 中立 | セロリは軽微な野菜香' },
      { aspect: 'ニトロソアミン懸念', item1Value: '高温加熱時は同じ NO₂⁻＋アミン懸念', item2Value: 'アスコルビン酸/エリソルビン酸で抑制' },
    ],
    item1Pros: [
      '空気・水・電力のみで亜硝酸イオンをオンデマンド生成し合成 E250 保管が不要',
      '発酵セロリ粉末特有の野菜香りを抑えられる',
      '研究目的で NO₂⁻ 濃度を精密制御しやすい',
    ],
    item2Pros: [
      'USDA FSIS 9 CFR § 424.21 や EU E250 規定に即座に適合',
      '長年のボツリヌス菌抑制データと標準残留分析法が存在',
      '高電圧プラズマ装置や O₃/NO₂ 触媒設備への投資が不要',
    ],
    useCases: [
      '商業ソーセージ（上限 156 ppm）と注入ベーコン（上限 120 ppm）：認可 E250 または標準化セロリ粉末＋アスコルビン酸。',
      '代替塩漬の研究開発：イオンクロマト定量と FDA/FSIS 申請準備を伴う PAW 装置。',
      '消費者向け注意：セロリ由来も PAW 由来も機能性亜硝酸を含む点は同じです。',
    ],
    safetyNotes: [
      'PAW 発色肉を「亜硝酸フリー」と呼ぶのは科学的・法的に不正確です（120–250 mg/L NO₂⁻ 含有）。',
      '9 CFR § 424.21 投入上限（加熱ソーセージ 156 ppm / 注入ベーコン 120 ppm）とボツリヌス菌検証が引き続き必要です。',
      '高温でベーコンを揚げ焼きすると亜硝酸の由来を問わずニトロソアミン生成リスクがあります。',
      '一般 PAW には FSIS 7120.1 や FDA の包括的食肉塩漬承認はありません。',
    ],
    faqs: [
      { question: 'PAW で発色させた肉は本当に亜硝酸フリーですか？', answer: 'いいえ。PAW 塩漬液には 120–250 mg/L の NO₂⁻ が含まれ、合成添加物フリーであっても亜硝酸フリーではありません。' },
      { question: 'USDA 9 CFR § 424.21 の投入上限は？', answer: '加熱ソーセージ 156 ppm、注入ベーコン 120 ppm が代表例で、ボツリヌス菌検証も求められます。' },
      { question: 'セロリ粉末の代わりに PAW が研究される理由は？', answer: '野菜由来の香味や産地変動を避けやすいためですが、商業展開には当局の個別承認が必要です。' },
    ],
    relatedComparisons: ['plasma-activated-water-vs-aqueous-ozone-paa-produce-wash', 'venturi-cavitation-vs-bubbling-column-paw-reactor', 'pressure-canner-vs-boiling-water-bath-canning', 'refrigerated-map-pasta-cold-chain-vs-temperature-abuse'],
    relatedItems: ['/tools/commercial-continuous-cold-atmospheric-plasma-activated-water-modeler/', '/tools/commercial-retort-autoclave-botulinum-modeler/'],
    technicalSpecs: compareSpecs['in-situ-plasma-nitrite-vs-synthetic-e250-celery-curing'],
  },
  {
    slug: 'borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula',
    category: 'container-material',
    item1: 'ホウケイ酸ガラス（Type 3.3）＆ 304 ステンレス',
    item2: '充填ポリマー・ポリアミド（EU 規則 2026/2412）',
    winner: 'item1',
    verdict: '熱い粉ミルク調乳・搾乳母乳・酸味の強い離乳食では、ISO 3585 Type 3.3 ホウケイ酸ガラスと 304（18/8）ステンレスが明確に安全です。2026年11月18日発効の EU 規則 2026/2412 は (EU) 10/2011 付属書 I に 4 物質を追加しつつ、2 物質（FCM 1087 未被覆ナノ CaCO₃・FCM 1090 NMDA/MODA ポリアミド）を乳児用調製粉乳で明確に禁止しました。',
    table: [
      { aspect: '乳児用調製粉乳適性', item1Value: '安全（ナノ充填材・オリゴマー制限なし）', item2Value: 'FCM 1087・1090 は調製粉乳で禁止' },
      { aspect: '母乳への接触', item1Value: '不活性・有機溶出ゼロ', item2Value: 'FCM 1090 は母乳接触も禁止' },
      { aspect: '酸性食品 OML（10 mg/dm²）', item1Value: '有機溶出は実質ゼロ', item2Value: 'FCM 1087 注 32 が酸性超過リスク警告' },
      { aspect: '日常耐熱上限', item1Value: 'ガラス ΔT 約 150°C | 304 鋼 > 500°C', item2Value: 'FCM 1088 PLA エステル：≤ 40°C / 10 日' },
      { aspect: 'SML・オリゴマー管理', item1Value: '可塑剤・共重合モノマーなし', item2Value: 'SML 0.05 mg/kg；< 1,000 Da ≤ 5 mg/kg' },
      { aspect: '耐衝撃・携帯性', item1Value: 'ガラスは保護カバー推奨 | 鋼は割れず', item2Value: '軽量で落下割れに強い' },
    ],
    item1Pros: [
      '温かく脂肪分の多いミルクへナノ充填材・PLA 可塑剤・ポリアミドオリゴマーが移行しない',
      '煮沸消毒や食洗機に強く、傷やマイクロプラスチック発生の心配がない',
      'ベリー・柑橘・トマトなどの酸性離乳食でも注 32 リスクなし',
    ],
    item2Pros: [
      'EU 2026/2412 は産業部材向け（例：FCM 1086 PEEK 中の非ナノ炭素繊維 ≤ 40% w/w）を認可',
      '温度上限を守れば非乳幼児の常温・冷蔵携帯用途で軽量',
    ],
    useCases: [
      '70°C 調乳や母乳の温め：シリコンカバー付き Type 3.3 ホウケイ酸ガラスまたは 304 ステンレス。',
      '酸性フルーツ・トマト離乳食：注 32 リスクを避けガラスか 304 ステンレス。',
      '保育・外出用：304 ステンレス哺乳瓶、または認証医療グレード PPSU＋白金硬化シリコン乳首。',
    ],
    safetyNotes: [
      '規則 (EU) 2026/2412（2026-10-28 採択、10-29 公布、11-18 発効）が FCM 1086（> 100 nm 炭素繊維/PEEK ≤ 40%）、1087（ナノ CaCO₃）、1088（PLA エステル ≤ 15%、≤ 40°C/10 日）、1090（NMDA/MODA）を追加。',
      'FCM 1087（注 32）と 1090（SML 0.05 mg/kg、< 1,000 Da ≤ 5 mg/kg）は乳児用調製粉乳禁止（1090 は母乳も禁止）。',
      '市販容器に FCM 番号はほぼ書かれません（並行して EU 2026/2376 が再生プラ Type P/C DoC 追跡を強化）。',
      'ガラス瓶は授乳前に欠けやヒビがないか毎回点検してください。',
    ],
    faqs: [
      { question: 'EU 規則 2026/2412 で乳児用調製粉乳に禁止された物質は？', answer: 'FCM 1087（未被覆ナノ炭酸カルシウム）は調製粉乳で禁止、FCM 1090（NMDA/MODA）は調製粉乳と母乳の両方で禁止です。' },
      { question: '(EU) 2026/2412 はいつ発効しましたか？', answer: '2026年10月28日採択、10月29日公布、2026年11月18日に発効しました。' },
      { question: 'FCM 1088 を含む PLA カップに熱い飲み物は入りますか？', answer: 'いいえ。FCM 1088（無でん粉 PLA、≤ 15%、SML 0.05 mg/kg）は水・生鮮青果・酢で ≤ 40°C / 10 日までです（注 33）。' },
    ],
    relatedComparisons: ['solid-304-stainless-baby-bottle-vs-ppsu-baby-bottle', 'silicone-pouch-baby-bottle-vs-plastic-shell-baby-bottle', 'borosilicate-glass-vs-glazed-ceramic-baking-dish', 'tempered-glass-porcelain-vs-melamine-serving-tray'],
    relatedItems: ['/tools/baby-bottle-safety-checker/', '/tools/kitchen-plastic-leaching-checker/'],
    technicalSpecs: compareSpecs['borosilicate-glass-304-stainless-vs-filled-polymers-infant-formula'],
  },
  {
    slug: '304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150',
    category: 'container-material',
    item1: '304（18/8）ステンレス・無垢木製お玉',
    item2: '黒/濃色ナイロン（PA66）お玉（RASFF #2026.8150）',
    winner: 'item1',
    verdict: '煮立つスープや酸性ソースには 304（18/8）ステンレスと一体削り出し無垢木製のお玉が濃色ナイロン（PA66）を圧倒します。EU RASFF #2026.8150 警報（2026-09-15 マルタ通知・イタリア経由・中国原産）は流通済みキッチンお玉から第一級芳香族アミン（PAA）の移行を報告しました。',
    table: [
      { aspect: 'PAA 溶出リスク', item1Value: 'ゼロ（モノマー・アゾ染料なし）', item2Value: '警戒警報：EU RASFF #2026.8150' },
      { aspect: '(EU) 2020/1245 基準', item1Value: '適用外（不活性な鋼・無垢材）', item2Value: '規制 PAA は LOD 0.002 mg/kg；他合計 ≤ 0.01 mg/kg' },
      { aspect: 'EU 国境監視', item1Value: '一般的な金属・木製接触基準', item2Value: '(EU) 284/2011 で中港製品の検査書必須' },
      { aspect: '鍋縁・高温耐熱', item1Value: '304 鋼 > 500°C | 木は通常煮込み可', item2Value: '200–250°C 超で軟化・溶融リスク' },
      { aspect: 'ノンスティック適性', item1Value: '無垢木は傷つけず；鋼は金属鍋用', item2Value: '未溶融・無傷時のみ' },
      { aspect: '警報傾向の関連', item1Value: '無孔質で臭い・色移りに強い', item2Value: 'ヘラ #2026.9386 と同種の PAA 事例' },
    ],
    item1Pros: [
      '沸騰だし・油・トマトソースへの第一級芳香族アミン（PAA）溶出を完全に排除',
      '304 ステンレスは食洗機・強火対応で数十年変形しない',
      '無塗装無垢材（メープル・ブナ・オリーブ）はノンスティックを守り黒プラ片を出さない',
    ],
    item2Pros: [
      '軽量・安価で冷菜や冷製ドリンク向き',
      '低温・無傷であれば PTFE を傷つけにくい（認証白金シリコンが上位互換）',
    ],
    useCases: [
      '沸騰スープ・カレー・トマト煮込み・金属鍋：304（18/8）ステンレスお玉。',
      'フッ素樹脂鍋：一体無塗装無垢材または BfR XV / FDA § 177.2600 認証白金シリコンお玉。',
      '食材の重金属管理：土壌カドミウムの分散対策としてキノコ・トリュフの産地を多様化（例：2026-11-20 クロアチア国境却下 RASFF #2026.10341・中国産生トリュフ）。',
    ],
    safetyNotes: [
      'EU RASFF #2026.8150（2026-09-15、マルタ警報・イタリア経由・中国産）：EU 市場へ流通したお玉からの PAA 移行を通知。',
      '規則 (EU) 2020/1245 は規制 PAA を LOD 0.002 mg/kg 不検出、その他合計 ≤ 0.01 mg/kg に制限。規則 284/2011 が中国/香港製ポリアミドの国境検査書を義務化。',
      '熱い鍋縁にナイロンお玉を放置したり長時間酸性スープに浸けないでください。溶け・剥がれ・異臭があれば即廃棄。',
      '流通後警報 #2026.8150 と異なり、国境却下 #2026.10341（クロアチア、中国産生トリュフのカドミウム）は通関時に差し止められました。',
    ],
    faqs: [
      { question: 'EU RASFF #2026.8150 警報の概要は？', answer: '2026年9月15日にマルタがイタリア経由・中国原産のキッチンお玉からの PAA 移行を警報通知しました。' },
      { question: '#2026.8150 警報と #2026.10341 国境却下の違いは？', answer: '#2026.8150 は市場流通品の警報、#2026.10341（2026-11-20 クロアチア・生トリュフのカドミウム）は国境での輸入差し止めです。' },
      { question: '古い黒ナイロンお玉は何に買い替えるべきですか？', answer: '金属鍋は 304（18/8）ステンレス、フッ素加工鍋は一体無垢材または認証白金硬化シリコン（BfR XV / FDA § 177.2600）が安心です。' },
    ],
    relatedComparisons: ['stainless-steel-vs-nylon-cooking-ladle', '304-stainless-wood-vs-black-nylon-pa66-spatula', 'solid-hardwood-utensils-vs-black-nylon-utensils-paa', 'nylon-slotted-turner-vs-stainless-steel-turner'],
    relatedItems: ['/tools/kitchen-plastic-leaching-checker/', '/tools/product-recalls-scanner/'],
    technicalSpecs: compareSpecs['304-stainless-hardwood-vs-dark-nylon-pa66-ladle-rasff-2026-8150'],
  },
];

function upsertBatch(fileRel, additions) {
  const filePath = path.resolve(__dirname, '..', fileRel);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const filtered = data.filter((item) => !wave147Slugs.includes(item.slug));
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
  wave147Slugs,
  compareSpecs,
};
