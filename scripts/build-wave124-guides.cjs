#!/usr/bin/env node
/**
 * Wave 124 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (185 -> 188 / 940 localized articles):
 *   1. commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide
 *   2. fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide
 *   3. gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-22';
const AUTHOR = 'IsItKitchenSafe';

function prefixUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

const GUIDES = {
  en: [
    {
      slug: 'commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide',
      title: 'Commercial Conveyor Pizza Oven Safety: CO Limits (OSHA/NIOSH/ACGIH), NFPA 96 Hoods & ANSI Z83.11',
      excerpt: 'Authoritative ventilation and combustion guide for gas and electric conveyor pizza ovens covering OSHA 50 ppm PEL, NIOSH 35 ppm REL, ACGIH 25 ppm TLV, ANSI Z83.11 (800 ppm air-free CO), UL 710B / EPA Method 202, and flour pyrolysis PM2.5.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'Commercial conveyor pizza ovens move hundreds of pies per hour through permanently open entry and exit portals. That continuous-flow geometry pumps intense forced-air convective heat plumes into busy pizzerias—and when burner air shutters clog with flour dust or kitchen exhaust runs under negative pressure, deadly carbon monoxide (CO) can accumulate silently. Grounding oven design in NFPA 96, IMC Section 507, ANSI Z83.11 / CSA 1.8, UL 710B, OSHA, NIOSH, and ACGIH keeps kitchen staff safe.',
      sections: [
        {
          title: '1. Open Portal Plumes & Sensible Heat Gain',
          type: 'science',
          boxText: 'Forced-air impingement blowers (1,500–3,500 FPM) continuously vent 100,000–195,000+ BTU/hr through permanently open portals.',
          content: 'Unlike enclosed batch deck ovens with insulated doors, conveyor ovens run permanently open loading and unloading portals. Buoyancy differences between 230°C–480°C chamber air and 22°C ambient kitchen air—combined with high-velocity impingement jets—push horizontal discharge plumes past 300 FPM. Standard 6-inch canopy overhangs routinely spill superheated exhaust straight into the line cook breathing zone, driving rapid heat stress unless extended to at least 12 inches beyond belt ends.'
        },
        {
          title: '2. OSHA PEL (50 ppm), NIOSH REL (35 ppm) & ACGIH TLV (25 ppm)',
          type: 'regulation',
          boxText: 'OSHA 29 CFR 1910.1000 Table Z-1 caps CO at 50 ppm (8-hr TWA). NIOSH recommends 35 ppm (10-hr TWA; 200 ppm ceiling). ACGIH TLV is 25 ppm (8-hr TWA).',
          content: 'Workplace air quality standards evaluate carbon monoxide exposure across three progressively stricter benchmarks: OSHA’s legally enforceable Permissible Exposure Limit (PEL) is 50 ppm as an 8-hour Time-Weighted Average (TWA) under 29 CFR 1910.1000 Table Z-1; NIOSH recommends a 10-hour TWA Recommended Exposure Limit (REL) of 35 ppm with a 200 ppm ceiling limit; and ACGIH sets a health-based Threshold Limit Value (TLV) of 25 ppm (8-hour TWA). Poorly ventilated dinner rushes can elevate carboxyhemoglobin levels and trigger headaches, dizziness, nausea, and impaired judgment before staff notice an odorless gas.'
        },
        {
          title: '3. ANSI Z83.11 / CSA 1.8 Air-Free CO & Flour Shutter Fouling',
          type: 'regulation',
          boxText: 'Certified gas foodservice appliances must emit <= 800 ppm (0.08%) air-free CO. Clogged primary air shutters push yellow flames past 880 ppm.',
          content: 'Under ANSI Z83.11 / CSA 1.8 (Gas Food Service Equipment), newly certified commercial gas appliances must keep flue gas carbon monoxide at or below 800 ppm (0.08%) calculated on an air-free (zero-excess-air) basis. Clean, properly tuned 10.5:1 stoichiometric blue-cone burners typically measure under 25 ppm in the flue. In pizzerias, however, suspended wheat flour, cornmeal, and textile lint coat burner intake screens. Even 15%–30% primary air starvation collapses combustion into flickering yellow soot flames and multiplies CO output up to 14.5×.'
        },
        {
          title: '4. Negative Kitchen Pressure & Flue Gas Backdrafting',
          type: 'warning',
          boxText: 'Make-Up Air (MUA) below 80% creates negative room pressure (-0.05 to -0.20 in w.c.) that reverses natural flue drafts.',
          content: 'Exhaust hoods, dishwashers, and restroom fans pull thousands of CFM out of a restaurant. If dedicated Make-Up Air (MUA) units are undersized, fouled, or turned off in winter to save heating bills, the kitchen plunges into negative pressure. That vacuum easily overpowers natural draft diverters on gas conveyor ovens, reversing combustion exhaust directly back into the prep line instead of venting through the roof stack.'
        },
        {
          title: '5. NFPA 96 Type I vs. Type II Hoods & UL 710B (EPA Method 202)',
          type: 'data',
          boxText: 'Meat-topped pizzas require NFPA 96 Type I hoods. Ventless UL 710B systems must verify <= 5.0 mg/m³ grease-laden vapor at 500 CFM (EPA Method 202).',
          content: 'Under NFPA 96 Section 5.1 and IMC Section 507, commercial cooking equipment generating grease-laden vapors or smoke—such as conveyor ovens baking pepperoni, sausage, bacon, or fatty meats—must sit under a Type I exhaust hood with listed grease baffle filters and UL 300 automatic fire suppression. Type II heat-and-moisture hoods or UL 710B recirculating ventless catalytic ovens are allowed only when EPA Method 202 testing verifies <= 5.0 mg/m³ condensable particulate/grease-laden vapor at 500 CFM and the local Authority Having Jurisdiction (AHJ) approves.'
        },
        {
          title: '6. Flour Pyrolysis PM2.5, Maintenance Cadence & CO Interlocks',
          type: 'action',
          boxText: 'Empty crumb pans daily, vacuum burner air shutters bi-weekly, install wall CO alarms, and interlock gas valves with MUA & exhaust fans.',
          content: 'Semolina and cornmeal falling through wire-mesh conveyor belts undergo continuous starch pyrolysis at 250°C–480°C, emitting respirable PM2.5, irritating acrolein vapor, and combustible duct deposits. Establish four non-negotiable controls: (1) interlock gas solenoids to exhaust and MUA airflow proving switches; (2) maintain 12-inch hood overhangs beyond both open belt portals; (3) clean primary burner air screens every two weeks; and (4) empty lower crumb catch trays every single night alongside calibrated kitchen CO monitors.'
        }
      ],
      conclusion: 'Commercial conveyor pizza ovens stay safe only when exhaust capture, balanced Make-Up Air, clean stoichiometric combustion, and daily crumb-tray hygiene operate together. Auditing your stack geometry against NFPA 96, ANSI Z83.11, UL 710B, OSHA, NIOSH, and ACGIH keeps indoor air breathable through peak Friday rushes.',
      faqs: [
        {
          question: 'What are the OSHA, NIOSH, and ACGIH workplace limits for carbon monoxide?',
          answer: 'OSHA 29 CFR 1910.1000 Table Z-1 sets a legally enforceable 8-hour TWA PEL of 50 ppm. NIOSH recommends a 10-hour TWA REL of 35 ppm with a 200 ppm ceiling limit, and ACGIH sets an 8-hour TWA TLV of 25 ppm.'
        },
        {
          question: 'What does the ANSI Z83.11 800 ppm air-free CO limit mean?',
          answer: 'ANSI Z83.11 / CSA 1.8 caps flue gas carbon monoxide from certified gas foodservice appliances at 800 ppm (0.08%) calculated on an air-free basis (normalized to zero excess dilution air) to prevent dangerous combustion emissions.'
        },
        {
          question: 'What is the UL 710B / EPA Method 202 threshold for ventless conveyor pizza ovens?',
          answer: 'Under UL 710B, NFPA 96, and IMC rules, ventless/recirculating electric cooking systems must emit 5.0 mg/m³ or less of grease-laden condensable particulate vapor when tested via EPA Method 202 at 500 CFM—subject to local AHJ approval.'
        },
        {
          question: 'Why does flour dust spike CO inside gas conveyor pizza ovens?',
          answer: 'Airborne wheat flour, cornmeal, and lint clog burner primary air intake screens, dropping the air-to-gas ratio below stoichiometric 10.5:1. Oxygen starvation creates yellow sooting flames that rapidly elevate CO emissions.'
        },
        {
          question: 'When is a Type I hood mandatory for a conveyor pizza oven?',
          answer: 'Any conveyor oven cooking grease-producing foods (such as pepperoni, sausage, bacon, or fatty cheeses emitting grease-laden smoke) requires a Type I hood with grease baffles and automatic fire suppression under NFPA 96 and IMC Section 507.'
        }
      ],
      relatedTools: [
        { name: 'Commercial Conveyor Pizza Oven Modeler', url: prefixUrl('en', 'commercial-conveyor-pizza-oven-modeler') },
        { name: 'Range Hood Extraction Efficiency Modeler', url: prefixUrl('en', 'range-hood-extraction-efficiency-modeler') },
        { name: 'Gas Stove Benzene & NO2 Calculator', url: prefixUrl('en', 'gas-stove-benzene-no2-calculator') }
      ]
    },
    {
      slug: 'fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide',
      title: 'Fisher & Paykel RGV3 Gas Range Recall (CPSC #26-419): Delayed Ignition, Affected Serials & Free Repair',
      excerpt: 'Official CPSC Recall #26-419 guide covering ~433 U.S. (+70 Canada) Fisher & Paykel 30", 36", and 48" freestanding professional gas ranges (RGV3) with delayed oven ignition, serial prefixes, and free in-home repair steps.',
      date: DATE,
      readTime: '6 min read',
      author: AUTHOR,
      intro: 'On April 16, 2026, the U.S. Consumer Product Safety Commission (CPSC) and Fisher & Paykel announced Recall #26-419 covering approximately 433 freestanding professional gas ranges in the United States (plus 70 in Canada). Because a faulty oven ignitor assembly can delay ignition, raw gas may accumulate inside the oven cavity before suddenly combusting—forcing the oven door open and creating a serious burn hazard.',
      sections: [
        {
          title: '1. Official Scope of CPSC Recall #26-419',
          type: 'regulation',
          boxText: 'Issued April 16, 2026. ~433 units in the U.S. + 70 units in Canada. Stainless steel 30", 36", and 48" RGV3 gas ranges.',
          content: 'Recall #26-419 covers Fisher & Paykel branded 30-inch, 36-inch, and 48-inch stainless-steel freestanding professional gas ranges (RGV3 series) configured for either natural gas or liquid petroleum (LP) gas. Affected units were distributed in both the United States (~433 units) and Canada (~70 units).'
        },
        {
          title: '2. Affected Serial Prefixes & Where to Find the Rating Plate',
          type: 'data',
          boxText: 'Affected serial prefixes: EEV, ERV, EAV, EYV, EUV, ELV, or RFV. Check behind the front kickstrip or rear panel.',
          content: 'To verify whether a range falls under Recall #26-419, locate the appliance rating plate displaying both the model number (RGV3 series) and serial number. On Fisher & Paykel freestanding professional ranges, the plate sits either behind the front lower kickstrip or on the rear panel. Units whose serial numbers begin with EEV, ERV, EAV, EYV, EUV, ELV, or RFV are included in the recall cohort.'
        },
        {
          title: '3. Mechanism of Delayed Ignition & Burn Hazard',
          type: 'science',
          boxText: 'Gas accumulates before delayed ignition triggers a sudden pressure wave that pushes the oven door open.',
          content: 'During normal gas oven operation, the ignitor lights gas immediately as the control valve opens. When delayed ignition occurs, unburned natural gas or LP gas pools inside the sealed oven cavity. Once the ignitor finally sparks or crosses its auto-ignition threshold, rapid deflagration creates a brief pressure spike capable of forcefully popping the oven door open and flashing heat or flame outward toward anyone standing in front of the range.'
        },
        {
          title: '4. Confirmed Incidents & Injury Count',
          type: 'warning',
          boxText: '16 reports in the U.S. and 2 in Canada (18 total), including 1 reported minor burn injury.',
          content: 'At the time of the April 16, 2026 announcement, Fisher & Paykel documented 16 reports of delayed ignition in the United States and 2 in Canada, including at least 1 minor burn injury. Delayed ignition events are unpredictable and can escalate without prior flame odors.'
        },
        {
          title: '5. Immediate Action: Stop Using the Oven (Cooktop Remains Safe)',
          type: 'action',
          boxText: 'Immediately suspend OVEN use only. Surface cooktop burners remain safe to operate while awaiting service.',
          content: 'Owners of affected RGV3 ranges should immediately stop using the gas oven cavity until repaired. Both CPSC and Fisher & Paykel confirm that the stovetop cooktop burners operate independently and remain safe for normal use while you wait for the technician visit.'
        },
        {
          title: '6. How to Claim the Free In-Home Ignitor Inspection & Repair',
          type: 'action',
          boxText: 'Contact Fisher & Paykel directly via its official recall portal to schedule a free in-home ignitor repair.',
          content: 'Document your exact model and serial number from the rating plate, then contact Fisher & Paykel customer support or the official CPSC / Fisher & Paykel recall portal to register your range. Authorized technicians provide a free in-home inspection and replacement/repair of the oven ignitor assembly at zero cost to homeowners.'
        }
      ],
      conclusion: 'Even a small 433-unit recall deserves immediate verification because delayed gas oven ignition can injure anyone opening or standing beside the door. Check your RGV3 serial prefix today, pause oven baking until serviced, and use Fisher & Paykel’s free in-home repair.',
      faqs: [
        {
          question: 'Which serial number prefixes are included in Fisher & Paykel Recall #26-419?',
          answer: 'Affected RGV3 30", 36", and 48" professional gas ranges have serial numbers beginning with EEV, ERV, EAV, EYV, EUV, ELV, or RFV.'
        },
        {
          question: 'Can I still use the stovetop burners on a recalled Fisher & Paykel RGV3 range?',
          answer: 'Yes. The CPSC and Fisher & Paykel advise stopping use of the oven portion only; the surface cooktop burners remain safe to use while awaiting the free repair.'
        },
        {
          question: 'How many ranges were recalled and were any injuries reported?',
          answer: 'About 433 units in the U.S. and 70 in Canada were recalled on April 16, 2026. There were 16 U.S. reports and 2 Canadian reports of delayed ignition, including 1 reported minor burn injury.'
        },
        {
          question: 'Where is the model and serial number rating plate located?',
          answer: 'Check behind the front lower kickstrip or on the rear panel of the stainless-steel freestanding range.'
        },
        {
          question: 'What is the official remedy for Recall #26-419?',
          answer: 'Fisher & Paykel provides a free in-home inspection and repair of the oven ignitor assembly through authorized service technicians.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Gas Stove Benzene & NO2 Calculator', url: prefixUrl('en', 'gas-stove-benzene-no2-calculator') },
        { name: 'Kitchen Hazard Emergency Triage', url: prefixUrl('en', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide',
      title: 'Gourmia Pressure Cooker Safety Warning (CPSC #26-280): Model GPC625 Lid-Opening Burn Hazard & Disposal',
      excerpt: 'Urgent CPSC unilateral Safety Warning #26-280 guide for ~43,500 Gourmia 6-quart GPC625 digital pressure cookers (Best Buy, 2017–2020): lid opens under pressure, concealed float valve, inaccurate fill markings, and why no refund/recall exists.',
      date: DATE,
      readTime: '6 min read',
      author: AUTHOR,
      intro: 'On February 24, 2026, the U.S. Consumer Product Safety Commission (CPSC) bypassed a voluntary joint recall and issued unilateral Safety Warning #26-280 covering approximately 43,500 Gourmia 6-quart digital pressure cookers (Model GPC625). After both importer Steelstone Group LLC (Gourmia) and primary retailer Best Buy declined to agree to an acceptable recall remedy, CPSC urged consumers to stop using and immediately dispose of this cooker.',
      sections: [
        {
          title: '1. Why CPSC Issued a Unilateral Safety Warning (#26-280)',
          type: 'regulation',
          boxText: 'Issued February 24, 2026. ~43,500 Model GPC625 units sold 2017–2020 ($50–$80), primarily at Best Buy.',
          content: 'Standard recalls require agreement between CPSC and manufacturers/retailers on a repair, replacement, or refund. For the 6-quart Gourmia GPC625 digital pressure cooker, neither Steelstone Group LLC (doing business as Gourmia) nor primary retailer Best Buy Co., Inc. agreed to an acceptable recall remedy. CPSC therefore published Safety Warning #26-280 directly to alert households—meaning consumers should not expect a free manufacturer fix or refund program.'
        },
        {
          title: '2. Three Compounding Engineering Hazards in Model GPC625',
          type: 'science',
          boxText: 'Lid unlocks while pressurized + hidden float valve inside handle + inaccurate inner-pot max-fill markings.',
          content: 'CPSC identified three interrelated defects in Model GPC625: (1) the lid can unlock and open while internal steam pressure remains elevated, ejecting scalding broth, chili, or stew; (2) the float valve—the primary visual indicator showing whether a cooker is pressurized—is tucked inside the handle where users cannot easily see it; and (3) inaccurate volume markings inside the inner pot encourage accidental overfilling, worsening vent clogging and pressure surges.'
        },
        {
          title: '3. Documented Severe Second-Degree Burn Injuries',
          type: 'warning',
          boxText: 'Scalding liquid sprays forcefully upon premature opening, causing second-degree burn injuries.',
          content: 'When superheated liquid sits above 100°C (212°F) inside a sealed vessel and pressure suddenly drops because a lid rotates open, flash-boiling erupts violently across faces, torsos, chests, and forearms. CPSC confirmed multiple incident reports involving pressurized ejection of hot contents causing severe second-degree burns.'
        },
        {
          title: '4. How to Identify Your Cooker (Model Label & Years Sold)',
          type: 'data',
          boxText: 'Check the bottom/side nameplate for "Gourmia" and model "GPC625" (6-quart digital cooker, 2017–2020).',
          content: 'Inspect the rating sticker on the base or rear housing of your electric countertop pressure cooker. Units displaying brand "Gourmia" and model number "GPC625"—sold mainly at Best Buy stores, online, and secondary retailers between 2017 and 2020 for $50 to $80—are covered by Warning #26-280. (Note: do not confuse GPC625 with the separate late-2026 Gourmia GTF7530 air fryer oven recall #27-069.)'
        },
        {
          title: '5. Immediate Action: Stop Using, Cut Cord & Never Resell or Donate',
          type: 'action',
          boxText: 'Dispose of GPC625 safely immediately. Do NOT give it away, donate it to thrift stores, or sell it online.',
          content: 'Because no repair kit or refund remedy was agreed, CPSC explicitly advises owners to stop using the GPC625 immediately and dispose of it safely (follow local e-waste/small-appliance recycling rules). Do not pass it to relatives, donate it to charity shops, or resell it secondhand—secondary buyers rarely see unilateral safety warnings.'
        },
        {
          title: '6. What to Look For in a Safe Replacement Pressure Cooker',
          type: 'action',
          boxText: 'Require UL 136 / ANSI safety listing, exposed top-lid float pin, redundant locking interlocks, and verified fill lines.',
          content: 'When replacing a retired electric pressure cooker, verify third-party UL 136 certification, a clearly visible top-mounted red/silver float valve pin, an independent lid-locking pin that physically blocks rotation under pressure, and easy-to-read etched MAX-fill lines (never exceed 2/3 full for solids or 1/2 full for foaming legumes and grains).'
        }
      ],
      conclusion: 'Unilateral CPSC safety warnings signal serious, unresolved hazards with no manufacturer recall remedy. If a Gourmia GPC625 sits in your pantry or basement, unplug it, discard it responsibly, and never donate it into another family’s kitchen.',
      faqs: [
        {
          question: 'Why is Gourmia GPC625 a CPSC "Safety Warning" instead of a voluntary recall?',
          answer: 'Because importer Steelstone Group LLC (Gourmia) and primary retailer Best Buy Co., Inc. refused to agree to an acceptable recall remedy, CPSC issued unilateral Safety Warning #26-280 on February 24, 2026 urging immediate disposal.'
        },
        {
          question: 'What makes the Gourmia GPC625 pressure cooker dangerous?',
          answer: 'The lid can open while the unit is still pressurized (ejecting scalding contents), the float valve is concealed inside the handle making pressure hard to see, and inaccurate inner-pot volume markings risk overfilling.'
        },
        {
          question: 'Is there a refund or free replacement for the Gourmia GPC625?',
          answer: 'No voluntary recall remedy was agreed as of Warning #26-280; CPSC directs consumers to stop using and safely dispose of the unit.'
        },
        {
          question: 'Can I donate or sell my Gourmia GPC625 instead of throwing it away?',
          answer: 'No. Never donate, gift, or resell a product flagged under a CPSC unilateral safety warning for severe second-degree burn hazards.'
        },
        {
          question: 'How is GPC625 different from the Gourmia GTF7530 recall?',
          answer: 'GPC625 (#26-280, Feb 24, 2026) is a 6-quart electric pressure cooker (~43,500 units sold 2017–2020) with a pressurized lid-opening hazard, whereas GTF7530 (#27-069) is a separate air fryer oven recall.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Pressure Cooker & Instant Pot Simulator', url: prefixUrl('en', 'pressure-cooker-instant-pot-safety-simulator') },
        { name: 'Instant Pot Pressure Release Checker', url: prefixUrl('en', 'instant-pot-pressure-release-checker') }
      ]
    }
  ],

  es: [
    {
      slug: 'commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide',
      title: 'Seguridad en Hornos de Cinta para Pizza: Límites de CO (OSHA/NIOSH/ACGIH), NFPA 96 y ANSI Z83.11',
      excerpt: 'Guía técnica de ventilación y combustión para hornos de cinta de pizza: OSHA 50 ppm PEL, NIOSH 35 ppm REL, ACGIH 25 ppm TLV, ANSI Z83.11 (800 ppm CO libre de aire), UL 710B / Método EPA 202 y PM2.5 de harina.',
      date: DATE,
      readTime: '9 min de lectura',
      author: AUTHOR,
      intro: 'Los hornos de cinta comerciales hornean cientos de pizzas por hora a través de aberturas de entrada y salida permanentemente abiertas. Esa geometría descarga chorros convectivos de calor hacia la cocina y, cuando la harina obstruye los quemadores o falta aire de reposición (MUA), el monóxido de carbono (CO) puede acumularse silenciosamente. Cumplir NFPA 96, IMC 507, ANSI Z83.11 / CSA 1.8, UL 710B, OSHA, NIOSH y ACGIH protege al personal.',
      sections: [
        {
          title: '1. Penachos en Bocas Abiertas y Ganancia de Calor Sensible',
          type: 'science',
          boxText: 'Los sopladores de aire forzado (1.500–3.500 FPM) vierten 100.000–195.000+ BTU/h a través de aberturas permanentes.',
          content: 'A diferencia de los hornos de piso cerrados, los hornos de cinta operan con portales siempre abiertos. La flotabilidad entre 230°C–480°C internos y 22°C ambientales, sumada a chorros de alta velocidad, expulsa penachos por encima de 300 FPM. Un vuelo estándar de 6 pulgadas suele derramar calor hacia los pizzeros; se exige un mínimo de 12 pulgadas más allá de los extremos.'
        },
        {
          title: '2. OSHA PEL (50 ppm), NIOSH REL (35 ppm) y ACGIH TLV (25 ppm)',
          type: 'regulation',
          boxText: 'OSHA Tabla Z-1: 50 ppm (TWA 8 h). NIOSH REL: 35 ppm (TWA 10 h; techo 200 ppm). ACGIH TLV: 25 ppm (TWA 8 h).',
          content: 'Los límites ocupacionales para CO se dividen en tres umbrales: el PEL legal de OSHA (29 CFR 1910.1000 Tabla Z-1) es 50 ppm como media de 8 horas; NIOSH recomienda un REL más estricto de 35 ppm (TWA 10 horas, techo de 200 ppm); y ACGIH publica un TLV de 25 ppm (TWA 8 horas). En turnos de gran demanda con mala extracción, este gas inodoro provoca cefaleas, mareos, náuseas y pérdida de juicio.'
        },
        {
          title: '3. ANSI Z83.11 / CSA 1.8 y Obstrucción de Quemadores por Harina',
          type: 'regulation',
          boxText: 'Los equipos certificados a gas deben emitir <= 800 ppm (0,08%) de CO libre de aire. Los filtros sucios superan 880 ppm.',
          content: 'La norma ANSI Z83.11 / CSA 1.8 limita el CO en humos de equipos comerciales a gas a 800 ppm (0,08%) en base libre de aire. Un quemador azul limpio (10,5:1) suele emitir <25 ppm. Sin embargo, el polvo de harina y la pelusa obstruyen las tomas de aire primario: una restricción del 15%–30% vuelve la llama amarilla y multiplica la producción de CO hasta 14,5×.'
        },
        {
          title: '4. Presión Negativa en Cocina y Retroceso de Tiro (Backdrafting)',
          type: 'warning',
          boxText: 'Un aporte de aire MUA inferior al 80% genera presión negativa (-0,05 a -0,20 in w.c.) que invierte la chimenea.',
          content: 'Campanas, lavavajillas y extractores retiran miles de CFM de la cocina. Si el sistema de aire de reposición (MUA) es insuficiente o se apaga en invierno, el vacío supera la tirada térmica natural de los cortatiros y succiona los gases de combustión tóxicos hacia el interior de la pizzería.'
        },
        {
          title: '5. Campanas NFPA 96 Tipo I vs. Tipo II y UL 710B (Método EPA 202)',
          type: 'data',
          boxText: 'Las carnes grasas exigen campana Tipo I. Los sistemas UL 710B sin conducto exigen <= 5,0 mg/m³ a 500 CFM (EPA 202).',
          content: 'Conforme a NFPA 96 Sección 5.1 e IMC 507, hornear pepperoni, salchicha o tocino genera aerosoles de grasa que obligan a instalar campana Tipo I con filtros deflectores y supresión automática UL 300. Las campanas Tipo II o sistemas catalíticos UL 710B solo aplican cuando el ensayo EPA Método 202 confirma <= 5,0 mg/m³ a 500 CFM y la autoridad local lo aprueba.'
        },
        {
          title: '6. Pirólisis de Harina PM2.5, Mantenimiento e Interbloqueo',
          type: 'action',
          boxText: 'Vacíe bandejas a diario, aspire quemadores cada 2 semanas, instale detectores CO y enclave el gas al extractor.',
          content: 'La sémola y harina de maíz que caen bajo la cinta sufren pirólisis a 250°C–480°C, liberando PM2.5, acroleína irritante y depósitos combustibles en conductos. Mantenga cuatro controles obligatorios: interbloqueo eléctrico entre gas/extracción/MUA, voladizo de 12 pulgadas, limpieza quincenal de admisiones y vaciado nocturno diario de bandejas.'
        }
      ],
      conclusion: 'La seguridad en hornos de cinta requiere equilibrio entre captura en campana, aire de reposición MUA, combustión estequiométrica azul y limpieza diaria de residuos de harina conforme a NFPA 96, ANSI Z83.11, UL 710B y OSHA.',
      faqs: [
        {
          question: '¿Cuáles son los límites de CO de OSHA, NIOSH y ACGIH?',
          answer: 'OSHA fija un PEL legal de 50 ppm (TWA 8 h, 29 CFR 1910.1000 Tabla Z-1). NIOSH recomienda 35 ppm (TWA 10 h, techo 200 ppm) y ACGIH establece un TLV de 25 ppm (TWA 8 h).'
        },
        {
          question: '¿Qué significa el límite de 800 ppm libre de aire de ANSI Z83.11?',
          answer: 'ANSI Z83.11 / CSA 1.8 exige que los equipos comerciales a gas certificados emitan como máximo 800 ppm (0,08%) de CO en base libre de aire para evitar emisiones tóxicas.'
        },
        {
          question: '¿Cuál es el límite UL 710B / Método EPA 202 para hornos sin conducto?',
          answer: 'Los sistemas eléctricos con recirculación deben emitir <= 5,0 mg/m³ de vapor condensable con grasa a 500 CFM según el Método EPA 202, siempre sujetos a aprobación local.'
        },
        {
          question: '¿Por qué el polvo de harina dispara el CO en quemadores a gas?',
          answer: 'Obstruye la entrada de aire primario y reduce la mezcla por debajo de 10,5:1, produciendo llamas amarillas incompletas que multiplican el CO.'
        },
        {
          question: '¿Cuándo es obligatoria una campana Tipo I según NFPA 96?',
          answer: 'Siempre que se cocinen ingredientes que liberen humo o grasa (como pepperoni, salchicha o tocino), requiriendo filtros certificados y supresión UL 300.'
        }
      ],
      relatedTools: [
        { name: 'Simulador de Hornos de Cinta para Pizza', url: prefixUrl('es', 'commercial-conveyor-pizza-oven-modeler') },
        { name: 'Eficiencia de Extracción de Campana', url: prefixUrl('es', 'range-hood-extraction-efficiency-modeler') },
        { name: 'Calculadora de Benceno y NO2 en Gas', url: prefixUrl('es', 'gas-stove-benzene-no2-calculator') }
      ]
    },
    {
      slug: 'fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide',
      title: 'Retirada Fisher & Paykel RGV3 (CPSC #26-419): Ignición Retardada, Series Afectadas y Reparación Gratis',
      excerpt: 'Guía oficial de la retirada CPSC #26-419 (~433 cocinas en EE. UU. y 70 en Canadá) de modelos profesionales Fisher & Paykel RGV3 de 30", 36" y 48" por ignición retardada del horno.',
      date: DATE,
      readTime: '6 min de lectura',
      author: AUTHOR,
      intro: 'El 16 de abril de 2026, la CPSC y Fisher & Paykel anunciaron la retirada #26-419 que afecta a unas 433 cocinas profesionales independientes de gas en EE. UU. (y 70 en Canadá). Un defecto de ignición retardada puede acumular gas en la cavidad del horno y abrir bruscamente la puerta al inflamarse, generando riesgo de quemaduras.',
      sections: [
        {
          title: '1. Alcance Oficial de la Retirada CPSC #26-419',
          type: 'regulation',
          boxText: 'Emitida el 16 de abril de 2026. ~433 unidades en EE. UU. + 70 en Canadá. Serie profesional RGV3 (30", 36" y 48").',
          content: 'La retirada abarca cocinas independientes de acero inoxidable Fisher & Paykel de 30, 36 y 48 pulgadas (modelos RGV3) configuradas para gas natural o gas LP.'
        },
        {
          title: '2. Prefijos de Serie Afectados y Ubicación de la Placa',
          type: 'data',
          boxText: 'Prefijos afectados: EEV, ERV, EAV, EYV, EUV, ELV o RFV. Revise detrás del zócalo frontal o panel trasero.',
          content: 'Busque la placa de características detrás del zócalo frontal inferior o en el panel posterior del equipo. Si el número de serie empieza por EEV, ERV, EAV, EYV, EUV, ELV o RFV, su unidad está incluida.'
        },
        {
          title: '3. Mecanismo de Ignición Retardada y Riesgo de Quemadura',
          type: 'science',
          boxText: 'El gas acumulado se enciende súbitamente, generando una onda de presión que abre la puerta del horno.',
          content: 'Si el encendedor tarda en inflamar el gas liberado, este se acumula dentro de la cámara cerrada. Al encenderse de golpe, la deflagración puede empujar la puerta violentamente y proyectar calor hacia el usuario.'
        },
        {
          title: '4. Incidentes y Lesiones Confirmadas',
          type: 'warning',
          boxText: '16 reportes en EE. UU. y 2 en Canadá (18 totales), incluida 1 quemadura leve.',
          content: 'Al anunciarse la retirada el 16 de abril de 2026, se registraban 16 avisos en EE. UU. y 2 en Canadá con 1 lesión leve por quemadura.'
        },
        {
          title: '5. Acción Inmediata: Detenga Solo el Horno (Quemadores Seguros)',
          type: 'action',
          boxText: 'Suspenda de inmediato el uso del HORNO. Los quemadores superiores siguen siendo seguros.',
          content: 'No utilice la cavidad del horno hasta completar la reparación técnica. Tanto CPSC como Fisher & Paykel confirman que los quemadores de la encimera funcionan de manera independiente y segura.'
        },
        {
          title: '6. Cómo Solicitar la Reparación Gratuita a Domicilio',
          type: 'action',
          boxText: 'Registre su serie en el portal oficial de Fisher & Paykel para recibir inspección y reparación gratuita.',
          content: 'Anote modelo y serie exactos y contacte con soporte de Fisher & Paykel para programar la sustitución o reparación gratuita del conjunto encendedor en su domicilio.'
        }
      ],
      conclusion: 'Compruebe hoy el prefijo de serie de su cocina RGV3. Si coincide, deje de usar el horno y programe la reparación gratuita oficial.',
      faqs: [
        {
          question: '¿Qué prefijos de serie están incluidos en CPSC #26-419?',
          answer: 'Las cocinas RGV3 cuyos números de serie empiezan con EEV, ERV, EAV, EYV, EUV, ELV o RFV.'
        },
        {
          question: '¿Puedo seguir usando los quemadores superiores?',
          answer: 'Sí. Debe dejar de usar únicamente el horno; la parte superior a gas sigue siendo segura mientras espera la reparación.'
        },
        {
          question: '¿Cuántas unidades y reportes hubo en total?',
          answer: 'Aproximadamente 433 en EE. UU. y 70 en Canadá, con 16 reportes en EE. UU., 2 en Canadá y 1 quemadura leve.'
        },
        {
          question: '¿Dónde está la placa de modelo y serie?',
          answer: 'Detrás del zócalo frontal inferior o en el panel posterior de la cocina.'
        },
        {
          question: '¿Cuál es la solución ofrecida por el fabricante?',
          answer: 'Una inspección y reparación gratuita a domicilio del sistema de encendido del horno.'
        }
      ],
      relatedTools: [
        { name: 'Escáner de Retiradas de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Calculadora de Benceno y NO2 en Gas', url: prefixUrl('es', 'gas-stove-benzene-no2-calculator') },
        { name: 'Triaje de Emergencias en Cocina', url: prefixUrl('es', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide',
      title: 'Alerta de Seguridad Gourmia GPC625 (CPSC #26-280): Apertura bajo Presión y Desecho Inmediato',
      excerpt: 'Advertencia unilateral CPSC #26-280 sobre ~43.500 ollas a presión digitales Gourmia GPC625 de 6 cuartos (Best Buy, 2017–2020): riesgo de quemaduras de segundo grado, válvula oculta y ausencia de reembolso.',
      date: DATE,
      readTime: '6 min de lectura',
      author: AUTHOR,
      intro: 'El 24 de febrero de 2026, la CPSC emitió la advertencia unilateral de seguridad #26-280 para unas 43.500 ollas a presión digitales Gourmia GPC625 de 6 cuartos. Dado que ni Steelstone Group LLC ni Best Buy aceptaron acordar un programa voluntario de retirada, la CPSC pidió desechar inmediatamente este equipo.',
      sections: [
        {
          title: '1. Por Qué Es una Advertencia Unilateral (#26-280)',
          type: 'regulation',
          boxText: 'Emitida el 24 de febrero de 2026. ~43.500 unidades vendidas 2017–2020 ($50–$80), principalmente en Best Buy.',
          content: 'Al no llegar a un acuerdo de retirada con Steelstone Group LLC (Gourmia) ni Best Buy Co., Inc., la CPSC emitió una advertencia directa sin programa voluntario de reembolso ni kit de reparación.'
        },
        {
          title: '2. Tres Fallos de Diseño Combinados en GPC625',
          type: 'science',
          boxText: 'Tapa que se abre con presión + válvula flotante oculta en el asa + marcas internas de llenado inexactas.',
          content: 'La tapa puede abrirse mientras persiste presión interna, la válvula flotante que indica presión se oculta dentro del asa dificultando su lectura y las marcas interiores de volumen son imprecisas, favoreciendo el sobrellenado.'
        },
        {
          title: '3. Lesiones Confirmadas por Quemaduras de Segundo Grado',
          type: 'warning',
          boxText: 'La descompresión súbita proyecta líquidos hirviendo y causa quemaduras graves de segundo grado.',
          content: 'Al liberarse repentinamente líquidos sobrecalentados por encima de 100°C, la ebullición instantánea expulsa comida y vapor hacia el rostro, pecho y brazos. La CPSC confirmó quemaduras de segundo grado.'
        },
        {
          title: '4. Cómo Identificar el Modelo GPC625',
          type: 'data',
          boxText: 'Verifique en la etiqueta inferior la marca "Gourmia" y el modelo "GPC625" (6 cuartos, 2017–2020).',
          content: 'Revise la base o parte trasera del cuerpo eléctrico. No confunda GPC625 (#26-280) con la freidora de aire Gourmia GTF7530 (#27-069), que corresponde a una retirada distinta.'
        },
        {
          title: '5. Qué Hacer Hoy: Desechar y Nunca Donar ni Revender',
          type: 'action',
          boxText: 'Deje de usarla y deséchela conforme a residuos electrónicos. No la done ni venda de segunda mano.',
          content: 'Al no existir reembolso ni reparación acordada, desenchufe el aparato y llévelo al punto de reciclaje correspondiente. No lo regale ni lo entregue a tiendas benéficas.'
        },
        {
          title: '6. Claves para Elegir un Reemplazo Seguro',
          type: 'action',
          boxText: 'Busque certificación UL 136, válvula flotante visible en la tapa, bloqueo mecánico redundante y marcas claras.',
          content: 'Al sustituirla, verifique válvula superior visible, pasador de bloqueo bajo presión y líneas grabadas de llenado máximo (2/3 sólidos; 1/2 legumbres espumosas).'
        }
      ],
      conclusion: 'Las advertencias unilaterales de la CPSC reflejan riesgos graves sin remediación voluntaria. Si posee una Gourmia GPC625, retírela hoy mismo de su cocina.',
      faqs: [
        {
          question: '¿Por qué es una advertencia (#26-280) y no una retirada voluntaria?',
          answer: 'Porque Steelstone Group LLC (Gourmia) y Best Buy no aceptaron una solución aceptable para la CPSC, por lo que esta emitió la alerta directa el 24 de febrero de 2026.'
        },
        {
          question: '¿Cuál es el defecto principal de la Gourmia GPC625?',
          answer: 'La tapa puede abrirse con presión interna, la válvula flotante está oculta en el asa y las marcas internas de volumen son inexactas.'
        },
        {
          question: '¿Existe reembolso o reparación gratuita?',
          answer: 'No. No se acordó ningún remedio voluntario; la CPSC insta a desechar la unidad de inmediato.'
        },
        {
          question: '¿Puedo donar o revender la olla GPC625?',
          answer: 'No. Nunca done ni revenda un producto con advertencia unilateral de quemaduras graves.'
        },
        {
          question: '¿Es lo mismo que la retirada Gourmia GTF7530?',
          answer: 'No. GPC625 (#26-280) es una olla a presión eléctrica de 6 cuartos; GTF7530 (#27-069) es un horno freidora de aire distinto.'
        }
      ],
      relatedTools: [
        { name: 'Escáner de Retiradas de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Simulador de Olla a Presión', url: prefixUrl('es', 'pressure-cooker-instant-pot-safety-simulator') },
        { name: 'Verificador de Liberación de Presión', url: prefixUrl('es', 'instant-pot-pressure-release-checker') }
      ]
    }
  ],

  pt: [
    {
      slug: 'commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide',
      title: 'Segurança em Fornos de Esteira para Pizza: Limites de CO (OSHA/NIOSH/ACGIH), NFPA 96 e ANSI Z83.11',
      excerpt: 'Guia técnico de ventilação e combustão para fornos de esteira: OSHA 50 ppm PEL, NIOSH 35 ppm REL, ACGIH 25 ppm TLV, ANSI Z83.11 (800 ppm CO livre de ar), UL 710B / EPA 202 e PM2.5 de farinha.',
      date: DATE,
      readTime: '9 min de leitura',
      author: AUTHOR,
      intro: 'Fornos de esteira comerciais assam centenas de pizzas por hora com aberturas permanentemente abertas. Isso lança plumas convectivas intensas na cozinha — e, se farinha obstruir os queimadores ou faltar ar de reposição (MUA), o monóxido de carbono (CO) pode se acumular silenciosamente. Seguir NFPA 96, IMC 507, ANSI Z83.11 / CSA 1.8, UL 710B, OSHA, NIOSH e ACGIH protege a equipe.',
      sections: [
        {
          title: '1. Plumas em Bocas Abertas e Ganho de Calor Sensível',
          type: 'science',
          boxText: 'Sopradores de ar forçado (1.500–3.500 FPM) descarregam 100.000–195.000+ BTU/h por aberturas permanentes.',
          content: 'Ao contrário dos fornos de lastro fechados, os fornos de esteira mantêm entrada e saída sempre abertas. A diferença térmica entre 230°C–480°C internos e 22°C ambientes expulsa plumas acima de 300 FPM, exigindo abas de coifa de no mínimo 12 polegadas além da esteira.'
        },
        {
          title: '2. OSHA PEL (50 ppm), NIOSH REL (35 ppm) e ACGIH TLV (25 ppm)',
          type: 'regulation',
          boxText: 'OSHA Tabela Z-1: 50 ppm (TWA 8 h). NIOSH REL: 35 ppm (TWA 10 h; teto 200 ppm). ACGIH TLV: 25 ppm (TWA 8 h).',
          content: 'A OSHA define PEL legal de 50 ppm (TWA 8 h, 29 CFR 1910.1000 Tabela Z-1); a NIOSH recomenda REL de 35 ppm (TWA 10 h, teto 200 ppm); e a ACGIH estabelece TLV de 25 ppm (TWA 8 h). Turnos intensos sem ventilação adequada elevam a carboxiemoglobina e causam dores de cabeça, tontura e náusea.'
        },
        {
          title: '3. ANSI Z83.11 / CSA 1.8 e Entupimento por Farinha',
          type: 'regulation',
          boxText: 'Equipamentos certificados a gás devem emitir <= 800 ppm (0,08%) de CO livre de ar. Filtros sujos ultrapassam 880 ppm.',
          content: 'A norma ANSI Z83.11 / CSA 1.8 limita o CO de chaminé a 800 ppm (0,08%) em base livre de ar. Queimadores limpos (10,5:1) mantêm chama azul (<25 ppm). Poeira de farinha e fiapos bloqueiam o ar primário, gerando chama amarela e multiplicando o CO em até 14,5×.'
        },
        {
          title: '4. Pressão Negativa e Retorno de Gases (Backdrafting)',
          type: 'warning',
          boxText: 'MUA abaixo de 80% gera pressão negativa (-0,05 a -0,20 in w.c.) que reverte a tiragem da chaminé.',
          content: 'Exaustores retiram milhares de CFM da cozinha. Sem reposição equilibrada (MUA), o vácuo supera a tiragem natural e puxa os gases tóxicos da combustão de volta à zona de respiração dos funcionários.'
        },
        {
          title: '5. Coifas NFPA 96 Tipo I vs. Tipo II e UL 710B (EPA 202)',
          type: 'data',
          boxText: 'Carnes gordurosas exigem coifa Tipo I. Sistemas UL 710B sem duto exigem <= 5,0 mg/m³ a 500 CFM (EPA 202).',
          content: 'Pela NFPA 96 Seção 5.1 e IMC 507, pizzas com pepperoni, calabresa ou bacon exigem coifa Tipo I com filtros de gordura e supressão UL 300. Coifas Tipo II ou equipamentos UL 710B valem apenas quando EPA Método 202 comprova <= 5,0 mg/m³ a 500 CFM e há aprovação local.'
        },
        {
          title: '6. Pirólise de Farinha PM2.5, Manutenção e Intertravamento',
          type: 'action',
          boxText: 'Esvazie bandejas diariamente, limpe queimadores a cada 15 dias, use alarmes de CO e intertrave gás/exaustão.',
          content: 'A farinha caída nas bandejas inferiores sofre pirólise a 250°C–480°C, gerando PM2.5, acroleína e depósitos inflamáveis nos dutos. Adote intertravamento gás/MUA, abas de 12 polegadas, limpeza quinzenal de filtros e remoção diária de migalhas.'
        }
      ],
      conclusion: 'A segurança depende da soma entre coifa Tipo I, ar de reposição MUA equilibrado, chama azul estequiométrica e remoção diária de farinha conforme NFPA 96, ANSI Z83.11, UL 710B e OSHA.',
      faqs: [
        {
          question: 'Quais os limites de CO da OSHA, NIOSH e ACGIH?',
          answer: 'OSHA PEL: 50 ppm (TWA 8 h, 29 CFR 1910.1000). NIOSH REL: 35 ppm (TWA 10 h; teto 200 ppm). ACGIH TLV: 25 ppm (TWA 8 h).'
        },
        {
          question: 'O que significa 800 ppm livre de ar na ANSI Z83.11?',
          answer: 'A ANSI Z83.11 / CSA 1.8 limita o CO na chaminé de equipamentos comerciais a gás a 800 ppm (0,08%) sem ar de diluição.'
        },
        {
          question: 'Qual o limite UL 710B / EPA Método 202 para fornos sem duto?',
          answer: 'Sistemas elétricos recirculantes devem emitir <= 5,0 mg/m³ de vapor condensável de gordura a 500 CFM (sujeito à autoridade local).'
        },
        {
          question: 'Por que poeira de farinha eleva o CO em fornos a gás?',
          answer: 'Bloqueia o ar primário abaixo da razão 10,5:1, criando chama amarela com combustão incompleta e altos níveis de CO.'
        },
        {
          question: 'Quando a coifa Tipo I é obrigatória pela NFPA 96?',
          answer: 'Sempre que houver vapor ou fumaça de gordura animal (pepperoni, calabresa, bacon), exigindo filtros e supressão UL 300.'
        }
      ],
      relatedTools: [
        { name: 'Simulador de Fornos de Esteira para Pizza', url: prefixUrl('pt', 'commercial-conveyor-pizza-oven-modeler') },
        { name: 'Eficiência de Extração de Coifa', url: prefixUrl('pt', 'range-hood-extraction-efficiency-modeler') },
        { name: 'Calculadora de Benzeno e NO2 em Gás', url: prefixUrl('pt', 'gas-stove-benzene-no2-calculator') }
      ]
    },
    {
      slug: 'fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide',
      title: 'Recall Fisher & Paykel RGV3 (CPSC #26-419): Ignição Atrasada, Séries Afetadas e Reparo Grátis',
      excerpt: 'Guia oficial do recall CPSC #26-419 (~433 fogões nos EUA e 70 no Canadá) das linhas profissionais Fisher & Paykel RGV3 de 30", 36" e 48" por ignição atrasada do forno.',
      date: DATE,
      readTime: '6 min de leitura',
      author: AUTHOR,
      intro: 'Em 16 de abril de 2026, a CPSC e a Fisher & Paykel emitiram o Recall #26-419 cobrindo cerca de 433 fogões profissionais a gás nos EUA (mais 70 no Canadá). A ignição atrasada do forno permite acúmulo de gás e abertura súbita da porta por combustão, gerando risco de queimaduras.',
      sections: [
        {
          title: '1. Escopo Oficial do Recall CPSC #26-419',
          type: 'regulation',
          boxText: 'Emitido em 16 de abril de 2026. ~433 unidades nos EUA + 70 no Canadá. Série RGV3 (30", 36" e 48").',
          content: 'Abrange fogões profissionais autoportantes de aço inox Fisher & Paykel RGV3 de 30, 36 e 48 polegadas (gás natural ou LP).'
        },
        {
          title: '2. Prefixos de Série e Local da Plaqueta',
          type: 'data',
          boxText: 'Prefixos afetados: EEV, ERV, EAV, EYV, EUV, ELV ou RFV. Verifique atrás do rodapé frontal ou painel traseiro.',
          content: 'Confirme modelo e número de série na plaqueta traseira ou atrás do rodapé inferior frontal. Todos os prefixos listados integram o lote afetado.'
        },
        {
          title: '3. Mecanismo de Ignição Atrasada',
          type: 'science',
          boxText: 'O gás acumulado inflama de uma vez e empurra a porta do forno abruptamente.',
          content: 'Se o acendedor atrasa, o gás não queimado enche a cavidade antes de inflamar, gerando onda de pressão capaz de abrir a porta com força.'
        },
        {
          title: '4. Incidentes e Ferimentos',
          type: 'warning',
          boxText: '16 relatos nos EUA e 2 no Canadá (18 no total), incluindo 1 queimadura leve.',
          content: 'Até a data do anúncio, haviam sido registrados 16 incidentes nos EUA e 2 no Canadá, com 1 queimadura leve confirmada.'
        },
        {
          title: '5. Ação Imediata: Pare o Uso do Forno (Bocas Seguras)',
          type: 'action',
          boxText: 'Interrompa imediatamente apenas o FORNO. Os queimadores superiores permanecem seguros.',
          content: 'Suspenda assamentos no forno até o reparo técnico. A mesa de queimadores superiores pode continuar sendo utilizada normalmente.'
        },
        {
          title: '6. Como Solicitar o Reparo Gratuito em Domicílio',
          type: 'action',
          boxText: 'Cadastre seu número de série no portal oficial da Fisher & Paykel para inspeção e reparo grátis.',
          content: 'Entre em contato com o suporte oficial para agendar visita técnica gratuita e reparo do conjunto acendedor do forno.'
        }
      ],
      conclusion: 'Verifique hoje o prefixo de série do seu RGV3 e acione o reparo gratuito antes de voltar a usar o forno.',
      faqs: [
        {
          question: 'Quais prefixos de série fazem parte do Recall #26-419?',
          answer: 'EEV, ERV, EAV, EYV, EUV, ELV e RFV nos fogões profissionais RGV3 de 30", 36" e 48".'
        },
        {
          question: 'Posso continuar usando as bocas superiores?',
          answer: 'Sim. Apenas o uso do forno deve ser suspenso até o reparo.'
        },
        {
          question: 'Quantas unidades foram afetadas?',
          answer: 'Cerca de 433 nos EUA e 70 no Canadá, com 18 relatos e 1 queimadura leve.'
        },
        {
          question: 'Onde fica a plaqueta de identificação?',
          answer: 'Atrás do rodapé frontal ou no painel traseiro do fogão.'
        },
        {
          question: 'Qual é o remédio oferecido?',
          answer: 'Inspeção e reparo gratuitos em domicílio do acendedor do forno.'
        }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Calculadora de Benzeno e NO2 em Gás', url: prefixUrl('pt', 'gas-stove-benzene-no2-calculator') },
        { name: 'Triagem de Emergências na Cozinha', url: prefixUrl('pt', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide',
      title: 'Alerta de Segurança Gourmia GPC625 (CPSC #26-280): Abertura sob Pressão e Descarte Imediato',
      excerpt: 'Aviso unilateral CPSC #26-280 para ~43.500 panelas de pressão digitais Gourmia GPC625 de 6 qt (Best Buy, 2017–2020): queimaduras de 2º grau, válvula oculta e ausência de reembolso.',
      date: DATE,
      readTime: '6 min de leitura',
      author: AUTHOR,
      intro: 'Em 24 de fevereiro de 2026, a CPSC emitiu o Alerta Unilateral de Segurança #26-280 para cerca de 43.500 panelas de pressão digitais Gourmia GPC625. Como a Steelstone Group LLC e a Best Buy não aceitaram um recall voluntário aceitável, a CPSC orientou o descarte imediato.',
      sections: [
        {
          title: '1. Por Que É um Alerta Unilateral (#26-280)',
          type: 'regulation',
          boxText: 'Emitido em 24 de fevereiro de 2026. ~43.500 unidades vendidas entre 2017–2020 ($50–$80), sobretudo na Best Buy.',
          content: 'Sem acordo de recall com Steelstone Group LLC (Gourmia) nem Best Buy Co., Inc., não há reembolso ou reparo voluntário aprovado pela CPSC.'
        },
        {
          title: '2. Três Defeitos Combinados no Modelo GPC625',
          type: 'science',
          boxText: 'Tampa abre sob pressão + válvula flutuante oculta na alça + marcações internas de volume imprecisas.',
          content: 'A tampa pode destravar com pressão ativa, o pino flutuante fica escondido na alça e os traços internos de capacidade induzem enchimento excessivo.'
        },
        {
          title: '3. Queimaduras Graves de Segundo Grau',
          type: 'warning',
          boxText: 'A abertura precoce ejeta líquido fervente com risco de queimaduras de segundo grado.',
          content: 'Líquidos acima de 100°C entram em ebulição súbita ao perder pressão, atingindo rosto, tronco e braços. A CPSC confirmou queimaduras de segundo grau.'
        },
        {
          title: '4. Como Identificar a Panela GPC625',
          type: 'data',
          boxText: 'Verifique a etiqueta inferior: marca "Gourmia" e modelo "GPC625" (6 qt, 2017–2020).',
          content: 'Não confunda com o recall separado da air fryer oven Gourmia GTF7530 (#27-069).'
        },
        {
          title: '5. Ação Imediata: Descarte e Não Doe nem Revenda',
          type: 'action',
          boxText: 'Pare o uso e descarte conforme lixo eletrônico. Não revenda nem doe.',
          content: 'Sem programa oficial de reparo ou devolução, encaminhe o equipamento diretamente para descarte seguro.'
        },
        {
          title: '6. O Que Exigir em uma Substituta Segura',
          type: 'action',
          boxText: 'Certificação UL 136, válvula flutuante visível na tampa, trava mecânica redundante e marcas claras.',
          content: 'Prefira panelas com pino indicador visível no topo, trava física sob pressão e limite máximo gravado (2/3 sólidos; 1/2 grãos espumosos).'
        }
      ],
      conclusion: 'Alertas unilaterais indicam perigo grave sem remediação voluntária. Se tiver uma Gourmia GPC625, descarte-a com segurança hoje.',
      faqs: [
        {
          question: 'Por que a GPC625 tem um Alerta (#26-280) e não um recall voluntário?',
          answer: 'Porque Steelstone Group LLC (Gourmia) e Best Buy recusaram uma solução aceitável, levando a CPSC a emitir o alerta direto em 24/02/2026.'
        },
        {
          question: 'Qual o risco da Gourmia GPC625?',
          answer: 'A tampa pode abrir ainda pressurizada, a válvula flutuante fica oculta na alça e as marcações de volume são imprecisas.'
        },
        {
          question: 'Existe reembolso ou troca gratuita?',
          answer: 'Não. Não houve acordo de recall; a recomendação é parar de usar e descartar.'
        },
        {
          question: 'Posso doar ou vender a panela usada?',
          answer: 'Não. Nunca doe ou revenda um produto sob alerta unilateral de queimaduras graves.'
        },
        {
          question: 'GPC625 é o mesmo recall que Gourmia GTF7530?',
          answer: 'Não. GPC625 (#26-280) é panela de pressão elétrica; GTF7530 (#27-069) é um forno air fryer separado.'
        }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Simulador de Panela de Pressão', url: prefixUrl('pt', 'pressure-cooker-instant-pot-safety-simulator') },
        { name: 'Verificador de Liberação de Pressão', url: prefixUrl('pt', 'instant-pot-pressure-release-checker') }
      ]
    }
  ],

  'zh-cn': [
    {
      slug: 'commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide',
      title: '商用链式披萨烤炉安全指南：OSHA/NIOSH/ACGIH 一氧化碳限值、NFPA 96 烟罩与 ANSI Z83.11',
      excerpt: '详述商用燃气与电热链式披萨烤炉排风规范，涵盖 OSHA 50 ppm PEL、NIOSH 35 ppm REL、ACGIH 25 ppm TLV、ANSI Z83.11（800 ppm 无空气 CO）、UL 710B / EPA 方法 202 与面粉热解 PM2.5。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: AUTHOR,
      intro: '商用链式披萨烤炉进出料两端永久敞开，每小时连续产出数百张披萨。高速热风持续将对流热羽流喷入后厨；一旦面粉飞絮堵塞燃烧器或补风（MUA）不足形成负压，无色无味的一氧化碳（CO）便会迅速积聚。遵循 NFPA 96、IMC 507、ANSI Z83.11 / CSA 1.8、UL 710B、OSHA、NIOSH 与 ACGIH 是生命安全底线。',
      sections: [
        {
          title: '1. 敞开孔口热羽流与显热散热负荷',
          type: 'science',
          boxText: '高速喷射风机（1,500–3,500 FPM）通过永久敞口持续释放 100,000–195,000+ BTU/h 显热。',
          content: '与带密封炉门的传统层炉不同，链式烤炉两端永久敞开。炉腔 230°C–480°C 与室温 22°C 形成强密度梯度，导致水平喷溢风速超过 300 FPM。仅 6 英寸外延的烟罩极易漏烟，必须外延至少 12 英寸。'
        },
        {
          title: '2. OSHA PEL（50 ppm）、NIOSH REL（35 ppm）与 ACGIH TLV（25 ppm）',
          type: 'regulation',
          boxText: 'OSHA 表 Z-1：50 ppm（8h TWA）。NIOSH REL：35 ppm（10h TWA；上限 200 ppm）。ACGIH TLV：25 ppm（8h TWA）。',
          content: '三大职业健康限值层层递进：OSHA 法定 PEL（29 CFR 1910.1000 表 Z-1）为 50 ppm（8 小时 TWA）；NIOSH 建议 REL 为 35 ppm（10 小时 TWA，天花板上限 200 ppm）；ACGIH TLV 为 25 ppm（8 小时 TWA）。通风不良高峰期会引发头痛、头晕、恶心与判断力下降。'
        },
        {
          title: '3. ANSI Z83.11 / CSA 1.8 无空气 CO 上限与面粉堵网',
          type: 'regulation',
          boxText: '认证商用燃气设备烟道 CO 必须 <= 800 ppm（0.08% 无空气基准）；滤网堵塞可飙升至 880 ppm 以上。',
          content: 'ANSI Z83.11 / CSA 1.8 规定新出厂燃气餐饮设备烟道 CO 不得超过 800 ppm（0.08%，无过剩空气折算）。清洁的 10.5:1 蓝焰通常低于 25 ppm，但 15%–30% 的面粉棉絮堵塞会让火焰转黄并使 CO 激增高达 14.5 倍。'
        },
        {
          title: '4. 后厨负压与烟道废气倒灌（Backdrafting）',
          type: 'warning',
          boxText: '补风比 MUA 低于 80% 会制造 -0.05 至 -0.20 in w.c. 负压，使烟道废气倒吸回室内。',
          content: '排烟罩与洗碗机持续抽排数千 CFM 空气。若补风系统不足或在冬季被关停，室内负压直接战胜防倒风罩自然热压，将有毒燃烧废气反抽回厨师呼吸带。'
        },
        {
          title: '5. NFPA 96 I 类/II 类烟罩与 UL 710B（EPA 方法 202）',
          type: 'data',
          boxText: '烤制含脂肉类强制使用 I 类烟罩；UL 710B 无烟系统需在 500 CFM 下满足 <= 5.0 mg/m³（EPA 202）。',
          content: '依据 NFPA 96 第 5.1 节与 IMC 507，烘烤意式辣香肠、培根等油脂肉类必须配备带自动灭火（UL 300）的 I 类烟罩。II 类排热罩或 UL 710B 无管道催化系统仅在 EPA 方法 202 实测 <= 5.0 mg/m³ 且当地主管机构批准时可用。'
        },
        {
          title: '6. 面粉热解 PM2.5、维保周期与联锁保护',
          type: 'action',
          boxText: '每日清空接屑盘、双周吸尘燃烧器进风网、加装 CO 报警器，并将燃气阀与排补风电气联锁。',
          content: '粗玉米粉在 250°C–480°C 下干馏释放 PM2.5、刺激性丙烯醛与易燃烟道积垢。落实四大铁律：燃气与排风/补风联锁、12 英寸烟罩外延、每两周清洁风门滤网及每日夜间清空接屑盘。'
        }
      ],
      conclusion: '唯有 I 类烟罩有效捕集、均衡 MUA 补风、清洁蓝焰燃烧与每日接屑盘清理协同运行，才能确保链式披萨烤炉满足 NFPA 96、ANSI Z83.11、UL 710B 与 OSHA 标准。',
      faqs: [
        {
          question: 'OSHA、NIOSH 与 ACGIH 对 CO 的职业限值各是多少？',
          answer: 'OSHA PEL 为 50 ppm（8 小时 TWA）；NIOSH REL 为 35 ppm（10 小时 TWA，上限 200 ppm）；ACGIH TLV 为 25 ppm（8 小时 TWA）。'
        },
        {
          question: 'ANSI Z83.11 的 800 ppm 无空气 CO 限值含义是什么？',
          answer: 'ANSI Z83.11 / CSA 1.8 要求认证商用燃气设备在无过剩空气折算下烟道 CO 不得超过 800 ppm（0.08%）。'
        },
        {
          question: 'UL 710B / EPA 方法 202 对无管道催化烤炉的限值是多少？',
          answer: '在 500 CFM 排风测试下，可冷凝含油烟颗粒物须 <= 5.0 mg/m³，且须获当地消防与建筑主管机构批准。'
        },
        {
          question: '为什么面粉灰尘会导致燃气链式炉 CO 飙升？',
          answer: '面粉堵塞一次空气滤网，使空燃比低于 10.5:1，火焰由蓝转黄引发不完全燃烧。'
        },
        {
          question: '何时必须配置 NFPA 96 I 类油烟罩？',
          answer: '只要烘烤会产生含油烟雾的肉类或配料（如辣香肠、培根、香肠），必须安装带 UL 300 自动灭火的 I 类烟罩。'
        }
      ],
      relatedTools: [
        { name: '链式披萨烤炉热羽流与CO模拟器', url: prefixUrl('zh-cn', 'commercial-conveyor-pizza-oven-modeler') },
        { name: '油烟机捕集效率模拟器', url: prefixUrl('zh-cn', 'range-hood-extraction-efficiency-modeler') },
        { name: '燃气灶苯与 NO2 暴露计算器', url: prefixUrl('zh-cn', 'gas-stove-benzene-no2-calculator') }
      ]
    },
    {
      slug: 'fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide',
      title: 'Fisher & Paykel RGV3 燃气灶具 CPSC 召回（#26-419）：延迟点火、序列号排查与免费上门维修',
      excerpt: 'CPSC #26-419 召回指南（美国约 433 台、加拿大 70 台）：Fisher & Paykel 30/36/48 英寸专业立式燃气灶 RGV3 烤箱延迟点火风险与免费维修步骤。',
      date: DATE,
      readTime: '6 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 4 月 16 日，美国 CPSC 与 Fisher & Paykel 宣布召回 #26-419，涉及美国约 433 台（加拿大 70 台）RGV3 专业立式燃气灶。烤箱点火延迟会导致未燃燃气积聚并在点着瞬间冲开炉门，引发烧伤危险。',
      sections: [
        {
          title: '1. CPSC #26-419 官方召回范围',
          type: 'regulation',
          boxText: '发布于 2026 年 4 月 16 日；美国约 433 台 + 加拿大 70 台；30/36/48 英寸 RGV3 不锈钢燃气灶。',
          content: '涉及适用天然气或液化气（LP）的 Fisher & Paykel 30、36 及 48 英寸立式专业燃气灶（RGV3 系列）。'
        },
        {
          title: '2. 受影响序列号前缀与铭牌位置',
          type: 'data',
          boxText: '前缀：EEV、ERV、EAV、EYV、EUV、ELV 或 RFV；铭牌位于前部踢脚板后方或背板。',
          content: '请在设备前下方踢脚板后方或背部查找铭牌，核对型号（RGV3）与序列号前缀。'
        },
        {
          title: '3. 延迟点火机制与爆燃风险',
          type: 'science',
          boxText: '燃气在腔体内积聚后突然点燃，瞬间气压冲击可弹开烤箱门。',
          content: '正常点火应即时燃烧；延迟点火会导致燃气滞留腔内，随后爆燃产生的短时压力可将炉门突然弹开并喷出热焰。'
        },
        {
          title: '4. 已确认事故与受伤报告',
          type: 'warning',
          boxText: '美国 16 起、加拿大 2 起（共 18 起），含 1 起轻度烧伤报告。',
          content: '截至召回公告发布时，共记录 18 起延迟点火事件及 1 起轻微烧伤。'
        },
        {
          title: '5. 立即停用烤箱（灶台炉头仍可安全使用）',
          type: 'action',
          boxText: '仅暂停使用烤箱腔体；顶部灶台炉头在等待维修期间可正常使用。',
          content: 'CPSC 与厂家均确认顶部燃气灶头不受影响，维修前请暂停一切烤箱烘烤操作。'
        },
        {
          title: '6. 如何预约免费上门检修',
          type: 'action',
          boxText: '联系 Fisher & Paykel 官方召回渠道，预约免费上门检测与点火器维修。',
          content: '记录完整型号与序列号后提交官方登记，由授权技师免费上门检修更换点火组件。'
        }
      ],
      conclusion: '即使召回规模仅 433 台，延迟点火仍具突发危险。请立即核对 RGV3 序列号前缀并预约免费维修。',
      faqs: [
        {
          question: 'CPSC #26-419 涉及哪些序列号前缀？',
          answer: '序列号以 EEV、ERV、EAV、EYV、EUV、ELV 或 RFV 开头的 RGV3 专业燃气灶。'
        },
        {
          question: '顶部燃气灶头还能继续使用吗？',
          answer: '可以。仅需停用烤箱功能，灶头在等待维修期间保持安全。'
        },
        {
          question: '一共涉及多少台设备与受伤？',
          answer: '美国约 433 台、加拿大 70 台；共报告 18 起延迟点火（美国 16、加拿大 2）及 1 起轻度烧伤。'
        },
        {
          question: 'RGV3 型号与序列号铭牌在哪里查看？',
          answer: '请检查设备前下方踢脚板后方或背部金属面板上的铭牌，上面同时印有型号和序列号前缀。'
        },
        {
          question: 'CPSC #26-419 官方补救措施是什么？',
          answer: '由 Fisher & Paykel 授权服务技师免费上门检测并维修烤箱点火器组件，用户无需承担费用。'
        }
      ],
      relatedTools: [
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '燃气灶苯与 NO2 暴露计算器', url: prefixUrl('zh-cn', 'gas-stove-benzene-no2-calculator') },
        { name: '厨房危险应急分诊', url: prefixUrl('zh-cn', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide',
      title: 'Gourmia GPC625 电压力锅安全警报（CPSC #26-280）：带压开盖烫伤风险与立即报废',
      excerpt: 'CPSC 单方安全警报 #26-280（约 43,500 台 Best Buy 在售 2017–2020 款 Gourmia 6 夸脱 GPC625）：带压开盖引发二度烫伤、浮子阀隐藏且无厂家退款方案。',
      date: DATE,
      readTime: '6 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 2 月 24 日，CPSC 绕过联合召回，直接发布单方安全警报 #26-280，涉及约 43,500 台 Gourmia GPC625 6 夸脱数字电压力锅。因进口商 Steelstone Group LLC 与主渠道 Best Buy 未同意可接受的召回方案，CPSC 敦促消费者立即停用并报废。',
      sections: [
        {
          title: '1. 为何是单方安全警报（#26-280）',
          type: 'regulation',
          boxText: '发布于 2026 年 2 月 24 日；约 43,500 台（2017–2020 年售出，售价 $50–$80，主要在 Best Buy）。',
          content: '由于 Steelstone Group LLC（Gourmia）和 Best Buy Co., Inc. 拒绝提供可接受的召回方案，CPSC 发布直接警告，意味着目前没有官方免费退款或维修计划。'
        },
        {
          title: '2. GPC625 存在的三大叠加设计缺陷',
          type: 'science',
          boxText: '带压状态仍可开盖 + 浮子阀隐藏在手柄内 + 内胆容量刻度不准确。',
          content: '锅盖可能在尚有压力时旋转开启；本应醒目提示加压状态的浮子阀藏于手柄内部难以辨识；内胆刻度不准确易导致过量加注。'
        },
        {
          title: '3. 已确认的严重二度烫伤事故',
          type: 'warning',
          boxText: '高温液体带压瞬间喷涌，已引发多起严重二度烫伤。',
          content: '高于 100°C 的食物在压力骤降时发生闪沸喷溅，易严重烫伤面部、胸腹与手臂。'
        },
        {
          title: '4. 如何核对型号 GPC625',
          type: 'data',
          boxText: '检查底部或背部标签上的品牌“Gourmia”与型号“GPC625”（6 夸脱）。',
          content: '请勿将其与另一款空气炸锅烤箱召回 Gourmia GTF7530（#27-069）混淆。'
        },
        {
          title: '5. 立即停用并报废（切勿转卖或捐赠）',
          type: 'action',
          boxText: '拔掉电源并按电子垃圾合规报废，严禁送人、捐赠慈善店或二手转卖。',
          content: '由于缺乏厂家召回补救，切勿让该产品流入其他家庭厨房。'
        },
        {
          title: '6. 选购替代电压力锅的安全要点',
          type: 'action',
          boxText: '认准 UL 136 认证、顶部外露可见浮子阀、机械双重锁盖与蚀刻清晰的最大水位线。',
          content: '日常使用牢记固体食材不超过 2/3、易起泡豆类谷物不超过 1/2。'
        }
      ],
      conclusion: 'CPSC 单方安全警报意味着严重隐患且无自愿补救方案。如家中仍有 Gourmia GPC625，请立即安全报废。',
      faqs: [
        {
          question: '为什么 GPC625 是“安全警报”而非普通自愿召回？',
          answer: '因 Steelstone Group LLC 与 Best Buy 未同意可接受的召回方案，CPSC 于 2026 年 2 月 24 日直接发布 #26-280 安全警报。'
        },
        {
          question: 'GPC625 有哪些具体安全隐患？',
          answer: '带压状态仍可能开盖喷出滚烫液体、浮子阀隐藏于手柄不易观察、内胆刻度不准确易过载。'
        },
        {
          question: '目前有退款或免费换新吗？',
          answer: '没有自愿召回补救方案；CPSC 建议立即停用并安全报废。'
        },
        {
          question: '可以捐给二手店或送给亲友吗？',
          answer: '绝对不行。严禁捐赠或转售存在二度烫伤风险的单方警报产品。'
        },
        {
          question: 'GPC625 与 Gourmia GTF7530 召回有关联吗？',
          answer: '没有。GPC625（#26-280）是 6 夸脱电压力锅；GTF7530（#27-069）是另一款空气炸锅烤箱。'
        }
      ],
      relatedTools: [
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '电压力锅安全模拟器', url: prefixUrl('zh-cn', 'pressure-cooker-instant-pot-safety-simulator') },
        { name: '电压力锅泄压检查器', url: prefixUrl('zh-cn', 'instant-pot-pressure-release-checker') }
      ]
    }
  ],

  ja: [
    {
      slug: 'commercial-conveyor-pizza-oven-co-nfpa-96-safety-guide',
      title: '業務用コンベアピザオーブン安全ガイド：CO 許容基準（OSHA/NIOSH/ACGIH）・NFPA 96・ANSI Z83.11',
      excerpt: '常時開口型コンベアピザ炉の換気・燃焼工学を解説。OSHA 50 ppm PEL、NIOSH 35 ppm REL、ACGIH 25 ppm TLV、ANSI Z83.11（無空気 CO 800 ppm）、UL 710B / EPA 202、小麦粉熱分解 PM2.5。',
      date: DATE,
      readTime: '9分で読める',
      author: AUTHOR,
      intro: '業務用コンベアピザオーブンは搬入口・排出口が常時開放されたまま毎時数百枚を焼成します。高速熱風が熱気流プルームを噴出し続け、小麦粉でバーナー給気口が詰まったり給気（MUA）不足で室内負圧になったりすると、一酸化炭素（CO）が静かに蓄積します。NFPA 96・IMC 507・ANSI Z83.11・UL 710B・OSHA/NIOSH/ACGIH 準拠が不可欠です。',
      sections: [
        {
          title: '1. 常時開口部の熱プルームと顕熱負荷',
          type: 'science',
          boxText: '高速インピンジメントファン（1,500〜3,500 FPM）が常時開口部から 100,000〜195,000+ BTU/h を放出。',
          content: '扉付きデッキ炉と異なり、コンベア炉は両端が常時開いています。庫内 230°C〜480°C と室温 22°C の密度差で水平流出が 300 FPM を超えるため、フード張出は最低 12 インチ確保する必要があります。'
        },
        {
          title: '2. OSHA PEL（50 ppm）・NIOSH REL（35 ppm）・ACGIH TLV（25 ppm）',
          type: 'regulation',
          boxText: 'OSHA 表 Z-1: 50 ppm（8h TWA）。NIOSH REL: 35 ppm（10h TWA・天井値 200 ppm）。ACGIH TLV: 25 ppm（8h TWA）。',
          content: 'CO の職業暴露基準は段階的に厳格化されます：OSHA の法的 PEL は 50 ppm（8時間TWA）、NIOSH 推奨 REL は 35 ppm（10時間TWA・天井値200 ppm）、ACGIH TLV は 25 ppm（8時間TWA）です。換気不足のピーク時は無臭のまま頭痛・めまい・吐き気・判断力低下を引き起こします。'
        },
        {
          title: '3. ANSI Z83.11 / CSA 1.8 と小麦粉による給気閉塞',
          type: 'regulation',
          boxText: '認証ガス機器の上限は無空気換算で 800 ppm（0.08%）。目詰まり時は 880 ppm 超に急上昇。',
          content: 'ANSI Z83.11 / CSA 1.8 は業務用ガス機器の排ガス CO を無空気換算 800 ppm 以下に制限しています。適正な青色火炎（10.5:1）なら通常 25 ppm 未満ですが、小麦粉や埃による 15%〜30% の吸気阻害で黄炎化し、CO が最大 14.5 倍に増えます。'
        },
        {
          title: '4. 室内負圧と煙道ガス逆流（バックドラフト）',
          type: 'warning',
          boxText: '給気比 MUA が 80% 未満だと負圧（-0.05〜-0.20 in w.c.）が生じ排ガスが逆流。',
          content: '排気フードが大量の空気を排出する一方、給気（MUA）が不足または冬期に停止されると、自然ドラフトに勝る負圧が燃焼排ガスを厨房内へ引き戻します。'
        },
        {
          title: '5. NFPA 96 Type I/II フードと UL 710B（EPA Method 202）',
          type: 'data',
          boxText: '脂の多い具材は Type I フード必須。UL 710B ダクトレスは 500 CFM 時 <= 5.0 mg/m³（EPA 202）。',
          content: 'NFPA 96 第5.1節および IMC 507 により、ペパロニ・ソーセージ等の油脂具材を焼成する場合は自動消火（UL 300）付き Type I フードが義務付けられます。Type II や UL 710B 触媒機は EPA 202 <= 5.0 mg/m³ 適合および管轄当局の承認が条件です。'
        },
        {
          title: '6. 小麦粉熱分解 PM2.5・保守周期・インターロック',
          type: 'action',
          boxText: 'パン屑トレイを毎日清掃、隔週で吸気口を清掃、CO 警報器を設置しガス弁を排給気ファンと連動。',
          content: '落ちた打ち粉は 250°C〜480°C で熱分解し PM2.5・アクロレイン・可燃堆積物を発生させます。ガス弁インターロック・12インチ張出・隔週吸気清掃・毎日のトレイ清掃を徹底してください。'
        }
      ],
      conclusion: 'Type I フード捕集、適正 MUA バランス、清浄な青色火炎、毎日の粉塵清掃を揃えることで、NFPA 96・ANSI Z83.11・UL 710B・OSHA 基準を安定維持できます。',
      faqs: [
        {
          question: 'OSHA・NIOSH・ACGIH の CO 暴露限界はいくつですか？',
          answer: 'OSHA PEL は 50 ppm（8時間TWA）、NIOSH REL は 35 ppm（10時間TWA・天井値200 ppm）、ACGIH TLV は 25 ppm（8時間TWA）です。'
        },
        {
          question: 'ANSI Z83.11 の無空気換算 800 ppm 上限とは？',
          answer: '認証ガス調理機器の排ガス CO を希釈空気ゼロ基準で 800 ppm（0.08%）以下に抑える基準です。'
        },
        {
          question: 'UL 710B / EPA Method 202 のダクトレス基準は？',
          answer: '500 CFM 試験時に凝縮性油脂粒子が 5.0 mg/m³ 以下であり、自治体当局の認可が必要です。'
        },
        {
          question: 'なぜ小麦粉でガス炉の CO が急増するのですか？',
          answer: '一次空気口が塞がり空燃比 10.5:1 を下回ると不完全燃焼の黄炎が発生するためです。'
        },
        {
          question: 'NFPA 96 で Type I フードが必須となる条件は？',
          answer: 'ペパロニやソーセージなど油脂煙を伴う調理を行う場合、UL 300 消火付き Type I フードが必要です。'
        }
      ],
      relatedTools: [
        { name: 'コンベアピザオーブン熱換気モデラー', url: prefixUrl('ja', 'commercial-conveyor-pizza-oven-modeler') },
        { name: 'レンジフード捕集効率モデラー', url: prefixUrl('ja', 'range-hood-extraction-efficiency-modeler') },
        { name: 'ガスコンロ ベンゼン/NO2計算機', url: prefixUrl('ja', 'gas-stove-benzene-no2-calculator') }
      ]
    },
    {
      slug: 'fisher-paykel-rgv3-gas-range-cpsc-recall-26-419-safety-guide',
      title: 'Fisher & Paykel RGV3 ガスレンジ CPSC リコール（#26-419）：遅延点火・対象シリアル・無償修理',
      excerpt: 'CPSC #26-419（米国約433台・カナダ70台）解説。Fisher & Paykel 30/36/48インチ業務用スタイル RGV3 ガスレンジのオーブン遅延点火と無償出張修理。',
      date: DATE,
      readTime: '6分で読める',
      author: AUTHOR,
      intro: '2026年4月16日、米国 CPSC と Fisher & Paykel は米国約433台（カナダ70台）の RGV3 ガスレンジのリコール（#26-419）を発表しました。オーブンの遅延点火により未燃ガスが溜まり、燃焼圧で扉が開く火傷リスクがあります。',
      sections: [
        {
          title: '1. CPSC #26-419 リコール対象範囲',
          type: 'regulation',
          boxText: '2026年4月16日発表。米国約433台・カナダ70台。30/36/48インチ RGV3 ステンレス製。',
          content: '天然ガス・LPガス仕様の Fisher & Paykel 自立型 RGV3 プロフェッショナルガスレンジが対象です。'
        },
        {
          title: '2. 対象シリアル接頭辞と銘板位置',
          type: 'data',
          boxText: '対象接頭辞：EEV, ERV, EAV, EYV, EUV, ELV, RFV。前面キックストリップ裏または背面に貼付。',
          content: '本体前面下部のキックストリップ裏側または背面パネルの銘板で型式とシリアルを確認してください。'
        },
        {
          title: '3. 遅延点火による火傷リスクの仕組み',
          type: 'science',
          boxText: '滞留ガスが急激に着火すると、圧力波でオーブン扉が勢いよく開く恐れ。',
          content: '点火装置が遅れると庫内に未燃ガスが充満し、着火時の急燃焼で扉が押し開かれ熱風が噴出する危険があります。'
        },
        {
          title: '4. 報告件数と負傷状況',
          type: 'warning',
          boxText: '米国16件・カナダ2件（計18件）、うち軽微な火傷1件。',
          content: '発表時点で遅延点火が米国16件・カナダ2件報告され、軽微な火傷1件が確認されています。'
        },
        {
          title: '5. 直ちに行う対応：オーブンのみ使用停止（コンロは安全）',
          type: 'action',
          boxText: 'オーブン使用のみ停止してください。上面ガスバーナーは修理待ちの間も安全に使用可能。',
          content: '上面バーナーは独立して安全に動作しますが、修理完了までオーブン加熱は使用しないでください。'
        },
        {
          title: '6. 無償出張修理の申込み手順',
          type: 'action',
          boxText: '公式サポートまたは CPSC リコール窓口から無償の点火装置点検・修理を予約。',
          content: '型式・シリアルを控えて申し込み、認定技術者による無償点検・修理を受けてください。'
        }
      ],
      conclusion: '対象台数は433台と小規模でも、突然の遅延点火は危険です。RGV3 ユーザーは今すぐシリアル接頭辞を確認してください。',
      faqs: [
        {
          question: 'CPSC #26-419 の対象シリアル接頭辞は？',
          answer: 'EEV・ERV・EAV・EYV・EUV・ELV・RFV で始まる RGV3 レンジです。'
        },
        {
          question: '上面のガスコンロは使えますか？',
          answer: 'はい。使用を停止するのはオーブン部のみで、上面バーナーは安全に使用できます。'
        },
        {
          question: '対象台数と被害報告は？',
          answer: '米国約433台・カナダ70台。報告18件（米国16・カナダ2）、軽微な火傷1件です。'
        },
        {
          question: '銘板はどこにありますか？',
          answer: '前面下部のキックストリップ裏側、または背面パネルにあります。'
        },
        {
          question: '対応内容は何ですか？',
          answer: 'オーブン点火装置の無償出張点検・修理です。'
        }
      ],
      relatedTools: [
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: 'ガスコンロ ベンゼン/NO2計算機', url: prefixUrl('ja', 'gas-stove-benzene-no2-calculator') },
        { name: 'キッチン危険緊急トリアージ', url: prefixUrl('ja', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-gpc625-pressure-cooker-cpsc-warning-26-280-safety-guide',
      title: 'Gourmia GPC625 電気圧力鍋 CPSC 安全警告（#26-280）：加圧中開蓋リスクと即時廃棄',
      excerpt: 'CPSC 単独安全警告 #26-280（2017〜2020年 Best Buy 主力販売の約43,500台 Gourmia GPC625）：加圧中に蓋が開く重度火傷リスク、隠れたフロート弁、返金なしの廃棄指示。',
      date: DATE,
      readTime: '6分で読める',
      author: AUTHOR,
      intro: '2026年2月24日、米国 CPSC は自主リコールではなく単独の製品安全警告 #26-280 を発表しました。約43,500台の Gourmia 6クォート電気圧力鍋（GPC625）について、輸入元 Steelstone Group LLC と Best Buy が適切なリコール対応に合意しなかったため、即時廃棄を呼びかけています。',
      sections: [
        {
          title: '1. なぜ単独安全警告（#26-280）なのか',
          type: 'regulation',
          boxText: '2026年2月24日発表。約43,500台（2017〜2020年、$50〜$80、主に Best Buy 販売）。',
          content: 'Steelstone Group LLC（Gourmia）および Best Buy Co., Inc. が受け入れ可能なリコール措置に応じなかったため、公式の返金・修理プログラムは用意されていません。'
        },
        {
          title: '2. GPC625 の3つの複合欠陥',
          type: 'science',
          boxText: '加圧中に蓋が開く＋フロート弁がハンドル内部に隠れて見づらい＋内釜目盛りが不正確。',
          content: '内圧が残っている状態で蓋が開く恐れがあるほか、圧力確認用のフロート弁がハンドル内に隠れ、誤った容量目盛りが過剰充填を招きます。'
        },
        {
          title: '3. 確認された2度熱傷（火傷）被害',
          type: 'warning',
          boxText: '加圧中の開蓋で熱湯・具材が噴き出し、重度の2度熱傷を発生。',
          content: '100°Cを超える高温液体が急減圧で突沸・噴射し、顔や胸、腕に重篤な2度熱傷を引き起こす事例が確認されています。'
        },
        {
          title: '4. GPC625 の識別方法',
          type: 'data',
          boxText: '底面・背面ラベルのブランド名「Gourmia」と型式「GPC625」を確認。',
          content: '別件のエアフライヤーオーブンリコール（Gourmia GTF7530 / #27-069）とは別製品です。'
        },
        {
          title: '5. 直ちに行う対応：廃棄（譲渡・寄付・転売は厳禁）',
          type: 'action',
          boxText: 'プラグを抜き自治体の家電リサイクル手順で安全に廃棄。寄付やフリマ転売は禁止。',
          content: '自主リコールがないため、他家庭へ渡らないよう必ず廃棄してください。'
        },
        {
          title: '6. 安全な代替圧力鍋の選び方',
          type: 'action',
          boxText: 'UL 136 認証、上蓋の視認しやすいフロート弁、二重ロック、明確なMAX線を確認。',
          content: '固形食材は2/3以下、泡立ちやすい豆類は1/2以下の容量遵守も徹底してください。'
        }
      ],
      conclusion: '単独安全警告は未解決の重大リスクを示します。Gourmia GPC625 をお持ちの場合は今すぐ使用を中止し、安全に廃棄してください。',
      faqs: [
        {
          question: 'なぜ通常のリコールではなく「安全警告（#26-280）」なのですか？',
          answer: 'Steelstone Group LLC と Best Buy が適切なリコール対応に合意しなかったため、2026年2月24日に CPSC が単独で発表しました。'
        },
        {
          question: 'GPC625 の危険な欠陥は何ですか？',
          answer: '加圧中に蓋が開く恐れ、ハンドル内に隠れて見えにくいフロート弁、不正確な内釜目盛りです。'
        },
        {
          question: '返金や無償交換はありますか？',
          answer: '合意された自主リコール措置はなく、即時使用中止と廃棄が推奨されています。'
        },
        {
          question: 'リサイクルショップへ寄付・転売できますか？',
          answer: 'いいえ。2度熱傷リスクのある単独安全警告品は絶対に寄付・転売しないでください。'
        },
        {
          question: 'Gourmia GTF7530 のリコールとは別物ですか？',
          answer: 'はい。GPC625（#26-280）は電気圧力鍋、GTF7530（#27-069）は別のエアフライヤーオーブンです。'
        }
      ],
      relatedTools: [
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: '圧力鍋安全シミュレーター', url: prefixUrl('ja', 'pressure-cooker-instant-pot-safety-simulator') },
        { name: '圧力鍋減圧チェッカー', url: prefixUrl('ja', 'instant-pot-pressure-release-checker') }
      ]
    }
  ]
};

const FILE_MAP = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json'
};

for (const [lang, relPath] of Object.entries(FILE_MAP)) {
  const fullPath = path.join(ROOT, relPath);
  const existing = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const toAdd = GUIDES[lang];
  let added = 0;

  for (const guide of toAdd) {
    if (!existing.some((item) => item.slug === guide.slug)) {
      existing.push(guide);
      added++;
    }
  }

  fs.writeFileSync(fullPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`✅ ${relPath}: added ${added} guides (total ${existing.length})`);
}

console.log('\n🎉 Wave 124 guides built across all 5 languages (185 -> 188 / 940 total).');
