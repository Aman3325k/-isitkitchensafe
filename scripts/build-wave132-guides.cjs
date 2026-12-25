#!/usr/bin/env node
/**
 * Wave 132 Multilingual Safety Guides Builder (Idempotent)
 * Adds 3 fact-checked guides across EN, ES, PT, ZH-CN, JA (197 -> 200 per locale = 1,000 localized articles!)
 *   1. commercial-conveyor-smoker-pah-nfpa-96-safety-guide
 *   2. tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide
 *   3. bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-25';

const toolUrl = (lang, slug) => (lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`);

function makeGuides(lang) {
  const L = {
    en: {
      readTime: '9 min read',
      g1: {
        slug: 'commercial-conveyor-smoker-pah-nfpa-96-safety-guide',
        title: 'Commercial Conveyor Smoker PAH Limits (EU 2023/915), HACA Pyrolysis & NFPA 96 Chapter 15 Safety',
        excerpt: 'Engineering and toxicology guide to industrial pellet conveyor smokers: Commission Regulation (EU) 2023/915 BaP/PAH4 ceilings, HACA wood pyrolysis, NFPA 96 (2024 Ch. 15 & Table 12.4) monthly solid-fuel inspections, and OSHA/NIOSH/ACGIH CTPV limits.',
        intro: 'Continuous conveyor barbecue pits run hardwood pellets for hours across hundreds of pounds of brisket, ribs, and poultry. While wood smoke creates classic flavor, oxygen-starved smoldering drives carcinogenic polycyclic aromatic hydrocarbons (PAHs) via HACA kinetics and rapidly builds flammable creosote inside exhaust ducts.',
        sections: [
          {
            title: '1. HACA Ring-Growth Kinetics & Wood Pellet Lignin',
            type: 'science',
            boxText: 'Sub-stoichiometric smoldering (lambda < 0.9) sharply increases acetylene-driven HACA cyclization into 4- and 5-ring PAHs.',
            content: 'Hardwood pellets contain 21% to 33% lignin alongside cellulose and hemicellulose. Between 350°C and 550°C, lignin cleaves into syringol and guaiacol aroma compounds. When combustion pots starve for oxygen (lambda < 1.0), secondary cracking feeds the Hydrogen Abstraction C2H2 Addition (HACA) pathway, multiplying Chrysene, Benz[a]anthracene, Benzo[b]fluoranthene, and IARC Group 1 Benzo[a]pyrene yields.'
          },
          {
            title: '2. Junge-Pankow Condensation & Lipid Bark Partitioning',
            type: 'science',
            boxText: 'Cooler conveyor chambers (105°C–140°C) accelerate PAH condensation onto soot aerosols that dissolve into rendered surface fat.',
            content: 'As hot smoke exits the ~400°C firepot into the cooking chamber, semi-volatile PAHs desublimate onto submicron soot particles (PM0.1–PM2.5). Convective mass transfer and thermophoresis deposit these aerosols onto moist meat bark. Because PAHs are strongly lipophilic (log Kow ~5.6–6.5), thick exterior fat caps concentrate far higher BaP loads than trimmed lean cuts.'
          },
          {
            title: '3. Commission Regulation (EU) 2023/915 PAH Ceilings',
            type: 'warning',
            boxText: 'Standard smoked meats: 2.0 µg/kg BaP and 12.0 µg/kg PAH4. Traditional-smoking Member State derogations: 5.0 / 30.0 µg/kg.',
            content: 'Regulation (EU) 2023/915 repealed and replaced EC 1881/2006 (as amended by EU 835/2011 and EU 2015/1125) and remains the consolidated EU food contaminant ceiling. Commercial smoked meats must stay below 2.0 µg/kg Benzo[a]pyrene and 12.0 µg/kg combined PAH4 (BaP, CHR, BaA, BbF); higher 5.0 / 30.0 µg/kg allowances apply only to specified traditionally smoked products for domestic consumption in eligible EU Member States.'
          },
          {
            title: '4. NFPA 96 (2024) Chapter 15 Dedicated Exhaust & Table 12.4',
            type: 'warning',
            boxText: 'Solid-fuel cooking systems (2024 Ch. 15, formerly Ch. 14) require dedicated ducts, UL 1046 spark arrestors, and monthly inspections.',
            content: 'NFPA 96 (2024 Edition) forbids tying solid-fuel smokers into gas or electric grease ducts. Every solid-fuel hood needs an independent exhaust path, UL 1046 listed spark arrestors positioned ahead of grease filters, and interlocked UL 300 or water-spray suppression. Table 12.4 sets a mandatory monthly inspection schedule—the strictest tier in commercial kitchen fire code.'
          },
          {
            title: '5. Bare-Metal Duct Scraping & Stage 3 Creosote Autoignition',
            type: 'warning',
            boxText: 'Scrape to bare metal (<=50 µm residual) at 2.0 mm (0.078 in / 2,000 µm) duct grease; Stage 3 glazed pitch >=3.18 mm autoignites near 450°C.',
            content: 'When metal duct walls cool below ~150°C, wood tars and pyroligneous acids condense from flaky Stage 1 soot into sticky Stage 2 crust and finally rock-hard glazed Stage 3 creosote. Deposits hitting 0.078 in (2,000 µm) in ducts—or 0.125 in (3,175 µm) inside fan housings—require immediate bare-metal cleaning. Uncontrolled Stage 3 chimney fires can exceed 1,100°C.'
          },
          {
            title: '6. OSHA, NIOSH & ACGIH Limits and Practical Controls',
            type: 'action',
            boxText: 'CTPV limits: OSHA PEL 0.2 mg/m³ (8-hr TWA), ACGIH TLV 0.2 mg/m³ (A1), NIOSH REL 0.1 mg/m³ (10-hr TWA).',
            content: 'For Coal Tar Pitch Volatiles (CAS 65996-93-2), operators must guard breathing zones against smoke spillover using calibrated makeup air and EPA Method 8270E/610 GC-MS verification where needed. Keep forced-draft airflow lean (lambda >= 1.05), favor Post Oak (24.2% lignin) or Applewood (21.0%) over resinous softwoods (prohibited), trim excessive fat caps, and apply dense smoke only early in transit.'
          }
        ],
        conclusion: 'Balancing authentic barbecue bark with food safety and fire protection requires disciplined airflow, approved food-grade hardwood pellets, strict compliance with EU 2023/915 PAH ceilings, and monthly NFPA 96 Chapter 15 solid-fuel exhaust maintenance.',
        faqs: [
          { question: 'Did Regulation (EU) 2023/915 replace EU 2015/1125 for smoked meats?', answer: 'Yes. Regulation (EU) 2023/915 repealed EC 1881/2006 (as amended by EU 835/2011 and 2015/1125), consolidating the 2.0 µg/kg BaP and 12.0 µg/kg PAH4 standard limits (plus 5.0 / 30.0 µg/kg traditional-smoking derogations).' },
          { question: 'Why is solid-fuel exhaust regulated under Chapter 15 in NFPA 96 (2024)?', answer: 'NFPA 96 reorganized solid-fuel cooking operations into Chapter 15 in recent editions (formerly Chapter 14 in older printings), retaining dedicated duct, UL 1046 spark arrestor, and Table 12.4 monthly inspection mandates.' },
          { question: 'Which wood pellets produce fewer carcinogenic PAHs?', answer: 'Clean food-grade low-lignin hardwoods such as Orchard Applewood (21.0% lignin) and Texas Post Oak (24.2%) generate significantly fewer PAHs than Mesquite (33.0%) or prohibited resinous softwood blends.' },
          { question: 'When must smoker ductwork be cleaned to bare metal?', answer: 'When measured grease or creosote reaches 0.078 in (2.0 mm / 2,000 µm) inside ducts, or 0.125 in (3.18 mm / 3,175 µm) inside exhaust fan housings, clean immediately to <=50 µm residual.' },
          { question: 'What is the NIOSH REL for Coal Tar Pitch Volatiles?', answer: 'NIOSH sets a 0.1 mg/m³ 10-hour TWA REL (cyclohexane-extractable fraction), stricter than the OSHA PEL and ACGIH TLV of 0.2 mg/m³ (8-hour TWA, benzene-soluble fraction).' }
        ],
        tools: [
          { slug: 'commercial-conveyor-smoker-pah-modeler', name: 'Conveyor Smoker PAH Modeler', desc: 'Simulate BaP/PAH4, creosote & CTPV limits.' },
          { slug: 'commercial-rotisserie-creosote-modeler', name: 'Rotisserie Creosote Modeler', desc: 'Model ceramic flares & 2,000 µm duct triggers.' },
          { slug: 'commercial-charbroiler-pah-modeler', name: 'Charbroiler PAH Modeler', desc: 'Audit radiant flare-ups & hood CFM.' }
        ]
      },
      g2: {
        slug: 'tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide',
        title: 'Power Quick Pot Y6D-36 CPSC Warning #27-030: 393,000 Pressure Cookers Flagged Without a Recall',
        excerpt: 'Urgent safety guide to CPSC Product Safety Warning #27-030 (Oct 15, 2026) covering ~393,000 Tristar 6-Quart Power Quick Pot electric pressure cookers (Model Y6D-36), 24 serious burn injuries, why no recall remedy exists, and safe disposal steps.',
        intro: 'On October 15, 2026, the U.S. Consumer Product Safety Commission (CPSC) issued an urgent Product Safety Warning (#27-030) telling consumers to stop using and immediately discard approximately 393,000 Tristar 6-Quart Power Quick Pot electric pressure cookers—Model Y6D-36—after 24 reports of serious burn injuries.',
        sections: [
          {
            title: '1. Exact Affected Units & Where They Were Sold',
            type: 'warning',
            boxText: 'Check front for "Power Quick Pot" and rear rating label for Model Y6D-36 (~393,000 units sold July 2018 – Nov 2023).',
            content: 'Warning #27-030 applies to 6-quart Power Quick Pot electric pressure cookers bearing model number Y6D-36 on the rear rating label. Roughly 393,000 units sold nationwide online through Walmart.com, Amazon.com, eBay, and other retailers between July 2018 and November 2023 at prices ranging from $44 to $160.'
          },
          {
            title: '2. Why Pressurized Lid Failures Cause Severe Burns',
            type: 'science',
            boxText: '24 reported incidents involved hot food and liquid erupting violently while pressurized, causing serious burns.',
            content: 'Electric pressure cookers store superheated liquid above 100°C (212°F) under 10–12 psi gauge pressure. If a lid-lock interlock or float valve permits the lid to rotate open while residual pressure remains inside, boiling contents flash instantaneously into steam and erupt outward, risking second- and third-degree scald burns across the face, chest, hands, and arms.'
          },
          {
            title: '3. Why Warning #27-030 Is Not a Standard Recall',
            type: 'warning',
            boxText: 'Importer Tristar Products, Inc. refused to agree to a voluntary recall or offer consumer refunds/repairs.',
            content: 'Unlike cooperative recalls where manufacturers mail repair kits or refunds, the CPSC issues a unilateral Product Safety Warning when an importer refuses to conduct an acceptable recall. Because Tristar Products, Inc. declined to offer a remedy for Model Y6D-36, owners should NOT wait for a replacement kit or refund program—the CPSC directive is immediate disposal.'
          },
          {
            title: '4. How This Fits 2026 Pressure Cooker Safety Alerts',
            type: 'science',
            boxText: 'Follows CPSC Warning #26-280 (Feb 24, 2026) covering ~43,500 Gourmia GPC625 pressure cookers.',
            content: 'Unilateral pressure cooker warnings surged in 2026. Earlier on February 24, 2026, CPSC issued Warning #26-280 against ~43,500 Gourmia 6-quart pressure cookers sold primarily at Best Buy for similar premature lid-opening flaws involving obscured float valves and inaccurate inner-pot fill markings. Always cross-check secondhand pressure cookers before plugging them in.'
          },
          {
            title: '5. Immediate Safe Disposal Steps (Do Not Donate)',
            type: 'action',
            boxText: 'Unplug, render unusable if appropriate, discard securely, and never donate or resell Model Y6D-36.',
            content: 'Stop using Model Y6D-36 immediately. Unplug the appliance and dispose of the unit responsibly (follow local e-waste or municipal appliance recycling rules). Never resell Model Y6D-36 on Facebook Marketplace, eBay, or yard sales, and do not donate it to thrift stores where unsuspecting households could suffer severe scald injuries.'
          },
          {
            title: '6. What to Look For in Safer Replacement Cookers',
            type: 'action',
            boxText: 'Choose current UL 1026-listed electric cookers with visible metallic float valves and clear max-fill engravings.',
            content: 'When replacing a warned pressure cooker, verify active UL 1026 certification, an unobstructed visible float-valve indicator, engraved inner-pot 1/2 (foaming foods like beans/grains) and 2/3 max-fill lines, and a multi-stage locking lid. Wait until the float valve drops fully and steam ceases before ever attempting to open a lid.'
          }
        ],
        conclusion: 'CPSC Warning #27-030 carries zero manufacturer remedy because Tristar refused a recall. If your kitchen or family home still holds a 6-quart Power Quick Pot Model Y6D-36, retire and discard it immediately to prevent sudden pressurized scald injuries.',
        faqs: [
          { question: 'How do I check if my Power Quick Pot is covered by CPSC #27-030?', answer: 'Look for "Power Quick Pot" printed on the front housing and verify the model number Y6D-36 on the rear rating label. Affected 6-quart units sold July 2018 through November 2023.' },
          { question: 'Can I get a refund or replacement lid from Tristar Products?', answer: 'No. According to CPSC Warning #27-030 (Oct 15, 2026), Tristar Products, Inc. refused to issue a voluntary recall or offer a consumer remedy.' },
          { question: 'How many burn injuries were reported for Model Y6D-36?', answer: 'The CPSC documented 24 reports of pressure cookers unexpectedly expelling hot contents while pressurized, resulting in serious burn injuries.' },
          { question: 'Where were the warned units sold?', answer: 'Approximately 393,000 units sold online at Walmart.com, Amazon.com, eBay, and other nationwide retailers for roughly $44 to $160.' },
          { question: 'Should I donate my working Power Quick Pot Y6D-36?', answer: 'No. CPSC urges consumers to stop using and discard warned units immediately—never donate, gift, or resell an appliance with a pressurized lid-failure hazard.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Screen appliances against CPSC & FDA alerts.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Pressure Cooker Safety Simulator', desc: 'Model steam pressure & burn hazards.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Pressure Release Checker', desc: 'Check fill lines & natural vs. quick release.' }
        ]
      },
      g3: {
        slug: 'bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide',
        title: 'Bamboo-Melamine Bowls (RASFF #2026.2152) & EU PPWR PFAS Packaging Ban (2025/40): 2026 Guide',
        excerpt: 'Regulatory safety breakdown of Switzerland’s March 2026 EU RASFF #2026.2152 melamine-migration alert in bamboo bowls alongside Regulation (EU) 2025/40 (PPWR) Article 5(5) PFAS food-packaging limits effective August 12, 2026.',
        intro: 'Two major 2026 European food-contact developments reshaped everyday tableware and takeout safety: Switzerland flagged melamine migration from bamboo-composite bowls via RASFF #2026.2152, while the EU PPWR PFAS limits in food-contact packaging entered full force on August 12, 2026.',
        sections: [
          {
            title: '1. EU RASFF #2026.2152: Melamine Migration in Bamboo Bowls',
            type: 'warning',
            boxText: 'Notified by Switzerland on March 13, 2026: "migration of melamine from a bamboo bowl" — rated potentially serious.',
            content: 'On March 13, 2026, Swiss market-control inspectors submitted EU RASFF Notification #2026.2152 (information notification for follow-up) flagging excessive melamine migration from bamboo bowls. These products are frequently marketed as "eco-friendly" or "biodegradable," yet typically bind ground bamboo powder with synthetic melamine-formaldehyde thermoset resin.'
          },
          {
            title: '2. Why Bamboo-Melamine Composites Violate EU Plastic Law',
            type: 'science',
            boxText: 'Ground bamboo is not an authorized Union-list additive under Regulation (EU) No 10/2011; heat and acid speed hydrolysis.',
            content: 'Under Regulation (EU) No 10/2011, plant fillers like bamboo flour are not authorized for food-contact plastics. Worse, acidic or hot liquids (>70°C) hydrolyze the resin-fiber interface, releasing melamine (EU SML 2.5 mg/kg) and formaldehyde (EU SML 15 mg/kg) faster than pure melamine. Chronic melamine exposure targets kidney tubules, while formaldehyde is an IARC Group 1 carcinogen.'
          },
          {
            title: '3. EU PPWR (2025/40) PFAS Ban Active August 12, 2026',
            type: 'warning',
            boxText: 'Article 5(5) thresholds: >=25 ppb single PFAS, >=250 ppb sum of targeted PFAS, >=50 ppm total PFAS (incl. polymeric).',
            content: 'Beginning August 12, 2026, Regulation (EU) 2025/40 (Packaging and Packaging Waste Regulation, PPWR) barred non-compliant food-contact packaging from being placed on the EU market—with zero grandfathering or sell-through grace period. Grease-resistant paper, pizza boxes, molded-fiber bowls, and wraps must stay below all three statutory limits simultaneously.'
          },
          {
            title: '4. Testing Challenges & Mandatory EU Declaration of Conformity',
            type: 'science',
            boxText: 'Tiered total fluorine screening (>=50 mg/kg) triggers targeted LC-MS/MS or pyrolysis-GC/MS verification.',
            content: 'Because a single harmonized EU analytical protocol does not yet cover every fiber matrix, regulators recommend tiered screening starting with total fluorine (TF). Samples meeting or exceeding 50 ppm (50 mg/kg) require confirmatory targeted testing and non-PFAS proof. Manufacturers and importers must keep technical files and an EU Declaration of Conformity (DoC) on record.'
          },
          {
            title: '5. Practical Rules for Existing Bowls & Takeout Packaging',
            type: 'action',
            boxText: 'Never microwave bamboo-melamine or melamine tableware; avoid hot soups, citrus, tomato sauces, and dishwashers.',
            content: 'Stop serving hot liquids, acidic sauces, or infant foods in "bamboo fiber" bowls that feel rigid like plastic, and never microwave them. Discard scratched, chalky, or peeling composite bowls immediately. With takeout, transfer hot greasy items out of unverified legacy coated paper cartons onto ceramic, glass, or stainless plates—especially before reheating.'
          },
          {
            title: '6. Inert, PFAS-Free & Resin-Free Tableware Swaps',
            type: 'action',
            boxText: 'Switch daily kids and hot-food bowls to 304/316L stainless steel, borosilicate glass, or tempered opal glass.',
            content: 'Replace composite bowls with inherently inert materials: food-grade 304/316L stainless steel (unbreakable, dishwasher-sanitize safe), Type 3.3 borosilicate glass (microwave/oven ready), or plain white tempered opal glass (Corelle/Duralex) free of decorative low-fire glazes. For disposable food service, confirm documented PFAS-free Barrier Certification or EU PPWR DoC compliance.'
          }
        ],
        conclusion: 'Marketing terms like "bamboo" and "compostable fiber" do not guarantee chemical safety. Between RASFF #2026.2152 and August 2026 EU PPWR PFAS enforcement, switching hot-food tableware to stainless steel or glass remains the simplest risk-reduction step.',
        faqs: [
          { question: 'What did EU RASFF Notification #2026.2152 find?', answer: 'On March 13, 2026, Switzerland issued an official market-control notification for potentially serious migration of melamine from a bamboo bowl into food simulants.' },
          { question: 'Why are bamboo-melamine bowls restricted in Europe?', answer: 'Ground bamboo is not an authorized additive under Regulation (EU) No 10/2011, and plant-fiber interfaces degrade under heat and acidity, accelerating melamine and formaldehyde migration.' },
          { question: 'When did the EU PPWR PFAS ban for food packaging take effect?', answer: 'Article 5(5) of Regulation (EU) 2025/40 became applicable on August 12, 2026, with no grandfathering for non-compliant stock placed on the EU market after that date.' },
          { question: 'What are the three EU PPWR PFAS thresholds?', answer: 'Food-contact packaging cannot meet or exceed 25 ppb for any individual targeted PFAS, 250 ppb for the sum of targeted PFAS (non-polymeric), or 50 ppm for total PFAS including polymeric PFAS.' },
          { question: 'Can I safely microwave a bamboo-fiber bowl?', answer: 'No. Bamboo-melamine composites contain thermoset resin that degrades during microwave heating, releasing melamine and formaldehyde and risking cracking or scorching.' }
        ],
        tools: [
          { slug: 'dishwasher-melamine-leaching-simulator', name: 'Dishwasher Melamine Simulator', desc: 'Model heat & alkaline resin hydrolysis.' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'Melamine Formaldehyde Modeler', desc: 'Check acidic/hot food leaching risk.' },
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track CPSC, FDA & RASFF alerts.' }
        ]
      }
    },
    es: {
      readTime: '9 min de lectura',
      g1: {
        slug: 'commercial-conveyor-smoker-pah-nfpa-96-safety-guide',
        title: 'Límites HAP en Ahumadores Continuos (UE 2023/915), Pirólisis HACA y NFPA 96 Cap. 15',
        excerpt: 'Guía técnica de ahumadores comerciales de banda con pellets: Reglamento (UE) 2023/915 (BaP/PAH4), cinética HACA, inspecciones mensuales NFPA 96 (2024 Cap. 15 y Tabla 12.4) y límites OSHA/NIOSH/ACGIH.',
        intro: 'Los ahumadores industriales de banda continua queman pellets de madera dura durante horas sobre grandes lotes de carne. Si falta oxígeno en el brasero, la combustión incompleta dispara los hidrocarburos aromáticos policíclicos (HAP) cancerígenos y acumula creosota inflamable en los ductos.',
        sections: [
          { title: '1. Cinética HACA y Lignina de los Pellets', type: 'science', boxText: 'La combustión rica sin oxígeno (lambda < 0,9) multiplica la síntesis de HAP de 4 y 5 anillos.', content: 'Los pellets contienen entre 21% y 33% de lignina. Entre 350°C y 550°C liberan siringol y guaiacol, pero con déficit de oxígeno (lambda < 1,0) los radicales acetileno (C2H2) forman criseno, benz[a]antraceno, benzo[b]fluoranteno y benzo[a]pireno (Grupo 1 IARC).' },
          { title: '2. Condensación Junge-Pankow y Absorción en Grasa', type: 'science', boxText: 'Cámaras más frías (105°C–140°C) condensan HAP sobre hollín que se disuelve en la grasa exterior.', content: 'Al enfriarse el humo desde ~400°C, los HAP semivolátiles condensan en partículas PM0.1–PM2.5. Al ser muy lipofílicos (log Kow ~5,6–6,5), las capas gruesas de grasa retienen mucho más BaP que los cortes magros.' },
          { title: '3. Límites del Reglamento (UE) 2023/915', type: 'warning', boxText: 'Estándar: 2,0 µg/kg BaP y 12,0 µg/kg PAH4. Derogaciones tradicionales: 5,0 / 30,0 µg/kg.', content: 'El Reglamento (UE) 2023/915 derogó y reemplazó EC 1881/2006 (modificado por 835/2011 y 2015/1125). Los valores de 5,0 / 30,0 µg/kg solo aplican a productos tradicionalmente ahumados para consumo interno en Estados miembros autorizados.' },
          { title: '4. NFPA 96 (2024) Cap. 15 y Tabla 12.4', type: 'warning', boxText: 'Combustible sólido (Cap. 15 en 2024, antes Cap. 14): ducto exclusivo, UL 1046 e inspección mensual.', content: 'NFPA 96 prohíbe unir ahumadores de madera con ductos de gas o eléctricos. Exige extracción independiente, atrapachispas UL 1046, supresión enclavada UL 300 o agua nebulizada, e inspección mensual según la Tabla 12.4.' },
          { title: '5. Raspado a Metal Desnudo y Creosota Etapa 3', type: 'warning', boxText: 'Limpiar a <=50 µm residual al llegar a 2,0 mm (0,078 in); Etapa 3 >=3,18 mm autoigniciona cerca de 450°C.', content: 'En paredes metálicas bajo ~150°C, los alquitranes pasan de hollín seco (Etapa 1) a costra pegajosa (Etapa 2) y creosota vítrea (Etapa 3). Al alcanzar 2.000 µm en ductos o 3.175 µm en ventiladores debe limpiarse a metal desnudo de inmediato.' },
          { title: '6. Límites Laborales OSHA, NIOSH y ACGIH', type: 'action', boxText: 'CTPV: OSHA PEL 0,2 mg/m³, ACGIH TLV 0,2 mg/m³ (A1), NIOSH REL 0,1 mg/m³ (10 h TWA).', content: 'Controle fugas de humo con aire de reposición equilibrado y verificación EPA 8270E/610 si aplica. Opere con lambda >= 1,05, elija Post Oak (24,2%) o manzano (21,0%) frente a resinosas prohibidas y recorte el exceso de grasa.' }
        ],
        conclusion: 'Combinar sabor ahumado auténtico con seguridad alimentaria e ignífuga requiere tiro forzado limpio, pellets aptos para alimentos, cumplimiento de UE 2023/915 e inspección mensual NFPA 96.',
        faqs: [
          { question: '¿UE 2023/915 sustituyó a UE 2015/1125?', answer: 'Sí. (UE) 2023/915 derogó EC 1881/2006 (con las enmiendas 835/2011 y 2015/1125) consolidando los topes de 2,0 / 12,0 µg/kg y derogaciones de 5,0 / 30,0 µg/kg.' },
          { question: '¿Qué capítulo de NFPA 96 (2024) cubre combustible sólido?', answer: 'El Capítulo 15 en la edición 2024 (anteriormente Capítulo 14), junto con la Tabla 12.4 que exige inspección mensual.' },
          { question: '¿Qué maderas generan menos HAP?', answer: 'Manzano (21,0% lignina) y roble Post Oak (24,2%) producen muchos menos HAP que mezquite (33,0%) o pinos resinosos prohibidos.' },
          { question: '¿Cuándo se debe limpiar el ducto a metal desnudo?', answer: 'Al medir 2,0 mm (0,078 in / 2.000 µm) en ductos o 3,18 mm (0,125 in / 3.175 µm) en ventiladores, hasta <=50 µm residual.' },
          { question: '¿Cuál es el límite NIOSH REL para CTPV?', answer: 'NIOSH recomienda 0,1 mg/m³ TWA 10 h (fracción extraíble en ciclohexano), más estricto que OSHA/ACGIH (0,2 mg/m³).' }
        ],
        tools: [
          { slug: 'commercial-conveyor-smoker-pah-modeler', name: 'Simulador HAP de Ahumadores', desc: 'Modele BaP/PAH4, creosota y CTPV.' },
          { slug: 'commercial-rotisserie-creosote-modeler', name: 'Simulador de Asadores y Creosota', desc: 'Llamaradas y umbral 2.000 µm.' },
          { slug: 'commercial-charbroiler-pah-modeler', name: 'Simulador HAP de Parrilla', desc: 'Audite llamaradas y caudal CFM.' }
        ]
      },
      g2: {
        slug: 'tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide',
        title: 'Aviso CPSC #27-030: Olla a Presión Power Quick Pot Y6D-36 (~393.000 Unidades sin Retiro)',
        excerpt: 'Guía urgente sobre la advertencia CPSC #27-030 (15 oct 2026) para ~393.000 ollas Power Quick Pot de 6 cuartos (Modelo Y6D-36), 24 quemaduras graves y desecho inmediato.',
        intro: 'El 15 de octubre de 2026, la CPSC de EE. UU. emitió la Advertencia de Seguridad #27-030 pidiendo dejar de usar y desechar de inmediato ~393.000 ollas a presión eléctricas Power Quick Pot de 6 cuartos (Modelo Y6D-36) tras 24 reportes de quemaduras graves.',
        sections: [
          { title: '1. Unidades Afectadas y Puntos de Venta', type: 'warning', boxText: 'Revise "Power Quick Pot" al frente y modelo Y6D-36 atrás (jul 2018 – nov 2023).', content: 'Afecta ~393.000 unidades de 6 cuartos vendidas en Walmart.com, Amazon.com, eBay y otros comercios entre julio de 2018 y noviembre de 2023 por $44 a $160.' },
          { title: '2. Por Qué el Fallo de Tapa Provoca Quemaduras Graves', type: 'science', boxText: '24 reportes de expulsión súbita de contenido hirviendo bajo presión.', content: 'El interior supera los 100°C bajo 10–12 psi. Si la tapa gira o se abre con presión residual, el líquido sobrecalentado se convierte al instante en vapor provocando quemaduras de segundo y tercer grado.' },
          { title: '3. Por Qué No Es un Retiro Voluntario Convencional', type: 'warning', boxText: 'Tristar Products, Inc. se negó a realizar un retiro voluntario o dar reembolsos.', content: 'La CPSC publica una advertencia unilateral cuando el importador rechaza ofrecer reparación o reembolso. No espere kits de reemplazo: la directiva es desechar la unidad de inmediato.' },
          { title: '4. Contexto de Alertas 2026 en Ollas a Presión', type: 'science', boxText: 'Se suma a la advertencia CPSC #26-280 (feb 2026) de ~43.500 ollas Gourmia GPC625.', content: 'En febrero de 2026 la CPSC emitió una advertencia similar para ollas Gourmia vendidas en Best Buy por válvulas de flotador ocultas y marcas de llenado defectuosas. Verifique siempre equipos de segunda mano.' },
          { title: '5. Desecho Seguro Inmediato (No Donar)', type: 'action', boxText: 'Desenchufe, inhabilite y deseche según normas locales; nunca venda ni done.', content: 'No regale, venda ni done la Power Quick Pot Y6D-36 en tiendas de segunda mano ni mercados en línea, donde podría herir gravemente a otra familia.' },
          { title: '6. Qué Buscar en un Reemplazo Seguro', type: 'action', boxText: 'Elija ollas certificadas UL 1026 con válvula flotante visible y marcas 1/2 y 2/3.', content: 'Priorice certificación UL 1026 vigente, válvula metálica visible sin obstrucciones, grabados claros de llenado máximo y espera total hasta que la válvula baje antes de abrir.' }
        ],
        conclusion: 'Al negarse Tristar Products a retirar el modelo Y6D-36, no existe reembolso oficial. Si conserva una Power Quick Pot de 6 cuartos modelo Y6D-36, deséchela hoy mismo.',
        faqs: [
          { question: '¿Cómo identifico si mi olla es parte del aviso #27-030?', answer: 'Busque "Power Quick Pot" en el frente y el modelo Y6D-36 en la etiqueta trasera (6 cuartos, vendida jul 2018 – nov 2023).' },
          { question: '¿Habrá reembolso o tapa nueva de Tristar?', answer: 'No. La CPSC confirmó que Tristar Products, Inc. se negó a realizar un retiro voluntario o ofrecer remedio.' },
          { question: '¿Cuántas lesiones se reportaron?', answer: '24 reportes de expulsión inesperada de alimentos calientes con quemaduras graves.' },
          { question: '¿Dónde se vendió el modelo Y6D-36?', answer: 'Aproximadamente 393.000 unidades en Walmart.com, Amazon.com, eBay y otros minoristas ($44–$160).' },
          { question: '¿Puedo donar esta olla si funciona bien?', answer: 'No. La CPSC insta a desecharla de forma segura para evitar accidentes por apertura presurizada.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Alertas y Retiros', desc: 'Verifique avisos CPSC y FDA.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador de Olla a Presión', desc: 'Evalúe vapor y riesgos de quemadura.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Guía de Liberación de Presión', desc: 'Líneas de llenado y liberación segura.' }
        ]
      },
      g3: {
        slug: 'bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide',
        title: 'Cuencos de Bambú-Melamina (RASFF #2026.2152) y Prohibición PFAS PPWR (UE) 2025/40',
        excerpt: 'Análisis de la alerta suiza EU RASFF #2026.2152 (marzo 2026) por migración de melamina en cuencos de bambú y los límites PFAS del Reglamento (UE) 2025/40 vigentes desde el 12 de agosto de 2026.',
        intro: 'En 2026 dos medidas europeas clave cambiaron la seguridad de vajillas y envases: Suiza notificó migración de melamina en cuencos de bambú (RASFF #2026.2152) y entraron en vigor el 12 de agosto los estrictos límites de PFAS en envases alimentarios del Reglamento PPWR (UE) 2025/40.',
        sections: [
          { title: '1. Alerta EU RASFF #2026.2152: Cuencos de Bambú', type: 'warning', boxText: 'Notificación suiza del 13 de marzo de 2026 por migración de melamina clasificada como potencialmente grave.', content: 'Inspectores suizos notificaron en RASFF #2026.2152 migración de melamina desde cuencos comercializados como bambú. Aunque se anuncian como ecológicos, suelen aglutinarse con resina sintética de melamina-formaldehído.' },
          { title: '2. Por Qué Infringen el Reglamento (UE) 10/2011', type: 'science', boxText: 'La harina de bambú no es un aditivo autorizado y acelera la migración con calor y ácido.', content: 'El Reglamento (UE) 10/2011 no autoriza polvo de bambú en plásticos en contacto con alimentos. Bebidas calientes o ácidas (>70°C) degradan la interfaz fibra-resina, liberando melamina (LME 2,5 mg/kg) y formaldehído (LME 15 mg/kg).' },
          { title: '3. Límites PFAS PPWR (UE) 2025/40 (12 Ago 2026)', type: 'warning', boxText: '>=25 ppb PFAS individual, >=250 ppb suma dirigida y >=50 ppm PFAS totales (incl. poliméricos).', content: 'Desde el 12 de agosto de 2026, el Artículo 5(5) del PPWR prohíbe introducir en el mercado de la UE envases alimentarios que superen cualquiera de los tres límites, sin período de gracia para existencias antiguas.' },
          { title: '4. Cribado de Flúor Total y Declaración UE (DoC)', type: 'science', boxText: 'Un flúor total >=50 mg/kg exige análisis dirigido LC-MS/MS o pirólisis-GC/MS.', content: 'Los operadores deben mantener expediente técnico y Declaración de Conformidad UE (DoC) que respalde que cajas de pizza, papel antigrasa y cuencos de fibra moldeada cumplen los topes PFAS.' },
          { title: '5. Reglas Prácticas para Vajillas y Comida para Llevar', type: 'action', boxText: 'No use microondas ni sirva sopas calientes o ácidos en cuencos rígidos de "bambú".', content: 'Deseche cuencos rayados o descascarados. Transfiera comida grasosa caliente desde cartones antiguos hacia platos de vidrio, cerámica o acero inoxidable antes de recalentar.' },
          { title: '6. Alternativas Inertes Libres de Resina y PFAS', type: 'action', boxText: 'Prefiera acero inoxidable 304/316L, vidrio borosilicato o vidrio opal templado.', content: 'Estos materiales resisten el lavavajillas, no liberan melamina ni formaldehído y evitan el riesgo de migración en alimentos ácidos o calientes.' }
        ],
        conclusion: 'Las etiquetas "bambú" o "fibra ecológica" no garantizan inocuidad química. Tras RASFF #2026.2152 y el PPWR de agosto de 2026, el vidrio y el acero inoxidable siguen siendo las opciones más seguras.',
        faqs: [
          { question: '¿Qué detectó la alerta RASFF #2026.2152?', answer: 'El 13 de marzo de 2026, Suiza reportó migración potencialmente grave de melamina en cuencos de bambú durante controles oficiales.' },
          { question: '¿Por qué se restringen los platos de bambú-melamina?', answer: 'El bambú molido no es aditivo autorizado bajo (UE) 10/2011 y favorece la liberación de melamina y formaldehído con calor o acidez.' },
          { question: '¿Cuándo entró en vigor la prohibición PFAS del PPWR?', answer: 'El 12 de agosto de 2026 bajo el Artículo 5(5) del Reglamento (UE) 2025/40, sin período de transición para nuevo inventario.' },
          { question: '¿Cuáles son los tres umbrales PFAS?', answer: '25 ppb individual, 250 ppb suma dirigida (no poliméricos) y 50 ppm PFAS totales incluyendo poliméricos.' },
          { question: '¿Es seguro meter un bol de bambú al microondas?', answer: 'No. El calentamiento en microondas degrada la resina y aumenta la migración de melamina y formaldehído.' }
        ],
        tools: [
          { slug: 'dishwasher-melamine-leaching-simulator', name: 'Simulador de Melamina en Lavavajillas', desc: 'Modele hidrólisis por calor y detergente.' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'Modelador de Formaldehído', desc: 'Evalúe lixiviación en alimentos calientes.' },
          { slug: 'product-recalls-scanner', name: 'Escáner de Alertas y Retiros', desc: 'Siga alertas CPSC, FDA y RASFF.' }
        ]
      }
    },
    pt: {
      readTime: '9 min de leitura',
      g1: {
        slug: 'commercial-conveyor-smoker-pah-nfpa-96-safety-guide',
        title: 'Limites HAP em Defumadores Contínuos (UE 2023/915), Pirólise HACA e NFPA 96 Cap. 15',
        excerpt: 'Guia técnico de defumadores comerciais de esteira: Regulamento (UE) 2023/915 (BaP/PAH4), cinética HACA, inspeção mensal NFPA 96 (2024 Cap. 15 e Tabela 12.4) e limites OSHA/NIOSH/ACGIH.',
        intro: 'Defumadores contínuos de esteira queimam pellets de madeira dura por horas. Sob falta de oxigênio, a pirólise incompleta acelera hidrocarbonetos aromáticos policíclicos (HAP) carcinogênicos e acumula creosoto inflamável nos dutos.',
        sections: [
          { title: '1. Cinética HACA e Lignina dos Pellets', type: 'science', boxText: 'Queima rica sem oxigênio (lambda < 0,9) dispara a formação de HAP de 4 e 5 anéis.', content: 'Pellets contêm 21%–33% de lignina. Entre 350°C e 550°C geram siringol e guaiacol, mas com déficit de oxigênio (lambda < 1,0) radicais acetileno (C2H2) formam criseno e benzo[a]pireno (Grupo 1 IARC).' },
          { title: '2. Condensação Junge-Pankow na Gordura', type: 'science', boxText: 'Câmaras mais frias (105°C–140°C) condensam HAP em fuligem que se dissolve na gordura.', content: 'Ao esfriar de ~400°C, os HAP condensam em partículas PM0.1–PM2.5 e concentram-se na capa lipídica externa da carne por sua alta lipofilicidade.' },
          { title: '3. Tetos do Regulamento (UE) 2023/915', type: 'warning', boxText: 'Padrão: 2,0 µg/kg BaP e 12,0 µg/kg PAH4. Derrogações tradicionais: 5,0 / 30,0 µg/kg.', content: 'O Regulamento (UE) 2023/915 substituiu EC 1881/2006 (incluindo 2015/1125 e 835/2011). Os tetos de 5,0 / 30,0 µg/kg valem apenas para produtos tradicionais de consumo interno autorizados.' },
          { title: '4. NFPA 96 (2024) Cap. 15 e Tabela 12.4', type: 'warning', boxText: 'Combustível sólido (Cap. 15 em 2024, antes Cap. 14): duto dedicado, UL 1046 e inspeção mensal.', content: 'Proíbe interligar dutos de madeira com gás ou elétrico. Exige corta-fagulhas UL 1046, supressão intertravada e inspeção mensal pela Tabela 12.4.' },
          { title: '5. Raspagem até Metal Exposto e Creosoto Estágio 3', type: 'warning', boxText: 'Limpar (<=50 µm) a 2,0 mm (0,078 pol); Estágio 3 >=3,18 mm autoigniza perto de 450°C.', content: 'Em dutos abaixo de ~150°C, o alcatrão evolui de fuligem seca para creosoto vítreo rígido. Aos 2.000 µm no duto ou 3.175 µm no ventilador exige raspagem imediata.' },
          { title: '6. Limites OSHA, NIOSH e ACGIH e Controles', type: 'action', boxText: 'CTPV: OSHA 0,2 mg/m³, ACGIH 0,2 mg/m³ (A1), NIOSH REL 0,1 mg/m³ (10 h TWA).', content: 'Mantenha lambda >= 1,05, prefira Post Oak (24,2%) ou macieira (21,0%) em vez de pinus resinoso proibido, apare gordura excessiva e equilibre o ar de reposição.' }
        ],
        conclusion: 'Sabor defumado seguro depende de tiragem forçada limpa, pellets próprios para alimentos, limites UE 2023/915 e inspeções mensais NFPA 96.',
        faqs: [
          { question: 'O UE 2023/915 substituiu o UE 2015/1125?', answer: 'Sim. Consolidou os limites de 2,0 µg/kg BaP e 12,0 µg/kg PAH4 (com derrogações tradicionais de 5,0 / 30,0 µg/kg).' },
          { question: 'Qual capítulo da NFPA 96 (2024) trata de combustível sólido?', answer: 'Capítulo 15 (anteriormente Capítulo 14), com inspeção mensal pela Tabela 12.4.' },
          { question: 'Quais madeiras geram menos HAP?', answer: 'Macieira (21,0% lignina) e Post Oak (24,2%) geram menos HAP do que Mesquite (33,0%) ou resinosas proibidas.' },
          { question: 'Quando raspar o duto até o metal exposto?', answer: 'Ao atingir 2,0 mm (0,078 pol / 2.000 µm) no duto ou 3,18 mm (0,125 pol) na carcaça do exaustor.' },
          { question: 'Qual é o limite NIOSH REL para CTPV?', answer: '0,1 mg/m³ em TWA de 10 horas, mais rigoroso que os 0,2 mg/m³ de OSHA e ACGIH.' }
        ],
        tools: [
          { slug: 'commercial-conveyor-smoker-pah-modeler', name: 'Simulador HAP de Defumadores', desc: 'Modele BaP/PAH4, creosoto e CTPV.' },
          { slug: 'commercial-rotisserie-creosote-modeler', name: 'Simulador de Rotisserie e Creosoto', desc: 'Queimadores e gatilho 2.000 µm.' },
          { slug: 'commercial-charbroiler-pah-modeler', name: 'Simulador HAP de Charbroiler', desc: 'Chamas e CFM da coifa.' }
        ]
      },
      g2: {
        slug: 'tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide',
        title: 'Aviso CPSC #27-030: Panela de Pressão Power Quick Pot Y6D-36 (~393.000 Unidades sem Recall)',
        excerpt: 'Guia urgente sobre o aviso CPSC #27-030 (15 out 2026) cobrindo ~393.000 panelas Power Quick Pot de 6 qt (Modelo Y6D-36), 24 queimaduras graves e descarte imediato.',
        intro: 'Em 15 de outubro de 2026, a CPSC emitiu o Aviso #27-030 orientando o descarte imediato de ~393.000 panelas de pressão elétricas Power Quick Pot de 6 quartos (Modelo Y6D-36) após 24 relatos de queimaduras graves.',
        sections: [
          { title: '1. Unidades Afetadas e Varejistas', type: 'warning', boxText: '"Power Quick Pot" na frente e modelo Y6D-36 atrás (jul 2018 – nov 2023).', content: 'Cerca de 393.000 unidades vendidas na Walmart.com, Amazon.com, eBay e outras lojas entre julho de 2018 e novembro de 2023 ($44 a $160).' },
          { title: '2. Risco de Erupção sob Pressão', type: 'science', boxText: '24 relatos de conteúdo quente expelido inesperadamente com queimaduras graves.', content: 'Sob 10–12 psi e acima de 100°C, a abertura prematura da tampa gera vapor imediato e graves queimaduras de 2º e 3º graus.' },
          { title: '3. Por Que Não Há Recall Oficial', type: 'warning', boxText: 'A Tristar Products, Inc. recusou realizar recall voluntário ou reembolso.', content: 'A CPSC emite avisos unilaterais quando o importador recusa uma solução. Não espere peças nem reembolso: descarte a unidade imediatamente.' },
          { title: '4. Panorama 2026 de Panelas de Pressão', type: 'science', boxText: 'Segue o aviso CPSC #26-280 (fev 2026) para ~43.500 panelas Gourmia GPC625.', content: 'Alertas semelhantes em 2026 envolveram válvulas de flutuação ocultas e marcações erradas de volume. Sempre verifique aparelhos usados antes de ligar.' },
          { title: '5. Descarte Seguro (Não Doe)', type: 'action', boxText: 'Desconecte e descarte corretamente; nunca revenda ou doe o modelo Y6D-36.', content: 'Não repasse o aparelho em bazares ou vendas online para evitar que outra família sofra acidentes graves.' },
          { title: '6. Como Escolher uma Substituta Segura', type: 'action', boxText: 'Prefira certificação UL 1026, válvula visível e marcas internas claras 1/2 e 2/3.', content: 'Aguarde sempre a válvula cair completamente e o vapor cessar antes de tentar abrir a tampa.' }
        ],
        conclusion: 'Como a Tristar recusou o recall, não há indenização oficial prevista. Descarte qualquer Power Quick Pot modelo Y6D-36 imediatamente.',
        faqs: [
          { question: 'Como saber se minha panela está no aviso #27-030?', answer: 'Confira "Power Quick Pot" na frente e modelo Y6D-36 na etiqueta traseira (6 qt, jul 2018 – nov 2023).' },
          { question: 'A Tristar oferece reembolso ou tampa nova?', answer: 'Não. Segundo a CPSC, a Tristar Products, Inc. recusou realizar recall voluntário ou oferecer remédio.' },
          { question: 'Quantas queimaduras foram registradas?', answer: '24 relatos de expulsão súbita de conteúdo quente resultando em queimaduras graves.' },
          { question: 'Onde essas panelas foram vendidas?', answer: 'Online na Walmart.com, Amazon.com, eBay e outros varejistas ($44–$160).' },
          { question: 'Posso doar a panela se ainda funcionar?', answer: 'Não. A orientação é descartar imediatamente para prevenir queimaduras.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls e Alertas', desc: 'Consulte avisos CPSC e FDA.' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: 'Simulador de Panela de Pressão', desc: 'Avalie pressão e risco de queimaduras.' },
          { slug: 'instant-pot-pressure-release-checker', name: 'Verificador de Liberação', desc: 'Limites de enchimento e escape seguro.' }
        ]
      },
      g3: {
        slug: 'bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide',
        title: 'Tigelas de Bambu-Melamina (RASFF #2026.2152) e Banimento PFAS PPWR (UE) 2025/40',
        excerpt: 'Entenda o alerta suíço EU RASFF #2026.2152 (março de 2026) por migração de melamina em tigelas de bambu e os limites PFAS do PPWR (UE) 2025/40 vigentes desde 12 de agosto de 2026.',
        intro: 'Em 2026 duas ações europeias mudaram o padrão de segurança em louças e embalagens: o alerta suíço RASFF #2026.2152 sobre melamina em tigelas de bambu e a entrada em vigor, em 12 de agosto, dos tetos de PFAS do Regulamento PPWR (UE) 2025/40.',
        sections: [
          { title: '1. Alerta EU RASFF #2026.2152 em Tigelas de Bambu', type: 'warning', boxText: 'Notificado pela Suíça em 13/03/2026: migração de melamina classificada como potencialmente grave.', content: 'Controladores suíços reportaram migração excessiva de melamina em tigelas vendidas como bambu — geralmente ligadas com resina sintética de melamina-formaldeído.' },
          { title: '2. Por Que Violam o Regulamento (UE) 10/2011', type: 'science', boxText: 'Pó de bambú não é aditivo autorizado; calor e acidez aceleram a hidrólise.', content: 'Alimentos quentes (>70°C) ou ácidos degradam a interface fibra-resina, liberando melamina (LME 2,5 mg/kg) e formaldeído (LME 15 mg/kg).' },
          { title: '3. Tetos PFAS do PPWR (12 Ago 2026)', type: 'warning', boxText: '>=25 ppb PFAS individual, >=250 ppb soma dirigida e >=50 ppm PFAS totais (incl. poliméricos).', content: 'O Artigo 5(5) do Regulamento (UE) 2025/40 proíbe colocar no mercado europeu embalagens acima desses limites a partir de 12 de agosto de 2026, sem prazo de carência.' },
          { title: '4. Triagem de Flúor Total e Declaração UE (DoC)', type: 'science', boxText: 'Flúor total >=50 mg/kg aciona testes direcionados LC-MS/MS ou pirólise-GC/MS.', content: 'Fabricantes e importadores devem manter dossiê técnico e Declaração de Conformidade UE (DoC) para embalagens de papel e fibra moldada.' },
          { title: '5. Cuidados Imediatos com Louças e Delivery', type: 'action', boxText: 'Nunca leve tigelas de "bambu" ao micro-ondas nem sirva sopas quentes ou ácidas.', content: 'Descarte peças riscadas ou descascadas e transfira alimentos quentes e gordurosos de embalagens antigas para pratos de vidro, cerâmica ou inox.' },
          { title: '6. Substituições Inertes Livres de Resina e PFAS', type: 'action', boxText: 'Use aço inox 304/316L, vidro borossilicato ou vidro opalino temperado.', content: 'Materiais inertes suportam lava-louças, evitam melamina/formaldeído e protegem contra migração em alimentos infantis.' }
        ],
        conclusion: 'Rótulos como "bambu" ou "fibra ecológica" não garantem segurança química. Inox e vidro seguem sendo as trocas mais confiáveis.',
        faqs: [
          { question: 'O que apontou a notificação RASFF #2026.2152?', answer: 'Em 13 de março de 2026, a Suíça alertou para migração potencialmente grave de melamina a partir de uma tigela de bambu.' },
          { question: 'Por que bambu-melamina é restrito na UE?', answer: 'O pó de bambu não é autorizado pelo Regulamento (UE) 10/2011 e acelera a migração de melamina e formaldeído.' },
          { question: 'Quando começou a valer o limite PFAS do PPWR?', answer: 'Em 12 de agosto de 2026, sob o Artigo 5(5) do Regulamento (UE) 2025/40, sem anistia para novo estoque.' },
          { question: 'Quais são os três tetos PFAS?', answer: '25 ppb individual, 250 ppb soma dirigida e 50 ppm PFAS totais incluindo poliméricos.' },
          { question: 'Posso usar tigela de bambu no micro-ondas?', answer: 'Não. O micro-ondas degrada a resina e acelera a liberação de melamina e formaldeído.' }
        ],
        tools: [
          { slug: 'dishwasher-melamine-leaching-simulator', name: 'Simulador de Melamina na Lava-Louças', desc: 'Modele hidrólise por calor e detergente.' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'Modelador de Formaldeído', desc: 'Avalie risco em alimentos quentes.' },
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls e Alertas', desc: 'Acompanhe CPSC, FDA e RASFF.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '9 分钟阅读',
      g1: {
        slug: 'commercial-conveyor-smoker-pah-nfpa-96-safety-guide',
        title: '商用连续履带烟熏炉 PAH 限值 (EU 2023/915)、HACA 热解与 NFPA 96 第15章安全指南',
        excerpt: '工业木颗粒烟熏炉工程与毒理学指南：解析 (EU) 2023/915 BaP/PAH4 限值、HACA 环化机理、NFPA 96 (2024 第15章及表12.4) 月检与 OSHA/NIOSH/ACGIH CTPV 职业限值。',
        intro: '商用连续网带烟熏炉连续数小时燃用硬木颗粒。若火箱缺氧阴燃，HACA 热解反应会急剧生成致癌性多环芳烃 (PAH)，并在排烟管道内形成易自燃的木焦油。',
        sections: [
          { title: '1. HACA 芳环增长与木颗粒木质素', type: 'science', boxText: '缺氧阴燃 (lambda < 0.9) 显著加速 4 环和 5 环 PAH 生成。', content: '硬木颗粒含 21%–33% 木质素。在 350°C–550°C 分解产生风味酚类，但缺氧 (lambda < 1.0) 会经 HACA 路径生成䓛、苯并[a]蒽及 1 类致癌物苯并[a]芘。' },
          { title: '2. Junge-Pankow 冷凝与脂肪富集', type: 'science', boxText: '较低腔温 (105°C–140°C) 加速 PAH 冷凝于炭黑并溶于表层油脂。', content: '烟气从约 400°C 冷却后，低挥发性 PAH 凝结到 PM0.1–PM2.5 微粒上。厚脂肪层极易吸收强亲脂性 PAH。' },
          { title: '3. (EU) 2023/915 现行法定上限', type: 'warning', boxText: '常规烟熏肉：BaP ≤ 2.0 µg/kg，PAH4 ≤ 12.0 µg/kg（特定传统本地豁免 5.0 / 30.0）。', content: '(EU) 2023/915 废止并替代了 EC 1881/2006（含 2015/1125 与 835/2011 修订）。更高豁免限值仅适用于特定成员国本土传统烟熏制品。' },
          { title: '4. NFPA 96 (2024) 第15章与表12.4', type: 'warning', boxText: '固体燃料设备（2024 第15章，旧版第14章）须配独立烟道、UL 1046 阻火器并每月检查。', content: '禁止与燃气/电热排烟管并网。须配备独立排烟道、UL 1046 阻火器及联动灭火装置，表12.4 规定每月检查。' },
          { title: '5. 裸金属清焦阈值与3级自燃', type: 'warning', boxText: '沉积达 2.0 mm (0.078 in) 须刮至残留 ≤50 µm；≥3.18 mm 易在约 450°C 自燃。', content: '管壁低于约 150°C 时木焦油从松散烟灰转为硬质玻璃质焦油。风道 2,000 µm 或风机壳 3,175 µm 触发立即裸金属清理。' },
          { title: '6. OSHA / NIOSH / ACGIH 限值与实操对策', type: 'action', boxText: 'CTPV：OSHA 0.2、ACGIH 0.2 (A1)、NIOSH REL 0.1 mg/m³。', content: '维持 lambda ≥ 1.05 强制送风，优先选用栎木 (24.2%) 或苹果木 (21.0%)，严禁软木松木，并适当修剪外层脂肪。' }
        ],
        conclusion: '控制 PAH 与预防烟囱火灾依赖于富氧送风、食品级硬木颗粒、遵守 EU 2023/915 上限以及执行 NFPA 96 月度烟道检查。',
        faqs: [
          { question: 'EU 2023/915 是否替代了 EU 2015/1125？', answer: '是的，整合了 2.0 / 12.0 µg/kg 常规上限及 5.0 / 30.0 µg/kg 传统烟熏豁免。' },
          { question: 'NFPA 96 (2024) 哪一章规范固体燃料？', answer: '第15章（旧版第14章），表12.4 规定每月检查。' },
          { question: '哪些木颗粒产生 PAH 更少？', answer: '苹果木 (21.0% 木质素) 和德州栎木 (24.2%) 显著低于牧豆木 (33.0%) 及违禁软木。' },
          { question: '何时必须清理至裸金属？', answer: '管道达 2.0 mm (0.078 in / 2,000 µm) 或风机外壳达 3.18 mm (0.125 in) 时须清至 ≤50 µm。' },
          { question: 'NIOSH 对 CTPV 的限值是多少？', answer: '10 小时 TWA 0.1 mg/m³，比 OSHA/ACGIH 的 0.2 mg/m³ 更严格。' }
        ],
        tools: [
          { slug: 'commercial-conveyor-smoker-pah-modeler', name: '连续烟熏炉 PAH 模拟器', desc: '评估 BaP/PAH4、焦油与 CTPV。' },
          { slug: 'commercial-rotisserie-creosote-modeler', name: '商用烤鸡炉油焦模拟器', desc: '陶瓷爆燃与 2,000 µm 阈值。' },
          { slug: 'commercial-charbroiler-pah-modeler', name: '炭火烤炉 PAH 模拟器', desc: '核查闪燃与排风风量。' }
        ]
      },
      g2: {
        slug: 'tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide',
        title: 'CPSC 警告 #27-030：约 39.3 万台 Power Quick Pot Y6D-36 高压锅无召回急停处置指南',
        excerpt: '解析 2026 年 10 月 15 日 CPSC 产品安全警告 #27-030：涉及约 39.3 万台 Tristar Power Quick Pot 6夸脱电高压锅 (型号 Y6D-36)、24 起严重烫伤与立即报废要求。',
        intro: '2026 年 10 月 15 日，美国 CPSC 发布紧急安全警告 #27-030，敦促消费者立即停用并丢弃约 39.3 万台 Tristar Power Quick Pot 6夸脱电高压锅（型号 Y6D-36），目前已记录 24 起严重烫伤。',
        sections: [
          { title: '1. 受影响型号与销售渠道', type: 'warning', boxText: '正面印有 Power Quick Pot、背面标签为 Y6D-36（2018年7月–2023年11月售出）。', content: '涉及约 39.3 万台产品，曾在 Walmart.com、Amazon.com、eBay 等渠道以 44–160 美元销售。' },
          { title: '2. 带压开盖为何致重度烫伤', type: 'science', boxText: '24 起报告均因带压状态下锅盖意外打开，滚烫内容物喷射。', content: '锅内温度高于 100°C 且带 10–12 psi 压力，锁扣失效会导致液体瞬间汽化喷溅，造成二至三度烧伤。' },
          { title: '3. 为何不是常规自愿召回', type: 'warning', boxText: '进口商 Tristar Products, Inc. 拒绝召回或提供任何补偿方案。', content: '进口商拒绝合作时 CPSC 会发布单方面安全警告。请勿等待维修套件或退款，应立即报废处置。' },
          { title: '4. 2026 年高压锅警告背景', type: 'science', boxText: '继 2026 年 2 月 Gourmia GPC625 (#26-280，约 4.35 万台) 后的又一重大警告。', content: '二手市场购买电压力锅前务必核对型号与安全警告编号，避免购入带压开盖缺陷产品。' },
          { title: '5. 立即安全报废（严禁转赠或转卖）', type: 'action', boxText: '拔掉电源并按本地废旧电器规定处理，绝不捐赠或二次出售。', content: '请勿将 Y6D-36 放入二手群、eBay 或慈善店，防止其他家庭遭遇烫伤风险。' },
          { title: '6. 替代产品选购要点', type: 'action', boxText: '选择具备 UL 1026 认证、清晰可见浮子阀与 1/2 及 2/3 刻度的产品。', content: '开盖前务必确认浮子阀完全落下且无残余蒸汽喷出。' }
        ],
        conclusion: '因 Tristar 拒绝召回，型号 Y6D-36 无官方赔偿途径。请立即停用并丢弃该型号高压锅。',
        faqs: [
          { question: '如何确认是否属于警告 #27-030？', answer: '检查正面 “Power Quick Pot” 与背面铭牌型号 Y6D-36（6夸脱，2018年7月–2023年11月售出）。' },
          { question: 'Tristar 是否提供退款或更换锅盖？', answer: '不提供。CPSC 注明 Tristar Products, Inc. 拒绝开展自愿召回或提供补偿。' },
          { question: '共报告了多少起烫伤事故？', answer: '共收到 24 起带压喷溅致严重烫伤报告。' },
          { question: '主要在哪些渠道出售？', answer: 'Walmart.com、Amazon.com、eBay 及全美线上零售商（$44–$160）。' },
          { question: '机器还能正常工作，可以送人吗？', answer: '不可以。CPSC 要求立即停用并安全丢弃。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '查询 CPSC 与 FDA 最新预警。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '高压锅安全模拟器', desc: '模拟蒸汽压力与烫伤风险。' },
          { slug: 'instant-pot-pressure-release-checker', name: '泄压与水位核查器', desc: '查看安全刻度与泄压方式。' }
        ]
      },
      g3: {
        slug: 'bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide',
        title: '竹纤维密胺碗 (RASFF #2026.2152) 与欧盟 PPWR PFAS 包装限令 (2025/40) 全解',
        excerpt: '解读瑞士 2026 年 3 月 EU RASFF #2026.2152 竹碗三聚氰胺迁移警报，以及 2026 年 8 月 12 日正式施行的 (EU) 2025/40 PFAS 限值。',
        intro: '2026 年欧洲食品接触安全迎来两大节点：瑞士经 RASFF #2026.2152 通报竹纤维碗密胺迁移，以及 (EU) 2025/40 (PPWR) 食品包装 PFAS 限令于 8 月 12 日生效。',
        sections: [
          { title: '1. EU RASFF #2026.2152 警报详情', type: 'warning', boxText: '2026年3月13日瑞士官方市场抽检通报：竹碗密胺迁移（潜在严重风险）。', content: '此类标榜“环保可降解”的竹纤维碗实质多为竹粉与三聚氰胺-甲醛树脂热压复合材料。' },
          { title: '2. 为何违反欧盟 (EU) 10/2011', type: 'science', boxText: '竹粉不在塑料授权清单内；高温和酸性食物加速水解迁移。', content: '热汤 (>70°C) 或酸性食品会破坏纤维与树脂界面，加速三聚氰胺（SML 2.5 mg/kg）与甲醛（SML 15 mg/kg）析出。' },
          { title: '3. EU PPWR (2025/40) PFAS 三项红线', type: 'warning', boxText: '2026年8月12日起生效：单项 ≥25 ppb、靶向总和 ≥250 ppb、总 PFAS（含聚合物）≥50 ppm。', content: '第 5(5) 条不设库存豁免过渡期，所有新投放欧盟市场的防油纸、披萨盒、模塑纤维碗均须同时满足以上三项限值。' },
          { title: '4. 分级检测与欧盟符合性声明 (DoC)', type: 'science', boxText: '总氟筛查 ≥50 mg/kg 时需触发 LC-MS/MS 或裂解 GC/MS 确证。', content: '企业与进口商须保存技术档案及欧盟符合性声明 (DoC) 以证明包装无违规 PFAS。' },
          { title: '5. 现有餐具与外卖包装使用禁忌', type: 'action', boxText: '严禁将“竹纤维”或密胺碗放入微波炉，避免盛装滚汤和醋汁。', content: '划痕、粉化或脱层复合材料碗应立即丢弃；高温油腻外卖建议先换装陶瓷、玻璃或不锈钢盘后再加热。' },
          { title: '6. 更安全的无树脂与无 PFAS 替代品', type: 'action', boxText: '儿童与热食优先选择 304/316L 不锈钢、硼硅酸玻璃或钢化蛋白玻璃。', content: '惰性材质可耐受高温洗碗消毒，彻底杜绝密胺、甲醛及 PFAS 迁移风险。' }
        ],
        conclusion: '“竹纤维”等营销词并不代表化学安全。日常热食餐具改用不锈钢或玻璃最为稳妥。',
        faqs: [
          { question: 'RASFF #2026.2152 发现了什么？', answer: '2026 年 3 月 13 日瑞士抽检通报竹纤维碗发生潜在严重三聚氰胺迁移。' },
          { question: '为何竹密胺餐具在欧盟受限？', answer: '竹粉非 (EU) 10/2011 授权添加剂，遇热酸易加速三聚氰胺与甲醛溶出。' },
          { question: 'PPWR 的 PFAS 限令何时生效？', answer: '2026 年 8 月 12 日正式适用，不设旧库存豁免。' },
          { question: 'PFAS 的三项阈值是什么？', answer: '单项靶向 25 ppb、靶向总和 250 ppb、总 PFAS（含聚合物）50 ppm。' },
          { question: '竹纤维碗可以微波加热吗？', answer: '不可以。微波加热会加速树脂降解和有害单体释放。' }
        ],
        tools: [
          { slug: 'dishwasher-melamine-leaching-simulator', name: '洗碗机密胺析出模拟器', desc: '模拟高温与碱性洗涤降解。' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: '密胺甲醛释放模型', desc: '评估热酸食物迁移风险。' },
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '追踪 CPSC、FDA 与 RASFF。' }
        ]
      }
    },
    ja: {
      readTime: '読了目安 9分',
      g1: {
        slug: 'commercial-conveyor-smoker-pah-nfpa-96-safety-guide',
        title: '業務用連続コンベアスモーカー PAH上限（EU 2023/915）・HACA熱分解・NFPA 96 第15章ガイド',
        excerpt: 'ペレット式連続スモーカーの燃焼毒性と消防工学：規則 (EU) 2023/915 のBaP/PAH4基準、HACA環化機構、NFPA 96 (2024 第15章・表12.4) 月次点検、OSHA/NIOSH/ACGIH上限。',
        intro: '業務用連続ベルトスモーカーは広葉樹ペレットを長時間燃焼させます。酸欠燻焼は発がん性PAHの生成を加速させ、煙道内に自然発火の危険があるクレオソートを蓄積させます。',
        sections: [
          { title: '1. HACA環化速度論とペレットリグニン', type: 'science', boxText: '酸欠状態 (lambda < 0.9) は4〜5環PAHの生成を大幅に促進します。', content: 'ペレットは21%〜33%のリグニンを含みます。350°C〜550°Cでの酸素不足熱分解はHACA機構によりクリセンやベンゾ[a]ピレン (IARCグループ1) を急増させます。' },
          { title: '2. Junge-Pankow凝縮と脂質吸着', type: 'science', boxText: '庫内温度が低いほど (105°C–140°C)、微小煤へのPAH凝縮と脂質移行が増大。', content: '約400°Cの火床から冷却されたPAHはPM0.1–PM2.5へ凝縮し、強い脂溶性によって肉表面のファットキャップへ集中します。' },
          { title: '3. 規則 (EU) 2023/915 のPAH上限', type: 'warning', boxText: '標準燻製肉：BaP 2.0 µg/kg・PAH4 12.0 µg/kg（伝統燻製例外：5.0 / 30.0）。', content: '(EU) 2023/915はEC 1881/2006（2015/1125・835/2011含む）を廃止統合した現行基準です。例外上限は一部加盟国の国内伝統燻製に限定されます。' },
          { title: '4. NFPA 96 (2024) 第15章と表12.4', type: 'warning', boxText: '固体燃料機器 (2024 第15章、旧第14章) は専用ダクト・UL 1046捕集器・月次点検が必須。', content: 'ガス・電気機器のダクトとの合流は禁止。UL 1046火花捕集器と消火連動、表12.4に基づく月次点検が義務付けられます。' },
          { title: '5. 素地露出清掃基準と第3段階自然発火', type: 'warning', boxText: '2.0 mm (0.078 in) で残渣 ≤50 µm まで清掃。3.18 mm超は約450°Cで自然発火の恐れ。', content: '150°C以下のダクト壁面でタールが硬質ガラス状クレオソートに変化します。ダクト 2,000 µm / ファン 3,175 µm 到達で即座に清掃してください。' },
          { title: '6. OSHA/NIOSH/ACGIH上限と低減対策', type: 'action', boxText: 'CTPV：OSHA 0.2・ACGIH 0.2 (A1)・NIOSH REL 0.1 mg/m³。', content: '強制送風でlambda ≥ 1.05を維持し、ポストオーク (24.2%) やアップルウッド (21.0%) を選定。針葉樹ブレンドは使用禁止です。' }
        ],
        conclusion: '香気と安全の両立には適正な空気過剰率、食品用広葉樹ペレット、EU 2023/915適合、NFPA 96月次点検が不可欠です。',
        faqs: [
          { question: 'EU 2023/915はEU 2015/1125を置き換えましたか？', answer: 'はい。2.0 / 12.0 µg/kgの標準上限および5.0 / 30.0 µg/kgの伝統燻製例外を統合しています。' },
          { question: 'NFPA 96 (2024) の固体燃料規定は何章ですか？', answer: '第15章（旧第14章）で、表12.4により月次点検が必須です。' },
          { question: 'PAHが少ない木質ペレットは？', answer: 'アップルウッド (21.0%) やポストオーク (24.2%) はメスキート (33.0%) や禁止針葉樹より低リスクです。' },
          { question: 'ダクトを素地露出まで清掃する基準値は？', answer: 'ダクト 2.0 mm (0.078 in / 2,000 µm) またはファン 3.18 mm (0.125 in) で残渣 ≤50 µm まで清掃。' },
          { question: 'NIOSHのCTPV基準値は？', answer: '10時間TWAで0.1 mg/m³と、OSHA/ACGIH (0.2 mg/m³) より厳格です。' }
        ],
        tools: [
          { slug: 'commercial-conveyor-smoker-pah-modeler', name: '連続スモーカーPAHモデラー', desc: 'BaP/PAH4・タール・CTPVを試算。' },
          { slug: 'commercial-rotisserie-creosote-modeler', name: 'ロティサリー油煙モデラー', desc: '発火リスクと2,000 µm基準。' },
          { slug: 'commercial-charbroiler-pah-modeler', name: 'チャーブロイラーPAHモデラー', desc: '炎上と排気CFMを検証。' }
        ]
      },
      g2: {
        slug: 'tristar-power-quick-pot-y6d-36-cpsc-warning-27-030-safety-guide',
        title: 'CPSC警告 #27-030：Power Quick Pot Y6D-36（約39.3万台）リコール拒否と廃棄ガイド',
        excerpt: '2026年10月15日発表のCPSC製品安全警告 #27-030：Tristar製6クォート電気圧力鍋（型番Y6D-36）約39.3万台・重度熱傷24件・即時廃棄の要点。',
        intro: '2026年10月15日、米国CPSCは重度熱傷24件の報告を受け、Tristar製Power Quick Pot電気圧力鍋（6クォート・型番Y6D-36）約39.3万台の即時使用中止・廃棄を求める警告 #27-030 を発出しました。',
        sections: [
          { title: '1. 対象機種と販売チャネル', type: 'warning', boxText: '前面に Power Quick Pot、背面ラベルに Y6D-36（2018年7月〜2023年11月販売）。', content: 'Walmart.com・Amazon.com・eBay等で約39.3万台が44〜160ドルで販売されました。' },
          { title: '2. 加圧中の蓋開放による重度熱傷', type: 'science', boxText: '加圧下で高温内容物が突然噴出する事例が24件報告。', content: '100°C超・10〜12 psiの内部圧力下で蓋が開くと瞬時に蒸気が噴き出し、2〜3度熱傷を招きます。' },
          { title: '3. 通常のリコールではない理由', type: 'warning', boxText: '輸入元 Tristar Products, Inc. が自主リコールおよび救済措置を拒否。', content: '返金や修理キットは提供されないため、待機せず直ちに廃棄するようCPSCは強く呼び掛けています。' },
          { title: '4. 2026年圧力鍋警告の潮流', type: 'science', boxText: '2026年2月のGourmia GPC625警告 (#26-280、約4.35万台) に続く緊急対応。', content: '中古の圧力鍋を使用する際は必ず型番とCPSC警告を確認してください。' },
          { title: '5. 即時廃棄手順（譲渡・販売禁止）', type: 'action', boxText: 'プラグを抜き自治体ルールで廃棄。フリマ出品や寄付は厳禁。', content: '他の家庭で重大事故を起こさないよう、必ず廃棄処分してください。' },
          { title: '6. 安全な代替製品の選定ポイント', type: 'action', boxText: 'UL 1026認証・視認できるフロートバルブ・1/2および2/3目盛り付きを選択。', content: '蓋を開ける前は必ずフロートバルブの完全降下と蒸気停止を確認してください。' }
        ],
        conclusion: 'Tristar社がリコールを拒否しているため補償はありません。Y6D-36を所有している場合は直ちに使用を中止し廃棄してください。',
        faqs: [
          { question: '警告 #27-030 の対象かどうかの確認方法は？', answer: '前面の Power Quick Pot 表示と背面ラベルの型番 Y6D-36（6クォート、2018年7月〜2023年11月販売）を確認します。' },
          { question: 'Tristarから返金や交換は受けられますか？', answer: 'いいえ。Tristar Products, Inc. が自主リコール・救済措置を拒否しています。' },
          { question: '負傷件数は何件ですか？', answer: '高温内容物の予期せぬ噴出による重度熱傷が24件報告されています。' },
          { question: 'どこで販売されましたか？', answer: 'Walmart.com・Amazon.com・eBay等のオンライン小売店（$44〜$160）です。' },
          { question: '動いていれば寄付してもよいですか？', answer: 'いいえ。CPSCは即時使用中止と安全な廃棄を求めています。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA警告を一括確認。' },
          { slug: 'pressure-cooker-instant-pot-safety-simulator', name: '圧力鍋安全シミュレーター', desc: '蒸気圧と火傷リスクを検証。' },
          { slug: 'instant-pot-pressure-release-checker', name: '圧抜き・水位チェッカー', desc: '安全目盛りと減圧手順を確認。' }
        ]
      },
      g3: {
        slug: 'bamboo-melamine-bowl-rasff-2026-2152-eu-ppwr-pfas-guide',
        title: '竹メラミンボウル（RASFF #2026.2152）とEU PPWR PFAS包装規制（2025/40）解説',
        excerpt: 'スイス発のEU RASFF #2026.2152（2026年3月）竹ボウル・メラミン溶出通知と、2026年8月12日適用の規則 (EU) 2025/40 PFAS上限を解説。',
        intro: '2026年、欧州では竹ボウルからのメラミン溶出通知（RASFF #2026.2152）と、8月12日施行の食品包装PFAS規制（PPWR / 規則 (EU) 2025/40）が大きな転機となりました。',
        sections: [
          { title: '1. EU RASFF #2026.2152 通知内容', type: 'warning', boxText: '2026年3月13日スイス通報：竹ボウルからのメラミン溶出（潜在的に重大）。', content: '「エコ」とうたう竹繊維ボウルの多くは、実際にはメラミン-ホルムアルデヒド樹脂で固めた合成複合材です。' },
          { title: '2. 規則 (EU) 10/2011 違反の理由', type: 'science', boxText: '竹粉末はEU未承認添加物。高温・酸性条件で溶出が加速します。', content: '70°C超の汁物や酸味のある食品は界面劣化を早め、メラミン (SML 2.5 mg/kg) とホルムアルデヒド (SML 15 mg/kg) を溶出させます。' },
          { title: '3. EU PPWR (2025/40) PFAS 3基準', type: 'warning', boxText: '2026年8月12日適用：単体 ≥25 ppb、合計 ≥250 ppb、総PFAS（ポリマー含）≥50 ppm。', content: '第5条(5)は既存在庫の猶予なしに適用され、耐油紙・ピザ箱・モールド容器は3基準すべてを下回る必要があります。' },
          { title: '4. 総フッ素検査とEU適合宣言 (DoC)', type: 'science', boxText: '総フッ素 ≥50 mg/kg の場合は LC-MS/MS や熱分解 GC/MS で確認。', content: '事業者は技術文書とEU適合宣言書 (DoC) を整備・保管する必要があります。' },
          { title: '5. 既存食器・テイクアウトの扱い', type: 'action', boxText: '竹メラミン製食器の電子レンジ加熱や熱いスープ・酸味食品への使用は厳禁。', content: '傷や剥がれのある複合ボウルは廃棄し、油分の多いテイクアウト食品は再加熱前にガラスや陶磁器の皿へ移しましょう。' },
          { title: '6. 樹脂・PFASフリーの安全な代替材', type: 'action', boxText: '日常・子ども用は304/316Lステンレス、ホウケイ酸ガラス、強化オパールガラスへ。', content: '食洗機高温殺菌に対応でき、メラミン・ホルムアルデヒド・PFAS移行リスクを避けられます。' }
        ],
        conclusion: '「竹」「エコ繊維」の表示だけでは安全性は保証されません。熱い食品の器はステンレスやガラスへの切り替えが確実です。',
        faqs: [
          { question: 'RASFF #2026.2152 の内容は？', answer: '2026年3月13日にスイスが市場検査で竹ボウルからの潜在的に重大なメラミン溶出を通報しました。' },
          { question: 'なぜ竹メラミンボウルはEUで制限されますか？', answer: '竹粉末は (EU) 10/2011 の未承認添加物であり、熱と酸でメラミン・ホルムアルデヒド溶出を促すためです。' },
          { question: 'PPWRのPFAS規制はいつ適用されましたか？', answer: '2026年8月12日に規則 (EU) 2025/40 第5条(5)として猶予なしで適用開始されました。' },
          { question: 'PFASの3つの上限値は？', answer: '単体25 ppb、標的合計250 ppb、ポリマーを含む総PFAS 50 ppmです。' },
          { question: '竹繊維ボウルは電子レンジで使えますか？', answer: 'いいえ。加熱により樹脂が劣化し溶出が増加します。' }
        ],
        tools: [
          { slug: 'dishwasher-melamine-leaching-simulator', name: '食洗機メラミン溶出シミュレーター', desc: '熱・アルカリ劣化リスクを診断。' },
          { slug: 'melamine-tableware-formaldehyde-modeler', name: 'ホルムアルデヒド溶出モデラー', desc: '熱酸食品での移行評価。' },
          { slug: 'product-recalls-scanner', name: '製品リコールスキャナー', desc: 'CPSC・FDA・RASFFを追跡。' }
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
    console.log(`ℹ️ ${file}: already at ${arr.length} guides (Wave 132 present)`);
    continue;
  }
  arr.push(...additions);
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${file}: added ${additions.length} guides (total: ${arr.length})`);
}
