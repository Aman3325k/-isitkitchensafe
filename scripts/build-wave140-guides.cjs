#!/usr/bin/env node
/**
 * Wave 140: Publish 3 authoritative safety guides across 5 languages (209 -> 212 / 1,060 localized articles)
 * 1. commercial-retort-autoclave-botulinum-f0-asme-safety-guide
 * 2. ballerina-farm-jar-seal-botulism-fda-recall-2026-guide
 * 3. aldi-priano-tortelloni-botulism-fda-recall-2026-guide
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

function makeGuides(lang) {
  const L = {
    en: {
      readTime: '6 min read',
      g1: {
        slug: 'commercial-retort-autoclave-botulinum-f0-asme-safety-guide',
        title: 'Commercial Retort Autoclave Safety Guide: FDA 21 CFR 113, 9 CFR 431 & ASME UG-35.2',
        excerpt: 'Verified thermal-processing and pressure-vessel guide covering FDA 21 CFR Part 113 (§ 113.40(a)/(b)/(e)/(j), § 113.83, § 113.89), USDA-FSIS 9 CFR Part 431 (replacing legacy §§ 318.300/381.300), 12-D F0 calculation, air-pocket venting, overpressure equilibrium, and ASME UG-35.2 door interlocks.',
        intro: 'Low-acid hermetically sealed foods (equilibrium pH > 4.6, water activity aw > 0.85) require validated pressurized thermal processing above boiling water to achieve commercial sterility. This guide aligns U.S. FDA, USDA-FSIS, and ASME pressure-vessel clauses without legacy misattributions.',
        sections: [
          { title: '1. FDA 21 CFR § 113.40 Classifications (Steam, Water & Spray)', type: 'regulation', boxText: '(a) Still steam · (b) Still water immersion · (e) Discontinuous agitating water · (j) Water spray / cascading "other systems".', content: 'Cascading water-spray retorts are frequently mislabeled as § 113.40(e). Under eCFR 21 CFR § 113.40, subsection (e) covers discontinuous agitating water retorts; pure water-spray systems are generally evaluated under § 113.40(j) ("Other systems") and must still maintain calibrated temperature-indicating devices (TIDs), continuous recorders, verified flow, and air overpressure controls.' },
          { title: '2. 12-D Commercial Sterility Benchmark (F0 ≥ 2.52 / 3.0 min)', type: 'science', boxText: 'D121.1 = 0.21 min · z = 10°C (18°F) · Theoretical 12-D = 2.52 min · Standard operational floor: F0 ≥ 3.0 min.', content: 'Using the Bigelow General Method, F0 converts time-temperature history into equivalent minutes at 121.11°C (250.0°F). Processors file scheduled processes established by a competent processing authority under 21 CFR § 113.83 (and Part 108), commonly targeting F0 = 4.5 to 6.0+ minutes for operational margin and control of thermophilic spoilage.' },
          { title: '3. USDA-FSIS 9 CFR Part 431 Replaces Legacy §§ 318.300 / 381.300', type: 'regulation', boxText: 'Consolidation rule: meat & poultry canning moved to unified 9 CFR Part 431 (HACCP exemption under § 417.2(b)(3) when compliant).', content: 'Older technical references still cite 9 CFR §§ 318.300–318.311 (meat) and §§ 381.300–381.311 (poultry). USDA-FSIS removed and reserved those legacy subparts, uniting thermally processed, commercially sterile meat and poultry establishments under 9 CFR Part 431.' },
          { title: '4. Air Venting, Dalton’s Law & § 113.89 Deviation Rules', type: 'warning', boxText: 'Trapped air drops actual steam temperature below gauge readings · § 113.89 requires reprocess, authority review, or destruction.', content: 'Non-condensable air dilutes steam partial pressure and lowers heat transfer from > 3,500 W/m²K (condensing steam) to < 450 W/m²K. Any shortfall in venting, initial temperature, or hold time is a process deviation under 21 CFR § 113.89—not a recall citation (recalls fall under Part 7)—mandating quarantine, full reprocessing, evaluation by a processing authority, or destruction.' },
          { title: '5. Container ΔP, Cooling-Lag Buckling & Overpressure Control', type: 'data', boxText: 'Buckle limits: 3-pc tinplate 34 psid · 2-pc aluminum 19.5 psid · Retort pouch 14 psid · Glass lug jar 6.5 psid.', content: 'Internal vapor plus heated headspace gas expand during processing and early cooling. If retort external pressure drops before container cores cool (cooling lag), outward ΔP can peak double seams or pop lug caps. Synchronized 10–18 psig compressed-air overpressure keeps ΔP safely inside closure limits without causing external paneling.' },
          { title: '6. ASME BPVC Section VIII Div. 1 (UG-35.2) Door Interlocks', type: 'action', boxText: '48-in door @ 45 psig = 81,430 lbf (36.9 t) thrust · Interlock ceiling ≤ 0.2 psig · ASME UV-stamped PRV.', content: 'UG-35.2 requires redundant holding and locking safeguards so quick-actuating autoclave doors cannot be pressurized until fully engaged, and residual pressure must be vented via manual test bleeders before unlocking. Conduct double-seam teardowns at least every 4 operating hours and NIST-traceable TID checks annually.' }
        ],
        conclusion: 'Accurate retort compliance pairs current citations (FDA 21 CFR Part 113, USDA 9 CFR Part 431, ASME UG-35.2) with validated 12-D F0 schedules, disciplined air venting, synchronized cooling overpressure, and 4-hour closure inspections.',
        faqs: [
          { question: 'What is the difference between 21 CFR § 113.40(b), (e), and (j)?', answer: 'Subsection (b) covers still water-immersion retorts, (e) covers discontinuous agitating water retorts, and (j) covers "other systems" including cascading water-spray retorts.' },
          { question: 'What does 21 CFR § 113.89 require after a venting or temperature deviation?', answer: 'Processors must set aside affected lots and either fully reprocess them, obtain an evaluation from a competent processing authority, or destroy the product, with separate deviation logs.' },
          { question: 'Did USDA-FSIS replace 9 CFR §§ 318.300 and 381.300?', answer: 'Yes. Both meat and poultry commercial sterility regulations were consolidated into 9 CFR Part 431.' },
          { question: 'Why is the 12-D F0 target sometimes written 2.52 min and sometimes 3.0 min?', answer: 'Multiplying 12 × D121.1 (0.21 min) gives the theoretical minimum of 2.52 minutes; regulators and industry commonly adopt F0 ≥ 3.0 min (and 4.5–6.0+ min commercially) as a conservative safety floor.' },
          { question: 'How much hydrostatic force acts on a 48-inch retort door at 45 psig?', answer: 'F = 45 psi × π × (24 in)² = 81,430 lbf (approximately 36.9 metric tons), underscoring why ASME UG-35.2 interlocks require ≤ 0.2 psig before unlocking.' }
        ],
        tools: [
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Retort Autoclave F0 Modeler', desc: 'Simulate 12-D F0, cooling lag & ASME UG-35.2.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Pressure Cooker Simulator', desc: 'Compare home vs. commercial pressure controls.' },
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'Pressure Steamer Gasket Modeler', desc: 'Check elastomer seals & door interlock safety.' }
        ]
      },
      g2: {
        slug: 'ballerina-farm-jar-seal-botulism-fda-recall-2026-guide',
        title: 'Ballerina Farm Jar Recall (Dec 24, 2026): Compromised Seals, Lot Codes & FDA Safety Guide',
        excerpt: 'Official breakdown of the FDA-posted Ballerina Farm voluntary recall (Dec 24, 2026) covering 16 oz Tomato Relish and Chunky Pear & Apple Sauce glass jars sold Nov 30–Dec 23, 2026 in Utah due to compromised seals and potential Clostridium botulinum risk.',
        intro: 'On December 24, 2026, the U.S. FDA published a voluntary recall notice from Ballerina Farm (Kamas, Utah) covering all 16 oz glass jars of Tomato Relish and Chunky Pear & Apple Sauce after employees discovered broken or compromised jar seals, creating a potential risk of Clostridium botulinum contamination.',
        sections: [
          { title: '1. Exact Recalled Products & Lot Codes', type: 'regulation', boxText: 'Tomato Relish (16 oz jar, lot 120426) · Chunky Pear & Apple Sauce (16 oz jar, lots 112026, 112526, 120426) · Includes ALL jars sold.', content: 'Both items were packaged in 16 oz clear glass mason-style jars with gold-colored metal screw-on lids. Although specific coded lots were highlighted, the recall covers ALL jars of Tomato Relish and Chunky Pear & Apple Sauce—including any un-coded or alternatively labeled jars—sold during the distribution window.' },
          { title: '2. Retail Locations & Distribution Dates', type: 'data', boxText: 'Sold Nov 30 – Dec 23, 2026 · Midway Grocery (101 W. Main St., Ste. 102, Midway, UT 84049) & Kamas Farm Stand, UT.', content: 'Distribution was limited to direct consumer sales at those two Utah retail locations. At the time of the FDA notice, no illnesses had been reported.' },
          { title: '3. Why Compromised Jar Seals Pose a Serious Safety Risk', type: 'science', boxText: 'Broken vacuum seals allow oxygen/microbial ingress and invalidate shelf stability even when food looks and smells normal.', content: 'In thermally packed jars, hermetic vacuum seals maintain commercial stability by keeping external bacteria out and protecting internal headspace integrity. Once a lid seal lifts, dents, or leaks, food can spoil or permit anaerobic micro-niches to develop—and Clostridium botulinum cannot be detected by sight, smell, or taste.' },
          { title: '4. Immediate Do-Not-Open & Double-Bag Disposal Steps', type: 'warning', boxText: 'Do NOT taste, open, or consume · Seal intact jars inside two plastic bags · Place in outside trash away from pets.', content: 'If you have an affected jar, avoid opening it for inspection or pouring contents down the sink. Place the jar carefully into a plastic bag, seal it, put it inside a second sealed bag, and dispose of it in outdoor household waste. Wash hands and any surfaces that touched leaking residue with soap and warm water.' },
          { title: '5. Refund Without Physical Return (Official Contacts)', type: 'action', boxText: 'Refund to original payment method · No jar return needed · Phone: 385-223-2009 · support@ballerinafarm.com.', content: 'Ballerina Farm is issuing refunds to the original payment method without requiring consumers to return recalled jars or fill out paperwork. Contact customer support at 385-223-2009 (Mon–Fri, 9:00 a.m.–5:00 p.m. MST) or support@ballerinafarm.com.' },
          { title: '6. Home & Artisan Glass Jar Seal Inspection Checklist', type: 'action', boxText: 'Depressed center button · Zero rim nicks · Intact plastisol ring · Never rely on water-bath canning for low-acid foods.', content: 'Always verify a concave vacuum button on shelf-stable jars before opening, inspect screw-on lids for rust or denting, and refrigerate promptly after breaking the seal. For low-acid foods (pH > 4.6), only validated pressure-canning or commercial retort processes achieve 12-D safety.' }
        ],
        conclusion: 'Consumers who purchased Ballerina Farm 16 oz Tomato Relish or Chunky Pear & Apple Sauce between Nov 30 and Dec 23, 2026 should not open or consume the jars, should double-bag and discard them, and can request a refund at 385-223-2009 or support@ballerinafarm.com.',
        faqs: [
          { question: 'Which Ballerina Farm products are included in the Dec 24, 2026 FDA recall?', answer: 'All 16 oz clear glass mason-style jars of Tomato Relish (incl. lot 120426) and Chunky Pear & Apple Sauce (incl. lots 112026, 112526, 120426) sold Nov 30 – Dec 23, 2026.' },
          { question: 'Where were the recalled jars sold?', answer: 'At the Ballerina Farm Store / Midway Grocery (101 W. Main St., Suite 102, Midway, UT 84049) and the Kamas Farm Stand in Utah.' },
          { question: 'Were any illnesses reported in this recall?', answer: 'No illnesses had been reported at the time of the December 24, 2026 FDA recall posting.' },
          { question: 'Do I have to return the jar to get a refund?', answer: 'No. Ballerina Farm provides refunds to the original payment method without requiring a physical return. Call 385-223-2009 (Mon–Fri, 9 a.m.–5 p.m. MST) or email support@ballerinafarm.com.' },
          { question: 'How should I safely discard a recalled glass jar with a compromised seal?', answer: 'Do not open or taste it. Double-bag the sealed jar in plastic bags and place it directly in outdoor household trash, then wash your hands with warm soapy water.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Check live FDA, CPSC & EU RASFF alerts.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Retort Autoclave F0 Modeler', desc: 'Inspect glass lug closure & ΔP seal limits.' },
          { slug: 'kitchen-hazard-emergency-triage', name: 'Kitchen Hazard Triage', desc: 'Immediate guidance for compromised packaging.' }
        ]
      },
      g3: {
        slug: 'aldi-priano-tortelloni-botulism-fda-recall-2026-guide',
        title: 'ALDI Priano Tortelloni Recall (Nov 2026): Lot T9101926, Cold-Chain Risk & Refund Guide',
        excerpt: 'Official FDA recall guide (announced Nov 16 / posted Nov 17, 2026) for ALDI Priano Protein Carbonara and Herb & Cheese Tortelloni (9 oz, Lot T9101926, Best By 12/18/2026) sold in AL, GA, NC, and SC due to temperature-control failure.',
        intro: 'On November 16, 2026 (posted by the U.S. FDA on November 17, 2026), ALDI (Batavia, IL) recalled select 9 oz packages of refrigerated Priano Protein Carbonara Tortelloni and Priano Protein Herb & Cheese Tortelloni after identifying potential temperature-control lapses during storage, distribution, or retail sale.',
        sections: [
          { title: '1. Exact Recalled Products, Lot & Expiration', type: 'regulation', boxText: 'Priano Protein Carbonara (9 oz) & Herb & Cheese Tortelloni (9 oz) · Lot: T9101926 · Best By: 12/18/2026.', content: 'Inspect plastic refrigerated pasta trays in your fridge or freezer (in case you froze extra packs). Only Lot T9101926 with Best If Used By date 12/18/2026 is covered by this recall notice.' },
          { title: '2. Affected States & Retail Channels', type: 'data', boxText: 'ALDI stores & online channels in Alabama (AL), Georgia (GA), North Carolina (NC), and South Carolina (SC).', content: 'Shoppers in those four states who bought refrigerated Priano Protein Tortelloni—including grocery delivery or curbside pickup orders—should check lot codes immediately, even if items were transferred to the freezer.' },
          { title: '3. Why Cold-Chain Temperature Abuses Matter', type: 'science', boxText: 'Reduced-oxygen refrigerated pasta (MAP / vacuum packs) relies on continuous ≤ 40°F (4°C) control to prevent C. botulinum growth.', content: 'Fresh filled pasta sold in modified-atmosphere plastic trays has high moisture, low acid, and low oxygen inside the seal. If cold-chain refrigeration rises into temperature-abuse zones during transit or display, psychrotrophic or non-proteolytic spores can grow without visible mold or foul odor.' },
          { title: '4. Official Refund & Support Instructions', type: 'action', boxText: 'Do NOT eat · Discard or return to local ALDI for full refund · Hotline: 844-484-0332 (Mon–Fri, 9 a.m.–5 p.m. EST).', content: 'ALDI advises customers not to cook or consume affected pasta even if it looks and smells normal. Return unopened packages to your local ALDI store for a full refund or discard them in sealed trash. Customer service: 844-484-0332.' },
          { title: '5. How Freezing Does Not Undo Prior Temperature Abuse', type: 'warning', boxText: 'Home freezers pause microbial growth but do NOT eliminate heat-stable issues or pre-formed byproducts.', content: 'If a recalled tray sat above safe refrigeration before purchase and was later placed in your home freezer, thawing and cooking will not make it reliably safe. Always dispose of or return recalled Lot T9101926 packages.' },
          { title: '6. Home Refrigerator Cold-Chain Verification', type: 'action', boxText: 'FDA Food Code TCS limit: ≤ 41°F (5°C) · Recommended home fridge target: 35°F–38°F (2°C–3°C) · Dedicated thermometer.', content: 'Store refrigerated pasta on middle or lower interior shelves rather than door bins, keep an independent appliance thermometer visible (target ≤ 40°F / 4°C), and unpack chilled groceries immediately after transit.' }
        ],
        conclusion: 'Check refrigerated and frozen pasta packages from ALDI stores in AL, GA, NC, and SC for Lot T9101926 (Best By 12/18/2026). Do not consume affected trays—discard or return them to ALDI for a full refund (844-484-0332).',
        faqs: [
          { question: 'Which ALDI Priano Tortelloni products were recalled in November 2026?', answer: '9 oz plastic packages of Priano Protein Carbonara Tortelloni and Priano Protein Herb & Cheese Tortelloni, Lot T9101926, Best If Used By 12/18/2026.' },
          { question: 'Which states received the affected pasta?', answer: 'Select ALDI stores and online orders serving Alabama, Georgia, North Carolina, and South Carolina.' },
          { question: 'What triggered the ALDI Priano Tortelloni recall?', answer: 'A potential failure to maintain proper refrigeration temperatures during storage, distribution, or sale, allowing growth of pathogens including Clostridium botulinum.' },
          { question: 'What if I already froze Lot T9101926 pasta?', answer: 'Do not thaw or eat it. Freezing does not reverse prior temperature abuse—discard or return it to ALDI for a full refund.' },
          { question: 'How can consumers contact ALDI about this recall?', answer: 'Call ALDI customer service at 844-484-0332 (Monday–Friday, 9:00 a.m. to 5:00 p.m. EST).' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Monitor FDA, USDA, CPSC & EU RASFF alerts.' },
          { slug: 'refrigerator-defrost-safety-modeler', name: 'Refrigerator Defrost Modeler', desc: 'Check cold-zone abuse & TCS storage limits.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Retort Autoclave F0 Modeler', desc: 'Compare thermal sterilization vs. cold chain.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-retort-autoclave-botulinum-f0-asme-safety-guide',
        title: 'Guía de Retorta Comercial: FDA 21 CFR 113, 9 CFR 431 y ASME UG-35.2',
        excerpt: 'Guía técnica verificada: FDA 21 CFR Parte 113 (§ 113.40(a)/(b)/(e)/(j), § 113.83, § 113.89), USDA 9 CFR Parte 431 (reemplaza §§ 318.300/381.300), cálculo 12-D F0, purga de aire, sobrepresión y trabas ASME UG-35.2.',
        intro: 'Los alimentos poco ácidos en envases herméticos (pH > 4,6, aw > 0,85) requieren esterilización presurizada validada. Esta guía unifica las normas vigentes de FDA, USDA-FSIS y ASME.',
        sections: [
          { title: '1. Clasificación FDA 21 CFR § 113.40', type: 'regulation', boxText: '(a) Vapor estático · (b) Inmersión estática · (e) Agua agitada discontinua · (j) Lluvia/cascada.', content: 'Las retortas de lluvia de agua suelen clasificarse bajo § 113.40(j) ("otros sistemas"), no bajo (e), manteniendo sensores TID, registradores continuos y control de sobrepresión.' },
          { title: '2. Referencia 12-D (F0 ≥ 2,52 / 3,0 min)', type: 'science', boxText: 'D121,1 = 0,21 min · z = 10 °C · 12-D teórico = 2,52 min · Piso operativo ≥ 3,0 min.', content: 'La integral de Bigelow convierte el historial térmico en minutos equivalentes a 121,11 °C. Los procesos registrados (§ 113.83) suelen apuntar a F0 de 4,5–6,0+ min.' },
          { title: '3. USDA-FSIS 9 CFR Parte 431', type: 'regulation', boxText: 'Consolida los antiguos §§ 318.300 (carne) y 381.300 (aves).', content: 'USDA-FSIS agrupó todas las reglas de esterilidad comercial en 9 CFR Parte 431, vinculadas a la exención HACCP bajo § 417.2(b)(3) cuando se cumplen.' },
          { title: '4. Purga de Aire y Desviaciones § 113.89', type: 'warning', boxText: '§ 113.89 regula desviaciones de proceso (reprocesar, evaluar o destruir), no retiros Parte 7.', content: 'El aire atrapado reduce la presión parcial del vapor y la transferencia térmica por debajo de 450 W/m²K. Toda desviación exige retención y revisión por autoridad competente.' },
          { title: '5. ΔP, Enfriamiento y Sobrepresión', type: 'data', boxText: 'Límites: hojalata 34 · aluminio 19,5 · bolsa 14 · vidrio lug 6,5 psid.', content: 'La despresurización brusca antes de enfriar el núcleo pandea cierres; 10–18 psig de aire comprimido protegen envases flexibles, vidrio y aluminio fino.' },
          { title: '6. Enclavamientos ASME UG-35.2', type: 'action', boxText: 'Puerta 48 in a 45 psig = 81.430 lbf (36,9 t) · Liberación ≤ 0,2 psig · Válvula ASME UV.', content: 'UG-35.2 exige bloqueo redundante contra presurización sin cierre completo y purga manual para confirmar presión cero antes de abrir. Revise cierres cada 4 h.' }
        ],
        conclusion: 'El cumplimiento exige citas exactas (21 CFR 113, 9 CFR 431, ASME UG-35.2), validación F0 12-D, purga verificada y control sincronizado de sobrepresión.',
        faqs: [
          { question: '¿Qué diferencia a 21 CFR § 113.40(b), (e) y (j)?', answer: '(b) inmersión estática, (e) agua agitada discontinua y (j) otros sistemas como lluvia de agua.' },
          { question: '¿Qué exige § 113.89 ante una desviación?', answer: 'Aislar el lote y reprocesarlo, evaluarlo por autoridad competente o destruirlo con registro separado.' },
          { question: '¿Sustituyó 9 CFR Parte 431 a § 318.300?', answer: 'Sí, unificó carne (§ 318.300) y aves (§ 381.300).' },
          { question: '¿Por qué F0 figura como 2,52 min o 3,0 min?', answer: '12 × 0,21 = 2,52 min teórico; la operación fija ≥ 3,0 min como margen seguro.' },
          { question: '¿Qué fuerza actúa sobre una puerta de 48 in a 45 psig?', answer: '81.430 lbf (36,9 t métricas), por lo que UG-35.2 exige ≤ 0,2 psig antes de abrir.' }
        ],
        tools: [
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Simulador de Retorta F0', desc: 'Modele F0 12-D, enfriamiento y UG-35.2.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador de Olla a Presión', desc: 'Compare controles domésticos y comerciales.' },
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'Junta de Vaporera a Presión', desc: 'Verifique sellos y enclavamientos.' }
        ]
      },
      g2: {
        slug: 'ballerina-farm-jar-seal-botulism-fda-recall-2026-guide',
        title: 'Retiro FDA Ballerina Farm (24 dic 2026): Sellos Comprometidos y Guía de Seguridad',
        excerpt: 'Resumen oficial FDA del retiro voluntario de Ballerina Farm (frascos de vidrio de 16 oz Tomato Relish y Chunky Pear & Apple Sauce, UT, nov 30–dic 23, 2026) por sellos comprometidos y riesgo potencial de Clostridium botulinum.',
        intro: 'El 24 de diciembre de 2026, la FDA publicó el retiro voluntario de Ballerina Farm (Kamas, Utah) de todos los frascos de 16 oz de Tomato Relish y Chunky Pear & Apple Sauce tras detectarse tapas con sellos defectuosos.',
        sections: [
          { title: '1. Productos y Lotes Afectados', type: 'regulation', boxText: 'Tomato Relish (16 oz, lote 120426) · Chunky Pear & Apple Sauce (16 oz, lotes 112026, 112526, 120426).', content: 'Envases de vidrio transparente tipo mason de 16 oz con tapa metálica dorada. Incluye todos los frascos vendidos en el periodo, incluso sin código.' },
          { title: '2. Puntos de Venta y Fechas', type: 'data', boxText: '30 nov – 23 dic 2026 · Midway Grocery (101 W. Main St., Ste. 102, Midway, UT 84049) y Kamas Farm Stand.', content: 'Venta directa exclusiva en esos dos locales de Utah. Sin enfermedades reportadas al emitirse el aviso.' },
          { title: '3. Por Qué Falla la Seguridad con un Sello Roto', type: 'science', boxText: 'Un cierre al vacío roto compromete la estabilidad aunque el olor o aspecto parezcan normales.', content: 'Al perder hermeticidad, el envase deja entrar microorganismos y puede permitir proliferación anaerobia indetectable al olfato o a la vista.' },
          { title: '4. Eliminación Segura en Doble Bolsa', type: 'warning', boxText: 'NO abrir, probar ni consumir · Doble bolsa sellada · Basura exterior.', content: 'Deseche los frascos cerrados dentro de dos bolsas de plástico selladas en un contenedor exterior y lávese bien las manos.' },
          { title: '5. Reembolso Sin Devolver el Frasco', type: 'action', boxText: '385-223-2009 (lun–vie, 9–17 MST) · support@ballerinafarm.com.', content: 'La empresa reembolsa al método de pago original sin exigir devolución física ni formularios.' },
          { title: '6. Lista de Control para Frascos de Vidrio', type: 'action', boxText: 'Botón cóncavo · Sin óxido ni melladuras · Refrigerar al abrir.', content: 'Compruebe el botón de vacío antes de cada uso. Los alimentos poco ácidos requieren autoclave o envasadora a presión validada.' }
        ],
        conclusion: 'Si adquirió estos frascos de Ballerina Farm entre el 30 de nov y el 23 de dic de 2026, deséchelos en doble bolsa sin abrir y solicite reembolso en 385-223-2009 o support@ballerinafarm.com.',
        faqs: [
          { question: '¿Qué productos cubre el retiro del 24 de dic de 2026?', answer: 'Todos los frascos de 16 oz de Tomato Relish (incl. lote 120426) y Chunky Pear & Apple Sauce (incl. lotes 112026, 112526, 120426).' },
          { question: '¿Dónde se vendieron?', answer: 'En Midway Grocery (101 W. Main St., Ste. 102, Midway, UT) y Kamas Farm Stand en Utah.' },
          { question: '¿Hubo casos de enfermedad?', answer: 'Ninguno reportado al momento del aviso FDA.' },
          { question: '¿Se requiere devolver el frasco?', answer: 'No; solicite reembolso al 385-223-2009 o support@ballerinafarm.com.' },
          { question: '¿Cómo desechar el envase?', answer: 'Sin abrir, en doble bolsa plástica sellada en la basura exterior.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas FDA, CPSC y UE RASFF.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Simulador de Retorta F0', desc: 'Límites ΔP de cierres lug de vidrio.' },
          { slug: 'kitchen-hazard-emergency-triage', name: 'Triaje de Riesgos', desc: 'Pasos ante envases dañados.' }
        ]
      },
      g3: {
        slug: 'aldi-priano-tortelloni-botulism-fda-recall-2026-guide',
        title: 'Retiro FDA ALDI Priano Tortelloni (nov 2026): Lote T9101926 y Reembolso',
        excerpt: 'Guía oficial del retiro FDA (16/17 nov 2026): ALDI Priano Protein Carbonara y Herb & Cheese Tortelloni (9 oz, lote T9101926, caducidad 12/18/2026) en AL, GA, NC y SC por fallo de cadena de frío.',
        intro: 'El 16 de noviembre de 2026 (publicado por la FDA el 17 de noviembre), ALDI retiró bandejas refrigeradas de Priano Protein Carbonara y Herb & Cheese Tortelloni por posibles fallos de temperatura.',
        sections: [
          { title: '1. Productos, Lote y Fecha', type: 'regulation', boxText: '9 oz Carbonara y Herb & Cheese · Lote T9101926 · Best By 12/18/2026.', content: 'Revise tanto el refrigerador como el congelador si compró varias unidades para guardar.' },
          { title: '2. Estados Afectados', type: 'data', boxText: 'Alabama, Georgia, Carolina del Norte y Carolina del Sur (tiendas y canal online).', content: 'Aplica a tiendas ALDI seleccionadas y pedidos de entrega en esos cuatro estados.' },
          { title: '3. Riesgo por Pérdida de Cadena de Frío', type: 'science', boxText: 'Pasta fresca en atmósfera modificada requiere ≤ 40 °F (4 °C) continuos.', content: 'Con alta humedad, baja acidez y poco oxígeno, un abuso térmico puede favorecer Clostridium botulinum sin señales visibles de deterioro.' },
          { title: '4. Reembolso y Contacto ALDI', type: 'action', boxText: 'Descartar o devolver para reembolso total · 844-484-0332 (lun–vie, 9–17 EST).', content: 'No consuma el producto aunque luzca o huela normal. Devuélvalo a ALDI o deséchelo sellado.' },
          { title: '5. Congelar No Corrige el Abuso Previo', type: 'warning', boxText: 'Congelar solo pausa el crecimiento; no garantiza seguridad tras pérdida de frío.', content: 'No descongele ni cocine el lote T9101926 si ya estaba congelado en casa.' },
          { title: '6. Control de Temperatura en Casa', type: 'action', boxText: 'Límite FDA Food Code: ≤ 41 °F (5 °C) · Meta ideal: 35–38 °F (2–3 °C).', content: 'Use un termómetro independiente en el estante medio y evite guardar pasta fresca en la puerta.' }
        ],
        conclusion: 'Revise sus bandejas ALDI Priano en AL, GA, NC y SC buscando el lote T9101926 (12/18/2026) y solicite reembolso completo (844-484-0332).',
        faqs: [
          { question: '¿Qué variedades están incluidas?', answer: 'Priano Protein Carbonara y Herb & Cheese Tortelloni (9 oz), lote T9101926, Best By 12/18/2026.' },
          { question: '¿En qué estados se vendió?', answer: 'Alabama, Georgia, Carolina del Norte y Carolina del Sur.' },
          { question: '¿Cuál fue el motivo?', answer: 'Posible fallo de control de temperatura durante almacenamiento, distribución o venta.' },
          { question: '¿Puedo comerlo si lo congelé?', answer: 'No. Deséchelo o devuélvalo para reembolso.' },
          { question: '¿Cuál es el teléfono de ALDI?', answer: '844-484-0332 (lunes a viernes, 9:00 a.m. a 5:00 p.m. EST).' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas FDA, USDA, CPSC y RASFF.' },
          { slug: 'refrigerator-defrost-safety-modeler', name: 'Control de Cadena de Frío', desc: 'Evalúe riesgos TCS y temperaturas.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Simulador de Retorta F0', desc: 'Compare esterilización vs. frío.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-retort-autoclave-botulinum-f0-asme-safety-guide',
        title: 'Guia de Retorta Comercial: FDA 21 CFR 113, 9 CFR 431 e ASME UG-35.2',
        excerpt: 'Guia verificado: FDA 21 CFR Parte 113 (§ 113.40(a)/(b)/(e)/(j), § 113.83, § 113.89), USDA 9 CFR Parte 431 (substitui §§ 318.300/381.300), cálculo 12-D F0, purga de ar, contrapressão e travas ASME UG-35.2.',
        intro: 'Alimentos de baixa acidez hermeticamente fechados (pH > 4,6, aw > 0,85) exigem processamento térmico pressurizado validado acima de 100 °C. Este guia alinha FDA, USDA-FSIS e ASME.',
        sections: [
          { title: '1. Classificações FDA 21 CFR § 113.40', type: 'regulation', boxText: '(a) Vapor estático · (b) Imersão estática · (e) Água agitada descontínua · (j) Spray/cascata.', content: 'Retortas spray/cascata normalmente entram em § 113.40(j) ("outros sistemas"), não em (e), mantendo TIDs calibrados, registradores e contrapressão.' },
          { title: '2. Referência 12-D (F0 ≥ 2,52 / 3,0 min)', type: 'science', boxText: 'D121,1 = 0,21 min · z = 10 °C · 12-D teórico = 2,52 min · Piso operacional ≥ 3,0 min.', content: 'A integral de Bigelow converte o ciclo em minutos equivalentes a 121,11 °C. Processos registrados (§ 113.83) usam em geral F0 4,5–6,0+ min.' },
          { title: '3. USDA-FSIS 9 CFR Parte 431', type: 'regulation', boxText: 'Unifica os antigos §§ 318.300 (carnes) e 381.300 (aves).', content: 'As antigas subseções foram removidas e consolidadas na 9 CFR Parte 431, mantendo isenção HACCP (§ 417.2(b)(3)) quando atendidas.' },
          { title: '4. Purga de Ar e Desvios § 113.89', type: 'warning', boxText: '§ 113.89 trata de desvios de processo (reprocessar, avaliar ou destruir), não recalls Parte 7.', content: 'Ar retido reduz a pressão parcial do vapor e derruba a transferência térmica. Desvios exigem isolamento e análise por autoridade competente.' },
          { title: '5. ΔP, Resfriamento e Contrapressão', type: 'data', boxText: 'Limites: aço 34 · alumínio 19,5 · sachê 14 · vidro lug 6,5 psid.', content: 'Despressurização rápida antes do resfriamento causa flambagem; 10–18 psig de ar comprimido protegem embalagens sensíveis.' },
          { title: '6. Travas ASME UG-35.2', type: 'action', boxText: 'Porta 48 pol a 45 psig = 81.430 lbf (36,9 t) · Liberação ≤ 0,2 psig · Válvula ASME UV.', content: 'UG-35.2 exige travas redundantes impedindo pressurizar mal fechado e alívio manual antes da abertura. Inspecione recravação a cada 4 h.' }
        ],
        conclusion: 'Conformidade sólida combina normas atuais (21 CFR 113, 9 CFR 431, ASME UG-35.2), F0 12-D validado, purga completa e contrapressão sincronizada.',
        faqs: [
          { question: 'Qual a diferença entre § 113.40(b), (e) e (j)?', answer: '(b) imersão estática, (e) água agitada descontínua e (j) outros sistemas como spray/cascata.' },
          { question: 'O que o § 113.89 exige após um desvio?', answer: 'Isolar o lote para reprocessamento completo, avaliação por autoridade competente ou descarte.' },
          { question: 'A 9 CFR Parte 431 substituiu § 318.300?', answer: 'Sim, consolidando carnes (§ 318.300) e aves (§ 381.300).' },
          { question: 'Por que F0 é citado como 2,52 ou 3,0 min?', answer: '12 × 0,21 = 2,52 min teórico; ≥ 3,0 min é o piso operacional conservador.' },
          { question: 'Qual a força numa porta de 48 pol a 45 psig?', answer: '81.430 lbf (36,9 toneladas métricas), exigindo ≤ 0,2 psig antes da abertura.' }
        ],
        tools: [
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Simulador de Retorta F0', desc: 'Modele F0 12-D, resfriamento e UG-35.2.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador de Panela de Pressão', desc: 'Compare controles domésticos e industriais.' },
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'Gaxeta de Vaporera', desc: 'Inspecione vedações e travas.' }
        ]
      },
      g2: {
        slug: 'ballerina-farm-jar-seal-botulism-fda-recall-2026-guide',
        title: 'Recall FDA Ballerina Farm (24 dez 2026): Vedações Comprometidas e Guia',
        excerpt: 'Aviso oficial FDA (24 dez 2026): Ballerina Farm recolhe potes de 16 oz Tomato Relish e Chunky Pear & Apple Sauce (UT, 30 nov–23 dez 2026) por vedação comprometida e risco potencial de C. botulinum.',
        intro: 'Em 24 de dezembro de 2026, a FDA divulgou o recall voluntário da Ballerina Farm (Kamas, UT) para todos os potes de 16 oz de Tomato Relish e Chunky Pear & Apple Sauce após falhas de vedação.',
        sections: [
          { title: '1. Produtos e Lotes', type: 'regulation', boxText: 'Tomato Relish (16 oz, lote 120426) · Chunky Pear & Apple Sauce (16 oz, lotes 112026, 112526, 120426).', content: 'Potes de vidro tipo mason com tampa dourada. Abrange todas as unidades vendidas no período.' },
          { title: '2. Locais e Datas de Venda', type: 'data', boxText: '30 nov – 23 dez 2026 · Midway Grocery (101 W. Main St., Ste. 102, Midway, UT) e Kamas Farm Stand.', content: 'Sem casos de doença relatados até a publicação do aviso.' },
          { title: '3. Risco da Falha de Vedação', type: 'science', boxText: 'Perda de vácuo invalida a estabilidade mesmo sem cheiro ou aparência anormal.', content: 'Selos rompidos permitem entrada de microrganismos e risco anaeróbio indetectável pelos sentidos.' },
          { title: '4. Descarte Seguro em Sacola Dupla', type: 'warning', boxText: 'NÃO abrir, provar ou consumir · Sacola dupla selada · Lixo externo.', content: 'Descarte o pote fechado em duas sacolas plásticas e lave bem as mãos.' },
          { title: '5. Reembolso Sem Devolução', type: 'action', boxText: '385-223-2009 (seg–sex, 9–17 MST) · support@ballerinafarm.com.', content: 'Reembolso no pagamento original sem exigir devolução física do produto.' },
          { title: '6. Verificação de Potes de Vidro', type: 'action', boxText: 'Botão côncavo · Tampa sem ferrugem · Refrigerar após abrir.', content: 'Alimentos de baixa acidez exigem panela de pressão ou retorta validada.' }
        ],
        conclusion: 'Não abra nem consuma potes Ballerina Farm comprados entre 30 nov e 23 dez 2026; descarte em sacola dupla e peça reembolso em 385-223-2009.',
        faqs: [
          { question: 'Quais itens foram recolhidos?', answer: 'Potes de 16 oz Tomato Relish (incl. lote 120426) e Chunky Pear & Apple Sauce (incl. lotes 112026, 112526, 120426).' },
          { question: 'Onde foram vendidos?', answer: 'Midway Grocery e Kamas Farm Stand, em Utah.' },
          { question: 'Houve doenças relatadas?', answer: 'Nenhuma relatada no aviso da FDA.' },
          { question: 'Preciso devolver o pote?', answer: 'Não; contate 385-223-2009 ou support@ballerinafarm.com.' },
          { question: 'Como descartar?', answer: 'Fechado, em sacola plástica dupla no lixo externo.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Alertas FDA, CPSC e RASFF.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Simulador de Retorta F0', desc: 'Limites ΔP de tampas lug.' },
          { slug: 'kitchen-hazard-emergency-triage', name: 'Triagem de Riscos', desc: 'Ações para embalagens violadas.' }
        ]
      },
      g3: {
        slug: 'aldi-priano-tortelloni-botulism-fda-recall-2026-guide',
        title: 'Recall FDA ALDI Priano Tortelloni (nov 2026): Lote T9101926 e Reembolso',
        excerpt: 'Guia oficial FDA (16/17 nov 2026): ALDI Priano Protein Carbonara e Herb & Cheese Tortelloni (9 oz, lote T9101926, validade 12/18/2026) em AL, GA, NC e SC por falha de refrigeração.',
        intro: 'Em 16 de novembro de 2026 (publicado pela FDA em 17 nov), o ALDI recolheu massas refrigeradas Priano Protein Tortelloni após possível falha de temperatura na cadeia fria.',
        sections: [
          { title: '1. Produtos e Lote', type: 'regulation', boxText: '9 oz Carbonara e Herb & Cheese · Lote T9101926 · Validade 12/18/2026.', content: 'Verifique também embalagens eventualmente congeladas em casa.' },
          { title: '2. Estados Abrangidos', type: 'data', boxText: 'Alabama, Georgia, Carolina do Norte e Carolina do Sul.', content: 'Vendas em lojas físicas ALDI e canais online regionais.' },
          { title: '3. Risco da Cadeia Fria Quebrada', type: 'science', boxText: 'Massas em atmosfera modificada exigem ≤ 40 °F (4 °C) contínuos.', content: 'Falhas térmicas favorecem C. botulinum mesmo sem odor ou mofo visível.' },
          { title: '4. Reembolso e Telefone', type: 'action', boxText: 'Descarte ou devolva ao ALDI · 844-484-0332 (seg–sex, 9–17 EST).', content: 'Não prepare nem consuma mesmo com aspecto normal.' },
          { title: '5. Congelamento Não Corrige', type: 'warning', boxText: 'Congelar não elimina riscos de abuso térmico anterior.', content: 'Descarte ou devolva pacotes do lote T9101926 mesmo se estiverem congelados.' },
          { title: '6. Controle de Geladeira', type: 'action', boxText: 'FDA Food Code: ≤ 41 °F (5 °C) · Alvo doméstico: 35–38 °F (2–3 °C).', content: 'Use termômetro próprio e guarde massas frescas nas prateleiras centrais.' }
        ],
        conclusion: 'Verifique seu refrigerador e freezer em AL, GA, NC e SC pelo lote T9101926 e solicite reembolso integral (844-484-0332).',
        faqs: [
          { question: 'Quais produtos entraram no recall?', answer: 'Priano Protein Carbonara e Herb & Cheese Tortelloni (9 oz), lote T9101926, validade 12/18/2026.' },
          { question: 'Em quais estados?', answer: 'AL, GA, NC e SC.' },
          { question: 'Qual o motivo?', answer: 'Possível falha de temperatura durante armazenamento, distribuição ou venda.' },
          { question: 'E se eu congelei o produto?', answer: 'Não consuma; descarte ou devolva ao ALDI.' },
          { question: 'Qual o contato do ALDI?', answer: '844-484-0332 (segunda a sexta, 9h–17h EST).' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Monitoramento FDA, USDA, CPSC e RASFF.' },
          { slug: 'refrigerator-defrost-safety-modeler', name: 'Modelo de Degelo e Frio', desc: 'Avalie limites TCS de refrigeração.' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'Simulador de Retorta F0', desc: 'Compare esterilização vs. frio.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-retort-autoclave-botulinum-f0-asme-safety-guide',
        title: '商用杀菌釜安全指南：FDA 21 CFR 113、USDA 9 CFR 431 与 ASME UG-35.2',
        excerpt: '核实 FDA 21 CFR Part 113（§ 113.40(a)/(b)/(e)/(j)、§ 113.83、§ 113.89）、USDA-FSIS 9 CFR Part 431（取代旧 § 318.300/381.300）、12-D F0、排气除空、反压平衡及 ASME UG-35.2 门联锁。',
        intro: '低酸性密封食品（pH > 4.6、aw > 0.85）需经验证的高压热力杀菌才能达到商业无菌。本文系统梳理最新美国 FDA、USDA-FSIS 与 ASME 规范。',
        sections: [
          { title: '1. FDA 21 CFR § 113.40 设备分类', type: 'regulation', boxText: '(a) 静止蒸汽 · (b) 静止水浸 · (e) 间歇回转水浸 · (j) 淋水/其他系统。', content: '淋水式杀菌釜常误标为 § 113.40(e)；实际 (e) 仅涵盖回转水浸，淋水系统通常归入 (j)，同样须配校准温度计、记录仪与反压控制。' },
          { title: '2. 12-D 商业无菌基准 (F0 ≥ 2.52 / 3.0 min)', type: 'science', boxText: 'D121.1 = 0.21 min · z = 10°C · 理论 12-D = 2.52 min · 常规下限 ≥ 3.0 min。', content: '依据 Bigelow 积分折算为 121.11°C 等效时间，商业备案工艺（§ 113.83）通常设定 F0 = 4.5–6.0+ min。' },
          { title: '3. USDA-FSIS 9 CFR Part 431 整合旧规', type: 'regulation', boxText: '取代原 §§ 318.300（肉类）和 381.300（禽类）。', content: 'USDA-FSIS 已将肉禽商业无菌规定统一并入 9 CFR Part 431，合规企业可依 § 417.2(b)(3) 豁免重复 HACCP 微生物项。' },
          { title: '4. 冷空气排气与 § 113.89 偏差处置', type: 'warning', boxText: '§ 113.89 管辖工艺偏差（重杀菌/评估/销毁），召回属 Part 7。', content: '不凝性空气会压低蒸汽分压并将换热系数降至 450 W/m²K 以下；任何排气或温度偏差均须隔离并依 § 113.89 处置。' },
          { title: '5. ΔP、降温滞后与反压保护', type: 'data', boxText: '抗胀极限：马口铁 34 · 铝罐 19.5 · 软袋 14 · 玻璃瓶 6.5 psid。', content: '罐芯未冷而釜压骤降会导致卷封起峰。同步施加 10–18 psig 压缩空气反压可保护薄壁容器与热封口。' },
          { title: '6. ASME UG-35.2 快开门联锁', type: 'action', boxText: '48 英寸门 @ 45 psig 推力 = 81,430 lbf (36.9 t) · ≤ 0.2 psig 解锁 · UV 安全阀。', content: '未锁紧前禁止升压，开盖前须经检压旋塞确认残压 ≤ 0.2 psig，并每 4 小时拆检双重卷封。' }
        ],
        conclusion: '合规管理须匹配最新条款（21 CFR 113、9 CFR 431、ASME UG-35.2），严控 12-D F0、排气除空与同步反压。',
        faqs: [
          { question: '§ 113.40(b)、(e) 和 (j) 有何区别？', answer: '(b) 静止水浸，(e) 间歇回转水浸，(j) 其他系统（含淋水式）。' },
          { question: '出现偏差后 § 113.89 要求怎么做？', answer: '隔离批次后重杀菌、交权威机构评估或依法销毁并独立建档。' },
          { question: '9 CFR Part 431 是否替代了 § 318.300？', answer: '是的，已将肉类和禽类罐头规定合并。' },
          { question: '为何 F0 常写作 2.52 或 3.0 分钟？', answer: '12 × 0.21 = 2.52 min 为理论下限，实务常取 ≥ 3.0 min 作为保守安全下限。' },
          { question: '48 英寸釜门在 45 psig 下受多大推力？', answer: '约 81,430 lbf（36.9 吨），故 UG-35.2 规定残压 ≤ 0.2 psig 方可解锁。' }
        ],
        tools: [
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: '高压杀菌釜 F0 模拟器', desc: '模拟 12-D F0、降温滞后与 UG-35.2。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '电压力锅安全模拟器', desc: '对比家用与商用压力控制。' },
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: '蒸箱门密封圈模拟器', desc: '核查密封圈与安全联锁。' }
        ]
      },
      g2: {
        slug: 'ballerina-farm-jar-seal-botulism-fda-recall-2026-guide',
        title: 'FDA 召回 Ballerina Farm (2026年12月24日)：玻璃瓶密封失效指南',
        excerpt: 'FDA 官方召回汇总：Ballerina Farm 召回 16 oz Tomato Relish 与 Chunky Pear & Apple Sauce 玻璃瓶（犹他州，11月30日–12月23日），因瓶盖密封受损存在肉毒杆菌潜在风险。',
        intro: '2026 年 12 月 24 日，美国 FDA 发布犹他州 Ballerina Farm 自愿召回通知，涉及全部 16 oz Tomato Relish 与 Chunky Pear & Apple Sauce 玻璃瓶。',
        sections: [
          { title: '1. 涉事产品与批号', type: 'regulation', boxText: 'Tomato Relish（16 oz，批号 120426）· Chunky Pear & Apple Sauce（16 oz，批号 112026/112526/120426）。', content: '透明 16 oz 梅森风格玻璃瓶配金色螺旋金属盖，涵盖销售期全部产品。' },
          { title: '2. 销售地点与时间', type: 'data', boxText: '2026年11月30日–12月23日 · Midway Grocery 与 Kamas Farm Stand（犹他州）。', content: '公告发布时暂未收到相关患病报告。' },
          { title: '3. 密封破损的风险', type: 'science', boxText: '真空失效后即便外观气味正常也不能保证安全。', content: '破损密封会导致微生物侵入，且潜在风险无法通过看或闻察觉。' },
          { title: '4. 严禁开瓶与双层套袋丢弃', type: 'warning', boxText: '请勿开盖、品尝或食用 · 双层塑料袋封口丢入室外垃圾桶。', content: '处理后请用肥皂和温水彻底洗手。' },
          { title: '5. 免退货退款方式', type: 'action', boxText: '385-223-2009（周一至周五 9–17 MST）· support@ballerinafarm.com。', content: '无需寄回实物，直接退回原支付账户。' },
          { title: '6. 家用玻璃瓶密封核查', type: 'action', boxText: '检查中心真空凸扣 · 无锈蚀压痕 · 开封即冷藏。', content: '低酸性食品严禁仅用沸水浴罐装，须使用经验证的高压杀菌方式。' }
        ],
        conclusion: '购买了上述 Ballerina Farm 玻璃瓶的消费者请勿开封食用，双层套袋丢弃并联系 385-223-2009 或 support@ballerinafarm.com 退款。',
        faqs: [
          { question: '召回涉及哪些产品？', answer: '全部 16 oz Tomato Relish（含 120426）及 Chunky Pear & Apple Sauce（含 112026/112526/120426）。' },
          { question: '在何处销售？', answer: '犹他州 Midway Grocery 与 Kamas Farm Stand。' },
          { question: '有无患病报告？', answer: 'FDA 发布时暂无报告。' },
          { question: '需要寄回瓶子才能退款吗？', answer: '不需要，致电 385-223-2009 或发邮件至 support@ballerinafarm.com。' },
          { question: '如何安全丢弃？', answer: '勿开盖，双层套袋后投入室外垃圾桶。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '全球召回扫描器', desc: '追踪 FDA/CPSC/RASFF 最新通告。' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: '高压杀菌釜 F0 模拟器', desc: '核查玻璃旋盖 ΔP 耐受极限。' },
          { slug: 'kitchen-hazard-emergency-triage', name: '厨房应急分诊', desc: '破损包装安全处置步骤。' }
        ]
      },
      g3: {
        slug: 'aldi-priano-tortelloni-botulism-fda-recall-2026-guide',
        title: 'FDA 召回 ALDI Priano 意面 (2026年11月)：批号 T9101926 与退款指南',
        excerpt: 'FDA 召回指南（2026年11月16/17日）：ALDI 召回 AL/GA/NC/SC 销售的 9 oz Priano Protein Carbonara 与 Herb & Cheese Tortelloni（批号 T9101926，Best By 12/18/2026），系温度控制失效。',
        intro: '2026 年 11 月 16 日（FDA 11 月 17 日刊发），ALDI 宣布召回冷藏 Priano Protein 夹心意面部分批次，原因是储运或销售环节可能存在温度失控。',
        sections: [
          { title: '1. 产品、批号与保质期', type: 'regulation', boxText: '9 oz Carbonara 与 Herb & Cheese · 批号 T9101926 · Best By 12/18/2026。', content: '若曾将冷藏意面转入冷冻室保存，也请一并核对批号。' },
          { title: '2. 涉及州及渠道', type: 'data', boxText: '阿拉巴马、佐治亚、北卡与南卡（ALDI 门店及线上订单）。', content: '涵盖上述四州门店及配送订单。' },
          { title: '3. 冷链失效风险', type: 'science', boxText: '气调冷藏意面须持续 ≤ 40°F (4°C)。', content: '高水分低酸且低氧包装一旦经历高温失控，即便无异味或霉点也可能滋生风险菌。' },
          { title: '4. 退款热线', type: 'action', boxText: '勿食 · 退回 ALDI 全额退款 · 844-484-0332（周一至周五 9–17 EST）。', content: '即便外观气味正常也请丢弃或退回门店。' },
          { title: '5. 冷冻不能抵消此前失温', type: 'warning', boxText: '家用冷冻无法逆转此前发生的冷链温度偏差。', content: '请勿解冻烹饪 T9101926 批次。' },
          { title: '6. 家用冰箱温度核查', type: 'action', boxText: 'FDA Food Code 上限 ≤ 41°F (5°C) · 建议 35–38°F (2–3°C)。', content: '在冷藏室中层放置独立温度计，避免将冷藏鲜面放在门架上。' }
        ],
        conclusion: '请 AL、GA、NC、SC 消费者核查冰箱与冷冻柜中批号 T9101926，勿食用并致电 844-484-0332 或退回门店全额退款。',
        faqs: [
          { question: '涉事产品有哪些？', answer: '9 oz Priano Protein Carbonara 与 Herb & Cheese Tortelloni（T9101926，12/18/2026）。' },
          { question: '涉及哪些州？', answer: 'AL、GA、NC 与 SC。' },
          { question: '召回原因是什么？', answer: '储运或销售温度控制不当可能引发肉毒杆菌等风险。' },
          { question: '已经冷冻了还能吃吗？', answer: '不能，请丢弃或退货。' },
          { question: 'ALDI 客服电话？', answer: '844-484-0332（工作日 9:00–17:00 EST）。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '全球召回扫描器', desc: '实时监控 FDA/USDA/CPSC/RASFF。' },
          { slug: 'refrigerator-defrost-safety-modeler', name: '冷藏化霜食安模型', desc: '检查冷链与 TCS 温度限值。' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: '高压杀菌釜 F0 模拟器', desc: '对比热灭菌与冷链控温。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-retort-autoclave-botulinum-f0-asme-safety-guide',
        title: '業務用レトルト安全ガイド：FDA 21 CFR 113・USDA 9 CFR 431・ASME UG-35.2',
        excerpt: 'FDA 21 CFR Part 113 (§ 113.40(a)/(b)/(e)/(j)・§ 113.83・§ 113.89)、USDA 9 CFR Part 431（旧 §§ 318.300/381.300 統合）、12-D F0 値、ベント排気、過圧制御、ASME UG-35.2 扉インターロックを解説。',
        intro: '低酸性密封食品（pH > 4.6・aw > 0.85）は商業的無菌達成のため 100°C 超の加圧熱殺菌が必須です。最新の米国法規制と圧力容器要件を整理します。',
        sections: [
          { title: '1. FDA 21 CFR § 113.40 の分類', type: 'regulation', boxText: '(a) 静止蒸気・(b) 静止水浸漬・(e) 回分式攪拌水・(j) シャワー式「その他」。', content: 'シャワー式レトルトは (e) ではなく (j) として評価されるのが一般的で、校正済み TID・記録計・過圧制御が必須です。' },
          { title: '2. 12-D 基準 (F0 ≥ 2.52 / 3.0 分)', type: 'science', boxText: 'D121.1 = 0.21 分・z = 10°C・理論 12-D = 2.52 分・実務下限 ≥ 3.0 分。', content: 'Bigelow 一般法で 121.11°C 等価分に換算。届出工程（§ 113.83）では通常 4.5〜6.0+ 分の余裕を設けます。' },
          { title: '3. USDA-FSIS 9 CFR Part 431 への統合', type: 'regulation', boxText: '旧 §§ 318.300（食肉）・381.300（家きん）を統合。', content: '食肉・家きん缶詰の商業的無菌規定は 9 CFR Part 431 に一本化され、遵守時は § 417.2(b)(3) の HACCP 免除対象となります。' },
          { title: '4. 排気不足と § 113.89 逸脱対応', type: 'warning', boxText: '§ 113.89 は工程逸脱対応（再殺菌・評価・廃棄）、リコールは Part 7。', content: '残留空気は蒸気分圧と伝熱係数を大きく低下させます。逸脱時は隔離の上で再殺菌・責任者評価・廃棄を行います。' },
          { title: '5. ΔP・冷却ラグ・カウンター過圧', type: 'data', boxText: '座屈限界：ブリキ 34・アルミ 19.5・パウチ 14・ガラス瓶 6.5 psid。', content: '急減圧は外向き座屈を招きます。10〜18 psig の同期過圧でシール破損を防ぎます。' },
          { title: '6. ASME UG-35.2 扉インターロック', type: 'action', boxText: '48 インチ扉 @ 45 psig = 81,430 lbf (36.9 t)・≤ 0.2 psig 解除・UV 安全弁。', content: '完全施錠前の昇圧防止と残圧確認前の開放阻止、および 4 時間毎の巻締解体検査が重要です。' }
        ],
        conclusion: '現行法令（21 CFR 113・9 CFR 431・ASME UG-35.2）と 12-D F0・排気検証・過圧制御をセットで運用しましょう。',
        faqs: [
          { question: '§ 113.40(b)・(e)・(j) の違いは？', answer: '(b) 静止水浸漬、(e) 回分式攪拌水、(j) シャワー式などその他システムです。' },
          { question: '逸脱時の § 113.89 の要件は？', answer: '隔離の上で完全再殺菌、有資格者評価、または廃棄し記録を別保管します。' },
          { question: '9 CFR Part 431 は旧 § 318.300 を置き換えましたか？', answer: 'はい、食肉・家きんの規定が統合されました。' },
          { question: 'F0 が 2.52 分と 3.0 分の双方で書かれる理由は？', answer: '理論値 12 × 0.21 = 2.52 分に対し、安全余裕を取った実務下限が 3.0 分以上です。' },
          { question: '48 インチ扉（45 psig）の推力は？', answer: '約 81,430 lbf（36.9 トン）です。' }
        ],
        tools: [
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'レトルト F0 シミュレーター', desc: '12-D F0・冷却ラグ・UG-35.2 を検証。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '圧力鍋シミュレーター', desc: '家庭用と業務用の安全機構を比較。' },
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'スチーマーガスケット診断', desc: 'シールと扉ロックを確認。' }
        ]
      },
      g2: {
        slug: 'ballerina-farm-jar-seal-botulism-fda-recall-2026-guide',
        title: 'FDA リコール Ballerina Farm (2026年12月24日)：瓶シール不良・返金ガイド',
        excerpt: 'FDA 発表の Ballerina Farm 自主回収（ユタ州販売 16 oz Tomato Relish・Chunky Pear & Apple Sauce、11/30〜12/23）。シール不良による潜在的なボツリヌス菌リスクを解説。',
        intro: '2026 年 12 月 24 日、米国 FDA はユタ州 Ballerina Farm による 16 oz ガラス瓶 2 品目の自主回収を公表しました。破損・不良シールが確認されています。',
        sections: [
          { title: '1. 対象製品とロット', type: 'regulation', boxText: 'Tomato Relish (16 oz・120426) / Chunky Pear & Apple Sauce (16 oz・112026/112526/120426)。', content: '金色のスクリューキャップ付き透明メイソン瓶。期間中の全販売品が対象です。' },
          { title: '2. 販売店舗・期間', type: 'data', boxText: '2026年11月30日〜12月23日・Midway Grocery と Kamas Farm Stand（ユタ州）。', content: '公表時点で健康被害の報告はありません。' },
          { title: '3. シール不良のリスク', type: 'science', boxText: '真空シール喪失は見た目や匂いが正常でも危険です。', content: '密閉が壊れると外部菌が侵入し、五感では判定できないリスクが生じます。' },
          { title: '4. 開封せず二重袋で廃棄', type: 'warning', boxText: '開封・試食禁止・二重のビニール袋に入れて屋外ゴミへ。', content: '作業後は石鹸と温水で手を洗ってください。' },
          { title: '5. 返品不要の返金窓口', type: 'action', boxText: '385-223-2009（平日 9–17 MST）・support@ballerinafarm.com。', content: '現物の返送なしで元の決済手段へ返金されます。' },
          { title: '6. ガラス瓶シールの日常点検', type: 'action', boxText: '中央ボタン凹み確認・錆び点検・開封後は即冷蔵。', content: '低酸性食品は必ず検証済み圧力殺菌を行ってください。' }
        ],
        conclusion: '対象期間に購入された方は開封せず二重袋で廃棄し、385-223-2009 または support@ballerinafarm.com へ返金を申請してください。',
        faqs: [
          { question: '対象製品は？', answer: '16 oz Tomato Relish（120426 含む）と Chunky Pear & Apple Sauce（112026/112526/120426 含む）の全数。' },
          { question: '販売場所は？', answer: 'ユタ州 Midway Grocery と Kamas Farm Stand。' },
          { question: '被害報告は？', answer: '公表時点で報告なし。' },
          { question: '返送は必要？', answer: '不要です。385-223-2009 または support@ballerinafarm.com へ連絡。' },
          { question: '廃棄方法は？', answer: '未開封のまま二重袋に入れて屋外ゴミへ。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'FDA・CPSC・RASFF の最新情報。' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'レトルト F0 シミュレーター', desc: 'ガラス瓶ラグ蓋の ΔP 限界を確認。' },
          { slug: 'kitchen-hazard-emergency-triage', name: '危険トリアージ', desc: '破損包装の応急手順。' }
        ]
      },
      g3: {
        slug: 'aldi-priano-tortelloni-botulism-fda-recall-2026-guide',
        title: 'FDA リコール ALDI Priano パスタ (2026年11月)：ロット T9101926・返金ガイド',
        excerpt: 'FDA 公表（2026年11月16/17日）：AL・GA・NC・SC の ALDI で販売された 9 oz Priano Protein Carbonara / Herb & Cheese Tortelloni（T9101926・12/18/2026）の温度管理逸脱リコール。',
        intro: '2026 年 11 月 16 日（FDA 公表 11 月 17 日）、ALDI は保管・流通時の温度管理不備の可能性により冷蔵パスタ 2 品目を回収しました。',
        sections: [
          { title: '1. 対象商品とロット', type: 'regulation', boxText: '9 oz Carbonara・Herb & Cheese / ロット T9101926 / Best By 12/18/2026。', content: '家庭で冷凍保存している場合もロットを確認してください。' },
          { title: '2. 対象州', type: 'data', boxText: 'アラバマ・ジョージア・ノースカロライナ・サウスカロライナ（店舗・オンライン）。', content: '4 州の ALDI 店舗および配送注文が対象です。' },
          { title: '3. コールドチェーン逸脱リスク', type: 'science', boxText: 'ガス置換冷蔵パスタは常時 ≤ 40°F (4°C) 保管が必須。', content: '温度逸脱があると臭いや変色がなくてもリスク菌増殖の恐れがあります。' },
          { title: '4. 返金・連絡先', type: 'action', boxText: '廃棄または店舗返金・844-484-0332（平日 9–17 EST）。', content: '見た目が正常でも調理・喫食しないでください。' },
          { title: '5. 冷凍しても安全性は回復しない', type: 'warning', boxText: '冷凍は事前の温度逸脱を帳消しにしません。', content: '冷凍済みの T9101926 も廃棄または返金へ。' },
          { title: '6. 家庭用冷蔵庫の温度確認', type: 'action', boxText: 'FDA Food Code ≤ 41°F (5°C)・家庭目標 35〜38°F (2〜3°C)。', content: '独立温度計を中段に置き、ドアポケット保管を避けましょう。' }
        ],
        conclusion: 'AL・GA・NC・SC で購入された方はロット T9101926 を確認し、食べずに ALDI へ返却または 844-484-0332 へ連絡してください。',
        faqs: [
          { question: '対象商品は？', answer: '9 oz Priano Protein Carbonara と Herb & Cheese Tortelloni（T9101926、12/18/2026）。' },
          { question: '販売州は？', answer: 'AL・GA・NC・SC の 4 州。' },
          { question: '回収理由は？', answer: '保管・流通・販売時の温度管理不備の可能性。' },
          { question: '冷凍したものは安全？', answer: 'いいえ。食べずに廃棄・返却してください。' },
          { question: '問い合わせ先は？', answer: 'ALDI 顧客窓口 844-484-0332（平日 9:00〜17:00 EST）。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'FDA・USDA・CPSC・RASFF を確認。' },
          { slug: 'refrigerator-defrost-safety-modeler', name: '冷蔵霜取り安全診断', desc: '温度管理と TCS 基準を確認。' },
          { slug: 'commercial-retort-autoclave-botulinum-modeler', name: 'レトルト F0 シミュレーター', desc: '加熱殺菌と冷蔵管理を比較。' }
        ]
      }
    }
  };

  const c = L[lang];
  return [c.g1, c.g2, c.g3].map((g) => ({
    slug: g.slug,
    title: g.title,
    excerpt: g.excerpt,
    date: DATE,
    readTime: c.readTime,
    author: 'IsItKitchenSafe',
    intro: g.intro,
    sections: g.sections,
    conclusion: g.conclusion,
    faqs: g.faqs,
    relatedTools: g.tools.map((t) => ({ name: t.name, url: toolUrl(lang, t.slug), desc: t.desc }))
  }));
}

for (const lang of ['en', 'es', 'pt', 'zh-cn', 'ja']) {
  const file = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const fullPath = path.join(ROOT, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const arr = JSON.parse(raw);
  const existing = new Set(arr.map((x) => x.slug));
  const additions = makeGuides(lang).filter((g) => !existing.has(g.slug));
  if (additions.length === 0) {
    console.log(`ℹ️ ${file}: already at ${arr.length} guides (Wave 140 present)`);
    continue;
  }
  arr.push(...additions);
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${file}: added ${additions.length} guides (total: ${arr.length})`);
}
