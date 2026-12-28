#!/usr/bin/env node
/**
 * Wave 138: Publish 3 authoritative safety guides across 5 languages (206 -> 209 / 1,045 localized articles)
 * 1. commercial-cold-plasma-ozone-no2-fda-osha-safety-guide
 * 2. eu-rasff-2026-10791-dinner-plate-lead-migration-guide
 * 3. quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide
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
        slug: 'commercial-cold-plasma-ozone-no2-fda-osha-safety-guide',
        title: 'Commercial Cold Plasma Safety Guide: FDA 21 CFR 173.368, OSHA Ozone, NIOSH NO2 & EU 2015/2283',
        excerpt: 'Verified engineering and regulatory guide for in-package atmospheric cold plasma (ACP / DBD): corrects FDA 21 CFR 173.368 status (secondary direct food additive, not GRAS), OSHA 0.1 ppm TWA ozone, NIOSH 1.0 ppm STEL NO2, barrier film breakdown, and Regulation (EU) 2015/2283 Novel Food rules.',
        intro: 'In-package atmospheric cold plasma (ACP / DBD) sterilizes fresh produce, poultry fillets, and ready-to-eat deli meats inside sealed trays without thermal cooking. Yet widespread technical summaries misquote U.S. ozone status, conflate OSHA TWA limits with ceiling values, or cite unrelated EFSA docket numbers. This guide consolidates verified U.S. and European standards.',
        sections: [
          { title: '1. FDA 21 CFR 173.368 vs. 21 CFR 170.39 — Correct Classification', type: 'regulation', boxText: 'Ozone (21 CFR 173.368) = secondary direct food additive (GMP) · Indirect contact migration (21 CFR 170.39) = ≤ 0.5 ppb dietary threshold.', content: 'Although industry groups submitted an earlier GRAS self-determination in 1997, the U.S. FDA formally codified ozone in 2001 under 21 CFR 173.368 as a secondary direct food additive for antimicrobial food treatment under Good Manufacturing Practice. Indirect packaging modifications caused by plasma etching fall under food-contact compliance (21 CFR 170.39 / FCN pathways), not blanket approval.' },
          { title: '2. OSHA 29 CFR 1910.1000 Table Z-1, NIOSH & ACGIH Air Limits', type: 'warning', boxText: 'Ozone: OSHA 0.1 ppm (0.2 mg/m³) 8-hr TWA · NO2: OSHA 5.0 ppm Ceiling · NIOSH 1.0 ppm STEL · ACGIH 0.2 ppm TLV-TWA.', content: 'Legacy datasheets frequently mislabel ozone 0.1 ppm as a "ceiling." Under OSHA Table Z-1, 0.1 ppm (0.2 mg/m³) is an 8-hour time-weighted average (TWA). For nitrogen dioxide (NO2), OSHA enforces a 5.0 ppm (9 mg/m³) ceiling, whereas NIOSH recommends a far stricter 1.0 ppm (1.8 mg/m³) short-term exposure limit (STEL) and ACGIH sets a 0.2 ppm TLV-TWA.' },
          { title: '3. EU Status: Regulation (EU) 2015/2283 (No Blanket EFSA Cold Plasma Opinion)', type: 'regulation', boxText: 'EFSA has NOT issued a standalone blanket safety authorization for in-package cold plasma food processing.', content: 'Beware recycled citations such as EFSA Journal 2023;21(4):7958—that opinion actually evaluates a disodium 5′-inosinate feed additive, not cold plasma. Under Regulation (EU) 2015/2283 (Novel Foods), production processes not widely used for food before May 15, 1997 require pre-market evaluation if RONS residues, dietary nitrate/nitrite, or oxidation byproducts alter safety.' },
          { title: '4. RONS Lethality vs. TBARS Lipid Peroxidation Trade-Off', type: 'science', boxText: 'Fresh meat limit: < 1.0 mg MDA/kg · RTE deli limit: < 1.5 mg MDA/kg · Switch high-fat foods to 90% N2 / 10% O2 MAP.', content: 'High-oxygen MAP blends (65% O2) yield intense ozone (> 1,400 ppm) ideal for leafy greens, achieving 4.5–5.0 log pathogen reduction. On fatty chicken skin, cured meats, or tree nuts, excess O3 triggers polyunsaturated lipid autoxidation into rancid malondialdehyde (MDA) and hexanal; switching to nitrogen-enriched MAP shifts inactivation toward reactive nitrogen species (RNS).' },
          { title: '5. Dielectric Film Breakdown & Pinhole Containment', type: 'warning', boxText: 'Thin LDPE (30 µm, 65 kV/mm) fails well below commercial 70–90 kV DBD fields; use ≥ 75 µm PET/LDPE or ≥ 110 µm OPP/EVOH/PE.', content: 'In sealed-tray DBD lines, the flexible lid acts as a dielectric layer. When applied voltage surpasses the film breakdown strength, 10–50 µm micro-arcs burn pinholes through the seal, releasing headspace ozone and NOx into worker breathing zones and inviting mold re-contamination.' },
          { title: '6. Four-Point Commercial Line Verification Checklist', type: 'action', boxText: 'Dual gas sensors (O3/NO2) · Catalytic ozone destruct · Hermetic leak testing · Validated 9 CFR 430 log-reduction log.', content: 'Equip every continuous DBD skid with catalytic exhaust destruction, interlock-linked ambient O3 and NO2 monitors calibrated to NIOSH 1.0 ppm STEL, routine vacuum/dye seal-integrity audits, and validated HACCP records demonstrating ≥ 1–5 log Listeria control for RTE meats under USDA-FSIS 9 CFR 430.' }
        ],
        conclusion: 'Safe commercial cold-plasma operation depends on exact regulatory literacy—21 CFR 173.368 secondary additive rules, OSHA/NIOSH ambient limits, Regulation (EU) 2015/2283 screening—paired with ≥ 75 µm dielectric barrier films and nitrogen-rich MAP for high-fat foods.',
        faqs: [
          { question: 'Is ozone regulated as GRAS or as a secondary direct food additive by the FDA?', answer: 'Under FDA 21 CFR 173.368 (final rule, 2001), ozone is formally codified as a secondary direct food additive permitted as an antimicrobial agent under Good Manufacturing Practice.' },
          { question: 'What is the OSHA 29 CFR 1910.1000 Table Z-1 limit for ozone?', answer: 'The OSHA PEL for ozone is 0.1 ppm (0.2 mg/m³) measured as an 8-hour time-weighted average (TWA), not a ceiling value.' },
          { question: 'How do OSHA, NIOSH, and ACGIH limits compare for nitrogen dioxide (NO2)?', answer: 'OSHA sets a 5.0 ppm (9 mg/m³) ceiling, NIOSH recommends a 1.0 ppm (1.8 mg/m³) STEL, and ACGIH lists a 0.2 ppm TLV-TWA.' },
          { question: 'Does EFSA have a blanket approval opinion for in-package cold plasma?', answer: 'No. Processes not widely used before May 15, 1997 fall under Regulation (EU) 2015/2283 (Novel Foods) screening whenever chemical composition or safety is significantly affected.' },
          { question: 'Which packaging film resists pinholing under commercial high-voltage DBD?', answer: 'High-dielectric co-extruded laminates such as ≥ 75 µm PET/LDPE (180 kV/mm) or ≥ 110 µm OPP/EVOH/PE (220 kV/mm) prevent dielectric arc punctures.' }
        ],
        tools: [
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Cold-Plasma Decontamination Modeler', desc: 'Model O3/NOx, TBARS & pinhole breakdown.' },
          { slug: 'gas-stove-benzene-no2-calculator', name: 'NO2 & Benzene Calculator', desc: 'Compare indoor NO2 vs. NIOSH / EPA limits.' },
          { slug: 'food-contact-migration-predictor', name: 'Migration Predictor', desc: 'Check polymer contact migration limits.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10791-dinner-plate-lead-migration-guide',
        title: 'EU RASFF #2026.10791 Ceramic Dinner Plate Lead Alert (3.44 vs 0.8 mg/dm²): Full Safety Guide',
        excerpt: 'Official breakdown of EU RASFF notification #2026.10791 (Dec 4, 2026, Poland / origin China): ceramic dinner plates leaching 3.44 mg/dm² lead—4.3× the 0.8 mg/dm² EU Directive 84/500/EEC flatware limit—distributed across 5 European markets, plus FDA CPG 7117.07 comparison.',
        intro: 'On December 4, 2026, Poland notified the European Rapid Alert System for Food and Feed (RASFF #2026.10791) after official market testing detected lead migrating from the interior surface of imported ceramic dinner plates at 3.44 mg/dm²—more than 4.3 times the legal EU limit of 0.8 mg/dm².',
        sections: [
          { title: '1. Exact EU RASFF #2026.10791 Alert Facts (Dec 4, 2026)', type: 'warning', boxText: 'Poland (notifying) · Origin: China · Lead: 3.44 mg/dm² vs. 0.8 mg/dm² max (4.3× limit) · 5 EU markets affected.', content: 'The high-risk alert covered glazed ceramic dinner plates originating from China found already distributed to consumers across Poland, Czechia, Estonia, Lithuania, and Slovakia. Authorities enacted sales bans, market withdrawals, and consumer recalls.' },
          { title: '2. EU Directive 84/500/EEC & 2005/31/EC Legal Limits', type: 'regulation', boxText: 'Flatware (≤ 25 mm depth): Pb ≤ 0.8 mg/dm², Cd ≤ 0.07 mg/dm² · Hollowware: Pb ≤ 4.0 mg/L · Vessels > 3 L: Pb ≤ 1.5 mg/L.', content: 'Under Council Directive 84/500/EEC (tested in 4% acetic acid at 22°C for 24 hours), flatware plates cannot exceed 0.8 mg/dm² lead. Amending Directive 2005/31/EC requires manufacturers and importers to issue a written Declaration of Compliance (DoC) supported by accredited analytical testing.' },
          { title: '3. EU Surface Limit vs. U.S. FDA CPG Sec. 7117.07 (Flatware)', type: 'data', boxText: 'FDA CPG 7117.07 (545.450): Flatware average of 6 units ≤ 3.0 µg/mL (ppm) · Small hollowware 2.0 · Cups/mugs 0.5 µg/mL.', content: 'Notice that Europe measures flatware by surface area (mg/dm²) whereas the U.S. FDA evaluates extract concentration (µg/mL or ppm using ASTM C738 / AOAC 973.32). Under both frameworks, decorative lead-bearing glazes fired below proper vitrification temperatures leach heavily into tomato sauces, vinegar dressings, citrus, and hot dishes.' },
          { title: '4. Why Interior Lead Glazes Fail in Home Kitchens', type: 'science', boxText: 'Acidic foods (pH 2.5–4.5) and microwaved liquids dissolve lead oxide fluxes rapidly from crazed or low-fire glazes.', content: 'Lead oxide lowers kiln firing temperatures and imparts high gloss and bright pigments. If glaze is under-fired, chipped, etched by harsh dishwasher detergents, or patterned across the food-contact interior, acid extraction releases soluble Pb²⁺ ions directly into meals—with no safe blood lead threshold for children or pregnant adults.' },
          { title: '5. Warning Signs to Quarantine Suspect Ceramic Plates', type: 'action', boxText: 'Bright painted interior rims · Fine craze cracks · Chalky detergent haze · Missing DoC or Prop 65/food-safe marks.', content: 'Do not serve hot, sour, or fatty foods on decorative, antique, souvenir, or unbranded glazed plates showing spiderweb glazing cracks, metallic luster trims on the eating surface, or worn pigment decals.' },
          { title: '6. Safe Everyday Tableware Replacement Checklist', type: 'action', boxText: 'Tempered opal/soda-lime glass · Certified lead-free porcelain · 304 stainless steel · Demand ISO/EN DoC reports.', content: 'Verify written Directive 2005/31/EC Declarations of Compliance or FDA/Proposition 65 testing for commercial purchases. At home, undecorated white vitrified porcelain, borosilicate/tempered glass, and 304 stainless plates eliminate interior pigment leaching altogether.' }
        ],
        conclusion: 'EU RASFF #2026.10791 (3.44 mg/dm² lead—4.3× over the 0.8 mg/dm² EU limit across five countries) confirms why consumers and importers must verify accredited glaze testing rather than trusting glossy interior finishes.',
        faqs: [
          { question: 'What lead migration level triggered EU RASFF #2026.10791?', answer: 'Official laboratory testing detected 3.44 mg/dm² of lead migrating from the interior of the ceramic dinner plate, which is 4.3 times the 0.8 mg/dm² legal EU maximum.' },
          { question: 'Which countries received plates covered by RASFF #2026.10791?', answer: 'Notified by Poland on December 4, 2026 (origin China), with distribution to Poland, Czechia, Estonia, Lithuania, and Slovakia.' },
          { question: 'What are the ceramic lead limits under EU Directive 84/500/EEC?', answer: 'Category 1 flatware (≤ 25 mm depth): 0.8 mg/dm²; Category 2 hollowware: 4.0 mg/L; Category 3 cookware/storage > 3 L: 1.5 mg/L (4% acetic acid, 22°C, 24h).' },
          { question: 'What is the U.S. FDA flatware lead limit under CPG Sec. 7117.07?', answer: 'An average of 3.0 µg/mL (ppm) across six units for flatware (≤ 25 mm depth), with stricter limits of 2.0 (small hollowware), 1.0 (large hollowware), and 0.5 µg/mL (cups, mugs, pitchers).' },
          { question: 'Why should cracked or glossy painted plates be kept away from acidic food?', answer: 'Acidic foods such as tomato sauce, vinegar, and citrus leach lead oxide out of low-fired or crazed interior glazes directly into food.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Monitor EU RASFF, CPSC & FDA alerts.' },
          { slug: 'food-contact-migration-predictor', name: 'Food-Contact Migration Predictor', desc: 'Estimate acidic & heat extraction risk.' },
          { slug: 'toxic-leaching-scorecard', name: 'Kitchen Toxin Scorecard', desc: 'Audit household cookware & tableware risks.' }
        ]
      },
      g3: {
        slug: 'quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide',
        title: 'Quince Electric Salt & Pepper Mills Recall (CPSC #27-121): Refund, Photo Proof & Fire Safety Guide',
        excerpt: 'Official CPSC Recall #27-121 (Dec 10, 2026) lookup for ~9,235 Quince electric stainless-steel salt and pepper mills sold exclusively on Quince.com (Jan 2025 – Oct 2026): 18 overheating reports, burn/fire hazard, and full refund instructions.',
        intro: 'On December 10, 2026, the U.S. Consumer Product Safety Commission (CPSC) and Quince announced Recall #27-121 covering approximately 9,235 electric stainless-steel salt and pepper mills. The battery-powered grinders can overheat during operation, posing serious burn and fire hazards.',
        sections: [
          { title: '1. Exact Recalled Product Identifiers', type: 'regulation', boxText: 'CPSC Recall #27-121 (Dec 10, 2026) · ~9,235 units · 8.42" tall × 2.16" diameter · AAA batteries · Clear oval window.', content: 'Recalled mills were sold individually and in sets of two. Look for stainless-steel housings with a clear oval viewing window on the front, a copper-colored grind-adjusting button on top, and either "S" or "P" printed on the top cap. "Quince" appears on the box packaging.' },
          { title: '2. Sales Dates, Price & Country of Origin', type: 'data', boxText: 'Sold exclusively at Quince.com (January 2025 – October 2026) · $35–$60 · Made in China.', content: 'No brick-and-mortar retail stores carried these units. Buyers who ordered gifts or kitchen sets directly from Quince.com between January 2025 and October 2026 should verify their order history and inspect every battery-powered mill on countertops or dining tables.' },
          { title: '3. Overheating Reports & Electrical Failure Mechanism', type: 'warning', boxText: '18 reports of overheating during use · 0 injuries reported · Serious burn & fire hazard.', content: 'When fine salt dust or oily pepper residue binds ceramic burr rotors inside compact AAA-powered mills, stalled DC motors draw sustained locked-rotor current through thin contacts and springs—heating battery compartments and stainless shells enough to scorch hands or ignite nearby packaging.' },
          { title: '4. Immediate Stop-Use & Battery Removal Steps', type: 'action', boxText: 'Stop using immediately · Remove all AAA batteries safely · Store away from flammable materials.', content: 'Do not leave batteries installed even if the mill has never felt hot. Remove AAA batteries carefully, inspect for swollen casings or melted plastic spacers, and keep units off stovetops, counters, and charging drawers until disposal.' },
          { title: '5. How to Claim Your Full Refund (Exact Photo Steps)', type: 'regulation', boxText: 'Write "RECALL" in permanent marker · Disassemble · Photo in trash → Quince.com/recalls · 888-658-8875.', content: 'Quince requires consumers to write "RECALL" on the front of each mill in permanent marker, disassemble the unit, and upload a photo of the marked, disassembled mill placed in the trash at Quince.com/recalls for a full refund to the original payment method. Support: 888-658-8875 (Mon–Fri, 9 a.m.–5 p.m. ET) or recalls@quince.com.' },
          { title: '6. Safe Mechanical Mill Alternatives', type: 'action', boxText: 'Prefer manual hardened-steel (pepper) & zirconia-ceramic (salt) burr mills with zero batteries.', content: 'Manual crank or twist grinders eliminate stall-current heating, leaking alkaline batteries, and motor burnouts entirely—offering decades of kitchen life with easy moisture-free cleaning.' }
        ],
        conclusion: 'If you bought Quince electric stainless-steel salt or pepper mills from Quince.com between January 2025 and October 2026, remove the AAA batteries immediately and claim a full refund at Quince.com/recalls or 888-658-8875.',
        faqs: [
          { question: 'What is the official CPSC recall number for Quince electric salt and pepper mills?', answer: 'It is CPSC Recall #27-121, announced December 10, 2026, covering approximately 9,235 units.' },
          { question: 'How can I identify the recalled Quince mills?', answer: 'Stainless-steel cylinders measuring ~8.42" tall × 2.16" diameter with AAA batteries, a clear oval front window, a copper-colored top grind button, and "S" or "P" printed on top.' },
          { question: 'How many overheating incidents were reported?', answer: 'Quince received 18 reports of mills overheating during use; no injuries have been reported.' },
          { question: 'Where and when were the recalled mills sold?', answer: 'Exclusively online at Quince.com from January 2025 through October 2026 for $35 to $60.' },
          { question: 'What steps are required to receive a full refund?', answer: 'Stop using the mills, write "RECALL" in permanent marker on the front, disassemble them, and upload a photo of the marked units in the trash at Quince.com/recalls (or call 888-658-8875).' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Check live CPSC, FDA & EU RASFF alerts.' },
          { slug: 'kitchen-fire-emergency-guide', name: 'Kitchen Fire Emergency Guide', desc: 'Steps for electrical overheating & small fires.' },
          { slug: 'kitchen-hazard-emergency-triage', name: 'Kitchen Hazard Triage', desc: 'Instant safety steps for damaged gadgets.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-cold-plasma-ozone-no2-fda-osha-safety-guide',
        title: 'Guía de Seguridad de Plasma Frío: FDA 21 CFR 173.368, Ozono OSHA, NO2 NIOSH y UE 2015/2283',
        excerpt: 'Guía técnica verificada sobre plasma frío en envase (ACP/DBD): aclara FDA 21 CFR 173.368 (aditivo directo secundario), ozono OSHA 0,1 ppm TWA, NO2 NIOSH 1,0 ppm STEL y Reglamento (UE) 2015/2283.',
        intro: 'El plasma frío atmosférico (ACP/DBD) descontamina vegetales, pollo y fiambres dentro de envases sellados sin calor. Esta guía corrige errores frecuentes sobre la regulación estadounidense del ozono, los límites laborales OSHA/NIOSH y el estatus europeo.',
        sections: [
          { title: '1. FDA 21 CFR 173.368 vs. 170.39', type: 'regulation', boxText: 'Ozono (21 CFR 173.368) = aditivo alimentario directo secundario (GMP) · 170.39 = migración ≤ 0,5 ppb.', content: 'En 2001 la FDA codificó el ozono como aditivo alimentario directo secundario bajo 21 CFR 173.368 (no mera etiqueta GRAS). La modificación de polímeros de envase se evalúa bajo 21 CFR 170.39.' },
          { title: '2. Límites OSHA, NIOSH y ACGIH', type: 'warning', boxText: 'Ozono: OSHA 0,1 ppm TWA (8 h) · NO2: OSHA 5,0 ppm techo · NIOSH 1,0 ppm STEL · ACGIH 0,2 ppm.', content: 'El límite OSHA de 0,1 ppm (0,2 mg/m³) para ozono es TWA de 8 h, no techo. Para NO2, NIOSH recomienda 1,0 ppm STEL frente al techo OSHA de 5,0 ppm.' },
          { title: '3. Marco UE 2015/2283 (Sin Opinión General EFSA)', type: 'regulation', boxText: 'EFSA no ha emitido una autorización global específica para plasma frío en envase.', content: 'La cita errónea EFSA Journal 2023;21(4):7958 corresponde a un aditivo de pienso (IMP), no a plasma frío. Los procesos nuevos posteriores a mayo de 1997 se rigen por el Reglamento (UE) 2015/2283.' },
          { title: '4. Letalidad RONS vs. Oxidación TBARS', type: 'science', boxText: 'Carne fresca < 1,0 mg MDA/kg · Fiambre RTE < 1,5 mg MDA/kg · Grasas: MAP 90% N2.', content: 'Las mezclas con alto O2 generan > 1.400 ppm de ozono para hojas verdes, pero rancian grasas poliinsaturadas; 90% N2 preserva el perfil sensorial.' },
          { title: '5. Perforación Dieléctrica del Film', type: 'warning', boxText: 'LDPE fino (30 µm, 65 kV/mm) se perfora · Use PET/LDPE ≥ 75 µm u OPP/EVOH/PE ≥ 110 µm.', content: 'Superar la rigidez dieléctrica del envase quema microorificios de 10–50 µm que fugan O3 y NOx hacia la línea.' },
          { title: '6. Lista de Verificación en Planta', type: 'action', boxText: 'Sensores O3/NO2 · Destructor catalítico · Prueba de estanqueidad · Registros 9 CFR 430.', content: 'Combine destrucción catalítica de ozono, interbloqueos calibrados a NIOSH 1,0 ppm STEL y control de hermeticidad en cada turno.' }
        ],
        conclusion: 'Una operación segura exige rigor normativo (21 CFR 173.368, OSHA/NIOSH, UE 2015/2283), films ≥ 75 µm y control de atmósferas ricas en nitrógeno.',
        faqs: [
          { question: '¿Cómo regula la FDA el ozono en alimentos?', answer: 'Como aditivo alimentario directo secundario bajo 21 CFR 173.368 (GMP).' },
          { question: '¿Cuál es el límite OSHA para ozono?', answer: '0,1 ppm (0,2 mg/m³) TWA de 8 horas en 29 CFR 1910.1000 Tabla Z-1.' },
          { question: '¿Qué diferencia hay entre OSHA, NIOSH y ACGIH para NO2?', answer: 'OSHA: 5,0 ppm techo; NIOSH: 1,0 ppm STEL; ACGIH: 0,2 ppm TLV-TWA.' },
          { question: '¿Existe aprobación general de EFSA para plasma frío?', answer: 'No; los procesos nuevos caen bajo el Reglamento (UE) 2015/2283 de Nuevos Alimentos.' },
          { question: '¿Qué film evita microperforaciones DBD?', answer: 'Laminados PET/LDPE ≥ 75 µm (180 kV/mm) u OPP/EVOH/PE ≥ 110 µm (220 kV/mm).' }
        ],
        tools: [
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Simulador Plasma Frío', desc: 'Modele O3/NOx, TBARS y perforación.' },
          { slug: 'gas-stove-benzene-no2-calculator', name: 'Calculadora NO2', desc: 'Compare NO2 frente a NIOSH/EPA.' },
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migración', desc: 'Evalúe migración en envases.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10791-dinner-plate-lead-migration-guide',
        title: 'Alerta UE RASFF #2026.10791: Plomo en Platos Cerámicos (3,44 vs 0,8 mg/dm²)',
        excerpt: 'Análisis oficial de RASFF #2026.10791 (4 dic 2026, Polonia / origen China): 3,44 mg/dm² de plomo (4,3× el límite UE 84/500/EEC) en 5 mercados europeos y comparativa FDA CPG 7117.07.',
        intro: 'El 4 de diciembre de 2026 Polonia emitió la alerta RASFF #2026.10791 tras detectar 3,44 mg/dm² de plomo migrando desde el interior de platos cerámicos importados de China, más de 4,3 veces el límite legal europeo de 0,8 mg/dm².',
        sections: [
          { title: '1. Datos Exactos de RASFF #2026.10791', type: 'warning', boxText: 'Polonia · Origen: China · Plomo: 3,44 vs 0,8 mg/dm² (4,3×) · 5 países afectados.', content: 'Distribución confirmada en Polonia, Chequia, Estonia, Lituania y Eslovaquia; las autoridades ordenaron prohibición de venta, retirada y recuperación.' },
          { title: '2. Directivas UE 84/500/EEC y 2005/31/EC', type: 'regulation', boxText: 'Platos (≤ 25 mm): Pb ≤ 0,8 mg/dm² · Recipientes hondos: ≤ 4,0 mg/L · > 3 L: ≤ 1,5 mg/L.', content: 'Ensayados con ácido acético al 4% (22°C, 24 h). La Directiva 2005/31/EC exige Declaración de Conformidad escrita respaldada por análisis acreditados.' },
          { title: '3. Comparativa con FDA CPG Sec. 7117.07', type: 'data', boxText: 'FDA platos (media 6 uds): ≤ 3,0 µg/mL · Tazones: 2,0 · Tazas/jarras: 0,5 µg/mL.', content: 'La UE mide área superficial (mg/dm²) mientras EE. UU. mide concentración en extracto (ppm / µg/mL) mediante ASTM C738.' },
          { title: '4. Por Qué Fallan los Esmaltes Interiores', type: 'science', boxText: 'Ácidos (tomate, vinagre, cítricos) y microondas disuelven óxido de plomo mal vitrificado.', content: 'Los pigmentos cocidos a baja temperatura o con microgrietas liberan iones Pb²⁺ directamente al alimento.' },
          { title: '5. Señales para Descartar Platos Sospechosos', type: 'action', boxText: 'Esmaltes brillantes pintados en el área de comida · Grietas tipo telaraña · Sin DoC.', content: 'Evite servir alimentos calientes o ácidos en cerámica artesanal, antigua o decorativa sin certificación alimentaria.' },
          { title: '6. Alternativas Seguras Certificadas', type: 'action', boxText: 'Porcelana blanca vitrificada sin plomo · Vidrio templado · Acero inoxidable 304.', content: 'Exija informes DoC 2005/31/EC en compras comerciales y prefiera vidrio o porcelana lisa para uso diario.' }
        ],
        conclusion: 'RASFF #2026.10791 (4,3× sobre el límite legal en cinco países) demuestra que solo los ensayos acreditados garantizan cerámica libre de plomo.',
        faqs: [
          { question: '¿Qué nivel de plomo se detectó en RASFF #2026.10791?', answer: '3,44 mg/dm², equivalente a 4,3 veces el límite UE de 0,8 mg/dm².' },
          { question: '¿Qué países recibieron el lote afectado?', answer: 'Polonia, Chequia, Estonia, Lituania y Eslovaquia.' },
          { question: '¿Cuál es el límite de plomo para platos bajo 84/500/EEC?', answer: '0,8 mg/dm² (profundidad ≤ 25 mm) en ácido acético al 4% durante 24 h a 22°C.' },
          { question: '¿Cuál es el límite FDA CPG 7117.07 para platos planos?', answer: 'Promedio de 3,0 µg/mL (ppm) en 6 unidades.' },
          { question: '¿Qué alimentos aceleran la liberación de plomo?', answer: 'Alimentos ácidos como salsa de tomate, vinagre y cítricos, sobre todo calientes.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas EU RASFF, CPSC y FDA.' },
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migración', desc: 'Riesgo de lixiviación ácida y térmica.' },
          { slug: 'toxic-leaching-scorecard', name: 'Puntuación de Toxinas', desc: 'Audite su vajilla y utensilios.' }
        ]
      },
      g3: {
        slug: 'quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide',
        title: 'Retiro Molinillos Eléctricos Quince (CPSC #27-121): Guía de Reembolso',
        excerpt: 'CPSC #27-121 (10 dic 2026): ~9.235 molinillos eléctricos de sal y pimienta Quince (Quince.com, ene 2025 – oct 2026), 18 reportes de sobrecalentamiento y reembolso total.',
        intro: 'El 10 de diciembre de 2026 la CPSC y Quince retiraron aproximadamente 9.235 molinillos eléctricos de acero inoxidable (#27-121) por riesgo de sobrecalentamiento, quemaduras e incendio.',
        sections: [
          { title: '1. Identificadores Exactos del Producto', type: 'regulation', boxText: 'CPSC #27-121 · ~9.235 uds · 8,42" × 2,16" · Pilas AAA · Ventana ovalada transparente.', content: 'Acero inoxidable con botón superior color cobre y letra "S" o "P" impresa. Vendidos solos o en juegos de dos con "Quince" en la caja.' },
          { title: '2. Fechas, Precio y Canal de Venta', type: 'data', boxText: 'Exclusivo en Quince.com (enero 2025 – octubre 2026) · $35–$60 · Hecho en China.', content: 'Revise pedidos en línea de ese periodo en su hogar o regalos.' },
          { title: '3. Reportes y Fallo Térmico', type: 'warning', boxText: '18 reportes de sobrecalentamiento · 0 lesiones reportadas · Riesgo de incendio.', content: 'El atasco por sal o grasa bloquea el motor DC generando sobrecorriente y calor peligroso en las pilas AAA.' },
          { title: '4. Medidas Inmediatas', type: 'action', boxText: 'Suspenda su uso · Retire las pilas AAA · Aleje de materiales inflamables.', content: 'Retire las baterías aunque el molinillo nunca se haya calentado.' },
          { title: '5. Reembolso Completo (Foto Requerida)', type: 'regulation', boxText: 'Escriba "RECALL" · Desarme · Suba foto en basura a Quince.com/recalls · 888-658-8875.', content: 'Contacto: 888-658-8875 (lun–vie, 9–17 ET) o recalls@quince.com para devolución al método de pago original.' },
          { title: '6. Alternativas Seguras', type: 'action', boxText: 'Molinillos manuales de acero endurecido (pimienta) y cerámica de zirconio (sal).', content: 'Eliminan baterías, sobrecalentamiento y fallos eléctricos.' }
        ],
        conclusion: 'Si adquirió molinillos eléctricos Quince en Quince.com entre enero de 2025 y octubre de 2026, retire las pilas y tramite su reembolso en Quince.com/recalls o al 888-658-8875.',
        faqs: [
          { question: '¿Cuál es el número oficial CPSC del retiro Quince?', answer: 'CPSC #27-121, anunciado el 10 de diciembre de 2026 (~9.235 unidades).' },
          { question: '¿Cómo reconocer los molinillos afectados?', answer: 'Acero inoxidable de 8,42" × 2,16", pilas AAA, ventana ovalada frontal, botón color cobre y marca "S" o "P" arriba.' },
          { question: '¿Cuántos incidentes se reportaron?', answer: '18 reportes de sobrecalentamiento; sin lesiones confirmadas.' },
          { question: '¿Dónde se vendieron?', answer: 'Exclusivamente en Quince.com de enero de 2025 a octubre de 2026 ($35–$60).' },
          { question: '¿Cómo obtener el reembolso total?', answer: 'Escriba "RECALL", desarme, fotografíe en la basura y suba la foto a Quince.com/recalls o llame al 888-658-8875.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas CPSC, FDA y EU RASFF.' },
          { slug: 'kitchen-fire-emergency-guide', name: 'Guía de Incendios', desc: 'Protocolos ante sobrecalentamiento.' },
          { slug: 'kitchen-hazard-emergency-triage', name: 'Triaje de Riesgos', desc: 'Pasos inmediatos para aparatos dañados.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-cold-plasma-ozone-no2-fda-osha-safety-guide',
        title: 'Guia de Segurança de Plasma Frio: FDA 21 CFR 173.368, Ozônio OSHA, NO2 NIOSH e UE 2015/2283',
        excerpt: 'Guia técnico sobre plasma frio em embalagem (ACP/DBD): corrige FDA 21 CFR 173.368 (aditivo direto secundário), ozônio OSHA 0,1 ppm TWA, NO2 NIOSH 1,0 ppm STEL e UE 2015/2283.',
        intro: 'O plasma frio atmosférico (ACP/DBD) descontamina vegetais, aves e embutidos dentro de embalagens seladas sem aquecimento. Este guia consolida normas verificadas dos EUA e da UE.',
        sections: [
          { title: '1. FDA 21 CFR 173.368 vs. 170.39', type: 'regulation', boxText: 'Ozônio (21 CFR 173.368) = aditivo alimentar direto secundário (GMP) · 170.39 = ≤ 0,5 ppb.', content: 'Desde 2001, a FDA codifica o ozônio como aditivo direto secundário sob 21 CFR 173.368 (não simples selo GRAS). Alterações no polímero da embalagem seguem 21 CFR 170.39.' },
          { title: '2. Limites OSHA, NIOSH e ACGIH', type: 'warning', boxText: 'Ozônio: OSHA 0,1 ppm TWA (8 h) · NO2: OSHA 5,0 ppm teto · NIOSH 1,0 ppm STEL · ACGIH 0,2 ppm.', content: 'O limite OSHA de 0,1 ppm (0,2 mg/m³) para ozônio é TWA de 8 horas, não teto. Para NO2, o NIOSH define 1,0 ppm STEL.' },
          { title: '3. Status UE: Regulamento (UE) 2015/2283', type: 'regulation', boxText: 'A EFSA não emitiu autorização geral isolada para plasma frio em embalagens.', content: 'A citação errônea EFSA Journal 2023;21(4):7958 trata de aditivo de ração (IMP). Novos processos pós-maio de 1997 seguem o Regulamento (UE) 2015/2283.' },
          { title: '4. Letalidade RONS vs. Ranço TBARS', type: 'science', boxText: 'Carne fresca < 1,0 mg MDA/kg · RTE < 1,5 mg MDA/kg · Gorduras: MAP 90% N2.', content: 'Alto O2 acelera a rancidez lipídica em carnes gordas e nozes; 90% N2 preserva a qualidade sensorial.' },
          { title: '5. Perfuração Dielétrica do Filme', type: 'warning', boxText: 'LDPE fino (30 µm, 65 kV/mm) falha · Use PET/LDPE ≥ 75 µm ou OPP/EVOH/PE ≥ 110 µm.', content: 'Microarcos acima da rigidez dielétrica perfuram o selo e liberam O3 e NOx na planta.' },
          { title: '6. Checklist de Linha Comercial', type: 'action', boxText: 'Sensores O3/NO2 · Destruidor catalítico · Teste de vedação · Registros 9 CFR 430.', content: 'Integre sensores calibrados ao NIOSH 1,0 ppm STEL, destruição catalítica e testes contínuos de hermeticidade.' }
        ],
        conclusion: 'Conformidade com 21 CFR 173.368, limites OSHA/NIOSH, UE 2015/2283 e filmes ≥ 75 µm garante operação segura em linhas de plasma frio.',
        faqs: [
          { question: 'Como a FDA classifica o ozônio em alimentos?', answer: 'Como aditivo alimentar direto secundário sob 21 CFR 173.368 (GMP).' },
          { question: 'Qual é o limite OSHA para ozônio?', answer: '0,1 ppm (0,2 mg/m³) TWA de 8 horas.' },
          { question: 'Como se comparam OSHA, NIOSH e ACGIH para NO2?', answer: 'OSHA: 5,0 ppm teto; NIOSH: 1,0 ppm STEL; ACGIH: 0,2 ppm TLV-TWA.' },
          { question: 'A EFSA aprovou genericamente o plasma frio?', answer: 'Não; aplica-se o Regulamento (UE) 2015/2283 (Novos Alimentos).' },
          { question: 'Qual filme evita microfuros sob DBD?', answer: 'PET/LDPE ≥ 75 µm (180 kV/mm) ou OPP/EVOH/PE ≥ 110 µm (220 kV/mm).' }
        ],
        tools: [
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Simulador Plasma Frio', desc: 'Modele O3/NOx, TBARS e perfuração.' },
          { slug: 'gas-stove-benzene-no2-calculator', name: 'Calculadora NO2', desc: 'Compare NO2 frente a NIOSH/EPA.' },
          { slug: 'food-contact-migration-predictor', name: 'Preditor de Migração', desc: 'Avalie migração em embalagens.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10791-dinner-plate-lead-migration-guide',
        title: 'Alerta UE RASFF #2026.10791: Chumbo em Pratos Cerâmicos (3,44 vs 0,8 mg/dm²)',
        excerpt: 'Detalhes oficiais do alerta RASFF #2026.10791 (4 dez 2026, Polônia / China): 3,44 mg/dm² de chumbo (4,3× o limite UE 84/500/EEC) em 5 países e comparação FDA CPG 7117.07.',
        intro: 'Em 4 de dezembro de 2026, a Polônia notificou o alerta RASFF #2026.10791 após detectar 3,44 mg/dm² de chumbo migrando do interior de pratos cerâmicos da China—4,3× o limite legal europeu de 0,8 mg/dm².',
        sections: [
          { title: '1. Fatos do Alerta RASFF #2026.10791', type: 'warning', boxText: 'Polônia · Origem: China · Chumbo: 3,44 vs 0,8 mg/dm² (4,3×) · 5 mercados.', content: 'Distribuição em Polônia, Tchéquia, Estônia, Lituânia e Eslováquia com recolhimento imediato.' },
          { title: '2. Diretivas UE 84/500/EEC e 2005/31/EC', type: 'regulation', boxText: 'Pratos (≤ 25 mm): Pb ≤ 0,8 mg/dm² · Fundos: ≤ 4,0 mg/L · > 3 L: ≤ 1,5 mg/L.', content: 'Teste em ácido acético 4% (22°C, 24 h) com Declaração de Conformidade (DoC) obrigatória.' },
          { title: '3. Comparativo FDA CPG Sec. 7117.07', type: 'data', boxText: 'FDA pratos (média 6 unid.): ≤ 3,0 µg/mL · Tigelas: 2,0 · Xícaras: 0,5 µg/mL.', content: 'A UE avalia área (mg/dm²); os EUA avaliam concentração em extrato (ppm) via ASTM C738.' },
          { title: '4. Falha em Esmaltes Interiores', type: 'science', boxText: 'Alimentos ácidos e quentes dissolvem óxido de chumbo mal vitrificado.', content: 'Esmaltes fissurados ou pintados na área de contato liberam íons Pb²⁺ diretamente no alimento.' },
          { title: '5. Sinais de Risco na Louça', type: 'action', boxText: 'Pintura brilhante interna · Microfissuras · Ausência de DoC.', content: 'Não use peças decorativas ou trincadas com molhos ácidos ou micro-ondas.' },
          { title: '6. Substituições Seguras', type: 'action', boxText: 'Porcelana branca certificada · Vidro temperado · Aço inox 304.', content: 'Prefira superfícies vitrificadas lisas com laudo DoC 2005/31/EC.' }
        ],
        conclusion: 'O alerta RASFF #2026.10791 reforça a necessidade de certificação acreditada contra lixiviação de chumbo em louças.',
        faqs: [
          { question: 'Qual foi o nível de chumbo no RASFF #2026.10791?', answer: '3,44 mg/dm² (4,3× o limite UE de 0,8 mg/dm²).' },
          { question: 'Quais países foram afetados?', answer: 'Polônia, Tchéquia, Estônia, Lituânia e Eslováquia.' },
          { question: 'Qual o limite de chumbo UE 84/500/EEC para pratos?', answer: '0,8 mg/dm² para peças rasas até 25 mm de profundidade.' },
          { question: 'Qual o limite FDA CPG 7117.07 para pratos?', answer: 'Média de 3,0 µg/mL (ppm) em 6 unidades.' },
          { question: 'Que alimentos aumentam a extração de chumbo?', answer: 'Molho de tomate, vinagre, frutas cítricas e líquidos quentes.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Alertas EU RASFF, CPSC e FDA.' },
          { slug: 'food-contact-migration-predictor', name: 'Preditor de Migração', desc: 'Risco de extração ácida e térmica.' },
          { slug: 'toxic-leaching-scorecard', name: 'Scorecard de Toxinas', desc: 'Avalie sua louça e panelas.' }
        ]
      },
      g3: {
        slug: 'quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide',
        title: 'Recall Moedores Elétricos Quince (CPSC #27-121): Guia de Reembolso',
        excerpt: 'CPSC #27-121 (10 dez 2026): ~9.235 moedores elétricos de sal e pimenta Quince (Quince.com, jan 2025 – out 2026), 18 relatos de superaquecimento e reembolso integral.',
        intro: 'Em 10 de dezembro de 2026, a CPSC e a Quince anunciaram o recall #27-121 de cerca de 9.235 moedores elétricos de aço inox por risco de superaquecimento, queimaduras e incêndio.',
        sections: [
          { title: '1. Identificadores do Produto', type: 'regulation', boxText: 'CPSC #27-121 · ~9.235 unid. · 8,42" × 2,16" · Pilhas AAA · Janela oval frontal.', content: 'Botão superior cor de cobre e marcação "S" ou "P" no topo; vendidos individualmente ou em par.' },
          { title: '2. Período e Preço', type: 'data', boxText: 'Exclusivo em Quince.com (jan 2025 – out 2026) · US$ 35–60 · Fabricado na China.', content: 'Verifique pedidos feitos diretamente na Quince.com.' },
          { title: '3. Incidentes e Risco Elétrico', type: 'warning', boxText: '18 relatos de superaquecimento · 0 feridos · Risco de incêndio.', content: 'Resíduos de sal ou óleo travam o motor DC gerando corrente excessiva e calor nas pilhas AAA.' },
          { title: '4. Ação Imediata', type: 'action', boxText: 'Pare de usar · Remova as pilhas AAA imediatamente.', content: 'Mantenha o moedor sem pilhas e longe de itens inflamáveis.' },
          { title: '5. Como Solicitar Reembolso', type: 'regulation', boxText: 'Escreva "RECALL" · Desmonte · Foto no lixo em Quince.com/recalls · 888-658-8875.', content: 'Contato: 888-658-8875 ou recalls@quince.com para reembolso integral.' },
          { title: '6. Alternativas Seguras', type: 'action', boxText: 'Moedores manuais de aço temperado e cerâmica de zircônia.', content: 'Sem pilhas, sem superaquecimento e maior durabilidade.' }
        ],
        conclusion: 'Remova as pilhas dos moedores elétricos Quince adquiridos entre jan/2025 e out/2026 e solicite reembolso total em Quince.com/recalls.',
        faqs: [
          { question: 'Qual o número oficial CPSC do recall Quince?', answer: 'CPSC #27-121 (10 de dezembro de 2026, ~9.235 unidades).' },
          { question: 'Como identificar os moedores afetados?', answer: 'Cilindro de aço inox 8,42" × 2,16", pilhas AAA, janela oval, botão cobre e "S"/"P" no topo.' },
          { question: 'Quantos relatos ocorreram?', answer: '18 relatos de superaquecimento; nenhuma lesão.' },
          { question: 'Onde foram vendidos?', answer: 'Exclusivamente em Quince.com (jan/2025 a out/2026, US$ 35–60).' },
          { question: 'Como pedir reembolso total?', answer: 'Marque "RECALL", desmonte, fotografe no lixo e envie em Quince.com/recalls.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Alertas CPSC, FDA e EU RASFF.' },
          { slug: 'kitchen-fire-emergency-guide', name: 'Guia de Incêndio', desc: 'Ação rápida em superaquecimento.' },
          { slug: 'kitchen-hazard-emergency-triage', name: 'Triagem de Riscos', desc: 'Avalie aparelhos danificados.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-cold-plasma-ozone-no2-fda-osha-safety-guide',
        title: '商用低温等离子体安全指南：FDA 21 CFR 173.368、OSHA 臭氧、NIOSH NO2 与欧盟 2015/2283',
        excerpt: '核验版包装内低温等离子体 (ACP/DBD) 合规指南：纠正 FDA 21 CFR 173.368（二级直接食品添加剂而非泛指 GRAS）、OSHA 0.1 ppm TWA 臭氧、NIOSH 1.0 ppm STEL NO2 与欧盟 2015/2283 新食品框架。',
        intro: '包装内大气压低温等离子体 (ACP/DBD) 可在密封状态下去除生鲜、禽肉与即食肉制品表面致病菌。本指南纠正行业常见法规误引，汇总经核实的美国与欧盟官方限值。',
        sections: [
          { title: '1. FDA 21 CFR 173.368 与 170.39 的准确区分', type: 'regulation', boxText: '臭氧 (21 CFR 173.368) = 二级直接食品添加剂 (GMP) · 170.39 = 间接接触迁移 ≤ 0.5 ppb。', content: 'FDA 于 2001 年正式将臭氧列入 21 CFR 173.368 二级直接食品添加剂（非泛指 GRAS）。包装表面改性迁移安全性适用 21 CFR 170.39。' },
          { title: '2. OSHA、NIOSH 与 ACGIH 职业暴露限值', type: 'warning', boxText: '臭氧：OSHA 0.1 ppm (8h TWA) · NO2：OSHA 5.0 ppm 天花板 · NIOSH 1.0 ppm STEL · ACGIH 0.2 ppm。', content: '切勿将 OSHA 臭氧 0.1 ppm 误标为天花板值，它是 8 小时时间加权平均限值 (TWA)。NO2 以 NIOSH 1.0 ppm STEL 更为严格。' },
          { title: '3. 欧盟状态：(EU) 2015/2283（无专项 EFSA 统一批准）', type: 'regulation', boxText: 'EFSA 尚未发布针对包装内低温等离子体的独立统一批准意见。', content: '常见误引 EFSA Journal 2023;21(4):7958 实为肌苷酸二钠饲料添加剂评估。1997 年 5 月 15 日后的新工艺适用欧盟 (EU) 2015/2283 新食品法规。' },
          { title: '4. RONS 杀菌率与 TBARS 脂质酸败权衡', type: 'science', boxText: '生肉 < 1.0 mg MDA/kg · 即食熟肉 < 1.5 mg MDA/kg · 高脂食品宜用 90% N2。', content: '高氧气体适用于低脂叶菜；高脂鸡皮、熟食与坚果宜采用 90% N2/10% O2 以降低酸败。' },
          { title: '5. 薄膜介电击穿与臭氧外泄风险', type: 'warning', boxText: '薄 LDPE (30 µm, 65 kV/mm) 易击穿 · 推荐 ≥ 75 µm PET/LDPE 或 ≥ 110 µm OPP/EVOH/PE。', content: '局部电场击穿薄膜会产生 10–50 µm 微孔，泄漏 O3 与 NOx 至工人呼吸带。' },
          { title: '6. 商用产线四项核查清单', type: 'action', boxText: 'O3/NO2 双传感器 · 催化分解器 · 密封检漏 · USDA-FSIS 9 CFR 430 验证记录。', content: '配置催化臭氧分解、按 NIOSH 1.0 ppm STEL 标定联锁报警并记录每班气密性与杀菌率。' }
        ],
        conclusion: '准确执行 21 CFR 173.368、OSHA/NIOSH 限值与 EU 2015/2283 审查，并选用 ≥ 75 µm 复合膜与富氮气体，方能安全运行低温等离子体产线。',
        faqs: [
          { question: 'FDA 将臭氧归类为 GRAS 还是二级直接食品添加剂？', answer: '依据 21 CFR 173.368（2001 年终稿），臭氧被正式列为二级直接食品添加剂（GMP）。' },
          { question: 'OSHA 对臭氧的职业限值是多少？', answer: '29 CFR 1910.1000 表 Z-1 规定为 0.1 ppm (0.2 mg/m³) 8 小时 TWA，非天花板值。' },
          { question: 'OSHA、NIOSH 和 ACGIH 对 NO2 限值有何区别？', answer: 'OSHA 5.0 ppm 天花板；NIOSH 1.0 ppm STEL；ACGIH 0.2 ppm TLV-TWA。' },
          { question: 'EFSA 是否发布了低温等离子体统一批准？', answer: '没有；相关新工艺适用 (EU) 2015/2283 新食品法规筛查。' },
          { question: '哪种包装膜能防止 DBD 电弧穿孔？', answer: '≥ 75 µm PET/LDPE（180 kV/mm）或 ≥ 110 µm OPP/EVOH/PE（220 kV/mm）。' }
        ],
        tools: [
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: '低温等离子体模拟器', desc: '量化 O3/NOx、TBARS 与穿孔风险。' },
          { slug: 'gas-stove-benzene-no2-calculator', name: 'NO2 与苯计算器', desc: '对比 NIOSH/EPA 室内限值。' },
          { slug: 'food-contact-migration-predictor', name: '迁移预测器', desc: '评估包装聚合物迁移。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10791-dinner-plate-lead-migration-guide',
        title: '欧盟 RASFF #2026.10791 陶瓷餐盘铅迁移警报（3.44 vs 0.8 mg/dm²）全解析',
        excerpt: '官方解析 2026 年 12 月 4 日波兰通报 RASFF #2026.10791（原产中国）：餐盘内壁铅迁移达 3.44 mg/dm²（超 EU 84/500/EEC 限值 4.3 倍），涉及 5 国市场，附 FDA CPG 7117.07 对比。',
        intro: '2026 年 12 月 4 日，波兰通过欧盟食品和饲料快速预警系统通报 RASFF #2026.10791：一批中国产陶瓷餐盘内壁铅迁移量高达 3.44 mg/dm²，超出欧盟法定上限 0.8 mg/dm² 达 4.3 倍。',
        sections: [
          { title: '1. RASFF #2026.10791 确切警报数据', type: 'warning', boxText: '波兰通报 · 原产中国 · 铅 3.44 vs 0.8 mg/dm² (4.3×) · 波及 5 国市场。', content: '涉事产品流入波兰、捷克、爱沙尼亚、立陶宛和斯洛伐克，当地已实施禁售、下架和召回。' },
          { title: '2. 欧盟指令 84/500/EEC 与 2005/31/EC', type: 'regulation', boxText: '浅盘 (≤ 25 mm)：Pb ≤ 0.8 mg/dm² · 深器皿：≤ 4.0 mg/L · > 3 L：≤ 1.5 mg/L。', content: '检测条件为 4% 乙酸溶液、22°C 浸泡 24 小时。2005/31/EC 强制要求提供书面符合性声明 (DoC)。' },
          { title: '3. 对比美国 FDA CPG Sec. 7117.07', type: 'data', boxText: 'FDA 浅盘（6 件均值）：≤ 3.0 µg/mL (ppm) · 小碗 2.0 · 杯具 0.5 µg/mL。', content: '欧盟按表面积计量 (mg/dm²)，美国 FDA 按浸出液浓度 (ppm) 计量（ASTM C738）。' },
          { title: '4. 釉面析铅的科学机理', type: 'science', boxText: '番茄酱、食醋、柑橘等酸性热食加速低烧釉面释放 Pb²⁺。', content: '含铅助熔剂在烧结不足或出现细裂纹时，极易向酸性食物持续溶出。' },
          { title: '5. 家庭用盘自查要点', type: 'action', boxText: '内壁鲜艳彩绘 · 蛛网釉裂 · 无 DoC 或食品级标识。', content: '避免用装饰性、古董或开裂釉盘盛放热汤与酸性食材。' },
          { title: '6. 安全替代餐具建议', type: 'action', boxText: '无铅白瓷 · 钢化玻璃 · 304 不锈钢 · 核验 DoC 报告。', content: '日常盛放热食优选无彩绘高温瓷器、玻璃或 304 不锈钢。' }
        ],
        conclusion: 'RASFF #2026.10791（超标 4.3 倍）再次证实：采购与家用陶瓷餐具必须依靠权威迁移检测，而非外观光泽判断。',
        faqs: [
          { question: 'RASFF #2026.10791 检出的铅迁移数值是多少？', answer: '3.44 mg/dm²，约为欧盟法定上限 0.8 mg/dm² 的 4.3 倍。' },
          { question: '涉事餐盘分销到了哪些国家？', answer: '波兰、捷克、爱沙尼亚、立陶宛和斯洛伐克。' },
          { question: 'EU 84/500/EEC 对浅盘的铅上限是多少？', answer: '0.8 mg/dm²（深度 ≤ 25 mm，4% 乙酸 22°C 浸泡 24 小时）。' },
          { question: 'FDA CPG 7117.07 对浅盘的铅限值是多少？', answer: '6 件样本均值不超过 3.0 µg/mL (ppm)。' },
          { question: '哪些食物更容易加速铅溶出？', answer: '番茄酱、醋、柠檬等酸性且加热的食物。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '查询 EU RASFF、CPSC 与 FDA 警报。' },
          { slug: 'food-contact-migration-predictor', name: '迁移预测器', desc: '评估酸性与高温溶出风险。' },
          { slug: 'toxic-leaching-scorecard', name: '厨房毒素评分卡', desc: '自查餐具与厨具风险。' }
        ]
      },
      g3: {
        slug: 'quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide',
        title: 'Quince 电动盐胡椒研磨器召回（CPSC #27-121）：全额退款与安全指南',
        excerpt: 'CPSC #27-121（2026 年 12 月 10 日）：约 9,235 件 Quince 不锈钢电动研磨器（2025/1–2026/10 仅限 Quince.com），18 起过热报告与退款步骤。',
        intro: '2026 年 12 月 10 日，美国 CPSC 与 Quince 宣布召回约 9,235 件不锈钢电动盐胡椒研磨器（#27-121），因使用中可能过热导致烫伤和火灾隐患。',
        sections: [
          { title: '1. 涉事产品识别特征', type: 'regulation', boxText: 'CPSC #27-121 · 约 9,235 件 · 高 8.42" × 直径 2.16" · AAA 电池 · 正面椭圆透明窗。', content: '顶部配铜色粗细调节按钮及 “S” 或 “P” 标识，包装盒印有 “Quince”，单件或两件套销售。' },
          { title: '2. 销售渠道与周期', type: 'data', boxText: '仅限 Quince.com（2025 年 1 月 – 2026 年 10 月）· 35–60 美元 · 中国制造。', content: '线下门店未售出，请核查该时间段 Quince.com 订单。' },
          { title: '3. 过热报告与失效机理', type: 'warning', boxText: '18 起使用中过热报告 · 0 起人身伤害 · 存在烫伤与火灾风险。', content: '盐粉或油脂卡滞磨芯会令直流电机堵转，导致 AAA 电池仓及金属机身急速发热。' },
          { title: '4. 立即停用与取电池', type: 'action', boxText: '立即停用 · 取出全部 AAA 电池 · 远离易燃物。', content: '即便尚未出现明显发热也请立刻取下电池停用。' },
          { title: '5. 全额退款拍照流程', type: 'regulation', boxText: '写上 “RECALL” · 拆解 · 丢入垃圾桶拍照上传 Quince.com/recalls · 888-658-8875。', content: '客服邮箱 recalls@quince.com，工作日 9:00–17:00 ET，款项退回原支付方式。' },
          { title: '6. 安全替代选择', type: 'action', boxText: '优选手动硬质钢（胡椒）与氧化锆陶瓷（盐）研磨器。', content: '彻底消除电池泄漏、堵转发热与电气火灾隐患。' }
        ],
        conclusion: '凡于 2025 年 1 月至 2026 年 10 月在 Quince.com 购买该款电动研磨器的用户，请立即取出电池并在 Quince.com/recalls 申请全额退款。',
        faqs: [
          { question: 'Quince 电动研磨器的官方召回编号是什么？', answer: 'CPSC #27-121（2026 年 12 月 10 日发布，约 9,235 件）。' },
          { question: '如何辨认涉事产品？', answer: '高约 8.42"、直径 2.16" 不锈钢机身，AAA 电池供电，正面椭圆窗、顶部铜色按钮及 S/P 标识。' },
          { question: '共收到多少起故障报告？', answer: '18 起过热报告，暂无受伤报告。' },
          { question: '在何处销售？', answer: '2025 年 1 月至 2026 年 10 月仅在 Quince.com 销售（35–60 美元）。' },
          { question: '退款需要哪些步骤？', answer: '标记 “RECALL”、拆解并放入垃圾桶拍照上传至 Quince.com/recalls，或致电 888-658-8875。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '实时检索 CPSC、FDA 与 RASFF。' },
          { slug: 'kitchen-fire-emergency-guide', name: '厨房火灾应急指南', desc: '电器过热与起火处置步骤。' },
          { slug: 'kitchen-hazard-emergency-triage', name: '厨房危险急救分诊', desc: '故障小家电快速处置。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-cold-plasma-ozone-no2-fda-osha-safety-guide',
        title: '業務用低温プラズマ安全ガイド：FDA 21 CFR 173.368・OSHA オゾン・NIOSH NO2・EU 2015/2283',
        excerpt: '包装内低温プラズマ (ACP/DBD) の規制精査ガイド：FDA 21 CFR 173.368（二次直接食品添加物）、OSHA 0.1 ppm TWA オゾン、NIOSH 1.0 ppm STEL NO2、EU 2015/2283 新規食品規則を詳説。',
        intro: '包装内大気圧低温プラズマ (ACP/DBD) は密封状態のまま非加熱殺菌を行います。本ガイドでは誤引用されがちな米国オゾン規制・OSHA/NIOSH 上限・欧州 EFSA の位置づけを正確に整理します。',
        sections: [
          { title: '1. FDA 21 CFR 173.368 と 170.39 の正確な区分', type: 'regulation', boxText: 'オゾン (21 CFR 173.368) ＝二次直接食品添加物 (GMP)・170.39 ＝包装移行閾値 ≤ 0.5 ppb。', content: 'FDA は 2001 年、オゾンを 21 CFR 173.368 にて二次直接食品添加物として規定しました（単なる GRAS ではありません）。' },
          { title: '2. OSHA・NIOSH・ACGIH の作業環境基準', type: 'warning', boxText: 'オゾン：OSHA 0.1 ppm (8h TWA)・NO2：OSHA 5.0 ppm 天井値・NIOSH 1.0 ppm STEL・ACGIH 0.2 ppm。', content: 'OSHA のオゾン 0.1 ppm は天井値ではなく 8 時間 TWA です。NO2 は NIOSH の 1.0 ppm STEL がより厳格です。' },
          { title: '3. EU の規制：規則 (EU) 2015/2283（EFSA 単独包括承認なし）', type: 'regulation', boxText: 'EFSA による低温プラズマ包括安全意見書は未公表です。', content: '誤引用される EFSA Journal 2023;21(4):7958 は飼料添加物（IMP）の評価です。1997年5月15日以降の新規工程は (EU) 2015/2283 が適用されます。' },
          { title: '4. RONS 殺菌力と TBARS 酸敗バランス', type: 'science', boxText: '生肉 < 1.0 mg MDA/kg・RTE < 1.5 mg MDA/kg・高脂質品は 90% N2 MAP。', content: '高酸素ガスは葉物向け。鶏皮・食肉・ナッツは 90% N2 で酸敗を抑制します。' },
          { title: '5. フィルム絶縁破壊と漏洩リスク', type: 'warning', boxText: '薄 LDPE (30 µm, 65 kV/mm) は破断リスク大・PET/LDPE ≥ 75 µm を推奨。', content: '耐電圧超過は 10〜50 µm の貫通孔を生み、O3/NOx が作業帯へ漏洩します。' },
          { title: '6. 商業ライン 4 項目点検チェック', type: 'action', boxText: 'O3/NO2 センサー・触媒分解・気密検査・USDA-FSIS 9 CFR 430 記録。', content: 'NIOSH 1.0 ppm STEL 連動警報と触媒分解装置を必ず設置してください。' }
        ],
        conclusion: '21 CFR 173.368・OSHA/NIOSH 基準・EU 2015/2283 の正確な理解と ≥ 75 µm 積層膜の採用が安全運用の鍵です。',
        faqs: [
          { question: 'FDA はオゾンを GRAS と二次直接食品添加物のどちらで規制していますか？', answer: '21 CFR 173.368（2001年）に基づき、二次直接食品添加物（GMP）として規定しています。' },
          { question: 'OSHA のオゾン許容上限は？', answer: '0.1 ppm（0.2 mg/m³）8 時間 TWA です（天井値ではありません）。' },
          { question: 'NO2 の OSHA・NIOSH・ACGIH 上限の違いは？', answer: 'OSHA 5.0 ppm 天井値、NIOSH 1.0 ppm STEL、ACGIH 0.2 ppm TLV-TWA。' },
          { question: 'EFSA は低温プラズマの包括承認を出していますか？', answer: 'いいえ。規則 (EU) 2015/2283 新規食品枠組みで評価されます。' },
          { question: 'DBD 穿孔を防ぐフィルムは？', answer: '≥ 75 µm PET/LDPE（180 kV/mm）または ≥ 110 µm OPP/EVOH/PE（220 kV/mm）。' }
        ],
        tools: [
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: '低温プラズマシミュレーター', desc: 'O3/NOx・TBARS・破断を解析。' },
          { slug: 'gas-stove-benzene-no2-calculator', name: 'NO2・ベンゼン計算機', desc: 'NIOSH/EPA 基準と室内濃度を比較。' },
          { slug: 'food-contact-migration-predictor', name: '移行予測ツール', desc: '包装材の化学移行リスクを評価。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-10791-dinner-plate-lead-migration-guide',
        title: 'EU RASFF #2026.10791 陶器ディナー皿 鉛溶出警告（3.44 vs 0.8 mg/dm²）解説',
        excerpt: '2026年12月4日ポーランド通知 RASFF #2026.10791（中国産）：皿内側から 3.44 mg/dm² の鉛溶出（EU 84/500/EEC 上限の 4.3 倍）、欧州 5 市場に流通。FDA CPG 7117.07 との比較。',
        intro: '2026年12月4日、ポーランドは中国産陶器ディナー皿から 3.44 mg/dm² の鉛が溶出したとして RASFF #2026.10791 を発出しました（EU 基準 0.8 mg/dm² の約 4.3 倍）。',
        sections: [
          { title: '1. RASFF #2026.10791 の確定事実', type: 'warning', boxText: 'ポーランド通知・原産国 中国・鉛 3.44 vs 0.8 mg/dm² (4.3×)・5カ国流通。', content: 'ポーランド・チェコ・エストニア・リトアニア・スロバキアで流通し、販売禁止・回収が行われました。' },
          { title: '2. EU 指令 84/500/EEC・2005/31/EC', type: 'regulation', boxText: '平皿 (≤ 25 mm): Pb ≤ 0.8 mg/dm²・深器: ≤ 4.0 mg/L・> 3 L: ≤ 1.5 mg/L。', content: '4% 酢酸（22°C・24時間）で試験し、適合宣言書（DoC）の添付が義務付けられます。' },
          { title: '3. 米国 FDA CPG Sec. 7117.07 との比較', type: 'data', boxText: 'FDA 平皿（6点平均）: ≤ 3.0 µg/mL (ppm)・小鉢 2.0・カップ 0.5 µg/mL。', content: 'EU は面積当たり、FDA は抽出液濃度（ASTM C738）で管理します。' },
          { title: '4. 釉薬から鉛が溶出する理由', type: 'science', boxText: 'トマトや酢などの酸性熱食が低温焼成釉薬から Pb²⁺ を溶出。', content: '貫入（細かなヒビ）や内側装飾釉薬は溶出リスクが高まります。' },
          { title: '5. 使用中止すべき食器のサイン', type: 'action', boxText: '内側の鮮やかな絵付け・細かなヒビ・DoC 表示なし。', content: '装飾品・アンティーク皿を熱い酸性料理に使わないでください。' },
          { title: '6. 安全な代替食器の選び方', type: 'action', boxText: '無鉛白磁・強化ガラス・304 ステンレス・DoC 確認。', content: '無地磁器や耐熱ガラスが最も安全です。' }
        ],
        conclusion: 'RASFF #2026.10791（基準値 4.3 倍）は、外観ではなく認定試験データによる確認の重要性を示しています。',
        faqs: [
          { question: 'RASFF #2026.10791 の鉛溶出値は？', answer: '3.44 mg/dm² で、EU 上限 0.8 mg/dm² の約 4.3 倍です。' },
          { question: 'どの国へ流通しましたか？', answer: 'ポーランド、チェコ、エストニア、リトアニア、スロバキアの 5 カ国です。' },
          { question: 'EU 84/500/EEC の平皿の鉛上限は？', answer: '0.8 mg/dm²（深さ 25 mm 以下、4% 酢酸・22°C・24時間）。' },
          { question: 'FDA CPG 7117.07 の平皿上限は？', answer: '6点平均で 3.0 µg/mL (ppm) です。' },
          { question: '鉛溶出を早める食品は？', answer: 'トマトソース・酢・柑橘類など酸性かつ温かい食品です。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'EU RASFF・CPSC・FDA 監視。' },
          { slug: 'food-contact-migration-predictor', name: '移行予測ツール', desc: '酸性・加熱溶出を評価。' },
          { slug: 'toxic-leaching-scorecard', name: 'トキシン評価スコア', desc: '家庭の食器リスクを診断。' }
        ]
      },
      g3: {
        slug: 'quince-electric-salt-pepper-mills-cpsc-recall-27-121-guide',
        title: 'Quince 電動ソルト＆ペッパーミル リコール (CPSC #27-121) 返金ガイド',
        excerpt: 'CPSC #27-121（2026年12月10日）：約9,235台の Quince 電動ミル（2025/1〜2026/10 Quince.com 限定）、過熱報告18件と全額返金手順。',
        intro: '2026年12月10日、CPSC と Quince は約9,235台のステンレス製電動ソルト＆ペッパーミル（#27-121）を過熱・火傷・火災の恐れによりリコールしました。',
        sections: [
          { title: '1. 対象製品の識別ポイント', type: 'regulation', boxText: 'CPSC #27-121・約9,235台・高さ8.42" × 直径2.16"・単4電池・正面楕円窓。', content: '天面に銅色の挽き目調整ボタンと “S” または “P” の印字。外箱に “Quince” 表記あり。' },
          { title: '2. 販売期間・チャネル・価格', type: 'data', boxText: 'Quince.com 限定（2025年1月〜2026年10月）・$35〜$60・中国製。', content: '実店舗での販売はありません。購入履歴をご確認ください。' },
          { title: '3. 報告件数と過熱原因', type: 'warning', boxText: '過熱報告 18 件・負傷報告なし・火傷/火災リスク。', content: '塩や油分の噛み込みでモーターが拘束され、過電流で電池室が発熱する恐れがあります。' },
          { title: '4. 直ちに行う安全措置', type: 'action', boxText: '使用中止・単4電池をすべて取り外し。', content: 'まだ発熱していなくても電池を抜いて保管してください。' },
          { title: '5. 全額返金の手続き', type: 'regulation', boxText: '“RECALL” 記入・分解・ゴミ箱内で撮影し Quince.com/recalls へ送信・888-658-8875。', content: '連絡先 recalls@quince.com（平日 9–17 ET）。元の決済手段へ全額返金されます。' },
          { title: '6. 安全な代替ミル', type: 'action', boxText: '手動の硬化鋼（胡椒）・ジルコニアセラミック（塩）ミルを推奨。', content: '電池発熱・漏液・焼損リスクがゼロで長寿命です。' }
        ],
        conclusion: '2025年1月〜2026年10月に Quince.com で電動ミルを購入された方は、直ちに電池を抜き Quince.com/recalls で返金を申請してください。',
        faqs: [
          { question: 'Quince 電動ミルの公式リコール番号は？', answer: 'CPSC #27-121（2026年12月10日発表、約9,235台）。' },
          { question: '対象製品の見分け方は？', answer: '高さ8.42"・直径2.16"のステンレス製、単4電池、正面楕円窓、銅色ボタン、天面 S/P 印字。' },
          { question: '事故報告件数は何件？', answer: '過熱報告 18 件（負傷報告なし）。' },
          { question: '販売元と期間は？', answer: 'Quince.com 限定、2025年1月〜2026年10月（$35〜$60）。' },
          { question: '全額返金の手順は？', answer: '“RECALL” と記入し分解してゴミ箱で撮影した写真を Quince.com/recalls へアップロードします。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA・RASFF を確認。' },
          { slug: 'kitchen-fire-emergency-guide', name: 'キッチン火災ガイド', desc: '過熱・出火時の初動手順。' },
          { slug: 'kitchen-hazard-emergency-triage', name: '危険トリアージ', desc: '故障家電の応急対応を確認。' }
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
    console.log(`ℹ️ ${file}: already at ${arr.length} guides (Wave 138 present)`);
    continue;
  }
  arr.push(...additions);
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${file}: added ${additions.length} guides (total: ${arr.length})`);
}
