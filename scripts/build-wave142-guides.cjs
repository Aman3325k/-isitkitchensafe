#!/usr/bin/env node
/**
 * Wave 142: Publish 3 authoritative safety guides across 5 languages (212 -> 215 / 1,075 localized articles)
 * 1. commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide
 * 2. eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide
 * 3. eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide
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
        slug: 'commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide',
        title: 'Commercial Cold Gaseous Ozone Safety Guide: FDA 21 CFR 173.368, OSHA, NIOSH & ACGIH',
        excerpt: 'Verified engineering and regulatory guide for continuous cold gaseous ozone (O₃) conveyor tunnels covering FDA 21 CFR § 173.368 (cGMP), OSHA 0.10 ppm TWA, NIOSH (0.10 ppm C / 5 ppm IDLH), ACGIH workload TLVs, >80% RH activation kinetics, Hopcalite MnO₂-CuO destruction, and ozone-resistant belts.',
        intro: 'Continuous cold gaseous ozone (O₃, CAS 10028-15-6) enables non-thermal surface sanitization on food-contact conveyors and dry packaging lines—but requires strict humidity activation, negative-pressure containment, and catalytic off-gas destruction to protect workers and food quality.',
        sections: [
          { title: '1. FDA 21 CFR § 173.368 Food-Contact Status (cGMP)', type: 'regulation', boxText: 'Secondary direct food additive (antimicrobial agent) · Gaseous or aqueous · FCC specs · No fixed single ppm cap.', content: 'Under U.S. FDA 21 CFR § 173.368, ozone may be used as an antimicrobial agent in the treatment, storage, and processing of foods—including meat and poultry—when it meets Food Chemicals Codex (FCC) specifications and is applied in accordance with current Good Manufacturing Practice (cGMP).' },
          { title: '2. OSHA, NIOSH & ACGIH Exposure Limits (Exact Distinctions)', type: 'regulation', boxText: 'OSHA PEL: 0.10 ppm 8-hr TWA · NIOSH REL: 0.10 ppm ceiling / IDLH: 5 ppm · ACGIH: 0.05 heavy / 0.08 mod / 0.10 light ppm (A4).', content: 'Worker breathing zones are regulated under OSHA 29 CFR § 1910.1000 Table Z-1 at 0.10 ppm (0.2 mg/m³) 8-hr TWA. NIOSH enforces a 0.10 ppm ceiling and 5 ppm IDLH. ACGIH scales TLVs by physical exertion—0.05 ppm (heavy), 0.08 ppm (moderate), 0.10 ppm (light), and up to 0.20 ppm for ≤2-hour short-term exposures—and classifies ozone as A4 (not classifiable as a human carcinogen).' },
          { title: '3. Relative Humidity (>80% RH) & Spore Resistance Limits', type: 'science', boxText: '<50% RH: minimal endospore kill · >80% RH: coat swelling & •OH radical cascade · Watch for fungal lag/recovery.', content: 'Peer-reviewed studies show dry Bacillus cereus endospores and melanized Aspergillus niger conidia resist dry gaseous ozone at ≤50% RH. Above 80% RH, capillary moisture hydrates spore coats and accelerates hydroxyl radical formation. Short, under-dosed cycles may induce temporary fungal dormancy rather than true kill—always verify with biological indicators.' },
          { title: '4. Hopcalite (MnO₂-CuO) Catalytic Off-Gas Destruction', type: 'data', boxText: '70% MnO₂ / 30% CuO honeycomb · 60°C–70°C bed heater · ≤25,000 h⁻¹ space velocity · 2 O₃ → 3 O₂.', content: 'Because in-tunnel concentrations (50–250 ppm) exceed the NIOSH 5 ppm IDLH by 10×–50×, exhaust air must pass through heated Hopcalite catalytic beds or high-temperature thermal oxidizers (>350°C). Preheating prevents moisture poisoning, sustaining >99.98% conversion efficiency. Granular carbon beds risk humidity saturation and exothermic hot spots.' },
          { title: '5. Negative-Pressure Containment & Emergency Interlocks', type: 'warning', boxText: 'Tunnel ΔP < −25 Pa · Entry/exit air curtains · Electrochemical O₃ sensors interlocked at 0.10 ppm.', content: 'Enclose ozone zones under continuous negative differential pressure relative to the plant floor, pair openings with high-velocity air knives, and wire calibrated electrochemical ozone monitors directly into generator shutoff relays. Never bypass cracked dielectric quartz tubes or leaking cabinet seals.' },
          { title: '6. Ozone-Resistant Belting & Polymer Compatibility', type: 'action', boxText: 'Approved: 316L stainless, PTFE, PVDF, virgin polypropylene · Avoid: natural rubber & neoprene elastomers.', content: 'High-concentration ozone rapidly cleaves unsaturated elastomer chains (ozonolysis), cracking neoprene and natural rubber belts into rough fissures that trap biofilms and shed particulate into food streams. Upgrade gaskets and conveyor surfaces to PTFE, PVDF, virgin PP, or 316L stainless steel.' }
        ],
        conclusion: 'Safe gaseous ozone sanitation pairs FDA 21 CFR § 173.368 cGMP application with validated >80% RH CT protocols, heated Hopcalite destruction, negative-pressure interlocks below OSHA/NIOSH/ACGIH limits, and ozone-resistant materials.',
        faqs: [
          { question: 'Does FDA 21 CFR § 173.368 set a hard ppm ceiling for gaseous ozone on food?', answer: 'No single fixed ppm cap is listed; ozone must meet Food Chemicals Codex (FCC) specifications and be applied at levels consistent with cGMP as an antimicrobial agent.' },
          { question: 'What is the NIOSH IDLH limit for ozone?', answer: '5 ppm—meaning typical 50–250 ppm industrial tunnels are well above immediately dangerous levels and must never operate without airtight negative-pressure containment.' },
          { question: 'Why do ACGIH TLVs differ from the OSHA PEL?', answer: 'OSHA sets a single 0.10 ppm 8-hr TWA PEL, whereas ACGIH lowers the limit for higher breathing rates during exertion: 0.05 ppm (heavy), 0.08 ppm (moderate), and 0.10 ppm (light work).' },
          { question: 'Can dry gaseous ozone below 50% RH reliably kill bacterial endospores?', answer: 'No. Dehydrated spore coats strongly block dry ozone; humidity >80% RH is typically required for hydration and radical penetration, and real lines still require biological validation.' },
          { question: 'Why is Hopcalite preferred over damp activated carbon for ozone exhaust?', answer: 'Heated MnO₂-CuO Hopcalite catalytically converts 2 O₃ → 3 O₂ without exothermic carbon runaway or humidity breakthrough fires.' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Cold Gaseous Ozone Modeler', desc: 'Simulate CT, >80% RH & OSHA/NIOSH limits.' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Cold Plasma In-Package Modeler', desc: 'Compare ACP/DBD O₃ & NO₂ controls.' },
          { slug: 'commercial-ventless-hood-esp-modeler', name: 'Ventless Hood ESP & Ozone Modeler', desc: 'Audit commercial exhaust ozone limits.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide',
        title: 'EU RASFF #2026.7759 Silicone Loaf Pan VOC Alert: BfR Recommendation XV (0.5%) Guide',
        excerpt: 'Official breakdown of EU RASFF Notification #2026.7759 (Sep 2, 2026, Slovakia; China origin via Poland) flagging volatile organic constituents (VOCs) migrating from a silicone loaf pan, grounded in BfR Recommendation XV (≤0.5% w/w), CoE ResAP(2004)5, and Reg. (EC) 1935/2004.',
        intro: 'On September 2, 2026, Slovakia submitted EU RASFF Notification #2026.7759 after official market controls detected migration of volatile organic constituents (VOCs) from a silicone loaf pan manufactured in China and distributed via Poland.',
        sections: [
          { title: '1. Exact EU RASFF #2026.7759 Notification Details', type: 'regulation', boxText: 'Ref: 2026.7759 · Date: Sep 2, 2026 · Notifier: Slovakia · Origin: China (via Poland) · Type: Info for follow-up (not serious).', content: 'The alert falls under the Food Contact Material category for a silicone loaf pan flagged during official market surveillance. It was logged as an information notification for follow-up rather than an emergency serious-risk recall, highlighting compliance failures in post-curing and volatile residue control.' },
          { title: '2. Why Volatile Organic Constituents Migrate From Silicone', type: 'science', boxText: 'Incomplete post-cure leaves cyclic siloxanes & peroxide residues that volatilize during baking.', content: 'Food-grade silicone bakeware relies on high-temperature post-curing (tempering) after molding to drive off unreacted monomers, low-molecular-weight siloxanes, and catalyst byproducts. Skipping or shortening that baking step leaves VOCs inside the mold wall that can transfer into warm batters or kitchen air.' },
          { title: '3. BfR Recommendation XV & the 0.5% VOC Benchmark', type: 'regulation', boxText: 'BfR Rec. XV: ≤ 0.5% (w/w) volatile organic matter (e.g., 4 h @ 200°C weight-loss test).', content: 'Although Germany’s BfR Recommendation XV ("Silicones") is a national guideline under LFGB, European test labs widely apply it as the benchmark supporting Article 3 of Regulation (EC) No 1935/2004. Finished food-contact silicone articles must not exceed 0.5% (w/w) volatile organic components under standardized thermal testing.' },
          { title: '4. Council of Europe Resolution ResAP(2004)5 Role', type: 'data', boxText: 'Harmonized technical guidance across EU states in the absence of a standalone EU silicone directive.', content: 'Because the EU still lacks a single harmonized regulation specifically for silicones (unlike Regulation (EU) 10/2011 for plastics), Member States pair Article 3 of Reg. (EC) 1935/2004 with CoE Resolution ResAP(2004)5 purity lists and national rules like BfR XV.' },
          { title: '5. Home Kitchen Checks & Limitations of the "Pinch Test"', type: 'warning', boxText: 'Discard pans with persistent chemical odor or oily film · Pinch-white test is ONLY a rough clue, not lab proof.', content: 'Consumers often hear about twisting silicone to look for white creases. While severe white streaking can suggest added inorganic fillers, passing the pinch test does NOT prove VOC compliance below 0.5% w/w. Look for documented LFGB / BfR XV or FDA 21 CFR 177.2600 platinum-cured specifications, and avoid generic unbranded molds that smell sharp when heated.' },
          { title: '6. Safe Baking Practices & Inert Alternatives', type: 'action', boxText: 'Stay within rated temperature (typically ≤220°C–230°C) · Zero broiler contact · Alternatives: borosilicate glass / 304 steel.', content: 'Wash new silicone pans in warm soapy water, avoid high-fat prolonged bakes at extreme temperatures, and never place silicone under an oven broiler. For acidic loaves or high-heat browning, uncoated heavy-gauge stainless steel, aluminized steel, or Type 3.3 borosilicate glass loaf pans offer zero siloxane volatility.' }
        ],
        conclusion: 'EU RASFF #2026.7759 underscores why proper post-curing matters in silicone bakeware. Prefer verified platinum-cured molds meeting BfR XV (≤0.5% VOC), retire smelly or oily silicone pans, and switch to glass or steel for high-heat baking.',
        faqs: [
          { question: 'What is EU RASFF notification #2026.7759?', answer: 'A September 2, 2026 information notification for follow-up submitted by Slovakia concerning migration of volatile organic constituents (VOCs) from a silicone loaf pan originating in China and distributed via Poland.' },
          { question: 'Was #2026.7759 classified as a serious emergency recall?', answer: 'No. In the public RASFF record it was classified as an information notification for follow-up ("not serious"), flagging non-compliance during official market controls.' },
          { question: 'What is the BfR Recommendation XV limit for VOCs in silicone?', answer: 'Finished food-contact silicone must release no more than 0.5% (w/w) volatile organic components under standardized thermal testing (such as 4 hours at 200°C).' },
          { question: 'Does passing the silicone pinch test prove a pan is VOC-safe?', answer: 'No. The pinch test can only hint at excess fillers; only accredited laboratory testing verifies ≤0.5% volatile matter and compliance with Reg. (EC) 1935/2004.' },
          { question: 'What are the lowest-migration alternatives to a silicone loaf pan?', answer: 'ISO 3585 Type 3.3 borosilicate glass, bare anodized or aluminized baking steel, and food-grade 304 stainless steel pans.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Track EU RASFF, FDA & CPSC alerts.' },
          { slug: 'silicone-bakeware-oligomer-analyzer', name: 'Silicone Bakeware Oligomer Analyzer', desc: 'Estimate heat-driven siloxane migration.' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'Silicone Spatula Leaching Modeler', desc: 'Check curing grade & oil contact limits.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide',
        title: 'EU RASFF #2026.8008 Canned Bamboo Shoots BPA Alert: Reg. (EU) 2024/3190 Guide',
        excerpt: 'Official breakdown of EU RASFF Notification #2026.8008 (Sep 10, 2026, Germany; China origin via the Netherlands) on BPA migration in canned bamboo shoots, explaining Commission Regulation (EU) 2024/3190 transition deadlines (Jul 20, 2026 & Jan 20, 2028) and practical swaps.',
        intro: 'On September 10, 2026, Germany logged EU RASFF Notification #2026.8008 concerning bisphenol A (BPA) migration from canned bamboo shoots (strips/slices) originating in China and distributed via the Netherlands, spotlighting strict EU enforcement under Regulation (EU) 2024/3190.',
        sections: [
          { title: '1. Exact EU RASFF #2026.8008 Alert Facts', type: 'regulation', boxText: 'Ref: 2026.8008 · Date: Sep 10, 2026 · Notifier: Germany · Origin: China (via Netherlands) · Status: Follow-up (potential risk).', content: 'The notification flags BPA migration detected in tins/cans containing bamboo shoots in strips or slices. It was classified as an information notification for follow-up indicating potential risk under EU food-contact compliance surveillance.' },
          { title: '2. Regulation (EU) 2024/3190 Entry & Core Prohibition', type: 'regulation', boxText: 'In force: Jan 20, 2025 · Replaces Reg. (EU) 2018/213 · Bans intentional BPA in coatings, varnishes & plastics.', content: 'Commission Regulation (EU) 2024/3190 prohibits the intentional use of BPA and other hazardous bisphenols in food-contact varnishes, coatings, plastics, adhesives, and printing inks placed on the EU market—moving far beyond the prior specific migration limit approach.' },
          { title: '3. Key Transition Deadlines (Jul 20, 2026 vs. Jan 20, 2028)', type: 'data', boxText: 'Jul 20, 2026: main 18-mo deadline ended · Jan 20, 2028: extended window for select fruit/veg/fishery metal cans.', content: 'While the main 18-month transition for general single-use and repeat-use food-contact articles ended July 20, 2026, certain technically demanding single-use metal packaging—including cans preserving specific fruits, vegetables, and fishery products (and external-only varnishes)—received transitions through January 20, 2028. Empty compliant cans may be filled up to 12 months past placement deadlines, and lawfully stocked products face no forced recall.' },
          { title: '4. Why BPA Migrates From Can Liners Into Brined Shoots', type: 'science', boxText: 'Epoxy resins release residual BPA under heat sterilization (retort) & salty/slightly acidic brines.', content: 'Metal food cans historically use bisphenol-A-based epoxy varnishes to prevent metallic corrosion. Thermal retort processing, long ambient storage, dents along the seam, and brined vegetable matrices accelerate hydrolysis and diffusion of trace monomers into both liquid brine and solid tissue.' },
          { title: '5. Practical Pantry Checks & Risk-Reduction Steps', type: 'warning', boxText: 'Never heat food inside metal cans · Discard severely dented/swollen tins · Drain & rinse brined bamboo shoots.', content: 'Store unopened cans in cool dry cabinets (heat speeds liner migration), discard any bulging, leaking, or deeply dented tins, and drain plus rinse canned bamboo shoots in cool running water before stir-frying. Transfer leftovers straight into glass or ceramic containers.' },
          { title: '6. BPA-Free Packaging & Fresh Upgrades', type: 'action', boxText: 'Best swaps: fresh shoots, vacuum-packed chilled pouches, or glass jars with non-BPA twist lids.', content: 'When shopping for bamboo shoots and pantry vegetables, glass jars remove internal epoxy contact with food liquid, while verified "non-BPA / polyester / acrylic-lined" cans and fresh seasonal produce further cut dietary exposure—just note that some "BPA-free" liners substitute structurally similar bisphenols unless verified bisphenol-free.' }
        ],
        conclusion: 'RASFF #2026.8008 shows EU authorities actively screening canned imports during the Regulation (EU) 2024/3190 phase-out. Draining/rinsing brined shoots, avoiding dented or heated tins, and favoring glass jars cut exposure immediately.',
        faqs: [
          { question: 'What is EU RASFF notification #2026.8008?', answer: 'A September 10, 2026 Germany notification for follow-up ("potential risk") reporting BPA migration from canned bamboo shoots (strips/slices) originating in China and distributed via the Netherlands.' },
          { question: 'When did Regulation (EU) 2024/3190 enter into force?', answer: 'It entered into force on January 20, 2025, replacing Regulation (EU) 2018/213.' },
          { question: 'Are all BPA-lined vegetable cans already illegal to sell in the EU after July 20, 2026?', answer: 'No. General items ended their 18-month transition on July 20, 2026, while certain fruit, vegetable, and fishery metal cans have transitions until January 20, 2028, and lawfully stocked products may sell through.' },
          { question: 'Does rinsing canned bamboo shoots help reduce exposure?', answer: 'Yes. Discarding canning brine and rinsing shoots under cool water reduces free surface liquid where water-soluble migrant residues accumulate.' },
          { question: 'What is the safest packaging swap for canned bamboo shoots?', answer: 'Fresh shoots, chilled vacuum pouches, or glass jars with verified bisphenol-free lids.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Product Recalls Scanner', desc: 'Monitor live EU RASFF & FDA alerts.' },
          { slug: 'canned-food-bpa-leaching-modeler', name: 'Canned Food BPA Leaching Modeler', desc: 'Compare liners, pH, denting & storage heat.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Kitchen Plastic Leaching Checker', desc: 'Choose bisphenol-free food containers.' }
        ]
      }
    },
    es: {
      readTime: '6 min de lectura',
      g1: {
        slug: 'commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide',
        title: 'Seguridad de Ozono Gaseoso Frío: FDA 21 CFR 173.368, OSHA, NIOSH y ACGIH',
        excerpt: 'Guía verificada para túneles continuos de ozono gaseoso (O₃): FDA 21 CFR § 173.368 (cGMP), OSHA 0,10 ppm TWA, NIOSH (0,10 ppm techo / 5 ppm IDLH), TLV ACGIH por esfuerzo, cinética >80% HR, Hopcalita MnO₂-CuO y bandas resistentes.',
        intro: 'El ozono gaseoso frío continuo (O₃, CAS 10028-15-6) permite desinfección sin calor en cintas transportadoras, pero exige humedad >80% HR, presión negativa y destrucción catalítica del gas de escape.',
        sections: [
          { title: '1. Estado FDA 21 CFR § 173.368 (cGMP)', type: 'regulation', boxText: 'Aditivo secundario directo antimicrobiano · Gaseoso o acuoso · Especificaciones FCC · Sin tope ppm único.', content: 'FDA 21 CFR § 173.368 autoriza el ozono en el tratamiento, almacenamiento y procesado de alimentos (incluidas carnes y aves) cumpliendo el Food Chemicals Codex y cGMP.' },
          { title: '2. Límites OSHA, NIOSH y ACGIH', type: 'regulation', boxText: 'OSHA PEL: 0,10 ppm TWA · NIOSH REL: 0,10 ppm techo / IDLH 5 ppm · ACGIH: 0,05/0,08/0,10 ppm (A4).', content: 'OSHA 29 CFR § 1910.1000 fija 0,10 ppm (0,2 mg/m³) 8 h TWA. NIOSH fija techo 0,10 ppm e IDLH 5 ppm. ACGIH escala según esfuerzo físico: 0,05 (pesado), 0,08 (moderado), 0,10 (ligero) y 0,20 ppm (≤2 h).' },
          { title: '3. Humedad Relativa (>80% HR) y Límites Esporales', type: 'science', boxText: '<50% HR: baja eficacia · >80% HR: hidratación y radicales •OH · Posible latencia fúngica.', content: 'Las endosporas secas de B. cereus y conidios de A. niger resisten ozono seco (<50% HR). Por encima de 80% HR se hinchan las cubiertas; valide siempre con indicadores biológicos.' },
          { title: '4. Catálisis Hopcalita (MnO₂-CuO)', type: 'data', boxText: '70% MnO₂ / 30% CuO · Calentador 60°C–70°C · ≤25.000 h⁻¹ · 2 O₃ → 3 O₂.', content: 'A 50–250 ppm el túnel supera 10×–50× el IDLH de 5 ppm. Los lechos Hopcalita calentados o oxidadores térmicos (>350°C) aseguran >99,98% de conversión sin riesgo de incendio en carbón húmedo.' },
          { title: '5. Contención Negativa e Interlocks', type: 'warning', boxText: 'ΔP < −25 Pa · Cortinas de aire · Sensores electroquímicos con corte a 0,10 ppm.', content: 'Mantenga el túnel en presión negativa continua con detectores calibrados enclavados al generador y nunca opere tubos de cuarzo agrietados.' },
          { title: '6. Bandas Resistentes a la Ozonólisis', type: 'action', boxText: 'Aprobados: 316L, PTFE, PVDF, PP virgen · Evitar: caucho natural y neopreno.', content: 'El ozono agrieta el neopreno y caucho natural rápidamente formando refugios para biopelículas; emplee polímeros fluorados, PP virgen o acero 316L.' }
        ],
        conclusion: 'Una línea de ozono segura combina FDA 21 CFR § 173.368, humedad >80% HR validada, Hopcalita calentada, presión negativa bajo OSHA/NIOSH/ACGIH y materiales compatibles.',
        faqs: [
          { question: '¿FDA 21 CFR § 173.368 impone un límite fijo en ppm?', answer: 'No; exige cumplir FCC y aplicar ozono conforme a Buenas Prácticas de Manufactura (cGMP).' },
          { question: '¿Cuál es el límite IDLH de NIOSH?', answer: '5 ppm; por ello los túneles de 50–250 ppm requieren sellado y presión negativa estricta.' },
          { question: '¿Por qué difieren ACGIH y OSHA?', answer: 'ACGIH ajusta según carga laboral: 0,05 ppm pesado, 0,08 moderado y 0,10 ligero (OSHA es 0,10 ppm TWA).' },
          { question: '¿El ozono seco <50% HR elimina esporas?', answer: 'No de forma fiable; normalmente se requiere >80% HR y validación biológica.' },
          { question: '¿Por qué preferir Hopcalita sobre carbón húmedo?', answer: 'Evita pérdida de capacidad por humedad y puntos calientes exotérmicos.' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Simulador de Ozono Gaseoso', desc: 'Modele CT, >80% HR y límites OSHA/NIOSH.' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Simulador de Plasma Frío', desc: 'Compare O₃ y NO₂ en envase.' },
          { slug: 'commercial-ventless-hood-esp-modeler', name: 'Campana Sin Ducto ESP', desc: 'Revise ozono en sistemas ESP.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide',
        title: 'Alerta EU RASFF #2026.7759: Molde de Silicona y COV (BfR XV 0,5%)',
        excerpt: 'Análisis oficial de RASFF #2026.7759 (2 sep 2026, Eslovaquia; origen China vía Polonia) sobre migración de COV en moldes de silicona bajo BfR Rec. XV (≤0,5%), ResAP(2004)5 y Reg. (CE) 1935/2004.',
        intro: 'El 2 de septiembre de 2026, Eslovaquia notificó RASFF #2026.7759 tras detectar migración de compuestos orgánicos volátiles (COV) en un molde de silicona para pan fabricado en China y distribuido vía Polonia.',
        sections: [
          { title: '1. Datos Exactos de RASFF #2026.7759', type: 'regulation', boxText: 'Ref: 2026.7759 · 2 sep 2026 · Eslovaquia · Origen China (vía Polonia) · Seguimiento (no grave).', content: 'Registrada como notificación informativa de seguimiento en control oficial de mercado, señala un fallo en la eliminación de volátiles residuales en silicona alimentaria.' },
          { title: '2. Por Qué Migran los COV de la Silicona', type: 'science', boxText: 'Poscurado insuficiente deja siloxanos cíclicos y residuos de catalizador.', content: 'Sin el horneado de poscurado adecuado tras el moldeo, los compuestos volátiles de bajo peso molecular permanecen en la pared del molde y migran al alimento caliente.' },
          { title: '3. Recomendación BfR XV (Límite 0,5%)', type: 'regulation', boxText: 'BfR Rec. XV: ≤ 0,5% (p/p) materia orgánica volátil (4 h a 200°C).', content: 'Los laboratorios europeos utilizan el límite de 0,5% de BfR XV para respaldar el Artículo 3 del Reglamento (CE) n.º 1935/2004.' },
          { title: '4. Resolución ResAP(2004)5 del Consejo de Europa', type: 'data', boxText: 'Marco técnico armonizado ante la ausencia de un reglamento UE exclusivo para siliconas.', content: 'A falta de norma UE específica como la 10/2011 para plásticos, los Estados miembros aplican Art. 3 de 1935/2004 junto con ResAP(2004)5 y guías nacionales.' },
          { title: '5. Límites de la Prueba del Pellizco', type: 'warning', boxText: 'No demuestra COV ≤0,5% · Deseche moldes con olor químico o película grasa.', content: 'Estirar la silicona solo orienta sobre rellenos blancos; solo el análisis de laboratorio verifica la conformidad de volátiles.' },
          { title: '6. Alternativas Inertes y Uso Seguro', type: 'action', boxText: 'Respete ≤220°C–230°C · Sin grill · Alternativas: vidrio borosilicato o acero 304.', content: 'Prefiera silicona curada al platino documentada o moldes de vidrio borosilicato Tipo 3.3 y acero inoxidable.' }
        ],
        conclusion: 'RASFF #2026.7759 recuerda la importancia del poscurado en silicona de horneado. Elija marcas verificadas bajo BfR XV (≤0,5%) o cambie a vidrio/acero.',
        faqs: [
          { question: '¿Qué es RASFF #2026.7759?', answer: 'Una notificación informativa del 2 sep 2026 de Eslovaquia sobre COV en un molde de silicona (China vía Polonia).' },
          { question: '¿Fue una retirada grave de emergencia?', answer: 'No; fue clasificada como información para seguimiento ("no grave").' },
          { question: '¿Cuál es el límite COV en BfR XV?', answer: '≤0,5% en peso tras ensayo térmico estandarizado (p. ej. 4 h a 200°C).' },
          { question: '¿La prueba del pellizco certifica ausencia de COV?', answer: 'No; solo sugiere rellenos excesivos y no sustituye ensayos de laboratorio.' },
          { question: '¿Qué alternativa evita migración de siloxanos?', answer: 'Vidrio borosilicato 3.3, acero aluminizado o acero inoxidable 304.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Alertas EU RASFF, FDA y CPSC.' },
          { slug: 'silicone-bakeware-oligomer-analyzer', name: 'Analizador de Silicona', desc: 'Estime migración térmica de oligómeros.' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'Simulador de Espátulas', desc: 'Evalúe grado de curado y aceites.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide',
        title: 'Alerta EU RASFF #2026.8008: Brotes de Bambú en Lata y BPA (UE 2024/3190)',
        excerpt: 'Guía sobre RASFF #2026.8008 (10 sep 2026, Alemania; origen China vía Países Bajos) por migración de BPA en latas de brotes de bambú, plazos del Reglamento (UE) 2024/3190 (jul 2026 y ene 2028) y alternativas seguras.',
        intro: 'El 10 de septiembre de 2026, Alemania notificó RASFF #2026.8008 por migración de bisfenol A (BPA) en latas de brotes de bambú originarias de China y distribuidas vía Países Bajos.',
        sections: [
          { title: '1. Datos Exactos de RASFF #2026.8008', type: 'regulation', boxText: 'Ref: 2026.8008 · 10 sep 2026 · Alemania · China (vía Países Bajos) · Riesgo potencial.', content: 'Clasificada como notificación informativa de seguimiento tras detectar migración de BPA desde envases metálicos de brotes de bambú.' },
          { title: '2. Prohibición del Reglamento (UE) 2024/3190', type: 'regulation', boxText: 'En vigor: 20 ene 2025 · Sustituye (UE) 2018/213 · Prohíbe BPA intencional.', content: 'El reglamento prohíbe el uso intencional de BPA en barnices, recubrimientos, plásticos, adhesivos y tintas en contacto alimentario.' },
          { title: '3. Plazos: 20 jul 2026 vs. 20 ene 2028', type: 'data', boxText: '20 jul 2026: fin de transición general · 20 ene 2028: latas específicas de frutas, verduras y pesca.', content: 'Las latas vacías conformes pueden llenarse hasta 12 meses después del límite, y las existencias comercializadas legalmente pueden agotarse sin retirada forzosa.' },
          { title: '4. Por Qué Migra el BPA Desde el Barniz Epoxi', type: 'science', boxText: 'La esterilización térmica, abolladuras y salmuera aceleran la liberación.', content: 'Los barnices epoxi clásicos con BPA pueden liberar residuos durante el proceso térmico y el almacenamiento prolongado en salmuera.' },
          { title: '5. Consejos Prácticos en la Despensa', type: 'warning', boxText: 'No caliente latas · Deseche latas abolladas · Escurra y enjuague brotes en agua fría.', content: 'Enjuagar los brotes reduce residuos presentes en el líquido de gobierno; trasvase las sobras a vidrio o cerámica.' },
          { title: '6. Alternativas Libres de BPA', type: 'action', boxText: 'Frascos de vidrio, bolsas refrigeradas o brotes frescos.', content: 'Prefiera tarros de vidrio o envases verificados sin bisfenoles.' }
        ],
        conclusion: 'RASFF #2026.8008 evidencia la vigilancia europea bajo (UE) 2024/3190. Enjuagar la salmuera y elegir frascos de vidrio reduce la exposición de inmediato.',
        faqs: [
          { question: '¿Qué reporta RASFF #2026.8008?', answer: 'Migración de BPA en latas de brotes de bambú de China vía Países Bajos (10 sep 2026, Alemania).' },
          { question: '¿Cuándo entró en vigor (UE) 2024/3190?', answer: 'El 20 de enero de 2025, reemplazando el Reglamento (UE) 2018/213.' },
          { question: '¿Todas las latas vegetales con BPA están prohibidas tras el 20 jul 2026?', answer: 'No; ciertas latas de frutas, verduras y pesca tienen transición hasta el 20 ene 2028.' },
          { question: '¿Ayuda enjuagar los brotes enlatados?', answer: 'Sí, retira el líquido donde pueden concentrarse residuos.' },
          { question: '¿Cuál es el mejor envase alternativo?', answer: 'Brotes frescos, bolsas refrigeradas o frascos de vidrio con tapa sin bisfenoles.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Escáner de Retiros', desc: 'Seguimiento de alertas RASFF y FDA.' },
          { slug: 'canned-food-bpa-leaching-modeler', name: 'Simulador BPA en Latas', desc: 'Compare recubrimientos, pH y calor.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Elija envases sin bisfenoles.' }
        ]
      }
    },
    pt: {
      readTime: '6 min de leitura',
      g1: {
        slug: 'commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide',
        title: 'Segurança de Ozônio Gasoso Frio: FDA 21 CFR 173.368, OSHA, NIOSH e ACGIH',
        excerpt: 'Guia técnico para túneis contínuos de ozônio gasoso (O₃): FDA 21 CFR § 173.368 (cGMP), OSHA 0,10 ppm TWA, NIOSH (0,10 ppm teto / 5 ppm IDLH), ACGIH por esforço, UR >80%, Hopcalite MnO₂-CuO e esteiras compatíveis.',
        intro: 'O ozônio gasoso frio contínuo (O₃, CAS 10028-15-6) sanitiza superfícies sem calor, mas exige umidade >80% UR, pressão negativa e destruição catalítica da exaustão.',
        sections: [
          { title: '1. Status FDA 21 CFR § 173.368 (cGMP)', type: 'regulation', boxText: 'Aditivo secundário direto antimicrobiano · Gasoso ou aquoso · Especificações FCC · Sem teto fixo único.', content: 'Permite ozônio em alimentos (incluindo carnes e aves) segundo especificações FCC e Boas Práticas de Fabricação (cGMP).' },
          { title: '2. Limites OSHA, NIOSH e ACGIH', type: 'regulation', boxText: 'OSHA PEL: 0,10 ppm TWA · NIOSH: 0,10 ppm teto / IDLH 5 ppm · ACGIH: 0,05/0,08/0,10 ppm (A4).', content: 'OSHA 29 CFR § 1910.1000 define 0,10 ppm TWA 8 h. NIOSH define teto 0,10 ppm e IDLH 5 ppm. ACGIH usa 0,05 (pesado), 0,08 (moderado), 0,10 (leve) e 0,20 ppm (≤2 h).' },
          { title: '3. Umidade Relativa (>80% UR) e Esporos', type: 'science', boxText: '<50% UR: baixa letalidade · >80% UR: hidratação e radicais •OH · Risco de latência fúngica.', content: 'Endósporos secos de B. cereus e conídios de A. niger resistem abaixo de 50% UR; valide sempre com indicadores biológicos.' },
          { title: '4. Catálise Hopcalite (MnO₂-CuO)', type: 'data', boxText: '70% MnO₂ / 30% CuO · Aquecimento 60°C–70°C · ≤25.000 h⁻¹ · 2 O₃ → 3 O₂.', content: 'Túneis de 50–250 ppm superam o IDLH de 5 ppm em 10×–50×; leitos Hopcalite aquecidos garantem >99,98% de destruição.' },
          { title: '5. Pressão Negativa e Interlocks', type: 'warning', boxText: 'ΔP < −25 Pa · Cortinas de ar · Sensores eletroquímicos com corte em 0,10 ppm.', content: 'Mantenha contenção negativa e nunca opere geradores com tubos de quartzo fissurados.' },
          { title: '6. Materiais de Esteira Resistentes', type: 'action', boxText: 'Recomendados: inox 316L, PTFE, PVDF, PP virgem · Evitar: borracha natural e neoprene.', content: 'Neoprene sofre ozonólise rápida e forma fendas de biofilme; use polímeros fluorados ou aço inox 316L.' }
        ],
        conclusion: 'Operação segura exige FDA 21 CFR § 173.368, UR >80% validada, Hopcalite aquecido, pressão negativa dentro de OSHA/NIOSH/ACGIH e esteiras resistentes.',
        faqs: [
          { question: 'A FDA 21 CFR § 173.368 fixa limite em ppm?', answer: 'Não; exige conformidade FCC e Boas Práticas de Fabricação (cGMP).' },
          { question: 'Qual é o IDLH do NIOSH para ozônio?', answer: '5 ppm — muito abaixo dos 50–250 ppm internos de túneis industriais.' },
          { question: 'Qual a diferença entre OSHA e ACGIH?', answer: 'ACGIH reduz limites para trabalho pesado (0,05 ppm) e moderado (0,08 ppm), contra 0,10 ppm TWA da OSHA.' },
          { question: 'Ozônio seco abaixo de 50% UR mata esporos?', answer: 'Não com confiabilidade; requer >80% UR e validação biológica.' },
          { question: 'Por que Hopcalite supera carvão úmido?', answer: 'Evita saturação por umidade e superaquecimento exotérmico.' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: 'Simulador de Ozônio Gasoso', desc: 'Modele CT, >80% UR e OSHA/NIOSH.' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: 'Simulador de Plasma Frio', desc: 'Compare O₃ e NO₂ em embalagens.' },
          { slug: 'commercial-ventless-hood-esp-modeler', name: 'Coifa Sem Duto ESP', desc: 'Verifique ozônio em sistemas ESP.' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide',
        title: 'Alerta EU RASFF #2026.7759: Forma de Silicone e COVs (BfR XV 0,5%)',
        excerpt: 'Resumo oficial do RASFF #2026.7759 (2 set 2026, Eslováquia; China via Polônia) sobre COVs em forma de silicone sob BfR XV (≤0,5%), ResAP(2004)5 e Reg. (CE) 1935/2004.',
        intro: 'Em 2 de setembro de 2026, a Eslováquia registrou o alerta RASFF #2026.7759 após detectar migração de compostos orgânicos voláteis (COVs) em uma forma de silicone fabricada na China e distribuída via Polônia.',
        sections: [
          { title: '1. Detalhes de RASFF #2026.7759', type: 'regulation', boxText: 'Ref: 2026.7759 · 2 set 2026 · Eslováquia · China (via Polônia) · Acompanhamento (não grave).', content: 'Notificação informativa para acompanhamento detectada em controle oficial de mercado.' },
          { title: '2. Origem dos COVs no Silicone', type: 'science', boxText: 'Pós-cura incompleta mantém siloxanos cíclicos e resíduos voláteis.', content: 'Sem pós-cura térmica adequada após a moldagem, compostos leves migram para alimentos quentes.' },
          { title: '3. Limite de 0,5% da BfR XV', type: 'regulation', boxText: 'BfR Rec. XV: ≤ 0,5% (m/m) voláteis (4 h a 200°C).', content: 'Referência amplamente aplicada na Europa para apoiar o Artigo 3 do Reg. (CE) 1935/2004.' },
          { title: '4. Resolução ResAP(2004)5', type: 'data', boxText: 'Guia técnico europeu na ausência de regulamento UE exclusivo para silicones.', content: 'Complementa o Reg. (CE) 1935/2004 com listas de pureza e boas práticas.' },
          { title: '5. Limitações do Teste de Torção', type: 'warning', boxText: 'Não comprova COVs ≤0,5% · Descarte formas com odor químico.', content: 'O teste de esbranquiçamento aponta apenas cargas em excesso; apenas ensaios laboratoriais validam voláteis.' },
          { title: '6. Alternativas Seguras', type: 'action', boxText: 'Máx. ≤220°C–230°C · Sem grill · Vidro borossilicato ou aço 304.', content: 'Prefira silicone curado a platina certificado ou formas de vidro e aço inox.' }
        ],
        conclusion: 'Escolha formas de silicone com pós-cura certificada (BfR XV ≤0,5%) ou opte por vidro borossilicato e aço inox.',
        faqs: [
          { question: 'O que é RASFF #2026.7759?', answer: 'Alerta de 2 set 2026 da Eslováquia sobre COVs em forma de silicone da China via Polônia.' },
          { question: 'Foi recall emergencial grave?', answer: 'Não; classificado como notificação de acompanhamento ("não grave").' },
          { question: 'Qual o limite BfR XV para COVs?', answer: '≤0,5% em massa após teste térmico padrão.' },
          { question: 'O teste do beliscão prova segurança?', answer: 'Não; não substitui análise laboratorial.' },
          { question: 'Melhores substitutos?', answer: 'Vidro borossilicato 3.3, aço aluminizado ou aço inox 304.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Alertas EU RASFF, FDA e CPSC.' },
          { slug: 'silicone-bakeware-oligomer-analyzer', name: 'Analisador de Silicone', desc: 'Avalie migração térmica de oligômeros.' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'Simulador de Espátulas', desc: 'Confira cura e contato com óleo.' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide',
        title: 'Alerta EU RASFF #2026.8008: Broto de Bambu Enlatado e BPA (UE 2024/3190)',
        excerpt: 'Guia sobre RASFF #2026.8008 (10 set 2026, Alemanha; China via Holanda) por migração de BPA em latas de broto de bambu e prazos do Reg. (UE) 2024/3190 (jul 2026 e jan 2028).',
        intro: 'Em 10 de setembro de 2026, a Alemanha emitiu a notificação RASFF #2026.8008 sobre migração de bisfenol A (BPA) em brotos de bambu enlatados vindos da China via Holanda.',
        sections: [
          { title: '1. Fatos de RASFF #2026.8008', type: 'regulation', boxText: 'Ref: 2026.8008 · 10 set 2026 · Alemanha · China (via Holanda) · Risco potencial.', content: 'Notificação de acompanhamento envolvendo latas de brotos de bambu em tiras ou fatias.' },
          { title: '2. Proibição UE 2024/3190', type: 'regulation', boxText: 'Vigência: 20 jan 2025 · Substitui 2018/213 · Bane BPA intencional.', content: 'Proíbe BPA intencional em vernizes, revestimentos, plásticos, adesivos e tintas em contato alimentar.' },
          { title: '3. Prazos: Jul 2026 vs. Jan 2028', type: 'data', boxText: '20 jul 2026: fim geral · 20 jan 2028: latas específicas de frutas, legumes e pescados.', content: 'Latas vazias conformes podem ser envazadas até 12 meses após o prazo, e estoques legais podem ser vendidos até esgotarem.' },
          { title: '4. Migração do Verniz Epóxi', type: 'science', boxText: 'Retorta térmica, amassados e salmoura aceleram liberação.', content: 'O calor e a salmoura facilitam a difusão de traços de BPA do revestimento metálico.' },
          { title: '5. Cuidados em Casa', type: 'warning', boxText: 'Não aqueça na lata · Descarte latas amassadas · Escorra e enxágue.', content: 'Descartar a salmoura e enxaguar em água fria reduz resíduos superficiais.' },
          { title: '6. Trocas Sem BPA', type: 'action', boxText: 'Potes de vidro, embalagens refrigeradas ou produto fresco.', content: 'Vidro elimina contato direto com verniz epóxi metálico.' }
        ],
        conclusion: 'RASFF #2026.8008 reflete a fiscalização europeia sob (UE) 2024/3190. Enxaguar brotos e preferir vidro reduz a exposição.',
        faqs: [
          { question: 'O que é RASFF #2026.8008?', answer: 'Alerta da Alemanha (10 set 2026) por BPA em latas de broto de bambu (China via Holanda).' },
          { question: 'Quando entrou em vigor (UE) 2024/3190?', answer: 'Em 20 de janeiro de 2025.' },
          { question: 'Todas as latas com BPA acabaram em julho de 2026?', answer: 'Não; latas específicas de frutas, legumes e pescados seguem transição até 20 jan 2028.' },
          { question: 'Enxaguar ajuda?', answer: 'Sim, remove a salmoura onde resíduos solúveis se acumulam.' },
          { question: 'Qual melhor embalagem substituta?', answer: 'Brotos frescos, pacotes refrigerados a vácuo ou potes de vidro.' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'Scanner de Recalls', desc: 'Acompanhe alertas RASFF e FDA.' },
          { slug: 'canned-food-bpa-leaching-modeler', name: 'Simulador BPA em Latas', desc: 'Compare revestimentos e temperatura.' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'Verificador de Plásticos', desc: 'Escolha potes livres de bisfenóis.' }
        ]
      }
    },
    'zh-cn': {
      readTime: '6 分钟阅读',
      g1: {
        slug: 'commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide',
        title: '气态臭氧输送带安全指南：FDA 21 CFR 173.368、OSHA、NIOSH 与 ACGIH',
        excerpt: '涵盖 FDA 21 CFR § 173.368（cGMP）、OSHA 0.10 ppm TWA、NIOSH（0.10 ppm 上限 / 5 ppm IDLH）、ACGIH 工作强度 TLV、>80% RH 动力学、霍普卡莱特催化与耐臭氧输送带。',
        intro: '商业连续式低温气态臭氧（O₃，CAS 10028-15-6）可实现非热表面杀菌，但必须搭配 >80% RH 湿度活化、微负压密闭与尾气催化分解以保障食品与工人安全。',
        sections: [
          { title: '1. FDA 21 CFR § 173.368 食品接触许可 (cGMP)', type: 'regulation', boxText: '二级直接食品添加剂（抗菌剂） · 气态或水溶态 · FCC 规格 · 无单一固定 ppm 上限。', content: '允许在符合食品化学品法典（FCC）及 cGMP 条件下将臭氧用于食品（含肉禽）处理、储存与加工。' },
          { title: '2. OSHA、NIOSH 与 ACGIH 限值差异', type: 'regulation', boxText: 'OSHA PEL：0.10 ppm TWA · NIOSH：上限 0.10 ppm / IDLH 5 ppm · ACGIH：0.05/0.08/0.10 ppm (A4)。', content: 'OSHA 29 CFR § 1910.1000 规定 8 小时 TWA 为 0.10 ppm（0.2 mg/m³）；NIOSH 上限 0.10 ppm、IDLH 5 ppm；ACGIH 按工作负荷设 0.05/0.08/0.10 ppm（≤2 h 为 0.20 ppm）。' },
          { title: '3. 相对湿度 (>80% RH) 与芽孢抗性', type: 'science', boxText: '<50% RH：几乎无效 · >80% RH：水化溶胀与 •OH 级联 · 需防真菌复苏。', content: '干燥蜡样芽孢杆菌与黑曲霉分生孢子耐受干态臭氧，实际产线必须通过生物指示剂验证杀灭率。' },
          { title: '4. 霍普卡莱特 (MnO₂-CuO) 尾气分解', type: 'data', boxText: '70% MnO₂ / 30% CuO · 60°C–70°C 预热 · ≤25,000 h⁻¹ · 2 O₃ → 3 O₂。', content: '隧道内 50–250 ppm 高出 5 ppm IDLH 限值 10–50 倍；加热型霍普卡莱特催化床可稳定维持 >99.98% 转换率，避免活性炭湿中毒及放热失控。' },
          { title: '5. 微负压与联锁停机', type: 'warning', boxText: 'ΔP < −25 Pa · 高速风幕 · 0.10 ppm 电化学传感器联锁停机。', content: '确保负压运行并定期校准探头，严禁带裂纹石英管继续运行。' },
          { title: '6. 耐臭氧输送带材质', type: 'action', boxText: '推荐：316L 不锈钢、PTFE、PVDF、原生 PP · 禁用：天然橡胶与氯丁橡胶。', content: '避免橡胶臭氧老化开裂隐藏生物膜并脱落碎屑。' }
        ],
        conclusion: '将 FDA 21 CFR § 173.368 cGMP、验证后的 >80% RH 工艺、加热型霍普卡莱特分解、负压联锁及耐臭氧材质结合，方能兼顾杀菌与职业安全。',
        faqs: [
          { question: 'FDA 21 CFR § 173.368 是否规定固定 ppm 上限？', answer: '没有单一固定上限，须符合 FCC 与 cGMP。' },
          { question: 'NIOSH 对臭氧的 IDLH 是多少？', answer: '5 ppm，因此隧道必须严格微负压密封。' },
          { question: 'ACGIH 与 OSHA 有何不同？', answer: 'ACGIH 按劳动强度分级（重 0.05、中 0.08、轻 0.10 ppm）。' },
          { question: '低于 50% RH 能否可靠杀灭芽孢？', answer: '不能，需 >80% RH 并做生物验证。' },
          { question: '为何优先选霍普卡莱特而非潮湿活性炭？', answer: '避免水汽失效与放热起火风险。' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: '气态臭氧输送带模拟器', desc: '模拟 CT、>80% RH 与 OSHA/NIOSH 限值。' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: '低温等离子包装内模拟器', desc: '对比 O₃ 与 NO₂ 控制指标。' },
          { slug: 'commercial-ventless-hood-esp-modeler', name: '无烟道 ESP 净化罩模拟器', desc: '核查商用排风臭氧限值。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide',
        title: '欧盟 RASFF #2026.7759 硅胶吐司模 VOC 警报与 BfR XV (0.5%) 指南',
        excerpt: '解析 2026 年 9 月 2 日斯洛伐克通报（中国产、经波兰分销）硅胶烤模挥发性有机物迁移警报，结合 BfR 第 XV 条 (≤0.5%)、ResAP(2004)5 与 (EC) 1935/2004。',
        intro: '2026 年 9 月 2 日，斯洛伐克在官方市场抽检中发现一款中国产（经波兰分销）硅胶吐司模存在挥发性有机物（VOC）迁移并提交 RASFF #2026.7759 通报。',
        sections: [
          { title: '1. 通报核心事实', type: 'regulation', boxText: '编号：2026.7759 · 2026-09-02 · 斯洛伐克 · 中国产（经波兰） · 信息跟进（非严重）。', content: '属食品接触材料官方抽检跟进通报，反映后硫化除杂不足。' },
          { title: '2. 硅胶为何析出 VOC', type: 'science', boxText: '后硫化不足会残留低分子环状硅氧烷及催化残留。', content: '未充分高温二次硫化的模具在烘焙升温时容易向面糊释放挥发性成分。' },
          { title: '3. 德国 BfR 第 XV 条 0.5% 限值', type: 'regulation', boxText: 'BfR XV：挥发性有机物 ≤ 0.5% (w/w)（200°C、4 h 热失重测试）。', content: '欧洲检测机构普遍以该 0.5% 指标支撑 (EC) 1935/2004 第 3 条安全性要求。' },
          { title: '4. 欧洲委员会 ResAP(2004)5', type: 'data', boxText: '在欧盟尚无统一硅胶专用法规前的协调技术指引。', content: '各成员国结合第 3 条框架与 ResAP(2004)5 纯度要求进行监管。' },
          { title: '5. “捏折发白法”的局限', type: 'warning', boxText: '无法证明 VOC ≤0.5% · 若有刺鼻异味或油膜应停用。', content: '捏折变白仅提示无机填料过多，唯有实验室热失重测试才能确认挥发物合规。' },
          { title: '6. 安全使用与替代烤模', type: 'action', boxText: '控温 ≤220°C–230°C · 避开顶部炙烤 · 可选高硼硅玻璃或 304 不锈钢。', content: '优先购买具 LFGB / BfR XV 或 FDA 21 CFR 177.2600 证明的铂金硫化模具。' }
        ],
        conclusion: 'RASFF #2026.7759 提醒消费者重视硅胶模具后硫化品质；高温烘烤可优先选用高硼硅玻璃或不锈钢模具。',
        faqs: [
          { question: 'RASFF #2026.7759 通报内容是什么？', answer: '斯洛伐克于 2026 年 9 月 2 日通报中国产经波兰分销硅胶吐司模 VOC 迁移。' },
          { question: '是否属于严重紧急召回？', answer: '否，分类为“非严重”信息跟进通报。' },
          { question: 'BfR XV 的 VOC 上限是多少？', answer: '不超过 0.5%（质量分数）。' },
          { question: '捏折发白测试能否判定 VOC 合格？', answer: '不能，需靠正规实验室检测。' },
          { question: '有哪些更低迁移的替代品？', answer: 'ISO 3585 3.3 高硼硅玻璃、镀铝钢或 304 不锈钢吐司模。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '追踪欧盟 RASFF、FDA 与 CPSC。' },
          { slug: 'silicone-bakeware-oligomer-analyzer', name: '硅胶烤模低聚物分析器', desc: '估算高温硅氧烷迁移。' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: '硅胶铲析出模拟器', desc: '核查硫化等级与油脂接触。' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide',
        title: '欧盟 RASFF #2026.8008 罐装竹笋 BPA 迁移警报与 (EU) 2024/3190 指南',
        excerpt: '解析 2026 年 9 月 10 日德国通报（中国产、经荷兰分销）罐装竹笋双酚 A 迁移警报，梳理 (EU) 2024/3190 过渡期限（2026 年 7 月 20 日 / 2028 年 1 月 20 日）与替代建议。',
        intro: '2026 年 9 月 10 日，德国提交 RASFF #2026.8008 通报，涉及原产中国、经荷兰分销的罐装竹笋（条/片）双酚 A（BPA）迁移问题。',
        sections: [
          { title: '1. RASFF #2026.8008 关键信息', type: 'regulation', boxText: '编号：2026.8008 · 2026-09-10 · 德国 · 中国产（经荷兰） · 潜在风险跟进。', content: '系官方监管发现罐装竹笋金属罐发生 BPA 迁移而发布的信息跟进通报。' },
          { title: '2. (EU) 2024/3190 法规禁令', type: 'regulation', boxText: '2025-01-20 生效 · 取代 (EU) 2018/213 · 禁止故意使用 BPA。', content: '明确禁止在食品接触清漆、涂层、塑料、胶黏剂和油墨中故意使用 BPA。' },
          { title: '3. 过渡期限：2026-07-20 与 2028-01-20', type: 'data', boxText: '2026-07-20：通用 18 个月过渡结束 · 2028-01-20：特定果蔬及水产金属罐延期。', content: '符合期限前合规投放的空罐可延后 12 个月灌装封口，合规存货允许自然售完。' },
          { title: '4. 环氧涂层迁移机制', type: 'science', boxText: '高温杀菌、磕碰凹陷与盐水环境会加速残留单体释出。', content: '传统 BPA 环氧内涂在热处理与长时间浸泡下可能向罐液缓慢析出微量 BPA。' },
          { title: '5. 家庭存储与处理建议', type: 'warning', boxText: '切勿带罐加热 · 丢弃鼓胀/严重凹罐 · 沥干并冷水冲洗。', content: '冲洗罐装竹笋可减少游离浸泡液中的可溶迁移物，剩余食材应换装玻璃容器冷藏。' },
          { title: '6. 更安心的包装选择', type: 'action', boxText: '鲜笋、冷藏真空袋或无双酚盖玻璃罐。', content: '玻璃罐可彻底隔离内壁金属环氧涂层与食品液体。' }
        ],
        conclusion: 'RASFF #2026.8008 体现了 (EU) 2024/3190 实施期间的严格抽检。沥干冲洗、避开凹罐并选用玻璃装能即刻降低暴露。',
        faqs: [
          { question: 'RASFF #2026.8008 涉及什么产品？', answer: '中国产经荷兰分销的罐装竹笋（条/片），2026 年 9 月 10 日由德国通报 BPA 迁移。' },
          { question: '(EU) 2024/3190 何时生效？', answer: '2025 年 1 月 20 日生效，替代 (EU) 2018/213。' },
          { question: '2026 年 7 月 20 日后所有含 BPA 蔬果罐头都停售了吗？', answer: '否，部分果蔬与水产金属罐过渡期延至 2028 年 1 月 20 日，合法库存可继续售完。' },
          { question: '冲洗罐装竹笋有用吗？', answer: '有助于去除含游离迁移物的盐水。' },
          { question: '最推荐的替代包装是什么？', answer: '鲜竹笋、冷藏真空袋或玻璃罐。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: '产品召回扫描器', desc: '监测欧盟 RASFF 与 FDA 警报。' },
          { slug: 'canned-food-bpa-leaching-modeler', name: '罐头 BPA 析出模拟器', desc: '比较内涂、pH 与储热影响。' },
          { slug: 'kitchen-plastic-leaching-checker', name: '塑料迁移核查器', desc: '挑选无双酚食品容器。' }
        ]
      }
    },
    ja: {
      readTime: '6分で読める',
      g1: {
        slug: 'commercial-cold-gaseous-ozone-osha-fda-173-368-safety-guide',
        title: '気体オゾン殺菌安全ガイド：FDA 21 CFR 173.368・OSHA・NIOSH・ACGIH',
        excerpt: '連続式低温気体オゾン（O₃）コンベアの FDA 21 CFR § 173.368（cGMP）、OSHA 0.10 ppm TWA、NIOSH（上限 0.10 ppm / IDLH 5 ppm）、ACGIH 作業別 TLV、>80% RH、ホプカライト分解、耐オゾンベルトを整理。',
        intro: '低温気体オゾン（O₃、CAS 10028-15-6）は非加熱表面殺菌を可能にしますが、80% RH 超の調湿・負圧密閉・排ガス触媒分解が不可欠です。',
        sections: [
          { title: '1. FDA 21 CFR § 173.368（cGMP）', type: 'regulation', boxText: '二次直接食品添加物（抗菌剤） ・ 気体/水性 ・ FCC 規格 ・ 単一固定 ppm 上限なし。', content: 'FCC 規格と cGMP に従い、食肉・家禽を含む食品加工・保管への使用が認められています。' },
          { title: '2. OSHA・NIOSH・ACGIH ばく露限界', type: 'regulation', boxText: 'OSHA PEL：0.10 ppm TWA ・ NIOSH：上限 0.10 ppm / IDLH 5 ppm ・ ACGIH：0.05/0.08/0.10 ppm（A4）。', content: '作業強度により呼吸量が変わるため、ACGIH は重作業 0.05・中 0.08・軽 0.10 ppm（≤2時間 0.20 ppm）と細かく規定します。' },
          { title: '3. 相対湿度（>80% RH）と芽胞耐性', type: 'science', boxText: '<50% RH：ほぼ無効 ・ >80% RH：水和膨潤＆•OH 連鎖 ・ ラグ相と回復に注意。', content: '乾燥したセレウス菌芽胞や黒麹カビ分生子は乾式オゾンに強く、実機では生物指標での検証が必須です。' },
          { title: '4. ホプカライト（MnO₂-CuO）触媒分解', type: 'data', boxText: 'MnO₂ 70% / CuO 30% ・ 60〜70°C 加熱 ・ ≤25,000 h⁻¹ ・ 2 O₃ → 3 O₂。', content: 'トンネル内 50〜250 ppm は IDLH（5 ppm）の 10〜50 倍。加熱触媒床なら湿気被毒や活性炭発熱火災を避け 99.98% 超で分解できます。' },
          { title: '5. 負圧封じ込めとインターロック', type: 'warning', boxText: 'ΔP < −25 Pa ・ エアカーテン ・ 0.10 ppm 停止連動センサー。', content: 'ひび割れた石英管や漏洩シールでの運転は厳禁です。' },
          { title: '6. 耐オゾンベルト材質', type: 'action', boxText: '推奨：316L SUS・PTFE・PVDF・純 PP ・ 不可：天然ゴム・ネオプレン。', content: 'ゴム劣化亀裂はバイオフィルムと異物混入の原因となります。' }
        ],
        conclusion: 'FDA 21 CFR § 173.368 と >80% RH 実機検証、加熱ホプカライト、負圧インターロック、耐オゾン材質を組み合わせましょう。',
        faqs: [
          { question: 'FDA 21 CFR § 173.368 に固定 ppm 上限はありますか？', answer: 'ありません。FCC 規格と cGMP 準拠が求められます。' },
          { question: 'NIOSH の IDLH 値は？', answer: '5 ppm です。' },
          { question: 'ACGIH と OSHA の違いは？', answer: 'ACGIH は重作業 0.05 ppm など作業強度別に制限します。' },
          { question: '50% RH 未満で芽胞を殺滅できますか？', answer: '困難です。80% RH 超と生物指標検証が必要です。' },
          { question: '活性炭よりホプカライトが選ばれる理由は？', answer: '湿気被毒や発熱事故リスクを避けられるためです。' }
        ],
        tools: [
          { slug: 'commercial-continuous-cold-gaseous-ozone-modeler', name: '気体オゾン殺菌モデル', desc: 'CT・>80% RH・OSHA 基準を解析。' },
          { slug: 'commercial-cold-plasma-decontamination-modeler', name: '低温プラズマモデル', desc: '包装内 O₃/NO₂ を比較。' },
          { slug: 'commercial-ventless-hood-esp-modeler', name: 'ダクトレス ESP フード', desc: '商業排気オゾンを確認。' }
        ]
      },
      g2: {
        slug: 'eu-rasff-2026-7759-silicone-loaf-pan-voc-bfr-xv-guide',
        title: 'EU RASFF #2026.7759 シリコン型 VOC 通知と BfR XV (0.5%) ガイド',
        excerpt: '2026年9月2日スロバキア通知（中国製・ポーランド経由）のシリコンローフ型 VOC 移行を、BfR XV（≤0.5%）、ResAP(2004)5、(EC) 1935/2004 と照らして解説。',
        intro: '2026年9月2日、スロバキアは市場検査で中国製（ポーランド経由）シリコンローフ型からの揮発性有機化合物（VOC）移行を確認し、RASFF #2026.7759 を通知しました。',
        sections: [
          { title: '1. RASFF #2026.7759 の概要', type: 'regulation', boxText: '番号：2026.7759 ・ 2026-09-02 ・ スロバキア ・ 中国製（ポーランド経由） ・ フォローアップ。', content: '公式市場検査で記録された非重大のフォローアップ情報通知です。' },
          { title: '2. VOC 移行の原因', type: 'science', boxText: '二次加硫（ポストキュア）不足で環状シロキサン等が残留。', content: '焼成加熱時に未反応成分が生地や空気へ移行する恐れがあります。' },
          { title: '3. BfR 勧告 XV の 0.5% 基準', type: 'regulation', boxText: 'BfR XV：揮発性有機成分 ≤ 0.5%（重量比、200°C・4時間試験）。', content: '(EC) 1935/2004 第3条の安全根拠として欧州試験機関で広く採用されます。' },
          { title: '4. 欧州評議会 ResAP(2004)5', type: 'data', boxText: 'シリコン単独の EU 規則がない中で技術基準を補完。', content: '各加盟国は 1935/2004 と併せて純度管理に活用します。' },
          { title: '5. 「つまみテスト」の限界', type: 'warning', boxText: 'VOC ≤0.5% の証明にはならない ・ 異臭や油膜がある型は廃棄。', content: '白化は充填剤の目安にすぎず、ラボ試験のみが適合性を確認できます。' },
          { title: '6. 安全な代替選択肢', type: 'action', boxText: '耐熱上限内（220〜230°C） ・ グリル不可 ・ ホウケイ酸ガラスや 304 SUS へ。', content: '認証済みプラチナ硬化品やガラス・ステンレス製が安心です。' }
        ],
        conclusion: 'BfR XV 適合（≤0.5% VOC）やホウケイ酸ガラス・304 ステンレス製を選ぶことで揮発成分リスクを低減できます。',
        faqs: [
          { question: 'RASFF #2026.7759 の内容は？', answer: '2026年9月2日スロバキア通知のシリコンローフ型 VOC 移行です。' },
          { question: '重大リコールでしたか？', answer: 'いいえ、非重大のフォローアップ情報通知です。' },
          { question: 'BfR XV の VOC 上限値は？', answer: '重量比 0.5% 以下です。' },
          { question: 'ねじり白化テストは有効？', answer: 'VOC 適合の証明にはなりません。' },
          { question: 'おすすめの代替型は？', answer: 'ISO 3585 ホウケイ酸ガラスや 304 ステンレス型です。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'EU RASFF・FDA・CPSC を確認。' },
          { slug: 'silicone-bakeware-oligomer-analyzer', name: 'シリコン型分析ツール', desc: '加熱時オリゴマー移行を推定。' },
          { slug: 'silicone-spatula-oligomer-leaching-modeler', name: 'シリコンヘラ診断', desc: '硬化等級と油脂接触を確認。' }
        ]
      },
      g3: {
        slug: 'eu-rasff-2026-8008-canned-bamboo-shoots-bpa-eu-2024-3190-guide',
        title: 'EU RASFF #2026.8008 タケノコ缶 BPA 移行通知と (EU) 2024/3190 ガイド',
        excerpt: '2026年9月10日ドイツ通知（中国製・オランダ経由）のタケノコ缶 BPA 移行と、規則 (EU) 2024/3190 の移行期限（2026年7月20日・2028年1月20日）を解説。',
        intro: '2026年9月10日、ドイツは中国原産・オランダ経由のタケノコ缶（細切り/スライス）から BPA 移行を検出し、RASFF #2026.8008 を通知しました。',
        sections: [
          { title: '1. RASFF #2026.8008 の要点', type: 'regulation', boxText: '番号：2026.8008 ・ 2026-09-10 ・ ドイツ ・ 中国（オランダ経由） ・ 潜在リスク。', content: 'フォローアップ通知として金属缶内面からの BPA 移行が共有されました。' },
          { title: '2. 規則 (EU) 2024/3190 の禁止範囲', type: 'regulation', boxText: '2025年1月20日発効 ・ 2018/213 を置換 ・ 意図的 BPA 使用を禁止。', content: '食品接触用ワニス・塗膜・プラスチック・接着剤・インキを対象とします。' },
          { title: '3. 移行期限：2026年7月 vs. 2028年1月', type: 'data', boxText: '一般品：2026-07-20 終了 ・ 一部果実/野菜/水産金属缶：2028-01-20 まで延長。', content: '適法に出荷された空缶は期限後12か月間充填でき、流通済み在庫の強制回収はありません。' },
          { title: '4. エポキシ内面からの移行機序', type: 'science', boxText: 'レトルト加熱・凹み・塩水保管が溶出を促進。', content: '高温殺菌と長期保存により微量モノマーが液汁へ拡散しやすくなります。' },
          { title: '5. 家庭での実践対策', type: 'warning', boxText: '缶のまま加熱しない ・ 膨張/大凹み缶は廃棄 ・ 液汁を切って水洗い。', content: '流水洗いで表面の遊離液を減らし、残りはガラス容器へ移しましょう。' },
          { title: '6. 安全な代替パッケージ', type: 'action', boxText: '生タケノコ・冷蔵真空パック・ガラス瓶。', content: 'ガラス瓶は金属エポキシ塗膜との接触を回避できます。' }
        ],
        conclusion: 'RASFF #2026.8008 は規則 (EU) 2024/3190 下の厳格な監視を示しています。水洗いとガラス瓶選択ですぐにばく露を下げられます。',
        faqs: [
          { question: 'RASFF #2026.8008 とは？', answer: '2026年9月10日ドイツ通知の中国製タケノコ缶（オランダ経由）BPA 移行事案です。' },
          { question: '(EU) 2024/3190 の発効日は？', answer: '2025年1月20日です。' },
          { question: '2026年7月20日ですべての BPA 缶が禁止？', answer: 'いいえ。一部の果実・野菜・水産缶は 2028年1月20日まで猶予があります。' },
          { question: '水洗いに意味はありますか？', answer: 'はい、溶出物が残りやすい液汁を洗い流せます。' },
          { question: '最適な代替容器は？', answer: '生品・冷蔵パウチ・ガラス瓶です。' }
        ],
        tools: [
          { slug: 'product-recalls-scanner', name: 'リコールスキャナー', desc: 'RASFF・FDA 最新通知を確認。' },
          { slug: 'canned-food-bpa-leaching-modeler', name: '缶詰 BPA 移行モデル', desc: '内面塗装・pH・保管温度を比較。' },
          { slug: 'kitchen-plastic-leaching-checker', name: 'プラスチック安全診断', desc: 'ビスフェノールフリー容器を選定。' }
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
    console.log(`ℹ️ ${file}: already at ${arr.length} guides (Wave 142 present)`);
    continue;
  }
  arr.push(...additions);
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${file}: added ${additions.length} guides (total: ${arr.length})`);
}
