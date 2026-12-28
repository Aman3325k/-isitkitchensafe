#!/usr/bin/env node
/**
 * Wave 144: Publish 3 authoritative safety guides across 5 languages (215 -> 218 / 1,090 localized articles)
 * 1. commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide
 * 2. eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide
 * 3. eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide
 *
 * Idempotent & CRLF-safe.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-28';

function toolUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

function buildLang(lang) {
  const map = {
    en: {
      readTime: '6 min read',
      g1: {
        slug: 'commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide',
        title: 'Commercial UV-C & Pulsed Light Liquid Food Safety: FDA 21 CFR 179.39, 179.41 & 3-A Guide',
        excerpt: 'Fact-checked engineering guide distinguishing FDA 21 CFR § 179.39 (LP mercury 253.7 nm, Re ≥ 2,200), § 179.41 (pulsed xenon ≤ 2 ms / ≤ 12.0 J/cm²), Juice HACCP 21 CFR Part 120 (5-log), NSF/ANSI 55 drinking-water limits, FDA PMO dairy scope, Beer-Lambert d_90 = 10 / α_254, and 3-A 74-07 / 63-04 hardware.',
        intro: 'Non-thermal UV-C and pulsed xenon light disinfection allow juice and beverage processors to achieve targeted pathogen reduction with minimal warming (< 1.0°C)—but regulatory compliance hinges on keeping lamp wavelengths, hydrodynamic regimes, drinking-water standards, and 3-A component codes strictly separated.',
        sections: [
          { title: '1. FDA 21 CFR § 179.39 vs. § 179.41 (Exact Scope)', type: 'regulation', boxText: '§ 179.39: LP Hg 253.7 nm, juice Re ≥ 2,200 · § 179.41: pulsed xenon 200–1,100 nm, ≤ 2 ms, ≤ 12.0 J/cm².', content: 'Under 21 CFR § 179.39, UV radiation for food processing specifies low-pressure mercury lamps emitting 90% at 253.7 nm and mandates turbulent flow with minimum Reynolds number Re ≥ 2,200 for juice. Broadband pulsed xenon light (200–1,100 nm) is regulated separately under 21 CFR § 179.41 for surface microorganism control, limiting pulse duration to ≤ 2 ms and total cumulative fluence to ≤ 12.0 J/cm².' },
          { title: '2. FDA Juice HACCP (21 CFR Part 120) 5-Log Mandate', type: 'regulation', boxText: 'Mandatory 5-log (99.999%) reduction of E. coli O157:H7 or Cryptosporidium parvum in juice.', content: '21 CFR § 179.39 defines legal equipment and flow conditions, while 21 CFR Part 120 sets the microbiological performance standard: juice processors must achieve a validated 5-log reduction of the most resistant pertinent pathogen. Models and theoretical doses cannot replace challenge-study biodosimetric validation.' },
          { title: '3. Beer-Lambert Penetration Depth (d_90 = 10 / α_254 mm)', type: 'science', boxText: 'Cloudy cider (α = 28.5 cm⁻¹): d_90 = 0.35 mm · Milk permeate (α = 42.0 cm⁻¹): d_90 = 0.24 mm.', content: 'In decadic Beer-Lambert attenuation I(x) = I_0 · 10^(−α_254 · x), 90% of photons vanish at α_254 · x = 1 (x = 1 / α_254 cm = 10 / α_254 mm). Because clear water absorbs under 0.05 cm⁻¹ while cloudy apple cider hits ~28.5 cm⁻¹, processors must use sub-millimeter thin films or helical Dean-vortex coils rather than wide pipe chambers.' },
          { title: '4. NSF/ANSI 55 Class A & FDA PMO Boundaries', type: 'warning', boxText: 'NSF/ANSI 55 Class A (40 mJ/cm²) = CLEAR drinking water only · Dairy Grade "A" = FDA PMO.', content: 'Standard residential or point-of-entry UV units certified to NSF/ANSI 55 Class A (40 mJ/cm²) are engineered strictly for clear potable water and are not valid or legal for opaque juice pasteurization. Likewise, Grade "A" milk and liquid dairy fall under the FDA Pasteurized Milk Ordinance (PMO), where UV-C is not a blanket substitute for HTST pasteurization.' },
          { title: '5. Accurate 3-A Component Codes (74-07 & 63-04 vs. 54-02)', type: 'data', boxText: '3-A 74-07: inline sensors · 3-A 63-04: sanitary fittings · 3-A 54-02: diaphragm valves ONLY.', content: 'Online UV intensity and transmittance probes align with 3-A 74-07 (Sensors and Sensor Fittings), multi-use hygienic pipe fittings align with 3-A 63-04, and cleanability follows EHEDG Doc. 8. Always note that 3-A 54-02 specifies diaphragm-type valves—never UV disinfection reactors.' },
          { title: '6. Photoreactivation Control & Quartz Sleeve Fouling CIP', type: 'action', boxText: 'Dark cold hold (≤ 4°C) blocks photolyase · PTFE wipers + Suprasil 311 + 1.5% phosphoric acid CIP.', content: 'E. coli and Salmonella carry photolyase (phr gene) that reverses CPD DNA dimers under 300–500 nm blue light. Move treated liquids directly into light-shielded chilled storage, and combat calcium-phosphate ("milk-stone") fouling with automated PTFE wipers, solarization-resistant Suprasil 311 quartz, calibrated UV sensors, and scheduled acid CIP washes.' }
        ],
        conclusion: 'Rigorous non-thermal liquid UV processing keeps FDA § 179.39 (Re ≥ 2,200), § 179.41 (pulsed xenon), Part 120 5-log validation, NSF/ANSI 55 drinking-water scope, PMO dairy rules, and 3-A 74-07 / 63-04 hardware cleanly separated.',
        faqs: [
          { question: 'Does FDA 21 CFR § 179.39 cover pulsed xenon flashlamps?', answer: 'No. § 179.39 specifies low-pressure mercury lamps (90% emission at 253.7 nm). Broadband pulsed xenon light (200–1,100 nm) is covered separately under 21 CFR § 179.41 (≤ 2 ms pulse, ≤ 12.0 J/cm² cumulative).' },
          { question: 'What is the required Reynolds number for juice under § 179.39?', answer: 'Minimum Reynolds number of Re ≥ 2,200 (turbulent flow) through tubes to minimize unexposed bypass zones.' },
          { question: 'Can an NSF/ANSI 55 Class A drinking-water purifier treat cloudy apple cider?', answer: 'No. NSF/ANSI 55 Class A (40 mJ/cm²) is certified solely for visually clear potable water, not turbid juices.' },
          { question: 'What does 3-A Sanitary Standard 54-02 actually cover?', answer: 'Diaphragm-type valves—not UV-C reactors. Inline UV probes align with 3-A 74-07 and sanitary pipe fittings with 3-A 63-04.' },
          { question: 'Why is d_90 equal to 10 / α_254 mm?', answer: 'In base-10 Beer-Lambert decay I(x) = I_0 · 10^(−α · x), 90% loss occurs at α · x = 1 cm⁻¹·cm, which equals 10 / α mm (0.35 mm at α = 28.5 cm⁻¹).' }
        ],
        tools: [
          { slug: 'commercial-continuous-puvc-disinfection-modeler', name: 'Pulsed UV-C Fluid Modeler', desc: 'Simulate Beer-Lambert d_90, fluence & fouling.' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Cold Gaseous Ozone Modeler', desc: 'Compare non-thermal FDA 173.368 sanitation.' },
          { slug: 'water-filter-efficiency-analyzer', name: 'Water Filter Efficiency Analyzer', desc: 'Review NSF drinking-water standards.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide',
        title: 'EU RASFF #2026.9386 Nylon Serving Spatula MDA Alert: EU 10/2011, 2020/1245 & 284/2011 Guide',
        excerpt: 'Official breakdown of EU RASFF Notification #2026.9386 (Oct 21, 2026, Belgium FASFC; China origin) flagging 4,4′-diaminodiphenylmethane (MDA) migration from a nylon serving spatula, grounded in Reg. (EU) No 10/2011, Reg. (EU) 2020/1245 (0.002 mg/kg LOD), and Reg. (EU) 284/2011.',
        intro: 'On October 21, 2026 (validated October 30, 2026), Belgium’s Federal Agency for the Safety of the Food Chain (FASFC) notified EU RASFF #2026.9386 after official market controls detected migration of 4,4′-diaminodiphenylmethane (MDA) from a nylon serving spatula originating in China.',
        sections: [
          { title: '1. Exact EU RASFF #2026.9386 Notification Facts', type: 'regulation', boxText: 'Ref: 2026.9386 · Oct 21, 2026 · Notifier: Belgium (FASFC) · Origin: China · Risk decision: Not serious (follow-up).', content: 'Logged as an information notification for follow-up during official market control, the alert triggered multi-state distribution checks across EU/EEA markets—including market withdrawal in Belgium and consumer recall in Slovenia—plus tracing across Ireland, Italy, Austria, and Poland.' },
          { title: '2. What Is MDA (4,4′-Diaminodiphenylmethane)?', type: 'science', boxText: 'A restricted primary aromatic amine (PAA) linked to incomplete polyamide/nylon polymerization & heat.', content: '4,4′-diaminodiphenylmethane (MDA, also called 4,4′-methylenedianiline) is a carcinogenic-suspect primary aromatic amine (PAA) that can leach from poorly cured polyamide (nylon) kitchen tools, dark-dyed scrap polymers, or adhesive/additive impurities when dipped into hot soups, acidic sauces, or frying oils.' },
          { title: '3. Regulation (EU) 2020/1245 & the 0.002 mg/kg LOD', type: 'regulation', boxText: 'REACH Annex XVII Entry 43 Appendix 8 PAAs: non-detectable at LOD 0.002 mg/kg (other PAAs sum ≤ 0.01 mg/kg).', content: 'Commission Regulation (EU) 2020/1245 (the 15th amendment to Regulation (EU) No 10/2011) tightened PAA restrictions: individual PAAs listed under REACH Annex XVII Entry 43 Appendix 8 must not migrate in detectable quantities using an analytical method with a limit of detection (LOD) of 0.002 mg/kg in food or food simulant. Other PAAs without specific migration limits may not exceed 0.01 mg/kg total.' },
          { title: '4. Regulation (EU) No 284/2011 Border Controls', type: 'data', boxText: 'Enhanced EU import declarations & lab testing on Chinese & Hong Kong polyamide/melamine kitchenware.', content: 'Because recurring PAA migration failures involve black nylon turners, ladles, and skimmers, Commission Regulation (EU) No 284/2011 imposes mandatory consignment documentation, Declarations of Compliance, and border sampling for polyamide and melamine kitchenware imported from China and Hong Kong.' },
          { title: '5. Home Kitchen Warning Signs & Heat Mistakes', type: 'warning', boxText: 'Never rest nylon spatulas on hot skillet rims · Retire softened, bubbled, or discolored black tools.', content: 'Even compliant nylon utensils degrade when left sitting in simmering acidic sauces or resting against a 250°C frying pan rim. Overheating accelerates oligomer and amine migration into oil. If a black spatula shows melted edges, flaking corners, or a sharp chemical smell when warm, discard it immediately.' },
          { title: '6. Zero-PAA Utensil Swaps for High-Heat Cooking', type: 'action', boxText: 'Best upgrades: 304 stainless steel, single-piece hardwood, or verified platinum-cured silicone.', content: 'Switch high-heat sautéing and soup ladles to 18/8 (304) stainless steel (ideal for cast iron, stainless, and carbon steel) or unfinished single-piece hardwood (maple, beech, olive wood). For nonstick pans, choose verified platinum-cured food-grade silicone rated to ≥ 230°C rather than unbranded black nylon.' }
        ],
        conclusion: 'EU RASFF #2026.9386 highlights why hot-oil and acidic contact expose poor-quality nylon spatulas. Avoid resting nylon tools on hot pans, check recalls, and upgrade everyday turners to stainless steel, solid wood, or verified platinum-cured silicone.',
        faqs: [
          { question: 'What is EU RASFF notification #2026.9386?', answer: 'An October 21, 2026 notification submitted by Belgium (FASFC) flagging migration of 4,4′-diaminodiphenylmethane (MDA) from a nylon serving spatula originating in China.' },
          { question: 'Was #2026.9386 labeled as a serious emergency?', answer: 'No. Its risk decision was "not serious" (information notification for follow-up), though Belgium initiated market withdrawal and Slovenia issued a consumer recall.' },
          { question: 'What is the EU migration limit for restricted PAAs under Regulation (EU) 2020/1245?', answer: 'Non-detectable at an individual analytical limit of detection (LOD) of 0.002 mg/kg for REACH Annex XVII Entry 43 Appendix 8 PAAs (sum ≤ 0.01 mg/kg for other PAAs).' },
          { question: 'Why does Regulation (EU) No 284/2011 specifically target nylon kitchenware?', answer: 'To enforce import declarations and laboratory PAA/formaldehyde screening on polyamide and melamine kitchenware from China and Hong Kong.' },
          { question: 'What are the safest alternatives to black nylon spatulas?', answer: '304 stainless steel (non-coated pans), solid unfinished hardwood, and verified platinum-cured silicone rated for cooking temperatures.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track EU RASFF, FDA & CPSC alerts.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Kitchen Plastic Leaching Checker', desc: 'Check heat, acid & polymer limits.' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'Silicone Spatula Modeler', desc: 'Verify curing grade & oil contact.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide',
        title: 'EU RASFF #2026.7582 Overall Migration Alert (Türkiye): Reg. (EU) 10/2011 10 mg/dm² Guide',
        excerpt: 'Official guide to EU RASFF Notification #2026.7582 (Aug 27, 2026, Italy; origin Türkiye) flagging excessive overall migration (15 mg/dm² vs. 10 mg/dm² cap) under Commission Regulation (EU) No 10/2011 Article 12, food-simulant test rules, and safer tableware choices.',
        intro: 'On August 27, 2026, Italy logged EU RASFF Notification #2026.7582 after testing a food-contact plastic/melamine-associated tray or plate originating in Türkiye and measuring overall migration at 15 mg/dm²—50% above the EU legal ceiling of 10 mg/dm².',
        sections: [
          { title: '1. Exact EU RASFF #2026.7582 Details', type: 'regulation', boxText: 'Ref: 2026.7582 · Date: Aug 27, 2026 · Notifier: Italy · Origin: Türkiye · Measured: 15 mg/dm² vs. 10 mg/dm².', content: 'The Food Contact Material notification flags excessive overall (total) migration from a tray/plate originating in Türkiye, exceeding the 10 mg/dm² legal threshold enforced across the EU single market.' },
          { title: '2. What Overall Migration (10 mg/dm²) Measures', type: 'science', boxText: 'Reg. (EU) No 10/2011 Art. 12: max 10 mg total non-volatile residue per dm² of food-contact surface.', content: 'Unlike specific migration limits (SMLs) targeting a single toxin like formaldehyde or BPA, the overall migration limit (OML) tests material inertness: it weighs ALL non-volatile substances—oligomers, plasticizers, fillers, colorants, and degradation fragments—that leach out during standardized food-simulant immersion.' },
          { title: '3. How EU Food-Simulant Testing Works', type: 'data', boxText: '10% ethanol (aqueous) · 3% acetic acid (acidic) · vegetable oil / 95% ethanol (fatty) · 40°C–100°C.', content: 'Under Annex III & V of Regulation (EU) No 10/2011, accredited labs expose articles to worst-case time/temperature profiles (e.g., 2 h at 70°C or 100°C for hot-fill tableware). Repeated-use articles must pass across three consecutive extractions, ensuring the third extraction stays within 10 mg/dm².' },
          { title: '4. Why Resin Trays & Plates Fail OML Tests', type: 'warning', boxText: 'Incomplete curing, acid-sensitive melamine bonds & high heat accelerate surface chalking.', content: 'Serving trays and plates made from under-cured thermoset resins or low-grade recycled plastics rapidly hydrolyze when exposed to hot tomato sauce, citrus dressings, or microwave heating—releasing elevated total extractables and developing dull, chalky, or odorous surfaces.' },
          { title: '5. Everyday Home Kitchen Safety Rules', type: 'action', boxText: 'Never microwave melamine or decorative trays · Avoid > 70°C sour liquids · Discard chalky/pitted plates.', content: 'Use polymer or melamine trays strictly for cool or warm solid foods unless explicitly labeled dishwasher- and heat-rated—and NEVER place melamine in microwaves. Replace any dishware that feels chalky, absorbs stains/odors, or shows crazed cracks.' },
          { title: '6. Inert Tableware Upgrades', type: 'action', boxText: 'Top swaps: tempered borosilicate/soda-lime glass, lead-free vitrified porcelain & 304 stainless steel.', content: 'For daily hot soups, acidic curries, reheating leftovers, and children’s plates, tempered glass, verified lead-free vitrified porcelain, and 18/8 (304) stainless steel deliver near-zero organic migration under repeated washing and high heat.' }
        ],
        conclusion: 'EU RASFF #2026.7582 reinforces why overall migration limits protect inertness—even before checking individual toxins. Keep resin/plastic trays out of microwaves and acidic hot foods, and rely on glass, vitrified porcelain, or 304 stainless steel for hot meals.',
        faqs: [
          { question: 'What is EU RASFF notification #2026.7582?', answer: 'An August 27, 2026 Italian notification flagging excessive overall migration (15 mg/dm² vs. the 10 mg/dm² legal cap) from a food-contact tray/plate originating in Türkiye.' },
          { question: 'What is the legal overall migration limit under Regulation (EU) No 10/2011?', answer: '10 mg of total non-volatile constituents per dm² of food-contact surface (60 mg/kg for infant/small-volume rules).' },
          { question: 'How does overall migration differ from specific migration limits (SML)?', answer: 'OML measures total non-volatile substances leaving the plastic to ensure basic inertness; SMLs limit individual toxic chemicals such as BPA, formaldehyde, or PAAs.' },
          { question: 'Is it safe to microwave melamine or plastic serving trays?', answer: 'No—never microwave melamine tableware, and avoid holding piping-hot acidic or fatty foods on worn, chalky, or uncertified plastic plates.' },
          { question: 'Which dishes show the lowest total migration?', answer: 'Tempered borosilicate or soda-lime glass, certified lead-free vitrified porcelain, and 304 (18/8) stainless steel.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track EU RASFF, FDA & CPSC alerts.' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'Melamine Formaldehyde Modeler', desc: 'Model heat, acid & leaching risk.' },
          { slug: 'dishwasher-melamine-leaching-simulator', name: 'Dishwasher Melamine Simulator', desc: 'Check hot-wash aging & migration.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide',
        title: 'Seguridad UV-C y Luz Pulsada en Alimentos Líquidos: FDA 21 CFR 179.39, 179.41 y 3-A',
        excerpt: 'Guía verificada que distingue FDA 21 CFR § 179.39 (Hg baja presión 253,7 nm, Re ≥ 2.200), § 179.41 (xenón pulsado ≤ 2 ms / ≤ 12,0 J/cm²), Parte 120 HACCP (5-log), NSF/ANSI 55 (solo agua), PMO lácteo, d_90 = 10 / α_254 y 3-A 74-07 / 63-04.',
        intro: 'La desinfección no térmica por UV-C y luz pulsada reduce patógenos con mínimo calor (< 1,0°C), siempre que se separen con rigor las normas de lámparas, flujo, agua potable y componentes 3-A.',
        sections: [
          { title: '1. FDA 21 CFR § 179.39 frente a § 179.41', type: 'regulation', boxText: '§ 179.39: Hg 253,7 nm, zumo Re ≥ 2.200 · § 179.41: xenón pulsado 200–1.100 nm, ≤ 2 ms, ≤ 12,0 J/cm².', content: '§ 179.39 rige lámparas de mercurio de baja presión y exige turbulencia Re ≥ 2.200 en zumos. § 179.41 regula luz pulsada de xenón para superficies con pulso ≤ 2 ms y dosis total ≤ 12,0 J/cm².' },
          { title: '2. Mandato 5-Log HACCP (21 CFR Parte 120)', type: 'regulation', boxText: 'Reducción validada de 5 log (99,999%) de E. coli O157:H7 o Cryptosporidium.', content: 'Las simulaciones teóricas no sustituyen la validación biodosimétrica exigida por la Parte 120.' },
          { title: '3. Profundidad Beer-Lambert (d_90 = 10 / α_254 mm)', type: 'science', boxText: 'Sidra turbia (28,5 cm⁻¹): 0,35 mm · Permeado lácteo (42,0 cm⁻¹): 0,24 mm.', content: 'Con I(x) = I_0 · 10^(−α·x), el 90% de la luz desaparece en d_90 = 10 / α_254 mm; por ello se requieren películas finas o vórtices Dean.' },
          { title: '4. Límites de NSF/ANSI 55 y FDA PMO', type: 'warning', boxText: 'NSF/ANSI 55 Clase A (40 mJ/cm²) = SOLO agua potable clara · Lácteos Grado A = FDA PMO.', content: 'Un filtro UV doméstico para agua no es legal ni eficaz para zumos turbios; en leche UV-C no sustituye la pasteurización HTST.' },
          { title: '5. Códigos 3-A Exactos (74-07 y 63-04 vs. 54-02)', type: 'data', boxText: '3-A 74-07: sensores · 3-A 63-04: conexiones · 3-A 54-02: SOLO válvulas de diafragma.', content: 'La limpieza sigue EHEDG Doc. 8; no confunda 54-02 con reactores UV.' },
          { title: '6. Fotorreactivación y Limpieza CIP', type: 'action', boxText: 'Almacenamiento oscuro ≤ 4°C · Rascadores PTFE + Suprasil 311 + CIP ácido 1,5%.', content: 'Impida la reparación por fotoliasa (300–500 nm) y retire la piedra de leche con ácido fosfórico.' }
        ],
        conclusion: 'Separe siempre § 179.39, § 179.41, Parte 120, NSF/ANSI 55, PMO y los códigos 3-A 74-07 / 63-04.',
        faqs: [
          { question: '¿§ 179.39 cubre lámparas de xenón pulsado?', answer: 'No; solo mercurio de baja presión (253,7 nm). El xenón pulsado se rige por § 179.41.' },
          { question: '¿Qué número de Reynolds exige § 179.39 para zumos?', answer: 'Mínimo Re ≥ 2.200 (flujo turbulento).' },
          { question: '¿Sirve NSF/ANSI 55 Clase A para sidra turbia?', answer: 'No; solo certifica agua potable clara.' },
          { question: '¿Qué regula 3-A 54-02?', answer: 'Válvulas de diafragma, no reactores UV-C (sensores: 3-A 74-07, conexiones: 3-A 63-04).' },
          { question: '¿Por qué d_90 = 10 / α_254 mm?', answer: 'Porque en base 10 la caída del 90% ocurre en α · x = 1 cm⁻¹·cm = 10 / α mm.' }
        ],
        tools: [
          { slug: 'commercial-continuous-puvc-disinfection-modeler', name: 'Simulador UV-C Pulsada', desc: 'Modele d_90, fluencia y CIP.' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Simulador Ozono Gaseoso', desc: 'Compare FDA 173.368.' },
          { slug: 'water-filter-efficiency-analyzer', name: 'Analizador Filtros Agua', desc: 'Contexto NSF agua potable.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide',
        title: 'Alerta EU RASFF #2026.9386: Espátula de Nailon y MDA (UE 10/2011, 2020/1245 y 284/2011)',
        excerpt: 'Análisis oficial de RASFF #2026.9386 (21 oct 2026, Bélgica FASFC; China) por migración de 4,4′-diaminodifenilmetano (MDA) en espátula de nailon bajo UE 10/2011, 2020/1245 (LOD 0,002 mg/kg) y 284/2011.',
        intro: 'El 21 de octubre de 2026 (validada el 30 oct), Bélgica notificó RASFF #2026.9386 por migración de 4,4′-diaminodifenilmetano (MDA) desde una espátula de nailon procedente de China.',
        sections: [
          { title: '1. Datos Exactos de RASFF #2026.9386', type: 'regulation', boxText: 'Ref: 2026.9386 · 21 oct 2026 · Bélgica (FASFC) · China · No grave (seguimiento).', content: 'Originó retirada del mercado en Bélgica y retirada de consumidor en Eslovenia, con seguimiento en otros países europeos.' },
          { title: '2. Qué es el MDA', type: 'science', boxText: 'Amina aromática primaria (AAP) restringida derivada de poliamida mal polimerizada.', content: 'El calor, aceite y acidez aceleran la migración de aminas residuales desde nailon de baja calidad.' },
          { title: '3. Reglamento (UE) 2020/1245 (LOD 0,002 mg/kg)', type: 'regulation', boxText: 'AAP listadas en REACH Anexo XVII Entrada 43: no detectable a 0,002 mg/kg.', content: 'Las demás AAP no listadas no deben superar 0,01 mg/kg en suma.' },
          { title: '4. Controles de Importación (UE) 284/2011', type: 'data', boxText: 'Declaración y análisis obligatorio para nailon y melamina de China y Hong Kong.', content: 'Refuerza controles fronterizos sobre utensilios oscuros de cocina.' },
          { title: '5. Señales de Riesgo en Casa', type: 'warning', boxText: 'No apoye nailon en sartenes calientes · Deseche espátulas derretidas o con olor químico.', content: 'El sobrecalentamiento libera oligómeros y aminas en el aceite caliente.' },
          { title: '6. Alternativas Seguras', type: 'action', boxText: 'Acero inox 304, madera maciza sin barniz o silicona platino certificada.', content: 'Sustituya las espátulas negras baratas por materiales inertes.' }
        ],
        conclusion: 'RASFF #2026.9386 demuestra el riesgo de nailon económico a altas temperaturas. Cambie a acero 304, madera o silicona platino.',
        faqs: [
          { question: '¿Qué es RASFF #2026.9386?', answer: 'Alerta de Bélgica (21 oct 2026) por MDA en una espátula de nailon fabricada en China.' },
          { question: '¿Fue clasificada como grave?', answer: 'No; seguimiento "no grave", aunque hubo retiradas en Bélgica y Eslovenia.' },
          { question: '¿Cuál es el límite en UE 2020/1245?', answer: 'No detectable a LOD 0,002 mg/kg para AAP restringidas (≤ 0,01 mg/kg para otras AAP).' },
          { question: '¿Para qué sirve UE 284/2011?', answer: 'Exige controles documentales y ensayos de laboratorio para nailon/melamina de China y Hong Kong.' },
          { question: '¿Mejores sustitutos?', answer: 'Acero inoxidable 304, madera maciza o silicona curada al platino.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas EU RASFF, FDA y CPSC.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Calor, acidez y polímeros.' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'Simulador de Espátulas', desc: 'Revise curado y contacto con aceite.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide',
        title: 'Alerta EU RASFF #2026.7582: Migración Total (Turquía) y Límite 10 mg/dm² (UE 10/2011)',
        excerpt: 'Guía sobre RASFF #2026.7582 (27 ago 2026, Italia; origen Turquía) con migración global de 15 mg/dm² frente al límite legal de 10 mg/dm² del Reg. (UE) 10/2011 Art. 12.',
        intro: 'El 27 de agosto de 2026, Italia notificó RASFF #2026.7582 tras medir 15 mg/dm² de migración total en un plato/bandeja procedente de Turquía—un 50% por encima del tope de 10 mg/dm².',
        sections: [
          { title: '1. Datos Exactos de RASFF #2026.7582', type: 'regulation', boxText: 'Ref: 2026.7582 · 27 ago 2026 · Italia · Turquía · 15 mg/dm² frente a 10 mg/dm².', content: 'Incumplimiento del límite de migración total en un artículo de contacto alimentario.' },
          { title: '2. Qué Mide la Migración Total', type: 'science', boxText: 'Reg. (UE) 10/2011 Art. 12: máx. 10 mg de residuo no volátil por dm².', content: 'Evalúa la inercia global del plástico midiendo todos los extraíbles no volátiles.' },
          { title: '3. Ensayos con Simuladores Alimentarios', type: 'data', boxText: 'Etanol 10% · Ácido acético 3% · Aceite vegetal · 3 extracciones sucesivas.', content: 'Los artículos reutilizables deben cumplir en la tercera extracción.' },
          { title: '4. Por Qué Fallan las Bandejas de Resina', type: 'warning', boxText: 'Curado insuficiente, ácidos y microondas degradan la superficie.', content: 'Provocan tizado, olores y mayor cesión de sustancias.' },
          { title: '5. Consejos Prácticos en Cocina', type: 'action', boxText: 'Nunca use microondas con melamina · Deseche platos opacos o rayados.', content: 'Limite plásticos/melamina a alimentos fríos o templados.' },
          { title: '6. Vajilla Más Inerte', type: 'action', boxText: 'Vidrio templado, porcelana vitrificada sin plomo y acero 304.', content: 'Prácticamente cero migración orgánica en uso diario.' }
        ],
        conclusion: 'Evite microondas y salsas ácidas calientes en bandejas de resina; prefiera vidrio, porcelana o acero 304.',
        faqs: [
          { question: '¿Qué reporta RASFF #2026.7582?', answer: 'Migración total de 15 mg/dm² frente a 10 mg/dm² en un plato/bandeja de Turquía (Italia, 27 ago 2026).' },
          { question: '¿Cuál es el límite legal UE?', answer: '10 mg/dm² según el Art. 12 del Reglamento (UE) 10/2011.' },
          { question: '¿En qué difiere de los límites específicos (SML)?', answer: 'La migración global mide la suma total; los SML limitan cada sustancia individual.' },
          { question: '¿Es seguro calentar melamina en microondas?', answer: 'No; nunca introduzca melamina en microondas.' },
          { question: '¿Cuál es la vajilla con menor migración?', answer: 'Vidrio templado, porcelana vitrificada sin plomo y acero 304.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas EU RASFF y FDA.' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'Simulador Melamina', desc: 'Evalúe calor y acidez.' },
          { slug: 'dishwasher-melamine-leaching-simulator', name: 'Lavavajillas y Melamina', desc: 'Impacto de lavados calientes.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide',
        title: 'Segurança UV-C e Luz Pulsada em Alimentos Líquidos: FDA 21 CFR 179.39, 179.41 e 3-A',
        excerpt: 'Guia técnico diferenciando FDA 21 CFR § 179.39 (Hg 253,7 nm, Re ≥ 2.200), § 179.41 (xenônio pulsado ≤ 2 ms / ≤ 12,0 J/cm²), Parte 120 HACCP, NSF/ANSI 55 (só água), PMO e 3-A 74-07 / 63-04.',
        intro: 'A desinfecção não térmica por UV-C e luz pulsada reduz patógenos com mínimo aquecimento (< 1,0°C), desde que se mantenham rigorosamente separados os padrões de lâmpadas, escoamento, água potável e 3-A.',
        sections: [
          { title: '1. FDA 21 CFR § 179.39 vs. § 179.41', type: 'regulation', boxText: '§ 179.39: Hg 253,7 nm, Re ≥ 2.200 · § 179.41: xenônio pulsado ≤ 2 ms, ≤ 12,0 J/cm².', content: '§ 179.39 trata de mercúrio baixa pressão com fluxo turbulento em sucos; § 179.41 trata de xenônio pulsado em superfície.' },
          { title: '2. Meta 5-Log HACCP (21 CFR Parte 120)', type: 'regulation', boxText: 'Redução validada 5-log (99,999%) de E. coli O157:H7 ou Cryptosporidium.', content: 'Simulações não substituem validação biodosimétrica oficial.' },
          { title: '3. Profundidade Beer-Lambert (d_90 = 10 / α_254 mm)', type: 'science', boxText: 'Cidra turva (28,5 cm⁻¹): 0,35 mm · Permeado lácteo (42,0 cm⁻¹): 0,24 mm.', content: '90% dos fótons são absorvidos em d_90 = 10 / α_254 mm, exigindo película fina ou vórtices Dean.' },
          { title: '4. NSF/ANSI 55 e FDA PMO', type: 'warning', boxText: 'NSF/ANSI 55 Classe A (40 mJ/cm²) = APENAS água potável · Leite Grau A = PMO.', content: 'Filtros UV domésticos de água não servem para sucos opacos; UV-C não substitui HTST no leite.' },
          { title: '5. Códigos 3-A Corretos (74-07 / 63-04 vs. 54-02)', type: 'data', boxText: '3-A 74-07: sensores · 3-A 63-04: conexões · 3-A 54-02: válvulas de diafragma.', content: 'Projeto sanitário segue EHEDG Doc. 8.' },
          { title: '6. Fotorreativação e CIP', type: 'action', boxText: 'Armazenamento escuro ≤ 4°C · Rascadores PTFE + Suprasil 311 + CIP ácido.', content: 'Bloqueie reparo por fotoliase e elimine pedra de leite.' }
        ],
        conclusion: 'Mantenha separados § 179.39, § 179.41, Parte 120, NSF/ANSI 55, PMO e 3-A 74-07 / 63-04.',
        faqs: [
          { question: '§ 179.39 cobre xenônio pulsado?', answer: 'Não; xenônio pulsado é regido por § 179.41.' },
          { question: 'Qual o Reynolds mínimo em sucos?', answer: 'Re ≥ 2.200 (fluxo turbulento).' },
          { question: 'NSF/ANSI 55 Classe A serve para sucos?', answer: 'Não; é exclusivo para água potável clara.' },
          { question: 'O que cobre 3-A 54-02?', answer: 'Válvulas de diafragma, não reatores UV.' },
          { question: 'Por que d_90 = 10 / α_254 mm?', answer: 'Porque em decaimento base-10, 90% de perda ocorre quando α·x = 1 cm⁻¹·cm.' }
        ],
        tools: [
          { slug: 'commercial-continuous-puvc-disinfection-modeler', name: 'Simulador UV-C Pulsada', desc: 'Modele d_90, fluência e CIP.' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Simulador Ozônio Gasoso', desc: 'Compare FDA 173.368.' },
          { slug: 'water-filter-efficiency-analyzer', name: 'Analisador Filtros Água', desc: 'Escopo NSF água potável.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide',
        title: 'Alerta EU RASFF #2026.9386: Espátula de Nylon e MDA (UE 10/2011, 2020/1245 e 284/2011)',
        excerpt: 'Resumo oficial do RASFF #2026.9386 (21 out 2026, Bélgica FASFC; China) sobre migração de MDA em espátula de nylon sob UE 10/2011, 2020/1245 (LOD 0,002 mg/kg) e 284/2011.',
        intro: 'Em 21 de outubro de 2026, a Bélgica notificou RASFF #2026.9386 por migração de 4,4′-diaminodifenilmetano (MDA) em uma espátula de nylon originária da China.',
        sections: [
          { title: '1. Fatos de RASFF #2026.9386', type: 'regulation', boxText: 'Ref: 2026.9386 · 21 out 2026 · Bélgica · China · Não grave (acompanhamento).', content: 'Houve retirada do mercado na Bélgica e recall ao consumidor na Eslovênia.' },
          { title: '2. O Que é o MDA', type: 'science', boxText: 'Amina aromática primária (AAP) restrita ligada a poliamida de baixa qualidade.', content: 'Óleo quente e molhos ácidos aceleram a lixiviação.' },
          { title: '3. Reg. (UE) 2020/1245 (0,002 mg/kg)', type: 'regulation', boxText: 'AAP listadas REACH Anexo XVII: não detectável a LOD 0,002 mg/kg.', content: 'Outras AAP somadas não podem ultrapassar 0,01 mg/kg.' },
          { title: '4. Controles (UE) 284/2011', type: 'data', boxText: 'Exige declarações e laudos para nylon/melamina da China e Hong Kong.', content: 'Reforça fiscalização aduaneira europeia.' },
          { title: '5. Cuidados Domésticos', type: 'warning', boxText: 'Não deixe nylon encostado na frigideira quente · Descarte peças derretidas.', content: 'Calor excessivo degrada o polímero.' },
          { title: '6. Alternativas Seguras', type: 'action', boxText: 'Aço inox 304, madeira maciça ou silicone curado a platina.', content: 'Prefira utensílios inertes para altas temperaturas.' }
        ],
        conclusion: 'Substitua espátulas de nylon baratas por aço 304, madeira maciça ou silicone platina certificado.',
        faqs: [
          { question: 'O que é RASFF #2026.9386?', answer: 'Notificação belga (21 out 2026) por MDA em espátula de nylon da China.' },
          { question: 'Foi classificado como grave?', answer: 'Não; acompanhamento "não grave", com retiradas em Bélgica e Eslovênia.' },
          { question: 'Qual o limite de AAP em UE 2020/1245?', answer: 'Não detectável a LOD 0,002 mg/kg para AAP restritas.' },
          { question: 'Qual o papel de UE 284/2011?', answer: 'Impõe controle reforçado na importação de nylon e melamina da China e Hong Kong.' },
          { question: 'Melhores substitutos?', answer: 'Aço inox 304, madeira maciça e silicone platina.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Alertas RASFF, FDA e CPSC.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Limites térmicos e químicos.' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'Simulador de Espátulas', desc: 'Cura e contato com óleo.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide',
        title: 'Alerta EU RASFF #2026.7582: Migração Global (Turquia) e 10 mg/dm² (UE 10/2011)',
        excerpt: 'Guia sobre RASFF #2026.7582 (27 ago 2026, Itália; Turquia) com migração global de 15 mg/dm² contra o limite legal de 10 mg/dm² do Reg. (UE) 10/2011 Art. 12.',
        intro: 'Em 27 de agosto de 2026, a Itália emitiu RASFF #2026.7582 após medir 15 mg/dm² de migração global em bandeja/prato da Turquia (50% acima do teto de 10 mg/dm²).',
        sections: [
          { title: '1. Detalhes de RASFF #2026.7582', type: 'regulation', boxText: 'Ref: 2026.7582 · 27 ago 2026 · Itália · Turquia · 15 vs. 10 mg/dm².', content: 'Excesso de migração total em utensílio de contato alimentar.' },
          { title: '2. Limite de Migração Global (10 mg/dm²)', type: 'science', boxText: 'Art. 12 do Reg. (UE) 10/2011: máx. 10 mg não voláteis por dm².', content: 'Mede a inércia total do material plástico.' },
          { title: '3. Simuladores Alimentares', type: 'data', boxText: 'Etanol 10% · Ácido acético 3% · Óleo vegetal · 3 extrações.', content: 'A terceira extração de itens reutilizáveis precisa cumprir 10 mg/dm².' },
          { title: '4. Causas de Falha em Resinas', type: 'warning', boxText: 'Cura incompleta, alimentos ácidos e micro-ondas degradam a peça.', content: 'Gera aspecto esbranquiçado e maior migração.' },
          { title: '5. Regras em Casa', type: 'action', boxText: 'Nunca aqueça melamina no micro-ondas · Descarte pratos ásperos.', content: 'Restrinja resinas a alimentos frios ou mornos.' },
          { title: '6. Louças Mais Seguras', type: 'action', boxText: 'Vidro temperado, porcelana sem chumbo e aço inox 304.', content: 'Praticamente zero migração orgânica.' }
        ],
        conclusion: 'Mantenha melamina longe do micro-ondas e prefira vidro, porcelana ou aço inox 304 para pratos quentes.',
        faqs: [
          { question: 'O que é RASFF #2026.7582?', answer: 'Alerta da Itália (27 ago 2026) por migração total de 15 mg/dm² (limite 10 mg/dm²) em item da Turquia.' },
          { question: 'Qual o limite legal europeu?', answer: '10 mg/dm² sob o Art. 12 do Reg. (UE) 10/2011.' },
          { question: 'Diferença para SML?', answer: 'Global mede tudo; SML limita compostos individuais.' },
          { question: 'Melamina vai ao micro-ondas?', answer: 'Não; jamais use melamina no micro-ondas.' },
          { question: 'Melhores substitutos?', answer: 'Vidro temperado, porcelana vitrificada sem chumbo e aço inox 304.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Alertas RASFF e FDA.' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'Simulador Melamina', desc: 'Calor, acidez e risco.' },
          { slug: 'dishwasher-melamine-leaching-simulator', name: 'Simulador Lava-Louças', desc: 'Envelhecimento por calor.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide',
        title: '商业 UV-C 与脉冲强光液态食品安全指南：FDA 21 CFR 179.39、179.41 与 3-A',
        excerpt: '精确区分 FDA 21 CFR § 179.39（253.7 nm 低压汞灯，Re ≥ 2,200）、§ 179.41（脉冲氙灯 ≤ 2 ms / ≤ 12.0 J/cm²）、Part 120 果汁 HACCP 5-log、NSF/ANSI 55 饮用水边界、PMO 乳品范围、d_90 = 10 / α_254 与 3-A 74-07 / 63-04。',
        intro: '非热 UV-C 与脉冲氙灯可在极低温升（< 1.0°C）下杀灭病原体，但合规的关键在于严格区分光源法规、雷诺数、饮用水认证与 3-A 部件标准。',
        sections: [
          { title: '1. FDA 21 CFR § 179.39 与 § 179.41 区别', type: 'regulation', boxText: '§ 179.39：253.7 nm 低压汞灯、果汁 Re ≥ 2,200 · § 179.41：脉冲氙灯 ≤ 2 ms、≤ 12.0 J/cm²。', content: '两者分别规范连续汞灯与宽谱脉冲表面处理，不可混淆。' },
          { title: '2. 果汁 HACCP (21 CFR Part 120) 5-Log 要求', type: 'regulation', boxText: '对目标致病菌（大肠杆菌 O157:H7 或隐孢子虫）实现 5-log 削减。', content: '软件模拟不能替代权威机构生物剂量验证。' },
          { title: '3. Beer-Lambert 穿透深度（d_90 = 10 / α_254 mm）', type: 'science', boxText: '浑浊苹果汁（28.5 cm⁻¹）：0.35 mm · 乳清渗透液（42.0 cm⁻¹）：0.24 mm。', content: '十进制衰减下 90% 光子在 10 / α_254 mm 内消耗，需薄膜或 Dean 涡流结构。' },
          { title: '4. NSF/ANSI 55 与 FDA PMO 边界', type: 'warning', boxText: 'NSF/ANSI 55 Class A (40 mJ/cm²) 仅限清澈饮用水 · A 级乳品受 PMO 监管。', content: '饮用水 UV 机不可用于果汁杀菌，UV-C 也不能直接替代牛奶 HTST 巴氏杀菌。' },
          { title: '5. 正确的 3-A 标准号（74-07 / 63-04 vs. 54-02）', type: 'data', boxText: '3-A 74-07：传感器 · 3-A 63-04：卫生管件 · 3-A 54-02：仅隔膜阀。', content: '可清洁性参照 EHEDG Doc. 8。' },
          { title: '6. 光复活防控与酸洗 CIP', type: 'action', boxText: '避光冷藏（≤ 4°C）阻断光裂合酶 · PTFE 刮刀 + Suprasil 311 + 磷酸酸洗。', content: '防止蓝光修复并及时清除乳石结垢。' }
        ],
        conclusion: '严格区分 § 179.39、§ 179.41、Part 120、NSF/ANSI 55、PMO 与 3-A 74-07 / 63-04 才能确保液态食品紫外线工艺合规。',
        faqs: [
          { question: '§ 179.39 是否规范脉冲氙灯？', answer: '否；脉冲氙灯另见 § 179.41（≤ 2 ms，≤ 12.0 J/cm²）。' },
          { question: '果汁在 § 179.39 下的最低雷诺数是多少？', answer: 'Re ≥ 2,200（湍流）。' },
          { question: 'NSF/ANSI 55 Class A 能处理浑浊苹果汁吗？', answer: '不能，仅认证清澈饮用水。' },
          { question: '3-A 54-02 实际是什么标准？', answer: '隔膜阀标准，而非紫外反应器标准。' },
          { question: '为什么 d_90 = 10 / α_254 mm？', answer: '十进制衰减 α·x = 1 时透光率降至 10%，即 10 / α mm。' }
        ],
        tools: [
          { slug: 'commercial-continuous-puvc-disinfection-modeler', name: '脉冲 UV-C 模拟器', desc: '量化 d_90、剂量与结垢。' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: '气态臭氧模拟器', desc: '对比 FDA 173.368。' },
          { slug: 'water-filter-efficiency-analyzer', name: '净水器效能分析', desc: 'NSF 饮用水边界参考。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide',
        title: '欧盟 RASFF #2026.9386 尼龙锅铲 MDA 迁移警报：EU 10/2011、2020/1245 与 284/2011 指南',
        excerpt: '解析 2026 年 10 月 21 日比利时通报的 RASFF #2026.9386（中国产尼龙锅铲迁移 4,4′-二氨基二苯甲烷 MDA），依据 (EU) 2020/1245（LOD 0.002 mg/kg）与 (EU) 284/2011。',
        intro: '2026 年 10 月 21 日（10 月 30 日确认），比利时 FASFC 通报 RASFF #2026.9386：市场抽检发现中国产尼龙锅铲迁移 4,4′-二氨基二苯甲烷（MDA）。',
        sections: [
          { title: '1. RASFF #2026.9386 核心事实', type: 'regulation', boxText: '编号：2026.9386 · 2026-10-21 · 比利时 · 中国 · 非严重（跟进）。', content: '比利时实施下架撤回，斯洛文尼亚发起消费者召回。' },
          { title: '2. 什么是 MDA', type: 'science', boxText: '受限初级芳香胺（PAA），源于聚酰胺聚合不全或劣化料。', content: '高温热油与酸性酱汁加速迁移。' },
          { title: '3. (EU) 2020/1245 与 0.002 mg/kg LOD', type: 'regulation', boxText: 'REACH 附录 XVII 第 43 条 PAA：检出限 0.002 mg/kg 不得检出。', content: '其余未列名 PAA 总量不得超过 0.01 mg/kg。' },
          { title: '4. (EU) 284/2011 进口查验', type: 'data', boxText: '针对中国及香港聚酰胺/密胺厨具实施强化申报与抽检。', content: '重点防控黑色尼龙铲勺的 PAA 风险。' },
          { title: '5. 家庭厨房警示', type: 'warning', boxText: '勿将尼龙铲搁置在热锅边缘 · 弃用熔边发臭铲具。', content: '过热会加速低分子物和胺类溶出。' },
          { title: '6. 安全替代材质', type: 'action', boxText: '304 不锈钢、整木铲或认证铂金硫化硅胶。', content: '高温翻炒更安心。' }
        ],
        conclusion: '避免劣质尼龙铲接触高温油与酸液，优先升级为 304 不锈钢、整木或铂金硅胶。',
        faqs: [
          { question: 'RASFF #2026.9386 是什么？', answer: '2026 年 10 月 21 日比利时通报的中国产尼龙锅铲 MDA 迁移事件。' },
          { question: '风险等级是严重吗？', answer: '非严重（跟进通报），但比利时已下架、斯洛文尼亚已召回。' },
          { question: 'EU 2020/1245 限值是多少？', answer: '受限 PAA 单项 LOD 0.002 mg/kg 不得检出。' },
          { question: 'EU 284/2011 有何作用？', answer: '强化中国与香港聚酰胺及密胺厨具的进口检测。' },
          { question: '最安全的替代铲具？', answer: '304 不锈钢、整木或认证铂金硫化硅胶。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '跟踪 RASFF / FDA / CPSC。' },
          { slug: 'kitchen-plastic-leaching-checker', name: '塑料溶出检测器', desc: '核查温度与酸性风险。' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: '硅胶铲模拟', desc: '查看硫化与油脂接触。' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide',
        title: '欧盟 RASFF #2026.7582 总迁移超标警报（土耳其）：EU 10/2011 10 mg/dm² 指南',
        excerpt: '解读 2026 年 8 月 27 日意大利通报的 RASFF #2026.7582（土耳其产托盘/餐盘总迁移 15 mg/dm² 超过 10 mg/dm² 法定上限）及安全替代方案。',
        intro: '2026 年 8 月 27 日，意大利通报 RASFF #2026.7582：土耳其产食品接触托盘/餐盘的总迁移量达 15 mg/dm²，超过法规上限 50%。',
        sections: [
          { title: '1. RASFF #2026.7582 详情', type: 'regulation', boxText: '编号：2026.7582 · 2026-08-27 · 意大利 · 土耳其 · 15 vs. 10 mg/dm²。', content: '总迁移量（OML）明显超标。' },
          { title: '2. 什么是总迁移限值 10 mg/dm²', type: 'science', boxText: '(EU) 10/2011 第 12 条：每平方分米非挥发迁移总量 ≤ 10 mg。', content: '用于衡量塑料整体化学惰性。' },
          { title: '3. 欧盟食品模拟物测试', type: 'data', boxText: '10% 乙醇 · 3% 乙酸 · 植物油 · 重复使用须测 3 次。', content: '第三次萃取仍须 ≤ 10 mg/dm²。' },
          { title: '4. 树脂餐盘为何超标', type: 'warning', boxText: '固化不足、热酸与微波加速表面析出粉化。', content: '易产生异味与失光。' },
          { title: '5. 家用防护要点', type: 'action', boxText: '密胺禁入微波炉 · 丢弃发白起毛餐盘。', content: '仅用于冷食或温热固体。' },
          { title: '6. 低迁移替代餐具', type: 'action', boxText: '钢化玻璃、无铅釉瓷与 304 不锈钢。', content: '高温酸性食物首选。' }
        ],
        conclusion: '切勿将密胺或树脂托盘放入微波炉，高温热食优先选用玻璃、无铅瓷器或 304 不锈钢。',
        faqs: [
          { question: 'RASFF #2026.7582 报告了什么？', answer: '2026 年 8 月 27 日意大利通报土耳其产餐盘/托盘总迁移达 15 mg/dm²（限值 10）。' },
          { question: '欧盟总迁移上限是多少？', answer: '10 mg/dm²（Regulation (EU) 10/2011 Art. 12）。' },
          { question: '总迁移与特定迁移 (SML) 区别？', answer: '前者测全部非挥发物总量，后者限制单一有害物质。' },
          { question: '密胺餐盘能微波加热吗？', answer: '不能，禁止微波。' },
          { question: '哪些餐具迁移最低？', answer: '钢化玻璃、无铅瓷器与 304 不锈钢。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '追踪 RASFF 与 FDA。' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: '密胺甲醛模拟', desc: '评估高温酸性迁移。' },
          { slug: 'dishwasher-melamine-leaching-simulator', name: '洗碗机密胺模拟', desc: '检查热洗老化风险。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-puvc-fluid-disinfection-fda-179-39-179-41-guide',
        title: '商業 UV-C・パルス光液状食品安全ガイド：FDA 21 CFR 179.39・179.41・3-A',
        excerpt: 'FDA 21 CFR § 179.39（253.7 nm 低圧水銀・Re ≥ 2,200）、§ 179.41（パルス光 ≤ 2 ms / ≤ 12.0 J/cm²）、Part 120 5-log、NSF/ANSI 55 飲料水限定、PMO、d_90 = 10 / α_254、3-A 74-07・63-04 を正確に整理。',
        intro: '非加熱 UV-C およびパルス光殺菌は品温上昇を 1.0°C 未満に抑えつつ微生物を低減しますが、光源規格・乱流条件・飲料水基準・3-A 部品番号を混同しない設計が不可欠です。',
        sections: [
          { title: '1. FDA 21 CFR § 179.39 と § 179.41', type: 'regulation', boxText: '§ 179.39：253.7 nm 水銀灯・果汁 Re ≥ 2,200 · § 179.41：キセノン ≤ 2 ms・≤ 12.0 J/cm²。', content: '連続低圧水銀灯と広帯域パルス光表面殺菌は別条文で規定されています。' },
          { title: '2. Juice HACCP（21 CFR Part 120）5-Log', type: 'regulation', boxText: '大腸菌 O157:H7 等に対する 5-log（99.999%）検証が必須。', content: '計算値だけで認証に代えることはできません。' },
          { title: '3. Beer-Lambert d_90 = 10 / α_254 mm', type: 'science', boxText: '混濁果汁（28.5 cm⁻¹）：0.35 mm · 乳清（42.0 cm⁻¹）：0.24 mm。', content: '常用対数減衰では 10 / α_254 mm で 90% 吸収されるため薄膜化または Dean 渦流が必須です。' },
          { title: '4. NSF/ANSI 55 と FDA PMO の境界', type: 'warning', boxText: 'NSF/ANSI 55 Class A（40 mJ/cm²）は飲料水専用 · グレード A 乳製品は PMO。', content: '飲料水用装置で果汁処理はできません。' },
          { title: '5. 正しい 3-A 規格番号', type: 'data', boxText: '3-A 74-07：センサー · 3-A 63-04：継手 · 3-A 54-02：ダイヤフラム弁専用。', content: '洗浄性設計は EHEDG Doc. 8 に準拠します。' },
          { title: '6. 光回復対策と酸 CIP', type: 'action', boxText: '遮光冷蔵（≤ 4°C）· PTFE ワイパー・Suprasil 311・リン酸 CIP。', content: '青色光修復と乳石付着を確実に抑止します。' }
        ],
        conclusion: '§ 179.39、§ 179.41、Part 120、NSF/ANSI 55、PMO、3-A 74-07 / 63-04 の正確な切り分けが安全設計の基本です。',
        faqs: [
          { question: '§ 179.39 はパルス放電キセノンを対象にしますか？', answer: 'いいえ。パルス光は § 179.41 の管轄です。' },
          { question: '果汁の最低レイノルズ数は？', answer: 'Re ≥ 2,200 の乱流が求められます。' },
          { question: 'NSF/ANSI 55 Class A は果汁に使えますか？', answer: 'いいえ。透明な飲料水専用です。' },
          { question: '3-A 54-02 の対象機器は？', answer: 'ダイヤフラム弁であり、UV 装置ではありません。' },
          { question: 'なぜ d_90 = 10 / α_254 mm なのですか？', answer: '常用対数減衰で α·x = 1 のとき透過率 10% となるためです。' }
        ],
        tools: [
          { slug: 'commercial-continuous-puvc-disinfection-modeler', name: 'パルス UV-C モデル', desc: 'd_90・線量・汚れを解析。' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: '気体オゾンモデル', desc: 'FDA 173.368 と比較。' },
          { slug: 'water-filter-efficiency-analyzer', name: '浄水器性能分析', desc: 'NSF 飲料水基準を確認。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-9386-nylon-spatula-mda-paa-migration-guide',
        title: 'EU RASFF #2026.9386 ナイロン製ヘラ MDA 移行通知：EU 10/2011・2020/1245・284/2011 ガイド',
        excerpt: '2026年10月21日ベルギー通知（中国産ナイロンヘラの 4,4′-ジアミノジフェニルメタン MDA 移行）を (EU) 2020/1245（LOD 0.002 mg/kg）と 284/2011 で解説。',
        intro: '2026年10月21日、ベルギー連邦フードチェーン安全庁（FASFC）は中国産ナイロン製サービングヘラから MDA が移行したとして RASFF #2026.9386 を通知しました。',
        sections: [
          { title: '1. RASFF #2026.9386 概要', type: 'regulation', boxText: '番号：2026.9386 · 2026-10-21 · ベルギー · 中国 · 非重大（フォローアップ）。', content: 'ベルギーで市場撤去、スロベニアで消費者リコールが行われました。' },
          { title: '2. MDA とは', type: 'science', boxText: 'ポリアミド製品に由来し得る規制対象の第一級芳香族アミン（PAA）。', content: '高温油や酸で溶出が加速します。' },
          { title: '3. (EU) 2020/1245 検出下限 0.002 mg/kg', type: 'regulation', boxText: 'REACH 付属書 XVII 対象 PAA は LOD 0.002 mg/kg で不検出必須。', content: 'その他 PAA 合計は 0.01 mg/kg 以下。' },
          { title: '4. (EU) 284/2011 輸入検査', type: 'data', boxText: '中国・香港産ポリアミド/メラミン製調理器具の申告・検査を義務化。', content: '黒色ナイロン器具の監視強化が続いています。' },
          { title: '5. 家庭での注意点', type: 'warning', boxText: '熱い鍋の縁に放置しない · 溶けや異臭のある器具は廃棄。', content: '過熱はアミン移行を早めます。' },
          { title: '6. 安全な代替素材', type: 'action', boxText: '304 ステンレス、無垢木製、認証プラチナシリコン。', content: '高温調理では不活性素材へ切替を。' }
        ],
        conclusion: '安価なナイロンヘラを高温油や酸性料理に放置せず、ステンレス・木製・プラチナシリコンを選びましょう。',
        faqs: [
          { question: 'RASFF #2026.9386 とは？', answer: '2026年10月21日ベルギー通知の中国産ナイロンヘラ MDA 移行事例です。' },
          { question: '重大リスク判定ですか？', answer: '非重大（フォローアップ）ですが一部市場で回収が実施されました。' },
          { question: 'EU 2020/1245 の基準値は？', answer: '対象 PAA 個別 LOD 0.002 mg/kg で不検出です。' },
          { question: 'EU 284/2011 の役割は？', answer: '中国・香港産ポリアミド/メラミン調理器具の輸入検査義務化です。' },
          { question: '安全な代替ヘラは？', answer: '304 ステンレス、無垢木製、プラチナシリコン。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'RASFF・FDA・CPSC を監視。' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'プラスチック溶出診断', desc: '耐熱・耐酸条件を確認。' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'シリコンヘラ診断', desc: '加硫等級と油接触を評価。' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-7582-overall-migration-food-contact-eu-10-2011-guide',
        title: 'EU RASFF #2026.7582 総移行量超過通知（トルコ）：10 mg/dm² 基準ガイド',
        excerpt: '2026年8月27日イタリア通知の RASFF #2026.7582（トルコ産トレイ/皿の総移行量 15 mg/dm² vs 基準 10 mg/dm²）と安全な食器選びを解説。',
        intro: '2026年8月27日、イタリアはトルコ産食品接触トレイ/皿から法定上限（10 mg/dm²）を 50% 上回る 15 mg/dm² の総移行量を検出し、RASFF #2026.7582 を通知しました。',
        sections: [
          { title: '1. RASFF #2026.7582 の事実', type: 'regulation', boxText: '番号：2026.7582 · 2026-08-27 · イタリア · トルコ · 15 vs 10 mg/dm²。', content: '総移行量（OML）基準違反が確認されました。' },
          { title: '2. 総移行上限 10 mg/dm² の意味', type: 'science', boxText: '(EU) 10/2011 第12条：不揮発性溶出総量 10 mg/dm² 以下。', content: 'プラスチック全体の化学的不活性さを測る指標です。' },
          { title: '3. 疑似食品試験', type: 'data', boxText: '10% エタノール・3% 酢酸・植物油で 3 回反復抽出。', content: '反復使用品は 3 回目抽出でも適合が必要です。' },
          { title: '4. 樹脂皿が基準を超える原因', type: 'warning', boxText: '硬化不足・酸・電子レンジ加熱で表面が劣化。', content: '白濁・異臭・溶出増を招きます。' },
          { title: '5. 家庭での予防策', type: 'action', boxText: 'メラミンは電子レンジ厳禁 · 傷や白化のある皿は廃棄。', content: '低温〜常温用途に限定します。' },
          { title: '6. 低移行の代替食器', type: 'action', boxText: '強化ガラス・無鉛磁器・304 ステンレス。', content: '熱いスープや酸味料理に最適です。' }
        ],
        conclusion: 'メラミンや樹脂トレイの電子レンジ加熱を避け、日常の熱い食事にはガラス・無鉛磁器・304 ステンレスを使いましょう。',
        faqs: [
          { question: 'RASFF #2026.7582 の内容は？', answer: '2026年8月27日イタリア通知のトルコ産トレイ/皿の総移行量超過（15 vs 10 mg/dm²）です。' },
          { question: 'EU の総移行量上限は？', answer: '10 mg/dm²（(EU) 10/2011 第12条）です。' },
          { question: 'SML との違いは？', answer: 'OML は総溶出量、SML は個別化学物質の上限です。' },
          { question: 'メラミン皿はレンジ加熱できますか？', answer: '不可です。絶対に加熱しないでください。' },
          { question: '移行が最も少ない食器は？', answer: '強化ガラス、無鉛磁器、304 ステンレスです。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'RASFF・FDA を確認。' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'メラミン溶出モデル', desc: '温度と酸性を評価。' },
          { slug: 'dishwasher-melamine-leaching-simulator', name: '食洗機メラミン診断', desc: '温水劣化を確認。' }
        ]
      }
    }
  };

  const cfg = map[lang];
  return [cfg.g1, cfg.g2, cfg.g3].map(g => ({
    slug: g.slug,
    title: g.title,
    excerpt: g.excerpt,
    date: DATE,
    readTime: cfg.readTime,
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

const FILES = [
  ['en', 'src/data/blog.json'],
  ['es', 'src/data/blog.es.json'],
  ['pt', 'src/data/blog.pt.json'],
  ['zh-cn', 'src/data/blog.zh-cn.json'],
  ['ja', 'src/data/blog.ja.json']
];

for (const [lang, rel] of FILES) {
  const full = path.join(ROOT, rel);
  const raw = fs.readFileSync(full, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const arr = JSON.parse(raw);
  const additions = buildLang(lang);
  let added = 0;
  for (const item of additions) {
    const idx = arr.findIndex(x => x.slug === item.slug);
    if (idx >= 0) {
      arr[idx] = item;
    } else {
      arr.push(item);
      added++;
    }
  }
  const serialized = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(full, eol === '\r\n' ? serialized.replace(/\n/g, '\r\n') : serialized, 'utf8');
  console.log(`✅ ${rel}: +${added} added (total=${arr.length})`);
}
