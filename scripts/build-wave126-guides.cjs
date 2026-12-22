#!/usr/bin/env node
/**
 * Wave 126 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (188 -> 191 / 955 localized articles):
 *   1. commercial-ventless-hood-esp-ul-710b-ozone-safety-guide
 *   2. built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide
 *   3. nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide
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
      slug: 'commercial-ventless-hood-esp-ul-710b-ozone-safety-guide',
      title: 'Commercial Ventless Hood ESP Safety: UL 710B, NFPA 96 Ch. 14 & Ozone Limits (OSHA/NIOSH/ACGIH)',
      excerpt: 'Complete engineering safety guide to commercial recirculating ventless hoods: Deutsch-Anderson 2-stage ESP capture, Peek corona fouling, EPA Method 202 (≤5.0 mg/m³), NFPA 96 Chapter 14 interlocks, and OSHA / NIOSH / ACGIH ozone limits.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'Recirculating ventless kitchen hoods allow commercial electric cooking in high-rises, kiosks, and historic buildings without exterior roof exhaust ducts. Because they return filtered air directly into the staff breathing zone, safe operation depends entirely on ANSI/UL 710B listing, NFPA 96 Chapter 14 interlocks, EPA Method 202 grease-vapor capture (≤5.0 mg/m³), and fresh catalytic manganese dioxide (MnO2) beds that neutralize corona-generated ozone before it crosses occupational limits.',
      sections: [
        {
          title: '1. Multi-Stage Filtration & the Deutsch-Anderson Equation',
          type: 'science',
          boxText: 'UL 710B trains combine UL 1046 baffles (>8 μm), 2-stage ESP cells (0.05–2.5 μm), MERV/HEPA post-filters, and MnO2 catalytic carbon.',
          content: 'Submicron cooking smoke passes straight through mechanical stainless baffles. Two-stage Penney-type electrostatic precipitators (ESP) ionize fine droplets along +10 to +14 kV DC tungsten wires and collect them on alternating grounded and +5 to +7 kV DC aluminum plates. Governed by the Deutsch-Anderson relation (η = 1 - exp(-(w · A) / Q)), commercial dual-cell hoods need ~240–380 sq ft (22–35 m²) of effective plate area to stay at or below 5.0 mg/m³ exit particulate under EPA Method 202.'
        },
        {
          title: '2. NFPA 96 Chapter 14 (2021/2024 Editions; Formerly Ch. 13)',
          type: 'regulation',
          boxText: 'NFPA 96 Chapter 14 governs recirculating systems and mandates ANSI/UL 710B listing, zero appliance substitution, and 5-second power shutoff interlocks.',
          content: 'While older 2014 editions of NFPA 96 placed recirculating cooking operations in Chapter 13, both the 2021 and 2024 editions house them in Chapter 14. The standard permits only listed electric or gas appliances matched to the recirculating system rating, bars unapproved filter substitutions, limits internal plenum grease accumulation below 0.002 in. (50 μm), and requires fail-safe interlocks that cut appliance power within 5 seconds when airflow drops under 85% of rated CFM, doors open, or UL 300 fire suppression activates.'
        },
        {
          title: '3. OSHA PEL, NIOSH Ceiling & ACGIH Workload-Tiered Ozone Limits',
          type: 'regulation',
          boxText: 'OSHA PEL: 0.10 ppm (8-hr TWA). NIOSH REL: 0.10 ppm ceiling. ACGIH TLV-TWA: 0.05 ppm heavy, 0.08 ppm moderate, 0.10 ppm light, 0.20 ppm (≤2 hr).',
          content: 'High-voltage corona wires dissociate ambient oxygen to generate 0.5–2.5 ppm of raw ozone inside the plenum. Accurate differentiation of exposure limits prevents false reassurance: OSHA 29 CFR 1910.1000 Table Z-1 enforces a 0.10 ppm (0.2 mg/m³) 8-hour TWA PEL; NIOSH recommends a 0.10 ppm ceiling; and ACGIH sets workload-tiered 8-hour TLVs of 0.05 ppm for heavy physical work, 0.08 ppm moderate, 0.10 ppm light, and 0.20 ppm for short durations (≤2 hours). MnO2/CuO catalytic carbon beds decompose ozone (2 O3 → 3 O2) below 0.05 ppm—until VOC blinding exhausts the catalyst.'
        },
        {
          title: '4. Peek’s Law Corona Wire Fouling & Efficiency Collapse',
          type: 'science',
          boxText: 'Polymerized grease varnish thickens 0.25 mm tungsten wires, raising corona onset voltage and collapsing smoke capture below 80%.',
          content: 'Under continuous frying or electric charbroiling, oil mist polymerizes onto corona wires into a dielectric varnish. Per Peek’s Law, enlarging the effective wire radius r0 while smoothing surface roughness m0 increases the voltage required to sustain unipolar electron emission. Without scheduled washing, charge density collapses and blue smoke aerosols escape directly into dining and prep areas.'
        },
        {
          title: '5. Collector Plate Arc-Over Fire Hazard',
          type: 'warning',
          boxText: 'Dielectric grease and frying steam across 6–10 mm collector gaps trigger high-energy plasma sparks that can ignite plenum oil films.',
          content: 'Secondary ESP collector plates operate around 600–1,000 kV/m field strength. Uneven oil sludge and conductive moisture droplets trigger dielectric breakdown arcing emitting hundreds of millijoules per spark. Modern power supplies must detect repeated arcs, drop HV output, and trip the cooking interlock before oxidized grease ignites inside the hood cavity.'
        },
        {
          title: '6. Preventative Maintenance Checklist for Compliance',
          type: 'action',
          boxText: 'Weekly alkaline ESP soak (daily for charbroilers), IPA insulator cleaning, 3–6 month MnO2 carbon swap, annual pressure-switch calibration.',
          content: 'Maintain compliance through four logged tasks: (1) soak ESP cells weekly—or daily under heavy charbroiling—in aluminum-safe alkaline degreaser (pH 9.5–11.0); (2) wipe ceramic/PTFE feedthrough insulators with isopropyl alcohol to stop tracking currents; (3) swap MnO2/activated carbon beds every 3–6 months before sharp chlorine-like ozone odor appears; and (4) annually test airflow differential switches, door microswitches, and UL 300 interlock relays.'
        }
      ],
      conclusion: 'Ventless commercial hoods remain safe only when listing integrity, Deutsch-Anderson cell cleanliness, NFPA 96 Chapter 14 interlocks, and active MnO2 ozone catalysts are maintained together. Use the interactive ESP & Ozone Modeler to test your runtime, airflow, and catalyst replacement schedule before breakthrough occurs.',
      faqs: [
        {
          question: 'Why do some sources say NFPA 96 Chapter 13 while others say Chapter 14 for ventless hoods?',
          answer: 'Recirculating systems appeared in Chapter 13 of older editions such as NFPA 96 (2014), but moved to Chapter 14 in both the 2021 and 2024 editions.'
        },
        {
          question: 'Is the 0.05 ppm ozone limit from NIOSH or ACGIH?',
          answer: 'ACGIH sets the 0.05 ppm 8-hour TWA TLV for heavy physical work (0.08 moderate, 0.10 light, 0.20 ≤2 hr). NIOSH recommends a 0.10 ppm ceiling, and OSHA enforces a 0.10 ppm 8-hour TWA PEL.'
        },
        {
          question: 'What emission limit must UL 710B ventless hoods meet under EPA Method 202?',
          answer: 'Total condensable grease-laden vapor and particulate matter discharged back into the room must not exceed 5.0 mg/m³ as verified via EPA Method 202 testing and approved by the local AHJ.'
        },
        {
          question: 'How quickly must UL 710B safety interlocks cut power to cooking appliances?',
          answer: 'Fail-safe electrical interlocks must de-energize cooking equipment within 5 seconds if airflow drops below 85% rated CFM, filter doors open, the ESP cell faults, or fire suppression trips.'
        },
        {
          question: 'What does a sharp chlorine-like smell under a ventless ESP hood indicate?',
          answer: 'That pungent odor signals catalytic ozone breakthrough from saturated or VOC-blinded MnO2 activated carbon beds—shut down HV ionization if irritation occurs and replace the catalyst module immediately.'
        }
      ],
      relatedTools: [
        { name: 'Commercial Ventless Hood ESP & Ozone Modeler', url: prefixUrl('en', 'commercial-ventless-hood-esp-modeler') },
        { name: 'Range Hood Extraction Efficiency Modeler', url: prefixUrl('en', 'range-hood-extraction-efficiency-modeler') },
        { name: 'Commercial Conveyor Pizza Oven Modeler', url: prefixUrl('en', 'commercial-conveyor-pizza-oven-modeler') }
      ]
    },
    {
      slug: 'built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide',
      title: 'BUILT LUUM Light-Up Tumbler Recall (CPSC #26-331): Button Cell Battery Hazard & Refund Steps',
      excerpt: 'Official CPSC Recall #26-331 lookup for ~75,700 Lifetime Brands BUILT LUUM 16 oz & 18 oz light-up plastic tumblers sold Oct 2024–Dec 2025: broken LED base exposes button cell batteries; immediate disposal & refund steps.',
      date: DATE,
      readTime: '6 min read',
      author: AUTHOR,
      intro: 'On March 19, 2026, the U.S. Consumer Product Safety Commission (CPSC) and Lifetime Brands, Inc. announced Recall #26-331 covering approximately 75,700 BUILT LUUM plastic light-up tumblers (16 oz and 18 oz with lids and straws). If dropped or cracked, the bottom LED compartment can open and expose pre-installed button cell batteries—creating a fatal ingestion, choking, and internal chemical burn risk for children.',
      sections: [
        {
          title: '1. Official Recall #26-331 Scope & Dates Sold',
          type: 'regulation',
          boxText: 'Issued March 19, 2026. ~75,700 units sold Oct 2024–Dec 2025 for $10–$15 by Lifetime Brands, Inc.',
          content: 'The recall applies to the LUUM collection of BUILT-branded plastic light-up drinking tumblers (16 oz and 18 oz) featuring matching lids, straws, and bottom-mounted LED light modules powered by button cell batteries. Units retailed between $10 and $15 from October 2024 through December 2025 online at Builtny.com and nationwide at Kroger, Hy-Vee, Meijer, Nordstrom Rack, and Winn-Dixie.'
        },
        {
          title: '2. Affected Seasonal Designs & Holiday Names',
          type: 'data',
          boxText: 'Includes Festive Forest, Merry Glow, Let It Snow, Winter Bloom, Merry Magic, Jolly Journey, Heart N Stars, USA, Stars, Flag, Windmill, and Blue Fireworks.',
          content: 'Both winter holiday and Fourth of July seasonal prints are covered: Festive Forest, Merry Glow, Let It Snow, Winter Bloom, Merry Magic, Jolly Journey, Heart N Stars, USA, Stars, Flag, Windmill, and Blue Fireworks. Inspect holiday pantry shelves, kids’ drinkware drawers, and picnic bins because seasonal cups often sit unused for months before resurfacing.'
        },
        {
          title: '3. Why Button Cell Batteries Cause Catastrophic Burns',
          type: 'science',
          boxText: 'When swallowed, saliva bridges battery terminals to produce hydroxide ions—burning esophageal tissue in under 2 hours.',
          content: 'Lithium and alkaline button cell batteries lodged in a child’s esophagus complete an electrical circuit across wet mucosal tissue. Electrolysis generates localized sodium hydroxide (lye), causing severe deep-tissue chemical burns, esophageal perforation, vascular hemorrhage, or death within as little as 2 hours—often without immediate visible warning symptoms.'
        },
        {
          title: '4. Incident Reports & Regulatory Context (Reese’s Law)',
          type: 'warning',
          boxText: 'At least 1 report of a child accessing the battery compartment; 0 confirmed injuries reported at announcement.',
          content: 'CPSC logged at least one report of a child gaining access to the battery compartment, with no confirmed injuries reported at the March 2026 recall notice. Drinkware containing consumer button cells faces heightened scrutiny under Reese’s Law (16 CFR Part 1263) requiring tool-secured or child-resistant compartments that resist drop breakage and tampering.'
        },
        {
          title: '5. How to Dispose Safely & Claim Your Refund',
          type: 'action',
          boxText: 'Stop use immediately, tape/recycle button cells properly, photograph the discarded LED base, and submit at builtny.com/pages/recall.',
          content: 'Remove the tumbler from reach of children immediately. Follow Lifetime Brands’ recall instructions to separate and safely dispose of the button cell battery (cover both terminals with clear tape and take to a battery recycling drop-off—never drop loose batteries into kitchen trash where pets or kids can retrieve them). Discard the LED bottom module and upload a verification photo at builtny.com/pages/recall to obtain a full refund.'
        },
        {
          title: '6. Safe Alternative Drinkware for Children & Travel',
          type: 'action',
          boxText: 'Choose single-wall 304 stainless steel, Tritan without electronics, or borosilicate-sleeved cups with zero coin-cell modules.',
          content: 'Avoid novelty lighted drinkware for households with toddlers or young guests. Everyday food-grade 18/8 (304) stainless steel tumblers, plain BPA-free polypropylene cups, or plain Tritan bottles eliminate battery-access hazards entirely and survive repeated drops and dishwasher heat cycles without structural fracture.'
        }
      ],
      conclusion: 'Recall #26-331 highlights why electronics embedded in everyday plastic drinkware deserve immediate inspection after seasonal holidays. Check all 12 BUILT LUUM prints, isolate the battery module safely, and claim your refund through Lifetime Brands.',
      faqs: [
        {
          question: 'Which BUILT LUUM tumblers are included in CPSC Recall #26-331?',
          answer: 'All ~75,700 16 oz and 18 oz plastic BUILT LUUM light-up tumblers with lids, straws, and bottom LED button-cell compartments sold Oct 2024–Dec 2025 across 12 holiday and July 4th designs.'
        },
        {
          question: 'Where were the recalled tumblers sold?',
          answer: 'Online at Builtny.com and in stores including Kroger, Hy-Vee, Meijer, Nordstrom Rack, and Winn-Dixie for roughly $10 to $15.'
        },
        {
          question: 'How do consumers get a refund for Recall #26-331?',
          answer: 'Register at builtny.com/pages/recall, safely remove and dispose of the button cell battery and LED portion, and upload a photo verifying disposal to receive a refund.'
        },
        {
          question: 'Should button cell batteries be thrown loose into household trash?',
          answer: 'No. Tape battery terminals and dispose through local hazardous-waste or battery recycling drop-offs to prevent fire hazards and accidental swallowing by children or pets.'
        },
        {
          question: 'Were any injuries reported in Recall #26-331?',
          answer: 'At least one report noted a child accessing the battery compartment, with zero confirmed injuries at the time of the March 19, 2026 announcement.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Child Safety Toxic Ingestion Evaluator', url: prefixUrl('en', 'child-safety-toxic-ingestion-evaluator') },
        { name: 'Plasticizer & Microplastic Burden Estimator', url: prefixUrl('en', 'plasticizer-microplastic-burden-estimator') }
      ]
    },
    {
      slug: 'nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide',
      title: 'EU RASFF Alerts #2026.4172 & #2026.4141: Primary Aromatic Amines in Nylon Utensils & Aluminium in Bottles',
      excerpt: 'Evidence-based review of EU RASFF #2026.4172 (May 12, 2026: PAAs in Chinese nylon utensils via France) and #2026.4141 (excessive aluminium migration in drinking bottles), EU 10/2011 limits (0.002 / 0.01 mg/kg), and CM/Res(2020)9 (5 mg/kg SRL).',
      date: DATE,
      readTime: '7 min read',
      author: AUTHOR,
      intro: 'On May 12, 2026, two separate European Union Rapid Alert System for Food and Feed (RASFF) food-contact notifications highlighted recurring chemical migration failures in everyday kitchenware: #2026.4172 flagged primary aromatic amines (PAAs) migrating from nylon utensils made in China (notified by Belgium via France), and #2026.4141 flagged excessive aluminium leaching from a drinking bottle made in China (notified by the Netherlands).',
      sections: [
        {
          title: '1. Official RASFF Notification #2026.4172 & #2026.4141 Summary',
          type: 'regulation',
          boxText: 'Both dated May 12, 2026: #2026.4172 (Belgium, PAAs, nylon utensils, China via France); #2026.4141 (Netherlands, aluminium, drinking bottle, China).',
          content: 'RASFF #2026.4172 was classified as an information notification for follow-up after Belgian market surveillance detected migration of primary aromatic amines (PAAs) from polyamide/nylon kitchen utensils originating in China and routed via France. On the same date, Dutch monitoring surveillance issued #2026.4141 for excessive aluminium migration from a drinking bottle of Chinese origin.'
        },
        {
          title: '2. Why PAAs Migrate from Low-Grade Nylon Utensils',
          type: 'science',
          boxText: 'Residual monomer impurities and azo colorants hydrolyze at boiling/simmering heat into genotoxic or carcinogenic aromatic amines.',
          content: 'Black and colored polyamide (nylon) spatulas, ladles, and slotted turners often incorporate recycled polymer scrap or poorly cured raw resins. When submerged in hot acidic sauces, soups, or frying oils (>100°C), unreacted aromatic amine residues and degraded azo dye intermediates migrate directly into food. Repeated thermal cycling accelerates leaching and softens utensil edges.'
        },
        {
          title: '3. EU Regulation 10/2011 Limits for PAAs (0.002 & 0.01 mg/kg)',
          type: 'regulation',
          boxText: 'Amended by EU 2020/1245: individual REACH Annex XVII Entry 43 PAAs must be ND at 0.002 mg/kg; sum of other PAAs capped at 0.01 mg/kg.',
          content: 'Under Commission Regulation (EU) No 10/2011 (as amended by Regulation (EU) 2020/1245), food-contact plastics face a zero-tolerance detection ceiling of 0.002 mg/kg for each individual carcinogenic or REACH Annex XVII Entry 43 primary aromatic amine, plus a 0.01 mg/kg cap on the sum of all other non-listed PAAs. Polyamide kitchenware from China also triggers mandatory import documentary/lab checks under Commission Regulation (EU) No 284/2011.'
        },
        {
          title: '4. Aluminium Bottle Migration vs. CM/Res(2020)9 (5 mg/kg SRL)',
          type: 'data',
          boxText: 'Council of Europe CM/Res(2020)9 sets a 5 mg/kg Specific Release Limit (SRL) for aluminium from metallic FCMs (1 mg/kg SML in EU 10/2011 plastics).',
          content: 'Metallic drinking bottles rely on intact interior epoxy, polymer, or ceramic barrier linings to isolate raw aluminium from beverages. If an interior coating pinholes, cracks from dings, or fails acid testing—especially with citrus water, sports drinks, or coffee—aluminium dissolves rapidly past the Council of Europe Resolution CM/Res(2020)9 Specific Release Limit of 5 mg/kg (while EU 10/2011 sets a 1 mg/kg SML for aluminium in plastic FCMs). Chronic dietary aluminium excess raises EFSA TWI (1 mg/kg body weight/week) exposure concerns.'
        },
        {
          title: '5. How Consumers Can Spot At-Risk Utensils & Bottles',
          type: 'warning',
          boxText: 'Retire frayed, melted, or pungent black nylon turners and dented/unlined aluminium bottles carrying acidic drinks.',
          content: 'Inspect black or brightly dyed nylon cooking tools for warped tips, chalky bloom, or strong chemical odor on heat exposure. For metal bottles, check interior walls under a flashlight: flaking varnish, dark pitting, metallic taste, or peeling neck rims mean the protective liner has failed and bare metal contacts every sip.'
        },
        {
          title: '6. Safer Material Swaps for Hot Cooking & Hydration',
          type: 'action',
          boxText: 'Swap nylon turners for 304 stainless steel, hardwood, or platinum-cured silicone; choose unlined 304/316 stainless steel or glass bottles.',
          content: 'Replace aged polyamide utensils with brushed 304 (18/8) stainless steel turners (for uncoated cookware), sealed hard maple/beech spoons, or LFGB-certified platinum-cured silicone (for nonstick pans). For daily hydration, uncoated food-grade 304/316 stainless steel or borosilicate glass bottles require zero interior plastic/epoxy liners and resist acidic beverages indefinitely.'
        }
      ],
      conclusion: 'Paired alerts #2026.4172 and #2026.4141 underscore the same rule: heat and acidity expose shortcuts in low-cost kitchenware chemistry. Upgrading high-heat tools to stainless steel or hardwood and acidic drink bottles to uncoated stainless steel eliminates both PAA and aluminium migration pathways.',
      faqs: [
        {
          question: 'What did EU RASFF Notification #2026.4172 flag?',
          answer: 'Notified by Belgium on May 12, 2026, #2026.4172 flagged migration of primary aromatic amines (PAAs) from Chinese-made nylon kitchen utensils routed via France.'
        },
        {
          question: 'What is the EU 10/2011 migration limit for primary aromatic amines?',
          answer: 'Following Regulation (EU) 2020/1245, each individual REACH Annex XVII Entry 43 PAA must be non-detectable at 0.002 mg/kg, and the sum of all other PAAs must not exceed 0.01 mg/kg.'
        },
        {
          question: 'What did EU RASFF Notification #2026.4141 identify?',
          answer: 'Notified by the Netherlands on May 12, 2026 during monitoring surveillance, #2026.4141 flagged excessive aluminium migration from a Chinese-origin drinking bottle.'
        },
        {
          question: 'What is the aluminium Specific Release Limit under Council of Europe CM/Res(2020)9?',
          answer: 'CM/Res(2020)9 sets a Specific Release Limit (SRL) of 5 mg/kg for aluminium released from metallic food contact materials (distinct from the 1 mg/kg SML for aluminium in EU 10/2011 plastics).'
        },
        {
          question: 'Are uncoated 304 stainless steel bottles safer than lined aluminium bottles for lemon water?',
          answer: 'Yes. Food-grade 304 (18/8) stainless steel needs no epoxy liner, does not leach aluminium into acidic drinks, and withstands dents without exposing reactive metal.'
        }
      ],
      relatedTools: [
        { name: 'Food Contact Migration Predictor', url: prefixUrl('en', 'food-contact-migration-predictor') },
        { name: 'Aluminum Foil & Acidic Leaching Simulator', url: prefixUrl('en', 'aluminum-foil-acidic-leaching-simulator') },
        { name: 'Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-ventless-hood-esp-ul-710b-ozone-safety-guide',
      title: 'Seguridad de Campanas Sin Ducto ESP: UL 710B, NFPA 96 Cap. 14 y Límites de Ozono',
      excerpt: 'Guía técnica sobre campanas comerciales de recirculación UL 710B: captura ESP Deutsch-Anderson, colmatación corona, EPA Método 202 (≤5.0 mg/m³) y límites de ozono OSHA/NIOSH/ACGIH.',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'Las campanas comerciales sin ducto permiten cocinar con equipos eléctricos en edificios sin salida al techo, pero devuelven el aire filtrado a la zona de respiración del personal. La seguridad depende del listado ANSI/UL 710B, los enclavamientos de NFPA 96 Capítulo 14, el límite EPA Método 202 (≤5.0 mg/m³) y lechos catalíticos de MnO2 activos.',
      sections: [
        {
          title: '1. Filtración Multietapa y Ecuación Deutsch-Anderson',
          type: 'science',
          boxText: 'UL 710B combina deflectores UL 1046 (>8 μm), ESP de 2 etapas (0.05–2.5 μm), postfiltros MERV/HEPA y carbón MnO2.',
          content: 'El humo submicrónico atraviesa las chicanas mecánicas. Los precipitadores electrostáticos (ESP) de 2 etapas ionizan partículas con alambres de tungsteno (+10 a +14 kV DC) y las capturan en placas colectoras (+5 a +7 kV DC). Con ~240–380 pie² (22–35 m²) efectivos en bancos dobles se cumple ≤5.0 mg/m³ bajo EPA Método 202.'
        },
        {
          title: '2. NFPA 96 Capítulo 14 (2021/2024; antes Cap. 13)',
          type: 'regulation',
          boxText: 'Exige listado ANSI/UL 710B, prohibición de sustituir filtros/equipos sin aprobación y corte en 5 segundos.',
          content: 'Las ediciones 2021 y 2024 de NFPA 96 reubicaron los sistemas de recirculación al Capítulo 14 (antes Cap. 13 en 2014). Obliga a mantener depósitos internos bajo 50 μm (0.002 in) y cortar la electricidad en 5 segundos si el flujo baja del 85% nominal, se abren puertas o actúa UL 300.'
        },
        {
          title: '3. Límites de Ozono OSHA, NIOSH y ACGIH',
          type: 'regulation',
          boxText: 'OSHA PEL: 0.10 ppm (TWA 8 h). NIOSH REL: techo 0.10 ppm. ACGIH TLV: 0.05 pesado, 0.08 moderado, 0.10 ligero, 0.20 (≤2 h).',
          content: 'La descarga corona genera 0.5–2.5 ppm de ozono bruto. OSHA 29 CFR 1910.1000 fija 0.10 ppm TWA, NIOSH establece techo 0.10 ppm y ACGIH publica TLVs según esfuerzo físico (0.05 ppm trabajo pesado). El catalizador MnO2/CuO convierte 2 O3 → 3 O2 por debajo de 0.05 ppm.'
        },
        {
          title: '4. Colmatación Corona según la Ley de Peek',
          type: 'science',
          boxText: 'La grasa polimerizada engrosa los alambres de 0.25 mm, elevando la tensión de inicio y reduciendo la captura.',
          content: 'Sin lavado regular, el barniz dieléctrico incrementa el radio efectivo r0 del alambre y suaviza la rugosidad m0, extinguiendo la emisión de electrones y dejando escapar humo azul a la cocina.'
        },
        {
          title: '5. Riesgo de Incendio por Arco en Placas Colectoras',
          type: 'warning',
          boxText: 'Separaciones de 6–10 mm a 600–1,000 kV/m con grasa y vapor provocan chispas de alta energía.',
          content: 'El lodo graso desigual reduce la rigidez dieléctrica del aire y produce arcos capaces de inflamar depósitos oxidados dentro del plenum si no se corta la alta tensión.'
        },
        {
          title: '6. Plan de Mantenimiento Preventivo',
          type: 'action',
          boxText: 'Remojo alcalino semanal (diario en parrillas), limpieza de aisladores, cambio MnO2 cada 3–6 meses y prueba anual.',
          content: 'Remoje las celdas en desengrasante alcalino (pH 9.5–11.0), limpie aisladores cerámicos/PTFE con alcohol isopropílico, sustituya el carbón catalítico antes de percibir olor penetrante a cloro y verifique anualmente los presostatos.'
        }
      ],
      conclusion: 'El funcionamiento seguro de campanas sin ducto exige disciplina en limpieza de celdas ESP, integridad UL 710B / NFPA 96 Cap. 14 y reemplazo puntual del catalizador de ozono MnO2.',
      faqs: [
        {
          question: '¿Por qué NFPA 96 menciona Cap. 13 o Cap. 14 para campanas sin ducto?',
          answer: 'En la edición 2014 era el Capítulo 13; en las ediciones 2021 y 2024 pasó al Capítulo 14.'
        },
        {
          question: '¿De qué agencia proviene el límite de ozono de 0.05 ppm?',
          answer: 'De ACGIH (TLV-TWA para trabajo pesado). NIOSH fija techo 0.10 ppm y OSHA PEL 0.10 ppm TWA.'
        },
        {
          question: '¿Qué límite fija EPA Método 202 para UL 710B?',
          answer: 'Las emisiones totales condensables descargadas al interior no deben superar 5.0 mg/m³.'
        },
        {
          question: '¿En cuántos segundos deben cortar energía los enclavamientos?',
          answer: 'En 5 segundos si el caudal cae bajo el 85%, se abre un acceso, falla ESP o actúa UL 300.'
        },
        {
          question: '¿Qué indica un olor acre similar al cloro bajo la campana?',
          answer: 'Saturación del lecho catalítico de MnO2 con fuga de ozono; reemplace el filtro de inmediato.'
        }
      ],
      relatedTools: [
        { name: 'Simulador ESP y Ozono en Campana Sin Ducto', url: prefixUrl('es', 'commercial-ventless-hood-esp-modeler') },
        { name: 'Eficiencia de Campana Extractora', url: prefixUrl('es', 'range-hood-extraction-efficiency-modeler') },
        { name: 'Simulador de Horno de Pizza de Cinta', url: prefixUrl('es', 'commercial-conveyor-pizza-oven-modeler') }
      ]
    },
    {
      slug: 'built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide',
      title: 'Retiro BUILT LUUM (CPSC #26-331): Riesgo de Pilas de Botón y Reembolso',
      excerpt: 'Guía oficial del retiro CPSC #26-331 (~75,700 vasos LED BUILT LUUM de 16 y 18 oz, oct 2024–dic 2025): riesgo de ingestión de pilas de botón, eliminación segura y reembolso.',
      date: DATE,
      readTime: '5 min de lectura',
      author: AUTHOR,
      intro: 'El 19 de marzo de 2026, la CPSC y Lifetime Brands retiraron ~75,700 vasos plásticos iluminados BUILT LUUM (16 y 18 oz) porque su base LED puede romperse y exponer pilas de botón preinstaladas, generando grave riesgo de quemaduras químicas internas y asfixia en niños.',
      sections: [
        {
          title: '1. Alcance Oficial del Retiro #26-331',
          type: 'regulation',
          boxText: '19 mar 2026 · ~75,700 unidades · $10–$15 · oct 2024 a dic 2025.',
          content: 'Vendidos en Builtny.com, Kroger, Hy-Vee, Meijer, Nordstrom Rack y Winn-Dixie con tapa, pajita y compartimento inferior LED.'
        },
        {
          title: '2. Diseños Estacionales Afectados',
          type: 'data',
          boxText: '12 diseños: Festive Forest, Merry Glow, Let It Snow, Winter Bloom, Merry Magic, Jolly Journey, Heart N Stars, USA, Stars, Flag, Windmill y Blue Fireworks.',
          content: 'Abarca colecciones de invierno y 4 de julio; revise alacenas de menaje estacional.'
        },
        {
          title: '3. Peligro de Quemadura Química por Pilas de Botón',
          type: 'science',
          boxText: 'La saliva genera electrólisis e hidróxido de sodio, perforando el esófago en menos de 2 horas.',
          content: 'Incluso sin síntomas inmediatos, una pila ingerida puede causar hemorragia mortal.'
        },
        {
          title: '4. Reportes de Incidentes',
          type: 'warning',
          boxText: 'Al menos 1 reporte de acceso infantil al compartimento; 0 lesiones confirmadas al anuncio.',
          content: 'Estos recipientes están sujetos a normas estrictas tipo Reese’s Law (16 CFR Part 1263).'
        },
        {
          title: '5. Eliminación Segura y Solicitud de Reembolso',
          type: 'action',
          boxText: 'Retire del alcance infantil, encinte las pilas, recíclelas y suba foto en builtny.com/pages/recall.',
          content: 'Deseche el módulo LED tras fotografiarlo para tramitar el reembolso completo con Lifetime Brands.'
        },
        {
          title: '6. Alternativas Seguras para Niños',
          type: 'action',
          boxText: 'Use acero inoxidable 304, polipropileno sin BPA o Tritan sin electrónica.',
          content: 'Eliminan por completo el riesgo de acceso a baterías y soportan caídas y lavavajillas.'
        }
      ],
      conclusion: 'Revise inmediatamente sus vasos estacionales BUILT LUUM, aísle las pilas de botón y solicite su reembolso oficial.',
      faqs: [
        {
          question: '¿Qué vasos entran en el retiro CPSC #26-331?',
          answer: 'Unos 75,700 vasos plásticos iluminados BUILT LUUM de 16 y 18 oz vendidos entre octubre de 2024 y diciembre de 2025.'
        },
        {
          question: '¿Dónde se vendieron?',
          answer: 'En Builtny.com, Kroger, Hy-Vee, Meijer, Nordstrom Rack y Winn-Dixie ($10–$15).'
        },
        {
          question: '¿Cómo se obtiene el reembolso?',
          answer: 'Registrándose en builtny.com/pages/recall y subiendo foto de la eliminación del módulo LED.'
        },
        {
          question: '¿Deben tirarse sueltas las pilas de botón?',
          answer: 'No; cubra los polos con cinta adhesiva y entréguelas en un punto de reciclaje de baterías.'
        },
        {
          question: '¿Hubo lesiones reportadas?',
          answer: 'Al menos un reporte de acceso al compartimento de batería, sin lesiones confirmadas al 19 de marzo de 2026.'
        }
      ],
      relatedTools: [
        { name: 'Escáner de Retiros de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Evaluador Infantil de Ingestión Tóxica', url: prefixUrl('es', 'child-safety-toxic-ingestion-evaluator') },
        { name: 'Estimador de Microplásticos y Plastificantes', url: prefixUrl('es', 'plasticizer-microplastic-burden-estimator') }
      ]
    },
    {
      slug: 'nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide',
      title: 'Alertas RASFF #2026.4172 y #2026.4141: Aminas en Nailon y Aluminio en Botellas',
      excerpt: 'Análisis de las alertas UE RASFF #2026.4172 (PAAs en utensilios de nailon) y #2026.4141 (aluminio en botellas), límites UE 10/2011 (0.002/0.01 mg/kg) y CM/Res(2020)9 (5 mg/kg).',
      date: DATE,
      readTime: '6 min de lectura',
      author: AUTHOR,
      intro: 'El 12 de mayo de 2026, el sistema RASFF de la UE emitió dos alertas relevantes: #2026.4172 (Bélgica: migración de aminas aromáticas primarias desde utensilios de nailon de China vía Francia) y #2026.4141 (Países Bajos: migración excesiva de aluminio desde una botella china).',
      sections: [
        {
          title: '1. Resumen Oficial #2026.4172 y #2026.4141',
          type: 'regulation',
          boxText: 'Ambas notificadas el 12 de mayo de 2026 como notificaciones de información para seguimiento.',
          content: 'RASFF #2026.4172 involucra poliamida/nailon; #2026.4141 se detectó en vigilancia de botellas de bebida.'
        },
        {
          title: '2. Por Qué Migran PAAs desde el Nailon Económico',
          type: 'science',
          boxText: 'Impurezas monoméricas y pigmentos azo se hidrolizan con calor (>100°C) y acidez.',
          content: 'El reciclado no apto o mal curado libera aminas aromáticas potencialmente carcinógenas hacia salsas y sopas calientes.'
        },
        {
          title: '3. Límites UE 10/2011 para PAAs',
          type: 'regulation',
          boxText: '0.002 mg/kg individual (REACH Anexo XVII Entrada 43) y 0.01 mg/kg suma total (UE 2020/1245).',
          content: 'Los utensilios de poliamida procedentes de China requieren además controles documentales según el Reglamento (UE) 284/2011.'
        },
        {
          title: '4. Aluminio en Botellas vs. CM/Res(2020)9 (5 mg/kg)',
          type: 'data',
          boxText: 'SRL 5 mg/kg en metales CM/Res(2020)9 (y SML 1 mg/kg en plásticos UE 10/2011).',
          content: 'Si el recubrimiento epoxi interno se fisura o descascara, el agua con limón o café disuelve aluminio rápidamente.'
        },
        {
          title: '5. Señales de Riesgo en Casa',
          type: 'warning',
          boxText: 'Descarte espátulas de nailon negras desgastadas y botellas de aluminio abolladas.',
          content: 'El olor químico al calentar o sabor metálico indican fallo de la barrera alimentaria.'
        },
        {
          title: '6. Sustituciones Seguras',
          type: 'action',
          boxText: 'Acero inoxidable 304, madera dura o silicona platino LFGB; botellas de acero 304/316 o vidrio.',
          content: 'Eliminan el riesgo de PAAs y la necesidad de recubrimientos epoxi internos.'
        }
      ],
      conclusion: 'Calor y acidez delatan fallos en materiales baratos; pasar a acero inoxidable 304, madera y silicona certificada corta ambos riesgos.',
      faqs: [
        {
          question: '¿Qué notificó RASFF #2026.4172?',
          answer: 'Migración de aminas aromáticas primarias (PAAs) desde utensilios de nailon chinos vía Francia (notificada por Bélgica el 12 de mayo de 2026).'
        },
        {
          question: '¿Cuál es el límite de PAAs bajo UE 10/2011?',
          answer: '0.002 mg/kg por cada PAA listada en REACH Anexo XVII y 0.01 mg/kg para la suma del resto.'
        },
        {
          question: '¿Qué detectó RASFF #2026.4141?',
          answer: 'Migración excesiva de aluminio desde una botella de origen chino (notificada por Países Bajos el 12 de mayo de 2026).'
        },
        {
          question: '¿Cuál es el SRL de aluminio en CM/Res(2020)9?',
          answer: '5 mg/kg para materiales metálicos (frente a 1 mg/kg SML en plásticos bajo UE 10/2011).'
        },
        {
          question: '¿Es mejor el acero inoxidable 304 sin recubrimiento?',
          answer: 'Sí; resiste bebidas ácidas sin requerir resinas internas ni liberar aluminio.'
        }
      ],
      relatedTools: [
        { name: 'Predictor de Migración Alimentaria', url: prefixUrl('es', 'food-contact-migration-predictor') },
        { name: 'Simulador de Lixiviación de Aluminio', url: prefixUrl('es', 'aluminum-foil-acidic-leaching-simulator') },
        { name: 'Escáner de Retiros de Productos', url: prefixUrl('es', 'product-recalls-scanner') }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-ventless-hood-esp-ul-710b-ozone-safety-guide',
      title: 'Segurança de Coifas Sem Duto ESP: UL 710B, NFPA 96 Cap. 14 e Ozônio',
      excerpt: 'Guia técnico sobre coifas comerciais de recirculação UL 710B: captura ESP Deutsch-Anderson, EPA Método 202 (≤5.0 mg/m³) e limites de ozônio OSHA/NIOSH/ACGIH.',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Coifas comerciais de recirculação permitem cozimento elétrico sem duto externo, mas devolvem ar filtrado à cozinha. Sua segurança exige listagem ANSI/UL 710B, intertravamentos da NFPA 96 Capítulo 14, limite EPA Método 202 (≤5.0 mg/m³) e leitos catalíticos MnO2 ativos.',
      sections: [
        {
          title: '1. Filtragem Multiestágio e Equação Deutsch-Anderson',
          type: 'science',
          boxText: 'UL 710B combina chicanas UL 1046 (>8 μm), ESP 2 estágios (0.05–2.5 μm), MERV/HEPA e carvão MnO2.',
          content: 'Sistemas duplos comerciais empregam ~240–380 pé² (22–35 m²) de placas coletoras para permanecer ≤5.0 mg/m³ conforme EPA Método 202.'
        },
        {
          title: '2. NFPA 96 Capítulo 14 (2021/2024; antes Cap. 13)',
          type: 'regulation',
          boxText: 'Exige ANSI/UL 710B, proibição de substituições não aprovadas e corte em 5 segundos.',
          content: 'As edições 2021 e 2024 transferiram sistemas de recirculação para o Capítulo 14 (antigo Cap. 13 em 2014), limitando gordura interna a 50 μm (0.002 in).'
        },
        {
          title: '3. Limites de Ozônio OSHA, NIOSH e ACGIH',
          type: 'regulation',
          boxText: 'OSHA PEL: 0.10 ppm TWA. NIOSH REL: teto 0.10 ppm. ACGIH TLV: 0.05 pesado, 0.08 moderado, 0.10 leve, 0.20 (≤2 h).',
          content: 'A descarga corona gera ozônio que precisa ser decomposto (2 O3 → 3 O2) por catalisador MnO2/CuO abaixo de 0.05 ppm na zona de respiração.'
        },
        {
          title: '4. Colmatação Corona pela Lei de Peek',
          type: 'science',
          boxText: 'Gordura polimerizada aumenta o raio efetivo r0 dos fios de 0.25 mm e derruba a eficiência.',
          content: 'Sem lavagem periódica, a captura de fumaça cai abaixo de 80% liberando aerossóis submicrométricos na cozinha.'
        },
        {
          title: '5. Risco de Incêndio por Arco Elétrico',
          type: 'warning',
          boxText: 'Gaps de 6–10 mm a 600–1.000 kV/m sofrem centelhamento com gordura e vapor.',
          content: 'Fontes de alta tensão devem extinguir arcos e desarmar os equipamentos antes de inflamar o plenum.'
        },
        {
          title: '6. Rotina de Manutenção Preventiva',
          type: 'action',
          boxText: 'Lavagem alcalina semanal (diária em charbroilers), isoladores limpos, troca MnO2 3–6 meses e teste anual.',
          content: 'Use desengordurante alcalino (pH 9.5–11.0), álcool isopropílico nos isoladores e verifique os pressostatos anualmente.'
        }
      ],
      conclusion: 'Mantenha conformidade combinando limpeza programada das células ESP, intertravamentos NFPA 96 Cap. 14 e troca oportuna do leito catalítico MnO2.',
      faqs: [
        {
          question: 'Por que NFPA 96 cita Cap. 13 ou Cap. 14?',
          answer: 'Na edição 2014 era Cap. 13; nas edições 2021 e 2024 passou ao Capítulo 14.'
        },
        {
          question: 'Qual órgão define 0.05 ppm de ozônio?',
          answer: 'A ACGIH (TLV-TWA para trabalho pesado). NIOSH tem teto 0.10 ppm e OSHA PEL 0.10 ppm TWA.'
        },
        {
          question: 'Qual o limite de emissão do EPA Método 202?',
          answer: 'No máximo 5.0 mg/m³ de vapores condensáveis de gordura na saída.'
        },
        {
          question: 'Qual o tempo máximo de corte dos intertravamentos UL 710B?',
          answer: '5 segundos em queda de vazão (<85%), abertura de porta, falha ESP ou disparo UL 300.'
        },
        {
          question: 'O que significa cheiro forte de cloro sob a coifa?',
          answer: 'Saturação do carvão MnO2 com fuga de ozônio; substitua o filtro imediatamente.'
        }
      ],
      relatedTools: [
        { name: 'Simulador ESP e Ozônio em Coifa Sem Duto', url: prefixUrl('pt', 'commercial-ventless-hood-esp-modeler') },
        { name: 'Eficiência de Coifa Exaustora', url: prefixUrl('pt', 'range-hood-extraction-efficiency-modeler') },
        { name: 'Simulador de Forno de Esteira para Pizza', url: prefixUrl('pt', 'commercial-conveyor-pizza-oven-modeler') }
      ]
    },
    {
      slug: 'built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide',
      title: 'Recall BUILT LUUM (CPSC #26-331): Risco de Bateria Botão e Reembolso',
      excerpt: 'Guia oficial do recall CPSC #26-331 (~75.700 copos LED BUILT LUUM de 16 e 18 oz, out 2024–dez 2025): perigo de ingestão de bateria botão e reembolso.',
      date: DATE,
      readTime: '5 min de leitura',
      author: AUTHOR,
      intro: 'Em 19 de março de 2026, a CPSC e a Lifetime Brands anunciaram o recall #26-331 cobrindo ~75.700 copos plásticos iluminados BUILT LUUM (16 e 18 oz) devido à exposição de baterias botão quando a base quebra.',
      sections: [
        {
          title: '1. Escopo Oficial #26-331',
          type: 'regulation',
          boxText: '19 mar 2026 · ~75.700 unidades · US$ 10–15 · out 2024 a dez 2025.',
          content: 'Vendidos em Builtny.com, Kroger, Hy-Vee, Meijer, Nordstrom Rack e Winn-Dixie.'
        },
        {
          title: '2. Estampas Sazonais Afetadas',
          type: 'data',
          boxText: '12 modelos de inverno e 4 de julho, incluindo Festive Forest, Merry Glow, USA e Blue Fireworks.',
          content: 'Inspecione armários com copos comemorativos guardados fora de época.'
        },
        {
          title: '3. Risco Grave de Queimadura Química',
          type: 'science',
          boxText: 'A eletrólise gera hidróxido de sódio e pode perfurar o esôfago em menos de 2 horas.',
          content: 'A ingestão exige emergência médica imediata mesmo sem sintomas aparentes.'
        },
        {
          title: '4. Relatos e Reese’s Law',
          type: 'warning',
          boxText: '1 relato de acesso infantil ao compartimento; 0 lesões confirmadas no anúncio.',
          content: 'Produtos com células botão seguem regras rígidas sob 16 CFR Part 1263.'
        },
        {
          title: '5. Descarte Seguro e Reembolso',
          type: 'action',
          boxText: 'Isole as baterias com fita, recicle e envie foto do descarte em builtny.com/pages/recall.',
          content: 'Descarte a base LED para receber o reembolso integral.'
        },
        {
          title: '6. Alternativas Seguras',
          type: 'action',
          boxText: 'Prefira aço inox 304, PP sem BPA ou Tritan sem LED.',
          content: 'Elimina totalmente riscos de ingestão de baterias.'
        }
      ],
      conclusion: 'Confira seus copos BUILT LUUM, descarte o módulo LED com segurança e peça o reembolso oficial.',
      faqs: [
        {
          question: 'Quais copos estão no recall CPSC #26-331?',
          answer: 'Cerca de 75.700 copos plásticos iluminados BUILT LUUM de 16 e 18 oz vendidos de out 2024 a dez 2025.'
        },
        {
          question: 'Onde foram comercializados?',
          answer: 'Em Builtny.com, Kroger, Hy-Vee, Meijer, Nordstrom Rack e Winn-Dixie.'
        },
        {
          question: 'Como solicitar reembolso?',
          answer: 'Em builtny.com/pages/recall mediante envio de foto da eliminação do módulo LED.'
        },
        {
          question: 'Posso jogar a bateria solta no lixo comum?',
          answer: 'Não; proteja os polos com fita e entregue em ponto de reciclagem de pilhas.'
        },
        {
          question: 'Houve ferimentos?',
          answer: 'Ao menos 1 relato de acesso ao compartimento, sem lesões confirmadas em 19 de março de 2026.'
        }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Avaliador Infantil de Ingestão Tóxica', url: prefixUrl('pt', 'child-safety-toxic-ingestion-evaluator') },
        { name: 'Estimador de Microplásticos', url: prefixUrl('pt', 'plasticizer-microplastic-burden-estimator') }
      ]
    },
    {
      slug: 'nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide',
      title: 'Alertas RASFF #2026.4172 e #2026.4141: Aminas em Nylon e Alumínio em Garrafas',
      excerpt: 'Análise dos alertas UE RASFF #2026.4172 (PAAs em utensílios de nylon) e #2026.4141 (alumínio em garrafa), limites UE 10/2011 e CM/Res(2020)9 (5 mg/kg).',
      date: DATE,
      readTime: '6 min de leitura',
      author: AUTHOR,
      intro: 'Em 12 de maio de 2026, o sistema RASFF registrou #2026.4172 (Bélgica: PAAs em utensílios de nylon da China via França) e #2026.4141 (Países Baixos: migração excessiva de alumínio em garrafa chinesa).',
      sections: [
        {
          title: '1. Resumo Oficial #2026.4172 e #2026.4141',
          type: 'regulation',
          boxText: 'Ambos de 12 de maio de 2026 como notificações de acompanhamento.',
          content: 'Reforçam os riscos de calor e acidez em utensílios de baixo custo.'
        },
        {
          title: '2. Migração de PAAs em Nylon de Baixa Qualidade',
          type: 'science',
          boxText: 'Impurezas e corantes azo se degradam acima de 100°C em molhos ácidos.',
          content: 'Reciclagem inadequada libera aminas aromáticas primárias perigosas.'
        },
        {
          title: '3. Limites UE 10/2011 (0.002 / 0.01 mg/kg)',
          type: 'regulation',
          boxText: '0.002 mg/kg individual (REACH Anexo XVII) e 0.01 mg/kg para a soma das demais.',
          content: 'Utensílios de poliamida chineses também exigem conformidade documental sob UE 284/2011.'
        },
        {
          title: '4. Alumínio vs. CM/Res(2020)9 (5 mg/kg SRL)',
          type: 'data',
          boxText: 'SRL 5 mg/kg para metais CM/Res(2020)9 (vs. 1 mg/kg SML plásticos UE 10/2011).',
          content: 'Revestimentos epóxi fissurados liberam alumínio rapidamente em bebidas cítricas.'
        },
        {
          title: '5. Sinais de Alerta',
          type: 'warning',
          boxText: 'Substitua espátulas de nylon derretidas e garrafas de alumínio amassadas.',
          content: 'Odor químico ou sabor metálico indicam perda da barreira protetora.'
        },
        {
          title: '6. Trocas Seguras',
          type: 'action',
          boxText: 'Aço inox 304, madeira maciça ou silicone platina LFGB; garrafas inox 304/316 ou vidro.',
          content: 'Eliminam tanto PAAs quanto migração de alumínio.'
        }
      ],
      conclusion: 'Trocar ferramentas de nylon envelhecidas e garrafas revestidas por aço inox 304 elimina ambos os riscos químicos.',
      faqs: [
        {
          question: 'O que apontou o alerta RASFF #2026.4172?',
          answer: 'Migração de PAAs em utensílios de nylon chineses via França (Bélgica, 12 mai 2026).'
        },
        {
          question: 'Qual o limite de PAAs na UE 10/2011?',
          answer: '0.002 mg/kg individual para PAAs REACH e 0.01 mg/kg para a soma das demais.'
        },
        {
          question: 'O que detectou o alerta #2026.4141?',
          answer: 'Migração excessiva de alumínio em garrafa chinesa (Países Baixos, 12 mai 2026).'
        },
        {
          question: 'Qual o SRL de alumínio em CM/Res(2020)9?',
          answer: '5 mg/kg para materiais metálicos em contato com alimentos.'
        },
        {
          question: 'Aço inox 304 é melhor para água com limão?',
          answer: 'Sim; dispensa revestimento epóxi interno e resiste à acidez.'
        }
      ],
      relatedTools: [
        { name: 'Preditor de Migração Alimentar', url: prefixUrl('pt', 'food-contact-migration-predictor') },
        { name: 'Simulador de Alumínio em Alimentos Ácidos', url: prefixUrl('pt', 'aluminum-foil-acidic-leaching-simulator') },
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-ventless-hood-esp-ul-710b-ozone-safety-guide',
      title: '商用无管道油烟罩 ESP 安全指南：UL 710B、NFPA 96 第 14 章与臭氧限值',
      excerpt: '详析商用内循环无管道油烟罩两段式 ESP、Deutsch-Anderson 方程、EPA Method 202（≤5.0 mg/m³）、NFPA 96 第 14 章及 OSHA/NIOSH/ACGIH 臭氧限值。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '商用无外排管道油烟罩可将净化后的空气排回室内，适用于无屋顶烟道场所。其安全完全依赖于 ANSI/UL 710B 认证、NFPA 96 第 14 章连锁机制、EPA Method 202（≤5.0 mg/m³）以及持续有效的 MnO2 催化除臭氧床。',
      sections: [
        {
          title: '1. 多级净化与 Deutsch-Anderson 捕集公式',
          type: 'science',
          boxText: 'UL 710B 包含 UL 1046 挡板（>8 μm）、两段式 ESP（0.05–2.5 μm）、MERV/HEPA 与 MnO2 活性炭床。',
          content: '双组商用电场有效集尘面积需约 240–380 平方英尺（22–35 m²），方可在 EPA Method 202 测试下满足 ≤5.0 mg/m³。'
        },
        {
          title: '2. NFPA 96 第 14 章（2021/2024 版；原第 13 章）',
          type: 'regulation',
          boxText: '强制 ANSI/UL 710B 认证、禁止擅自替换滤网与设备，并要求 5 秒内断电连锁。',
          content: '旧版 2014 归于第 13 章，而 2021 与 2024 版均归入第 14 章；内部积油厚度须低于 50 μm（0.002 英寸）。'
        },
        {
          title: '3. OSHA、NIOSH 与 ACGIH 臭氧限值',
          type: 'regulation',
          boxText: 'OSHA PEL：0.10 ppm（8 h TWA）。NIOSH REL：0.10 ppm 上限。ACGIH TLV：重体力 0.05、中等 0.08、轻体力 0.10、≤2 h 0.20 ppm。',
          content: '电晕放电产生 0.5–2.5 ppm 原始臭氧，经 MnO2/CuO 催化床分解（2 O3 → 3 O2）后须低于 0.05 ppm。'
        },
        {
          title: '4. 皮克（Peek）定律与电晕丝结焦失效',
          type: 'science',
          boxText: '油脂聚合增粗 0.25 mm 钨丝有效半径，抬升电晕起始电压导致捕集率跌破 80%。',
          content: '若不定期清洗，亚微米蓝烟会直接逃逸至后厨和就餐区。'
        },
        {
          title: '5. 集尘极板高压拉弧火灾隐患',
          type: 'warning',
          boxText: '6–10 mm 极板间距（600–1,000 kV/m）在油膜与水汽下易触发击穿火花。',
          content: '电源须具备灭弧检测与连锁停炉保护，防止引燃腔体油膜。'
        },
        {
          title: '6. 合规预防性维护清单',
          type: 'action',
          boxText: '每周碱性浸泡（扒炉每日）、异丙醇擦拭绝缘子、每 3–6 个月换 MnO2 碳层、年检差压开关。',
          content: '使用 pH 9.5–11.0 铝安全碱性除油剂浸泡，切勿拖延至出现刺鼻氯味。'
        }
      ],
      conclusion: '唯有坚持定期清洗 ESP 电极、严守 NFPA 96 第 14 章连锁并及时更换 MnO2 催化碳层，内循环油烟罩才能持续安全合规。',
      faqs: [
        {
          question: '为什么有资料写 NFPA 96 第 13 章，也有写第 14 章？',
          answer: '2014 年版为第 13 章，2021 与 2024 版移至第 14 章。'
        },
        {
          question: '0.05 ppm 臭氧限值源自哪个机构？',
          answer: 'ACGIH 针对重体力劳动的 8 小时 TLV-TWA；NIOSH 上限与 OSHA PEL 均为 0.10 ppm。'
        },
        {
          question: 'EPA Method 202 限值是多少？',
          answer: '出口总可凝结油脂颗粒物不得超过 5.0 mg/m³。'
        },
        {
          question: 'UL 710B 连锁须在几秒内切断灶具电源？',
          answer: '风量低于 85%、检修门打开、ESP 故障或 UL 300 动作时须在 5 秒内断电。'
        },
        {
          question: '闻到刺鼻氯味说明什么？',
          answer: 'MnO2 催化碳层已饱和发生臭氧穿透，需立即停机更换滤芯。'
        }
      ],
      relatedTools: [
        { name: '无管道油烟罩 ESP 与臭氧模拟器', url: prefixUrl('zh-cn', 'commercial-ventless-hood-esp-modeler') },
        { name: '抽油烟机排烟效率模拟器', url: prefixUrl('zh-cn', 'range-hood-extraction-efficiency-modeler') },
        { name: '商用链式披萨烤炉 CO 模拟器', url: prefixUrl('zh-cn', 'commercial-conveyor-pizza-oven-modeler') }
      ]
    },
    {
      slug: 'built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide',
      title: 'BUILT LUUM 发光杯召回（CPSC #26-331）：纽扣电池误吞风险与退款指南',
      excerpt: 'CPSC #26-331 官方召回解读（约 75,700 个 16/18 oz BUILT LUUM 塑料发光杯，2024.10–2025.12 售出）：底部 LED 破损暴露纽扣电池，附销毁退款步骤。',
      date: DATE,
      readTime: '5 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 3 月 19 日，CPSC 与 Lifetime Brands 宣布召回约 75,700 个 BUILT LUUM 塑料发光饮水杯（#26-331），其底部 LED 舱破裂后可能露出纽扣电池，造成严重误吞与体内化学灼伤风险。',
      sections: [
        {
          title: '1. 召回范围 #26-331',
          type: 'regulation',
          boxText: '2026-03-19 发布 · 约 75,700 个 · 10–15 美元 · 2024.10–2025.12。',
          content: '通过 Builtny.com、Kroger、Hy-Vee、Meijer、Nordstrom Rack 与 Winn-Dixie 销售。'
        },
        {
          title: '2. 涉及的 12 款节日图案',
          type: 'data',
          boxText: '含 Festive Forest、Merry Glow、Let It Snow、USA、Blue Fireworks 等冬季及独立日款式。',
          content: '请检查存放节日水杯的橱柜抽屉。'
        },
        {
          title: '3. 纽扣电池灼伤机理',
          type: 'science',
          boxText: '唾液导电产生氢氧化钠，最快 2 小时即可灼穿食道。',
          content: '一旦怀疑误吞必须立即送医急救。'
        },
        {
          title: '4. 事件报告与法规',
          type: 'warning',
          boxText: '至少 1 起儿童接触电池舱报告；公告时暂无确诊受伤。',
          content: '受 Reese’s Law（16 CFR Part 1263）严格监管。'
        },
        {
          title: '5. 安全销毁与退款',
          type: 'action',
          boxText: '绝缘封口回收电池，拍照上传 builtny.com/pages/recall 领取退款。',
          content: '务必远离儿童并彻底废弃 LED 底座。'
        },
        {
          title: '6. 安全替代品',
          type: 'action',
          boxText: '选用无电子元件的 304 不锈钢、PP 或 Tritan 水杯。',
          content: '从源头杜绝电池误吞隐患。'
        }
      ],
      conclusion: '请立即停用 BUILT LUUM 发光杯、按规回收电池并申请官方全额退款。',
      faqs: [
        {
          question: 'CPSC #26-331 涉及哪些产品？',
          answer: '2024 年 10 月至 2025 年 12 月售出的约 75,700 个 16 oz 与 18 oz BUILT LUUM 发光塑料杯。'
        },
        {
          question: 'BUILT LUUM 发光杯有哪些销售渠道？',
          answer: 'Builtny.com 及 Kroger、Hy-Vee、Meijer、Nordstrom Rack、Winn-Dixie（售价约 10–15 美元）。'
        },
        {
          question: '如何申请 BUILT LUUM 召回退款？',
          answer: '在 builtny.com/pages/recall 注册并上传 LED 底座销毁照片即可申请全额退款。'
        },
        {
          question: '纽扣电池能直接丢入厨房垃圾桶吗？',
          answer: '不能，应胶带绝缘电极后交至电池回收点。'
        },
        {
          question: '是否有人员受伤报告？',
          answer: '公告时有 1 起接触电池舱报告，0 起确诊受伤。'
        }
      ],
      relatedTools: [
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '儿童误吞毒性评估器', url: prefixUrl('zh-cn', 'child-safety-toxic-ingestion-evaluator') },
        { name: '塑化剂与微塑料负荷估算器', url: prefixUrl('zh-cn', 'plasticizer-microplastic-burden-estimator') }
      ]
    },
    {
      slug: 'nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide',
      title: '欧盟 RASFF #2026.4172 与 #2026.4141：尼龙厨具芳香胺迁移与饮水瓶铝超标解析',
      excerpt: '梳理 2026 年 5 月 12 日欧盟两起食品接触材料预警：尼龙厨具 PAAs（EU 10/2011 0.002/0.01 mg/kg）与饮水瓶铝迁移（CM/Res(2020)9 5 mg/kg SRL）。',
      date: DATE,
      readTime: '6 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 5 月 12 日，欧盟 RASFF 同时发布 #2026.4172（比利时通报：经法国输入的中国产尼龙厨具检出初级芳香胺 PAAs 迁移）与 #2026.4141（荷兰通报：中国产饮水瓶铝迁移超标）。',
      sections: [
        {
          title: '1. 通报核心信息',
          type: 'regulation',
          boxText: '均发布于 2026-05-12，列为跟进信息通报（information for follow-up）。',
          content: '分别覆盖聚酰胺铲勺与金属饮水瓶内壁安全。'
        },
        {
          title: '2. 尼龙厨具为何迁出 PAAs',
          type: 'science',
          boxText: '回收料残余单体与偶氮颜料在高温酸性汤汁中水解溶出。',
          content: '重复煎炒会加剧边缘软化和芳香胺释放。'
        },
        {
          title: '3. 欧盟 EU 10/2011 限量标准',
          type: 'regulation',
          boxText: 'REACH 附件 XVII 第 43 条单项 PAAs 不得检出（0.002 mg/kg）；其余总和 ≤0.01 mg/kg。',
          content: '中国产聚酰胺厨具还须遵守 (EU) No 284/2011 进口合规查验。'
        },
        {
          title: '4. 饮水瓶铝溶出与 CM/Res(2020)9',
          type: 'data',
          boxText: '欧洲委员会 CM/Res(2020)9 金属铝 SRL 为 5 mg/kg（塑料 EU 10/2011 SML 为 1 mg/kg）。',
          content: '内壁环氧涂层破损后接触柠檬水或咖啡会加速溶铝。'
        },
        {
          title: '5. 家用排查要点',
          type: 'warning',
          boxText: '淘汰发毛、异味、变形的黑色尼龙铲以及凹陷掉漆的铝水瓶。',
          content: '金属味或塑料焦味是涂层/材料失效信号。'
        },
        {
          title: '6. 安全替代材质',
          type: 'action',
          boxText: '改用 304 不锈钢铲、硬木勺或 LFGB 铂金硅胶；水瓶优选无涂层 304/316 不锈钢或玻璃。',
          content: '从根本上避开 PAAs 与铝迁移。'
        }
      ],
      conclusion: '高温与酸性饮品最易放大低价厨具的迁移风险，升级至食品级 304 不锈钢与认证材质即可长久安心。',
      faqs: [
        {
          question: 'RASFF #2026.4172 通报了什么？',
          answer: '比利时于 2026-05-12 通报经法国输入的中国产尼龙厨具存在初级芳香胺（PAAs）迁移。'
        },
        {
          question: 'EU 10/2011 对 PAAs 的限值是多少？',
          answer: 'REACH 清单单项 PAAs 检出限为 0.002 mg/kg，其余总和上限为 0.01 mg/kg。'
        },
        {
          question: 'RASFF #2026.4141 涉及什么？',
          answer: '荷兰于 2026-05-12 在监测中发现中国产饮水瓶铝迁移过量。'
        },
        {
          question: 'CM/Res(2020)9 中铝的释放限值是多少？',
          answer: '金属食品接触材料中铝的 SRL 为 5 mg/kg。'
        },
        {
          question: '柠檬水用 304 不锈钢水瓶更安全吗？',
          answer: '是的，无需内壁环氧涂层且抗酸性腐蚀。'
        }
      ],
      relatedTools: [
        { name: '食品接触迁移预测器', url: prefixUrl('zh-cn', 'food-contact-migration-predictor') },
        { name: '铝箔酸性溶出模拟器', url: prefixUrl('zh-cn', 'aluminum-foil-acidic-leaching-simulator') },
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-ventless-hood-esp-ul-710b-ozone-safety-guide',
      title: '業務用無排気フード ESP 安全ガイド：UL 710B・NFPA 96 第14章・オゾン基準',
      excerpt: '循環式業務用フードの2段式 ESP 捕集式、EPA Method 202（≤5.0 mg/m³）、NFPA 96 第14章インターロック、OSHA/NIOSH/ACGIH オゾン基準を詳説。',
      date: DATE,
      readTime: '8分',
      author: AUTHOR,
      intro: '無排気ダクト循環フードは排気ダクト設置が困難な施設でも電気調理を可能にしますが、清浄空気を室内へ戻すため、ANSI/UL 710B 認証・NFPA 96 第14章インターロック・EPA Method 202（≤5.0 mg/m³）・MnO2 オゾン触媒層の維持が不可欠です。',
      sections: [
        {
          title: '1. 多段ろ過と Deutsch-Anderson 方程式',
          type: 'science',
          boxText: 'UL 1046 バッフル（>8 μm）、2段 ESP（0.05〜2.5 μm）、MERV/HEPA、MnO2 活性炭床の複合構成。',
          content: 'デュアル業務用セル（約240〜380 sq ft / 22〜35 m²）で排出量を 5.0 mg/m³ 以下に抑えます。'
        },
        {
          title: '2. NFPA 96 第14章（2021/2024年版；旧第13章）',
          type: 'regulation',
          boxText: 'ANSI/UL 710B 認証、無断部品変更の禁止、5秒以内の自動遮断連動を義務化。',
          content: '2014年版の第13章から、2021・2024年版では第14章へ移動。内部油脂堆積は 50 μm 以下が原則です。'
        },
        {
          title: '3. OSHA・NIOSH・ACGIH オゾン許容基準',
          type: 'regulation',
          boxText: 'OSHA PEL：0.10 ppm TWA。NIOSH REL：上限 0.10 ppm。ACGIH TLV：重作業 0.05・中 0.08・軽 0.10・2h以下 0.20 ppm。',
          content: 'MnO2/CuO 触媒層でオゾンを急速分解（2 O3 → 3 O2）し、呼吸域濃度を 0.05 ppm 未満に保ちます。'
        },
        {
          title: '4. Peekの法則とコロナ線油垢失効',
          type: 'science',
          boxText: '重合油脂が 0.25 mm タングステン線を太らせ、捕集効率を80%未満へ低下。',
          content: '定期洗浄を怠ると青煙が厨房内へ漏洩します。'
        },
        {
          title: '5. 集塵極板アーク放電による火災リスク',
          type: 'warning',
          boxText: '6〜10 mm 間隔（600〜1,000 kV/m）の絶縁破壊スパークが油膜を着火。',
          content: 'アーク検知と電源遮断リレーの正常動作が必須です。'
        },
        {
          title: '6. 予防保全チェックリスト',
          type: 'action',
          boxText: '週次アルカリ浸漬洗浄（グリラー毎日）、碍子IPA清掃、MnO2 3〜6ヶ月交換、年次差圧点検。',
          content: 'pH 9.5〜11.0 のアルミ対応洗浄液を使用し、塩素臭がする前に触媒交換してください。'
        }
      ],
      conclusion: '定期的なセル洗浄・NFPA 96 第14章インターロック確認・MnO2触媒交換の徹底で安全な循環換気を維持できます。',
      faqs: [
        {
          question: 'NFPA 96 で第13章と第14章が混在する理由は？',
          answer: '2014年版では第13章でしたが、2021・2024年版で第14章へ移行しました。'
        },
        {
          question: '0.05 ppm のオゾン基準は NIOSH ですか ACGIH ですか？',
          answer: 'ACGIH の重作業8時間 TLV-TWA です。NIOSH 上限と OSHA PEL は 0.10 ppm です。'
        },
        {
          question: 'EPA Method 202 の排出上限は？',
          answer: '凝縮性油脂微粒子が 5.0 mg/m³ 以下である必要があります。'
        },
        {
          question: 'UL 710B インターロックの遮断時間は？',
          answer: '風量85%未満・扉開放・ESP故障・UL 300作動時に5秒以内で給電停止します。'
        },
        {
          question: '塩素のような刺激臭は何のサイン？',
          answer: 'MnO2 触媒飽和によるオゾン漏洩です。直ちに交換してください。'
        }
      ],
      relatedTools: [
        { name: '無排気フード ESP・オゾンモデラー', url: prefixUrl('ja', 'commercial-ventless-hood-esp-modeler') },
        { name: 'レンジフード排気効率モデラー', url: prefixUrl('ja', 'range-hood-extraction-efficiency-modeler') },
        { name: '業務用コンベアピザ炉 CO診断', url: prefixUrl('ja', 'commercial-conveyor-pizza-oven-modeler') }
      ]
    },
    {
      slug: 'built-luum-light-up-tumbler-cpsc-recall-26-331-safety-guide',
      title: 'BUILT LUUM 発光タンブラー回収（CPSC #26-331）：ボタン電池危険と返金手順',
      excerpt: 'CPSC #26-331 公式リコール解説（約75,700個、16/18 oz BUILT LUUM プラスチックタンブラー、2024年10月〜2025年12月販売）。',
      date: DATE,
      readTime: '5分',
      author: AUTHOR,
      intro: '2026年3月19日、CPSC と Lifetime Brands は約75,700個の BUILT LUUM 発光タンブラー（#26-331）をリコールしました。底部 LED 部の破損でボタン電池が露出し、誤飲による重篤な化学熱傷の恐れがあります。',
      sections: [
        {
          title: '1. リコール #26-331 対象範囲',
          type: 'regulation',
          boxText: '2026-03-19 発表・約75,700個・10〜15ドル・2024年10月〜2025年12月販売。',
          content: 'Builtny.com、Kroger、Hy-Vee、Meijer、Nordstrom Rack、Winn-Dixie で販売。'
        },
        {
          title: '2. 対象となる12柄',
          type: 'data',
          boxText: 'Festive Forest、Merry Glow、Let It Snow、USA、Blue Fireworks など冬季・独立記念日柄。',
          content: '季節用食器棚を必ず確認してください。'
        },
        {
          title: '3. ボタン電池誤飲の化学熱傷リスク',
          type: 'science',
          boxText: '唾液による電気分解で水酸化ナトリウムが発生し、最短2時間で食道穿孔。',
          content: '疑いがあれば直ちに救急受診が必要です。'
        },
        {
          title: '4. 報告件数と法規制',
          type: 'warning',
          boxText: '電池区画への接触報告1件、発表時の負傷確認は0件。',
          content: 'Reese’s Law（16 CFR Part 1263）に基づく厳しい安全基準が適用されます。'
        },
        {
          title: '5. 安全廃棄と返金申請',
          type: 'action',
          boxText: '端子をテープ絶縁して回収へ出し、builtny.com/pages/recall に廃棄写真を提出。',
          content: '子どもから遠ざけ LED ユニットを確実に廃棄してください。'
        },
        {
          title: '6. 安全な代替タンブラー',
          type: 'action',
          boxText: '電子部品のない 304 ステンレス・PP・Tritan 製を選択。',
          content: '電池露出リスクを完全に排除できます。'
        }
      ],
      conclusion: '該当柄をお持ちの場合は直ちに使用を中止し、電池を絶縁廃棄のうえ返金を申請してください。',
      faqs: [
        {
          question: 'CPSC #26-331 の対象製品は？',
          answer: '2024年10月〜2025年12月販売の約75,700個の 16/18 oz BUILT LUUM 発光プラスチックタンブラーです。'
        },
        {
          question: 'BUILT LUUM の主な販売店は？',
          answer: 'Builtny.com、Kroger、Hy-Vee、Meijer、Nordstrom Rack、Winn-Dixie（10〜15ドル）。'
        },
        {
          question: '返金の受け取り方は？',
          answer: 'builtny.com/pages/recall に登録し LED 部廃棄写真をアップロードします。'
        },
        {
          question: 'ボタン電池はそのまま捨てても良い？',
          answer: 'いいえ。端子を絶縁テープで覆い、電池回収ボックスへ出してください。'
        },
        {
          question: '負傷報告はありますか？',
          answer: '電池部への接触報告が1件ありますが、発表時の負傷確認は0件です。'
        }
      ],
      relatedTools: [
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: '子ども誤飲リスク評価ツール', url: prefixUrl('ja', 'child-safety-toxic-ingestion-evaluator') },
        { name: '可塑剤・マイクロプラスチック負荷推定', url: prefixUrl('ja', 'plasticizer-microplastic-burden-estimator') }
      ]
    },
    {
      slug: 'nylon-utensils-paa-rasff-2026-4172-aluminium-bottle-2026-4141-guide',
      title: 'EU RASFF #2026.4172 & #2026.4141：ナイロン器具の芳香族アミン溶出とアルミ水筒警告',
      excerpt: '2026年5月12日通知の2件を解析：PAAs 基準（EU 10/2011 0.002/0.01 mg/kg）と金属水筒アルミ SRL（CM/Res(2020)9 5 mg/kg）。',
      date: DATE,
      readTime: '6分',
      author: AUTHOR,
      intro: '2026年5月12日、EU RASFF は #2026.4172（ベルギー通知：中国製ナイロン器具の第一級芳香族アミン PAAs 溶出）および #2026.4141（オランダ通知：中国製飲料ボトルのアルミニウム過剰溶出）を公表しました。',
      sections: [
        {
          title: '1. 公式通知サマリー',
          type: 'regulation',
          boxText: '2026-05-12 付、いずれも追跡情報通知（information for follow-up）。',
          content: '加熱・酸性条件での溶出リスクが浮き彫りになりました。'
        },
        {
          title: '2. ナイロン製器具から PAAs が溶出する理由',
          type: 'science',
          boxText: '未反応モノマーやアゾ顔料が100°C超の酸性調理で分解・移行。',
          content: 'リサイクル樹脂や硬化不良が主要因です。'
        },
        {
          title: '3. EU 10/2011 基準値',
          type: 'regulation',
          boxText: 'REACH 対象 PAAs は個別 0.002 mg/kg 不検出、その他合計 0.01 mg/kg 上限。',
          content: '中国製ポリアミド器具には (EU) No 284/2011 の輸入検査規定も適用されます。'
        },
        {
          title: '4. アルミ水筒と CM/Res(2020)9（5 mg/kg）',
          type: 'data',
          boxText: '金属 SRL は 5 mg/kg（プラスチック EU 10/2011 SML は 1 mg/kg）。',
          content: '内面エポキシ塗装が傷むと柑橘系飲料等でアルミが溶出します。'
        },
        {
          title: '5. 家庭での見分け方',
          type: 'warning',
          boxText: '毛羽立ち・異臭のある黒ナイロンターナーや凹んだアルミ水筒は交換。',
          content: '金属臭や焦げ臭はバリア劣化のサインです。'
        },
        {
          title: '6. 安全な代替素材',
          type: 'action',
          boxText: '304ステンレス・天然木・LFGBプラチナシリコーン、無塗装304/316水筒やガラス。',
          content: 'PAAs とアルミ溶出リスクを同時に回避できます。'
        }
      ],
      conclusion: '高温と酸性飲料では安価な樹脂・塗装の弱点が露出します。304ステンレスや認証済み素材への更新が最も確実な対策です。',
      faqs: [
        {
          question: 'RASFF #2026.4172 の内容は？',
          answer: 'ベルギーが2026年5月12日に通知した、フランス経由中国製ナイロン調理器具からの PAAs 移行です。'
        },
        {
          question: 'EU 10/2011 の PAAs 基準は？',
          answer: 'REACH 対象は個別 0.002 mg/kg 不検出、その他合計は 0.01 mg/kg 以下です。'
        },
        {
          question: 'RASFF #2026.4141 の内容は？',
          answer: 'オランダが2026年5月12日に通知した中国製飲料ボトルのアルミ過剰溶出です。'
        },
        {
          question: 'CM/Res(2020)9 のアルミ SRL は？',
          answer: '金属製食品接触材料で 5 mg/kg です。'
        },
        {
          question: 'レモン水に無塗装 304 ステンレス水筒は安全？',
          answer: 'はい。内面エポキシ塗装が不要で酸に強くアルミ溶出がありません。'
        }
      ],
      relatedTools: [
        { name: '食品接触移行予測ツール', url: prefixUrl('ja', 'food-contact-migration-predictor') },
        { name: 'アルミ箔酸性溶出シミュレーター', url: prefixUrl('ja', 'aluminum-foil-acidic-leaching-simulator') },
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') }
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

console.log('\n🎉 Wave 126 guides built across all 5 languages (188 -> 191 / 955 total).');
