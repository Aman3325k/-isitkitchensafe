#!/usr/bin/env node
/**
 * Wave 134: Publish 3 authoritative safety guides across 5 languages (200 -> 203 / 1,015 localized articles)
 * 1. commercial-pressure-steamer-gasket-asme-osha-safety-guide
 * 2. ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide
 * 3. brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide
 *
 * Idempotent & CRLF-safe.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-25';

function toolUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

function makeGuides(lang) {
  const L = {
    en: {
      readTime: '6 min read',
      g1: {
        slug: 'commercial-pressure-steamer-gasket-asme-osha-safety-guide',
        title: 'Commercial Pressure Steamer Gasket Failure: ASME Section VIII, Choked Steam Jets & OSHA 1910.212 Guide',
        excerpt: 'Prevent hydrolytic VMQ/EPDM door gasket blowouts in 5–15 PSI commercial steamers: Saint-Venant sonic flow (k = 1.30, critical ratio 0.546), 8,640–9,375 lbf door thrust, FDA 21 CFR § 177.2600 seals, NSF/ANSI 4 interlocks & OSHA 29 CFR 1910.212.',
        intro: 'Commercial compartment pressure steamers operate between 5 and 15 PSI (108°C–121.1°C), transforming a standard 24 × 24 in door into an unfired pressure boundary carrying up to 8,640 lbf (38.43 kN) of outward thrust. When continuous steam hydrolyzes door elastomers or operators defeat interlocks, escaping steam chokes at Mach 1.0 (~475 m/s) and causes full-thickness scald burns in fractions of a second.',
        sections: [
          { title: '1. ASME BPVC Section VIII Door Thrust & Vessel Mechanics', type: 'regulation', boxText: '576 in² door @ 15 PSI = 8,640 lbf (38.43 kN); 625 in² Vulcan 24PF = 9,375 lbf (41.7 kN).', content: 'Vessels operating above 5 PSI follow ASME BPVC Section VIII Division 1 overpressure rules with ASME-stamped relief valves (commonly 15 PSI MAWP) tested annually. Structural latches, hinge pins, and frames require ≥4:1 safety factors against outward blowoff force.' },
          { title: '2. Saint-Venant Sonic Choked Flow (k = 1.30, Critical Ratio 0.546)', type: 'science', boxText: 'At 15 PSI (204.8 kPa abs) vs. 101.3 kPa ambient, P_atm/P_0 = 0.495 < 0.546 -> Mach 1.0 (~475 m/s).', content: 'Modeling steam with isentropic exponent k = 1.30 yields a critical pressure ratio of 0.546. Because atmospheric pressure drops below that threshold at 15 PSI, a narrow gasket breach accelerates steam to local sonic velocity, projecting a >70°C scalding aerosol plume 2.5–4.8 m across prep aisles.' },
          { title: '3. Latent Condensation Heat & 0.12–0.50 s Third-Degree Burns', type: 'warning', boxText: 'Condensing steam releases 2,257 kJ/kg at 100°C (~2,200 kJ/kg at 121.1°C) vs. 4.184 kJ/kg·K for water.', content: 'Liquid water cools as it warms skin, whereas condensing steam dumps massive latent heat directly onto dermal microvasculature without cooling first—driving irreversible full-thickness burns in 0.12–0.50 seconds, especially when an occluded drain pools up to 22 L of boiling condensate.' },
          { title: '4. Siloxane Hydrolysis & FDA 21 CFR § 177.2600 Elastomers', type: 'science', boxText: 'VMQ silicone hardens from 50 -> 75–85 Shore A with >40% compression set (ASTM D395) after 600–1,200 hrs.', content: 'All repeated-use food-contact steamer seals must comply with FDA 21 CFR § 177.2600. Saturated steam drives nucleophilic Si-O-Si cleavage in peroxide VMQ; platinum-cured VMQ and steam-grade peroxide EPDM deliver superior hydrolysis resistance and longer safe service intervals.' },
          { title: '5. NSF/ANSI 4, UL 197 & OSHA 29 CFR 1910.212 Interlock Rules', type: 'regulation', boxText: 'Door interlocks must lock until chamber pressure <0.05 PSI (0.34 kPa). Never jumper microswitches.', content: 'NSF/ANSI Standard 4 and UL 197 mandate fail-safe door interlocks preventing release under residual pressure. Under OSHA 29 CFR 1910.212, bypassing microswitches or operating with jammed purge solenoids is a critical life-safety violation requiring immediate lockout/tagout (LOTO).' },
          { title: '6. Daily, Weekly & 500-Hour Maintenance Checklist', type: 'action', boxText: 'Daily drain rodding · Weekly Shore A/hinge check · 500–850 hr gasket swap · Annual ASME valve lift test.', content: 'Replace economy aftermarket gaskets with OEM FDA-compliant platinum VMQ or steam EPDM, correct door sag below 0.3 mm by replacing worn bronze hinge bushings, and enforce a 15-second depressurization dwell after exhaust before unlatching mechanical cam doors.' }
        ],
        conclusion: 'Routine 500–850 hour FDA-compliant gasket swaps, unobstructed thermostatic drains, <0.3 mm hinge alignment, and untouched NSF/ANSI 4 interlocks eliminate choked steam jets and boiling condensate deluges in commercial kitchens.',
        faqs: [
          { question: 'How often should commercial pressure steamer door gaskets be replaced?', answer: 'Inspect weekly for glazing, cracks, or hardening and replace peroxide VMQ gaskets every 500 hours (up to 850 hours for steam-grade EPDM or 1,200 hours for platinum VMQ) before compression set exceeds 40%.' },
          { question: 'Why is the critical pressure ratio 0.546 for steam at k = 1.30?', answer: 'Using Saint-Venant isentropic flow, P*/P0 = [2/(k+1)]^(k/(k-1)). At k = 1.30 that evaluates to 0.546; at 15 PSI (0.495 ambient ratio), escaping steam chokes at Mach 1.0 (~475 m/s).' },
          { question: 'At what residual pressure may a commercial steamer door unlock?', answer: 'Under NSF/ANSI Standard 4 and UL 197, fail-safe interlocks must keep the door locked until internal pressure drops below 0.05 PSI (0.34 kPa).' },
          { question: 'Silicone vs. EPDM: which elastomer lasts longer in saturated steam?', answer: 'Steam-grade peroxide EPDM and platinum-cured VMQ resist steam hydrolysis better than economy peroxide VMQ, though EPDM is less tolerant of animal fats and cooking oils.' },
          { question: 'What FDA regulation governs rubber steamer gaskets?', answer: 'FDA 21 CFR § 177.2600 covers rubber articles intended for repeated food contact, including extraction limits for aqueous and fatty foods.' }
        ],
        tools: [
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'Pressure Steamer Gasket Modeler', desc: 'Simulate Shore A hardening, door thrust & choked jets.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Pressure Cooker Safety Simulator', desc: 'Compare home & commercial seal interlock risks.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Instant Pot Release Checker', desc: 'Verify UL 1026 fill lines & safe steam release.' }
        ]
      },
      g2: {
        slug: 'ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide',
        title: 'Ambiano Electric Pressure Cooker Recall (CPSC #26-007): ALDI Models 93550, 96775 & 98527 Refund Guide',
        excerpt: 'Official CPSC Recall #26-007 (Oct 9, 2025) lookup for ~46,660 Ambiano 6-qt & 8-qt Electric Pressure Cookers sold at ALDI (Models 93550/KY-318B, 96775/KY-318A, 98527/6L-PC): lid-opening burn hazard, 8 severe burns & full refund steps.',
        intro: 'On October 9, 2025, the U.S. Consumer Product Safety Commission (CPSC) and Tempo International (USA) Inc. announced Recall #26-007 covering approximately 46,660 Ambiano 6-quart and 8-quart electric pressure cookers (plus inner cooker pots) sold exclusively at ALDI stores nationwide. The lid can be opened before sufficient steam pressure is released, ejecting scalding contents.',
        sections: [
          { title: '1. Exact Recalled Model Numbers & Dates Sold', type: 'regulation', boxText: 'CPSC #26-007 (Oct 9, 2025) · Models 93550 (KY-318B), 96775 (KY-318A), 98527 (6L-PC) · ALDI Jan 2016–Dec 2019 (~$40).', content: 'Look for "Ambiano" printed on the front housing and inspect the permanent label on the bottom of the pressure cooker for model numbers 93550 (variant KY-318B), 96775 (KY-318A), or 98527 (6L-PC) alongside the date code.' },
          { title: '2. Pressure-Release Burn Hazard & Injury Reports', type: 'warning', boxText: '11 incident reports of pressurized contents expelling unexpectedly, including 8 severe burn injuries.', content: 'When a lid interlock releases before internal chamber pressure reaches baseline, superheated liquid and saturated steam flash upward toward the user’s face, chest, and arms—producing serious scald injuries within under half a second.' },
          { title: '3. Immediate Stop-Use Directive', type: 'action', boxText: 'Unplug and stop using recalled Ambiano cookers immediately; do not resell or donate.', content: 'Remove the cooker from service even if it has worked normally for years. Interlock springs and float valves can stick from starch, food residue, or gasket aging over time, turning any pressurized batch into a blowout hazard.' },
          { title: '4. Two Official Ways to Claim a Full Refund', type: 'regulation', boxText: 'Option A: Return intact unit to any ALDI store · Option B: Email cut-cord + label photos to serviceusa@tempo.org.', content: 'You may return the intact Ambiano pressure cooker directly to any ALDI retail location for a full refund, or email serviceusa@tempo.org with two photos: (1) the unit unplugged with the power cord cut, and (2) the bottom permanent label showing the model number and date code.' },
          { title: '5. How #26-007 Fits Alongside Other 2026 Pressure-Cooker Alerts', type: 'data', boxText: 'Compare active remedies: Ambiano #26-007 (refund) vs. Power Quick Pot Y6D-36 #27-030 (no remedy—dispose).', content: 'Older electric pressure cookers account for recurring CPSC burn alerts: unlike Tristar Power Quick Pot Y6D-36 (Warning #27-030, Oct 2026) and Gourmia GPC625 (Warning #26-280, Feb 2026), which offer no manufacturer remedy, Ambiano #26-007 provides a full refund via ALDI or Tempo USA.' },
          { title: '6. Safe Replacement Checklist (UL 1026 Interlocks)', type: 'action', boxText: 'Choose modern UL 1026 cookers with visible metallic float pin, remote push-button vent & intact silicone ring.', content: 'Replace recalled units with certified UL 1026 electric cookers featuring a clear mechanical float pin you can visually verify has dropped, a remote-release steam switch keeping hands away from the vent, and OEM replacement sealing rings.' }
        ],
        conclusion: 'If your ALDI Ambiano pressure cooker carries model number 93550, 96775, or 98527, stop using it immediately and claim your full refund in-store at ALDI or through Tempo USA (serviceusa@tempo.org).',
        faqs: [
          { question: 'What is the official CPSC recall number for Ambiano Electric Pressure Cookers?', answer: 'It is CPSC Recall #26-007, issued October 9, 2025, covering roughly 46,660 units sold at ALDI.' },
          { question: 'Which Ambiano model numbers are included?', answer: 'Models 93550 (KY-318B), 96775 (KY-318A), and 98527 (6L-PC), spanning 6-quart and 8-quart cookers and inner pots.' },
          { question: 'How many burns were reported?', answer: 'Tempo USA received 11 reports of pressurized contents expelling unexpectedly, including 8 reports of severe burn injuries.' },
          { question: 'Do I need a receipt to return the cooker to ALDI?', answer: 'No receipt is listed as required in the CPSC notice; you can return the intact unit to any ALDI store or email cut-cord and label photos to serviceusa@tempo.org for a full refund.' },
          { question: 'Is it safe to keep using the cooker on slow-cook or sauté mode?', answer: 'No. Stop using the recalled appliance completely and pursue the full refund remedy.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Check CPSC, FDA & EU RASFF alerts.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Instant Pot Release Checker', desc: 'Verify UL 1026 fill lines & safe release.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Pressure Cooker Safety Simulator', desc: 'Model trapped steam & lid interlock failure.' }
        ]
      },
      g3: {
        slug: 'brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide',
        title: 'EU RASFF Dec 2026 Food-Contact Alerts: Brazier Grill Fe/Mn/As (#2026.10716), BPA Twine (#2026.10313) & Rusty Knives (#2026.10719)',
        excerpt: 'Late-2026 EU RASFF digest covering France’s serious alert on iron, manganese & arsenic in brazier grills (#2026.10716), BPA in polyester twine (#2026.10313 under Reg. (EU) 2024/3190), and Croatia’s rusty knife border rejection (#2026.10719).',
        intro: 'In late November and early December 2026, European food-safety authorities flagged three distinct food-contact material failures in the EU Rapid Alert System for Food and Feed (RASFF): toxic metal migration in brazier grill hardware, bisphenol A (BPA) in cooking polyester twine, and corroded knives stopped at the border.',
        sections: [
          { title: '1. RASFF #2026.10716 — Iron, Manganese & Arsenic in Brazier Stand & Grill', type: 'warning', boxText: 'Notified Dec 2, 2026 (France) · Origin: China · Alert notification / Serious risk (Fe, Mn, As).', content: 'French inspectors issued a serious alert after detecting iron, manganese, and arsenic migration from a brazier stand and elevated grill imported from China. Direct high-heat flame contact accelerates alloy dissolution into drippings, marinades, and seared meats.' },
          { title: '2. EDQM Metal Specific Release Limits (CM/Res(2020)9 vs. 2013)', type: 'regulation', boxText: 'Fe: 40 mg/kg · Mn: 0.55 mg/kg (tightened from 1.8 mg/kg) · As: 0.002 mg/kg (2 µg/kg).', content: 'The EDQM 2nd Edition (2024) Technical Guide tied to Council of Europe Resolution CM/Res(2020)9 (superseding CM/Res(2013)9) enforces strict Specific Release Limits: iron at 40 mg/kg, manganese tightened sharply from 1.8 to 0.55 mg/kg, and carcinogenic arsenic impurity at 0.002 mg/kg.' },
          { title: '3. RASFF #2026.10313 — BPA in Food-Contact Polyester Twine', type: 'warning', boxText: 'Notified Nov 19, 2026 (France DGCCRF) · Origin: China · Company’s own check · Market withdrawal & consumer recall.', content: 'Following a company self-check, France’s DGCCRF reported bisphenol A (BPA) in polyester food-contact twine, triggering a serious-risk alert, market withdrawal, and consumer recall. Synthetic polymer twine exposed to hot roasting fats or acid brines risks BPA transfer directly onto roasts and poultry.' },
          { title: '4. Regulation (EU) 2024/3190 BPA Ban & Transition Deadlines', type: 'regulation', boxText: 'In force Jan 20, 2025 · Single-use transition ended July 20, 2026 · Repeat-use: July 20, 2027 / heavy equip: Jan 20, 2029.', content: 'Commission Regulation (EU) 2024/3190 repealed the legacy BPA migration limit under EU 10/2011 and prohibited BPA in new food-contact plastics, coatings, rubbers, adhesives, and silicones. Single-use sell-through ended July 20, 2026 (with clarifying updates under Reg. (EU) 2026/250).' },
          { title: '5. RASFF #2026.10719 — Rusty Kitchen Knives Border Rejection', type: 'data', boxText: 'Notified Dec 2, 2026 (Croatia) · Origin: China, dispatched from Türkiye · Border rejection.', content: 'Croatian border inspectors detained and rejected a consignment of corroded kitchen knives under Regulation (EC) No 1935/2004 Article 3, which prohibits food-contact articles from deteriorating food quality, shedding rust particulates, or endangering consumer health.' },
          { title: '6. Practical Safe Kitchen Swaps', type: 'action', boxText: 'Certified 304/316L stainless grill grates · 100% unbleached cotton butcher’s twine · Hand-washed passivated knives.', content: 'Avoid uncertified low-cost brazier grates for direct acidic/fatty grilling; tie roasts strictly with 100% unbleached cotton kitchen twine (never synthetic polyester); and immediately discard pitted, flaking, or deeply rusted blades while keeping stainless knives clean and hand-dried.' }
        ],
        conclusion: 'These three late-2026 RASFF alerts highlight why certified food-grade alloys, unbleached natural cotton twine, and corrosion-free stainless blades matter most whenever metal or fiber touches hot, acidic, or fatty foods.',
        faqs: [
          { question: 'What did EU RASFF #2026.10716 find?', answer: 'On December 2, 2026, France issued a serious alert for iron, manganese, and arsenic in a stand and elevated grill for a brazier originating in China.' },
          { question: 'What are the current EDQM limits for Fe, Mn, and As in food-contact metals?', answer: 'Under the 2024 EDQM 2nd Edition guide (CM/Res(2020)9), SRLs are 40 mg/kg for iron, 0.55 mg/kg for manganese (down from 1.8 mg/kg in 2013), and 0.002 mg/kg for arsenic.' },
          { question: 'What triggered EU RASFF #2026.10313?', answer: 'On November 19, 2026, France (DGCCRF) notified a serious alert after a company self-check detected BPA in polyester food-contact twine, leading to withdrawal and consumer recall in France.' },
          { question: 'When did the EU single-use BPA transition end under Reg. (EU) 2024/3190?', answer: 'Reg. (EU) 2024/3190 entered into force on January 20, 2025, and the 18-month single-use final article transition ended July 20, 2026.' },
          { question: 'Why were rusty knives rejected in RASFF #2026.10719?', answer: 'Croatia detained rusty knives from China (dispatched from Türkiye) on December 2, 2026, as a border rejection because corroded surfaces violate Regulation (EC) No 1935/2004 Article 3.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track CPSC, FDA & EU RASFF alerts.' },
          { slug: 'outdoor-grill-bbq-safety-checker', name: 'Outdoor Grill & BBQ Safety Checker', desc: 'Audit grates, brushes & grilling safety.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Stainless Metal Leaching Modeler', desc: 'Compare 304, 316 & alloy leaching risks.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-pressure-steamer-gasket-asme-osha-safety-guide',
        title: 'Fallo de Juntas en Vaporizadores a Presión: ASME Sec. VIII, Chorro Sónico y OSHA 1910.212',
        excerpt: 'Prevenga rupturas hidrolíticas en juntas VMQ/EPDM de vaporizadores comerciales (5–15 PSI): flujo sónico Saint-Venant (k = 1.30, 0.546), empuje de 8,640–9,375 lbf, FDA 21 CFR § 177.2600, NSF/ANSI 4 y OSHA 29 CFR 1910.212.',
        intro: 'Los vaporizadores comerciales operan entre 5 y 15 PSI (108°C–121.1°C). Una puerta estándar de 24×24 pulgadas soporta hasta 8,640 lbf (38.43 kN) de empuje. Si el vapor hidroliza el elastómero o se anula un enclavamiento, el vapor escapa a velocidad sónica (~475 m/s) y provoca quemaduras graves en milisegundos.',
        sections: [
          { title: '1. Mecánica ASME BPVC Sección VIII y Empuje en Puerta', type: 'regulation', boxText: 'Puerta 576 in² a 15 PSI = 8,640 lbf (38.43 kN); Vulcan 24PF (625 in²) = 9,375 lbf (41.7 kN).', content: 'Los recipientes por encima de 5 PSI cumplen ASME BPVC Sección VIII Div. 1 con válvulas de alivio calibradas anualmente y factor de seguridad estructural ≥4:1.' },
          { title: '2. Flujo Sónico Bloqueado (k = 1.30, relación crítica 0.546)', type: 'science', boxText: 'A 15 PSI (204.8 kPa abs) vs. 101.3 kPa, la relación es 0.495 < 0.546 → Mach 1.0 (~475 m/s).', content: 'Con k = 1.30, la relación crítica es 0.546. Al perforarse una junta, el vapor se acelera hasta la velocidad del sonido y proyecta un aerosol escaldante (>70°C) de 2.5 a 4.8 metros.' },
          { title: '3. Calor Latente de Condensación y Quemaduras de 3er Grado', type: 'warning', boxText: 'El vapor libera 2,257 kJ/kg a 100°C (~2,200 kJ/kg a 121.1°C), causando necrosis en 0.12–0.50 s.', content: 'Al condensarse sobre la piel, el vapor transfiere energía instantáneamente sin enfriarse, especialmente grave cuando una trampa obstruida retiene hasta 22 L de agua hirviendo.' },
          { title: '4. Hidrólisis de Siloxano y FDA 21 CFR § 177.2600', type: 'science', boxText: 'Silicona VMQ endurece de 50 a 75–85 Shore A y supera 40% de deformación (ASTM D395).', content: 'Las juntas repetidas en contacto alimentario cumplen FDA 21 CFR § 177.2600. La silicona platino y el EPDM para vapor resisten mucho mejor la hidrólisis que las mezclas genéricas.' },
          { title: '5. Enclavamientos NSF/ANSI 4, UL 197 y OSHA 29 CFR 1910.212', type: 'regulation', boxText: 'Bloqueo obligatorio hasta <0.05 PSI (0.34 kPa). Prohibido puentear microinterruptores.', content: 'OSHA 29 CFR 1910.212 prohíbe anular dispositivos de seguridad; cualquier interruptor trabado exige bloqueo/etiquetado (LOTO) inmediato.' },
          { title: '6. Lista de Mantenimiento Diario, Semanal y 500 Horas', type: 'action', boxText: 'Drenaje diario · Dureza/bisagras semanal · Cambio 500–850 h · Prueba anual de válvula ASME.', content: 'Corrija el desvío de bisagras por debajo de 0.3 mm, instale juntas OEM certificadas y respete 15 s de espera tras purgar antes de abrir.' }
        ],
        conclusion: 'Cambios preventivos cada 500–850 h, drenajes despejados y enclavamientos intactos eliminan el riesgo de chorros sónicos y diluvios de agua hirviendo.',
        faqs: [
          { question: '¿Cada cuántas horas se cambia la junta?', answer: 'Inspeccione semanalmente y sustituya la silicona de peróxido cada 500 h (850 h EPDM, 1,200 h platino) antes de superar 40% de deformación.' },
          { question: '¿Por qué la relación crítica es 0.546?', answer: 'Con k = 1.30 en flujo isentrópico de Saint-Venant, [2/(k+1)]^(k/(k-1)) = 0.546; a 15 PSI (0.495) el flujo se bloquea a ~475 m/s.' },
          { question: '¿A qué presión puede abrirse la puerta?', answer: 'NSF/ANSI 4 y UL 197 exigen que permanezca bloqueada hasta caer por debajo de 0.05 PSI (0.34 kPa).' },
          { question: '¿Silicona o EPDM para vapor continuo?', answer: 'EPDM para vapor y VMQ platino resisten mejor la hidrólisis; el EPDM tolera peor grasas y aceites.' },
          { question: '¿Qué norma FDA aplica a juntas alimentarias?', answer: 'FDA 21 CFR § 177.2600 regula elastómeros para contacto repetido con alimentos.' }
        ],
        tools: [
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'Simulador de Juntas de Vaporizador', desc: 'Modele dureza Shore A, empuje y chorro sónico.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador Olla a Presión', desc: 'Compare enclavamientos domésticos y comerciales.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Guía Liberación Instant Pot', desc: 'Líneas UL 1026 y liberación segura.' }
        ]
      },
      g2: {
        slug: 'ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide',
        title: 'Retiro Ollas a Presión Eléctricas Ambiano (CPSC #26-007): Modelos 93550, 96775 y 98527 en ALDI',
        excerpt: 'Aviso oficial CPSC #26-007 (9 oct 2025) para ~46,660 ollas Ambiano de 6 y 8 qt vendidas en ALDI (93550/KY-318B, 96775/KY-318A, 98527/6L-PC): riesgo de quemaduras, 8 lesiones graves y reembolso total.',
        intro: 'El 9 de octubre de 2025, la CPSC y Tempo International (USA) Inc. retiraron del mercado unas 46,660 ollas a presión eléctricas Ambiano de 6 y 8 cuartos vendidas en ALDI. La tapa puede abrirse antes de liberar suficiente presión de vapor, proyectando contenido hirviendo.',
        sections: [
          { title: '1. Modelos Retirados y Fechas de Venta', type: 'regulation', boxText: 'CPSC #26-007 (9 oct 2025) · 93550 (KY-318B), 96775 (KY-318A), 98527 (6L-PC) · ALDI ene 2016–dic 2019 (~$40).', content: 'Compruebe la marca Ambiano en el frente y revise la etiqueta permanente inferior para confirmar el número de modelo y el código de fecha.' },
          { title: '2. Peligro de Quemaduras e Incidentes Reportados', type: 'warning', boxText: '11 reportes de expulsión de contenido bajo presión, incluidas 8 quemaduras graves.', content: 'Si el cierre permite girar la tapa con presión residual, el vapor y el líquido sobrecalentado se proyectan violentamente hacia el rostro y brazos.' },
          { title: '3. Suspensión Inmediata de Uso', type: 'action', boxText: 'Desenchufe y deje de usar la olla de inmediato; no la revenda ni la done.', content: 'Aunque haya funcionado sin fallos durante años, el desgaste de juntas y válvulas aumenta el riesgo de apertura con presión.' },
          { title: '4. Cómo Solicitar el Reembolso Total', type: 'regulation', boxText: 'Opción A: Devolver entera en ALDI · Opción B: Enviar fotos (cable cortado + etiqueta) a serviceusa@tempo.org.', content: 'Entregue la unidad intacta en cualquier tienda ALDI o envíe a serviceusa@tempo.org dos fotos: una del equipo desenchufado con el cable cortado y otra de la etiqueta inferior legible.' },
          { title: '5. Comparativa con Otras Alertas de Ollas a Presión', type: 'data', boxText: 'Ambiano #26-007 ofrece reembolso; Power Quick Pot Y6D-36 #27-030 y Gourmia GPC625 #26-280 no.', content: 'A diferencia de las advertencias sin remedio de Tristar Y6D-36 (#27-030) y Gourmia GPC625 (#26-280), Ambiano #26-007 garantiza reembolso completo.' },
          { title: '6. Lista para un Reemplazo Seguro (UL 1026)', type: 'action', boxText: 'Elija ollas UL 1026 con pasador metálico visible y botón remoto de liberación.', content: 'Priorice diseños modernos que impidan abrir la tapa hasta que baje visualmente el flotador y alejen las manos del chorro de vapor.' }
        ],
        conclusion: 'Si posee una olla Ambiano 93550, 96775 o 98527 vendida en ALDI, suspenda su uso y solicite el reembolso completo en tienda o vía serviceusa@tempo.org.',
        faqs: [
          { question: '¿Cuál es el número de retiro de la CPSC?', answer: 'CPSC #26-007, emitido el 9 de octubre de 2025 para unas 46,660 unidades vendidas en ALDI.' },
          { question: '¿Qué modelos están afectados?', answer: '93550 (KY-318B), 96775 (KY-318A) y 98527 (6L-PC), tanto de 6 qt como de 8 qt e insertos interiores.' },
          { question: '¿Cuántas quemaduras se notificaron?', answer: 'Se registraron 11 incidentes de expulsión de contenido, incluidas 8 quemaduras graves.' },
          { question: '¿Cómo se obtiene el reembolso?', answer: 'Devolviendo la olla intacta en cualquier ALDI o enviando fotos del cable cortado y la etiqueta a serviceusa@tempo.org.' },
          { question: '¿Puedo usarla solo para saltear sin presión?', answer: 'No. Deje de usar el aparato por completo y tramite el reembolso.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Consulte alertas CPSC, FDA y RASFF.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Guía Liberación Instant Pot', desc: 'Verifique niveles UL 1026 y purga segura.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador Olla a Presión', desc: 'Evalúe vapor atrapado y enclavamientos.' }
        ]
      },
      g3: {
        slug: 'brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide',
        title: 'Alertas UE RASFF Dic 2026: Parrilla Fe/Mn/As (#2026.10716), Hilo con BPA (#2026.10313) y Cuchillos (#2026.10719)',
        excerpt: 'Resumen RASFF de fines de 2026: alerta seria de Francia por hierro, manganeso y arsénico en parrilla de brasero (#2026.10716), BPA en hilo de poliéster (#2026.10313, UE 2024/3190) y cuchillos oxidados rechazados (#2026.10719).',
        intro: 'Entre noviembre y diciembre de 2026, el sistema europeo RASFF registró tres fallos relevantes en materiales en contacto con alimentos: migración de metales pesados en una parrilla de brasero, bisfenol A (BPA) en cordel de poliéster y rechazo fronterizo de cuchillos oxidados.',
        sections: [
          { title: '1. RASFF #2026.10716 — Hierro, Manganeso y Arsénico en Parrilla', type: 'warning', boxText: '2 dic 2026 (Francia) · Origen: China · Alerta seria (Fe, Mn, As).', content: 'Francia notificó riesgo serio tras detectar migración de hierro, manganeso y arsénico en un soporte y parrilla elevada de brasero. El fuego directo acelera la disolución metálica hacia jugos y marinados.' },
          { title: '2. Límites EDQM para Metales (CM/Res(2020)9 vs. 2013)', type: 'regulation', boxText: 'Fe: 40 mg/kg · Mn: 0.55 mg/kg (antes 1.8 mg/kg) · As: 0.002 mg/kg (2 µg/kg).', content: 'La 2.ª edición EDQM (2024) ligada a CM/Res(2020)9 endureció el manganeso de 1.8 a 0.55 mg/kg y mantiene el arsénico en 0.002 mg/kg.' },
          { title: '3. RASFF #2026.10313 — BPA en Cordel de Poliéster Alimentario', type: 'warning', boxText: '19 nov 2026 (Francia DGCCRF) · Origen: China · Autocontrol · Retirada y recuperación al consumidor.', content: 'Tras un control interno de la empresa, la DGCCRF detectó BPA en cordel de poliéster de uso alimentario y activó retirada del mercado y retiro al consumidor en Francia.' },
          { title: '4. Reglamento (UE) 2024/3190 sobre Prohibición de BPA', type: 'regulation', boxText: 'En vigor 20 ene 2025 · Fin transición un solo uso: 20 jul 2026 · Reutilizables: 20 jul 2027 / prof.: 20 ene 2029.', content: 'El Reglamento (UE) 2024/3190 derogó el límite previo de EU 10/2011 y prohibió el BPA en plásticos, recubrimientos, adhesivos, cauchos y siliconas en contacto alimentario.' },
          { title: '5. RASFF #2026.10719 — Rechazo Fronterizo de Cuchillos Oxidados', type: 'data', boxText: '2 dic 2026 (Croacia) · Origen: China vía Turquía · Rechazo en frontera.', content: 'Croacia detuvo cuchillos oxidados bajo el Artículo 3 del Reglamento (CE) n.º 1935/2004, que prohíbe materiales deteriorados capaces de contaminar alimentos.' },
          { title: '6. Alternativas Seguras para Cocina y Parrilla', type: 'action', boxText: 'Rejillas de acero 304/316L · Hilo 100% algodón sin blanquear · Cuchillos inoxidables secos.', content: 'Evite parrillas baratas sin certificación, use cordel de algodón natural sin poliéster para asados y deseche hojas picadas u oxidadas.' }
        ],
        conclusion: 'Estas tres alertas confirman la importancia de aleaciones certificadas 304/316L, cordel 100% algodón natural y cuchillos libres de corrosión.',
        faqs: [
          { question: '¿Qué detectó RASFF #2026.10716?', answer: 'El 2 de diciembre de 2026, Francia emitió alerta seria por hierro, manganeso y arsénico en una parrilla de brasero procedente de China.' },
          { question: '¿Cuáles son los límites EDQM actuales?', answer: 'En la guía EDQM 2024 (CM/Res(2020)9): hierro 40 mg/kg, manganeso 0.55 mg/kg y arsénico 0.002 mg/kg.' },
          { question: '¿Qué originó RASFF #2026.10313?', answer: 'El 19 de noviembre de 2026, Francia (DGCCRF) notificó BPA en cordel de poliéster alimentario tras autocontrol empresarial, con retirada y recuperación.' },
          { question: '¿Cuándo terminó la transición de un solo uso de UE 2024/3190?', answer: 'El 20 de julio de 2026 (18 meses desde su entrada en vigor el 20 de enero de 2025).' },
          { question: '¿Por qué rechazó Croacia los cuchillos en #2026.10719?', answer: 'Por oxidación visible que incumple el Artículo 3 del Reglamento (CE) 1935/2004.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Rastree alertas CPSC, FDA y RASFF.' },
          { slug: 'outdoor-grill-bbq-safety-checker', name: 'Verificador de Parrilla y BBQ', desc: 'Audite rejillas y seguridad al aire libre.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Simulador Lixiviación en Inox', desc: 'Compare 304, 316 y aleaciones.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-pressure-steamer-gasket-asme-osha-safety-guide',
        title: 'Falha de Gaxetas em Fornos a Vapor: ASME Sec. VIII, Jato Sônico e OSHA 1910.212',
        excerpt: 'Evite rupturas hidrolíticas em gaxetas VMQ/EPDM de fornos a vapor comerciais (5–15 PSI): escoamento sônico Saint-Venant (k = 1.30, 0.546), empuxo de 8.640–9.375 lbf, FDA 21 CFR § 177.2600, NSF/ANSI 4 e OSHA 29 CFR 1910.212.',
        intro: 'Fornos a vapor compartimentados operam entre 5 e 15 PSI (108°C–121.1°C), submetendo uma porta de 24×24 polegadas a até 8.640 lbf (38.43 kN) de empuxo. Quando o vapor hidrolisa a borracha ou um intertravamento é desativado, o jato escapa a velocidade sônica (~475 m/s) e causa queimaduras graves em frações de segundo.',
        sections: [
          { title: '1. Mecânica ASME BPVC Seção VIII e Empuxo na Porta', type: 'regulation', boxText: 'Porta 576 in² a 15 PSI = 8.640 lbf (38.43 kN); Vulcan 24PF (625 in²) = 9.375 lbf (41.7 kN).', content: 'Vasos acima de 5 PSI seguem a ASME BPVC Seção VIII Div. 1 com válvulas de alívio testadas anualmente e fator de segurança ≥4:1.' },
          { title: '2. Escoamento Sônico Bloqueado (k = 1.30, razão crítica 0.546)', type: 'science', boxText: 'A 15 PSI (204.8 kPa abs) vs. 101.3 kPa, razão 0.495 < 0.546 → Mach 1.0 (~475 m/s).', content: 'Com k = 1.30, a razão crítica é 0.546. Na ruptura da gaxeta, o vapor acelera à velocidade do som e projeta aerossol >70°C a 2.5–4.8 metros.' },
          { title: '3. Calor Latente de Condensação e Queimaduras de 3º Grau', type: 'warning', boxText: 'A condensação libera 2.257 kJ/kg a 100°C (~2.200 kJ/kg a 121.1°C), gerando necrose em 0.12–0.50 s.', content: 'O calor latente é transferido instantaneamente à pele, agravado quando um purgador entupido retém até 22 L de água fervente.' },
          { title: '4. Hidrólise de Siloxano e FDA 21 CFR § 177.2600', type: 'science', boxText: 'Silicone VMQ endurece para 75–85 Shore A e ultrapassa 40% de deformação (ASTM D395).', content: 'Vedações reutilizáveis exigem conformidade FDA 21 CFR § 177.2600. VMQ platina e EPDM para vapor superam amplamente compostos genéricos.' },
          { title: '5. Intertravamentos NSF/ANSI 4, UL 197 e OSHA 29 CFR 1910.212', type: 'regulation', boxText: 'Trava obrigatória até <0.05 PSI (0.34 kPa). Proibido jampear microchaves.', content: 'A OSHA 29 CFR 1910.212 proíbe desativar dispositivos de proteção; falhas exigem bloqueio/etiquetagem (LOTO) imediato.' },
          { title: '6. Rotina de Inspeção Diária, Semanal e 500 Horas', type: 'action', boxText: 'Dreno diário · Dureza/dobradiças semanal · Troca 500–850 h · Teste anual ASME.', content: 'Mantenha o desalinhamento abaixo de 0.3 mm, utilize gaxetas OEM certificadas e aguarde 15 s após a purga antes de destravar.' }
        ],
        conclusion: 'Trocas preventivas a cada 500–850 h, purgadores limpos e intertravamentos intactos evitam jatos sônicos e vazamentos de condensado fervente.',
        faqs: [
          { question: 'Com que frequência trocar a gaxeta?', answer: 'Inspecione semanalmente e troque VMQ peróxido a cada 500 h (850 h EPDM, 1.200 h platina) antes de 40% de deformação.' },
          { question: 'Por que a razão crítica é 0.546?', answer: 'No escoamento isentrópico de Saint-Venant para k = 1.30, [2/(k+1)]^(k/(k-1)) = 0.546; a 15 PSI (0.495) ocorre bloqueio sônico a ~475 m/s.' },
          { question: 'A que pressão a porta pode destravar?', answer: 'NSF/ANSI 4 e UL 197 exigem bloqueio até a pressão cair abaixo de 0.05 PSI (0.34 kPa).' },
          { question: 'Silicone ou EPDM para vapor saturado?', answer: 'EPDM vapor e VMQ platina resistem melhor à hidrólise; EPDM tolera menos óleos e gorduras.' },
          { question: 'Qual norma FDA rege gaxetas alimentares?', answer: 'FDA 21 CFR § 177.2600 regula borrachas para contato repetido com alimentos.' }
        ],
        tools: [
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: 'Simulador de Gaxetas de Forno a Vapor', desc: 'Modele dureza Shore A, empuxo e jato sônico.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador Panela de Pressão', desc: 'Compare travas domésticas e industriais.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Guia Liberação Instant Pot', desc: 'Verifique níveis UL 1026 e purga segura.' }
        ]
      },
      g2: {
        slug: 'ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide',
        title: 'Recall Panelas de Pressão Elétricas Ambiano (CPSC #26-007): Modelos 93550, 96775 e 98527 (ALDI)',
        excerpt: 'Aviso oficial CPSC #26-007 (9 out 2025) para ~46.660 panelas Ambiano de 6 e 8 qt vendidas no ALDI (93550/KY-318B, 96775/KY-318A, 98527/6L-PC): risco de queimaduras, 8 lesões graves e reembolso integral.',
        intro: 'Em 9 de outubro de 2025, a CPSC e a Tempo International (USA) Inc. anunciaram o recall de cerca de 46.660 panelas de pressão elétricas Ambiano de 6 e 8 quartos vendidas no ALDI. A tampa pode abrir antes da liberação total da pressão, projetando conteúdo fervente.',
        sections: [
          { title: '1. Modelos Afetados e Período de Venda', type: 'regulation', boxText: 'CPSC #26-007 (9 out 2025) · 93550 (KY-318B), 96775 (KY-318A), 98527 (6L-PC) · ALDI jan 2016–dez 2019 (~$40).', content: 'Verifique a marca Ambiano na frente e a etiqueta permanente na base para confirmar modelo e código de data.' },
          { title: '2. Risco de Queimaduras e Incidentes', type: 'warning', boxText: '11 relatos de expulsão sob pressão, incluindo 8 queimaduras graves.', content: 'Se a trava soltar com pressão residual, vapor e líquidos superaquecidos atingem rosto, tórax e braços instantaneamente.' },
          { title: '3. Parar de Usar Imediatamente', type: 'action', boxText: 'Desligue da tomada e interrompa o uso; não revenda nem doe.', content: 'Mesmo após anos sem falhas, desgaste de molas e retenção de resíduos elevam o risco de ejeção da tampa.' },
          { title: '4. Como Obter Reembolso Integral', type: 'regulation', boxText: 'Opção A: Devolver intacta no ALDI · Opção B: Enviar fotos (cabo cortado + etiqueta) para serviceusa@tempo.org.', content: 'Devolva a panela inteira em qualquer loja ALDI ou envie duas fotos para serviceusa@tempo.org: aparelho fora da tomada com cabo cortado e foto legível da etiqueta.' },
          { title: '5. Comparação com Outros Alertas de Pressão', type: 'data', boxText: 'Ambiano #26-007 oferece reembolso; Power Quick Pot Y6D-36 #27-030 e Gourmia GPC625 #26-280 não.', content: 'Enquanto Y6D-36 e GPC625 não têm reparo do fabricante, o recall #26-007 garante devolução integral do valor.' },
          { title: '6. Checklist de Substituição Segura (UL 1026)', type: 'action', boxText: 'Prefira panelas UL 1026 com pino metálico visível e botão remoto de alívio.', content: 'Substitua por modelos certificados que impedem abertura até o pino descer e mantêm as mãos longe da válvula de vapor.' }
        ],
        conclusion: 'Se você possui uma panela Ambiano 93550, 96775 ou 98527 do ALDI, interrompa o uso agora e solicite reembolso total na loja ou via serviceusa@tempo.org.',
        faqs: [
          { question: 'Qual é o número oficial do recall CPSC?', answer: 'CPSC #26-007, divulgado em 9 de outubro de 2025 para cerca de 46.660 unidades vendidas no ALDI.' },
          { question: 'Quais modelos estão incluídos?', answer: '93550 (KY-318B), 96775 (KY-318A) e 98527 (6L-PC), incluindo unidades de 6 qt e 8 qt e panelas internas.' },
          { question: 'Quantas queimaduras foram relatadas?', answer: 'Houve 11 relatos de expulsão de conteúdo sob pressão, com 8 queimaduras graves.' },
          { question: 'Como pedir o reembolso?', answer: 'Devolvendo o aparelho inteiro em qualquer loja ALDI ou enviando fotos do cabo cortado e da etiqueta para serviceusa@tempo.org.' },
          { question: 'Posso usar só na função refogar?', answer: 'Não. Interrompa totalmente o uso e solicite o reembolso.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Consulte alertas CPSC, FDA e RASFF.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Guia Liberação Instant Pot', desc: 'Verifique níveis UL 1026 e purga segura.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador Panela de Pressão', desc: 'Modele vapor retido e travas.' }
        ]
      },
      g3: {
        slug: 'brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide',
        title: 'Alertas UE RASFF Dez 2026: Grelha Fe/Mn/As (#2026.10716), Barbante BPA (#2026.10313) e Facas (#2026.10719)',
        excerpt: 'Resumo RASFF do fim de 2026: alerta sério da França sobre ferro, manganês e arsênio em grelha de braseiro (#2026.10716), bisfenol A em barbante de poliéster (#2026.10313, UE 2024/3190) e rejeição de facas enferrujadas (#2026.10719).',
        intro: 'No fim de novembro e início de dezembro de 2026, autoridades europeias emitiram três alertas distintos no RASFF sobre materiais em contato com alimentos: metais tóxicos em grelha de braseiro, bisfenol A (BPA) em barbante de poliéster e facas oxidadas barradas na fronteira.',
        sections: [
          { title: '1. RASFF #2026.10716 — Ferro, Manganês e Arsênio em Grelha', type: 'warning', boxText: '2 dez 2026 (França) · Origem: China · Alerta sério (Fe, Mn, As).', content: 'A França reportou risco sério pela migração de ferro, manganês e arsênio em suporte e grelha elevada de braseiro importados da China. O calor direto da brasa acelera a dissolução metálica em marinadas e gorduras.' },
          { title: '2. Limites EDQM para Metais (CM/Res(2020)9 vs. 2013)', type: 'regulation', boxText: 'Fe: 40 mg/kg · Mn: 0.55 mg/kg (reduzido de 1.8 mg/kg) · As: 0.002 mg/kg (2 µg/kg).', content: 'O guia EDQM 2ª Edição (2024) vinculado à CM/Res(2020)9 reforçou o limite de manganês de 1.8 para 0.55 mg/kg e mantém o arsênio em 0.002 mg/kg.' },
          { title: '3. RASFF #2026.10313 — Bisfenol A em Barbante de Poliéster', type: 'warning', boxText: '19 nov 2026 (França DGCCRF) · Origem: China · Autocontrole · Retirada e recall ao consumidor.', content: 'Após verificação própria da empresa, a DGCCRF notificou bisfenol A (BPA) em barbante de poliéster para contato alimentar, exigindo retirada do mercado e recall na França.' },
          { title: '4. Regulamento (UE) 2024/3190 — Banimento de BPA', type: 'regulation', boxText: 'Em vigor 20 jan 2025 · Fim transição uso único: 20 jul 2026 · Reutilizáveis: 20 jul 2027 / prof.: 20 jan 2029.', content: 'O Regulamento (UE) 2024/3190 revogou o limite antigo da UE 10/2011 e proibiu BPA em plásticos, revestimentos, adesivos, borrachas e silicones.' },
          { title: '5. RASFF #2026.10719 — Rejeição de Facas Enferrujadas', type: 'data', boxText: '2 dez 2026 (Croácia) · Origem: China via Turquia · Rejeição na fronteira.', content: 'A Croácia deteve facas enferrujadas com base no Artigo 3 do Regulamento (CE) nº 1935/2004, que proíbe materiais deteriorados capazes de contaminar alimentos.' },
          { title: '6. Trocas Seguras para Cozinha e Churrasqueira', type: 'action', boxText: 'Grelhas inox 304/316L · Barbante 100% algodão cru · Facas inox secas manualmente.', content: 'Evite grelhas baratas sem certificação, amarre assados apenas com algodão natural sem poliéster e descarte lâminas oxidadas ou corroídas.' }
        ],
        conclusion: 'Esses três alertas reforçam o uso de aço inox 304/316L certificado, barbante 100% algodão e lâminas livres de corrosão.',
        faqs: [
          { question: 'O que o alerta RASFF #2026.10716 apontou?', answer: 'Em 2 de dezembro de 2026, a França notificou risco sério por ferro, manganês e arsênio em suporte e grelha de braseiro da China.' },
          { question: 'Quais são os limites EDQM atuais?', answer: 'No guia EDQM 2024 (CM/Res(2020)9): ferro 40 mg/kg, manganês 0.55 mg/kg e arsênio 0.002 mg/kg.' },
          { question: 'O que causou o alerta RASFF #2026.10313?', answer: 'Em 19 de novembro de 2026, a França (DGCCRF) detectou BPA em barbante de poliéster alimentar após autocontrole, resultando em retirada e recall.' },
          { question: 'Quando acabou a transição de uso único da UE 2024/3190?', answer: 'Em 20 de julho de 2026 (18 meses após a entrada em vigor em 20 de janeiro de 2025).' },
          { question: 'Por que a Croácia barrou as facas em #2026.10719?', answer: 'Pela ferrugem visível em desacordo com o Artigo 3 do Regulamento (CE) 1935/2004.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Acompanhe alertas CPSC, FDA e RASFF.' },
          { slug: 'outdoor-grill-bbq-safety-checker', name: 'Verificador de Churrasqueira', desc: 'Audite grelhas e segurança no fogo.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Simulador Lixiviação Inox', desc: 'Compare 304, 316 e ligas.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-pressure-steamer-gasket-asme-osha-safety-guide',
        title: '商用压力蒸柜密封垫失效指南：ASME 第 VIII 卷、声速射流与 OSHA 1910.212',
        excerpt: '预防 5–15 PSI 商用蒸柜 VMQ/EPDM 门封水解爆裂：圣维南临界流（k = 1.30，0.546）、8,640–9,375 lbf 门推力、FDA 21 CFR § 177.2600、NSF/ANSI 4 与 OSHA 29 CFR 1910.212。',
        intro: '商用分室压力蒸柜工作于 5–15 PSI（108°C–121.1°C），24×24 英寸门板承受高达 8,640 lbf（38.43 kN）的向外推力。一旦密封垫水解硬化或联锁被旁路短接，蒸汽将以声速（~475 m/s）喷出并在瞬间造成三度烫伤。',
        sections: [
          { title: '1. ASME BPVC 第 VIII 卷门推力与容器力学', type: 'regulation', boxText: '576 in² 门板 @ 15 PSI = 8,640 lbf（38.43 kN）；Vulcan 24PF = 9,375 lbf（41.7 kN）。', content: '工作压力高于 5 PSI 的蒸柜参照 ASME BPVC 第 VIII 卷第 1 分卷管理，配备年度校验的 ASME 安全阀，门锁与铰链需满足 ≥4:1 安全系数。' },
          { title: '2. 圣维南临界声速流（k = 1.30，临界比 0.546）', type: 'science', boxText: '15 PSI（204.8 kPa 绝压）对 101.3 kPa 环境压比 0.495 < 0.546 → Mach 1.0（~475 m/s）。', content: '按 k = 1.30 计算临界压比为 0.546。破口处蒸汽阻塞加速至音速，可将 >70°C 的烫伤气溶胶云推射至 2.5–4.8 米通道。' },
          { title: '3. 凝结潜热与 0.12–0.50 秒三度烫伤', type: 'warning', boxText: '蒸汽凝结潜热 2,257 kJ/kg（100°C；121.1°C 约 2,200 kJ/kg），远高于液态水显热。', content: '接触皮肤时瞬间相变释放巨大热量；若疏水阀堵塞蓄积 22 L 沸水，带压开门将导致致命洪流烫伤。' },
          { title: '4. 硅氧键水解与 FDA 21 CFR § 177.2600 弹性体', type: 'science', boxText: 'VMQ 硅胶经 600–1,200 h 后硬化至 75–85 Shore A，变形超 40%（ASTM D395）。', content: '重复接触食品的橡胶密封圈须符合 FDA 21 CFR § 177.2600。铂金硅胶和耐蒸汽 EPDM 的抗水解寿命显著优于廉价通用胶条。' },
          { title: '5. NSF/ANSI 4、UL 197 与 OSHA 29 CFR 1910.212 联锁', type: 'regulation', boxText: '压力低于 0.05 PSI（0.34 kPa）前必须锁定门锁；严禁短接开关。', content: '依据 OSHA 29 CFR 1910.212，旁路安全开关属重大违规，发现卡滞必须立即上锁挂牌（LOTO）。' },
          { title: '6. 每日、每周与 500 小时维保清单', type: 'action', boxText: '每日通排水 · 每周查硬度/铰链 · 500–850 h 换胶 · 每年校安全阀。', content: '将门扇下垂控制在 0.3 mm 以内，采用原厂 FDA 合规胶条，排气结束后至少静置 15 秒再开门。' }
        ],
        conclusion: '定期 500–850 小时更换合规密封垫、保持疏水阀畅通并严守联锁规范，是杜绝声速蒸汽射流与沸水喷涌事故的关键。',
        faqs: [
          { question: '商用蒸柜门封应多久更换？', answer: '每周检查硬化与裂纹；过氧化物 VMQ 每 500 h 更换（EPDM 约 850 h，铂金 VMQ 约 1,200 h），切勿超过 40% 压缩永久变形。' },
          { question: '为什么 k = 1.30 时的临界压比是 0.546？', answer: '等熵公式 [2/(k+1)]^(k/(k-1)) 在 k = 1.30 时等于 0.546；15 PSI 压比 0.495 低于此值即触发 ~475 m/s 声速流。' },
          { question: '余压降到多少才能解锁开门？', answer: 'NSF/ANSI 4 与 UL 197 要求低于 0.05 PSI（0.34 kPa）方可解锁。' },
          { question: '硅胶与 EPDM 哪种更耐蒸汽？', answer: '耐蒸汽 EPDM 和铂金硅胶抗水解更强，但 EPDM 不耐油脂腐蚀。' },
          { question: '食品级密封垫遵守哪项 FDA 法规？', answer: 'FDA 21 CFR § 177.2600 规定了重复食品接触橡胶制品的材料与溶出限值。' }
        ],
        tools: [
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: '压力蒸柜密封垫模拟器', desc: '模拟 Shore A 硬化、门推力与声速射流。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '压力锅安全模拟器', desc: '对比商用与家用门盖联锁。' },
          { slug: 'instant-pot-pressure-release-checker', name: '电压力锅泄压检查器', desc: '核验 UL 1026 液位线与泄压。' }
        ]
      },
      g2: {
        slug: 'ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide',
        title: 'Ambiano 电压力锅召回（CPSC #26-007）：ALDI 型号 93550/96775/98527 全额退款指南',
        excerpt: 'CPSC 召回 #26-007（2025年10月9日）涵盖约 46,660 台 ALDI 销售的 Ambiano 6/8 夸脱电压力锅（93550/KY-318B、96775/KY-318A、98527/6L-PC）：8 起严重烫伤与退款步骤。',
        intro: '2025 年 10 月 9 日，美国 CPSC 与 Tempo International (USA) Inc. 联合召回约 46,660 台在 ALDI 销售的 Ambiano 6 夸脱与 8 夸脱电压力锅（含内胆）。该批锅盖可在蒸汽压力尚未完全释放时被打开，喷出滚烫食物与蒸汽。',
        sections: [
          { title: '1. 涉事型号与销售时间', type: 'regulation', boxText: 'CPSC #26-007（2025-10-09）· 93550 (KY-318B)、96775 (KY-318A)、98527 (6L-PC) · ALDI 2016年1月–2019年12月（~$40）。', content: '查看机身正面 Ambiano 标识，并核对底部永久铭牌上的型号与日期代码。' },
          { title: '2. 烫伤隐患与报告事故数', type: 'warning', boxText: '共收到 11 起带压喷出报告，其中 8 起造成严重烫伤。', content: '余压未清即开盖会导致沸水与蒸汽瞬间喷向面部和手臂，造成严重热伤。' },
          { title: '3. 立即停止使用', type: 'action', boxText: '拔掉电源并停用，切勿转售或捐赠。', content: '即便过去几年看似正常，浮子阀积垢与密封圈老化也会随时诱发带压开盖事故。' },
          { title: '4. 两种全额退款渠道', type: 'regulation', boxText: '途径A：完整退回任意 ALDI 门店 · 途径B：剪断电源线并拍铭牌发至 serviceusa@tempo.org。', content: '可直接退至任意 ALDI 零售门店，或向 serviceusa@tempo.org 发送两张照片：断电剪线机身照及清晰底部铭牌日期照。' },
          { title: '5. 与其他电压力锅预警的对比', type: 'data', boxText: 'Ambiano #26-007 提供全额退款；Tristar Y6D-36 #27-030 与 Gourmia GPC625 #26-280 无厂商补救。', content: '相比需直接报废的警告型号，#26-007 拥有明确的官方退款路径。' },
          { title: '6. 安全替换选购清单（UL 1026）', type: 'action', boxText: '优先选择 UL 1026 认证、金属浮子可视且远程按键泄压的新款机型。', content: '直观可见的金属浮子锁和远离排气口的按键能显著降低日常烫伤风险。' }
        ],
        conclusion: '若家中 ALDI Ambiano 电压力锅为 93550、96775 或 98527，请立即停用并通过 ALDI 门店或 serviceusa@tempo.org 办理全额退款。',
        faqs: [
          { question: 'CPSC 官方召回编号是多少？', answer: 'CPSC #26-007（2025 年 10 月 9 日发布），涉及约 46,660 台。' },
          { question: 'Ambiano 哪些型号在召回范围内？', answer: '93550（KY-318B）、96775（KY-318A）、98527（6L-PC）的 6/8 夸脱整机及内胆。' },
          { question: '有多少起烫伤报告？', answer: '共 11 起喷溅事故报告，包括 8 起严重烫伤。' },
          { question: 'Ambiano 召回如何申请全额退款？', answer: '将完整机器退回任意 ALDI 门店，或发剪线及铭牌照片至 serviceusa@tempo.org。' },
          { question: '能否只用煎炒模式不加压？', answer: '不能。请立即彻底停用并按官方指引申请全额退款。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '查询 CPSC、FDA 与 RASFF 警报。' },
          { slug: 'instant-pot-pressure-release-checker', name: '电压力锅泄压检查器', desc: '确认 UL 1026 液位线与安全泄压。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '压力锅安全模拟器', desc: '评估余压与门锁失效。' }
        ]
      },
      g3: {
        slug: 'brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide',
        title: '欧盟 RASFF 2026年12月警报：火盆烤架 Fe/Mn/As（#2026.10716）、BPA 绑绳（#2026.10313）与生锈刀具（#2026.10719）',
        excerpt: '2026 年底三项 RASFF 食品接触警报汇总：法国严肃通报火盆烤架铁/锰/砷迁移（#2026.10716）、聚酯绑绳检出 BPA（#2026.10313，EU 2024/3190）及克罗地亚拒收生锈刀具（#2026.10719）。',
        intro: '2026 年 11 月底至 12 月初，欧盟食品和饲料快速预警系统（RASFF）连续通报三起食品接触材料事件：火盆烤架重金属迁移、聚酯绑绳双酚 A（BPA）检出，以及锈蚀厨房刀具被边境拒收。',
        sections: [
          { title: '1. RASFF #2026.10716 — 火盆支架与烤架铁/锰/砷迁移', type: 'warning', boxText: '2026年12月2日（法国）· 来源：中国 · 严重风险警报（Fe、Mn、As）。', content: '法国检测出中国产火盆支架及抬高烤架存在铁、锰与砷迁移风险。明火高温接触会加速有害元素进入油脂与酸性腌料。' },
          { title: '2. EDQM 金属释放限值（CM/Res(2020)9 对比 2013 版）', type: 'regulation', boxText: '铁 40 mg/kg · 锰 0.55 mg/kg（原 1.8 mg/kg）· 砷 0.002 mg/kg（2 µg/kg）。', content: '依据 2024 年 EDQM 第 2 版指南（CM/Res(2020)9），锰限值收紧至 0.55 mg/kg，致癌杂质砷严控于 0.002 mg/kg。' },
          { title: '3. RASFF #2026.10313 — 食品级聚酯绑绳检出 BPA', type: 'warning', boxText: '2026年11月19日（法国 DGCCRF）· 来源：中国 · 企业自检 · 市场撤回与消费者召回。', content: '企业自检检出聚酯绑绳含双酚 A（BPA），法国 DGCCRF 随后启动市场撤回并向消费者发布召回。' },
          { title: '4. 欧盟 (EU) 2024/3190 BPA 禁令时间表', type: 'regulation', boxText: '2025年1月20日生效 · 一次性过渡期至 2026年7月20日 · 重复使用至 2027/2029。', content: '(EU) 2024/3190 废除了旧版 EU 10/2011 迁移限值，禁止新建食品接触塑料、涂层、粘合剂、橡胶与硅胶使用 BPA。' },
          { title: '5. RASFF #2026.10719 — 生锈刀具边境拒收', type: 'data', boxText: '2026年12月2日（克罗地亚）· 中国产经土耳其发运 · 边境扣留拒收。', content: '克罗地亚依据 (EC) No 1935/2004 第 3 条将锈蚀刀具拦停在口岸，防止铁锈颗粒污染食材。' },
          { title: '6. 安全厨房替代方案', type: 'action', boxText: '认证 304/316L 不锈钢烤网 · 100% 原色棉质绑绳 · 手洗擦干不锈钢刀。', content: '避免购买无认证廉价烤架，捆扎烤肉选用纯棉无聚酯厨房绳，并立即淘汰严重锈蚀刀具。' }
        ],
        conclusion: '选购经认证的 304/316L 不锈钢、纯棉未漂白绑绳与无锈蚀刀具，是避免高温金属与 BPA 迁移的实用防线。',
        faqs: [
          { question: 'RASFF #2026.10716 检出了什么？', answer: '2026 年 12 月 2 日法国通报中国产火盆支架与烤架存在铁、锰、砷迁移，属严重风险警报。' },
          { question: 'EDQM 对铁、锰、砷的现行限值是多少？', answer: '2024 年第 2 版指南（CM/Res(2020)9）为铁 40、锰 0.55（较 2013 年 1.8 大幅收紧）、砷 0.002 mg/kg。' },
          { question: 'RASFF #2026.10313 因何触发？', answer: '2026 年 11 月 19 日法国 DGCCRF 接获企业自检报告，确认聚酯绑绳含 BPA 并实施撤回与召回。' },
          { question: 'EU 2024/3190 一次性制品过渡期何时结束？', answer: '2025 年 1 月 20 日生效后 18 个月，即 2026 年 7 月 20 日截止。' },
          { question: '克罗地亚为何拒收 #2026.10719 刀具？', answer: '因刀具明显生锈，违反欧盟食品接触框架法规 (EC) 1935/2004 第 3 条。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '追踪 CPSC、FDA 与 RASFF 警报。' },
          { slug: 'outdoor-grill-bbq-safety-checker', name: '户外烧烤安全检查器', desc: '检查烤网、刷具与炭火安全。' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: '不锈钢金属析出模拟器', desc: '对比 304、316 与合金风险。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-pressure-steamer-gasket-asme-osha-safety-guide',
        title: '業務用圧力スチーマーのパッキン破断防止：ASME 第VIII巻・音速ジェット・OSHA 1910.212 ガイド',
        excerpt: '5–15 PSI 業務用スチーマーの VMQ/EPDM パッキン加水分解破断を防止。サン・ヴナン臨界流（k = 1.30、0.546）、8,640–9,375 lbf 扉推力、FDA 21 CFR § 177.2600、NSF/ANSI 4、OSHA 29 CFR 1910.212。',
        intro: '業務用コンパートメント圧力スチーマーは 5–15 PSI（108°C–121.1°C）で稼働し、24×24インチ扉に最大 8,640 lbf（38.43 kN）の推力がかかります。パッキンの加水分解やインターロック無効化が起きると音速（約475 m/s）の蒸気が噴出し、一瞬で第3度熱傷を招きます。',
        sections: [
          { title: '1. ASME BPVC 第VIII巻と扉推力力学', type: 'regulation', boxText: '576 in² 扉 @ 15 PSI = 8,640 lbf（38.43 kN）；Vulcan 24PF = 9,375 lbf（41.7 kN）。', content: '5 PSI 超の容器は ASME BPVC Section VIII Div. 1 に準拠し、年次点検付きの安全弁と4:1以上の安全率を備える必要があります。' },
          { title: '2. サン・ヴナン臨界チョーク流れ（k = 1.30、0.546）', type: 'science', boxText: '15 PSI（204.8 kPa）対101.3 kPa の比 0.495 < 0.546 → マッハ 1.0（約475 m/s）。', content: 'k = 1.30 の臨界圧力比は 0.546 です。15 PSI 運転中の隙間破断では音速噴射となり、70°C 超の危険域が 2.5–4.8 m に及びます。' },
          { title: '3. 凝縮潜熱と 0.12–0.50 秒の全層熱傷', type: 'warning', boxText: '凝縮潜熱 2,257 kJ/kg（100°C、121.1°Cで約2,200 kJ/kg）。', content: '皮膚表面で瞬時に相変化して熱を放出します。トラップ閉塞で最大22 Lの熱湯が溜まっている場合は致死的な熱湯噴出となります。' },
          { title: '4. シロキサン加水分解と FDA 21 CFR § 177.2600', type: 'science', boxText: 'VMQ シリコンは 600–1,200 時間で 75–85 Shore A へ硬化し歪みが 40% 超に。', content: '反復使用の食品用パッキンは FDA 21 CFR § 177.2600 に適合する必要があります。白金 VMQ や耐蒸気 EPDM が高耐久です。' },
          { title: '5. NSF/ANSI 4・UL 197・OSHA 29 CFR 1910.212 連動', type: 'regulation', boxText: '0.05 PSI（0.34 kPa）未満になるまでロック解除不可。短絡改造は厳禁。', content: 'OSHA 29 CFR 1910.212 は安全装置のバイパスを禁止しており、不具合時は直ちに LOTO を実施します。' },
          { title: '6. 日次・週次・500時間点検リスト', type: 'action', boxText: '毎日ドレン清掃 · 毎週硬度/ヒンジ点検 · 500–850h 交換 · 年次安全弁試験。', content: 'ヒンジ垂れは0.3 mm未満に修正し、排気後最低15秒待機してからラッチを操作してください。' }
        ],
        conclusion: '定期的な500–850時間交換、ドレン清掃、無改造のインターロック維持が、音速蒸気ジェット事故を防ぐ最短ルートです。',
        faqs: [
          { question: 'パッキンはどの頻度で交換すべきですか？', answer: '毎週硬化を点検し、過酸化物VMQは500時間（EPDMは850時間、白金VMQは1,200時間）ごと、歪み40%未満で交換してください。' },
          { question: 'なぜ k = 1.30 の臨界比が 0.546 なのですか？', answer: '等エントロピー式 [2/(k+1)]^(k/(k-1)) が0.546となり、15 PSI（0.495）では約475 m/sでチョークします。' },
          { question: 'ドアが開けられる残圧基準は？', answer: 'NSF/ANSI 4 と UL 197 は 0.05 PSI（0.34 kPa）未満までのロックを義務付けています。' },
          { question: 'シリコンとEPDMの耐蒸気性は？', answer: '耐蒸気EPDMと白金VMQが優れますが、EPDMは油脂への耐性が低めです。' },
          { question: 'ゴムパッキンに関わるFDA規格は？', answer: 'FDA 21 CFR § 177.2600 が反復接触用ゴムの配合・溶出基準を定めています。' }
        ],
        tools: [
          { slug: 'commercial-pressure-steamer-gasket-modeler', name: '圧力スチーマー パッキンモデラー', desc: '硬化・推力・音速ジェットを解析。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '圧力鍋安全シミュレーター', desc: '家庭用・業務用のロックを比較。' },
          { slug: 'instant-pot-pressure-release-checker', name: '電気圧力鍋減圧チェッカー', desc: 'UL 1026規定線と減圧手順。' }
        ]
      },
      g2: {
        slug: 'ambiano-electric-pressure-cooker-cpsc-recall-26-007-safety-guide',
        title: 'Ambiano 電気圧力鍋リコール（CPSC #26-007）：ALDI 型式 93550・96775・98527 返金案内',
        excerpt: '2025年10月9日発出 CPSC リコール #26-007（約46,660台、ALDI販売 93550/KY-318B・96775/KY-318A・98527/6L-PC）。重度熱傷8件と全額返金手順。',
        intro: '2025年10月9日、米国 CPSC と Tempo International (USA) Inc. は ALDI で販売された Ambiano 6クォート・8クォート電気圧力鍋（約46,660台、内鍋含む）のリコール #26-007 を発表しました。十分な減圧前に蓋を開けられ、高温の内容物が噴き出す恐れがあります。',
        sections: [
          { title: '1. 対象型式と販売期間', type: 'regulation', boxText: 'CPSC #26-007（2025-10-09）· 93550 (KY-318B)、96775 (KY-318A)、98527 (6L-PC) · ALDI 2016年1月–2019年12月（約$40）。', content: '前面の Ambiano ロゴと底面ラベルの型式・日付コードを確認してください。' },
          { title: '2. 熱傷リスクと報告件数', type: 'warning', boxText: '噴出インシデント11件、うち重度熱傷8件が報告。', content: '残圧下で蓋が開くと熱湯と蒸気が顔面・腕へ噴き付け、重度の熱傷を負います。' },
          { title: '3. 直ちに使用を中止', type: 'action', boxText: 'コンセントを抜き使用停止。譲渡・転売は避けてください。', content: '長年問題なく使えていても、弁の固着やパッキン劣化により突然故障する恐れがあります。' },
          { title: '4. 全額返金の手続き（2通り）', type: 'regulation', boxText: '方法A：ALDI店頭へ本体持込 · 方法B：切断コードとラベル写真を serviceusa@tempo.org へ送付。', content: '最寄りの ALDI へそのまま持ち込むか、プラグを抜いて切断したコードと底面ラベルの2枚の写真を serviceusa@tempo.org に送付してください。' },
          { title: '5. 他の圧力鍋アラートとの違い', type: 'data', boxText: 'Ambiano #26-007 は返金対応あり。Tristar Y6D-36 #27-030 や Gourmia GPC625 #26-280 は無償救済なし。', content: '救済措置のない廃棄勧告とは異なり、#26-007 は公式の全額返金を受けられます。' },
          { title: '6. 安全な代替機の基準（UL 1026）', type: 'action', boxText: 'UL 1026 適合・視認しやすい金属フロートピン・遠隔リリーススイッチを選択。', content: '減圧確認が容易で排気口から手を離して操作できる設計を選びましょう。' }
        ],
        conclusion: 'ALDI で購入した Ambiano 93550・96775・98527 をお持ちの方は直ちに使用をやめ、ALDI 店頭または serviceusa@tempo.org で全額返金を申請してください。',
        faqs: [
          { question: '公式 CPSC リコール番号は？', answer: 'CPSC #26-007（2025年10月9日発出、約46,660台対象）です。' },
          { question: '対象型式はどれですか？', answer: '93550（KY-318B）、96775（KY-318A）、98527（6L-PC）の6qt/8qt本体および内鍋です。' },
          { question: '熱傷は何件報告されていますか？', answer: '11件の噴出事故のうち8件が重度熱傷です。' },
          { question: 'Ambiano リコールの返金方法は？', answer: 'ALDI 店舗へ持ち込むか、コード切断とラベルの写真を serviceusa@tempo.org へ送信します。' },
          { question: '加圧しない炒めモードなら使えますか？', answer: 'いいえ。完全に停止し返金手続きを行ってください。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA・RASFFを追跡。' },
          { slug: 'instant-pot-pressure-release-checker', name: '電気圧力鍋減圧チェッカー', desc: 'UL 1026規定線と減圧手順。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '圧力鍋安全シミュレーター', desc: '残圧とロック故障を評価。' }
        ]
      },
      g3: {
        slug: 'brazier-grill-arsenic-manganese-rasff-2026-10716-bpa-twine-guide',
        title: 'EU RASFF 2026年12月アラート：火鉢グリル Fe/Mn/As（#2026.10716）・BPA紐（#2026.10313）・錆包丁（#2026.10719）',
        excerpt: '2026年末のEU食品接触アラート3件：仏の火鉢グリル鉄/マンガン/ヒ素（#2026.10716）、ポリエステル紐のBPA回収（#2026.10313、EU 2024/3190）、クロアチアの錆包丁輸入拒否（#2026.10719）。',
        intro: '2026年11月下旬〜12月上旬、EU迅速警報システム（RASFF）は食品接触材に関する3件の重要案件を通報しました。火鉢グリルの金属溶出、ポリエステル紐のBPA検出、錆びた包丁の水際拒否です。',
        sections: [
          { title: '1. RASFF #2026.10716 — 火鉢スタンド・グリルの鉄・マンガン・ヒ素', type: 'warning', boxText: '2026年12月2日（フランス）· 原産：中国 · 重大リスク警告（Fe, Mn, As）。', content: '中国製火鉢用スタンドおよび高架グリルで鉄・マンガン・ヒ素の移行が検出され、直火調理での溶出懸念から重大警告が発出されました。' },
          { title: '2. EDQM 金属溶出上限（CM/Res(2020)9 vs 2013）', type: 'regulation', boxText: 'Fe: 40 mg/kg · Mn: 0.55 mg/kg（旧1.8 mg/kg）· As: 0.002 mg/kg（2 µg/kg）。', content: '2024年 EDQM 第2版（CM/Res(2020)9）でマンガンは1.8から0.55 mg/kgへ強化され、ヒ素は0.002 mg/kgと厳格に管理されます。' },
          { title: '3. RASFF #2026.10313 — 食品用ポリエステル紐の BPA', type: 'warning', boxText: '2026年11月19日（仏DGCCRF）· 原産：中国 · 事業者自主検査 · 市場撤去・回収。', content: '事業者の自主検査でBPAが検出され、フランスDGCCRFは市場撤去と消費者リコールを実施しました。' },
          { title: '4. 規則 (EU) 2024/3190 の BPA 禁止と経過措置', type: 'regulation', boxText: '2025年1月20日発効 · 単回使用期限 2026年7月20日 · 反復使用 2027/2029年。', content: '(EU) 2024/3190 は旧 (EU) 10/2011 の上限を廃止し、新規食品接触プラスチック・塗膜・接着剤・ゴム・シリコンへのBPA使用を禁止しています。' },
          { title: '5. RASFF #2026.10719 — 錆びた包丁の国境拒否', type: 'data', boxText: '2026年12月2日（クロアチア）· 中国産/トルコ経由 · 輸入拒否。', content: 'クロアチアは規則 (EC) No 1935/2004 第3条違反（劣化による汚染懸念）として錆びた包丁を水際で差し止めました。' },
          { title: '6. 安全なキッチン代替選択', type: 'action', boxText: '認証304/316Lステンレス網 · 無漂白綿100%たこ糸 · 手洗い乾燥のステンレス包丁。', content: '未認証の格安グリル網を避け、肉縛りには天然綿糸を使用し、腐食した刃物は速やかに交換しましょう。' }
        ],
        conclusion: '直火や油脂に触れる器具ほど、認証304/316Lステンレス、天然綿糸、無腐食ブレードの選定が確実なリスク低減につながります。',
        faqs: [
          { question: 'RASFF #2026.10716 の内容は？', answer: '2026年12月2日にフランスが中国製火鉢スタンド・グリルの鉄、マンガン、ヒ素の溶出を重大リスクとして通報しました。' },
          { question: 'EDQM の Fe/Mn/As 上限値は？', answer: '2024年第2版（CM/Res(2020)9）では鉄40、マンガン0.55（旧1.8）、ヒ素0.002 mg/kgです。' },
          { question: 'RASFF #2026.10313 の原因は？', answer: '2026年11月19日にフランスDGCCRFが自主検査でポリエステル紐のBPAを確認し、撤去・回収へ移行しました。' },
          { question: 'EU 2024/3190 の単回使用経過措置はいつ終了しましたか？', answer: '発効（2025年1月20日）から18か月後の2026年7月20日に終了しました。' },
          { question: 'なぜ #2026.10719 の包丁は拒否されたのですか？', answer: '錆による劣化が規則 (EC) 1935/2004 第3条に違反するためです。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA・RASFFを追跡。' },
          { slug: 'outdoor-grill-bbq-safety-checker', name: 'BBQ・グリル安全チェッカー', desc: '網やブラシの安全を確認。' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'ステンレス溶出モデラー', desc: '304・316等の溶出リスクを比較。' }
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
    console.log(`ℹ️ ${file}: already at ${arr.length} guides (Wave 134 present)`);
    continue;
  }
  arr.push(...additions);
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${file}: added ${additions.length} guides (total: ${arr.length})`);
}
