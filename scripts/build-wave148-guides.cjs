#!/usr/bin/env node
/**
 * Wave 148: Publish 3 authoritative safety guides across 5 languages (221 -> 224 / 1,120 localized articles)
 * 1. commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide
 * 2. eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide
 * 3. efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide
 *
 * Idempotent & CRLF-safe.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-29';

function toolUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

function buildLang(lang) {
  const map = {
    en: {
      readTime: '6 min read',
      g1: {
        slug: 'commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide',
        title: 'Cold Hydrodynamic Cavitation (CHC) Safety Guide: 3-A 04-05, EHEDG & FDA PMO',
        excerpt: 'Verified engineering and regulatory guide to continuous cold hydrodynamic cavitation (CHC): cavitation number σ bounds, isenthalpic ΔT ≈ 0.025 °C/bar vs. shaft-work heating, 3-A 04-05/04-06 (Ra ≤ 0.8 µm / 32 µin), EHEDG Doc 8 & 17, OSHA 1910.95 noise, and FDA Grade A PMO / 21 CFR Part 120 limits.',
        intro: 'Continuous cold hydrodynamic cavitation (CHC) accelerates liquid foods through rotor-stator or venturi constrictions to collapse vapor micro-bubbles for simultaneous homogenization and microbial stress. Sound engineering requires separating empirical screening estimates from validated FDA/PMO thermal standards and avoiding wall-eroding choked flow.',
        sections: [
          { title: '1. FDA Grade "A" PMO & 21 CFR Part 120 Boundaries', type: 'regulation', boxText: 'Standalone CHC ≠ approved FDA PMO pasteurizer (HTST 72°C / 15 s) · Juice HACCP requires 5-log validation.', content: 'The FDA Grade "A" Pasteurized Milk Ordinance (PMO) defines milk pasteurization by strict time-temperature profiles such as HTST 72°C (161°F) for 15 seconds. Standalone ambient CHC is not currently accepted as a blanket PMO equivalent; commercial dairies typically deploy it as an inline homogenization or pre-treatment step upstream of thermal pasteurization. Acidic juice processors under 21 CFR Part 120 must validate a 5-log reduction of the pertinent pathogen through plant-specific challenge studies.' },
          { title: '2. Cavitation Number (σ) & Avoiding Choked Erosion', type: 'science', boxText: 'σ = (P_back − P_v) / ΔP · Active window ≈ 0.10–0.30 · Choked flashing hazard < 0.08.', content: 'Dimensionless cavitation number σ compares downstream backpressure headroom above vapor pressure (P_v) against driving differential pressure (ΔP ≈ 0.5 · ρ · v²). Optimal cloud collapse typically occurs near σ = 0.10–0.30 inside the fluid core. Dropping below σ = 0.08 triggers continuous vapor choking, ASTM G32 wall pitting (> 200 µm), metal particulate shedding, and loss of microbial lethality.' },
          { title: '3. Isenthalpic ΔT Floor vs. Real Shaft-Work Heating', type: 'science', boxText: 'ΔT_ideal = ΔP / (ρ · Cp) ≈ 0.025 °C/bar · Real rotary skid adds pump loss + rotor shear.', content: 'Pure isenthalpic pressure drop raises water-like food streams by only ~0.025 °C/bar (~0.36°C at 14.5 bar ΔP). Real skids run warmer because pump inefficiency (η ≈ 58%) and high-speed rotor shear inject sensible heat—for example, a 12 kW rotor-stator unit at 5,000 L/h adds ~2.1°C from shear for ~2.8°C total ΔT.' },
          { title: '4. 3-A 04-05/04-06 & EHEDG Doc 8 / Doc 17 Hardware', type: 'data', boxText: '3-A 04-05/04-06 baseline finish: Ra ≤ 0.8 µm (32 µin) · Optional EP ≤ 0.4 µm · FDA 21 CFR § 177.2600 seals.', content: 'Sanitary homogenizers and reciprocating fluid skids under 3-A 04-05/04-06 require a baseline stainless steel contact finish of Ra ≤ 0.8 µm (32 µin), self-draining zero-dead-leg geometry (EHEDG Doc 8 & 17), ASME B31.3 piping integrity, and FDA 21 CFR § 177.2600 elastomers. Electropolishing to Ra ≤ 0.4 µm (15 µin) is an optional upgrade, not the mandatory baseline floor.' },
          { title: '5. Pathogen Sensitivity: Listeria vs. E. coli', type: 'warning', boxText: 'Gram-positive Listeria resists single-pass cold shear better than Gram-negative E. coli.', content: 'Thick 20–30 nm peptidoglycan cell walls make Listeria monocytogenes harder to disrupt by standalone ambient mechanical cavitation than Gram-negative rods like E. coli O157:H7 or Salmonella. Pairing hydrodynamic cavitation with mild thermal holds or validated pasteurization closes survival gaps.' },
          { title: '6. Workplace Noise Controls (OSHA 29 CFR § 1910.95)', type: 'action', boxText: '85 dBA 8-hr TWA Action Level · 90 dBA PEL · Unbuffered choked valves can hit 98 dBA.', content: 'Violent cavity collapse radiates broadband ultrasonic and audible energy. Keep closed-loop PID backpressure valves calibrated, install replaceable tungsten-carbide inserts in orifice blocks, enclose high-pressure pumps, and enforce OSHA 29 CFR § 1910.95 hearing conservation whenever ambient levels reach 85 dBA.' }
        ],
        conclusion: 'Hydrodynamic cavitation excels at inline nano-homogenization and process intensification when kept inside σ = 0.10–0.30, built to 3-A 04-05/04-06 (Ra ≤ 0.8 µm) and EHEDG Doc 8/17, and paired with validated FDA PMO / 21 CFR Part 120 food safety controls.',
        faqs: [
          { question: 'Does cold hydrodynamic cavitation replace FDA PMO milk pasteurization?', answer: 'No. Standalone cold CHC is not approved as a blanket equivalent to HTST 72°C / 15 s under the FDA Grade "A" PMO.' },
          { question: 'What is the baseline surface roughness in 3-A 04-05/04-06?', answer: 'Ra ≤ 0.8 µm (32 µin) for stainless steel product-contact surfaces; Ra ≤ 0.4 µm electropolishing is optional.' },
          { question: 'What is the ideal isenthalpic temperature rise per bar in milk?', answer: 'Approximately 0.025 °C/bar (ΔP / [ρ · Cp]), before accounting for pump efficiency loss and rotor shear power.' },
          { question: 'Why is σ < 0.08 hazardous in CHC equipment?', answer: 'Vapor choking collapses bubbles against metal walls, causing ASTM G32 pitting, biofilm traps, metal shedding, and poor microbial kill.' },
          { question: 'Which OSHA noise thresholds govern cavitation skids?', answer: '29 CFR § 1910.95 sets an 85 dBA 8-hr TWA Action Level and 90 dBA Permissible Exposure Limit (PEL).' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler', name: 'Cold Hydrodynamic Cavitation Modeler', desc: 'Screen σ, ΔT, P_shock, OSHA SPL & 3-A basis.' },
          { slug: 'blender-blade-cavitation-safety-modeler', name: 'Blender Cavitation Safety Modeler', desc: 'Check consumer cup cavitation & steam risk.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Retort F₀ Sterilization Modeler', desc: 'Compare validated thermal lethality.' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide',
        title: 'EU Regulation 2026/2695: First Binding MOAH Limits Take Effect January 1, 2027',
        excerpt: 'Complete breakdown of the Dec 9, 2026 EU mineral oil package: Commission Regulation (EU) 2026/2695 (first binding C10–C50 MOAH limits, 0.50–10.0 mg/kg), Implementing Regulation (EU) 2026/2696 sampling rules, Recommendation (EU) 2026/2698 MOSH/MOAH monitoring, and practical home packaging swaps.',
        intro: 'On December 9, 2026, the European Union published its landmark mineral oil hydrocarbons legislation package, introducing the first-ever binding maximum levels for Mineral Oil Aromatic Hydrocarbons (MOAH) in food—most taking legal effect on January 1, 2027.',
        sections: [
          { title: '1. The 3-Part EU Legislative Package (Dec 9, 2026)', type: 'regulation', boxText: 'Reg. (EU) 2026/2695 (Binding MOAH MLs) · Reg. 2026/2696 (Sampling) · Rec. 2026/2698 (MOSH/MOAH monitoring).', content: 'Commission Regulation (EU) 2026/2695 amends Annex I of Regulation (EU) 2023/915 (new Section 5.5) with binding total MOAH (C10–C50) limits. Implementing Regulation (EU) 2026/2696 amends Regulation (EC) No 333/2007 to harmonize official sampling and analytical performance, while Recommendation (EU) 2026/2698 establishes 2026–2029 surveillance and indicative investigation triggers.' },
          { title: '2. Binding MOAH Thresholds (0.50–10.0 mg/kg)', type: 'data', boxText: 'Applies Jan 1, 2027 (phased step-downs 2028–2030) across oils, cereals, dairy, cocoa, spices & infant foods.', content: 'Maximum levels span roughly 0.50 mg/kg to 10.0 mg/kg depending on food category and fat/oil content—reflecting how lipophilic mineral oil fractions partition into fats, dry cereals, cocoa, and infant formulas. Certain high-risk categories face stepped-down thresholds extending through 2028 and 2030.' },
          { title: '3. Why MOAH Matters More Than MOSH', type: 'science', boxText: 'EFSA flags MOAH containing ≥ 3 aromatic rings as potentially genotoxic and carcinogenic.', content: 'Mineral oil hydrocarbons split into saturated hydrocarbons (MOSH), which can accumulate in tissues, and aromatic hydrocarbons (MOAH). Following EFSA’s 2023 updated risk assessment, MOAH fractions with three or more aromatic rings remain the priority concern due to potential genotoxicity and carcinogenicity, making dietary minimization urgent.' },
          { title: '4. How MOAH Enters Home Kitchens & Pantry Foods', type: 'warning', boxText: 'Main pathways: recycled-board inks, jute/sisal sacks, non-food-grade processing lubricants & drying exhaust.', content: 'Paperboard boxes made from recycled newspapers and printed cartons can release volatile C10–C24 mineral oil vapors directly into dry pasta, rice, flour, cereals, and takeout pizza—even across thin paper inner bags. Processing machinery lubricants and harvest exhaust also contribute.' },
          { title: '5. Regulation (EU) 2026/2696 & Analytical Enforcement', type: 'regulation', boxText: 'Harmonized LC-GC-FID / GC×GC testing replaces uneven national interpretations under Art. 14.', content: 'Previously, member states relied on non-binding SCoPAFF statements and Article 14 of Regulation (EC) No 178/2002. Starting January 1, 2027, legally enforceable tolerances paired with Regulation 2026/2696 sampling rules eliminate guesswork for border inspections and brand recalls.' },
          { title: '6. Practical Home Swaps to Cut MOAH Exposure', type: 'action', boxText: 'Decant dry grains/cereals into glass or 304 stainless · Avoid hot fatty foods in unlined recycled cartons.', content: 'Transfer bulk rice, oats, pasta, and cocoa out of printed cardboard into airtight borosilicate glass jars or 304 stainless canisters. Avoid storing hot oily takeout or baking directly inside unlined recycled paperboard boxes; look for virgin-fiber or functional-barrier inner liners when buying pantry staples.' }
        ],
        conclusion: 'Regulation (EU) 2026/2695 transforms MOAH control from advisory statements into binding law on January 1, 2027. At home, moving dry staples and hot fatty leftovers out of printed recycled cardboard into glass or stainless steel eliminates one of the easiest-to-avoid exposure routes.',
        faqs: [
          { question: 'When do binding EU MOAH maximum levels take effect?', answer: 'Most maximum levels under Commission Regulation (EU) 2026/2695 apply January 1, 2027, with phased step-downs into 2028 and 2030 for specific categories.' },
          { question: 'What range of maximum levels does Regulation (EU) 2026/2695 set?', answer: 'Binding total MOAH (C10–C50) limits generally span 0.50 mg/kg to 10.0 mg/kg depending on food matrix and fat/oil content.' },
          { question: 'What do Regulations 2026/2696 and Recommendation 2026/2698 do?', answer: '2026/2696 harmonizes official MOSH/MOAH sampling and lab criteria (amending Reg. 333/2007); 2026/2698 sets 2026–2029 surveillance and indicative levels.' },
          { question: 'Why is MOAH considered higher risk than MOSH?', answer: 'EFSA flags MOAH containing three or more aromatic rings as potentially genotoxic and carcinogenic.' },
          { question: 'How can households reduce mineral oil migration from packaging?', answer: 'Transfer dry foods from printed recycled cardboard into glass or 304 stainless containers and keep hot oily foods out of unlined recycled cartons.' }
        ],
        tools: [
          { slug: 'food-contact-migration-predictor', name: 'Food Contact Migration Predictor', desc: 'Model heat, fat & packaging transfer limits.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Kitchen Plastic Leaching Checker', desc: 'Compare liners, films & glass alternatives.' },
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track EU RASFF, FDA & CPSC alerts.' }
        ]
      },
      g3: {
        slug: 'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide',
        title: 'EFSA 2026 Bisphenols Guidance (e10368): Closing the "BPA-Free" Loophole',
        excerpt: 'Guide to EFSA Journal 2026;24(10):e10368 (published Oct 16, 2026; DOI 10.2903/j.efsa.2026.10368), backing Commission Regulation (EU) 2024/3190 by requiring immunotoxicity, metabolic, toxicokinetic, and reproductive data even below 0.05 mg/kg—covering unclassified BPA substitutes too.',
        intro: '"BPA-free" labels have long encouraged manufacturers to swap Bisphenol A for structurally similar analogues like BPS, BPF, or BPAF. On October 16, 2026, EFSA published landmark guidance (e10368) shutting down that regrettable-substitution loophole for European food-contact materials.',
        sections: [
          { title: '1. Exact Citation & Link to Reg. (EU) 2024/3190', type: 'regulation', boxText: 'EFSA Journal 2026;24(10):e10368 · Published Oct 16, 2026 · DOI: 10.2903/j.efsa.2026.10368.', content: 'Titled "Guidance on the data requirements for the safety assessment of bisphenols and bisphenol derivatives other than Bisphenol A (BPA)", EFSA e10368 operationally backs Commission Regulation (EU) 2024/3190—which bans BPA in EU food-contact coatings, plastics, adhesives, and silicones and restricts other hazardous bisphenols.' },
          { title: '2. Shattering the < 0.05 mg/kg Low-Migration Shortcut', type: 'data', boxText: 'Even below 0.05 mg/kg food migration, full multi-endpoint toxicology is now required.', content: 'Traditionally, EU food-contact dossiers scaled toxicological testing sharply down when migration fell below 0.05 mg/kg food. Because bisphenols exhibit endocrine, immune, and metabolic effects at ultra-low doses, EFSA now demands toxicokinetics, immunotoxicity, developmental/reproductive toxicity, and metabolic data alongside genotoxicity even at trace levels below 0.05 mg/kg.' },
          { title: '3. Preventing "Regrettable Substitution"', type: 'warning', boxText: 'Applies to CLP-classified hazardous bisphenols AND unclassified structural analogues.', content: 'Importantly, EFSA explicitly states that these heightened data requirements also extend to bisphenols and derivatives that are not yet formally classified under CLP Regulation (EC) No 1272/2008. Manufacturers can no longer swap BPA for an unstudied cousin simply because it lacks a hazard label.' },
          { title: '4. Endocrine, Immune & Metabolic Endpoints Explained', type: 'science', boxText: 'Extended reproductive toxicity + immunotoxicity + metabolic screening address low-dose risks.', content: 'EFSA’s earlier BPA reassessment highlighted immune-system effects (Th17 cell proliferation) at nanogram-scale intakes. Extending those endpoints across BPS, BPF, BPAF, and BADGE derivatives ensures substitute can liners, seals, and clear rigid plastics are screened for real-world chronic exposure.' },
          { title: '5. Why "BPA-Free" Alone No Longer Means Safe', type: 'warning', boxText: 'BPA-free polycarbonate alternatives or epoxy liners may contain unassessed bisphenols or oligomers.', content: 'Shoppers often assume a "BPA-Free" sticker guarantees inertness. Unless a brand specifies bisphenol-free polyester/acrylic liners, Type 3.3 borosilicate glass, or 304 stainless steel, trace migration of alternative bisphenols or non-intentionally added substances (NIAS) can accelerate with heat, dishwashers, and acidic tomato sauces.' },
          { title: '6. Zero-Bisphenol Kitchen Upgrade Checklist', type: 'action', boxText: 'Prioritize borosilicate glass, 304 stainless steel & ceramic for hot, fatty, acidic & infant foods.', content: 'Switch acidic canned foods and baby feeding vessels to glass jars, Tetra/paperboard cartons where appropriate, Type 3.3 borosilicate bottles, and 304 (18/8) stainless steel storage. Avoid microwaving any rigid plastic labeled "BPA-free" with soups or tomato sauces.' }
        ],
        conclusion: 'EFSA e10368 raises the scientific bar against regrettable bisphenol swaps—even below 0.05 mg/kg migration. For home kitchens, skipping plastic guesswork in favor of glass, ceramic, and 304 stainless steel delivers immediate protection regardless of which bisphenol analogue sits on a factory spec sheet.',
        faqs: [
          { question: 'When was EFSA bisphenols guidance e10368 published?', answer: 'October 16, 2026 in EFSA Journal 2026;24(10):e10368 (DOI: 10.2903/j.efsa.2026.10368).' },
          { question: 'What changed for substances migrating below 0.05 mg/kg?', answer: 'EFSA now requires toxicokinetics, immunotoxicity, developmental/reproductive toxicity, and metabolic data alongside genotoxicity even below 0.05 mg/kg.' },
          { question: 'Does e10368 cover unclassified bisphenols not yet on the CLP hazard list?', answer: 'Yes. Extending full requirements to unclassified bisphenols prevents manufacturers from swapping BPA for unassessed analogues.' },
          { question: 'Which EU law does EFSA e10368 support?', answer: 'Commission Regulation (EU) 2024/3190, banning BPA and restricting hazardous bisphenols in food-contact materials.' },
          { question: 'What are the safest BPA-free alternatives for hot acidic food?', answer: 'Type 3.3 borosilicate glass, vitrified ceramic/porcelain, and 304 (18/8) stainless steel.' }
        ],
        tools: [
          { slug: 'canned-food-bpa-leaching-modeler', name: 'Canned Food BPA Leaching Modeler', desc: 'Check acidity, liner chemistry & heating risk.' },
          { slug: 'baby-bottle-safety-checker', name: 'Baby Bottle Safety Checker', desc: 'Compare glass, stainless & sterilizing heat.' },
          { slug: 'food-contact-migration-predictor', name: 'Food Contact Migration Predictor', desc: 'Model EU migration tiers & 0.05 mg/kg SML.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide',
        title: 'Guía CHC: Cavitación Hidrodinámica Fría, 3-A 04-05, EHEDG y FDA PMO',
        excerpt: 'Guía técnica de cavitación hidrodinámica fría (CHC): límites σ, piso isoentálpico ΔT ≈ 0,025 °C/bar vs. trabajo de eje, 3-A 04-05/04-06 (Ra ≤ 0,8 µm), ruido OSHA 1910.95 y límites FDA PMO.',
        intro: 'La cavitación hidrodinámica fría continua (CHC) acelera líquidos alimentarios para colapsar microburbujas y lograr homogeneización y estrés microbiano. La ingeniería rigurosa distingue estimaciones empíricas de la pasteurización FDA PMO validada.',
        sections: [
          { title: '1. Límites FDA Grado "A" PMO y 21 CFR Parte 120', type: 'regulation', boxText: 'CHC sola ≠ pasteurización PMO (HTST 72°C / 15 s) · Zumos requieren 5-log validado.', content: 'El FDA PMO define la pasteurización mediante tiempo y temperatura (72°C / 15 s). La CHC fría autónoma no tiene aprobación general equivalente; se usa como pretratamiento u homogeneización.' },
          { title: '2. Número de Cavitación (σ) y Erosión por Choking', type: 'science', boxText: 'σ = (P_descarga − P_v) / ΔP · Óptimo 0,10–0,30 · Peligro < 0,08.', content: 'Por debajo de σ = 0,08 aparece vaporización continua, picaduras ASTM G32 y pérdida de eficacia microbiana.' },
          { title: '3. Piso Isoentálpico vs. Calor Real de Eje', type: 'science', boxText: 'ΔT_ideal ≈ 0,025 °C/bar · Rotor + bomba suman calor sensible.', content: 'A 14,5 bar ΔP, el piso ideal es ~0,36°C; con η = 58% y 12 kW de rotor alcanza ~2,8°C a 5.000 L/h.' },
          { title: '4. Hardware 3-A 04-05/04-06 y EHEDG Doc 8/17', type: 'data', boxText: 'Acabado base 3-A: Ra ≤ 0,8 µm (32 µin) · Sellos FDA § 177.2600.', content: 'El electropulido Ra ≤ 0,4 µm es mejora opcional, no el requisito mínimo 3-A.' },
          { title: '5. Listeria vs. E. coli', type: 'warning', boxText: 'Gram(+) resiste más que Gram(−) en paso único frío.', content: 'Combinar con calor moderado o pasteurización validada cierra brechas de supervivencia.' },
          { title: '6. Ruido Laboral OSHA 29 CFR § 1910.95', type: 'action', boxText: '85 dBA acción · 90 dBA PEL 8 h.', content: 'Use válvulas de diafragma PID, insertos de carburo de tungsteno y cabinas acústicas.' }
        ],
        conclusion: 'La CHC destaca en nanohomogeneización en línea cuando opera en σ = 0,10–0,30 bajo diseño 3-A 04-05/04-06 y controles FDA validados.',
        faqs: [
          { question: '¿Sustituye la CHC al HTST del FDA PMO?', answer: 'No; la CHC fría autónoma no está aprobada como sustituto general del PMO.' },
          { question: '¿Qué Ra exige 3-A 04-05/04-06?', answer: 'Ra ≤ 0,8 µm (32 µin) como base; Ra ≤ 0,4 µm electropulido es opcional.' },
          { question: '¿Cuál es el aumento ideal por bar?', answer: 'Aprox. 0,025 °C/bar antes de pérdidas de bomba y cizalla del rotor.' },
          { question: '¿Por qué es peligroso σ < 0,08?', answer: 'Genera estrangulamiento, picaduras ASTM G32, biofilm y caída de letalidad.' },
          { question: '¿Qué límites OSHA de ruido aplican?', answer: '85 dBA (acción) y 90 dBA (PEL TWA 8 h) bajo 29 CFR § 1910.95.' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler', name: 'Simulador CHC', desc: 'Evalúe σ, ΔT, ruido y 3-A.' },
          { slug: 'blender-blade-cavitation-safety-modeler', name: 'Cavitación en Licuadoras', desc: 'Revise presión y vapor doméstico.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Autoclave F₀', desc: 'Compare letalidad térmica validada.' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide',
        title: 'Reglamento UE 2026/2695: Primeros Límites Vinculantes de MOAH (1 ene 2027)',
        excerpt: 'Análisis del paquete UE del 9 dic 2026: Reg. (UE) 2026/2695 (MOAH C10–C50, 0,50–10,0 mg/kg desde 1 ene 2027), muestreo 2026/2696 y monitoreo MOSH/MOAH 2026/2698.',
        intro: 'El 9 de diciembre de 2026 la UE publicó los primeros límites máximos legalmente vinculantes para hidrocarburos aromáticos de aceites minerales (MOAH) en alimentos, aplicables desde el 1 de enero de 2027.',
        sections: [
          { title: '1. Paquete Legislativo de 3 Partes', type: 'regulation', boxText: 'Reg. 2026/2695 (MOAH) · Reg. 2026/2696 (Muestreo) · Rec. 2026/2698 (Vigilancia).', content: 'Modifica el Anexo I de (UE) 2023/915 (Sección 5.5) y las reglas de muestreo de (CE) 333/2007.' },
          { title: '2. Topes MOAH (0,50–10,0 mg/kg)', type: 'data', boxText: 'Vigencia 1 ene 2027 con reducciones escalonadas 2028–2030.', content: 'Cubre aceites, cereales, lácteos, cacao, especias y alimentos infantiles según contenido graso.' },
          { title: '3. Por Qué Preocupa Más el MOAH', type: 'science', boxText: 'EFSA alerta sobre MOAH de ≥ 3 anillos aromáticos (genotóxicos/carcinógenos).', content: 'Minimizar la exposición dietética es prioridad científica europea.' },
          { title: '4. Vías de Entrada desde Envases', type: 'warning', boxText: 'Tintas de cartón reciclado, sacos de yute y lubricantes.', content: 'Vapores C10–C24 migran hacia pasta, arroz, harina y pizza caliente.' },
          { title: '5. Aplicación Oficial Harmonizada', type: 'regulation', boxText: 'Reg. 2026/2696 unifica pruebas LC-GC-FID en frontera.', content: 'Sustituye criterios nacionales desiguales.' },
          { title: '6. Cambios Seguros en Casa', type: 'action', boxText: 'Pase granos secos a vidrio o acero 304.', content: 'Evite guardar alimentos grasos calientes en cartón reciclado sin barrera.' }
        ],
        conclusion: 'Desde enero de 2027 el control de MOAH es ley vinculante en la UE; en casa, vidrio y acero 304 eliminan la migración desde cartón reciclado.',
        faqs: [
          { question: '¿Cuándo aplican los límites de MOAH?', answer: 'La mayoría el 1 de enero de 2027, con fases hasta 2028 y 2030.' },
          { question: '¿Qué rango fija (UE) 2026/2695?', answer: 'Entre 0,50 y 10,0 mg/kg de MOAH total (C10–C50) según matriz.' },
          { question: '¿Qué regula (UE) 2026/2696?', answer: 'Muestreo y criterios analíticos oficiales para MOSH/MOAH.' },
          { question: '¿Por qué es más riesgoso el MOAH?', answer: 'Fracciones con ≥ 3 anillos aromáticos son potencialmente genotóxicas y carcinógenas.' },
          { question: '¿Cómo reducir MOAH en casa?', answer: 'Guarde cereales secos en vidrio o acero inoxidable 304.' }
        ],
        tools: [
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migración', desc: 'Modele envases, calor y grasa.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Compare barreras y vidrio.' },
          { slug: 'product-recalls-scanner', name: 'Escáner de Alertas', desc: 'Consulte alertas RASFF, FDA y CPSC.' }
        ]
      },
      g3: {
        slug: 'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide',
        title: 'Guía EFSA 2026 de Bisfenoles (e10368): Fin al Vacío "Sin BPA"',
        excerpt: 'Resumen de EFSA Journal 2026;24(10):e10368 (16 oct 2026): exige datos inmunotóxicos, metabólicos y reproductivos bajo 0,05 mg/kg incluso para análogos no clasificados.',
        intro: 'El 16 de octubre de 2026 la EFSA publicó la guía e10368 para frenar la "sustitución lamentable" de BPA por análogos como BPS o BPF sin datos toxicológicos completos.',
        sections: [
          { title: '1. Cita Oficial y Reglamento (UE) 2024/3190', type: 'regulation', boxText: 'EFSA Journal 2026;24(10):e10368 · DOI 10.2903/j.efsa.2026.10368.', content: 'Respalda la prohibición europea del BPA en materiales en contacto con alimentos.' },
          { title: '2. Fin del Atajo < 0,05 mg/kg', type: 'data', boxText: 'Exige toxicocinética, inmunotoxicidad y reproducción incluso bajo 0,05 mg/kg.', content: 'Cierra la antigua exención de datos mínimos en bajas migraciones.' },
          { title: '3. Incluye Bisfenoles No Clasificados', type: 'warning', boxText: 'Evita sustituir BPA por análogos sin etiqueta CLP.', content: 'Todos los derivados estructurales afrontan el mismo escrutinio.' },
          { title: '4. Efectos Endocrinos e Inmunitarios', type: 'science', boxText: 'Dosis bajas pueden alterar inmunidad y metabolismo.', content: 'Evalúa exposición crónica realista en latas, sellos y polímeros.' },
          { title: '5. Por Qué "Sin BPA" No Basta', type: 'warning', boxText: 'El calor ácido acelera liberación de sustitutos no evaluados.', content: 'Verifique el material real en lugar del reclamo frontal.' },
          { title: '6. Lista de Compra Sin Bisfenoles', type: 'action', boxText: 'Vidrio borosilicato, cerámica y acero 304.', content: 'No caliente en microondas plásticos con salsas ácidas.' }
        ],
        conclusion: 'EFSA e10368 cierra el vacío regulatorio de los sustitutos del BPA; vidrio y acero 304 ofrecen seguridad directa en cocina.',
        faqs: [
          { question: '¿Cuándo se publicó EFSA e10368?', answer: 'El 16 de octubre de 2026 en EFSA Journal.' },
          { question: '¿Qué cambia bajo 0,05 mg/kg?', answer: 'Exige estudios de inmunotoxicidad, metabolismo, toxicocinética y reproducción.' },
          { question: '¿Incluye bisfenoles sin clasificar?', answer: 'Sí, para evitar sustituciones lamentables.' },
          { question: '¿Qué norma apoya e10368?', answer: 'El Reglamento (UE) 2024/3190 sobre bisfenoles en FCM.' },
          { question: '¿Qué material elegir para comida caliente ácida?', answer: 'Vidrio borosilicato, cerámica vitrificada o acero 304.' }
        ],
        tools: [
          { slug: 'canned-food-bpa-leaching-modeler', name: 'Simulador BPA en Latas', desc: 'Evalúe acidez y recubrimientos.' },
          { slug: 'baby-bottle-safety-checker', name: 'Verificador de Biberones', desc: 'Compare vidrio y acero 304.' },
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migración', desc: 'Analice el umbral de 0,05 mg/kg.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide',
        title: 'Guia CHC: Cavitação Hidrodinâmica Fria, 3-A 04-05, EHEDG e FDA PMO',
        excerpt: 'Guia técnico de CHC contínua: janela σ, piso isoentálpico ΔT ≈ 0,025 °C/bar vs. trabalho real, 3-A 04-05/04-06 (Ra ≤ 0,8 µm), ruído OSHA 1910.95 e limites FDA PMO.',
        intro: 'A cavitação hidrodinâmica fria (CHC) colapsa microbolhas para homogeneização e estresse microbiano. Boas práticas separam modelos empíricos da pasteurização FDA PMO validada.',
        sections: [
          { title: '1. Limites FDA Grau "A" PMO e 21 CFR 120', type: 'regulation', boxText: 'CHC isolada ≠ pasteurização PMO (HTST 72°C / 15 s) · Sucos exigem 5-log validado.', content: 'A CHC fria não substitui sozinha o HTST aprovado pelo PMO; atua como pré-tratamento ou homogeneização.' },
          { title: '2. Número σ e Erosão por Choking', type: 'science', boxText: 'σ = (P_jusante − P_v) / ΔP · Ideal 0,10–0,30 · Perigo < 0,08.', content: 'Abaixo de 0,08 surgem bloqueio de vapor, pitting ASTM G32 e queda letal.' },
          { title: '3. Piso Isoentálpico vs. Calor de Eixo', type: 'science', boxText: 'ΔT_ideal ≈ 0,025 °C/bar · Bomba + rotor elevam calor sensível.', content: 'A 14,5 bar ΔP, piso ~0,36°C; com η = 58% e rotor 12 kW chega a ~2,8°C a 5.000 L/h.' },
          { title: '4. Hardware 3-A 04-05/04-06 e EHEDG 8/17', type: 'data', boxText: 'Base 3-A: Ra ≤ 0,8 µm (32 µin) · Vedações FDA § 177.2600.', content: 'Eletropolimento Ra ≤ 0,4 µm é melhoria opcional.' },
          { title: '5. Listeria vs. E. coli', type: 'warning', boxText: 'Gram(+) resiste mais ao cisalhamento frio isolado.', content: 'Associar calor leve ou pasteurização fecha lacunas de segurança.' },
          { title: '6. Ruído OSHA 29 CFR § 1910.95', type: 'action', boxText: '85 dBA ação · 90 dBA PEL 8 h.', content: 'Adote válvulas PID, insertos de carbeto e enclausuramento acústico.' }
        ],
        conclusion: 'A CHC brilha em nano-homogeneização quando mantida em σ = 0,10–0,30 sob projeto 3-A 04-05/04-06 e validação regulatória.',
        faqs: [
          { question: 'CHC substitui HTST no FDA PMO?', answer: 'Não. CHC fria isolada não é equivalente PMO aprovado.' },
          { question: 'Qual acabamento exige 3-A 04-05/04-06?', answer: 'Ra ≤ 0,8 µm (32 µin); Ra ≤ 0,4 µm é opcional.' },
          { question: 'Qual o ΔT ideal por bar?', answer: 'Aprox. 0,025 °C/bar antes de perdas da bomba e rotor.' },
          { question: 'Por que σ < 0,08 é crítico?', answer: 'Causa choking, pitting ASTM G32, biofilme e falha microbiana.' },
          { question: 'Quais limites de ruído OSHA valem?', answer: '85 dBA (ação) e 90 dBA (PEL 8 h) sob 29 CFR § 1910.95.' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler', name: 'Simulador CHC', desc: 'Analise σ, ΔT, ruído e 3-A.' },
          { slug: 'blender-blade-cavitation-safety-modeler', name: 'Cavitação em Liquidificador', desc: 'Verifique pressão e vapor.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Autoclave F₀', desc: 'Compare letalidade térmica validada.' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide',
        title: 'Regulamento UE 2026/2695: Primeiros Limites de MOAH em 1º de Janeiro de 2027',
        excerpt: 'Resumo do pacote UE de 9 dez 2026: Reg. 2026/2695 (MOAH C10–C50, 0,50–10,0 mg/kg), amostragem 2026/2696 e monitoramento MOSH/MOAH 2026/2698.',
        intro: 'Em 9 de dezembro de 2026 a UE publicou os primeiros limites máximos vinculantes para MOAH em alimentos, aplicáveis em 1º de janeiro de 2027.',
        sections: [
          { title: '1. Pacote Legislativo Triplo', type: 'regulation', boxText: 'Reg. 2026/2695 (MOAH) · Reg. 2026/2696 (Amostragem) · Rec. 2026/2698.', content: 'Altera Anexo I de (UE) 2023/915 (Seção 5.5) e amostragem (CE) 333/2007.' },
          { title: '2. Tetos MOAH (0,50–10,0 mg/kg)', type: 'data', boxText: 'Aplicação em 1 jan 2027; reduções até 2028–2030.', content: 'Abrange óleos, cereais, laticínios, cacau, especiarias e alimentos infantis.' },
          { title: '3. Risco Genotóxico do MOAH', type: 'science', boxText: 'MOAH com ≥ 3 anéis aromáticos preocupam a EFSA.', content: 'Prioridade é minimizar ingestão dietética.' },
          { title: '4. Contaminação via Embalagens', type: 'warning', boxText: 'Tintas de papelão reciclado e lubrificantes.', content: 'Fração C10–C24 migra para massas, arroz e pizzas quentes.' },
          { title: '5. Fiscalização Harmonizada', type: 'regulation', boxText: 'Reg. 2026/2696 padroniza LC-GC-FID.', content: 'Substitui interpretações nacionais divergentes.' },
          { title: '6. Trocas Práticas na Cozinha', type: 'action', boxText: 'Transfira secos para vidro ou aço 304.', content: 'Evite alimentos gordurosos quentes em papelão reciclado sem barreira.' }
        ],
        conclusion: 'A partir de janeiro de 2027 MOAH passa a ter limite legal na UE; vidro e aço 304 cortam a migração de papelão reciclado em casa.',
        faqs: [
          { question: 'Quando entram em vigor os limites MOAH?', answer: '1º de janeiro de 2027, com escalonamentos até 2028–2030.' },
          { question: 'Qual faixa foi fixada por 2026/2695?', answer: 'De 0,50 a 10,0 mg/kg de MOAH total (C10–C50).' },
          { question: 'O que faz 2026/2696?', answer: 'Define amostragem e critérios laboratoriais oficiais para MOSH/MOAH.' },
          { question: 'Por que MOAH é mais crítico que MOSH?', answer: 'Frações ≥ 3 anéis têm alerta de genotoxicidade e carcinogenicidade.' },
          { question: 'Como reduzir exposição em casa?', answer: 'Guarde grãos e cereais em potes de vidro ou aço inox 304.' }
        ],
        tools: [
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migração', desc: 'Modele calor, gordura e embalagens.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Compare filmes e vidro.' },
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Acompanhe alertas RASFF, FDA e CPSC.' }
        ]
      },
      g3: {
        slug: 'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide',
        title: 'Guia EFSA 2026 de Bisfenóis (e10368): Fim da Brecha "Sem BPA"',
        excerpt: 'EFSA Journal 2026;24(10):e10368 (16 out 2026): exige dados imunotóxicos, metabólicos e reprodutivos abaixo de 0,05 mg/kg até para análogos não classificados.',
        intro: 'Em 16 de outubro de 2026 a EFSA publicou o guia e10368 para impedir substituições lamentáveis de BPA por BPS ou BPF sem avaliação completa.',
        sections: [
          { title: '1. Citação e Reg. (UE) 2024/3190', type: 'regulation', boxText: 'EFSA Journal 2026;24(10):e10368 · DOI 10.2903/j.efsa.2026.10368.', content: 'Sustenta a proibição europeia do BPA em materiais de contato alimentar.' },
          { title: '2. Fim do Atalho < 0,05 mg/kg', type: 'data', boxText: 'Exige toxicocinética, imunotoxicidade e reprodução abaixo de 0,05 mg/kg.', content: 'Fecha brechas históricas de testes mínimos.' },
          { title: '3. Abrange Análogos Não Classificados', type: 'warning', boxText: 'Bloqueia troca por bisfenóis sem rótulo CLP.', content: 'Derivados estruturais exigem o mesmo nível de prova.' },
          { title: '4. Riscos Imunes e Metabólicos', type: 'science', boxText: 'Doses traço podem impactar imunidade e metabolismo.', content: 'Avalia exposição crônica realista.' },
          { title: '5. "Livre de BPA" Não Garante Inércia', type: 'warning', boxText: 'Calor ácido acelera migração de substitutos.', content: 'Verifique sempre o material do recipiente.' },
          { title: '6. Checklist Sem Bisfenóis', type: 'action', boxText: 'Vidro borossilicato, cerâmica e aço 304.', content: 'Evite micro-ondas em plásticos rígidos com molhos ácidos.' }
        ],
        conclusion: 'EFSA e10368 eleva o rigor contra substitutos do BPA; vidro e aço 304 protegem sua cozinha sem depender de rótulos.',
        faqs: [
          { question: 'Quando foi publicado EFSA e10368?', answer: '16 de outubro de 2026.' },
          { question: 'O que muda abaixo de 0,05 mg/kg?', answer: 'Passa a exigir imunotoxicidade, metabolismo, toxicocinética e reprodução.' },
          { question: 'Inclui bisfenóis não classificados?', answer: 'Sim, para evitar substituições lamentáveis.' },
          { question: 'Qual lei europeia apoia?', answer: 'Regulamento (UE) 2024/3190.' },
          { question: 'Melhor material para molhos quentes?', answer: 'Vidro borossilicato, cerâmica vitrificada ou aço 304.' }
        ],
        tools: [
          { slug: 'canned-food-bpa-leaching-modeler', name: 'Simulador BPA em Latas', desc: 'Analise acidez e vernizes.' },
          { slug: 'baby-bottle-safety-checker', name: 'Verificador de Mamadeiras', desc: 'Compare vidro e aço 304.' },
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migração', desc: 'Avalie o limite de 0,05 mg/kg.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide',
        title: '冷态水力空化 (CHC) 安全指南：3-A 04-05、EHEDG 与 FDA PMO 边界',
        excerpt: '连续冷态水力空化（CHC）核查指南：σ 区间、ΔT ≈ 0.025 °C/bar 等焓底线与轴功温升、3-A 04-05/04-06（Ra ≤ 0.8 µm）、OSHA 1910.95 噪声与 FDA PMO 巴氏法规。',
        intro: '冷态水力空化（CHC）利用微气泡溃灭实现液体均质化与物理杀菌辅助。规范工程必须区分经验估算与 FDA PMO 法定热力巴氏杀菌标准。',
        sections: [
          { title: '1. FDA Grade "A" PMO 与 21 CFR 120 边界', type: 'regulation', boxText: '单独 CHC ≠ PMO 巴氏杀菌（HTST 72°C / 15 s）· 果汁需 5-log 挑战验证。', content: '冷态 CHC 尚未获批作为牛奶 HTST 通用替代，通常用作热杀菌前预处理或在线均质。' },
          { title: '2. 空化数 (σ) 与壅塞点蚀', type: 'science', boxText: 'σ = (P_背压 − P_v) / ΔP · 最佳 0.10–0.30 · 危险 < 0.08。', content: '低于 0.08 会引发蒸气壅塞、ASTM G32 点蚀与金属脱落。' },
          { title: '3. 等焓底线 vs. 实际轴功温升', type: 'science', boxText: 'ΔT_ideal ≈ 0.025 °C/bar · 泵损与转子剪切另增温。', content: '14.5 bar 下理想温升约 0.36°C，叠加 η = 58% 与 12 kW 转子后在 5,000 L/h 达 ~2.8°C。' },
          { title: '4. 3-A 04-05/04-06 与 EHEDG 8/17', type: 'data', boxText: '3-A 基准粗糙度 Ra ≤ 0.8 µm（32 µin）· FDA § 177.2600 密封。', content: '电解抛光 Ra ≤ 0.4 µm 为可选高阶升级。' },
          { title: '5. 李斯特菌与大肠杆菌敏感度差异', type: 'warning', boxText: '革兰氏阳性菌对单级冷态剪切耐受更高。', content: '需结合温和热保持或经验证杀菌工艺。' },
          { title: '6. OSHA 29 CFR § 1910.95 噪声防护', type: 'action', boxText: '85 dBA 行动值 · 90 dBA 8h PEL。', content: '配置 PID 背压隔膜阀、碳化钨镶件与隔音罩。' }
        ],
        conclusion: '将 CHC 控制在 σ = 0.10–0.30 并满足 3-A 04-05/04-06（Ra ≤ 0.8 µm）与验证法规，方可安全发挥纳米均质优势。',
        faqs: [
          { question: 'CHC 能否替代 FDA PMO 牛奶杀菌？', answer: '不能，单独冷态 CHC 未获批替代 HTST 72°C / 15 s。' },
          { question: '3-A 04-05/04-06 基准粗糙度是多少？', answer: 'Ra ≤ 0.8 µm（32 µin）；Ra ≤ 0.4 µm 为可选配置。' },
          { question: '理想每 bar 温升是多少？', answer: '约 0.025 °C/bar（未计泵损与转子热）。' },
          { question: '为何 σ < 0.08 危险？', answer: '导致蒸气壅塞、点蚀坑、生物膜与杀菌失效。' },
          { question: '适用哪些 OSHA 噪声限值？', answer: '85 dBA 行动值与 90 dBA 8h PEL。' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler', name: '冷态 CHC 模拟器', desc: '筛查 σ、ΔT、噪声与 3-A 基准。' },
          { slug: 'blender-blade-cavitation-safety-modeler', name: '破壁机空化安全', desc: '排查杯体蒸汽与泄压风险。' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: '杀菌釜 F₀ 模拟', desc: '对比经验证热致死率。' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide',
        title: '欧盟法规 2026/2695：首批强制 MOAH 限量 2027 年 1 月 1 日生效',
        excerpt: '解读 2026 年 12 月 9 日欧盟矿物油新规包：2026/2695（MOAH C10–C50 强制上限 0.50–10.0 mg/kg）、2026/2696 采样规则及 2026/2698 监测建议。',
        intro: '2026 年 12 月 9 日，欧盟发布首批具有法律约束力的食品芳香烃矿物油（MOAH）最大残留限量，绝大多数于 2027 年 1 月 1 日正式实施。',
        sections: [
          { title: '1. 三大配套法规框架', type: 'regulation', boxText: '2026/2695（MOAH 强制上限）· 2026/2696（采样）· 2026/2698（监测）。', content: '修订 (EU) 2023/915 附录 I 第 5.5 节与 (EC) 333/2007 采样规范。' },
          { title: '2. MOAH 强制范围（0.50–10.0 mg/kg）', type: 'data', boxText: '2027 年 1 月 1 日生效，部分品类分阶段收紧至 2028–2030。', content: '涵盖油脂、谷物、乳品、可可、香料与婴幼儿食品。' },
          { title: '3. 为何重点管控 MOAH', type: 'science', boxText: '含 ≥ 3 个芳环的 MOAH 存在基因毒性与致癌风险。', content: 'EFSA 建议尽可能降低膳食摄入。' },
          { title: '4. 厨房包装迁移来源', type: 'warning', boxText: '再生纸板油墨、麻袋与非食品级润滑油。', content: 'C10–C24 挥发物可迁入意面、大米、面粉和热披萨。' },
          { title: '5. 统一执法检测', type: 'regulation', boxText: '2026/2696 统一 LC-GC-FID 等分析与采样标准。', content: '消除各国此前标准不一的问题。' },
          { title: '6. 家庭减暴露替换清单', type: 'action', boxText: '干粮及时转入玻璃罐或 304 不锈钢。', content: '避免热油食物直接接触无内衬再生纸盒。' }
        ],
        conclusion: '2027 年起 MOAH 从指导意见转为欧盟硬法；家庭端改用玻璃与 304 不锈钢即可大幅降低纸盒迁移风险。',
        faqs: [
          { question: 'EU 2026/2695 何时生效？', answer: '大多数限量自 2027 年 1 月 1 日起强制执行。' },
          { question: 'MOAH 限量范围是多少？', answer: '视基质与脂肪含量，总 MOAH（C10–C50）约为 0.50–10.0 mg/kg。' },
          { question: '2026/2696 与 2026/2698 的作用？', answer: '前者统一采样检测标准，后者部署 2026–2029 监测与指示值。' },
          { question: 'MOAH 为何比 MOSH 风险更高？', answer: '≥ 3 芳环组分具潜在基因毒性与致癌性。' },
          { question: '家庭如何减少 MOAH？', answer: '将谷物干货移至玻璃或 304 不锈钢密封罐。' }
        ],
        tools: [
          { slug: 'food-contact-migration-predictor', name: '迁移风险预测', desc: '评估热、油与包装转移。' },
          { slug: 'kitchen-plastic-leaching-checker', name: '塑料溶出检测', desc: '对比阻隔膜与玻璃替代。' },
          { slug: 'product-recalls-scanner', name: '召回预警扫描', desc: '查询 RASFF、FDA 与 CPSC。' }
        ]
      },
      g3: {
        slug: 'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide',
        title: 'EFSA 2026 双酚类指南 (e10368)：堵住“不含 BPA”监管漏洞',
        excerpt: '解读 2026 年 10 月 16 日 EFSA Journal 2026;24(10):e10368：迁移低于 0.05 mg/kg 仍须提交免疫、代谢、生殖毒理数据，且覆盖未分类双酚替代物。',
        intro: '2026 年 10 月 16 日，欧洲食品安全局（EFSA）发布指南 e10368，从源头遏制企业盲目用 BPS、BPF 等替代 BPA 的“遗憾替代”。',
        sections: [
          { title: '1. 权威出处与 EU 2024/3190', type: 'regulation', boxText: 'EFSA Journal 2026;24(10):e10368 · DOI 10.2903/j.efsa.2026.10368。', content: '支撑欧盟全面禁用食品接触 BPA 的法规落地。' },
          { title: '2. 取消 < 0.05 mg/kg 简化豁免', type: 'data', boxText: '即使迁移低于 0.05 mg/kg 仍需毒代、免疫、生殖与代谢数据。', content: '应对低剂量内分泌与免疫干扰风险。' },
          { title: '3. 覆盖未分类双酚衍生物', type: 'warning', boxText: '未列入 CLP 危害分类的双酚同样适用。', content: '防止企业换用未经充分评估的类似物。' },
          { title: '4. 核心毒理终点', type: 'science', boxText: '聚焦免疫毒性、发育生殖与代谢影响。', content: '更贴近长期饮食暴露现实。' },
          { title: '5. 为何“BPA-Free”标签还不够', type: 'warning', boxText: '高温酸性汤汁会加速塑料与涂层迁移。', content: '看材质本体而非仅看营销字样。' },
          { title: '6. 零双酚厨房升级方案', type: 'action', boxText: '优先硼硅酸盐玻璃、陶瓷与 304 不锈钢。', content: '避免用硬质塑料微波加热番茄酱汁。' }
        ],
        conclusion: 'EFSA e10368 全面抬高 BPA 替代物门槛；在家庭厨房选择玻璃、陶瓷和 304 不锈钢最为省心可靠。',
        faqs: [
          { question: 'EFSA e10368 发布于何时？', answer: '2026 年 10 月 16 日。' },
          { question: '0.05 mg/kg 以下有何变化？', answer: '除遗传毒性外，还需提交毒代、免疫、发育生殖及代谢数据。' },
          { question: '是否涵盖未分类双酚？', answer: '是，旨在防止遗憾替代。' },
          { question: '该指南支撑哪项欧盟法规？', answer: '委员会法规 (EU) 2024/3190。' },
          { question: '热酸食物用什么最安全？', answer: '3.3 硼硅酸盐玻璃、玻化陶瓷与 304 不锈钢。' }
        ],
        tools: [
          { slug: 'canned-food-bpa-leaching-modeler', name: '罐头 BPA 溶出模拟', desc: '评估酸度与内壁涂层。' },
          { slug: 'baby-bottle-safety-checker', name: '奶瓶材质安全', desc: '对比玻璃与 304 不锈钢。' },
          { slug: 'food-contact-migration-predictor', name: '迁移风险预测', desc: '查看 0.05 mg/kg 分级要求。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-cold-hydrodynamic-cavitation-3a-04-05-pmo-safety-guide',
        title: '冷態水力キャビテーション (CHC) 安全ガイド：3-A 04-05・EHEDG・FDA PMO',
        excerpt: '連続冷態水力キャビテーション（CHC）の技術・規制ガイド：σ 範囲、ΔT ≈ 0.025 °C/bar 理想下限と軸仕事熱、3-A 04-05/04-06（Ra ≤ 0.8 µm）、OSHA 1910.95 騒音、FDA PMO 境界。',
        intro: '冷態水力キャビテーション（CHC）は微細気泡の圧壊で均質化と殺菌補助を行います。商用設計では経験モデルと FDA PMO 検証済み加熱基準を明確に区別する必要があります。',
        sections: [
          { title: '1. FDA Grade "A" PMO と 21 CFR 120 の境界', type: 'regulation', boxText: 'CHC 単独 ≠ PMO 加熱殺菌（HTST 72°C / 15秒）· 果汁は 5-log 実証必須。', content: '冷態 CHC 単独は牛乳 HTST の包括的代替として未承認で、通常は前処理・均質化で併用されます。' },
          { title: '2. キャビテーション数 (σ) と壊食', type: 'science', boxText: 'σ = (P_背圧 − P_v) / ΔP · 最適 0.10–0.30 · 危険 < 0.08。', content: '0.08 未満ではチョーク・ASTM G32 壊食・金属脱落が生じます。' },
          { title: '3. 等エンタルピー下限 vs. 軸仕事熱', type: 'science', boxText: 'ΔT_ideal ≈ 0.025 °C/bar · ポンプ損失とローター剪断熱が加算。', content: '14.5 bar 差圧の理想値は約 0.36°C、η = 58% と 12 kW ローター熱で 5,000 L/h 時に約 +2.8°C。' },
          { title: '4. 3-A 04-05/04-06 と EHEDG 8/17', type: 'data', boxText: '基本面粗さ Ra ≤ 0.8 µm（32 µin）· FDA § 177.2600 シール。', content: 'Ra ≤ 0.4 µm の電解研磨は任意の上位仕様です。' },
          { title: '5. リステリア菌 vs. 大腸菌', type: 'warning', boxText: 'グラム陽性菌は単独の冷態剪断に比較的強い。', content: '軽度加熱との併用で生存リスクを低減します。' },
          { title: '6. OSHA 29 CFR § 1910.95 騒音基準', type: 'action', boxText: '85 dBA 行動水準 · 90 dBA PEL (8h)。', content: 'PID 背圧弁、超硬挿入品、防音カバーを導入します。' }
        ],
        conclusion: 'σ = 0.10–0.30、3-A 04-05/04-06（Ra ≤ 0.8 µm）、および FDA 実証手順を守ることで CHC の利点を安全に活かせます。',
        faqs: [
          { question: 'CHC は FDA PMO の加熱殺菌を代替できますか？', answer: 'いいえ。単独の冷態 CHC は HTST 72°C / 15秒の包括的代替として未承認です。' },
          { question: '3-A 04-05/04-06 の基本粗さは？', answer: 'Ra ≤ 0.8 µm（32 µin）。Ra ≤ 0.4 µm は任意仕様です。' },
          { question: '1 bar あたりの理想昇温は？', answer: '約 0.025 °C/bar（ポンプ損失・ローター熱を除く）。' },
          { question: 'なぜ σ < 0.08 は危険ですか？', answer: '気相閉塞、ASTM G32 壊食、バイオフィルム、殺菌低下を招きます。' },
          { question: 'OSHA 騒音基準値は？', answer: '85 dBA（行動水準）および 90 dBA（8h PEL）です。' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-hydrodynamic-cavitation-modeler', name: '冷態 CHC モデル', desc: 'σ・ΔT・騒音・3-A 基準を評価。' },
          { slug: 'blender-blade-cavitation-safety-modeler', name: 'ミキサー空化安全', desc: '家庭用カップの蒸気圧を確認。' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'レトルト F₀ 殺菌', desc: '検証済み加熱殺菌と比較。' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide',
        title: 'EU 規則 2026/2695：初の法的拘束力 MOAH 上限が 2027年1月1日適用',
        excerpt: '2026年12月9日公布の EU 鉱物油パッケージ：2026/2695（MOAH C10–C50、0.50–10.0 mg/kg）、2026/2696 サンプリング、2026/2698 監視勧告と家庭対策。',
        intro: '2026年12月9日、EU は食品中の芳香族鉱物油炭化水素（MOAH）に初の法的上限を設ける規則群を公布しました。大半が 2027年1月1日に適用されます。',
        sections: [
          { title: '1. 3部構成の EU 法案', type: 'regulation', boxText: '規則 2026/2695（MOAH）・2026/2696（検査）・勧告 2026/2698。', content: '規則 (EU) 2023/915 附属書 I（5.5節）および (EC) 333/2007 を改正します。' },
          { title: '2. 法的上限（0.50–10.0 mg/kg）', type: 'data', boxText: '2027年1月1日開始、一部は 2028–2030 年に段階強化。', content: '油脂・穀物・乳製品・カカオ・香辛料・乳幼児食品が対象です。' },
          { title: '3. MOAH が重視される理由', type: 'science', boxText: '芳香環 3 以上の MOAH に遺伝毒性・発がん性懸念。', content: 'EFSA はばく露の最小化を重視しています。' },
          { title: '4. 家庭での主な移行経路', type: 'warning', boxText: '再生紙板インキ・麻袋・非食品級潤滑油。', content: 'C10–C24 成分が乾麺・米・小麦粉・ピザに移行し得ます。' },
          { title: '5. 統一された検査基準', type: 'regulation', boxText: '2026/2696 が LC-GC-FID 等の手順を統一。', content: '加盟国間の解釈差を解消します。' },
          { title: '6. 家庭の代替チェックリスト', type: 'action', boxText: '乾物はガラス瓶か 304 ステンレス容器へ移し替え。', content: '熱い脂っこい食品を無加工の再生紙箱に放置しないことが有効です。' }
        ],
        conclusion: '2027年1月より EU で MOAH 規制は法的義務となります。家庭ではガラスと 304 ステンレスへの保存替えが手軽な予防策です。',
        faqs: [
          { question: '適用開始日はいつですか？', answer: '大半の基準が 2027年1月1日、一部カテゴリーは 2028–2030 年にかけて段階強化されます。' },
          { question: '上限値の範囲は？', answer: '食品群と脂質含量に応じ 0.50–10.0 mg/kg（総 MOAH C10–C50）。' },
          { question: '2026/2696 と 2026/2698 の役割は？', answer: '前者はサンプリングと分析基準、後者は 2026–2029 の監視と指標値です。' },
          { question: 'なぜ MOAH がより危険なのですか？', answer: '3 環以上の芳香環画分に遺伝毒性・発がん性の懸念があるためです。' },
          { question: '家庭で減らす方法は？', answer: '乾物や穀物を印刷された再生段ボールからガラスや 304 ステンレスへ移すことです。' }
        ],
        tools: [
          { slug: 'food-contact-migration-predictor', name: 'FCM 移行予測', desc: '熱・脂質・包装移行を評価。' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'プラスチック溶出', desc: 'フィルムとガラス代替を比較。' },
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'RASFF・FDA・CPSC を確認。' }
        ]
      },
      g3: {
        slug: 'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide',
        title: 'EFSA 2026 ビスフェノール指針 (e10368)：「BPAフリー」の抜け穴を封鎖',
        excerpt: '2026年10月16日公表 EFSA Journal 2026;24(10):e10368：0.05 mg/kg 未満でも免疫・代謝・生殖毒性データを要求し、未分類類似物質も対象に。',
        intro: '2026年10月16日、EFSA は BPS や BPF への安易な置き換え（「後悔する代替」）を防ぐ指針 e10368 を公表しました。',
        sections: [
          { title: '1. 公式出典と EU 2024/3190', type: 'regulation', boxText: 'EFSA Journal 2026;24(10):e10368 · DOI 10.2903/j.efsa.2026.10368。', content: 'EU の BPA 禁止規則 (EU) 2024/3190 を科学的に支える指針です。' },
          { title: '2. 0.05 mg/kg 未満の簡略化終了', type: 'data', boxText: '微量移行域でも動態・免疫・生殖・代謝データを要求。', content: '低用量影響を前提とした厳格審査へ転換しました。' },
          { title: '3. 未分類ビスフェノールも対象', type: 'warning', boxText: 'CLP 未分類の構造類似体にも適用。', content: '未評価物質へのすり替えを防ぎます。' },
          { title: '4. 免疫・内分泌・代謝への着目', type: 'science', boxText: '長期微量ばく露の評価を強化。', content: '缶内面・シール・硬質樹脂の安全性を網羅します。' },
          { title: '5. 「BPAフリー」だけでは不十分', type: 'warning', boxText: '高温酸性の食品で代替物質が移行し得る。', content: '表記より材質そのものを選ぶことが大切です。' },
          { title: '6. 安全なキッチン選び', type: 'action', boxText: 'ホウケイ酸ガラス・磁器・304 ステンレスを優先。', content: '酸性の熱い料理をプラスチックで電子レンジ加熱しないのが基本です。' }
        ],
        conclusion: 'EFSA e10368 は安易な BPA 代替を厳しく規制します。家庭ではガラス・磁器・304 ステンレスが確実な選択です。',
        faqs: [
          { question: 'EFSA e10368 の公表日は？', answer: '2026年10月16日です。' },
          { question: '0.05 mg/kg 未満で何が変わりますか？', answer: '遺伝毒性に加え、動態・免疫・生殖・代謝データが必要になります。' },
          { question: '未分類のビスフェノールも対象ですか？', answer: 'はい、後悔する代替を防ぐため含まれます。' },
          { question: 'どの EU 規則を支えていますか？', answer: '委員会規則 (EU) 2024/3190 です。' },
          { question: '熱い酸性食品に安全な素材は？', answer: '3.3 ホウケイ酸ガラス、磁器、304 ステンレスです。' }
        ],
        tools: [
          { slug: 'canned-food-bpa-leaching-modeler', name: '缶詰 BPA 溶出モデル', desc: '酸度と内面塗装を診断。' },
          { slug: 'baby-bottle-safety-checker', name: '哺乳瓶安全チェック', desc: 'ガラスと 304 ステンレスを比較。' },
          { slug: 'food-contact-migration-predictor', name: 'FCM 移行予測', desc: '0.05 mg/kg 閾値を確認。' }
        ]
      }
    }
  };

  const d = map[lang];
  return [d.g1, d.g2, d.g3].map(g => ({
    slug: g.slug,
    title: g.title,
    excerpt: g.excerpt,
    date: DATE,
    readTime: d.readTime,
    author: 'IsItKitchenSafe',
    intro: g.intro,
    sections: g.sections,
    conclusion: g.conclusion,
    faqs: g.faqs,
    relatedTools: g.tools.map(t => ({
      name: t.name,
      url: toolUrl(lang, t.slug),
      description: t.desc
    }))
  }));
}

const FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json'
};

for (const [lang, rel] of Object.entries(FILES)) {
  const full = path.join(ROOT, rel);
  const raw = fs.readFileSync(full, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const arr = JSON.parse(raw);
  const existing = new Set(arr.map(x => x.slug));
  const additions = buildLang(lang).filter(g => !existing.has(g.slug));
  if (additions.length === 0) {
    console.log(`ℹ️ ${rel}: already has all 3 Wave 148 guides (${arr.length})`);
    continue;
  }
  const updated = arr.concat(additions);
  const serialized = JSON.stringify(updated, null, 2) + '\n';
  fs.writeFileSync(full, eol === '\r\n' ? serialized.replace(/\n/g, '\r\n') : serialized, 'utf8');
  console.log(`✅ ${rel}: appended ${additions.length} guides -> ${updated.length} total`);
}
