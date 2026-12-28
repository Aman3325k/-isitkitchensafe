#!/usr/bin/env node
/**
 * Wave 136: Publish 3 authoritative safety guides across 5 languages (203 -> 206 / 1,030 localized articles)
 * 1. commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide
 * 2. eu-rasff-2026-10974-iron-migration-metal-food-contact-guide
 * 3. granitestone-diamond-pro-cpsc-recall-26-377-refund-guide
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
        slug: 'commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide',
        title: 'Commercial Conveyor Toaster Safety Guide: EU 2017/2158 (50 µg/kg Soft Bread), OSHA Cr(VI) & NFPA 96',
        excerpt: 'Complete engineering safety guide for commercial conveyor toasters: why wheat soft bread carries a 50 µg/kg EU 2017/2158 acrylamide benchmark (not 400 µg/kg), OSHA Cr(VI) PEL 5.0 µg/m³, bare NiCr 80/20 spallation vs. sheathed Calrod/quartz, and 2–4h crumb-tray cleaning.',
        intro: 'Commercial conveyor toasters run 600°C–950°C infrared emitters inches above moving bread to deliver 300–1,200 toasted slices per hour. Without calibrated belt speeds, sealed heating elements, and frequent crumb-tray cleaning, they generate excessive Maillard acrylamide, shed metal oxide flakes, and trigger smoldering pyrolysis.',
        sections: [
          { title: '1. EU Regulation 2017/2158 Annex IV — 50 µg/kg Soft Bread (Not 400 µg/kg)', type: 'regulation', boxText: 'Wheat soft bread: 50 µg/kg · Other soft bread: 100 µg/kg · Crispbread/biscuits: 350 µg/kg · Crackers/roast coffee: 400 µg/kg · French fries: 500 µg/kg.', content: 'Many legacy food-service charts erroneously cite 400 µg/kg for toast. Under Commission Regulation (EU) 2017/2158 Annex IV, 400 µg/kg applies to crackers (non-potato) and roast coffee—whereas wheat-based soft bread carries a strict 50 µg/kg benchmark (100 µg/kg for other soft breads).' },
          { title: '2. High-Sugar Brioche vs. Fermented Sourdough Maillard Kinetics', type: 'science', boxText: 'Brioche (~11.5% sugar) spikes acrylamide rapidly >170°C; sourdough (pH 4.2–4.5) suppresses synthesis by 50–65%.', content: 'Radiant flux between 26.8 and 58.0 kW/m² desiccates outer bread crust below 2.5% moisture in 6–10 seconds, driving Schiff base rearrangement between free asparagine and reducing sugars. Lactic acid fermentation consumes free sugars and protonates asparagine, lowering acrylamide yield significantly.' },
          { title: '3. Bare NiCr 80/20 Oxide Spallation & Cr(VI) Chemistry', type: 'warning', boxText: 'Thermal expansion mismatch (~14 vs. 7 × 10⁻⁶ /K) fractures Cr2O3 scale onto traversing bread under motor vibration.', content: 'Open-coil 80/20 nichrome elements experience repeated heating/cooling shear and constant belt drive vibration, flaking microscopic oxide debris downward. In the presence of moisture, oxygen, and alkaline salts, trace oxidation can produce IARC Group 1 hexavalent chromium species.' },
          { title: '4. OSHA 29 CFR 1910.1026 & EPA IRIS Cr(VI) Exposure Limits', type: 'regulation', boxText: 'OSHA PEL: 5.0 µg/m³ (8-hr TWA) · Action Level: 2.5 µg/m³ · EPA IRIS RfC: 0.008 µg/m³ (mists) / 0.1 µg/m³ (particulates).', content: 'Occupational agencies treat airborne hexavalent chromium aggressively: OSHA enforces a 5.0 µg/m³ PEL with air monitoring and medical surveillance triggered at 2.5 µg/m³, while EPA IRIS chronic inhalation reference concentrations sit orders of magnitude lower for unventilated breathing zones.' },
          { title: '5. Crumb-Tray Pyrolysis (220°C–295°C) & NFPA 96 Fire Control', type: 'warning', boxText: '150–500 g crumb/butter beds smolder above 200°C, emitting acrolein, CO & PAHs including benzo[a]pyrene.', content: 'Sitting directly beneath lower heating coils, neglected crumb trays become flameless pyrolysis beds during continuous 8-hour shifts. Toxic smoke condenses onto traversing toast and raises commercial grease/lint ignition risk under NFPA 96 and NSF/ANSI 4 sanitation codes.' },
          { title: '6. Four-Step Commercial Upgrade & Daily SOP', type: 'action', boxText: '2–4h crumb purge · Sheathed Calrod / quartz tubes · Golden-hue speed calibration · Dedicated Type II hood (350+ CFM).', content: 'Transition from open bare nichrome coils to MgO-insulated Incoloy 800 Calrod sheaths or hermetic quartz tubes, confirm crust exits golden (<170°C) using an IR pyrometer, empty trays every 2–4 hours, and position units beneath a dedicated Type II exhaust canopy capturing >90% of thermal plumes.' }
        ],
        conclusion: 'Accurate EU 2017/2158 soft-bread benchmarking (50/100 µg/kg), sealed Calrod or quartz emitters, 2–4 hour crumb-tray cleaning, and Type II exhaust capture cut acrylamide, Cr(VI) exposure, and fire hazards across high-volume toasting lines.',
        faqs: [
          { question: 'What is the EU 2017/2158 acrylamide benchmark for wheat-based soft bread?', answer: 'It is 50 µg/kg for wheat-based soft bread and 100 µg/kg for other soft breads. The 400 µg/kg tier applies to crackers (non-potato) and roast coffee.' },
          { question: 'What is OSHA’s permissible exposure limit for hexavalent chromium Cr(VI)?', answer: 'OSHA 29 CFR 1910.1026 sets a PEL of 5.0 µg/m³ (8-hour TWA) and an Action Level of 2.5 µg/m³.' },
          { question: 'What are the EPA IRIS chronic inhalation RfC values for Cr(VI)?', answer: 'EPA IRIS lists 0.008 µg/m³ for chromic acid mists/dissolved aerosols and 0.1 µg/m³ for Cr(VI) particulates.' },
          { question: 'Why should commercial kitchens replace bare nichrome coils with Calrod or quartz tubes?', answer: 'Sealed Incoloy Calrod sheaths and fused quartz tubes completely prevent metal oxide micro-flakes from shedding onto traversing toast.' },
          { question: 'How often should commercial conveyor toaster crumb trays be emptied?', answer: 'Empty and degrease crumb trays every 2 to 4 hours during continuous service to keep crumb temperatures below the 200°C pyrolysis threshold.' }
        ],
        tools: [
          { slug: 'commercial-conveyor-toaster-modeler', name: 'Conveyor Toaster Modeler', desc: 'Model crust acrylamide, Cr(VI) spallation & pyrolysis.' },
          { slug: 'toaster-element-acrylamide-safety-simulator', name: 'Home Toaster Simulator', desc: 'Compare domestic slot toasters vs. commercial units.' },
          { slug: 'range-hood-extraction-efficiency-modeler', name: 'Range Hood Extraction Modeler', desc: 'Evaluate CFM capture of fumes, VOCs & PM2.5.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10974-iron-migration-metal-food-contact-guide',
        title: 'EU RASFF #2026.10974 Iron Migration Alert (143.9 vs 40 mg/kg) & Recycled Pizza Box #2026.11025 Cross-Check',
        excerpt: 'Late-December 2026 EU RASFF analysis: France’s #2026.10974 alert on metal decorative balls leaching 143.9 mg/kg iron (3.6× the 40 mg/kg EDQM limit) across 10 markets, plus updated BfR XXXVI lead and Reg. (EU) 2023/1442 phthalate limits for recycled pizza boxes (#2026.11025).',
        intro: 'On December 9, 2026, France issued EU RASFF notification #2026.10974 after laboratory migration testing revealed iron leaching at 143.9 mg/kg—nearly 3.6 times the 40 mg/kg European limit—in imported metal decorative balls intended for food contact. Paired with December 10 alert #2026.11025 on recycled pizza boxes, these findings spotlight supply-chain blind spots in both decorative hardware and recycled paperboard.',
        sections: [
          { title: '1. RASFF #2026.10974 Exact Alert Details (Dec 9, 2026)', type: 'warning', boxText: 'France (notifying) · Origin: China · Iron: 143.9 mg/kg vs. 40 mg/kg max (3.6× limit) · 10 distributed markets.', content: 'The alert covers metal decorative balls originating from China distributed across Belgium, Bulgaria, France, Germany, Poland, Portugal, Romania, Spain, Switzerland, and Côte d’Ivoire. Competent authorities initiated market withdrawal, relabeling, and supply-chain tracing.' },
          { title: '2. Why 40 mg/kg Iron Matters Under EDQM CM/Res(2020)9', type: 'regulation', boxText: 'EDQM 2nd Ed. (2024) / CoE CM/Res(2020)9 Specific Release Limits: Fe 40 mg/kg · Mn 0.55 mg/kg · As 0.002 mg/kg.', content: 'Although iron is an essential nutrient, excessive release from unpassivated or poorly coated food-contact alloys signals corrosion breakdown and often co-migrates alongside manganese, nickel, or trace heavy metals under acidic or moist conditions, breaching Regulation (EC) No 1935/2004 Article 3.' },
          { title: '3. Decorative Metallic Garnish vs. Certified 304/316L Stainless', type: 'science', boxText: 'Uncertified decorative coatings lack chromium-oxide passivation films and pit rapidly in pH <5 foods.', content: 'Food-grade 304 (18/8) and 316L stainless steels maintain self-healing Cr2O3 passivation layers. By contrast, decorative chrome-plated, lacquered, or raw iron novelty items shed metal ions rapidly when exposed to fruit juices, vinegar, alcohol, condensation, or icing.' },
          { title: '4. Cross-Check: Recycled Pizza Boxes (#2026.11025, Dec 10, 2026)', type: 'regulation', boxText: 'France (notifying) · Origin: Romania · Serious alert: Lead (Pb) + DBP (high), DEHP & DIBP in paper/cardboard.', content: 'One day after #2026.10974, France issued RASFF #2026.11025 on Romanian pizza cartons contaminated with lead and ortho-phthalates (DBP, DEHP, DIBP). Legacy printing inks, adhesives, and plastics inside recycled paper fibers transfer directly into hot, fatty pizza crusts.' },
          { title: '5. Updated BfR XXXVI & Reg. (EU) 2023/1442 Benchmark Thresholds', type: 'data', boxText: 'BfR XXXVI cold-water extract: Pb ≤10 µg/L (Cd ≤5 µg/L) · EU 10/2011 (2023/1442): DBP 0.12 mg/kg, DEHP 0.6 mg/kg.', content: 'Because paperboard lacks a single harmonized EU-wide material regulation, labs benchmark recycled cartons against German BfR Recommendation XXXVI (≤10 µg/L lead in cold-water extract) and updated plastic SMLs under Reg. (EU) 2023/1442 (DBP cut from 0.3 to 0.12 mg/kg; DEHP from 1.5 to 0.6 mg/kg, plus Group 36 sum limits).' },
          { title: '6. Practical Consumer & Buyer Verification Steps', type: 'action', boxText: 'Check Declarations of Compliance (DoC) · Line hot takeout cartons with unbleached parchment · Keep decorative hardware off wet foods.', content: 'Commercial buyers should demand CM/Res(2020)9 metal-release test reports and BfR XXXVI virgin-fiber attestations. At home, transfer hot pizza off bare unlined cardboard onto stoneware or ceramic plates and never insert non-certified metal ornaments into acidic cakes, drinks, or hot dishes.' }
        ],
        conclusion: 'EU RASFF #2026.10974 (143.9 mg/kg iron across 10 markets) and #2026.11025 (lead and phthalates in recycled pizza boxes) underscore why independent material-specific testing beats visual assumptions for both decorative metals and paper packaging.',
        faqs: [
          { question: 'What level of iron migration triggered EU RASFF #2026.10974?', answer: 'Laboratory testing measured 143.9 mg/kg of iron migration—nearly 3.6 times the 40 mg/kg maximum limit established under EDQM CM/Res(2020)9.' },
          { question: 'Which product and countries were affected by RASFF #2026.10974?', answer: 'Metal decorative balls from China notified by France on December 9, 2026, distributed across BE, BG, FR, DE, PL, PT, RO, ES, CH, and Côte d’Ivoire.' },
          { question: 'What regulatory action followed #2026.10974?', answer: 'Authorities initiated withdrawal, relabeling, and distribution tracing across affected European and export markets.' },
          { question: 'What are the updated EU 2023/1442 SMLs for DBP and DEHP phthalates?', answer: 'Regulation (EU) 2023/1442 tightened individual SMLs under EU 10/2011 to 0.12 mg/kg for DBP (down from 0.3) and 0.6 mg/kg for DEHP (down from 1.5), plus Group 36 sum limits.' },
          { question: 'What lead limit applies to paperboard food packaging under German BfR XXXVI?', answer: 'German BfR Recommendation XXXVI caps lead at 10 µg/L (and cadmium at 5 µg/L) in the cold-water extract of finished food-contact paper and board.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Check live CPSC, FDA & EU RASFF alerts.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Stainless Metal Leaching Modeler', desc: 'Evaluate Fe, Ni, Cr & Mn release risks.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Plastic & Packaging Checker', desc: 'Audit phthalate & packaging contact risks.' }
        ]
      },
      g3: {
        slug: 'granitestone-diamond-pro-cpsc-recall-26-377-refund-guide',
        title: 'Granitestone Diamond Pro Blue Sauté Pan Recall (CPSC #26-377): UPC 0-80313-08131-6 Refund Guide',
        excerpt: 'Official CPSC Recall #26-377 (Apr 2, 2026) lookup for ~740,000 Granitestone Diamond Pro Blue 2-piece stainless-steel sauté pan sets (10" & 11.5", UPC 0-80313-08131-6): 98 screw-cap ejection reports, burn/impact hazard & full refund via 888-230-6698.',
        intro: 'On April 2, 2026, the U.S. Consumer Product Safety Commission (CPSC) and importer E Mishan & Sons, Inc. recalled approximately 740,000 2-piece sets of Granitestone Diamond Pro Blue stainless-steel sauté pans (Recall #26-377). When heated, a small metal cap covering the handle screw can fracture loose and forcefully eject, posing burn and impact injuries.',
        sections: [
          { title: '1. Exact Recalled Product Identifiers', type: 'regulation', boxText: 'CPSC Recall #26-377 (Apr 2, 2026) · 2-piece set (10" + 11.5") · Blue stainless w/ silver handles · UPC 0-80313-08131-6.', content: 'Check the pan set size and finish: recalled sets pair one 10-inch and one 11.5-inch blue stainless-steel sauté pan with silver steel handles under UPC 0-80313-08131-6. Units were imported by E Mishan & Sons, Inc. of New York and retailed for roughly $40.' },
          { title: '2. Where & When Recalled Sets Were Sold', type: 'data', boxText: 'Sold August 2021 – February 2026 at Costco stores, Costco.com, Walmart.com & Amazon.com (~740,000 sets).', content: 'Because distribution ran continuously for over four years across warehouse clubs and major online marketplaces, hundreds of thousands of affected sets remain active in U.S. home kitchens and vacation rentals.' },
          { title: '3. Reported Incidents & Ejection Failure Mechanism', type: 'warning', boxText: '98 reports of caps detaching & forcefully ejecting, causing minor burns and bruising.', content: 'Differential thermal expansion between the steel handle screw, trapped residual moisture/grease inside the decorative hollow cap, and thin crimped sheet-metal walls pressurizes or fatigues the cap during rapid heating—launching metal shards sideways toward the cook.' },
          { title: '4. Immediate Stop-Use & Kitchen Safety Advice', type: 'action', boxText: 'Stop heating or cooking with both 10" and 11.5" pans immediately; do not resell, gift, or donate.', content: 'Do not assume a pan is safe simply because the handle feels tight. Heat-induced cap ejection happens unpredictably without loose-handle warning signs. Let pans cool completely, remove from the stove, and isolate them for recall return.' },
          { title: '5. How to Claim Your Full Refund', type: 'regulation', boxText: 'Call E Mishan & Sons toll-free at 888-230-6698 or visit granitestone.com → "Recall Information".', content: 'Contact E Mishan & Sons, Inc. to initiate a full refund claim; returning the recalled pans is required under the CPSC-approved remedy. Keep shipping confirmation and photos of the pans and packaging barcode if available.' },
          { title: '6. Safe Non-Ejecting Replacement Hardware Checklist', type: 'action', boxText: 'Look for solid flush stainless rivets or welded handle studs—zero hollow decorative screw caps.', content: 'When replacing recalled cookware, prefer tri-ply 304/316L stainless steel, solid cast iron, or carbon-steel pans joined with full-shank flush rivets or welded brackets that eliminate hollow screw caps, trapped steam pockets, and thermal-expansion ejection points.' }
        ],
        conclusion: 'If your kitchen holds the blue 10-inch and 11.5-inch Granitestone Diamond Pro sauté pan set (UPC 0-80313-08131-6), stop cooking with it immediately and contact E Mishan & Sons at 888-230-6698 or granitestone.com for a full refund.',
        faqs: [
          { question: 'What is the official CPSC recall number for Granitestone Diamond Pro Blue sauté pans?', answer: 'It is CPSC Recall #26-377, announced April 2, 2026, covering roughly 740,000 two-piece pan sets.' },
          { question: 'What UPC number and pan sizes are included in Recall #26-377?', answer: 'UPC 0-80313-08131-6 covering the 2-piece blue stainless-steel set with one 10-inch pan and one 11.5-inch pan with silver handles.' },
          { question: 'How many incidents and injuries were reported?', answer: 'E Mishan & Sons received at least 98 reports of metal handle screw caps detaching and forcefully ejecting, including minor burns and bruising.' },
          { question: 'Where were the recalled Granitestone pans sold?', answer: 'At Costco stores nationwide and online via Costco.com, Walmart.com, and Amazon.com from August 2021 through February 2026 for about $40.' },
          { question: 'How do I get a refund under CPSC Recall #26-377?', answer: 'Stop using the pans, call E Mishan & Sons toll-free at 888-230-6698, or visit granitestone.com and select "Recall Information" to arrange a pan return for a full refund.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Scan CPSC, FDA & EU RASFF alerts.' },
          { slug: 'cookware-brand-transparency-index', name: 'Brand Transparency Index', desc: 'Compare tested stainless & ceramic brands.' },
          { slug: 'pan-scratch-inspector', name: 'Pan Scratch Inspector', desc: 'Check cookware damage & replacement urgency.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide',
        title: 'Seguridad en Tostadoras de Cinta Comerciales: UE 2017/2158 (50 µg/kg Pan), OSHA Cr(VI) y NFPA 96',
        excerpt: 'Guía técnica de tostadoras de cinta: por qué el pan blando de trigo tiene límite UE 2017/2158 de 50 µg/kg (no 400 µg/kg), PEL OSHA Cr(VI) 5,0 µg/m³, nicromio vs. Calrod/cuarzo y limpieza cada 2–4 h.',
        intro: 'Las tostadoras de cinta comerciales operan emisores de 600°C–950°C a centímetros del pan para producir cientos de rebanadas por hora. Sin calibración ni limpieza frecuente, disparan acrilamida, desprenden óxidos metálicos e inducen pirólisis.',
        sections: [
          { title: '1. Reglamento (UE) 2017/2158 Anexo IV — 50 µg/kg en Pan Blando', type: 'regulation', boxText: 'Pan blando de trigo: 50 µg/kg · Otros panes blandos: 100 µg/kg · Crackers y café tostado: 400 µg/kg · Patatas fritas: 500 µg/kg.', content: 'El valor de 400 µg/kg se aplica a galletas saladas (no de patata) y café tostado, no al pan. El pan blando de trigo tiene un límite de referencia estricto de 50 µg/kg (100 µg/kg para otros panes blandos).' },
          { title: '2. Brioche Rico en Azúcar frente a Masa Madre', type: 'science', boxText: 'El brioche (11,5% azúcar) dispara acrilamida >170°C; la masa madre (pH 4,2–4,5) la reduce 50–65%.', content: 'El flujo de 26,8–58,0 kW/m² deshidrata la corteza en 6–10 s e impulsa la reacción de Maillard. La fermentación láctica consume azúcares libres y frena la síntesis.' },
          { title: '3. Descamación del Nicromio 80/20 y Química del Cr(VI)', type: 'warning', boxText: 'La dilatación desigual (~14 vs. 7 × 10⁻⁶ /K) fractura la película de Cr2O3 bajo vibración.', content: 'Las bobinas abiertas arrojan microescamas sobre el pan y en presencia de humedad y sales alcalinas pueden oxidarse en trazas hacia Cr(VI) (Grupo 1 IARC).' },
          { title: '4. Límites OSHA 29 CFR 1910.1026 y EPA IRIS para Cr(VI)', type: 'regulation', boxText: 'OSHA PEL: 5,0 µg/m³ · AL: 2,5 µg/m³ · EPA IRIS RfC: 0,008 µg/m³ (nieblas) / 0,1 µg/m³ (partículas).', content: 'OSHA exige monitoreo desde 2,5 µg/m³ y EPA fija concentraciones crónicas de referencia mucho menores para proteger zonas sin ventilación.' },
          { title: '5. Pirólisis de Bandeja de Migas (220°C–295°C) y NFPA 96', type: 'warning', boxText: '150–500 g de migas con mantequilla emiten acroleína, CO y PAH (benzo[a]pireno).', content: 'Las migas bajo las resistencias inferiores generan humo tóxico sin llama que impregna el pan y eleva el riesgo de incendio bajo NFPA 96.' },
          { title: '6. Plan de 4 Pasos para Cocinas Comerciales', type: 'action', boxText: 'Limpieza 2–4 h · Calrod/cuarzo sellado · Tostado dorado (<170°C) · Campana Tipo II (350+ CFM).', content: 'Sustituya bobinas descubiertas por tubos sellados, calibre velocidad con pirómetro IR, vacíe bandejas cada 2–4 h y ventile bajo campana Tipo II.' }
        ],
        conclusion: 'Aplicar los límites reales UE 2017/2158 (50/100 µg/kg), tubos sellados, limpieza cada 2–4 h y extracción Tipo II reduce drásticamente acrilamida, Cr(VI) y riesgo de incendio.',
        faqs: [
          { question: '¿Cuál es el límite UE 2017/2158 para pan blando de trigo?', answer: 'Es de 50 µg/kg (100 µg/kg otros panes blandos). El nivel de 400 µg/kg aplica a crackers y café tostado.' },
          { question: '¿Cuál es el PEL de OSHA para cromo hexavalente?', answer: 'OSHA 29 CFR 1910.1026 fija un PEL de 5,0 µg/m³ (TWA 8 h) y nivel de acción de 2,5 µg/m³.' },
          { question: '¿Cuáles son los valores RfC de EPA IRIS para Cr(VI)?', answer: '0,008 µg/m³ para nieblas de ácido crómico y 0,1 µg/m³ para partículas de Cr(VI).' },
          { question: '¿Por qué cambiar bobinas desnudas por Calrod o cuarzo?', answer: 'Evitan totalmente la caída de microescamas metálicas sobre los alimentos.' },
          { question: '¿Cada cuánto limpiar la bandeja de migas?', answer: 'Cada 2 a 4 horas en servicio continuo para mantenerse bajo los 200°C.' }
        ],
        tools: [
          { slug: 'commercial-conveyor-toaster-modeler', name: 'Simulador Tostadora de Cinta', desc: 'Modele acrilamida, Cr(VI) y pirólisis.' },
          { slug: 'toaster-element-acrylamide-safety-simulator', name: 'Simulador Tostadora Doméstica', desc: 'Compare equipos domésticos y comerciales.' },
          { slug: 'range-hood-extraction-efficiency-modeler', name: 'Modelador de Campana', desc: 'Evalúe captura CFM de humos y PM2.5.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10974-iron-migration-metal-food-contact-guide',
        title: 'Alerta UE RASFF #2026.10974: Migración de Hierro (143,9 vs 40 mg/kg) y Cajas de Pizza #2026.11025',
        excerpt: 'Análisis diciembre 2026: bolas metálicas decorativas con 143,9 mg/kg de hierro (3,6× el límite de 40 mg/kg) distribuidas en 10 países, más referencia actualizada BfR XXXVI y UE 2023/1442 para cajas de pizza #2026.11025.',
        intro: 'El 9 de diciembre de 2026, Francia emitió la alerta RASFF #2026.10974 tras detectar 143,9 mg/kg de migración de hierro—3,6 veces el límite de 40 mg/kg—en bolas decorativas metálicas procedentes de China. Junto con #2026.11025 (cajas de pizza recicladas), muestra fallos recurrentes de materiales en contacto con alimentos.',
        sections: [
          { title: '1. Datos Oficiales de RASFF #2026.10974 (9 dic 2026)', type: 'warning', boxText: 'Francia (notificante) · Origen: China · Hierro: 143,9 vs. 40 mg/kg máx. · 10 mercados.', content: 'Distribuidas en Bélgica, Bulgaria, Francia, Alemania, Polonia, Portugal, Rumanía, España, Suiza y Costa de Marfil; se activaron medidas de retirada, reetiquetado y trazabilidad.' },
          { title: '2. Por Qué Importa el Límite EDQM de 40 mg/kg', type: 'regulation', boxText: 'EDQM 2ª Ed. (2024) / CoE CM/Res(2020)9: Fe 40 mg/kg · Mn 0,55 mg/kg · As 0,002 mg/kg.', content: 'Superar ampliamente los 40 mg/kg revela corrosión o falta de pasivación, incumpliendo el Artículo 3 del Reglamento (CE) nº 1935/2004.' },
          { title: '3. Adornos Metálicos vs. Acero Inoxidable 304/316L', type: 'science', boxText: 'Sin capa pasiva de Cr2O3, los recubrimientos decorativos liberan iones rápidamente con ácidos o humedad.', content: 'El acero inoxidable 304/316L mantiene una barrera protectora autorreparable; las piezas decorativas económicas no están diseñadas para contacto ácido o húmedo.' },
          { title: '4. Contraste: Cajas de Pizza Recicladas (#2026.11025, 10 dic 2026)', type: 'regulation', boxText: 'Francia · Origen: Rumanía · Plomo alto + ftalatos DBP (alto), DEHP y DIBP.', content: 'Tintas y adhesivos heredados en fibras recicladas pueden migrar a alimentos calientes y grasos como la pizza.' },
          { title: '5. Límites Actualizados BfR XXXVI y Reg. (UE) 2023/1442', type: 'data', boxText: 'BfR XXXVI (extracto agua fría): Pb ≤10 µg/L · UE 2023/1442: DBP 0,12 mg/kg, DEHP 0,6 mg/kg.', content: 'En plásticos, UE 2023/1442 redujo DBP de 0,3 a 0,12 mg/kg y DEHP de 1,5 a 0,6 mg/kg (más suma Grupo 36). En cartón, BfR XXXVI limita el plomo a 10 µg/L.' },
          { title: '6. Pasos Prácticos para Compradores y Hogares', type: 'action', boxText: 'Exigir informes CM/Res(2020)9 · Pasar la pizza a plato cerámico · Evitar adornos no certificados.', content: 'En casa, retire la pizza caliente del cartón sin recubrimiento y evite colocar adornos metálicos sin certificación alimentaria en postres húmedos o ácidos.' }
        ],
        conclusion: 'Tanto #2026.10974 como #2026.11025 confirman que la verificación analítica por material es esencial frente a metales decorativos y envases de cartón reciclado.',
        faqs: [
          { question: '¿Qué nivel de hierro se midió en RASFF #2026.10974?', answer: 'Se detectaron 143,9 mg/kg, casi 3,6 veces el límite de 40 mg/kg bajo EDQM CM/Res(2020)9.' },
          { question: '¿Qué países recibieron las bolas metálicas afectadas?', answer: 'Bélgica, Bulgaria, Francia, Alemania, Polonia, Portugal, Rumanía, España, Suiza y Costa de Marfil.' },
          { question: '¿Qué acciones aplicaron las autoridades?', answer: 'Retirada del mercado, reetiquetado y trazabilidad de los lotes distribuidos.' },
          { question: '¿Cuáles son los límites UE 2023/1442 para DBP y DEHP?', answer: 'DBP: 0,12 mg/kg (antes 0,3) y DEHP: 0,6 mg/kg (antes 1,5), además del límite grupal 36.' },
          { question: '¿Cuál es el límite de plomo en papel bajo BfR XXXVI?', answer: 'Máximo 10 µg/L de plomo (y 5 µg/L de cadmio) en el extracto en agua fría.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Consulte alertas CPSC, FDA y RASFF.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Modelador de Metales en Acero', desc: 'Evalúe liberación de Fe, Ni, Cr y Mn.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos y Envases', desc: 'Revise riesgos de ftalatos y migración.' }
        ]
      },
      g3: {
        slug: 'granitestone-diamond-pro-cpsc-recall-26-377-refund-guide',
        title: 'Retiro Granitestone Diamond Pro Blue (CPSC #26-377): Guía de Reembolso UPC 0-80313-08131-6',
        excerpt: 'Consulta oficial del retiro CPSC #26-377 (2 abr 2026) para ~740.000 juegos de sartenes azules Granitestone Diamond Pro (10" y 11,5", UPC 0-80313-08131-6): 98 reportes de expulsión y reembolso en 888-230-6698.',
        intro: 'El 2 de abril de 2026, la CPSC y E Mishan & Sons retiraron ~740.000 juegos de 2 sartenes Granitestone Diamond Pro Blue (#26-377). Al calentarse, la pequeña tapa metálica del tornillo del mango puede soltarse y salir despedida.',
        sections: [
          { title: '1. Identificadores Exactos del Producto', type: 'regulation', boxText: 'CPSC #26-377 (2 abr 2026) · Juego 10" y 11,5" · Azul con mango plateado · UPC 0-80313-08131-6.', content: 'El retiro abarca juegos de 2 piezas de acero inoxidable azul con mangos plateados importados por E Mishan & Sons, Inc. (~$40).' },
          { title: '2. Tiendas y Fechas de Venta', type: 'data', boxText: 'Agosto 2021 – febrero 2026 en Costco, Costco.com, Walmart.com y Amazon.com (~740.000 juegos).', content: 'Al haberse vendido durante más de cuatro años en grandes cadenas, muchos juegos siguen activos en cocinas domésticas.' },
          { title: '3. Reportes y Mecanismo de Expulsión', type: 'warning', boxText: '98 reportes de expulsión metálica con quemaduras leves y contusiones.', content: 'La dilatación térmica diferencial y el vapor o grasa atrapados bajo la tapa hueca generan presión súbita y proyectan la pieza hacia el usuario.' },
          { title: '4. Indicación Inmediata de Dejar de Usar', type: 'action', boxText: 'Suspenda el uso inmediatamente; no revenda, regale ni done las sartenes.', content: 'El fallo puede ocurrir incluso si el mango parece firme. Retire ambas piezas del fuego y guárdelas para devolución.' },
          { title: '5. Cómo Solicitar el Reembolso Completo', type: 'regulation', boxText: 'Llame gratis al 888-230-6698 o visite granitestone.com → "Recall Information".', content: 'El reembolso completo exige devolver las sartenes afectadas siguiendo las instrucciones oficiales de E Mishan & Sons.' },
          { title: '6. Qué Buscar en un Reemplazo Seguro', type: 'action', boxText: 'Remaches macizos o soldadura directa sin tapas decorativas huecas.', content: 'Opte por acero inoxidable tricapa 304/316L, hierro fundido o acero al carbono con remaches sólidos al ras.' }
        ],
        conclusion: 'Si posee el juego azul Granitestone Diamond Pro de 10" y 11,5" (UPC 0-80313-08131-6), deje de usarlo de inmediato y tramite el reembolso al 888-230-6698 o en granitestone.com.',
        faqs: [
          { question: '¿Cuál es el número de retiro CPSC?', answer: 'CPSC #26-377, anunciado el 2 de abril de 2026 (~740.000 juegos).' },
          { question: '¿Qué código UPC y tamaños están afectados?', answer: 'UPC 0-80313-08131-6, juego de 2 sartenes azules de 10 y 11,5 pulgadas con mangos plateados.' },
          { question: '¿Cuántos incidentes se reportaron?', answer: 'Al menos 98 reportes de tapas metálicas expulsadas, con quemaduras leves y hematomas.' },
          { question: '¿Dónde se vendieron?', answer: 'En Costco, Costco.com, Walmart.com y Amazon.com entre agosto de 2021 y febrero de 2026.' },
          { question: '¿Cómo obtengo el reembolso?', answer: 'Contacte a E Mishan & Sons al 888-230-6698 o en granitestone.com ("Recall Information") para devolver las sartenes.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Verifique alertas CPSC, FDA y RASFF.' },
          { slug: 'cookware-brand-transparency-index', name: 'Índice de Transparencia', desc: 'Compare marcas seguras de acero y cerámica.' },
          { slug: 'pan-scratch-inspector', name: 'Inspector de Sartenes', desc: 'Evalúe daños y cuándo reemplazar.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide',
        title: 'Segurança em Torradeiras de Esteira: UE 2017/2158 (50 µg/kg Pão), OSHA Cr(VI) e NFPA 96',
        excerpt: 'Guia técnico: por que pão macio de trigo tem limite UE 2017/2158 de 50 µg/kg (não 400 µg/kg), PEL OSHA Cr(VI) 5,0 µg/m³, nicromo vs. Calrod/quartzo e limpeza de migalhas a cada 2–4 h.',
        intro: 'Torradeiras de esteira comerciais usam emissores de 600°C–950°C próximos ao pão. Sem calibração e limpeza frequente, elevam acrilamida, soltam óxidos metálicos e geram pirólise de migalhas.',
        sections: [
          { title: '1. Regulamento (UE) 2017/2158 Anexo IV — 50 µg/kg em Pão Macio', type: 'regulation', boxText: 'Pão macio de trigo: 50 µg/kg · Outros pães macios: 100 µg/kg · Crackers e café torrado: 400 µg/kg · Batatas fritas: 500 µg/kg.', content: 'O limite de 400 µg/kg vale para crackers e café torrado, não para pão. O pão macio de trigo segue 50 µg/kg (100 µg/kg para outros pães macios).' },
          { title: '2. Brioche Açucarado vs. Fermentação Natural', type: 'science', boxText: 'Brioche (11,5% açúcar) dispara acrilamida >170°C; fermentação natural (pH 4,2–4,5) reduz 50–65%.', content: 'O fluxo de 26,8–58,0 kW/m² resseca a crosta em segundos e acelera Maillard. A fermentação láctica consome açúcares e freia a reação.' },
          { title: '3. Descamação do Nicromo 80/20 e Química do Cr(VI)', type: 'warning', boxText: 'Dilatação desigual (~14 vs. 7 × 10⁻⁶ /K) fratura a camada Cr2O3 sob vibração.', content: 'Bobinas abertas derramam microescamas e podem formar traços de Cr(VI) (Grupo 1 IARC) sob umidade e sais.' },
          { title: '4. Limites OSHA 29 CFR 1910.1026 e EPA IRIS para Cr(VI)', type: 'regulation', boxText: 'OSHA PEL: 5,0 µg/m³ · AL: 2,5 µg/m³ · EPA IRIS RfC: 0,008 µg/m³ (névoas) / 0,1 µg/m³ (partículas).', content: 'OSHA exige monitoramento a partir de 2,5 µg/m³; a EPA define limites crônicos ainda mais rígidos.' },
          { title: '5. Pirólise da Bandeja (220°C–295°C) e NFPA 96', type: 'warning', boxText: '150–500 g de migalhas liberam acroleína, CO e PAH (benzo[a]pireno).', content: 'Bandejas cheias sob resistências inferiores viram focos de pirólise sem chama e risco de incêndio NFPA 96.' },
          { title: '6. Protocolo em 4 Passos para Cozinhas Comerciais', type: 'action', boxText: 'Limpeza 2–4 h · Calrod/quartzo selado · Dourado claro (<170°C) · Coifa Tipo II (350+ CFM).', content: 'Substitua fios nus por tubos blindados, calibre velocidade com pirômetro IR, limpe bandejas a cada 2–4 h e opere sob exaustão Tipo II.' }
        ],
        conclusion: 'Limites corretos UE 2017/2158 (50/100 µg/kg), tubos blindados, limpeza a cada 2–4 h e exaustão Tipo II reduzem acrilamida, Cr(VI) e risco de incêndio.',
        faqs: [
          { question: 'Qual o limite UE 2017/2158 para pão macio de trigo?', answer: '50 µg/kg (100 µg/kg outros pães macios); 400 µg/kg vale para crackers e café torrado.' },
          { question: 'Qual o PEL da OSHA para Cr(VI)?', answer: '5,0 µg/m³ (TWA 8 h), com nível de ação de 2,5 µg/m³.' },
          { question: 'Quais os valores RfC da EPA IRIS para Cr(VI)?', answer: '0,008 µg/m³ (névoas) e 0,1 µg/m³ (partículas).' },
          { question: 'Por que substituir bobinas abertas por Calrod ou quartzo?', answer: 'Porque selam o filamento e eliminam 100% da queda de escamas metálicas.' },
          { question: 'Qual a frequência ideal para limpar a bandeja de migalhas?', answer: 'A cada 2 a 4 horas de operação contínua.' }
        ],
        tools: [
          { slug: 'commercial-conveyor-toaster-modeler', name: 'Simulador Torradeira de Esteira', desc: 'Modele acrilamida, Cr(VI) e pirólise.' },
          { slug: 'toaster-element-acrylamide-safety-simulator', name: 'Simulador Torradeira Doméstica', desc: 'Compare modelos domésticos e comerciais.' },
          { slug: 'range-hood-extraction-efficiency-modeler', name: 'Modelador de Coifa', desc: 'Avalie captura CFM de fumaça e PM2.5.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10974-iron-migration-metal-food-contact-guide',
        title: 'Alerta UE RASFF #2026.10974: Migração de Ferro (143,9 vs 40 mg/kg) e Caixas de Pizza #2026.11025',
        excerpt: 'Análise dez 2026: esferas metálicas decorativas liberando 143,9 mg/kg de ferro (3,6× o limite de 40 mg/kg) em 10 mercados, além de limites BfR XXXVI e UE 2023/1442 para caixas de pizza #2026.11025.',
        intro: 'Em 9 de dezembro de 2026, a França notificou o RASFF #2026.10974 ao detectar 143,9 mg/kg de ferro—3,6 vezes o limite europeu de 40 mg/kg—em esferas metálicas decorativas chinesas para contato alimentar.',
        sections: [
          { title: '1. Detalhes Oficiais do RASFF #2026.10974 (9 dez 2026)', type: 'warning', boxText: 'França · Origem: China · Ferro: 143,9 vs. 40 mg/kg máx. · 10 mercados afetados.', content: 'Distribuídas em BE, BG, FR, DE, PL, PT, RO, ES, CH e Costa do Marfim; autoridades determinaram recolhimento, reetiquetagem e rastreamento.' },
          { title: '2. Por Que o Limite EDQM de 40 mg/kg Importa', type: 'regulation', boxText: 'EDQM 2ª Ed. (2024) / CM/Res(2020)9: Fe 40 mg/kg · Mn 0,55 mg/kg · As 0,002 mg/kg.', content: 'Excesso severo de ferro indica corrosão e ausência de passivação, violando o Artigo 3º do Regulamento (CE) 1935/2004.' },
          { title: '3. Enfeites Metálicos vs. Aço Inox 304/316L', type: 'science', boxText: 'Sem filme passivo Cr2O3, ligas decorativas sofrem corrosão rápida com ácidos e umidade.', content: 'Prefira aço 304/316L certificado para contato com bebidas, frutas e coberturas úmidas.' },
          { title: '4. Cruzamento: Caixas de Pizza Recicladas (#2026.11025)', type: 'regulation', boxText: 'França (10 dez 2026) · Romênia · Chumbo elevado + ftalatos DBP, DEHP e DIBP.', content: 'Tintas e colas antigas em fibras recicladas migram facilmente para alimentos quentes e gordurosos.' },
          { title: '5. Limites BfR XXXVI e Reg. (UE) 2023/1442', type: 'data', boxText: 'BfR XXXVI água fria: Pb ≤10 µg/L · UE 2023/1442: DBP 0,12 mg/kg, DEHP 0,6 mg/kg.', content: 'Em plásticos, UE 2023/1442 reduziu DBP de 0,3 para 0,12 mg/kg e DEHP de 1,5 para 0,6 mg/kg (soma Grupo 36).' },
          { title: '6. Checklist Prático de Proteção', type: 'action', boxText: 'Exigir laudo CM/Res(2020)9 · Servir pizza em prato cerâmico · Evitar adornos sem laudo.', content: 'Retire a pizza quente do papelão reciclado ao servir e evite inserir metais decorativos não certificados em sobremesas ácidas.' }
        ],
        conclusion: 'Os alertas #2026.10974 e #2026.11025 reforçam a necessidade de laudos laboratoriais específicos para metais decorativos e papel reciclado.',
        faqs: [
          { question: 'Quanto ferro foi detectado no RASFF #2026.10974?', answer: '143,9 mg/kg, cerca de 3,6 vezes acima do limite de 40 mg/kg.' },
          { question: 'Quais mercados receberam o lote?', answer: 'BE, BG, FR, DE, PL, PT, RO, ES, CH e Costa do Marfim.' },
          { question: 'Quais medidas foram tomadas?', answer: 'Retirada, reetiquetagem e rastreabilidade dos lotes.' },
          { question: 'Quais os novos limites UE 2023/1442 para DBP e DEHP?', answer: 'DBP 0,12 mg/kg e DEHP 0,6 mg/kg (além da soma do Grupo 36).' },
          { question: 'Qual o limite de chumbo em papel na BfR XXXVI?', answer: 'Até 10 µg/L de chumbo (e 5 µg/L de cádmio) no extrato em água fria.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Acompanhe alertas CPSC, FDA e RASFF.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Modelador de Metais em Inox', desc: 'Avalie liberação de Fe, Ni, Cr e Mn.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Cheque riscos de ftalatos e embalagens.' }
        ]
      },
      g3: {
        slug: 'granitestone-diamond-pro-cpsc-recall-26-377-refund-guide',
        title: 'Recall Granitestone Diamond Pro Blue (CPSC #26-377): Guia de Reembolso UPC 0-80313-08131-6',
        excerpt: 'Guia oficial do recall CPSC #26-377 (2 abr 2026) para ~740.000 conjuntos Granitestone Diamond Pro Blue (10" e 11,5", UPC 0-80313-08131-6): 98 relatos e reembolso via 888-230-6698.',
        intro: 'Em 2 de abril de 2026, a CPSC e a E Mishan & Sons anunciaram o recall #26-377 de ~740.000 conjuntos de frigideiras Granitestone Diamond Pro Blue. Ao aquecer, a tampinha metálica do parafuso do cabo pode se soltar com força.',
        sections: [
          { title: '1. Identificação Oficial', type: 'regulation', boxText: 'CPSC #26-377 (2 abr 2026) · 10" e 11,5" azul com cabo prateado · UPC 0-80313-08131-6.', content: 'Conjunto de 2 peças importado pela E Mishan & Sons, Inc. (~$40).' },
          { title: '2. Onde e Quando Foram Vendidas', type: 'data', boxText: 'Ago 2021 – fev 2026 na Costco, Costco.com, Walmart.com e Amazon.com (~740.000 conjuntos).', content: 'Mais de 4 anos de venda significam centenas de milhares ainda em uso.' },
          { title: '3. Incidentes e Mecanismo', type: 'warning', boxText: '98 relatos de ejeção da tampa metálica, incluindo queimaduras leves e hematomas.', content: 'Dilatação térmica e vapor/gordura presos sob a tampa oca causam projeção súbita ao aquecer.' },
          { title: '4. Pare de Usar Imediatamente', type: 'action', boxText: 'Suspenda o uso de ambas as frigideiras; não revenda nem doe.', content: 'Mesmo com o cabo aparentemente firme, a ejeção ocorre sem aviso prévio.' },
          { title: '5. Como Solicitar Reembolso', type: 'regulation', boxText: 'Ligue 888-230-6698 ou acesse granitestone.com → "Recall Information".', content: 'O reembolso integral exige devolução das peças conforme orientação oficial.' },
          { title: '6. Como Escolher Substitutas Seguras', type: 'action', boxText: 'Prefira rebites maciços ou solda direta sem tampas ocas.', content: 'Aço inox tripla camada 304/316L, ferro fundido ou aço carbono com rebites sólidos eliminam o risco.' }
        ],
        conclusion: 'Se você tem o conjunto azul Granitestone Diamond Pro de 10" e 11,5" (UPC 0-80313-08131-6), interrompa o uso e peça reembolso pelo 888-230-6698 ou granitestone.com.',
        faqs: [
          { question: 'Qual o número oficial do recall?', answer: 'CPSC #26-377, divulgado em 2 de abril de 2026 (~740.000 conjuntos).' },
          { question: 'Qual UPC e tamanhos entram no recall?', answer: 'UPC 0-80313-08131-6, conjunto de 10 e 11,5 polegadas azul com cabos prateados.' },
          { question: 'Quantos incidentes ocorreram?', answer: 'Pelo menos 98 relatos de ejeção de tampas metálicas, com queimaduras leves e hematomas.' },
          { question: 'Onde foram vendidas?', answer: 'Costco, Costco.com, Walmart.com e Amazon.com de ago/2021 a fev/2026.' },
          { question: 'Como pedir o reembolso?', answer: 'Ligue para 888-230-6698 ou acesse granitestone.com ("Recall Information").' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Consulte alertas CPSC, FDA e RASFF.' },
          { slug: 'cookware-brand-transparency-index', name: 'Índice de Transparência', desc: 'Compare marcas seguras e testadas.' },
          { slug: 'pan-scratch-inspector', name: 'Inspetor de Panelas', desc: 'Avalie danos e necessidade de troca.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide',
        title: '商用履带多士炉安全指南：欧盟 2017/2158（软面包 50 µg/kg）、OSHA Cr(VI) 与 NFPA 96',
        excerpt: '商用履带多士炉工程安全指南：纠正软面包 400 µg/kg 误标（小麦软面包实为 50 µg/kg）、OSHA 六价铬 PEL 5.0 µg/m³、裸露镍铬丝与铠装管对比及 2–4 小时清盘规范。',
        intro: '商用履带多士炉在面包上方数厘米运行 600°C–950°C 红外元件。若缺乏速度校准、密封发热管与定期清盘，会导致丙烯酰胺飙升、金属氧化皮剥落及碎屑阴燃。',
        sections: [
          { title: '1. 欧盟 2017/2158 附录 IV：小麦软面包 50 µg/kg（非 400）', type: 'regulation', boxText: '小麦软面包：50 µg/kg · 其他软面包：100 µg/kg · 咸饼干与烘焙咖啡：400 µg/kg · 薯条：500 µg/kg。', content: '旧资料常误将 400 µg/kg 套用于吐司，实际 400 µg/kg 适用于咸饼干和烘焙咖啡，小麦软面包基准值严格为 50 µg/kg。' },
          { title: '2. 高糖布里欧修 vs. 天然酸面包', type: 'science', boxText: '布里欧修（11.5% 糖）在 >170°C 极速生成丙烯酰胺；酸面包（pH 4.2–4.5）可降 50–65%。', content: '26.8–58.0 kW/m² 强辐射在数秒内脱水表皮并触发美拉德反应。乳酸发酵耗尽游离糖并酸化面团，显著抑制丙烯酰胺。' },
          { title: '3. 裸露 NiCr 80/20 氧化皮剥落与 Cr(VI)', type: 'warning', boxText: '热膨胀失配（~14 vs. 7 × 10⁻⁶ /K）在振动下碎裂 Cr2O3 层。', content: '裸露线圈微片落入面包，且在潮湿与碱性盐作用下可微量氧化为 IARC 第 1 类致癌物六价铬。' },
          { title: '4. OSHA 29 CFR 1910.1026 与 EPA IRIS 限值', type: 'regulation', boxText: 'OSHA PEL：5.0 µg/m³ · AL：2.5 µg/m³ · EPA RfC：0.008 µg/m³（酸雾）/ 0.1 µg/m³（颗粒）。', content: 'OSHA 在 2.5 µg/m³ 触发空气监测，EPA 慢性吸入参考浓度更严格得多。' },
          { title: '5. 托盘碎屑热裂解 (220°C–295°C) 与 NFPA 96', type: 'warning', boxText: '150–500 g 碎屑油脂释放丙烯醛、CO 与 PAH（苯并[a]芘）。', content: '未清理托盘构成无明火阴燃源，违反 NFPA 96 消防规范与 NSF/ANSI 4 卫生要求。' },
          { title: '6. 四步升级与日常 SOP', type: 'action', boxText: '2–4 小时清盘 · 铠装 Calrod/石英管 · 浅金黄色控速 (<170°C) · Type II 排烟罩 (350+ CFM)。', content: '全面替换为密封加热管，用红外测温仪校准至金黄色出炉，每 2–4 小时清盘并在专用排烟罩下运行。' }
        ],
        conclusion: '采用准确的 50/100 µg/kg 软面包基准、密封加热管、2–4 小时清盘与 Type II 排烟罩，可同步控制丙烯酰胺、Cr(VI) 与火灾风险。',
        faqs: [
          { question: '欧盟 2017/2158 小麦软面包基准值是多少？', answer: '小麦软面包 50 µg/kg、其他软面包 100 µg/kg；400 µg/kg 适用于咸饼干与烘焙咖啡。' },
          { question: 'OSHA 六价铬 PEL 是多少？', answer: '5.0 µg/m³（8 小时 TWA），行动值 2.5 µg/m³。' },
          { question: 'EPA IRIS 对 Cr(VI) 的 RfC 值是多少？', answer: '酸雾/气溶胶 0.008 µg/m³，颗粒物 0.1 µg/m³。' },
          { question: '为何建议淘汰裸露镍铬线圈？', answer: '铠装 Calrod 与石英管完全隔离金属，消除氧化皮脱落。' },
          { question: '面包屑托盘应多久清理一次？', answer: '连续运行时每 2 至 4 小时清空去油一次。' }
        ],
        tools: [
          { slug: 'commercial-conveyor-toaster-modeler', name: '履带多士炉模拟器', desc: '模拟丙烯酰胺、Cr(VI) 与热裂解。' },
          { slug: 'toaster-element-acrylamide-safety-simulator', name: '家用多士炉模拟器', desc: '对比家用与商用多士炉风险。' },
          { slug: 'range-hood-extraction-efficiency-modeler', name: '油烟机抽排模拟器', desc: '评估 CFM 对油烟与 PM2.5 的捕集。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10974-iron-migration-metal-food-contact-guide',
        title: '欧盟 RASFF #2026.10974 铁迁移警报 (143.9 vs 40 mg/kg) 与披萨盒 #2026.11025 核查',
        excerpt: '2026年12月警报：中国产金属装饰球铁迁移达 143.9 mg/kg（40 mg/kg 上限的 3.6 倍），涉及 10 国市场，附披萨盒 #2026.11025 的 BfR XXXVI 铅与 EU 2023/1442 邻苯二甲酸盐标准。',
        intro: '2026 年 12 月 9 日，法国发布 RASFF #2026.10974 通报：食品接触金属装饰球铁迁移达 143.9 mg/kg，超出 40 mg/kg 上限近 3.6 倍，并与次日披萨盒警报 #2026.11025 共同凸显供应链盲区。',
        sections: [
          { title: '1. RASFF #2026.10974 核心通报数据', type: 'warning', boxText: '法国通报 · 原产中国 · 铁 143.9 vs 40 mg/kg · 分销 10 国。', content: '波及比利时、保加利亚、法国、德国、波兰、葡萄牙、罗马尼亚、西班牙、瑞士及科特迪瓦，当局已启动召回、重贴标签与追溯。' },
          { title: '2. EDQM 40 mg/kg 铁限值的意义', type: 'regulation', boxText: 'EDQM 第 2 版 (2024) / CM/Res(2020)9：Fe 40 · Mn 0.55 · As 0.002 mg/kg。', content: '严重超标反映表面未钝化或镀层失效，违反 (EC) 1935/2004 第 3 条。' },
          { title: '3. 装饰金属 vs. 304/316L 不锈钢', type: 'science', boxText: '缺乏 Cr2O3 钝化膜的装饰件遇酸或湿润环境极易腐蚀。', content: '饮品、果酱和酸性食材应仅接触认证 304/316L 不锈钢。' },
          { title: '4. 关联核查：再生披萨盒 (#2026.11025)', type: 'regulation', boxText: '2026 年 12 月 10 日（法国）· 罗马尼亚产 · 高铅 + DBP/DEHP/DIBP。', content: '再生纸浆残留油墨与胶粘剂可在热油披萨接触时发生迁移。' },
          { title: '5. BfR XXXVI 与欧盟 2023/1442 最新限值', type: 'data', boxText: 'BfR XXXVI 冷水提取 Pb ≤10 µg/L · EU 2023/1442：DBP 0.12、DEHP 0.6 mg/kg。', content: 'EU 2023/1442 将塑料 DBP 限值由 0.3 降至 0.12 mg/kg、DEHP 由 1.5 降至 0.6 mg/kg（另计 Group 36 总和）。' },
          { title: '6. 采购与家庭防风险建议', type: 'action', boxText: '核验 CM/Res(2020)9 报告 · 热披萨换陶瓷盘 · 装饰件远离湿酸食品。', content: '家庭收到外卖披萨后立即移至陶瓷盘，勿将非食品级金属饰品插入蛋糕或饮品。' }
        ],
        conclusion: '#2026.10974 与 #2026.11025 提醒我们，对装饰金属与再生纸包装必须依赖针对性实验报告而非外观判断。',
        faqs: [
          { question: '#2026.10974 检出多少铁迁移？', answer: '143.9 mg/kg，约为 40 mg/kg 上限的 3.6 倍。' },
          { question: '涉及哪些国家市场？', answer: 'BE、BG、FR、DE、PL、PT、RO、ES、CH 及科特迪瓦共 10 国。' },
          { question: '采取了哪些处置措施？', answer: '市场撤回、重贴标签与供应链追溯。' },
          { question: 'EU 2023/1442 对 DBP 和 DEHP 限值是多少？', answer: 'DBP 0.12 mg/kg、DEHP 0.6 mg/kg（另计 Group 36 总量）。' },
          { question: '德国 BfR XXXVI 纸板铅限值是多少？', answer: '冷水提取液铅 ≤10 µg/L（镉 ≤5 µg/L）。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '追踪 CPSC、FDA 与 RASFF 警报。' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: '不锈钢重金属溶出模拟器', desc: '评估 Fe/Ni/Cr/Mn 释放风险。' },
          { slug: 'kitchen-plastic-leaching-checker', name: '塑料与包装安全检查器', desc: '排查邻苯二甲酸盐迁移风险。' }
        ]
      },
      g3: {
        slug: 'granitestone-diamond-pro-cpsc-recall-26-377-refund-guide',
        title: 'Granitestone Diamond Pro 蓝色煎锅召回 (CPSC #26-377)：UPC 0-80313-08131-6 退款指南',
        excerpt: 'CPSC 召回 #26-377（2026年4月2日）官方核查：约 74 万套 Granitestone Diamond Pro 蓝色 10"/11.5" 煎锅（UPC 0-80313-08131-6），98 起弹射报告及 888-230-6698 全额退款指引。',
        intro: '2026 年 4 月 2 日，CPSC 与 E Mishan & Sons 宣布召回约 74 万套 Granitestone Diamond Pro 蓝色两件套煎锅（#26-377）。加热时手柄螺丝金属帽可能断裂并高速弹出，造成撞击与烫伤风险。',
        sections: [
          { title: '1. 召回产品精确标识', type: 'regulation', boxText: 'CPSC #26-377 · 两件套（10" 与 11.5"）· 蓝色锅身配银色手柄 · UPC 0-80313-08131-6。', content: '由纽约 E Mishan & Sons, Inc. 进口，售价约 40 美元。' },
          { title: '2. 销售渠道与时间', type: 'data', boxText: '2021年8月–2026年2月于 Costco、Costco.com、Walmart.com 与 Amazon.com 售出。', content: '销售跨度超过四年，大量受影响套装仍在使用中。' },
          { title: '3. 故障机制与事故报告', type: 'warning', boxText: '至少 98 起金属帽脱落弹出报告，含轻微烫伤与瘀伤。', content: '热膨胀差与中空盖内积聚的水汽或油脂受热增压，导致金属帽无预警弹出。' },
          { title: '4. 立即停用指令', type: 'action', boxText: '立即停止加热使用，切勿转售或捐赠。', content: '即使手柄感觉紧固仍可能突然弹出，应立即隔离待退回。' },
          { title: '5. 全额退款申请流程', type: 'regulation', boxText: '致电 888-230-6698 或访问 granitestone.com → "Recall Information"。', content: '按官方流程退回问题锅具即可获得全额退款。' },
          { title: '6. 安全替代锅具选购标准', type: 'action', boxText: '选择实心铆钉或直接焊接手柄，避免中空装饰螺丝帽。', content: '推荐三层 304/316L 不锈钢、铸铁或碳钢平底锅。' }
        ],
        conclusion: '若持有 Granitestone Diamond Pro 蓝色 10"/11.5" 煎锅套装（UPC 0-80313-08131-6），请立即停用并致电 888-230-6698 或访问 granitestone.com 办理全额退款。',
        faqs: [
          { question: 'Granitestone 煎锅的官方召回编号是多少？', answer: 'CPSC #26-377（2026 年 4 月 2 日发布，约 74 万套）。' },
          { question: '本次召回涉及哪个 UPC 编号和尺寸？', answer: 'UPC 0-80313-08131-6，10 英寸与 11.5 英寸蓝色两件套。' },
          { question: '目前共报告了多少起事故和受伤？', answer: '至少 98 起金属帽脱落弹出报告，含轻微烫伤与瘀伤。' },
          { question: '受影响的煎锅套装在哪些渠道销售？', answer: 'Costco 门店及 Costco.com、Walmart.com、Amazon.com（2021年8月–2026年2月）。' },
          { question: '如何申请本次召回的全额退款？', answer: '致电 888-230-6698 或访问 granitestone.com 的 "Recall Information"。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '查询 CPSC、FDA 与 RASFF 警报。' },
          { slug: 'cookware-brand-transparency-index', name: '品牌透明度指数', desc: '对比通过检测的不锈钢与陶瓷品牌。' },
          { slug: 'pan-scratch-inspector', name: '平底锅损伤检查器', desc: '评估锅具磨损与更换紧迫度。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-conveyor-toaster-nichrome-acrylamide-nfpa-96-guide',
        title: '業務用コンベアトースター安全指針：EU 2017/2158（パン 50 µg/kg）・OSHA Cr(VI)・NFPA 96',
        excerpt: '小麦ソフトパンの EU 2017/2158 基準値（400 ではなく 50 µg/kg）、OSHA Cr(VI) PEL 5.0 µg/m³、露出ニクロム線とシース管比較、2〜4 時間毎のパンくず清掃を詳解。',
        intro: '業務用コンベアトースターは 600°C〜950°C の強力な赤外線ヒーターで大量処理を行います。校正と清掃が不十分だとアクリルアミド急増、酸化皮膜剥離、燻焼火災リスクを招きます。',
        sections: [
          { title: '1. EU 規則 2017/2158 附属書 IV：小麦パンは 50 µg/kg', type: 'regulation', boxText: '小麦ソフトパン：50 µg/kg ・ 他ソフトパン：100 µg/kg ・ クラッカー／焙煎コーヒー：400 µg/kg ・ ポテト：500 µg/kg。', content: '400 µg/kg はクラッカーと焙煎コーヒーの基準であり、小麦ソフトパンは厳格な 50 µg/kg です。' },
          { title: '2. 高糖度ブリオッシュ vs. サワードウ', type: 'science', boxText: 'ブリオッシュ（糖 11.5%）は >170°C で急増。サワードウ（pH 4.2–4.5）は 50–65% 低減。', content: '26.8–58.0 kW/m² の放射熱で数秒内に表面水分が飛びメイラード反応が加速します。' },
          { title: '3. NiCr 80/20 剥離と Cr(VI) 化学', type: 'warning', boxText: '熱膨張差（約 14 vs. 7 × 10⁻⁶ /K）が振動下で Cr2O3 皮膜を剥離させます。', content: '露出コイルからフレークが落下し、湿気・塩分下で IARC グループ 1 の Cr(VI) が微量生成される懸念があります。' },
          { title: '4. OSHA 29 CFR 1910.1026・EPA IRIS 限度値', type: 'regulation', boxText: 'OSHA PEL：5.0 µg/m³ ・ AL：2.5 µg/m³ ・ EPA RfC：0.008 µg/m³（ミスト）／0.1 µg/m³（粒子）。', content: 'OSHA は 2.5 µg/m³ から監視義務を課し、EPA の慢性基準はさらに厳格です。' },
          { title: '5. パンくず熱分解 (220°C〜295°C) と NFPA 96', type: 'warning', boxText: '150–500 g の堆積層がアクロレイン・CO・PAH を放出。', content: '放置されたトレイは NFPA 96 違反の無炎燻焼源となります。' },
          { title: '6. 現場 4 ステップ改善 SOP', type: 'action', boxText: '2〜4 時間毎清掃 ・ シース Calrod／石英管 ・ 黄金色校正 (<170°C) ・ Type II フード (350+ CFM)。', content: '密閉ヒーターへ更新し、赤外線温度計で黄金色に調整し、専用排気フード下で運用します。' }
        ],
        conclusion: '正確な 50/100 µg/kg 基準、密閉ヒーター、2〜4 時間清掃、Type II 換気でアクリルアミド・Cr(VI)・火災リスクを同時に抑えられます。',
        faqs: [
          { question: 'EU 2017/2158 の小麦ソフトパン基準値は？', answer: '50 µg/kg（他ソフトパン 100 µg/kg）です。400 µg/kg はクラッカーと焙煎コーヒーです。' },
          { question: 'OSHA の六価クロム PEL は？', answer: '5.0 µg/m³（8時間TWA）、アクションレベルは 2.5 µg/m³ です。' },
          { question: 'EPA IRIS の Cr(VI) RfC は？', answer: 'ミスト 0.008 µg/m³、粒子状物質 0.1 µg/m³ です。' },
          { question: '露出ニクロム線を交換すべき理由は？', answer: 'シース管 Calrod・石英管なら酸化皮膜フレーク落下を完全に防げます。' },
          { question: 'トレイ清掃の頻度は？', answer: '連続稼働時は 2〜4 時間毎に排出・脱脂清掃します。' }
        ],
        tools: [
          { slug: 'commercial-conveyor-toaster-modeler', name: 'コンベアトースターモデラー', desc: 'アクリルアミド・Cr(VI)・熱分解を解析。' },
          { slug: 'toaster-element-acrylamide-safety-simulator', name: '家庭用トースター診断', desc: '家庭用と業務用の差を比較。' },
          { slug: 'range-hood-extraction-efficiency-modeler', name: 'レンジフード換気モデラー', desc: 'CFM 捕集効率を定量化。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10974-iron-migration-metal-food-contact-guide',
        title: 'EU RASFF #2026.10974 鉄溶出アラート (143.9 vs 40 mg/kg) とピザ箱 #2026.11025 検証',
        excerpt: '2026年12月9日仏通報：中国製金属装飾球から 143.9 mg/kg（上限 40 の 3.6 倍）の鉄溶出が10市場へ流通。ピザ箱 #2026.11025 の BfR XXXVI・EU 2023/1442 基準も整理。',
        intro: '2026年12月9日、フランスは食品接触用の金属装飾球から 143.9 mg/kg の鉄溶出を検出し RASFF #2026.10974 を発出しました。翌日のピザ箱通報 #2026.11025 と合わせ、装飾金属と再生紙の盲点が浮き彫りになりました。',
        sections: [
          { title: '1. RASFF #2026.10974 公表詳細', type: 'warning', boxText: 'フランス通報 ・ 原産中国 ・ 鉄 143.9 vs 40 mg/kg ・ 10 市場流通。', content: 'BE・BG・FR・DE・PL・PT・RO・ES・CH・コートジボワールで回収・再表示・追跡が実施されました。' },
          { title: '2. EDQM 40 mg/kg 基準の重要性', type: 'regulation', boxText: 'EDQM 第2版 (2024) / CM/Res(2020)9：Fe 40・Mn 0.55・As 0.002 mg/kg。', content: '大幅超過は不動態化不全を示し (EC) 1935/2004 第3条違反となります。' },
          { title: '3. 装飾金具 vs. 認証 304/316L ステンレス', type: 'science', boxText: 'Cr2O3 皮膜のない装飾品は酸・湿気で急激に腐食します。', content: '食品や飲料に触れる部品は必ず認証 304/316L ステンレスを選びます。' },
          { title: '4. 横断確認：再生ピザ箱 (#2026.11025)', type: 'regulation', boxText: '2026年12月10日（仏） ・ ルーマニア産 ・ 鉛＋DBP/DEHP/DIBP。', content: '再生繊維の旧インキや接着剤が熱い油脂食品へ移行する恐れがあります。' },
          { title: '5. BfR XXXVI・EU 2023/1442 最新基準値', type: 'data', boxText: 'BfR XXXVI 冷水抽出 Pb ≤10 µg/L ・ EU 2023/1442：DBP 0.12・DEHP 0.6 mg/kg。', content: 'EU 2023/1442 はプラスチック DBP を 0.3→0.12、DEHP を 1.5→0.6 mg/kg へ引き下げました。' },
          { title: '6. 調達・家庭での安全策', type: 'action', boxText: 'CM/Res(2020)9 試験票確認 ・ 熱いピザは陶磁器皿へ ・ 未認証装飾品は非接触。', content: 'テイクアウトピザは皿へ移し替え、未認証金属飾りをケーキや飲料へ入れないことが重要です。' }
        ],
        conclusion: '#2026.10974 と #2026.11025 は、装飾金属と再生紙の双方で材料別の試験証明が不可欠であることを示しています。',
        faqs: [
          { question: 'RASFF #2026.10974 の鉄溶出値はどのくらい？', answer: '143.9 mg/kg で、上限 40 mg/kg の約 3.6 倍です。' },
          { question: 'RASFF #2026.10974 の流通先の国はどこ？', answer: 'BE・BG・FR・DE・PL・PT・RO・ES・CH・コートジボワールの 10 市場です。' },
          { question: 'どのような規制措置が取られましたか？', answer: '市場回収、再表示、流通追跡が実施されました。' },
          { question: 'EU 2023/1442 の DBP・DEHP 上限は？', answer: 'DBP 0.12 mg/kg、DEHP 0.6 mg/kg（および Group 36 合算上限）。' },
          { question: 'BfR XXXVI の紙包装の鉛基準は？', answer: '冷水抽出液で鉛 10 µg/L 以下（カドミウム 5 µg/L 以下）。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA・RASFF を監視。' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'ステンレス溶出モデラー', desc: 'Fe/Ni/Cr/Mn 溶出を評価。' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'プラスチック・包装診断', desc: 'フタル酸エステルリスクを確認。' }
        ]
      },
      g3: {
        slug: 'granitestone-diamond-pro-cpsc-recall-26-377-refund-guide',
        title: 'Granitestone Diamond Pro 青色フライパン リコール (CPSC #26-377) 返金ガイド',
        excerpt: 'CPSC #26-377（2026年4月2日）：約74万セットの Granitestone Diamond Pro 青色10"/11.5"（UPC 0-80313-08131-6）、98件の飛散報告と 888-230-6698 返金手順。',
        intro: '2026年4月2日、CPSC と E Mishan & Sons は約74万セットの Granitestone Diamond Pro 青色ステンレス製ソテーパン（#26-377）をリコールしました。加熱時に柄のネジ金属キャップが勢いよく外れる恐れがあります。',
        sections: [
          { title: '1. 対象製品の識別情報', type: 'regulation', boxText: 'CPSC #26-377 ・ 2点セット（10"/11.5"） ・ 青色・銀色ハンドル ・ UPC 0-80313-08131-6。', content: 'E Mishan & Sons, Inc. 輸入、実勢価格約 40 ドルのセットです。' },
          { title: '2. 販売チャネルと期間', type: 'data', boxText: '2021年8月〜2026年2月：Costco・Costco.com・Walmart.com・Amazon.com。', content: '4年以上販売されたため、多くの家庭に現存しています。' },
          { title: '3. 報告件数と飛散メカニズム', type: 'warning', boxText: 'キャップ脱落・飛散 98件（軽度の火傷・打撲含む）。', content: '熱膨張差と中空キャップ内の水分・油分膨張が急激な飛散を引き起こします。' },
          { title: '4. 直ちに使用を中止', type: 'action', boxText: '加熱・調理を中止し、転売・譲渡・寄付しないでください。', content: '柄が緩んでいなくても予告なく飛散する恐れがあります。' },
          { title: '5. 全額返金の手続き', type: 'regulation', boxText: '888-230-6698 または granitestone.com の「Recall Information」。', content: '対象フライパンの返送により全額返金されます。' },
          { title: '6. 安全な代替品の選び方', type: 'action', boxText: '中空キャップのない実体リベット／溶接ハンドルを選定。', content: '304/316L 多層ステンレス、鋳鉄、炭素鋼フライパンが安全です。' }
        ],
        conclusion: 'UPC 0-80313-08131-6 の Granitestone Diamond Pro 青色セットをお持ちの方は直ちに使用を中止し、888-230-6698 または granitestone.com で全額返金を申請してください。',
        faqs: [
          { question: 'Granitestone の公式リコール番号は？', answer: 'CPSC #26-377（2026年4月2日公表、約74万セット）。' },
          { question: '対象となる UPC コードとサイズは？', answer: 'UPC 0-80313-08131-6、10インチ・11.5インチの2点セットです。' },
          { question: 'これまでに報告された事故件数は何件？', answer: '少なくとも 98 件（軽度の火傷・打撲含む）。' },
          { question: '対象フライパンはどこで販売されましたか？', answer: 'Costco 店舗・Costco.com・Walmart.com・Amazon.com（2021/8〜2026/2）。' },
          { question: '全額返金の手続き方法を教えてください', answer: '888-230-6698 または granitestone.com（「Recall Information」）で返送返金を申し込みます。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA・RASFF を確認。' },
          { slug: 'cookware-brand-transparency-index', name: 'ブランド透明性指数', desc: '検査済みステンレス・セラミックを比較。' },
          { slug: 'pan-scratch-inspector', name: 'フライパン損傷チェッカー', desc: '劣化状態と交換目安を診断。' }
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
    console.log(`ℹ️ ${file}: already at ${arr.length} guides (Wave 136 present)`);
    continue;
  }
  arr.push(...additions);
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${file}: added ${additions.length} guides (total: ${arr.length})`);
}
