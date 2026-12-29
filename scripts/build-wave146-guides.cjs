#!/usr/bin/env node
/**
 * Wave 146: Publish 3 authoritative safety guides across 5 languages (218 -> 221 / 1,105 localized articles)
 * 1. commercial-plasma-activated-water-paw-fda-fsis-safety-guide
 * 2. eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide
 * 3. eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide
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
        slug: 'commercial-plasma-activated-water-paw-fda-fsis-safety-guide',
        title: 'Plasma-Activated Water (PAW) Food Safety Guide: FDA, FSIS 7120.1 & EU 2015/2283',
        excerpt: 'Fact-checked regulatory and chemistry guide to cold atmospheric plasma-activated water (PAW): peroxynitrous acid kinetics (pKa ≈ 6.8, k ≈ 1.25 s⁻¹, t½ ≈ 0.55 s), why PAW lacks blanket FDA/FSIS 7120.1/NOP approval, synthetic-additive-free vs. nitrite-free curing (9 CFR § 424.21), FDA 21 CFR § 173.315 PAA 80 ppm cap, and OSHA O3/NO2 limits.',
        intro: 'Cold atmospheric plasma-activated water (PAW) generates reactive oxygen and nitrogen species (RONS) using ambient air, electricity, and water. While promising for fresh produce decontamination and alternative meat curing, marketing claims frequently overstate regulatory approvals and mislabel plasma-generated nitrite as nitrite-free.',
        sections: [
          { title: '1. Actual Regulatory Status: FDA, FSIS 7120.1 & EU 2015/2283', type: 'regulation', boxText: 'PAW = Emerging technology (NO blanket approval) · Aqueous O3 = 21 CFR § 173.368 & FSIS 7120.1.', content: 'Unlike aqueous or gaseous ozone (authorized under FDA 21 CFR § 173.368 and listed in USDA FSIS Directive 7120.1), generic plasma-activated water does not hold a blanket approval for meat, poultry, or produce processing. Commercial US adoption requires case-by-case FDA GRAS/FCN evaluation and explicit FSIS Directive 7120.1 listing for inspected meats, organic certifier approval under USDA NOP (7 CFR Part 205), and Novel Food evaluation in Europe under Regulation (EU) 2015/2283.' },
          { title: '2. Peroxynitrous Acid Chemistry (pKa ≈ 6.8, t½ ≈ 0.55 s)', type: 'science', boxText: 'NO2⁻ + H2O2 + H⁺ → ONOOH + H2O · ONOOH ⇌ ONOO⁻ + H⁺ [pKa ≈ 6.8] · k ≈ 1.25 s⁻¹ at 25°C.', content: 'Air-plasma discharge produces nitric oxide (•NO), ozone, and hydroxyl precursors that dissolve into water to form H2O2, NO2⁻, NO3⁻, and acidic pH. Under acidic conditions, nitrite reacts with peroxide to yield peroxynitrous acid (ONOOH). Protonated ONOOH decays rapidly by first-order kinetics (k ≈ 1.25 s⁻¹, half-life ≈ 0.55 s at 25°C) mainly to nitrate, with a minor homolytic pathway forming oxidizing •OH and •NO2 radicals.' },
          { title: '3. Venturi Hydrodynamic Cavitation vs. Bubbling Columns', type: 'science', boxText: 'Sparging columns: < 18–25% transfer · Sanitary 316L venturi: ~85–95% Henry’s law transfer.', content: 'Conventional bubbling spargers release millimeter-scale bubbles that float out before short-lived RONS dissolve. Forcing pressurized feed water through a sanitary AISI 316L venturi throat drops static pressure below vapor pressure, shearing plasma gas into 20–50 µm micro-bubbles and dramatically increasing interfacial surface area.' },
          { title: '4. Synthetic-Additive-Free Is NOT Truly "Nitrite-Free"', type: 'warning', boxText: 'PAW curing delivers 120–250 mg/L NO2⁻ · USDA FSIS 9 CFR § 424.21 rules still apply.', content: 'When high-nitrite PAW reacts with myoglobin to form cured pink nitrosylhemochrome (MbFe²⁺-NO), it replaces synthetic sodium nitrite (E250) or cultured celery powder with in-situ plasma-generated nitrite. Because nitrite ions are still functionally present, residual nitrite ceilings (e.g., 156 ppm ingoing in cooked sausage / 120 ppm in pumped bacon under 9 CFR § 424.21), Clostridium botulinum validation, and nitrosamine formation risks remain fully relevant.' },
          { title: '5. Comparing Produce Wash Limits: PAA 80 ppm Cap', type: 'data', boxText: 'FDA 21 CFR § 173.315 caps peroxyacetic acid (PAA) at ≤ 80 ppm for fruit & vegetable wash water.', content: 'Industry tables often misquote 220 ppm under 21 CFR § 173.315. In reality, § 173.315 caps peroxyacetic acid at 80 ppm for washing fruits and vegetables (higher poultry/meat levels rely on separate FDA Food Contact Notifications). PAW avoids adding sodium hypochlorite or chlorate/perchlorate DBPs, though pilot produce washes generally achieve 1.0–3.5 log rather than universal 5.5-log kills.' },
          { title: '6. Worker Off-Gas Controls: OSHA O3 & NO2 Limits', type: 'action', boxText: 'O3: OSHA 0.10 ppm TWA / NIOSH 5 ppm IDLH · NO2: OSHA 5 ppm Ceiling / NIOSH 1.0 ppm STEL.', content: 'Air-plasma reactors inevitably generate ozone and nitrogen dioxide in off-gas. Processors must capture reactor exhaust through heated MnO2/CuO (Carulite 200) catalytic destructors, maintain ambient gas detectors interlocked to high-voltage relays, and verify workplace air below OSHA and NIOSH limits.' }
        ],
        conclusion: 'PAW is a promising non-thermal research technology—not yet a universally approved drop-in sanitizer or nitrite-free cure. Rigorous engineering separates empirical screening models from FDA/FSIS/EU clearance, challenge-study validation, and OSHA off-gas controls.',
        faqs: [
          { question: 'Is PAW listed as broadly approved in USDA FSIS Directive 7120.1?', answer: 'No. Generic PAW lacks a blanket FSIS 7120.1 listing; meat and poultry processors need case-by-case FDA GRAS/FCN clearance and FSIS inclusion.' },
          { question: 'Why is PAW-cured meat not strictly nitrite-free?', answer: 'Because air-plasma-activated water produces dissolved NO2⁻ and NO3⁻ ions that perform the exact same myoglobin curing chemistry as synthetic E250.' },
          { question: 'What is the half-life of peroxynitrous acid (ONOOH) at 25°C?', answer: 'With a first-order decay rate constant of roughly 1.25 s⁻¹, the half-life of protonated ONOOH at 25°C is approximately 0.55 seconds (pKa ≈ 6.8).' },
          { question: 'What is the FDA 21 CFR § 173.315 limit for peroxyacetic acid on produce?', answer: '80 ppm maximum in wash or flume water for fruits and vegetables.' },
          { question: 'Which worker exposure limits apply to PAW reactor off-gas?', answer: 'OSHA 0.10 ppm 8-hr TWA for ozone (NIOSH 0.10 ppm Ceiling / 5 ppm IDLH) and OSHA 5 ppm Ceiling for NO2 (NIOSH 1.0 ppm STEL).' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler', name: 'Continuous PAW Modeler', desc: 'Simulate venturi mass transfer, ONOOH & OSHA exhaust.' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Cold Gaseous Ozone Modeler', desc: 'Compare FDA 21 CFR § 173.368 ozone limits.' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Cold Plasma Decontamination Modeler', desc: 'Check gas-phase O3 & NO2 ceilings.' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide',
        title: 'EU Regulation (EU) 2026/2412 Explained: 4 New Food-Contact Plastics & Infant Formula Bans',
        excerpt: 'Official breakdown of Commission Regulation (EU) 2026/2412 (adopted Oct 28, 2026; in force Nov 18, 2026) amending Annex I of Reg. (EU) No 10/2011: FCM 1086 carbon fibres in PEEK, FCM 1087 uncoated nano-CaCO3, FCM 1088 PLA esters, FCM 1090 NMDA/MODA polyamide co-monomers, Note 32/33, and infant formula exclusions.',
        intro: 'On October 29, 2026, the European Union published Commission Regulation (EU) 2026/2412 (adopted October 28, 2026; entered into force November 18, 2026), updating Annex I of Regulation (EU) No 10/2011 with four newly authorized food-contact plastic substances—two explicitly prohibited from infant formula contact.',
        sections: [
          { title: '1. Legislative Timeline & Link to Reg. (EU) 2026/2376', type: 'regulation', boxText: 'Adopted Oct 28, 2026 · Published Oct 29, 2026 · In force Nov 18, 2026 (amends Reg. 10/2011 Annex I).', content: 'Regulation (EU) 2026/2412 updates the Union List of authorized virgin plastic substances following EFSA safety opinions. It was published alongside Commission Regulation (EU) 2026/2376, which tightened recycled plastic traceability and Type P / Type C Declarations of Compliance under Regulation (EU) 2022/1616.' },
          { title: '2. FCM No. 1086: Chopped Carbon Fibres in PEEK', type: 'data', boxText: 'Max 40% w/w in PEEK · Min 95% w/w carbon · Non-nanoscale (diameter > 100 nm).', content: 'Chopped carbon fibres from carbonised polyacrylonitrile are authorized as a filling and reinforcing material up to 40% w/w exclusively in polyether ether ketone (PEEK) polymers. Specifications require at least 95% carbon content and prohibit nanoscale fibres in any dimension (diameter > 100 nm).' },
          { title: '3. FCM No. 1087: Uncoated Nano-Precipitated CaCO3', type: 'warning', boxText: 'BANNED for infant formula contact · Uncoated nanoform ONLY · Note 32 (OML acidic risk).', content: 'Uncoated nano-precipitated calcium carbonate is permitted as a polymer filler, but carries two major guardrails: (1) it must NOT be used in materials intended for infant formula contact, and (2) Note 32 flags a risk of exceeding the 10 mg/dm² overall migration limit (OML) when contacting acidic foods.' },
          { title: '4. FCM No. 1088: PLA Ester Plasticizers (SML 0.05 mg/kg)', type: 'data', boxText: 'Max 15% w/w in starch-free PLA · SML 0.05 mg/kg · ≤ 40°C / 10 days (water, produce, vinegar) · Note 33.', content: 'Poly(2-hydroxypropanoic acid), n-octyl/n-decyl esters are authorized up to 15% w/w strictly in polylactic acid (PLA) articles without starch or migration-enhancing additives. Contact is capped at ≤ 40°C for up to 10 days with specific foods (water, fresh/chilled fruit and vegetables, vinegar), with Note 33 warning of potential SML exceedances outside simulant B (3% acetic acid).' },
          { title: '5. FCM No. 1090: NMDA/MODA Polyamide Co-Monomers', type: 'warning', boxText: 'BANNED for infant formula & human milk · SML 0.05 mg/kg (sum) · Oligomers < 1,000 Da ≤ 5 mg/kg.', content: 'The mixture of 1,9-nonanediamine (NMDA) and 2-methyl-1,8-octanediamine (MODA) is approved as a co-monomer with terephthalic acid for polyamides. Strict controls include a combined SML of 0.05 mg/kg, a 5 mg/kg cap on migrating oligomers below 1,000 Da, and an explicit ban from infant formula and human milk contact.' },
          { title: '6. Practical Takeaways for Families & Baby Feeding', type: 'action', boxText: 'Choose borosilicate glass or 304 stainless steel for infant formula, hot liquids & acidic foods.', content: 'Regulations update industrial B2B supply chains—home labels rarely list FCM entry numbers. Because acidic foods raise overall migration risk in filled polymers and nano/oligomer exclusions specifically protect infants, prepare hot formula and acidic purees in Type 3.3 borosilicate glass, medical-grade platinum silicone nipples, or 304 stainless steel containers.' }
        ],
        conclusion: 'Regulation (EU) 2026/2412 keeps EFSA-evaluated additives tightly bounded by polymer type, food simulant, temperature, and infant exclusions. At home, inert borosilicate glass and 304 stainless steel remain the simplest zero-guesswork choice for baby feeding and hot acidic meals.',
        faqs: [
          { question: 'When did Commission Regulation (EU) 2026/2412 enter into force?', answer: 'It was adopted October 28, 2026, published October 29, 2026, and entered into force November 18, 2026.' },
          { question: 'Which substances under EU 2026/2412 are banned from infant formula contact?', answer: 'FCM No. 1087 (uncoated nano-precipitated calcium carbonate) is banned from infant formula, and FCM No. 1090 (NMDA/MODA polyamide co-monomers) is banned from both infant formula and human milk.' },
          { question: 'What is Note 32 for FCM No. 1087?', answer: 'It warns that uncoated nano-precipitated calcium carbonate may cause plastic articles to exceed the overall migration limit (OML) when exposed to acidic foods.' },
          { question: 'Can FCM No. 1088 PLA packaging be used for hot soup or microwave reheating?', answer: 'No. Its authorization is restricted to ≤ 40°C for up to 10 days with water, fresh/chilled fruit and vegetables, or vinegar.' },
          { question: 'What is the safest container material for mixing warm infant formula?', answer: 'Borosilicate glass or 304 (18/8) stainless steel bottles and pitchers, avoiding heated plastic wear.' }
        ],
        tools: [
          { slug: 'baby-bottle-safety-checker', name: 'Baby Bottle Safety Checker', desc: 'Check sterilizing, microwave & glass options.' },
          { slug: 'food-contact-migration-predictor', name: 'Food Contact Migration Predictor', desc: 'Model heat, acid & EU 10/2011 SML rules.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Kitchen Plastic Leaching Checker', desc: 'Compare polymer limits & safer swaps.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide',
        title: 'EU RASFF #2026.8150 Kitchen Ladle PAA Alert & #2026.10341 Truffle Cadmium Rejection',
        excerpt: 'Official guide to two late-2026 EU RASFF notifications: #2026.8150 (Sep 15, 2026, Malta alert via Italy; China-origin kitchen ladle, primary aromatic amines) under Reg. (EU) 2020/1245 (0.002 mg/kg LOD) & Reg. 284/2011, and #2026.10341 (Nov 20, 2026, Croatia border rejection; fresh truffles from China, cadmium).',
        intro: 'Late-2026 EU Rapid Alert System for Food and Feed (RASFF) records highlight two distinct contamination pathways reaching home kitchens: chemical migration from dark polyamide cooking ladles (#2026.8150) and environmental heavy-metal accumulation in specialty agricultural imports (#2026.10341).',
        sections: [
          { title: '1. Exact Facts: EU RASFF #2026.8150 (Kitchen Ladle PAA Alert)', type: 'regulation', boxText: 'Ref: 2026.8150 · Sep 15, 2026 · Notifier: Malta · Via: Italy · Origin: China · Type: Alert notification.', content: 'Malta submitted an alert notification on September 15, 2026 flagging migration of primary aromatic amines (PAAs) from a kitchen ladle manufactured in China and imported through Italy. Alert notifications indicate a product that reached EU markets requiring rapid member-state follow-up and withdrawal checks.' },
          { title: '2. Why PAAs Trigger EU Alert Notifications', type: 'science', boxText: 'Reg. (EU) 2020/1245: restricted PAAs non-detectable at LOD 0.002 mg/kg (other PAAs sum ≤ 0.01 mg/kg).', content: 'Primary aromatic amines are suspected genotoxic carcinogens linked to incomplete polyamide/nylon curing, dark azo dyes, and recycled scrap feedstock. Hot soups, acidic tomato sauces, and oil accelerate migration—especially when utensils rest on scorching pot rims.' },
          { title: '3. EU Border Enforcement: Regulation (EU) No 284/2011', type: 'regulation', boxText: 'Mandatory lab reports & consignment declarations for China/HK nylon & melamine kitchenware.', content: 'Because recurring PAA and formaldehyde failures stem from low-grade polyamide and melamine tableware, Commission Regulation (EU) No 284/2011 mandates documentary Declarations of Compliance, specific migration test certificates, and targeted EU border checks.' },
          { title: '4. Exact Facts: EU RASFF #2026.10341 (Cadmium in Fresh Truffles)', type: 'data', boxText: 'Ref: 2026.10341 · Nov 20, 2026 · Notifier: Croatia · Origin: China · Type: Border rejection.', content: 'On November 20, 2026, Croatia issued a border-control rejection for fresh truffles originating in China after detecting excessive cadmium levels. Unlike #2026.8150, border rejections detain contaminated consignments at entry so they cannot enter EU retail distribution.' },
          { title: '5. How Cadmium Enters Fungi & How Home Kitchens Reduce Risk', type: 'science', boxText: 'Fungi bioaccumulate soil cadmium · Diversify sources & check origin/import documentation.', content: 'Wild and cultivated fungi (mushrooms, truffles) can bioaccumulate cadmium from mineral-rich or industrially impacted soils. Because cadmium is cumulative in kidneys and bone and cannot be washed or cooked away, consumers should vary mushroom/truffle species, buy from traceable suppliers meeting EU/FDA testing limits, and avoid unverified bulk imports.' },
          { title: '6. Zero-PAA Utensil Swaps & Recall-Check Habits', type: 'action', boxText: 'Upgrade hot-soup ladles to 304 (18/8) stainless steel, solid wood, or platinum-cured silicone.', content: 'Retire scratched, softened, or odorous black nylon ladles and turners. For boiling broths and acidic stews, 304 stainless steel and single-piece unfinished hardwood eliminate polymer amine migration completely; use verified platinum-cured silicone only when protecting nonstick coatings.' }
        ],
        conclusion: 'EU RASFF #2026.8150 reinforces the case for swapping black nylon soup ladles to 304 stainless steel or hardwood, while #2026.10341 underscores why border screening and traceable sourcing matter for heavy-metal-prone culinary fungi.',
        faqs: [
          { question: 'What is EU RASFF notification #2026.8150?', answer: 'A September 15, 2026 alert notification by Malta flagging migration of primary aromatic amines (PAAs) from a kitchen ladle manufactured in China and imported via Italy.' },
          { question: 'How does #2026.8150 differ from #2026.10341?', answer: '#2026.8150 is an alert notification for a kitchen utensil (PAAs) that triggered market follow-up, whereas #2026.10341 is a November 20, 2026 Croatian border rejection detaining cadmium-contaminated fresh truffles before retail entry.' },
          { question: 'What is the EU PAA detection limit under Reg. (EU) 2020/1245?', answer: '0.002 mg/kg LOD (non-detectable) for REACH Annex XVII Entry 43 Appendix 8 PAAs, and 0.01 mg/kg sum for other unlisted PAAs.' },
          { question: 'Can washing or cooking remove cadmium from truffles or mushrooms?', answer: 'No. Cadmium binds inside fungal tissue and is heat-stable; prevention relies on soil safety, border testing, and varied sourcing.' },
          { question: 'What is the safest soup ladle material for boiling acidic sauces?', answer: 'Single-piece 304 (18/8) stainless steel or unfinished solid hardwood—avoid leaving nylon ladles resting in hot pots.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track EU RASFF, FDA & CPSC alerts.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Kitchen Plastic Leaching Checker', desc: 'Check heat, acid & nylon limits.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Stainless Steel Leaching Modeler', desc: 'Verify 304/316L alloy safety.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-plasma-activated-water-paw-fda-fsis-safety-guide',
        title: 'Seguridad del Agua Activada por Plasma (PAW): FDA, FSIS 7120.1 y UE 2015/2283',
        excerpt: 'Guía verificada sobre PAW: cinética ONOOH (pKa ≈ 6,8, k ≈ 1,25 s⁻¹, t½ ≈ 0,55 s), por qué carece de aprobación general FDA/FSIS/NOP, curado con nitrito in situ (9 CFR § 424.21), tope PAA de 80 ppm (21 CFR § 173.315) y límites OSHA O3/NO2.',
        intro: 'El agua activada por plasma frío (PAW) genera especies reactivas (RONS) con aire, electricidad y agua, pero el marketing suele exagerar sus aprobaciones regulatorias y llamar "sin nitritos" al nitrito generado por plasma.',
        sections: [
          { title: '1. Estado Regulatorio Real', type: 'regulation', boxText: 'PAW = Tecnología emergente · Ozono O3 = 21 CFR § 173.368 y FSIS 7120.1.', content: 'El PAW no tiene aprobación general en FDA, USDA FSIS Directive 7120.1 ni USDA NOP. Requiere evaluación caso por caso y revisión de Nuevo Alimento UE (EU) 2015/2283.' },
          { title: '2. Cinética del Ácido Peroxinitroso (ONOOH)', type: 'science', boxText: 'ONOOH ⇌ ONOO⁻ + H⁺ [pKa ≈ 6,8] · k ≈ 1,25 s⁻¹ (t½ ≈ 0,55 s a 25°C).', content: 'En medio ácido, nitrito y H2O2 producen ONOOH, que decae rápidamente a nitrato con una vía menor de radicales •OH y •NO2.' },
          { title: '3. Cavitación Venturi frente a Burbujeo', type: 'science', boxText: 'Burbujeo < 18–25% · Venturi 316L ~85–95% transferencia.', content: 'La cavitación genera microburbujas de 20–50 µm que multiplican la disolución según la ley de Henry.' },
          { title: '4. Sin Aditivos Sintéticos ≠ "Sin Nitritos"', type: 'warning', boxText: '120–250 mg/L NO2⁻ · Aplica USDA FSIS 9 CFR § 424.21.', content: 'El PAW sustituye E250 sintético por nitrito generado in situ. Siguen aplicando límites residuales (156 ppm embutido / 120 ppm bacon), C. botulinum y nitrosaminas.' },
          { title: '5. Tope Real del Ácido Peracético (PAA)', type: 'data', boxText: 'FDA 21 CFR § 173.315: máximo 80 ppm en frutas y verduras.', content: 'Los niveles de 220 ppm en aves usan notificaciones FCN separadas, no § 173.315.' },
          { title: '6. Límites Laborales OSHA/NIOSH', type: 'action', boxText: 'O3: 0,10 ppm TWA / 5 ppm IDLH · NO2: 5 ppm techo / 1,0 ppm STEL.', content: 'Imprescindible usar destructor catalítico MnO2/CuO y sensores ambientales.' }
        ],
        conclusion: 'El PAW es una tecnología prometedora pero emergente: diferencie siempre los modelos ilustrativos de la validación microbiológica y las aprobaciones FDA/FSIS/UE.',
        faqs: [
          { question: '¿Está aprobado el PAW en FSIS Directive 7120.1?', answer: 'No de forma general; requiere evaluación caso por caso ante FDA y USDA FSIS.' },
          { question: '¿La carne curada con PAW no contiene nitritos?', answer: 'Sí contiene nitrito generado por plasma; no es estrictamente libre de nitritos.' },
          { question: '¿Cuál es la vida media de ONOOH a 25°C?', answer: 'Aproximadamente 0,55 segundos (k ≈ 1,25 s⁻¹, pKa ≈ 6,8).' },
          { question: '¿Cuál es el límite de PAA en lavado vegetal bajo 21 CFR § 173.315?', answer: '80 ppm como máximo.' },
          { question: '¿Qué gases debe vigilar OSHA en reactores PAW?', answer: 'Ozono (0,10 ppm TWA) y NO2 (5 ppm techo; NIOSH 1,0 ppm STEL).' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler', name: 'Simulador Continuo PAW', desc: 'Modele transferencia venturi, ONOOH y OSHA.' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Simulador de Ozono Frío', desc: 'Compare límites FDA 21 CFR § 173.368.' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Simulador de Plasma Frío', desc: 'Revise límites de O3 y NO2.' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide',
        title: 'Reglamento UE 2026/2412: 4 Nuevas Sustancias Plásticas y Prohibiciones para Lactantes',
        excerpt: 'Análisis del Reglamento (UE) 2026/2412 (en vigor el 18 nov 2026) que modifica el Anexo I de (UE) 10/2011: FCM 1086, 1087, 1088 y 1090, Notas 32/33 y exclusiones en fórmula infantil.',
        intro: 'El 18 de noviembre de 2026 entró en vigor el Reglamento (UE) 2026/2412, añadiendo cuatro entradas a la lista positiva de plásticos en contacto con alimentos.',
        sections: [
          { title: '1. Cronograma y Relación con (UE) 2026/2376', type: 'regulation', boxText: 'Adoptado 28 oct · Publicado 29 oct · En vigor 18 nov 2026.', content: 'Actualiza el Anexo I del Reglamento (UE) 10/2011 en paralelo a las reglas de trazabilidad de plásticos reciclados de (UE) 2026/2376.' },
          { title: '2. FCM 1086: Fibras de Carbono en PEEK', type: 'data', boxText: 'Máx. 40% p/p · ≥ 95% carbono · Diámetro > 100 nm.', content: 'Refuerzo autorizado exclusivamente en PEEK y fuera de escala nanométrica.' },
          { title: '3. FCM 1087: Nano-CaCO3 Sin Recubrir', type: 'warning', boxText: 'PROHIBIDO en fórmula infantil · Nota 32 (OML ácido).', content: 'Solo forma nano sin recubrir; Nota 32 advierte riesgo de superar 10 mg/dm² en alimentos ácidos.' },
          { title: '4. FCM 1088: Ésteres en PLA', type: 'data', boxText: 'Máx. 15% p/p sin almidón · LME 0,05 mg/kg · ≤ 40°C / 10 días.', content: 'Limitado a agua, frutas/verduras frescas o refrigeradas y vinagre; incluye Nota 33.' },
          { title: '5. FCM 1090: NMDA/MODA en Poliamidas', type: 'warning', boxText: 'PROHIBIDO en fórmula infantil y leche materna · LME 0,05 mg/kg.', content: 'Oligómeros < 1.000 Da limitados a ≤ 5 mg/kg.' },
          { title: '6. Alternativas Seguras en Casa', type: 'action', boxText: 'Vidrio borosilicato 3.3 o acero inoxidable 304.', content: 'La opción más segura para biberones calientes y alimentos ácidos.' }
        ],
        conclusion: 'Para lactantes y preparaciones calientes ácidas, prefiera vidrio borosilicato y acero inoxidable 304 frente a plásticos con cargas o aditivos restringidos.',
        faqs: [
          { question: '¿Cuándo entró en vigor (UE) 2026/2412?', answer: 'El 18 de noviembre de 2026.' },
          { question: '¿Qué entradas están prohibidas en fórmula infantil?', answer: 'FCM 1087 (fórmula infantil) y FCM 1090 (fórmula infantil y leche materna).' },
          { question: '¿Qué indica la Nota 32?', answer: 'Riesgo de superar el límite de migración global en contacto con alimentos ácidos.' },
          { question: '¿Sirve FCM 1088 para sopas calientes?', answer: 'No; está limitado a ≤ 40°C por hasta 10 días.' },
          { question: '¿Qué material es más seguro para biberones?', answer: 'Vidrio borosilicato o acero inoxidable 304.' }
        ],
        tools: [
          { slug: 'baby-bottle-safety-checker', name: 'Verificador de Biberones', desc: 'Revise esterilización y materiales.' },
          { slug: 'food-contact-migration-predictor', name: 'Predictor de Migración', desc: 'Modele reglas UE 10/2011.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Compare calor, acidez y polímeros.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide',
        title: 'EU RASFF #2026.8150 Cucharón con PAA y #2026.10341 Trufas con Cadmio',
        excerpt: 'Desglose de RASFF #2026.8150 (15 sep 2026, alerta de Malta vía Italia; cucharón de China por aminas aromáticas primarias) y #2026.10341 (20 nov 2026, rechazo fronterizo de Croacia; trufas frescas de China por cadmio).',
        intro: 'Dos notificaciones RASFF de finales de 2026 muestran riesgos distintos en cocina: migración de aminas en utensilios oscuros de nailon y cadmio acumulado en hongos importados.',
        sections: [
          { title: '1. Datos Exactos: RASFF #2026.8150', type: 'regulation', boxText: 'Ref: 2026.8150 · 15 sep 2026 · Malta (vía Italia) · Origen: China · Alerta.', content: 'Migración de aminas aromáticas primarias (PAA) detectada en un cucharón de cocina.' },
          { title: '2. Límite UE de PAA (Reg. 2020/1245)', type: 'science', boxText: 'No detectable a LOD 0,002 mg/kg (otras PAA ≤ 0,01 mg/kg suma).', content: 'El calor de sopas ácidas y aceites acelera la liberación de aminas desde nailon mal curado.' },
          { title: '3. Controles (UE) 284/2011', type: 'regulation', boxText: 'Pruebas y declaraciones obligatorias para utensilios de China/HK.', content: 'Exige certificados de laboratorio en frontera para poliamida y melamina.' },
          { title: '4. Datos Exactos: RASFF #2026.10341', type: 'data', boxText: 'Ref: 2026.10341 · 20 nov 2026 · Croacia · Origen: China · Rechazo en frontera.', content: 'Trufas frescas retenidas en frontera por exceso de cadmio.' },
          { title: '5. Por Qué los Hongos Acumulan Cadmio', type: 'science', boxText: 'No se elimina al lavar ni cocinar.', content: 'Compre hongos trazables y diversifique orígenes.' },
          { title: '6. Alternativas Libres de PAA', type: 'action', boxText: 'Acero inoxidable 304, madera maciza o silicona platino.', content: 'Sustituya cucharones de nailon negro desgastados.' }
        ],
        conclusion: 'Cambie los cucharones de nailon por acero 304 o madera maciza, y elija trufas/setas de proveedores trazables.',
        faqs: [
          { question: '¿Qué notificó RASFF #2026.8150?', answer: 'Alerta de Malta (15 sep 2026) por aminas aromáticas primarias en un cucharón chino vía Italia.' },
          { question: '¿Qué es RASFF #2026.10341?', answer: 'Rechazo en frontera de Croacia (20 nov 2026) de trufas frescas de China por cadmio.' },
          { question: '¿Cuál es el LOD de PAA en la UE?', answer: '0,002 mg/kg según Reglamento (UE) 2020/1245.' },
          { question: '¿Lavar o cocinar elimina el cadmio?', answer: 'No; está integrado en el tejido del hongo.' },
          { question: '¿Cuál es el mejor cucharón para sopas calientes?', answer: 'Acero inoxidable 304 o madera maciza sin barniz.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Alertas', desc: 'Siga RASFF, FDA y CPSC.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Evalúe límites del nailon.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Simulador de Acero Inox', desc: 'Verifique aleación 304/316L.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-plasma-activated-water-paw-fda-fsis-safety-guide',
        title: 'Segurança da Água Ativada por Plasma (PAW): FDA, FSIS 7120.1 e UE 2015/2283',
        excerpt: 'Guia técnico sobre PAW: cinética ONOOH (pKa ≈ 6,8, k ≈ 1,25 s⁻¹, t½ ≈ 0,55 s), ausência de aprovação ampla FDA/FSIS/NOP, cura com nitrito in situ (9 CFR § 424.21), limite PAA 80 ppm (21 CFR § 173.315) e OSHA O3/NO2.',
        intro: 'A água ativada por plasma frio (PAW) gera espécies reativas (RONS) a partir de ar, eletricidade e água, mas alegações comerciais frequentemente exageram aprovações e confundem cura sem aditivos sintéticos com ausência de nitrito.',
        sections: [
          { title: '1. Status Regulatório Real', type: 'regulation', boxText: 'PAW = Emergente · Ozônio O3 = 21 CFR § 173.368 e FSIS 7120.1.', content: 'Sem aprovação ampla em FDA, FSIS 7120.1 ou USDA NOP; exige revisão caso a caso e avaliação UE 2015/2283.' },
          { title: '2. Cinética do Ácido Peroxinitroso (ONOOH)', type: 'science', boxText: 'ONOOH ⇌ ONOO⁻ + H⁺ [pKa ≈ 6,8] · k ≈ 1,25 s⁻¹ (t½ ≈ 0,55 s a 25°C).', content: 'Em pH ácido, nitrito e H2O2 formam ONOOH, que decai rapidamente em nitrato e radicais •OH/•NO2.' },
          { title: '3. Cavitação Venturi vs. Borbulhamento', type: 'science', boxText: 'Borbulhamento < 18–25% · Venturi 316L ~85–95%.', content: 'Microbolhas de 20–50 µm ampliam drasticamente a transferência de massa.' },
          { title: '4. Sem Aditivos Sintéticos ≠ "Sem Nitrito"', type: 'warning', boxText: '120–250 mg/L NO2⁻ · Aplica 9 CFR § 424.21.', content: 'Substitui E250 sintético por nitrito in situ; limites residuais, C. botulinum e nitrosaminas continuam aplicáveis.' },
          { title: '5. Limite Real de PAA em Vegetais', type: 'data', boxText: 'FDA 21 CFR § 173.315: ≤ 80 ppm em frutas e hortaliças.', content: '220 ppm em aves depende de FCNs separadas, não § 173.315.' },
          { title: '6. Controle de Gases OSHA/NIOSH', type: 'action', boxText: 'O3: 0,10 ppm TWA / 5 ppm IDLH · NO2: 5 ppm teto / 1,0 ppm STEL.', content: 'Use catalisador aquecido MnO2/CuO e sensores contínuos.' }
        ],
        conclusion: 'Separe sempre modelos empíricos de triagem de estudos de desafio e aprovações regulatórias formais.',
        faqs: [
          { question: 'A PAW tem aprovação ampla no FSIS 7120.1?', answer: 'Não; exige avaliação caso a caso pela FDA e USDA FSIS.' },
          { question: 'Cura com PAW é realmente livre de nitrito?', answer: 'Não; fornece nitrito gerado por plasma.' },
          { question: 'Qual a meia-vida de ONOOH a 25°C?', answer: 'Cerca de 0,55 s (k ≈ 1,25 s⁻¹, pKa ≈ 6,8).' },
          { question: 'Qual o limite de PAA sob 21 CFR § 173.315?', answer: 'Máximo 80 ppm para frutas e hortaliças.' },
          { question: 'Quais gases exigem monitoramento OSHA?', answer: 'Ozônio (0,10 ppm TWA) e NO2 (5 ppm teto / NIOSH 1,0 ppm STEL).' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler', name: 'Simulador Contínuo PAW', desc: 'Modele cavitação venturi, ONOOH e OSHA.' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Simulador de Ozônio Frio', desc: 'Compare FDA 21 CFR § 173.368.' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Simulador de Plasma Frio', desc: 'Verifique limites de O3 e NO2.' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide',
        title: 'Regulamento UE 2026/2412: 4 Novos Plásticos de Contato e Restrições Infantis',
        excerpt: 'Resumo oficial do Regulamento (UE) 2026/2412 (em vigor em 18 nov 2026) que altera o Anexo I de (UE) 10/2011: FCM 1086, 1087, 1088 e 1090, Notas 32/33 e proibições em fórmula infantil.',
        intro: 'Em 18 de novembro de 2026 entrou em vigor o Regulamento (UE) 2026/2412, incluindo quatro novas substâncias com limites estritos e exclusões infantis.',
        sections: [
          { title: '1. Vigência e Relação com (UE) 2026/2376', type: 'regulation', boxText: 'Adotado 28 out · Publicado 29 out · Em vigor 18 nov 2026.', content: 'Complementa o reforço de rastreabilidade de plásticos reciclados de (UE) 2026/2376.' },
          { title: '2. FCM 1086: Fibras de Carbono em PEEK', type: 'data', boxText: 'Máx. 40% p/p · ≥ 95% carbono · Diâmetro > 100 nm.', content: 'Apenas PEEK e fora da escala nanométrica.' },
          { title: '3. FCM 1087: Nano-CaCO3 Não Revestido', type: 'warning', boxText: 'PROIBIDO em fórmula infantil · Nota 32 (OML ácido).', content: 'Risco de exceder 10 mg/dm² em alimentos ácidos.' },
          { title: '4. FCM 1088: Ésteres em PLA', type: 'data', boxText: 'Máx. 15% p/p · SML 0,05 mg/kg · ≤ 40°C / 10 dias.', content: 'Restrito a água, vegetais/frutas frescas e vinagre (Nota 33).' },
          { title: '5. FCM 1090: NMDA/MODA em Poliamidas', type: 'warning', boxText: 'PROIBIDO em fórmula infantil e leite humano · SML 0,05 mg/kg.', content: 'Oligômeros < 1.000 Da ≤ 5 mg/kg.' },
          { title: '6. Melhores Trocas em Casa', type: 'action', boxText: 'Vidro borossilicato ou aço inox 304.', content: 'Evite aquecer plásticos em preparações infantis ou ácidas.' }
        ],
        conclusion: 'Para fórmula infantil e alimentos ácidos quentes, vidro borossilicato e aço 304 seguem sendo a escolha mais segura.',
        faqs: [
          { question: 'Quando entrou em vigor (UE) 2026/2412?', answer: '18 de novembro de 2026.' },
          { question: 'Quais itens são proibidos em fórmula infantil?', answer: 'FCM 1087 e FCM 1090 (este também proibido em leite humano).' },
          { question: 'O que diz a Nota 32?', answer: 'Possível excesso de migração global em alimentos ácidos.' },
          { question: 'FCM 1088 permite sopa quente?', answer: 'Não; limitado a ≤ 40°C por até 10 dias.' },
          { question: 'Qual o melhor material para mamadeiras?', answer: 'Vidro borossilicato ou aço inox 304.' }
        ],
        tools: [
          { slug: 'baby-bottle-safety-checker', name: 'Verificador de Mamadeiras', desc: 'Verifique esterilização e materiais.' },
          { slug: 'food-contact-migration-predictor', name: 'Preditor de Migração', desc: 'Modele regras UE 10/2011.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Compare calor, acidez e polímeros.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide',
        title: 'EU RASFF #2026.8150 Concha PAA e #2026.10341 Trufas com Cádmio',
        excerpt: 'Análise de RASFF #2026.8150 (15 set 2026, alerta de Malta via Itália; concha da China por PAA) e #2026.10341 (20 nov 2026, rejeição da Croácia; trufas frescas da China por cádmio).',
        intro: 'Duas notificações RASFF do fim de 2026 ilustram riscos distintos: migração de aminas em utensílios de nylon e cádmio natural/ambiental em fungos importados.',
        sections: [
          { title: '1. Fatos Exatos: RASFF #2026.8150', type: 'regulation', boxText: 'Ref: 2026.8150 · 15 set 2026 · Malta (via Itália) · China · Alerta.', content: 'Migração de aminas aromáticas primárias (PAA) em concha de cozinha.' },
          { title: '2. Limite UE de PAA (Reg. 2020/1245)', type: 'science', boxText: 'Não detectável em LOD 0,002 mg/kg (outras PAA ≤ 0,01 mg/kg).', content: 'Calor ácido e óleo aceleram a liberação em nylon mal curado.' },
          { title: '3. Controle (UE) 284/2011', type: 'regulation', boxText: 'Laudos e declarações obrigatórias para China/HK.', content: 'Fiscalização reforçada na fronteira para poliamida e melamina.' },
          { title: '4. Fatos Exatos: RASFF #2026.10341', type: 'data', boxText: 'Ref: 2026.10341 · 20 nov 2026 · Croácia · China · Rejeição.', content: 'Trufas frescas barradas na fronteira por cádmio.' },
          { title: '5. Acúmulo de Cádmio em Fungos', type: 'science', boxText: 'Não sai com lavagem ou cozimento.', content: 'Prefira fornecedores rastreáveis e varie origens.' },
          { title: '6. Trocas Sem PAA', type: 'action', boxText: 'Aço inox 304, madeira maciça ou silicone platina.', content: 'Substitua conchas de nylon gastas.' }
        ],
        conclusion: 'Prefira conchas de aço inox 304 ou madeira maciza e compre cogumelos/trufas de fontes rastreáveis.',
        faqs: [
          { question: 'O que é RASFF #2026.8150?', answer: 'Alerta de Malta (15 set 2026) por PAA em concha chinesa importada via Itália.' },
          { question: 'O que é RASFF #2026.10341?', answer: 'Rejeição na fronteira da Croácia (20 nov 2026) de trufas frescas da China por cádmio.' },
          { question: 'Qual o LOD de PAA na UE?', answer: '0,002 mg/kg pelo Regulamento (UE) 2020/1245.' },
          { question: 'Cozinhar remove cádmio?', answer: 'Não.' },
          { question: 'Melhor concha para molhos quentes?', answer: 'Aço inox 304 ou madeira maciça.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Alertas', desc: 'Acompanhe RASFF, FDA e CPSC.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Cheque limites de nylon.' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'Simulador de Aço Inox', desc: 'Verifique ligas 304/316L.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-plasma-activated-water-paw-fda-fsis-safety-guide',
        title: '低温等离子体活化水 (PAW) 食品安全指南：FDA、FSIS 7120.1 与欧盟 2015/2283',
        excerpt: '核实 PAW 关键科学与法规边界：过氧亚硝酸动力学（pKa ≈ 6.8、k ≈ 1.25 s⁻¹、t½ ≈ 0.55 s）、尚无 FDA/FSIS/NOP 全面批准、原位亚硝酸根并非真正零亚硝酸盐（9 CFR § 424.21）、果蔬 PAA 80 ppm 上限及 OSHA 限值。',
        intro: '低温等离子体活化水（PAW）仅用空气、电和水即可生成活性氧氮物种（RONS），但商业宣传常夸大法规批准，并将原位亚硝酸根误称为“零亚硝酸盐”。',
        sections: [
          { title: '1. 真实监管状态', type: 'regulation', boxText: 'PAW = 新兴技术（无全面豁免）· 臭氧 O3 = 21 CFR § 173.368 与 FSIS 7120.1。', content: '商业食品应用须逐案申请 FDA GRAS/FCN、USDA FSIS 7120.1、USDA NOP 审查及欧盟 2015/2283 评估。' },
          { title: '2. 过氧亚硝酸动力学', type: 'science', boxText: 'ONOOH ⇌ ONOO⁻ + H⁺ [pKa ≈ 6.8] · k ≈ 1.25 s⁻¹（25°C 下 t½ ≈ 0.55 s）。', content: '酸性条件下亚硝酸根与过氧化氢生成 ONOOH，迅速衰变为硝酸根并伴随少量 •OH / •NO2 自由基。' },
          { title: '3. 文丘里空化 vs. 鼓泡塔', type: 'science', boxText: '鼓泡塔 < 18–25% · 316L 文丘里约 85–95%。', content: '20–50 µm 微气泡大幅提高亨利定律气液溶解率。' },
          { title: '4. 无合成添加 ≠ 真正“零亚硝酸盐”', type: 'warning', boxText: '120–250 mg/L NO2⁻ · 仍适用 9 CFR § 424.21。', content: 'PAW 仅用原位亚硝酸根替代合成 E250，残留限值、肉毒梭菌验证和亚硝胺风险依然存在。' },
          { title: '5. 果蔬 PAA 清洗法定上限', type: 'data', boxText: 'FDA 21 CFR § 173.315：果蔬清洗过氧乙酸 ≤ 80 ppm。', content: '禽肉 220 ppm 属于单独 FCN，而非 § 173.315。' },
          { title: '6. OSHA/NIOSH 尾气安全限值', type: 'action', boxText: 'O3: 0.10 ppm TWA / 5 ppm IDLH · NO2: 5 ppm 上限 / 1.0 ppm STEL。', content: '须配备加热 MnO2/CuO 催化分解床及连锁气体检测仪。' }
        ],
        conclusion: '务必区分经验筛查模拟与第三方挑战验证、FDA/FSIS/欧盟正式审批及尾气安全。',
        faqs: [
          { question: 'PAW 是否已获 USDA FSIS 7120.1 全面批准？', answer: '没有，仍需逐案评估。' },
          { question: 'PAW 腌肉真的是零亚硝酸盐吗？', answer: '不是，仍含等离子体原位生成的亚硝酸根。' },
          { question: '25°C 下 ONOOH 的半衰期是多少？', answer: '约 0.55 秒（k ≈ 1.25 s⁻¹，pKa ≈ 6.8）。' },
          { question: '21 CFR § 173.315 对果蔬 PAA 的上限是多少？', answer: '≤ 80 ppm。' },
          { question: 'PAW 尾气需监测哪两种气体？', answer: '臭氧 O3（0.10 ppm TWA）和二氧化氮 NO2（5 ppm 上限 / NIOSH 1.0 ppm STEL）。' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler', name: '连续式 PAW 模拟器', desc: '评估文丘里传质、ONOOH 与 OSHA 尾气。' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: '冷气态臭氧模拟器', desc: '对比 FDA 21 CFR § 173.368。' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: '冷等离子体杀菌模拟器', desc: '核查 O3 与 NO2 限值。' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide',
        title: '欧盟法规 (EU) 2026/2412 详解：4 种新增食品接触塑料与婴幼儿配方禁令',
        excerpt: '解读 2026 年 11 月 18 日生效的欧盟 (EU) 2026/2412：修订 (EU) 10/2011 附件 I，新增 FCM 1086、1087、1088 与 1090、注释 32/33 及婴幼儿配方奶粉禁令。',
        intro: '欧盟 (EU) 2026/2412 已于 2026 年 11 月 18 日正式生效，为四类新型食品接触塑料物质设定了严格限值与婴幼儿保护禁令。',
        sections: [
          { title: '1. 法规时间线', type: 'regulation', boxText: '2026-10-28 通过 · 10-29 公布 · 11-18 生效。', content: '与规范再生塑料追溯的 (EU) 2026/2376 同步推进。' },
          { title: '2. FCM 1086：PEEK 用短切碳纤维', type: 'data', boxText: '≤ 40% w/w · 含碳量 ≥ 95% · 直径 > 100 nm。', content: '仅限 PEEK 基材，禁止纳米尺度。' },
          { title: '3. FCM 1087：未包覆纳米碳酸钙', type: 'warning', boxText: '禁止接触婴幼儿配方奶粉 · 注释 32（酸性食物 OML 风险）。', content: '在酸性食品中需防范总迁移超标。' },
          { title: '4. FCM 1088：PLA 酯类增塑剂', type: 'data', boxText: '≤ 15% w/w（无淀粉）· SML 0.05 mg/kg · ≤ 40°C / 10 天。', content: '仅限水、鲜冷果蔬及醋接触（注释 33）。' },
          { title: '5. FCM 1090：聚酰胺单体 NMDA/MODA', type: 'warning', boxText: '禁止接触婴幼儿配方及母乳 · SML 0.05 mg/kg。', content: '< 1,000 Da 低聚物迁移 ≤ 5 mg/kg。' },
          { title: '6. 家庭安全替代材质', type: 'action', boxText: '高硼硅玻璃或 304 不锈钢。', content: '冲泡婴儿奶液与盛放热酸性食物最安心。' }
        ],
        conclusion: '法规收紧了工业级填充塑料与聚酰胺的婴幼儿边界；家庭中优先选用高硼硅玻璃与 304 不锈钢最为稳妥。',
        faqs: [
          { question: '(EU) 2026/2412 何时生效？', answer: '2026 年 11 月 18 日。' },
          { question: '哪些物质禁用于婴幼儿配方接触？', answer: 'FCM 1087 与 FCM 1090（后者同时禁用于母乳）。' },
          { question: '注释 32 提示什么风险？', answer: '酸性食品下可能超出总迁移限量 OML。' },
          { question: 'FCM 1088 能用于热汤吗？', answer: '不能，限 ≤ 40°C 最长 10 天。' },
          { question: '冲奶最安全的材质是什么？', answer: '高硼硅玻璃或 304 不锈钢。' }
        ],
        tools: [
          { slug: 'baby-bottle-safety-checker', name: '奶瓶安全检查器', desc: '核查消毒与玻璃替代方案。' },
          { slug: 'food-contact-migration-predictor', name: '迁移预测器', desc: '模拟欧盟 10/2011 限值。' },
          { slug: 'kitchen-plastic-leaching-checker', name: '塑料溶出检查器', desc: '评估耐热与耐酸性能。' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide',
        title: '欧盟 RASFF #2026.8150 汤勺 PAA 警报与 #2026.10341 鲜松露镉超标拒收',
        excerpt: '解读两则 2026 下半年 RASFF 通报：#2026.8150（2026-09-15 马耳他警报，中国产汤勺经意大利迁移初级芳香胺）与 #2026.10341（2026-11-20 克罗地亚边境拦截中国产鲜松露镉超标）。',
        intro: '两则 RASFF 通报揭示了两类厨房风险：劣质尼龙汤勺迁移初级芳香胺（PAA），以及菌类从土壤富集重金属镉。',
        sections: [
          { title: '1. #2026.8150 核实信息', type: 'regulation', boxText: '2026-09-15 · 马耳他（经意大利）· 产地中国 · 警报通知。', content: '检测到厨房汤勺迁移初级芳香胺（PAA）。' },
          { title: '2. 欧盟 PAA 限值', type: 'science', boxText: '(EU) 2020/1245：检出限 LOD 0.002 mg/kg。', content: '高温酸性汤料与热油会加速劣质尼龙析出胺类。' },
          { title: '3. (EU) 284/2011 边境检验', type: 'regulation', boxText: '针对中国/香港尼龙及密胺厨具的强制检验。', content: '须提供符合性声明及迁移测试报告。' },
          { title: '4. #2026.10341 核实信息', type: 'data', boxText: '2026-11-20 · 克罗地亚 · 产地中国 · 边境拒收。', content: '鲜松露因镉超标被拦截在欧盟市场之外。' },
          { title: '5. 菌类镉富集与防范', type: 'science', boxText: '清洗和烹饪无法去除镉。', content: '请选购来源可追溯的菌菇产品并轮换产地。' },
          { title: '6. 无 PAA 勺铲升级', type: 'action', boxText: '304 不锈钢、整木铲勺或铂金硫化硅胶。', content: '及时淘汰发软、起泡或有异味的黑色尼龙厨具。' }
        ],
        conclusion: '热汤勺优选 304 不锈钢或整木；菌菇类食材注重正规渠道与产地多样性。',
        faqs: [
          { question: 'RASFF #2026.8150 是什么警报？', answer: '2026年9月15日马耳他通报的中国产汤勺初级芳香胺（PAA）迁移警报。' },
          { question: 'RASFF #2026.10341 是什么？', answer: '2026年11月20日克罗地亚因镉超标拒收的中国鲜松露通报。' },
          { question: '欧盟受限 PAA 检出限是多少？', answer: '0.002 mg/kg（法规 (EU) 2020/1245）。' },
          { question: '水洗或煮熟能去掉松露中的镉吗？', answer: '不能。' },
          { question: '熬热汤最安全的勺子材质是？', answer: '304 不锈钢或无漆整木。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '全球召回扫描器', desc: '追踪 RASFF、FDA 与 CPSC。' },
          { slug: 'kitchen-plastic-leaching-checker', name: '塑料溶出检查器', desc: '评估尼龙耐热耐酸限值。' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: '不锈钢溶出模拟器', desc: '核查 304/316L 安全性。' }
        ]
      }
    },
    ja: {
      readTime: '6 分で読める',
      g1: {
        slug: 'commercial-plasma-activated-water-paw-fda-fsis-safety-guide',
        title: 'プラズマ活性水 (PAW) 食品安全ガイド：FDA・FSIS 7120.1・EU 2015/2283',
        excerpt: 'PAW の科学と規制境界を検証：ONOOH 速度論（pKa ≈ 6.8、k ≈ 1.25 s⁻¹、t½ ≈ 0.55 秒）、包括承認がない現状、その場亜硝酸は真の無亜硝酸ではない点（9 CFR § 424.21）、PAA 80 ppm 上限、OSHA 基準。',
        intro: '低温大気圧プラズマ活性水（PAW）は空気・電気・水で活性種（RONS）を生成しますが、商業宣伝では規制承認や「無亜硝酸」表記が誇張されがちです。',
        sections: [
          { title: '1. 実際の規制ステータス', type: 'regulation', boxText: 'PAW = 新興技術（包括承認なし）· オゾン = 21 CFR § 173.368・FSIS 7120.1。', content: 'FDA GRAS/FCN、FSIS、USDA NOP 認証機関、EU 2015/2283 による個別審査が必要です。' },
          { title: '2. ペルオキシ亜硝酸の速度論', type: 'science', boxText: 'ONOOH ⇌ ONOO⁻ + H⁺ [pKa ≈ 6.8] · k ≈ 1.25 s⁻¹（25°C で t½ ≈ 0.55 秒）。', content: '酸性下で亜硝酸と過酸化水素から生成され、主に硝酸へ速やかに分解します。' },
          { title: '3. ベンチュリ空洞 vs. 散気塔', type: 'science', boxText: '散気塔 < 18–25% · 316L ベンチュリ ~85–95%。', content: '20〜50 µm の微細気泡により溶解効率を大幅に改善します。' },
          { title: '4. 合成無添加 ≠ 真の「無亜硝酸」', type: 'warning', boxText: '120–250 mg/L NO2⁻ · 9 CFR § 424.21 適用。', content: '合成 E250 をプラズマ生成亜硝酸に置換しているだけで、ボツリヌス菌検証とニトロソアミン管理が必要です。' },
          { title: '5. 青果洗浄 PAA の法定上限', type: 'data', boxText: 'FDA 21 CFR § 173.315：青果洗浄 ≤ 80 ppm。', content: '食鳥の 220 ppm は別の FCN に基づきます。' },
          { title: '6. OSHA / NIOSH 排気管理', type: 'action', boxText: 'O3: 0.10 ppm TWA / 5 ppm IDLH · NO2: 5 ppm 上限 / 1.0 ppm STEL。', content: '加熱 MnO2/CuO 触媒とガス検知器インターロックが必須です。' }
        ],
        conclusion: '経験モデルによる試算と、認定チャレンジ試験および FDA/FSIS/EU 承認を明確に区別しましょう。',
        faqs: [
          { question: 'PAW は FSIS 7120.1 で包括承認されていますか？', answer: 'いいえ、個別審査が必要です。' },
          { question: 'PAW 発色の食肉は本当に無亜硝酸ですか？', answer: 'いいえ、その場生成された亜硝酸を含みます。' },
          { question: '25°C での ONOOH 半減期は？', answer: '約 0.55 秒（k ≈ 1.25 s⁻¹、pKa ≈ 6.8）です。' },
          { question: '21 CFR § 173.315 の青果 PAA 上限は？', answer: '80 ppm 以下です。' },
          { question: '排気管理で監視すべきガスは？', answer: 'オゾン O3（0.10 ppm TWA）と NO2（5 ppm 上限 / NIOSH 1.0 ppm STEL）です。' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-atmospheric-plasma-activated-water-modeler', name: '連続式 PAW シミュレーター', desc: 'ベンチュリ移動・ONOOH・OSHA を解析。' },
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: '低温オゾンシミュレーター', desc: 'FDA 21 CFR § 173.368 を比較。' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: '低温プラズマ殺菌モデル', desc: 'O3・NO2 限度を確認。' }
        ]
      },
      g2: {
        slug: 'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide',
        title: 'EU 規則 (EU) 2026/2412 解説：新規 4 物質と乳児用調製乳の禁止規定',
        excerpt: '2026年11月18日発効の (EU) 2026/2412（(EU) 10/2011 附属書 I 改正）を詳解：FCM 1086・1087・1088・1090、注記 32/33、乳児向け禁止。',
        intro: '2026年11月18日発効の (EU) 2026/2412 は、食品接触プラスチックの新規収載 4 物質に厳格な移行限度と乳児向け除外規定を導入しました。',
        sections: [
          { title: '1. 発効スケジュール', type: 'regulation', boxText: '2026年10月28日採択・29日公布・11月18日発効。', content: '再生プラスチック規則 (EU) 2026/2376 と連動します。' },
          { title: '2. FCM 1086：PEEK 用炭素繊維', type: 'data', boxText: '最大 40% w/w・炭素 ≥ 95%・径 > 100 nm。', content: 'PEEK 専用かつ非ナノスケール限定。' },
          { title: '3. FCM 1087：無被覆ナノ炭酸カルシウム', type: 'warning', boxText: '乳児用調製乳禁止・注記 32（酸性食品 OML 注意）。', content: '酸性食品で総移行上限超過リスクがあります。' },
          { title: '4. FCM 1088：PLA エステル可塑剤', type: 'data', boxText: '最大 15% w/w・SML 0.05 mg/kg・≤ 40°C / 10 日。', content: '水・生鮮青果・酢のみ（注記 33）。' },
          { title: '5. FCM 1090：NMDA/MODA ポリアミド単量体', type: 'warning', boxText: '乳児用調製乳・母乳禁止・SML 0.05 mg/kg。', content: '1,000 Da 未満オリゴマー ≤ 5 mg/kg。' },
          { title: '6. 家庭での安全な選択', type: 'action', boxText: 'ホウケイ酸ガラス・304 ステンレス。', content: '調乳や熱い酸性食品にはガラス・金属が安心です。' }
        ],
        conclusion: '乳児の調乳や熱い酸性料理には、ホウケイ酸ガラスまたは 304 ステンレスを選びましょう。',
        faqs: [
          { question: '(EU) 2026/2412 の発効日は？', answer: '2026年11月18日です。' },
          { question: '乳児用調製乳で禁止された物質は？', answer: 'FCM 1087 と FCM 1090（後者は母乳も禁止）です。' },
          { question: '注記 32 の意味は？', answer: '酸性食品で総移行量上限（OML）超過の恐れがあることを示します。' },
          { question: 'FCM 1088 は熱いスープに使えますか？', answer: '不可です（≤ 40°C・最大 10 日）。' },
          { question: '調乳容器の最適素材は？', answer: 'ホウケイ酸ガラスまたは 304 ステンレスです。' }
        ],
        tools: [
          { slug: 'baby-bottle-safety-checker', name: '哺乳瓶安全チェッカー', desc: '消毒・ガラス代替を確認。' },
          { slug: 'food-contact-migration-predictor', name: '移行予測ツール', desc: 'EU 10/2011 限度を試算。' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'プラスチック溶出診断', desc: '耐熱・耐酸性を比較。' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide',
        title: 'EU RASFF #2026.8150 おたま PAA 警報・#2026.10341 トリュフ カドミウム拒否',
        excerpt: '2026年後半の EU RASFF 2 件を解説：#2026.8150（9月15日マルタ警報・中国製おたま PAA 移行）と #2026.10341（11月20日クロアチア水際拒否・中国産生トリュフ カドミウム）。',
        intro: '2026年後半の RASFF 通知は、黒ナイロンおたまからの第一級芳香族アミン（PAA）移行と、輸入キノコ類のカドミウム蓄積という二つのリスクを示しています。',
        sections: [
          { title: '1. #2026.8150 の事実', type: 'regulation', boxText: '2026-09-15・マルタ（イタリア経由）・中国製・警報通知。', content: 'キッチン用おたまから第一級芳香族アミン（PAA）の移行が確認されました。' },
          { title: '2. EU の PAA 基準', type: 'science', boxText: '(EU) 2020/1245：検出限界 LOD 0.002 mg/kg。', content: '熱い酸味スープや油は硬化不足ナイロンの溶出を早めます。' },
          { title: '3. (EU) 284/2011 の水際検査', type: 'regulation', boxText: '中国・香港製ナイロン／メラミン器具の検査義務。', content: '適合宣言書と試験報告書の提出が義務付けられます。' },
          { title: '4. #2026.10341 の事実', type: 'data', boxText: '2026-11-20・クロアチア・中国産・水際拒否。', content: '生トリュフがカドミウム超過で流入前に差し止められました。' },
          { title: '5. 菌類のカドミウム対策', type: 'science', boxText: '洗浄や加熱では除去不可。', content: '産地トレーサビリティと仕入れ分散が有効です。' },
          { title: '6. PAA フリーの代替おたま', type: 'action', boxText: '304 ステンレス・無垢材・プラチナシリコーン。', content: '劣化した黒ナイロン器具は交換しましょう。' }
        ],
        conclusion: '熱い汁物用おたまは 304 ステンレスや無垢材に切り替え、キノコ類は追跡可能な供給元を選びましょう。',
        faqs: [
          { question: 'RASFF #2026.8150 の内容は？', answer: '2026年9月15日マルタ通知の中国製おたま（イタリア経由）の PAA 移行警報です。' },
          { question: 'RASFF #2026.10341 の内容は？', answer: '2026年11月20日クロアチアによる中国産生トリュフのカドミウム水際拒否です。' },
          { question: 'EU の規制 PAA 検出限界は？', answer: '0.002 mg/kg（(EU) 2020/1245）です。' },
          { question: '洗浄や加熱でカドミウムは落ちますか？', answer: 'いいえ。' },
          { question: '熱いソースに安全な素材は？', answer: '304 ステンレスまたは無塗装無垢材です。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'RASFF・FDA・CPSC を確認。' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'プラスチック診断', desc: 'ナイロンの耐熱限界を評価。' },
          { slug: 'stainless-steel-heavy-metal-leaching-modeler', name: 'ステンレス溶出モデル', desc: '304/316L の安全性を確認。' }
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
