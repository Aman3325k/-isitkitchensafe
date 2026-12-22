#!/usr/bin/env node
/**
 * Wave 120 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (179 -> 182 / 910 localized articles):
 *   1. commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide
 *   2. serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide
 *   3. ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-22';
const AUTHOR = 'IsItKitchenSafe';

const GUIDES = {
  en: [
    {
      slug: 'commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide',
      title: 'Commercial Dishwasher Acidic Descaler Safety: OSHA 1910.1000 Vapor Limits, CO₂ Cavitation & NSF/ANSI 3',
      excerpt: 'Evidence-based chemical engineering guide covering OSHA phosphoric acid (1 mg/m³ TWA, NIOSH 3 mg/m³ STEL), hydrogen chloride (5 ppm ceiling), sulfamic acid SDS mist hygiene, pump cavitation, and FKM vs. NBR seals.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'Hard-water limescale insulates heating elements, clogs spray nozzles, and erodes commercial warewasher efficiency—yet improper chemical deliming creates immediate inhalation hazards, violent pump cavitation, and irreversible stainless-steel pitting. Understanding the real statutory exposure limits under OSHA 29 CFR 1910.1000 Table Z-1, NIOSH recommended thresholds, and NSF/ANSI Standard 3 protects dishroom staff and prevents premature equipment failure.',
      sections: [
        {
          title: '1. Verified OSHA & NIOSH Exposure Limits for Descaling Acids',
          type: 'regulation',
          boxText: 'Phosphoric acid: 1 mg/m³ TWA (OSHA/NIOSH), 3 mg/m³ STEL (NIOSH), 1,000 mg/m³ IDLH. Hydrogen chloride: 5 ppm (~7 mg/m³) OSHA ceiling.',
          content: 'Under OSHA 29 CFR 1910.1000 Table Z-1, phosphoric acid (CAS 7664-38-2) is legally capped at 1.0 mg/m³ as an 8-hour time-weighted average (TWA), while NIOSH sets a matching 1.0 mg/m³ REL, a 15-minute STEL of 3.0 mg/m³, and an IDLH of 1,000 mg/m³. Hydrogen chloride / muriatic acid (CAS 7647-01-0) carries an absolute OSHA ceiling limit of 5 ppm (~7.0 mg/m³) that must never be exceeded even momentarily. By contrast, sulfamic acid does not carry a standalone numeric Table Z-1 PEL; industrial hygiene programs and Safety Data Sheets treat its airborne mist and dust as severe eye, skin, and respiratory irritants and conservatively target ≤1.0 mg/m³.'
        },
        {
          title: '2. Why Tank Heaters Must Be OFF (50°C–55°C Cap)',
          type: 'warning',
          boxText: 'Running acid at normal 65°C–82°C wash/sanitize temperatures spikes aerosol volatility and hydrolyzes sulfamic acid.',
          content: 'Commercial flight and rack conveyor dishwashers routinely operate at 65°C–71°C (150°F–160°F) during washing and 82°C (180°F) during sanitizing rinses. Acid volatility rises steeply with heat per the Antoine vapor-pressure relationship, while high-pressure 30–45 PSI spray manifolds shear hot acid into respirable droplets (d < 2.5 µm). Above 60°C, sulfamic acid also hydrolyzes into irritating ammonium bisulfate mists. Disengaging tank heaters and keeping deliming baths between 50°C and 55°C (122°F–131°F) maintains fast descaling without unnecessary mist generation.'
        },
        {
          title: '3. CO₂ Effervescence & Pump NPSHa Cavitation Collapse',
          type: 'science',
          boxText: 'Dissolving calcite scale (CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑) releases up to 224 L of CO₂ gas per kg of scale.',
          content: 'When strong acid hits thick calcium carbonate crust, rapid exothermic effervescence saturates the tank with dissolved carbon dioxide micro-bubbles. Above 60°C, elevated water vapor pressure simultaneously shrinks Net Positive Suction Head available (NPSHa). As two-phase liquid-gas fluid enters the low-pressure eye of a 3,450 RPM pump impeller, bubbles implode violently—producing localized acoustic micro-jets that pit stainless steel impellers, shatter rigid carbon-graphite faces, and cause hydraulic gas-binding.'
        },
        {
          title: '4. Why Muriatic (Hydrochloric) Acid Ruins 304/316 Stainless Steel',
          type: 'warning',
          boxText: 'NSF/ANSI Standard 3 and DIN 10510 prohibit hydrochloric acid in commercial stainless warewashers.',
          content: 'Austenitic 304 and 316 stainless steels resist corrosion through an invisible, self-repairing chromium(III) oxide (Cr₂O₃) passive layer. Chloride ions (Cl⁻) in muriatic acid aggressively pierce that passive film, triggering irreversible pitting corrosion, crevice attack around flange gaskets, and stress corrosion cracking (SCC) in heated boiler tanks and weld seams. Even a single unauthorized muriatic-acid charge can void equipment warranties and release toxic HCl gas.'
        },
        {
          title: '5. Elastomer Selection: FKM (Viton) & Peroxide EPDM vs. NBR',
          type: 'data',
          boxText: 'Economy NBR nitrile hardens from 65 Shore A to >90 Shore A in hot acid (<pH 2.0), risking seal rupture within 50–100 cycles.',
          content: 'Aftermarket economy NBR (Buna-N) and soft silicone seals lose plasticizers and suffer polymer chain scission during hot acidic deliming, developing radial micro-cracks that flood motor bearings. Specifying FKM (Viton) fluoroelastomers or peroxide-cured EPDM shaft seals and manifold gaskets preserves elasticity, chemical resistance, and long-term leak integrity across monthly maintenance schedules.'
        },
        {
          title: '6. Exhaust Ventilation, PPE & Post-Delime Potable Flush',
          type: 'action',
          boxText: 'Verify -15 to -20 Pa negative exhaust draft (350–500 CFM/opening) and complete a full potable-water flush before food service.',
          content: 'Before dosing any NSF-registered descaler, verify powered exhaust stacks or Type II hoods are pulling -15 to -20 Pa negative draft with clean mist filters, equip staff with splash goggles, chemical-resistant gloves, and acid-rated aprons (plus respiratory protection if ventilation is impaired), cap dwell times per label specs, and perform a thorough freshwater drain-and-rinse cycle—neutralizing residual acid completely before any tableware re-enters the machine.'
        }
      ],
      conclusion: 'Safe commercial dishwasher deliming is an engineering discipline—not guesswork. Turning tank heaters off (50°C–55°C), maintaining negative-pressure exhaust, specifying FKM or peroxide-cured EPDM seals, banning hydrochloric acid outright, and executing full potable rinses keep dishroom workers within OSHA/NIOSH safety margins and protect 304/316 stainless steel hardware.',
      faqs: [
        {
          question: 'What is the legal OSHA PEL for phosphoric acid mist in commercial kitchens?',
          answer: 'Under OSHA 29 CFR 1910.1000 Table Z-1, phosphoric acid (CAS 7664-38-2) has an 8-hour TWA Permissible Exposure Limit of 1.0 mg/m³. NIOSH lists a 1.0 mg/m³ REL, a 15-minute STEL of 3.0 mg/m³, and an IDLH of 1,000 mg/m³.'
        },
        {
          question: 'Does OSHA Table Z-1 set a standalone numeric PEL for sulfamic acid?',
          answer: 'No. Unlike phosphoric acid or hydrogen chloride, sulfamic acid does not carry an identical standalone entry in OSHA Table Z-1. Industrial hygiene guidance and Safety Data Sheets classify it as a severe eye, skin, and respiratory irritant and conservatively control mists/dusts below ~1.0 mg/m³.'
        },
        {
          question: 'Why is muriatic (hydrochloric) acid banned in commercial stainless dishwashers?',
          answer: 'Hydrochloric acid violates NSF/ANSI 3, DIN 10510, and equipment warranties because chloride ions destroy the protective Cr₂O₃ passive layer on 304/316 steel, causing pitting and stress corrosion cracking—while risking breaches of OSHA’s absolute 5 ppm (~7 mg/m³) HCl ceiling.'
        },
        {
          question: 'What bath temperature should operators maintain during automated deliming?',
          answer: 'Disable tank heaters and keep deliming water between 50°C and 55°C (122°F–131°F). Higher temperatures spike vapor pressure, promote sulfamic acid hydrolysis, and trigger pump cavitation from CO₂ effervescence.'
        },
        {
          question: 'Which pump seal materials survive regular acidic deliming best?',
          answer: 'FKM (Viton) fluoroelastomer and peroxide-cured EPDM deliver superior resistance to hot phosphoric and sulfamic acids, whereas economy NBR nitrile and silicone embrittle and crack rapidly below pH 2.0.'
        }
      ],
      relatedTools: [
        { name: 'Commercial Dishwasher Acidic Descaler Modeler', url: '/tools/commercial-dishwasher-acidic-descaler-modeler/' },
        { name: 'Commercial Combi Oven Descaling Modeler', url: '/tools/commercial-combi-oven-descaling-modeler/' },
        { name: 'Cleaner Mixing Danger Checker', url: '/tools/cleaner-mixing-danger-checker/' }
      ]
    },
    {
      slug: 'serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide',
      title: 'Serving Spoon & BBQ Plate Metal Migration: EU RASFF 2026.7016 & 2026.3907 (EDQM 2024 SRL Guide)',
      excerpt: 'Regulatory analysis of EU RASFF 2026.7016 (aluminium & nickel in serving spoons, Slovakia) and 2026.3907 (aluminium BBQ plates, Belgium), anchored in EDQM 2nd Ed. (2024) / CM/Res(2020)9 SRLs.',
      date: DATE,
      readTime: '8 min read',
      author: AUTHOR,
      intro: 'Most shoppers inspect nonstick pans for PFAS yet assume bare metal serving spoons and disposable grill trays are automatically inert. Two 2026 European Rapid Alert System for Food and Feed (RASFF) alerts proved why metal food-contact testing matters: Slovakia issued alert 2026.7016 (August 7, 2026) over excessive aluminium and nickel migration from Chinese-made serving spoons distributed via Germany, while Belgium issued alert 2026.3907 (May 4, 2026) over aluminium migration from Chinese barbecue plates sold across five EU member states.',
      sections: [
        {
          title: '1. EU RASFF 2026.7016 (August 7, 2026): Aluminium & Nickel in Serving Spoons',
          type: 'warning',
          boxText: 'Slovakia issued consumer recalls and public warnings; Germany initiated trade bans and sales prohibitions.',
          content: 'On August 7, 2026, Slovakia notified RASFF 2026.7016 after food-simulant testing detected elevated migration of both aluminium and nickel from a serving spoon originating in China and distributed via Germany. Authorities triggered consumer recalls and public advisories in Slovakia alongside sales prohibitions in Germany—demonstrating how poor-grade alloys or contaminated stainless/plated utensils fail basic European release limits during contact with hot or acidic dishes.'
        },
        {
          title: '2. EU RASFF 2026.3907 (May 4, 2026): Aluminium Barbecue Plates Across Five EU States',
          type: 'warning',
          boxText: 'Distributed across Austria, Finland, France, Germany, and the Netherlands before Belgium’s alert flagged excess aluminium release.',
          content: 'On May 4, 2026, Belgium notified RASFF 2026.3907 covering barbecue plates/trays originating in China that leached excessive aluminium into food simulants. Follow-up notifications spanned Austria, Finland, France, Germany, and the Netherlands. High grilling heat, salt marinades, lemon juice, and vinegar rapidly strip protective aluminium oxide films on thin uncoated trays, multiplying dietary aluminium uptake.'
        },
        {
          title: '3. EDQM 2nd Edition (2024) & Council of Europe CM/Res(2020)9 Limits',
          type: 'regulation',
          boxText: 'Key SRLs (mg/kg food): Aluminium 5.0 · Nickel 0.14 · Chromium(III) 1.0 · Manganese 0.55.',
          content: 'Unlike plastics (EU 10/2011), food-contact metals rely on Council of Europe Resolution CM/Res(2020)9 and the updated EDQM Technical Guide (2nd Edition, 2024). Current Specific Release Limits (SRLs) include 5 mg/kg for aluminium, 0.14 mg/kg for nickel, 1 mg/kg for chromium(III) (replacing the 2013 0.250 mg/kg total-Cr figure), and 0.55 mg/kg for manganese (tightened substantially from 1.8 mg/kg in 2013). Compliance uses triple-contact testing (e.g., 0.5% citric acid or artificial tap water), requiring the 3rd release to satisfy the SRL while capping combined 1st and 2nd extractions.'
        },
        {
          title: '4. Why Acid, Salt & High Heat Drive Metal Migration',
          type: 'science',
          boxText: 'Low-pH marinades (tomato, citrus, wine, vinegar) and chloride salt rapidly dissolve unpassivated metal surfaces.',
          content: 'Serving spoons left simmering in tomato sauces or chili experience sustained ion exchange under heat and low pH. Similarly, placing marinated salmon, citrus slices, or salted barbecue skewers directly onto bare thin aluminium grill trays dramatically accelerates pitting and aluminium-ion chelation compared with neutral dry foods. Nickel release is particularly relevant for nickel-sensitized consumers experiencing systemic or contact flares.'
        },
        {
          title: '5. How to Identify Safer Serving Utensils & Grill Trays',
          type: 'data',
          boxText: 'Choose marked 18/8 (304) or 18/10 (316) passivated stainless steel for acidic foods, and 18/0 (430) for nickel-free serving.',
          content: 'Unbranded novelty utensils and ultra-cheap discount-store stainless imports often omit alloy grade stamps or substitute high-manganese / unstable alloys. Prefer reputable stamped 304 (18/8) or 316L stainless steel with clean passivation for everyday cooking, or nickel-free 430 (18/0) ferritic stainless steel and solid hardwood spoons if you have a nickel allergy. For grilling acidic marinades, use heavy 304 stainless grill baskets or cast-iron skillets instead of bare thin aluminium trays.'
        },
        {
          title: '6. Immediate Household Audit Checklist',
          type: 'action',
          boxText: 'Stop leaving bare metal spoons resting in simmering acidic pots, and avoid acidic marinades directly on bare aluminium trays.',
          content: 'First, discard peeling, pitted, discolored, or unbranded lightweight utensils purchased online without alloy documentation. Second, never line acidic or salted barbecue dishes directly onto bare aluminium trays without a parchment barrier (for non-flame indirect baking) or stainless grate. Third, check national recall portals and EU RASFF Window updates when buying multipack catering supplies. Fourth, transition daily serving spoons to verified 304/316 stainless steel or unfinished hard maple/beech wood.'
        }
      ],
      conclusion: 'EU RASFF alerts 2026.7016 and 2026.3907 confirm that everyday metal utensils and grill trays require real alloy traceability. Knowing EDQM 2nd Edition (2024) SRLs—5 mg/kg for aluminium and 0.14 mg/kg for nickel—and keeping salty or acidic foods off bare thin aluminium protects your family from avoidable dietary metal exposure.',
      faqs: [
        {
          question: 'What triggered EU RASFF alert 2026.7016 on August 7, 2026?',
          answer: 'Slovakia notified EU RASFF 2026.7016 after detecting excessive migration of aluminium and nickel from a serving spoon originating in China and distributed via Germany, prompting consumer recalls, public warnings, and sales prohibitions.'
        },
        {
          question: 'Which countries received the BBQ plates flagged in RASFF 2026.3907?',
          answer: 'Belgium issued RASFF 2026.3907 on May 4, 2026 for aluminium migration from Chinese barbecue plates distributed across Austria, Finland, France, Germany, and the Netherlands.'
        },
        {
          question: 'What are the EDQM 2nd Edition (2024) limits for aluminium, nickel, and manganese?',
          answer: 'Under Council of Europe Resolution CM/Res(2020)9 and EDQM 2nd Edition (2024), Specific Release Limits are 5 mg/kg for aluminium, 0.14 mg/kg for nickel, 1 mg/kg for chromium(III), and 0.55 mg/kg for manganese (lowered from 1.8 mg/kg in 2013).'
        },
        {
          question: 'Why did EDQM 2024 replace total chromium with chromium(III)?',
          answer: 'The 2nd Edition introduced specific speciation: setting Chromium(III) at 1 mg/kg instead of the older 2013 total chromium value of 0.250 mg/kg to align risk assessments with current EFSA toxicology.'
        },
        {
          question: 'What is the safest grill tray alternative to bare aluminium for marinated foods?',
          answer: 'Heavy perforated 304 (18/8) stainless steel grill baskets, seasoned cast-iron grill pans, or enameled cast iron eliminate acidic aluminium leaching under high heat and salted marinades.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls & Packaging Scanner', url: '/tools/product-recalls-scanner/' },
        { name: 'Aluminum Foil Acidic Leaching Simulator', url: '/tools/aluminum-foil-acidic-leaching-simulator/' },
        { name: 'Stainless Steel Heavy Metal Leaching Modeler', url: '/tools/stainless-steel-heavy-metal-leaching-modeler/' }
      ]
    },
    {
      slug: 'ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide',
      title: 'Ceramic Baking Dish Arsenic, Lead & Aluminium Alert: EU RASFF 2026.6556 & 84/500/EEC Guide',
      excerpt: 'Analysis of Germany’s July 23, 2026 EU RASFF alert 2026.6556 (Portuguese ceramic baking dish via the Netherlands) for arsenic, aluminium, and lead migration—plus EU 84/500/EEC & 1935/2004 rules.',
      date: DATE,
      readTime: '8 min read',
      author: AUTHOR,
      intro: 'Many home cooks assume European-made ceramic bakeware is automatically free of heavy metals compared with discount imports. On July 23, 2026, Germany’s EU RASFF notification 2026.6556 challenged that assumption: a ceramic baking dish originating in Portugal and distributed via the Netherlands triggered a food-contact alert for significant release of arsenic, aluminium, and lead. Oven baking magnifies migration physics far beyond cold serving plates, making verified glazes and smart swaps essential.',
      sections: [
        {
          title: '1. EU RASFF 2026.6556 (July 23, 2026): Three-Element Ceramic Failure',
          type: 'warning',
          boxText: 'Germany flagged a ceramic baking dish originating from Portugal (via the Netherlands) for releasing arsenic, aluminium, and lead.',
          content: 'Issued on July 23, 2026 under reference 2026.6556, Germany’s notification underscores that glaze chemistry and kiln firing discipline—not geography alone—determine safety. When earthenware or stoneware fluxes are under-fired or formulate unstabilized mineral oxides, roasting acids pull arsenic, aluminium, and lead simultaneously out of the glaze layer directly into lasagnas, tomato bakes, and citrus roasts.'
        },
        {
          title: '2. Why Oven Roasting Accelerates Leaching vs. Cold Serving Plates',
          type: 'science',
          boxText: 'Sustained 180°C–220°C heat, acidic sauces (pH < 4.5), and overnight pan storage drive deep ion exchange.',
          content: 'Standard cold-serve ceramic plates briefly hold warm food for 20 minutes. By contrast, a baking dish endures 45 to 90 minutes of intense thermal energy with bubbling acidic tomatoes, wine reductions, vinegar, or salted gravies—followed by slow cooling and often overnight refrigeration in the exact same dish. Heat accelerates diffusion kinetics exponentially, while micro-crazing (hairline thermal-shock cracks in the glaze) opens fresh reactive clay channels underneath.'
        },
        {
          title: '3. EU Legal Gaps: Directive 84/500/EEC vs. Reg. (EC) No 1935/2004',
          type: 'regulation',
          boxText: 'Directive 84/500/EEC caps Pb & Cd—arsenic and aluminium require Art. 3 framework risk assessments.',
          content: 'Council Directive 84/500/EEC (amended by 2005/31/EC) sets harmonized 4% acetic acid limits only for lead and cadmium: Category 1 flatware (≤25 mm depth) 0.8 mg/dm² Pb / 0.07 mg/dm² Cd; Category 2 fillable vessels (>25 mm) 4.0 mg/L Pb / 0.3 mg/L Cd; Category 3 cooking ware & vessels >3 L 1.5 mg/L Pb / 0.1 mg/L Cd, alongside a mandatory written Declaration of Compliance (DoC). Because arsenic and aluminium lack harmonized EU ceramic caps inside 84/500/EEC, authorities enforce them under Framework Regulation (EC) No 1935/2004 Article 3 (no transfer endangering human health) and national/EDQM guidelines.'
        },
        {
          title: '4. Health Impacts of Combined Arsenic, Lead & Aluminium Exposure',
          type: 'warning',
          boxText: 'Lead and inorganic arsenic carry cumulative neurotoxic and carcinogenic hazards with minimal safety margins.',
          content: 'Unlike acute microbial contamination, migrating metals do not change the aroma or flavor of baked pasta or fruit cobblers. Lead accumulates in bone and disrupts neurodevelopment and cardiovascular health with no safe blood level; inorganic arsenic is a documented systemic toxin and carcinogen; and elevated dietary aluminium adds avoidable burden—particularly when young children, pregnant adults, or individuals with reduced kidney clearance share baked family dishes.'
        },
        {
          title: '5. Warning Signs Your Ceramic Baking Dish Should Be Retired',
          type: 'data',
          boxText: 'Fine web-like crazing cracks, matte chalky glazes, utensil marks, or bright interior pigments signal glaze instability.',
          content: 'Inspect existing stoneware and earthenware casserole dishes under strong angled light. Stop baking acidic dishes in any piece showing hairline crazing, rough unglazed edges touching food, chalky faded glaze after dishwashing, chipping on the inner basin, or uncertified artisan glazes lacking explicit lead-free oven-safe documentation. Remember: plain interior white glazes generally carry fewer pigment-derived metal risks than saturated rustic reds, oranges, yellows, or metallic trims.'
        },
        {
          title: '6. Inert Bakeware Upgrades for Acidic Oven Dishes',
          type: 'action',
          boxText: 'Switch tomato bakes, cobblers, and marinated roasts to borosilicate glass, 304/316L stainless pans, or verified porcelain.',
          content: 'For daily family casseroles, Type 3.3 borosilicate glass dishes (e.g., laboratory-grade oven glass), passivated 304/316L stainless steel roasting pans, or certified vitrified white porcelain with written Declarations of Compliance eliminate heavy-metal pigment concerns completely. Avoid storing leftover acidic sauces overnight in unverified rustic ceramic bakeware—transfer cooled food promptly into glass storage containers.'
        }
      ],
      conclusion: 'EU RASFF 2026.6556 is a useful reminder that country of origin never replaces glaze testing. Retire crazed or uncertified earthenware from high-acid oven roasting, never store acidic leftovers inside suspect dishes, and lean on borosilicate glass or 304/316L stainless steel for frequent tomato- and citrus-based family bakes.',
      faqs: [
        {
          question: 'What was recalled or alerted under EU RASFF 2026.6556?',
          answer: 'On July 23, 2026, Germany issued notification 2026.6556 for a ceramic baking dish originating from Portugal (distributed via the Netherlands) due to significant release of arsenic, aluminium, and lead.'
        },
        {
          question: 'Does European origin guarantee ceramic bakeware is lead- and arsenic-free?',
          answer: 'No. While EU rules require safety compliance and Declarations of Compliance, improper firing temperatures or glaze flux defects can still happen in European-made stoneware, as RASFF 2026.6556 illustrates.'
        },
        {
          question: 'Does EU Directive 84/500/EEC set limits for arsenic and aluminium in ceramics?',
          answer: 'Directive 84/500/EEC (amended by 2005/31/EC) sets harmonized limits only for lead and cadmium. Arsenic and aluminium migration are enforced via Framework Regulation (EC) No 1935/2004 Article 3 and national/EDQM health assessments.'
        },
        {
          question: 'What are the EU Category 3 limits for ceramic cooking ware under 84/500/EEC?',
          answer: 'Category 3 cooking ware and storage vessels larger than 3 liters are capped at 1.5 mg/L of lead and 0.1 mg/L of cadmium in 4% acetic acid extraction testing.'
        },
        {
          question: 'What is the safest baking dish material for acidic tomato sauces and fruit cobblers?',
          answer: 'Type 3.3 borosilicate glass baking dishes, passivated 304/316L stainless steel roasting pans, and plain white vitrified porcelain backed by verified food-contact compliance testing are the most inert choices.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls & Packaging Scanner', url: '/tools/product-recalls-scanner/' },
        { name: 'Kitchenware Toxic Leaching & PFAS Scorecard', url: '/tools/toxic-leaching-scorecard/' },
        { name: 'Food Contact Chemical Migration Predictor', url: '/tools/food-contact-migration-predictor/' }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide',
      title: 'Seguridad de Descalcificadores Ácidos en Lavavajillas Comerciales: OSHA 1910.1000, Cavitación CO₂ y NSF/ANSI 3',
      excerpt: 'Guía técnica sobre límites OSHA de ácido fosfórico (1 mg/m³ TWA, NIOSH 3 mg/m³ STEL), cloruro de hidrógeno (techo 5 ppm), higiene SDS para sulfámico, cavitación y sellos FKM frente a NBR.',
      date: DATE,
      readTime: '9 min de lectura',
      author: AUTHOR,
      intro: 'La cal del agua dura aísla las resistencias, obstruye los inyectores y reduce la eficiencia de los lavavajillas comerciales; sin embargo, una descalcificación química inadecuada genera riesgos inmediatos de inhalación, cavitación severa de bombas y picaduras irreversibles en acero inoxidable. Conocer los límites legales de OSHA 29 CFR 1910.1000 Tabla Z-1, NIOSH y NSF/ANSI 3 protege al personal y al equipo.',
      sections: [
        {
          title: '1. Límites Verificados OSHA y NIOSH para Ácidos Descalcificadores',
          type: 'regulation',
          boxText: 'Ácido fosfórico: 1 mg/m³ TWA (OSHA/NIOSH), 3 mg/m³ STEL (NIOSH), 1.000 mg/m³ IDLH. HCl: techo OSHA 5 ppm (~7 mg/m³).',
          content: 'OSHA 29 CFR 1910.1000 Tabla Z-1 limita el ácido fosfórico (CAS 7664-38-2) a 1,0 mg/m³ TWA de 8 h; NIOSH añade STEL de 3,0 mg/m³ e IDLH de 1.000 mg/m³. El cloruro de hidrógeno/ácido muriático (CAS 7647-01-0) tiene un techo absoluto de 5 ppm (~7,0 mg/m³). El ácido sulfámico carece de PEL numérico independiente en Tabla Z-1; las hojas SDS lo clasifican como irritante severo y se controla de forma conservadora a ≤1,0 mg/m³.'
        },
        {
          title: '2. Por Qué Apagar las Resistencias (Límite 50°C–55°C)',
          type: 'warning',
          boxText: 'Desincrustar a 65°C–82°C dispara la volatilidad e hidroliza el ácido sulfámico.',
          content: 'Las máquinas de cinta operan a 65°C–71°C en lavado y 82°C en aclarado. La presión de vapor crece exponencialmente con el calor según Antoine, y los inyectores a 30–45 PSI atomizan gotas respirables (d < 2,5 µm). Por encima de 60°C, el sulfámico se hidroliza en nieblas irritantes de bisulfato de amonio. Apagar resistencias y mantener 50°C–55°C limpia eficazmente con mínima niebla.'
        },
        {
          title: '3. Efervescencia de CO₂ y Colapso NPSHa por Cavitación',
          type: 'science',
          boxText: 'CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑ libera hasta 224 L de CO₂ por kg de incrustación.',
          content: 'La reacción exotérmica satura el tanque con microburbujas de CO₂. A más de 60°C aumenta la presión de vapor del agua, reduciendo el NPSHa. Al entrar flujo bifásico al impulsor de 3.450 RPM, las burbujas implosionan violentamente picando el acero inoxidable y provocando bloqueo hidráulico.'
        },
        {
          title: '4. Por Qué el Ácido Muriático (HCl) Destruye el Acero 304/316',
          type: 'warning',
          boxText: 'NSF/ANSI 3 y DIN 10510 prohíben el ácido clorhídrico en lavavajillas comerciales.',
          content: 'Los iones cloruro (Cl⁻) perforan la capa pasiva de óxido de cromo (Cr₂O₃), provocando picaduras irreversibles y agrietamiento por corrosión bajo tensión (SCC) en calderines y soldaduras, anulando garantías y liberando gas HCl tóxico.'
        },
        {
          title: '5. Elastómeros: FKM (Viton) y EPDM Peróxido frente a NBR',
          type: 'data',
          boxText: 'El NBR económico se endurece de 65 a >90 Shore A en ácido caliente (<pH 2,0).',
          content: 'Las juntas económicas NBR y de silicona pierden plastificantes y sufren fisuras radiales en 50–100 ciclos. Los sellos FKM (Viton) o EPDM curado con peróxido conservan elasticidad y estanqueidad durante meses.'
        },
        {
          title: '6. Extracción Negativa, EPI y Aclarado Potable Final',
          type: 'action',
          boxText: 'Confirme -15 a -20 Pa de presión negativa (350–500 CFM/boca) y realice enjuague completo.',
          content: 'Active los extractores con filtros limpios antes de dosificar, utilice gafas antisalpicaduras, guantes químicos y delantal (más respirador si falla la ventilación), respete el tiempo indicado y ejecute un ciclo completo de drenaje y enjuague con agua potable antes de reanudar el servicio.'
        }
      ],
      conclusion: 'Descalcificar lavavajillas comerciales con seguridad requiere rigor de ingeniería: resistencias apagadas (50°C–55°C), tiro negativo verificado, sellos FKM o EPDM peróxido, veto absoluto al ácido clorhídrico y aclarado potable final.',
      faqs: [
        { question: '¿Cuál es el PEL legal de OSHA para el ácido fosfórico?', answer: 'OSHA 29 CFR 1910.1000 Tabla Z-1 establece 1,0 mg/m³ TWA de 8 h para ácido fosfórico (CAS 7664-38-2). NIOSH añade STEL de 3,0 mg/m³ e IDLH de 1.000 mg/m³.' },
        { question: '¿Tiene el ácido sulfámico un PEL numérico propio en OSHA Tabla Z-1?', answer: 'No. Carece de entrada numérica equivalente en Tabla Z-1; las hojas SDS lo tratan como irritante severo y recomiendan controlar las nieblas de forma conservadora (≤1,0 mg/m³).' },
        { question: '¿Por qué está prohibido el ácido muriático en acero inoxidable?', answer: 'El HCl infringe NSF/ANSI 3 y DIN 10510: los cloruros rompen la capa pasiva Cr₂O₃ causando picaduras y SCC, además de arriesgar el techo OSHA de 5 ppm (~7 mg/m³).' },
        { question: '¿A qué temperatura debe realizarse la descalcificación?', answer: 'Apague las resistencias y mantenga el baño entre 50°C y 55°C para evitar vaporización excesiva, hidrólisis sulfámica y cavitación.' },
        { question: '¿Qué sellos de bomba resisten mejor los descalcificadores ácidos?', answer: 'FKM (Viton) y EPDM curado con peróxido ofrecen excelente resistencia, frente a la fragilización rápida del NBR y la silicona.' }
      ],
      relatedTools: [
        { name: 'Simulador de Descalcificadores Ácidos', url: '/es/tools/commercial-dishwasher-acidic-descaler-modeler/' },
        { name: 'Simulador de Descalcificación Horno Combi', url: '/es/tools/commercial-combi-oven-descaling-modeler/' },
        { name: 'Verificador de Mezclas Químicas Peligrosas', url: '/es/tools/cleaner-mixing-danger-checker/' }
      ]
    },
    {
      slug: 'serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide',
      title: 'Migración de Aluminio y Níquel en Cucharones y Platos BBQ: EU RASFF 2026.7016 y 2026.3907 (EDQM 2024)',
      excerpt: 'Análisis de las alertas UE RASFF 2026.7016 (cucharón de servir, Eslovaquia) y 2026.3907 (platos de aluminio BBQ, Bélgica), junto con los límites EDQM 2.ª Ed. (2024) / CM/Res(2020)9.',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'Muchos consumidores revisan sartenes antiadherentes pero asumen que las cucharas metálicas y bandejas desechables de parrilla son inertes. Dos alertas europeas RASFF de 2026 demostraron lo contrario: Eslovaquia emitió la 2026.7016 (7 de agosto de 2026) por migración de aluminio y níquel en cucharones de China distribuidos vía Alemania, y Bélgica notificó la 2026.3907 (4 de mayo de 2026) por migración de aluminio en platos de barbacoa vendidos en cinco países de la UE.',
      sections: [
        {
          title: '1. EU RASFF 2026.7016 (7 de agosto de 2026): Aluminio y Níquel en Cucharones',
          type: 'warning',
          boxText: 'Eslovaquia ordenó retiradas y avisos públicos; Alemania aplicó prohibiciones de venta.',
          content: 'Tras ensayos con simulantes alimentarios, Eslovaquia notificó migración excesiva de aluminio y níquel en un cucharón fabricado en China y distribuido vía Alemania. Se emitieron retiradas para consumidores y prohibiciones comerciales, evidenciando riesgos de aleaciones deficientes o chapados inestables en contacto con alimentos calientes o ácidos.'
        },
        {
          title: '2. EU RASFF 2026.3907 (4 de mayo de 2026): Platos de Barbacoa en Cinco Países',
          type: 'warning',
          boxText: 'Distribuido en Austria, Finlandia, Francia, Alemania y Países Bajos.',
          content: 'Bélgica alertó sobre bandejas/platos de aluminio para barbacoa procedentes de China que superaban límites de liberación de aluminio. El calor intenso de la parrilla junto con limón, vinagre y sal acelera la disolución de la película protectora de óxido.'
        },
        {
          title: '3. Límites EDQM 2.ª Edición (2024) / Resolución CM/Res(2020)9',
          type: 'regulation',
          boxText: 'SRL (mg/kg alimento): Aluminio 5,0 · Níquel 0,14 · Cromo(III) 1,0 · Manganeso 0,55.',
          content: 'La 2.ª Edición EDQM (2024) alinea los metales en contacto alimentario con CM/Res(2020)9: aluminio 5 mg/kg, níquel 0,14 mg/kg, cromo(III) 1 mg/kg (sustituyendo el antiguo límite total de 0,250 mg/kg de 2013) y manganeso 0,55 mg/kg (endurecido desde 1,8 mg/kg). Se evalúan mediante ensayos de triple contacto.'
        },
        {
          title: '4. Por Qué Ácidos, Sal y Calor Aceleran la Liberación Metálica',
          type: 'science',
          boxText: 'Marinadas ácidas (tomate, cítricos, vinagre) y sal disuelven superficies metálicas sin pasivar.',
          content: 'Dejar cucharas sumergidas en salsas ácidas hirviendo o asar alimentos salados con limón sobre bandejas finas de aluminio multiplica la migración iónica. El níquel afecta especialmente a personas con sensibilidad al níquel.'
        },
        {
          title: '5. Qué Utensilios y Bandejas Elegir con Seguridad',
          type: 'data',
          boxText: 'Priorice acero 304 (18/8) o 316L pasivado, o acero 430 (18/0) sin níquel para alérgicos.',
          content: 'Evite utensilios baratos sin grado grabado. Para uso diario use acero 304/316L certificado o madera maciza dura. En la parrilla sustituya bandejas finas de aluminio por cestas de acero inoxidable 304 o hierro fundido.'
        },
        {
          title: '6. Lista de Revisión Rápida en Casa',
          type: 'action',
          boxText: 'Retire utensilios desconchados y evite marinadas ácidas directamente sobre aluminio desnudo.',
          content: 'Descarte cucharas oxidadas o sin trazabilidad, no deje aluminio desnudo en contacto con limón o tomate a alta temperatura, consulte alertas RASFF vigentes y estandarice el servicio con acero 304/316 o madera dura.'
        }
      ],
      conclusion: 'Las alertas RASFF 2026.7016 y 2026.3907 confirman la importancia de verificar aleaciones metálicas. Conocer los límites EDQM 2024 y evitar ácidos o sal sobre aluminio fino reduce eficazmente la exposición evitable.',
      faqs: [
        { question: '¿Qué detectó la alerta EU RASFF 2026.7016?', answer: 'Eslovaquia notificó el 7 de agosto de 2026 migración excesiva de aluminio y níquel en un cucharón de China distribuido vía Alemania, provocando retiradas y prohibiciones de venta.' },
        { question: '¿A qué países llegaron los platos BBQ de RASFF 2026.3907?', answer: 'Notificada por Bélgica el 4 de mayo de 2026, la distribución incluyó Austria, Finlandia, Francia, Alemania y Países Bajos.' },
        { question: '¿Cuáles son los límites EDQM 2024 para aluminio, níquel y manganeso?', answer: 'Aluminio 5 mg/kg, níquel 0,14 mg/kg, cromo(III) 1 mg/kg y manganeso 0,55 mg/kg (antes 1,8 mg/kg en 2013).' },
        { question: '¿Por qué se sustituyó el cromo total por cromo(III)?', answer: 'Para reflejar la especiación química real según la evaluación toxicológica actualizada (1 mg/kg Cr(III) frente a 0,250 mg/kg total de 2013).' },
        { question: '¿Qué alternativa a las bandejas de aluminio es más segura para marinados?', answer: 'Cestas de parrilla de acero inoxidable 304 (18/8), hierro fundido curado o hierro esmaltado.' }
      ],
      relatedTools: [
        { name: 'Escáner de Alertas y Retiradas', url: '/es/tools/product-recalls-scanner/' },
        { name: 'Simulador de Lixiviación de Aluminio', url: '/es/tools/aluminum-foil-acidic-leaching-simulator/' },
        { name: 'Modelador de Acero Inoxidable', url: '/es/tools/stainless-steel-heavy-metal-leaching-modeler/' }
      ]
    },
    {
      slug: 'ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide',
      title: 'Arsénico, Plomo y Aluminio en Fuente Cerámica para Horno: EU RASFF 2026.6556 y Directiva 84/500/CEE',
      excerpt: 'Análisis de la notificación alemana RASFF 2026.6556 (23 de julio de 2026) sobre una fuente cerámica de Portugal vía Países Bajos por liberación de arsénico, aluminio y plomo.',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'Suele creerse que la cerámica europea está libre de metales pesados. El 23 de julio de 2026, Alemania emitió la alerta EU RASFF 2026.6556 sobre una fuente cerámica de horno originaria de Portugal y distribuida vía Países Bajos que liberó niveles significativos de arsénico, aluminio y plomo. El horneado prolongado intensifica la migración frente a los platos fríos.',
      sections: [
        {
          title: '1. Alerta EU RASFF 2026.6556 (23 de julio de 2026): Triple Migración',
          type: 'warning',
          boxText: 'Alemania notificó liberación de arsénico, aluminio y plomo en una fuente cerámica de Portugal.',
          content: 'La alerta 2026.6556 demuestra que la seguridad depende de la formulación y cocción del esmalte, no solo del país de origen. Un esmalte mal vitrificado libera múltiples elementos bajo calor y acidez.'
        },
        {
          title: '2. Por Qué el Horno Acelera la Lixiviación',
          type: 'science',
          boxText: 'De 45 a 90 min a 180°C–220°C con tomate, vino o cítricos disparan el intercambio iónico.',
          content: 'A diferencia de un plato servido 20 minutos, una fuente de horno soporta calor prolongado, salsas ácidas (pH < 4,5) y a menudo almacenamiento nocturno en nevera. Además, el craquelado térmico abre canales hacia la arcilla.'
        },
        {
          title: '3. Marco Legal: Directiva 84/500/CEE frente a Reglamento (CE) 1935/2004',
          type: 'regulation',
          boxText: '84/500/CEE limita Pb y Cd; arsénico y aluminio se evalúan bajo el Artículo 3 de 1935/2004.',
          content: 'La Directiva 84/500/CEE (2005/31/CE) fija pruebas con ácido acético al 4% para plomo y cadmio: Cat. 1 (≤25 mm) 0,8 mg/dm² Pb y 0,07 mg/dm² Cd; Cat. 2 (>25 mm) 4,0 mg/L Pb y 0,3 mg/L Cd; Cat. 3 (cocción y >3 L) 1,5 mg/L Pb y 0,1 mg/L Cd, más Declaración de Conformidad (DoC). El arsénico y el aluminio se controlan mediante el Reglamento Marco (CE) n.º 1935/2004 y guías nacionales/EDQM.'
        },
        {
          title: '4. Riesgos Acumulativos de Arsénico, Plomo y Aluminio',
          type: 'warning',
          boxText: 'Plomo y arsénico inorgánico no alteran el sabor pero suponen riesgos neurológicos y crónicos.',
          content: 'Los metales pesados se acumulan silenciosamente en el organismo. El plomo no tiene nivel seguro en sangre y el arsénico inorgánico es un carcinógeno conocido; niños y embarazadas son los grupos más vulnerables.'
        },
        {
          title: '5. Señales para Retirar una Fuente Cerámica',
          type: 'data',
          boxText: 'Retire piezas con craquelado fino, esmalte tizoso, desconchones o pigmentos interiores intensos sin certificado.',
          content: 'Inspeccione el interior bajo luz lateral. Deje de hornear alimentos ácidos en fuentes agrietadas, artesanales sin Declaración de Conformidad o con esmaltes brillantes rojos/amarillos/naranjas sin respaldo de laboratorio.'
        },
        {
          title: '6. Alternativas Inertes para Recetas Ácidas al Horno',
          type: 'action',
          boxText: 'Use vidrio borosilicato 3.3, bandejas de acero 304/316L o porcelana blanca certificada.',
          content: 'Cambie lasañas, asados con tomate y postres cítricos a vidrio borosilicato o acero inoxidable 304/316L, y transfiera siempre las sobras frías a recipientes herméticos de vidrio.'
        }
      ],
      conclusion: 'RASFF 2026.6556 confirma que el origen europeo no sustituye la verificación del esmalte. Retire fuentes craqueladas y elija vidrio borosilicato o acero 304/316L para cocciones ácidas diarias.',
      faqs: [
        { question: '¿Qué notificó Alemania en RASFF 2026.6556?', answer: 'El 23 de julio de 2026 notificó liberación significativa de arsénico, aluminio y plomo en una fuente cerámica de horno originaria de Portugal (vía Países Bajos).' },
        { question: '¿Garantiza el origen europeo cero plomo y arsénico?', answer: 'No. Fallos de cocción o formulación del esmalte pueden ocurrir también en piezas europeas.' },
        { question: '¿Limita la Directiva 84/500/CEE el arsénico y el aluminio?', answer: 'No directamente: 84/500/CEE fija límites armonizados para plomo y cadmio. Arsénico y aluminio se exigen mediante el Reglamento Marco (CE) 1935/2004 Artículo 3 y guías EDQM.' },
        { question: '¿Cuál es el límite Categoría 3 para recipientes cerámicos de cocción?', answer: '1,5 mg/L de plomo y 0,1 mg/L de cadmio en prueba con ácido acético al 4% (recipientes >3 L y cocción).' },
        { question: '¿Cuál es el material más inerte para hornear salsas de tomate?', answer: 'Vidrio borosilicato Tipo 3.3, acero inoxidable 304/316L pasivado o porcelana blanca vitrificada con certificación.' }
      ],
      relatedTools: [
        { name: 'Escáner de Alertas y Retiradas', url: '/es/tools/product-recalls-scanner/' },
        { name: 'Evaluador de Lixiviación Tóxica', url: '/es/tools/toxic-leaching-scorecard/' },
        { name: 'Predictor de Migración Química', url: '/es/tools/food-contact-migration-predictor/' }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide',
      title: 'Segurança de Desincrustantes Ácidos em Lava-Louças Comerciais: OSHA 1910.1000, Cavitação CO₂ e NSF/ANSI 3',
      excerpt: 'Guia técnico cobrindo ácido fosfórico (1 mg/m³ TWA, NIOSH 3 mg/m³ STEL), cloreto de hidrogênio (teto 5 ppm), controle SDS para ácido sulfâmico, cavitação e selos FKM vs. NBR.',
      date: DATE,
      readTime: '9 min de leitura',
      author: AUTHOR,
      intro: 'O calcário da água dura reduz a eficiência térmica e entope bicos de lava-louças comerciais, mas a desincrustação incorreta cria riscos de inalação, cavitação violenta na bomba e corrosão do aço inox. Conhecer OSHA 29 CFR 1910.1000 Tabela Z-1, NIOSH e NSF/ANSI 3 protege operadores e equipamentos.',
      sections: [
        {
          title: '1. Limites Verificados OSHA e NIOSH para Ácidos Desincrustantes',
          type: 'regulation',
          boxText: 'Ácido fosfórico: 1 mg/m³ TWA (OSHA/NIOSH), 3 mg/m³ STEL (NIOSH), 1.000 mg/m³ IDLH. HCl: teto OSHA 5 ppm (~7 mg/m³).',
          content: 'OSHA 29 CFR 1910.1000 Tabela Z-1 fixa o ácido fosfórico (CAS 7664-38-2) em 1,0 mg/m³ TWA de 8 h; o NIOSH define STEL de 3,0 mg/m³ e IDLH de 1.000 mg/m³. O ácido muriático/HCl (CAS 7647-01-0) tem teto absoluto de 5 ppm (~7,0 mg/m³). O ácido sulfâmico não possui PEL numérico próprio na Tabela Z-1; por isso FISPQs/SDS adotam controle conservador de névoa ≤1,0 mg/m³.'
        },
        {
          title: '2. Desligue Sempre as Resistências (Faixa 50°C–55°C)',
          type: 'warning',
          boxText: 'Operar a 65°C–82°C multiplica a volatilidade e hidrolisa o ácido sulfâmico.',
          content: 'Ciclos normais operam a 65°C–82°C. A equação de Antoine mostra salto exponencial na pressão de vapor em altas temperaturas, enquanto bicos de 30–45 PSI geram aerossóis respiráveis (d < 2,5 µm). Acima de 60°C o sulfâmico gera névoas irritantes de bissulfato de amônio. Desligue o aquecimento e opere entre 50°C e 55°C.'
        },
        {
          title: '3. Efervescência de CO₂ e Colapso NPSHa',
          type: 'science',
          boxText: 'CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑ libera até 224 L de CO₂ por kg de calcário.',
          content: 'A dissolução gera microbolhas de CO₂ enquanto o calor acima de 60°C reduz o NPSHa disponível. Na bomba a 3.450 RPM, as bolhas implodem violentamente, desgastando o rotor e provocando bloqueio por gás.'
        },
        {
          title: '4. Por Que o Ácido Muriático (HCl) Destrói o Inox 304/316',
          type: 'warning',
          boxText: 'NSF/ANSI 3 e DIN 10510 proíbem ácido clorídrico em lava-louças inox.',
          content: 'Íons cloreto (Cl⁻) dissolvem a película passiva de Cr₂O₃, gerando pites irreversíveis e corrosão sob tensão (SCC) em soldas e caldeiras, além de liberar gás HCl tóxico.'
        },
        {
          title: '5. Seleção de Selos: FKM (Viton) e EPDM Peróxido vs. NBR',
          type: 'data',
          boxText: 'NBR econômico endurece de 65 para >90 Shore A em ácido quente (<pH 2,0).',
          content: 'Vedações NBR e silicone trincam em 50–100 ciclos. Prefira sempre FKM (Viton) ou EPDM curado com peróxido para manter elasticidade e vedação.'
        },
        {
          title: '6. Exaustão Negativa, EPI e Enxágue Potável Final',
          type: 'action',
          boxText: 'Confirme -15 a -20 Pa (350–500 CFM/abertura) e enxágue completo antes de retornar ao serviço.',
          content: 'Ligue os exaustores antes da dosagem, utilize óculos, luvas químicas e avental (e respirador se necessário), respeite o tempo de contato e realize enxágue completo com água fria potável.'
        }
      ],
      conclusion: 'Desincrustação comercial segura combina engenharia e disciplina: aquecedores desligados (50°C–55°C), exaustão negativa, selos FKM/EPDM peróxido, proibição total de HCl e enxágue potável.',
      faqs: [
        { question: 'Qual é o PEL da OSHA para ácido fosfórico?', answer: '1,0 mg/m³ TWA (8 h) pela Tabela Z-1 (CAS 7664-38-2). O NIOSH indica STEL de 3,0 mg/m³ e IDLH de 1.000 mg/m³.' },
        { question: 'O ácido sulfâmico tem PEL numérico próprio na OSHA Tabela Z-1?', answer: 'Não. As FISPQs/SDS classificam o pó/névoa como irritante severo e orientam controle conservador abaixo de ~1,0 mg/m³.' },
        { question: 'Por que ácido muriático é proibido em lava-louças inox?', answer: 'Infringe NSF/ANSI 3 e DIN 10510: cloretos destroem a camada Cr₂O₃ causando pites e SCC, além de risco de violar o teto OSHA de 5 ppm.' },
        { question: 'Qual a temperatura recomendada durante a desincrustação?', answer: 'Mantenha entre 50°C e 55°C com os aquecedores desligados para reduzir vapores e cavitação.' },
        { question: 'Quais retentores resistem melhor aos ácidos?', answer: 'FKM (Viton) e EPDM curado com peróxido superam amplamente NBR e silicone em resistência ácida.' }
      ],
      relatedTools: [
        { name: 'Simulador de Desincrustantes Ácidos', url: '/pt/tools/commercial-dishwasher-acidic-descaler-modeler/' },
        { name: 'Simulador de Desincrustação Forno Combi', url: '/pt/tools/commercial-combi-oven-descaling-modeler/' },
        { name: 'Verificador de Misturas Perigosas', url: '/pt/tools/cleaner-mixing-danger-checker/' }
      ]
    },
    {
      slug: 'serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide',
      title: 'Migração de Alumínio e Níquel em Colheres e Bandejas BBQ: EU RASFF 2026.7016 e 2026.3907 (EDQM 2024)',
      excerpt: 'Análise dos alertas UE RASFF 2026.7016 (colher de servir, Eslováquia) e 2026.3907 (bandejas de alumínio para churrasco, Bélgica) e dos limites EDQM 2.ª Ed. (2024).',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Dois alertas RASFF de 2026 reforçaram que utensílios metálicos também exigem controle rigoroso: em 7 de agosto de 2026 a Eslováquia emitiu a notificação 2026.7016 (alumínio e níquel em colheres de servir da China via Alemanha), e em 4 de maio de 2026 a Bélgica emitiu 2026.3907 (alumínio em pratos/bandejas de churrasco vendidos em cinco países europeus).',
      sections: [
        {
          title: '1. EU RASFF 2026.7016 (7 ago 2026): Alumínio e Níquel',
          type: 'warning',
          boxText: 'Recalls e avisos ao consumidor na Eslováquia; proibição de venda na Alemanha.',
          content: 'Testes em simulantes alimentares detectaram liberação acima do aceitável de alumínio e níquel em uma colher de servir originária da China distribuída via Alemanha.'
        },
        {
          title: '2. EU RASFF 2026.3907 (4 mai 2026): Bandejas de Churrasco',
          type: 'warning',
          boxText: 'Distribuição em Áustria, Finlândia, França, Alemanha e Países Baixos.',
          content: 'A Bélgica notificou migração excessiva de alumínio em bandejas descartáveis para churrasco oriundas da China. Calor direto, sal e limão aceleram rapidamente a lixiviação.'
        },
        {
          title: '3. Limites EDQM 2.ª Edição (2024) / CM/Res(2020)9',
          type: 'regulation',
          boxText: 'SRL (mg/kg alimento): Alumínio 5,0 · Níquel 0,14 · Cromo(III) 1,0 · Manganês 0,55.',
          content: 'O guia técnico EDQM (2024) define limites específicos de liberação: Al 5 mg/kg, Ni 0,14 mg/kg, Cr(III) 1 mg/kg (substituindo 0,250 mg/kg de cromo total em 2013) e Mn 0,55 mg/kg (reduzido de 1,8 mg/kg).'
        },
        {
          title: '4. Como Ácidos, Sal e Calor Aceleram a Migração',
          type: 'science',
          boxText: 'Marinadas ácidas e salinas dissolvem películas de óxido não passivadas.',
          content: 'Colheres deixadas em molhos quentes de tomate ou carnes com limão sobre alumínio fino liberam mais íons metálicos; o níquel exige atenção especial em pessoas sensibilizadas.'
        },
        {
          title: '5. Melhores Escolhas de Utensílios e Grelhas',
          type: 'data',
          boxText: 'Prefira aço inox 304 (18/8), 316L ou inox 430 (18/0) livre de níquel.',
          content: 'Escolha marcas com gravação de liga e certificação alimentar. Na churrasqueira, prefira cestas de aço inox 304 ou ferro fundido em vez de bandejas finas de alumínio.'
        },
        {
          title: '6. Checklist Prático de Cozinha',
          type: 'action',
          boxText: 'Substitua utensílios desgastados e não marine alimentos ácidos direto no alumínio.',
          content: 'Descarte peças descascadas ou sem marcação de liga, acompanhe portais de recall e priorize inox 304/316 ou madeira maciça para servir diariamente.'
        }
      ],
      conclusion: 'Os alertas 2026.7016 e 2026.3907 mostram que rastreabilidade de liga faz diferença. Conhecer os limites EDQM 2024 ajuda a evitar alumínio e níquel desnecessários no prato.',
      faqs: [
        { question: 'O que motivou o alerta RASFF 2026.7016?', answer: 'A Eslováquia detectou migração excessiva de alumínio e níquel em colheres de servir da China (via Alemanha) em 7 de agosto de 2026.' },
        { question: 'Quais países receberam as bandejas da RASFF 2026.3907?', answer: 'Áustria, Finlândia, França, Alemanha e Países Baixos, após alerta da Bélgica em 4 de maio de 2026.' },
        { question: 'Quais são os SRLs da EDQM 2024?', answer: 'Alumínio 5 mg/kg, níquel 0,14 mg/kg, cromo(III) 1 mg/kg e manganês 0,55 mg/kg.' },
        { question: 'Por que o cromo(III) substituiu o cromo total?', answer: 'Para alinhar a avaliação ao estado químico real conforme revisões toxicológicas europeias.' },
        { question: 'Qual alternativa ao alumínio é mais segura na churrasqueira?', answer: 'Cestas perfuradas de aço inox 304 ou grelhas de ferro fundido curado.' }
      ],
      relatedTools: [
        { name: 'Escáner de Alertas e Recalls', url: '/pt/tools/product-recalls-scanner/' },
        { name: 'Simulador de Lixiviação de Alumínio', url: '/pt/tools/aluminum-foil-acidic-leaching-simulator/' },
        { name: 'Modelador de Aço Inoxidável', url: '/pt/tools/stainless-steel-heavy-metal-leaching-modeler/' }
      ]
    },
    {
      slug: 'ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide',
      title: 'Arsênio, Chumbo e Alumínio em Assadeira Cerâmica: EU RASFF 2026.6556 e Diretiva 84/500/CEE',
      excerpt: 'Análise do alerta alemão RASFF 2026.6556 (23 jul 2026) envolvendo assadeira cerâmica de Portugal via Países Baixos por liberação de arsênio, alumínio e chumbo.',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Nem mesmo a origem europeia garante esmalte isento de metais pesados. Em 23 de julho de 2026 a Alemanha publicou o alerta EU RASFF 2026.6556 sobre uma assadeira cerâmica fabricada em Portugal (distribuída via Países Baixos) com liberação significativa de arsênio, alumínio e chumbo.',
      sections: [
        {
          title: '1. EU RASFF 2026.6556 (23 jul 2026): Falha Tripla no Esmalte',
          type: 'warning',
          boxText: 'A Alemanha detectou liberação de arsênio, alumínio e chumbo em assadeira cerâmica portuguesa.',
          content: 'A notificação 2026.6556 reforça que o controle de queima e formulação do esmalte importa mais do que a origem geográfica do produto.'
        },
        {
          title: '2. Por Que o Forno Intensifica a Migração',
          type: 'science',
          boxText: 'Calor prolongado (180°C–220°C) com molhos ácidos (pH < 4,5) acelera a troca iônica.',
          content: 'Lasanhas e assados com tomate permanecem sob calor alto por até 90 minutos e muitas vezes são guardados na mesma travessa, ampliando a extração metálica.'
        },
        {
          title: '3. Diretiva 84/500/CEE vs. Regulamento (CE) 1935/2004',
          type: 'regulation',
          boxText: '84/500/CEE limita Pb e Cd; arsênio e alumínio seguem o Artigo 3 do 1935/2004.',
          content: 'A Diretiva 84/500/CEE (2005/31/CE) define limites em ácido acético 4% para Pb e Cd (Cat. 3 cocção/>3 L: 1,5 mg/L Pb e 0,1 mg/L Cd) e exige Declaração de Conformidade. Arsênio e alumínio são controlados pelo Regulamento Marco (CE) 1935/2004 e diretrizes EDQM/nacionais.'
        },
        {
          title: '4. Impactos da Exposição Cumulativa',
          type: 'warning',
          boxText: 'Chumbo e arsênio inorgânico não mudam o sabor da comida, mas acumulam toxicidade.',
          content: 'Crianças e gestantes enfrentam maior vulnerabilidade neurológica e sistêmica à ingestão repetida de chumbo e arsênio provenientes de esmaltes instáveis.'
        },
        {
          title: '5. Sinais de Alerta na Louça de Forno',
          type: 'data',
          boxText: 'Craquelado, aspecto opaco/giz, lascas internas ou cores muito fortes sem laudo exigem descarte do uso ácido.',
          content: 'Examine peças rústicas sob luz lateral e evite alimentos ácidos em peças fissuradas ou sem comprovação de ausência de chumbo.'
        },
        {
          title: '6. Substitutos Inertes para Assados Ácidos',
          type: 'action',
          boxText: 'Prefira vidro borossilicato 3.3, aço inox 304/316L ou porcelana branca certificada.',
          content: 'Transfira sempre sobras ácidas para recipientes de vidro após o resfriamento e utilize borossilicato ou inox 304/316L no forno.'
        }
      ],
      conclusion: 'RASFF 2026.6556 confirma que testes de esmalte são indispensáveis independentemente do país de fabricação. Aposente peças craqueladas e adote vidro borossilicato ou inox 304/316L.',
      faqs: [
        { question: 'O que foi alertado na RASFF 2026.6556?', answer: 'Em 23 de julho de 2026, a Alemanha alertou sobre assadeira cerâmica de Portugal (via Países Baixos) por liberação de arsênio, alumínio e chumbo.' },
        { question: 'Origem europeia garante cerâmica livre de metais pesados?', answer: 'Não. Defeitos de formulação ou temperatura de queima podem ocorrer em qualquer origem.' },
        { question: 'A Diretiva 84/500/CEE limita arsênio e alumínio?', answer: 'Não diretamente; ela harmoniza limites de chumbo e cádmio. Arsênio e alumínio entram pelo Regulamento Marco (CE) 1935/2004 Art. 3.' },
        { question: 'Qual o limite Categoria 3 para utensílios de cocção?', answer: '1,5 mg/L de chumbo e 0,1 mg/L de cádmio em ácido acético 4%.' },
        { question: 'Qual o material mais seguro para assar molho de tomate?', answer: 'Vidro borossilicato Tipo 3.3, aço inox 304/316L passivado ou porcelana branca certificada.' }
      ],
      relatedTools: [
        { name: 'Escáner de Alertas e Recalls', url: '/pt/tools/product-recalls-scanner/' },
        { name: 'Avaliador de Lixiviação Tóxica', url: '/pt/tools/toxic-leaching-scorecard/' },
        { name: 'Preditor de Migração Química', url: '/pt/tools/food-contact-migration-predictor/' }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide',
      title: '商用洗碗机酸性除垢剂安全指南：OSHA 1910.1000 酸雾限值、CO₂ 气蚀与 NSF/ANSI 3',
      excerpt: '详述 OSHA 磷酸限值（1 mg/m³ TWA、NIOSH 3 mg/m³ STEL）、氯化氢（5 ppm 上限）、氨基磺酸 SDS 酸雾控制、水泵气蚀与 FKM 密封选型。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: AUTHOR,
      intro: '硬水结垢会严重降低商用洗碗机加热与喷淋效率，但错误使用酸性除垢剂将立即诱发酸雾吸入、水泵气蚀以及不锈钢点蚀破坏。掌握 OSHA 29 CFR 1910.1000 Table Z-1、NIOSH 建议阈值及 NSF/ANSI 3 规范，是保障洗碗间人员健康与设备寿命的关键。',
      sections: [
        {
          title: '1. OSHA 与 NIOSH 法定与推荐酸雾限值',
          type: 'regulation',
          boxText: '磷酸：1 mg/m³ TWA（OSHA/NIOSH）、3 mg/m³ STEL（NIOSH）、1,000 mg/m³ IDLH；氯化氢：OSHA 5 ppm 天花板上限。',
          content: '依据 OSHA 29 CFR 1910.1000 Table Z-1，磷酸（CAS 7664-38-2）8 小时 TWA 为 1.0 mg/m³，NIOSH 另设 15 分钟 STEL 3.0 mg/m³ 与 IDLH 1,000 mg/m³。氯化氢/盐酸（CAS 7647-01-0）法定上限为 5 ppm（约 7.0 mg/m³），任何瞬间均不得超标。氨基磺酸在 Table Z-1 中无独立数值 PEL，SDS 与工业卫生规范将其作为严重刺激物按 ≤1.0 mg/m³ 保守管控。'
        },
        {
          title: '2. 为何必须关闭加热器（控制在 50°C–55°C）',
          type: 'warning',
          boxText: '在 65°C–82°C 下除垢会成倍推高酸雾挥发并促发氨基磺酸热解。',
          content: '商用洗碗机常规洗涤 65°C–71°C、漂洗 82°C。按安托万方程高温会指数级推升蒸汽压，30–45 PSI 高压喷淋则将酸液剪切为可吸入微滴（d < 2.5 µm）。超 60°C 时氨基磺酸还可能水解产生刺激性硫酸氢铵气溶胶。关闭加热管、保持 50°C–55°C 更安全高效。'
        },
        {
          title: '3. CO₂ 剧烈产气与水泵 NPSHa 气蚀',
          type: 'science',
          boxText: 'CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑ 每公斤水垢可释放最高 224 升 CO₂。',
          content: '酸溶水垢释放大量微气泡，同时 >60°C 高温推高饱和蒸汽压并削减有效汽蚀余量（NPSHa）。两相流冲入 3,450 RPM 叶轮时气泡剧烈塌陷，导致叶轮孔蚀与气阻。'
        },
        {
          title: '4. 为何严禁在 304/316 不锈钢洗碗机内投入盐酸',
          type: 'warning',
          boxText: 'NSF/ANSI 3 与 DIN 10510 严禁使用盐酸（HCl）。',
          content: '氯离子（Cl⁻）会穿透不锈钢表面的氧化铬（Cr₂O₃）钝化膜，造成不可逆点蚀与应力腐蚀开裂（SCC），同时释放有毒氯化氢气体。'
        },
        {
          title: '5. 密封材质选型：FKM 氟橡胶 / 过氧化物 EPDM 对比 NBR',
          type: 'data',
          boxText: '经济型 NBR 在热酸（pH < 2.0）下迅速由 65 硬化至 >90 Shore A。',
          content: '普通 NBR 与硅胶在热酸中析出增塑剂并产生径向裂纹，50–100 个周期即可能渗漏。必须选用 FKM（Viton）或过氧化物硫化 EPDM。'
        },
        {
          title: '6. 负压排风、PPE 与彻底清水冲洗',
          type: 'action',
          boxText: '投药前确认 -15 至 -20 Pa 负压排风（350–500 CFM/口），完工执行清水冲洗。',
          content: '确认排风机正常运行且滤网无堵塞，佩戴护目镜、耐酸手套与围裙（排风不足时加配呼吸器），按说明限时循环并彻底排水冲洗中和后再投入餐具。'
        }
      ],
      conclusion: '商用洗碗机安全除垢依靠工程纪律：关闭加热器（50°C–55°C）、维持负压排风、选用 FKM 或过氧化物 EPDM 密封、严禁盐酸并完成清水冲洗。',
      faqs: [
        { question: 'OSHA 对磷酸酸雾的法定 PEL 是多少？', answer: 'OSHA 29 CFR 1910.1000 Table Z-1 规定磷酸（CAS 7664-38-2）8 小时 TWA PEL 为 1.0 mg/m³，NIOSH STEL 为 3.0 mg/m³、IDLH 为 1,000 mg/m³。' },
        { question: '氨基磺酸在 OSHA Table Z-1 有独立数值 PEL 吗？', answer: '没有。工业卫生和 SDS 将其视为严重刺激物，工程上通常保守控制在 ≤1.0 mg/m³ 以下。' },
        { question: '为何商用不锈钢洗碗机严禁使用盐酸？', answer: '违反 NSF/ANSI 3 和 DIN 10510：氯离子破坏 Cr₂O₃ 钝化膜诱发点蚀与 SCC，且易突破 5 ppm 氯化氢天花板限值。' },
        { question: '除垢循环应该维持多少度水温？', answer: '关闭加热管并将水温控制在 50°C–55°C，可显著降低酸雾挥发与水泵气蚀。' },
        { question: '哪种水泵密封最耐酸除垢？', answer: 'FKM（Viton）氟橡胶与过氧化物硫化 EPDM 耐热酸性能优异，远胜普通 NBR 与硅胶。' }
      ],
      relatedTools: [
        { name: '商用洗碗机酸性除垢模拟器', url: '/zh-cn/tools/commercial-dishwasher-acidic-descaler-modeler/' },
        { name: '蒸烤箱除垢风险模型', url: '/zh-cn/tools/commercial-combi-oven-descaling-modeler/' },
        { name: '清洁剂混用危险检查', url: '/zh-cn/tools/cleaner-mixing-danger-checker/' }
      ]
    },
    {
      slug: 'serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide',
      title: '分餐勺铝镍迁移与烧烤盘铝超标：欧盟 RASFF 2026.7016 与 2026.3907（EDQM 2024 限值）',
      excerpt: '解读 2026 年欧盟 RASFF 2026.7016（斯洛伐克通报分餐勺铝镍迁移）与 2026.3907（比利时通报烧烤盘铝迁移），对标 EDQM 第 2 版（2024）SRL。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '不少消费者关注不粘锅涂层，却忽视了金属餐勺与烧烤托盘。2026 年两起欧盟 RASFF 通报再次敲响警钟：斯洛伐克于 2026 年 8 月 7 日发布 2026.7016（经德国分销的中国产分餐勺铝和镍迁移超标），比利时于 2026 年 5 月 4 日发布 2026.3907（波及五国的中国产铝制烧烤盘铝迁移超标）。',
      sections: [
        {
          title: '1. EU RASFF 2026.7016（2026-08-07）：分餐勺铝镍迁移',
          type: 'warning',
          boxText: '斯洛伐克发起消费者召回与预警，德国采取禁售措施。',
          content: '食品模拟物检测发现一款中国产、经德国分销的分餐勺出现铝和镍双项超标迁移，触发多国监管撤架与消费者召回。'
        },
        {
          title: '2. EU RASFF 2026.3907（2026-05-04）：烧烤盘波及五个欧盟国家',
          type: 'warning',
          boxText: '分销涉及奥地利、芬兰、法国、德国与荷兰。',
          content: '比利时通报一款中国产铝制烧烤盘发生铝超标迁移。高温炙烤叠加盐、柠檬汁和醋会迅速剥蚀铝表面氧化膜。'
        },
        {
          title: '3. EDQM 第 2 版（2024）/ CM/Res(2020)9 特定释放限值',
          type: 'regulation',
          boxText: 'SRL（mg/kg 食品）：铝 5.0 · 镍 0.14 · 三价铬 1.0 · 锰 0.55。',
          content: 'EDQM 2024 版指南明确规定：铝 5 mg/kg、镍 0.14 mg/kg、三价铬 Cr(III) 1 mg/kg（取代 2013 年总铬 0.250 mg/kg），锰收紧至 0.55 mg/kg（较 2013 年 1.8 mg/kg 大幅降低）。检测采用三次连续接触法。'
        },
        {
          title: '4. 酸、盐与高温如何驱动金属溶出',
          type: 'science',
          boxText: '番茄汁、柠檬、食醋与高盐腌料会加速未钝化金属表面离子交换。',
          content: '长时间把金属勺浸泡在滚烫酸汤中，或直接在薄铝盘上烤制柠檬盐渍食材，均会大幅推高铝与镍迁移量。'
        },
        {
          title: '5. 更安全的餐具与烧烤替代方案',
          type: 'data',
          boxText: '优选带钢印的 304（18/8）、316L 不锈钢，镍敏感人群可选 430（18/0）。',
          content: '避免无钢印廉价合金餐具；日常优先使用 304/316L 或实木勺，烧烤腌制食品改用 304 不锈钢烤篮或铸铁煎盘。'
        },
        {
          title: '6. 家庭自查行动清单',
          type: 'action',
          boxText: '淘汰掉色起皮杂牌餐具，避免酸性食材直接接触裸铝托盘。',
          content: '定期排查不明来源不锈钢与薄铝制品，关注各国召回清单，将高频接触热酸汤汁的勺具升级为可溯源 304/316 不锈钢或硬木。'
        }
      ],
      conclusion: 'RASFF 2026.7016 与 2026.3907 证明金属餐具同样需要合金溯源。了解 EDQM 2024 限值并远离薄铝酸性烧烤，可显著减少日常金属摄入。',
      faqs: [
        { question: 'RASFF 2026.7016 通报了什么问题？', answer: '2026 年 8 月 7 日，斯洛伐克通报经德国分销的中国产分餐勺出现铝和镍超标迁移，并引发召回与禁售。' },
        { question: 'RASFF 2026.3907 涉及哪些欧盟国家？', answer: '比利时于 2026 年 5 月 4 日通报，分销覆盖奥地利、芬兰、法国、德国与荷兰。' },
        { question: 'EDQM 2024 对铝、镍、锰的限值是多少？', answer: '铝 5 mg/kg、镍 0.14 mg/kg、三价铬 1 mg/kg、锰 0.55 mg/kg。' },
        { question: '为何用三价铬取代了总铬？', answer: '为反映价态毒性差异，并与更新的 EFSA 风险评估保持一致。' },
        { question: '烧烤腌制肉类用什么替代薄铝盘更安全？', answer: '304（18/8）不锈钢镂空烤篮或养好油膜的铸铁烤盘。' }
      ],
      relatedTools: [
        { name: '产品召回与包装扫描器', url: '/zh-cn/tools/product-recalls-scanner/' },
        { name: '铝箔酸性溶出模拟器', url: '/zh-cn/tools/aluminum-foil-acidic-leaching-simulator/' },
        { name: '不锈钢重金属溶出模型', url: '/zh-cn/tools/stainless-steel-heavy-metal-leaching-modeler/' }
      ]
    },
    {
      slug: 'ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide',
      title: '陶瓷烤盘砷、铅与铝迁移警示：欧盟 RASFF 2026.6556 与 84/500/EEC 指南',
      excerpt: '剖析 2026 年 7 月 23 日德国发布的 RASFF 2026.6556（葡萄牙产、经荷兰分销陶瓷烤盘）三重金属迁移事件及欧盟 84/500/EEC、1935/2004 法规。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '不少消费者误以为欧洲产陶瓷烤盘绝对安全。2026 年 7 月 23 日，德国通过欧盟 RASFF 发出 2026.6556 通报：一款源自葡萄牙、经荷兰分销的陶瓷烤盘被检出显著的砷、铝与铅迁移风险。烤箱长时间高温烘烤会放大釉面溶出，值得高度警惕。',
      sections: [
        {
          title: '1. EU RASFF 2026.6556（2026-07-23）：三重元素迁出',
          type: 'warning',
          boxText: '德国通报葡萄牙产陶瓷烤盘（经荷兰分销）检出砷、铝与铅显著释放。',
          content: '该事件表明决定安全的是釉料配方与烧成温度，而非产地标签。烧结不足或助熔剂不稳的釉面会在热酸环境下同时释放多种元素。'
        },
        {
          title: '2. 为何烤箱烘烤比冷餐盘更易溶出',
          type: 'science',
          boxText: '180°C–220°C 持续 45–90 分钟加上番茄/柑橘酸性汁液会加速离子交换。',
          content: '烤盘常经历高温炖烤与冷藏过夜双重接触，釉面微裂纹（冰裂/开片）更会打开内部陶土通道。'
        },
        {
          title: '3. 欧盟 84/500/EEC 与 1935/2004 监管差异',
          type: 'regulation',
          boxText: '84/500/EEC 仅统一规定铅镉；砷与铝依据 1935/2004 第 3 条执罚。',
          content: '指令 84/500/EEC（经 2005/31/EC 修订）用 4% 乙酸检测铅镉（第 3 类烹饪及 >3 L 容器：铅 1.5 mg/L、镉 0.1 mg/L）并要求书面符合性声明（DoC）。砷和铝暂无该指令统一限量，监管部门依据框架法规 (EC) 1935/2004 第 3 条及 EDQM/国家标准判定。'
        },
        {
          title: '4. 砷、铅、铝复合暴露的健康隐患',
          type: 'warning',
          boxText: '铅与无机砷无明显异味，却具累积神经毒性与致癌风险。',
          content: '幼儿、孕妇及肾功能较弱人群对重金属长期累积暴露尤其敏感。'
        },
        {
          title: '5. 应停用哪些问题陶瓷烤盘',
          type: 'data',
          boxText: '发现冰裂细纹、粉化哑光釉、内壁剥落或无合规声明的亮色釉面即应淘汰。',
          content: '迎光检查烤盘内壁，避免用开裂老式陶盘或来源不明的彩釉烤盘制作番茄烤菜。'
        },
        {
          title: '6. 更安全的酸性烘烤替代器具',
          type: 'action',
          boxText: '换用 3.3 型高硼硅玻璃烤盘、304/316L 不锈钢烤盘或经认证的纯白瓷器。',
          content: '酸性烤菜冷却后应立即转入玻璃保鲜盒，勿长期滞留在可疑陶瓷烤盘中。'
        }
      ],
      conclusion: 'RASFF 2026.6556 提醒我们：产地不能替代检测。淘汰开片或未认证的粗陶烤盘，酸性烘烤优先选择高硼硅玻璃或 304/316L 不锈钢。',
      faqs: [
        { question: 'RASFF 2026.6556 具体通报了什么？', answer: '2026 年 7 月 23 日德国通报一款葡萄牙产、经荷兰分销的陶瓷烤盘存在砷、铝、铅显著释放。' },
        { question: '欧洲制造是否保证陶瓷绝对无铅无砷？', answer: '不保证。若釉料配方或窑温异常，欧洲制造同样可能出现迁移超标。' },
        { question: '欧盟 84/500/EEC 是否直接规定了砷和铝的限值？', answer: '没有；它主要统一规定铅与镉，砷和铝依据 (EC) 1935/2004 第 3 条及国家/EDQM 评估执法。' },
        { question: '第 3 类陶瓷烹饪器的法定铅镉限值是多少？', answer: '4% 乙酸提取测试中铅 ≤1.5 mg/L、镉 ≤0.1 mg/L。' },
        { question: '烘烤番茄和柑橘菜肴最安全的烤盘是什么？', answer: '3.3 型高硼硅玻璃、钝化 304/316L 不锈钢以及带书面符合性声明的纯白高温釉瓷。' }
      ],
      relatedTools: [
        { name: '产品召回与包装扫描器', url: '/zh-cn/tools/product-recalls-scanner/' },
        { name: '有毒溶出与 PFAS 评分卡', url: '/zh-cn/tools/toxic-leaching-scorecard/' },
        { name: '食品接触化学迁移预测器', url: '/zh-cn/tools/food-contact-migration-predictor/' }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-dishwasher-acidic-descaler-osha-vapor-safety-guide',
      title: '業務用食洗機 酸性デスケーラー安全ガイド：OSHA 1910.1000 蒸気基準・CO₂キャビテーション・NSF 3',
      excerpt: 'リン酸（1 mg/m³ TWA・NIOSH 3 mg/m³ STEL）、塩化水素（5 ppm 上限）、スルファミン酸 SDS 管理、ポンプ気相ロックと FKM 対 NBR シールを解説。',
      date: DATE,
      readTime: '9分で読める',
      author: AUTHOR,
      intro: '硬水スケールは加熱効率を落としノズルを詰まらせますが、誤った酸性洗浄はミスト吸入や激しいキャビテーション、ステンレス孔食を招きます。OSHA 29 CFR 1910.1000 Table Z-1・NIOSH・NSF/ANSI 3 に沿った管理が不可欠です。',
      sections: [
        {
          title: '1. OSHA・NIOSH の検証済み暴露基準',
          type: 'regulation',
          boxText: 'リン酸：1 mg/m³ TWA（OSHA/NIOSH）、3 mg/m³ STEL（NIOSH）、1,000 mg/m³ IDLH。塩化水素：5 ppm 上限。',
          content: 'OSHA 29 CFR 1910.1000 Table Z-1 はリン酸（CAS 7664-38-2）を 1.0 mg/m³ TWA、NIOSH は STEL 3.0 mg/m³・IDLH 1,000 mg/m³ と規定しています。塩化水素（CAS 7647-01-0）には絶対シーリング値 5 ppm（約 7.0 mg/m³）があります。スルファミン酸に独立した Table Z-1 数値 PEL はなく、SDS・労働衛生上は強い刺激物として ≤1.0 mg/m³ を目安に制御します。'
        },
        {
          title: '2. ヒーターを必ず停止する理由（50°C〜55°C 上限）',
          type: 'warning',
          boxText: '65°C〜82°C 運転は揮発性とスルファミン酸熱分解を急増させます。',
          content: '通常温度ではアントワン式に従い酸の蒸気圧が跳ね上がり、30〜45 PSI ノズルが吸入性ミスト（d < 2.5 µm）を生成します。60°C 超ではスルファミン酸の加水分解も進むため、ヒーターを停止し 50°C〜55°C に抑えます。'
        },
        {
          title: '3. CO₂ 発泡と NPSHa キャビテーション崩壊',
          type: 'science',
          boxText: 'CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑ により水垢 1 kg あたり最大 224 L の CO₂ を放出。',
          content: '微細 CO₂ 気泡と高温による蒸気圧上昇が NPSHa を押し下げ、3,450 RPM インペラ内で気泡が激しく崩壊して孔食と気相ロックを引き起こします。'
        },
        {
          title: '4. 塩酸（希塩酸）が SUS304/316 を壊す理由',
          type: 'warning',
          boxText: 'NSF/ANSI 3・DIN 10510 でステンレス洗浄機への塩酸投入は完全禁止。',
          content: '塩化物イオン（Cl⁻）が Cr₂O₃ 不働態皮膜を破壊し、短時間で孔食と応力腐食割れ（SCC）を引き起こします。'
        },
        {
          title: '5. ポンプシール材質：FKM バイトン / 過酸化物 EPDM 対 NBR',
          type: 'data',
          boxText: '汎用 NBR は高温強酸（pH < 2.0）で 65 から 90 Shore A 超へ急硬化します。',
          content: 'NBR やシリコーンは 50〜100 サイクルで亀裂・漏洩の恐れがあるため、FKM バイトンまたは過酸化物加硫 EPDM を指定してください。'
        },
        {
          title: '6. 負圧排気・保護具・真水フラッシュ手順',
          type: 'action',
          boxText: '-15〜-20 Pa 負圧排気（350〜500 CFM/開口）と十分な真水すすぎを徹底。',
          content: '排気ファンの稼働とフィルター清掃を確認し、ゴーグル・耐薬品手袋・エプロン（必要に応じ防毒マスク）を着用。循環後は真水で完全排水・すすぎを行ってください。'
        }
      ],
      conclusion: '業務用スケール除去の安全は、ヒーター停止（50°C〜55°C）・負圧排気・FKM/EPDM シール・塩酸厳禁・真水フラッシュの徹底で確保できます。',
      faqs: [
        { question: 'リン酸ミストの OSHA PEL は？', answer: 'Table Z-1 で 8時間 TWA 1.0 mg/m³（CAS 7664-38-2）。NIOSH STEL 3.0 mg/m³、IDLH 1,000 mg/m³ です。' },
        { question: 'スルファミン酸に独立した OSHA Table Z-1 数値 PEL はありますか？', answer: 'ありません。SDS・労働衛生基準に基づき強い刺激物として ≤1.0 mg/m³ を目安に管理します。' },
        { question: 'なぜ塩酸の使用は禁止されていますか？', answer: 'NSF/ANSI 3 と DIN 10510 に反し、塩化物イオンが SUS304/316 皮膜を破壊して孔食・SCC や 5 ppm 上限超過を招きます。' },
        { question: 'スケール除去時の適正水温は？', answer: 'ヒーターを切り 50°C〜55°C に保ってください。' },
        { question: '耐酸性に優れたポンプシール材は？', answer: 'FKM（バイトン）フッ素ゴムおよび過酸化物加硫 EPDM です。' }
      ],
      relatedTools: [
        { name: '業務用食洗機 酸性デスケーラーモデラー', url: '/ja/tools/commercial-dishwasher-acidic-descaler-modeler/' },
        { name: 'スチコン洗浄＆酸エアロゾルモデラー', url: '/ja/tools/commercial-combi-oven-descaling-modeler/' },
        { name: '洗剤混用危険チェッカー', url: '/ja/tools/cleaner-mixing-danger-checker/' }
      ]
    },
    {
      slug: 'serving-spoon-aluminium-nickel-rasff-2026-7016-bbq-plates-2026-3907-guide',
      title: 'サービングスプーンのアルミ・ニッケル溶出とBBQプレート警戒：EU RASFF 2026.7016・2026.3907（EDQM 2024）',
      excerpt: 'スロバキア発 RASFF 2026.7016（スプーンのアルミ・ニッケル溶出）とベルギー発 2026.3907（アルミBBQプレート）を EDQM 第2版（2024）基準で解説。',
      date: DATE,
      readTime: '8分で読める',
      author: AUTHOR,
      intro: '2026 年の EU RASFF 通報は金属製カトラリーやグリル皿の管理の重要性を示しました。2026 年 8 月 7 日にスロバキアが 2026.7016（ドイツ経由の中国製サービングスプーンからアルミ・ニッケル溶出）、5 月 4 日にベルギーが 2026.3907（欧州 5 か国流通のアルミ BBQ プレート）を通知しています。',
      sections: [
        {
          title: '1. EU RASFF 2026.7016（2026年8月7日）：アルミ＆ニッケル溶出',
          type: 'warning',
          boxText: 'スロバキアで消費者リコール・注意喚起、ドイツで販売禁止措置。',
          content: '食品擬似溶媒試験で中国製・ドイツ経由のサービングスプーンから基準を超えるアルミニウムとニッケルの溶出が検出されました。'
        },
        {
          title: '2. EU RASFF 2026.3907（2026年5月4日）：BBQプレートが 5 か国へ流通',
          type: 'warning',
          boxText: 'オーストリア、フィンランド、フランス、ドイツ、オランダに流通。',
          content: 'ベルギーが中国製アルミ BBQ プレートのアルミニウム過剰溶出を通知しました。高温・塩分・レモン汁の組み合わせは溶出を大きく加速させます。'
        },
        {
          title: '3. EDQM 第2版（2024）/ CM/Res(2020)9 の溶出限度値（SRL）',
          type: 'regulation',
          boxText: '食品1kgあたり：アルミ 5.0 mg · ニッケル 0.14 mg · 三価クロム 1.0 mg · マンガン 0.55 mg。',
          content: '2024 年改訂の EDQM 第2版では、アルミ 5 mg/kg、ニッケル 0.14 mg/kg、Cr(III) 1 mg/kg（旧総クロム 0.250 mg/kg から移行）、マンガン 0.55 mg/kg（旧 1.8 mg/kg から大幅強化）が定められています。'
        },
        {
          title: '4. 酸・塩分・高温が金属溶出を進める機構',
          type: 'science',
          boxText: 'トマトや柑橘系マリネ・塩分は不働態化されていない金属表面を溶解させます。',
          content: '熱い酸味スープにスプーンを長時間差し置いたり、薄いアルミ皿の上でレモン漬け食材を焼くと金属イオン移行が急増します。'
        },
        {
          title: '5. より安全なスプーン＆グリル皿の選び方',
          type: 'data',
          boxText: '刻印のある 304（18/8）・316L、ニッケル過敏症なら 430（18/0）を選択。',
          content: '鋼種不明の安価な輸入カトラリーを避け、信頼できる 304/316L ステンレスや硬質木製スプーン、BBQ には 304 網バスケットや鋳鉄を使用しましょう。'
        },
        {
          title: '6. 家庭でのチェックリスト',
          type: 'action',
          boxText: '劣化・無刻印カトラリーを廃棄し、酸性食材を裸のアルミ皿に載せない。',
          content: '腐食・変色した金属器具を整理し、リコール情報を確認の上で日常の取り分け道具を 304/316 ステンレスまたは木材へ切り替えましょう。'
        }
      ],
      conclusion: 'RASFF 2026.7016 と 2026.3907 は金属製品の鋼種確認の大切さを示しています。EDQM 2024 基準を踏まえ、薄いアルミでの酸性調理を避けることが有効です。',
      faqs: [
        { question: 'RASFF 2026.7016 の内容は？', answer: '2026年8月7日、スロバキアがドイツ経由・中国製サービングスプーンからのアルミとニッケル過剰溶出を通知し、リコール・販売禁止となりました。' },
        { question: 'RASFF 2026.3907 の流通国は？', answer: 'ベルギーが2026年5月4日に通知し、オーストリア・フィンランド・フランス・ドイツ・オランダに流通していました。' },
        { question: 'EDQM 2024 の主な限度値は？', answer: 'アルミ 5 mg/kg、ニッケル 0.14 mg/kg、Cr(III) 1 mg/kg、マンガン 0.55 mg/kg です。' },
        { question: 'なぜ総クロムから Cr(III) へ変更されましたか？', answer: '価数ごとの最新毒性評価（EFSA 等）を反映するためです。' },
        { question: 'マリネ食材の BBQ に安全な代替品は？', answer: '304（18/8）ステンレス製グリルバスケットやシーズニング済み鋳鉄パンです。' }
      ],
      relatedTools: [
        { name: '製品リコール＆包装スキャナー', url: '/ja/tools/product-recalls-scanner/' },
        { name: 'アルミホイル酸溶出シミュレーター', url: '/ja/tools/aluminum-foil-acidic-leaching-simulator/' },
        { name: 'ステンレス重金属溶出モデラー', url: '/ja/tools/stainless-steel-heavy-metal-leaching-modeler/' }
      ]
    },
    {
      slug: 'ceramic-baking-dish-arsenic-lead-aluminium-rasff-2026-6556-safety-guide',
      title: '陶器耐熱皿のヒ素・鉛・アルミ溶出警戒：EU RASFF 2026.6556 と 84/500/EEC ガイド',
      excerpt: '2026年7月23日にドイツが通知した RASFF 2026.6556（ポルトガル産・オランダ経由陶器耐熱皿）のヒ素・アルミ・鉛溶出リスクと EU 規制を解説。',
      date: DATE,
      readTime: '8分で読める',
      author: AUTHOR,
      intro: '欧州製陶器であれば重金属の心配がないとは限りません。2026年7月23日、ドイツは EU RASFF 2026.6556 として、ポルトガル産・オランダ経由の陶器製耐熱ベーキングディッシュからヒ素・アルミニウム・鉛が有意に溶出したと通知しました。',
      sections: [
        {
          title: '1. EU RASFF 2026.6556（2026年7月23日）：3元素の溶出通知',
          type: 'warning',
          boxText: 'ドイツがポルトガル産陶器耐熱皿（オランダ経由）のヒ素・アルミ・鉛溶出を通知。',
          content: '安全性を左右するのは原産国名ではなく釉薬配合と焼成管理であることを示す事例です。'
        },
        {
          title: '2. オーブン加熱が溶出を強める理由',
          type: 'science',
          boxText: '180°C〜220°C・45〜90分の長時間加熱とトマト等の酸性ソースがイオン交換を加速。',
          content: '貫入（細かいヒビ）があると内部素地まで酸が浸透し、冷却・冷蔵保管で移行量がさらに増えます。'
        },
        {
          title: '3. EU 指令 84/500/EEC と規則 (EC) 1935/2004 の違い',
          type: 'regulation',
          boxText: '84/500/EEC は鉛・カドミウムを規定。ヒ素・アルミは 1935/2004 第3条等で評価。',
          content: '指令 84/500/EEC（2005/31/EC改正）のカテゴリ3（調理用・3L超）は 4% 酢酸試験で鉛 1.5 mg/L・カドミウム 0.1 mg/L が上限です。ヒ素やアルミは同指令に統一数値がなく、規則 (EC) 1935/2004 第3条や各国/EDQM 評価で対応されます。'
        },
        {
          title: '4. 複合的な重金属曝露リスク',
          type: 'warning',
          boxText: '鉛や無機ヒ素は味や匂いを変えずに体内へ蓄積します。',
          content: '特に乳幼児・妊婦では慢性的な微量摂取の抑制が重要です。'
        },
        {
          title: '5. 使用を控えるべき陶器の特徴',
          type: 'data',
          boxText: '貫入・チョーク状の艶消し・内側の欠け・適合宣言のない鮮烈な色釉。',
          content: '斜め光を当てて内面を確認し、ひび割れたアンティーク皿や未検証の陶器での酸性オーブン料理を避けましょう。'
        },
        {
          title: '6. 安全な耐熱皿への切り替え',
          type: 'action',
          boxText: 'ホウケイ酸ガラス（3.3型）、304/316L ステンレス、認証済み白磁が推奨。',
          content: '余ったトマト系料理は速やかにガラス保存容器へ移し替えて冷蔵してください。'
        }
      ],
      conclusion: 'RASFF 2026.6556 は原産国を問わず釉薬の品質検証が重要であることを示しています。貫入のある器を避け、酸性オーブン料理にはホウケイ酸ガラスや 304/316L ステンレスを選びましょう。',
      faqs: [
        { question: 'RASFF 2026.6556 で何が通知されましたか？', answer: '2026年7月23日にドイツがポルトガル産・オランダ経由の陶器製耐熱皿からヒ素・アルミ・鉛が溶出したと通知しました。' },
        { question: '欧州製なら無鉛・無ヒ素が保証されますか？', answer: 'いいえ。焼成温度や釉薬調合の不良はどの地域でも起こり得ます。' },
        { question: '84/500/EEC はヒ素とアルミも直接制限していますか？', answer: 'いいえ。統一値は鉛・カドミウムのみで、ヒ素・アルミは規則 (EC) 1935/2004 第3条等で管理されます。' },
        { question: 'カテゴリ3陶器調理器の鉛・カドミウム上限は？', answer: '4% 酢酸試験で鉛 1.5 mg/L、カドミウム 0.1 mg/L です。' },
        { question: 'トマトや柑橘オーブン料理に最も安全な素材は？', answer: 'ホウケイ酸ガラス（3.3型）、不働態化 304/316L ステンレス、適合試験済み白磁です。' }
      ],
      relatedTools: [
        { name: '製品リコール＆包装スキャナー', url: '/ja/tools/product-recalls-scanner/' },
        { name: '有毒溶出＆PFASスコアカード', url: '/ja/tools/toxic-leaching-scorecard/' },
        { name: '食品接触化学物質移行予測器', url: '/ja/tools/food-contact-migration-predictor/' }
      ]
    }
  ]
};

const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const LATEX_RE = /\$\$|\\frac\{|\\times\s|\\alpha|\\beta|\\mu(?![a-z])|\\sigma|\\theta|\\Delta/;

for (const lang of LANGS) {
  const rel = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const fullPath = path.join(ROOT, rel);
  const existing = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const toAdd = GUIDES[lang];

  if (!Array.isArray(toAdd) || toAdd.length !== 3) {
    throw new Error(`Expected 3 guides for ${lang}`);
  }

  let added = 0;
  for (const guide of toAdd) {
    if (LATEX_RE.test(JSON.stringify(guide))) {
      throw new Error(`Raw LaTeX detected in ${lang}/${guide.slug}`);
    }
    const idx = existing.findIndex((g) => g.slug === guide.slug);
    if (idx >= 0) {
      existing[idx] = guide;
    } else {
      existing.push(guide);
      added++;
    }
  }

  fs.writeFileSync(fullPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`✅ ${rel}: added=${added}, total=${existing.length}`);
}

console.log('\n🎉 Wave 120 multilingual safety guides build complete (179 -> 182 / 5 languages).');
