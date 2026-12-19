#!/usr/bin/env node
/**
 * Wave 118 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (176 -> 179 / 895 localized articles):
 *   1. commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide
 *   2. ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide
 *   3. town-food-service-aluminum-saucepan-lead-recall-safety-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-19';
const AUTHOR = 'IsItKitchenSafe';

const GUIDES = {
  en: [
    {
      slug: 'commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide',
      title: 'Commercial Dishwasher Rinse Aid, Alcohol Ethoxylates & Gut Barrier Safety Guide (JACI 2023)',
      excerpt: 'Peer-reviewed analysis of Ogulur et al. (2023, JACI 151(2):469-484, PMID: 36464527) on alcohol ethoxylate surfactant carryover, NSF/ANSI 3 rapid warewashing, FDA 21 CFR § 178.1010, and EU Detergents Regulation (EC) No 648/2004.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'Restaurants, cafeterias, and hospital kitchens run commercial dishwashers through 60-to-90-second wash-and-rinse cycles to keep service moving. To achieve spot-free flash drying, automated dosing pumps inject concentrated rinse aids—typically formulated with non-ionic alcohol ethoxylates (AEOs)—into the final 82°C–85°C (180°F–185°F) rinse without a secondary potable water flush. Landmark laboratory work by Ogulur et al. (2023) at the Swiss Institute of Allergy and Asthma Research (SIAF), published in the Journal of Allergy and Clinical Immunology (151(2):469–484, PMID: 36464527, DOI: 10.1016/j.jaci.2022.10.020), raised sharp questions about what those dried surfactant residues do to the human intestinal epithelial barrier.',
      sections: [
        {
          title: '1. What Ogulur et al. (2023, JACI / PMID: 36464527) Actually Tested',
          type: 'science',
          boxText: 'Alcohol ethoxylates at dilutions of 1:20,000 to 1:40,000 disrupted tight junctions and reduced TEER in human intestinal organoid models.',
          content: 'Led by Prof. Cezmi Akdis at SIAF (University of Zurich), researchers exposed human gastrointestinal epithelial cell monolayers and gut-on-a-chip intestinal organoids to commercial and domestic dishwasher detergents and rinse aids across serial dilutions. Detergents alone showed limited toxicity at real-world dilutions, whereas commercial rinse aids—specifically their alcohol ethoxylate non-ionic surfactants—triggered epithelial cell death, loss of transepithelial electrical resistance (TEER), cleavage of tight junction proteins (claudin-1 and ZO-1), and inflammatory cytokine signaling even at 1:20,000 to 1:40,000 dilutions.'
        },
        {
          title: '2. Why Commercial 60–90s Cycles Leave Higher Carryover Than Home Dishwashers',
          type: 'warning',
          boxText: 'Most commercial hood, flight, and bar glasswashers omit a dedicated clean-water rinse after injecting chemical rinse aid.',
          content: 'Under NSF/ANSI Standard 3 (Commercial Warewashing Equipment), high-temperature commercial machines rely on a final hot sanitizing rinse of at least 180°F (82°C) manifold temperature to reach 160°F (71°C) on utensil surfaces in seconds. Because throughput prioritizes instant evaporative drying, surfactant rinse aid evaporates directly onto the plate. By contrast, domestic residential dishwashers run 90-to-180-minute cycles with multiple freshwater fill-and-drain stages, reducing residual surface concentrations substantially compared with commercial flash-dry machines.'
        },
        {
          title: '3. Regulatory Context: FDA 21 CFR § 178.1010 & EU Regulation (EC) No 648/2004',
          type: 'regulation',
          boxText: 'Sanitizers and surfactants fall under separate indirect-additive, biodegradability, and warewashing equipment rules.',
          content: 'In the United States, FDA 21 CFR § 178.1010 governs chemical sanitizing solutions (chlorine, iodine, quaternary ammonium) permitted on food-contact surfaces, while rinse-aid surfactants are evaluated under indirect food-additive frameworks and equipment sanitation performance falls under NSF/ANSI 3. In Europe, Regulation (EC) No 648/2004 (the EU Detergents Regulation) mandates ultimate aerobic biodegradability for surfactants including alcohol ethoxylates, limits phosphorus content, and requires ingredient data-sheet disclosure—though it does not currently set a finished-plate residue cap tied to organoid TEER assays.'
        },
        {
          title: '4. Dishware Materials That Retain the Most Surfactant Film',
          type: 'data',
          boxText: 'Hydrophobic silicone, melamine resin, and scratched polypropylene trap significantly more amphiphilic surfactant than glazed porcelain or 18/10 stainless steel.',
          content: 'Alcohol ethoxylates combine a fat-soluble alkyl tail with a water-soluble polyoxyethylene head. Smooth vitrified ceramic and passivated stainless steel resist strong adsorption, whereas hydrophobic polymers—especially soft food-grade silicone baby plates, cafeteria melamine trays, and abraded polypropylene containers—bind surfactant molecules inside micro-scratches and polymer networks. Hot acidic beverages (coffee, tea, tomato soup) and fatty meals then extract those dried films far more efficiently than cold dry foods.'
        },
        {
          title: '5. Clinical Nuance: Who Should Take Extra Precautions?',
          type: 'tip',
          boxText: 'Organoid findings are mechanistic—not direct clinical proof of human disease—but justify practical precautions for sensitive guts.',
          content: 'Important scientific context: in vitro intestinal organoid assays do not replicate full gastric mucus dilution, bile buffering, digestive dilution, or epithelial turnover in living humans. Still, researchers highlight that individuals with pre-existing barrier fragility—such as Crohn’s disease, ulcerative colitis, celiac disease, eosinophilic esophagitis, or infants under age three—benefit from sensible, zero-cost reductions in avoidable chemical rinse-aid carryover while larger human exposure studies continue.'
        },
        {
          title: '6. Four Practical Steps to Cut Rinse-Aid Carryover Immediately',
          type: 'action',
          boxText: 'Quickly rinsing dining-out glassware or swapping home rinse aid for 5% white vinegar / 10% citric acid removes most avoidable residue.',
          content: 'First, rinse or wipe drinking glasses and cutlery with potable water or a clean napkin before eating in restaurants or cafeterias. Second, never wash infant silicone suction bowls or plastic sippy cups in high-speed commercial machines—hand-wash with fragrance-free soap and running water. Third, institutional kitchens can specify dishwashers equipped with a secondary potable freshwater rinse or verify peristaltic dosing calibration. Fourth, in home dishwashers, replace synthetic rinse aids with 5% food-grade distilled white vinegar or a 10% citric acid solution (check gasket compatibility in your appliance manual).'
        }
      ],
      conclusion: 'Ogulur et al. (2023, JACI, PMID: 36464527) opened an important evidence-based conversation around commercial rinse-aid alcohol ethoxylates and intestinal barrier biology. While in vitro thresholds should be interpreted alongside real-world human dilution, quick potable-water rinsing, keeping infant silicone out of commercial flash-dry machines, and tuning home rinse choices give families practical protection today.',
      faqs: [
        {
          question: 'What did Ogulur et al. (2023, JACI, PMID: 36464527) identify as the main culprit in rinse aids?',
          answer: 'The Swiss SIAF study identified alcohol ethoxylates—non-ionic surfactants added to commercial dishwasher rinse aids for spot-free flash drying—as the component responsible for lowering TEER, disrupting tight junction proteins (claudin-1 and ZO-1), and triggering cell death in human intestinal organoids at dilutions of 1:20,000 to 1:40,000.'
        },
        {
          question: 'Are commercial dishwashers legally required to rinse off chemical rinse aid with fresh water?',
          answer: 'No. Under NSF/ANSI Standard 3 and commercial hospitality workflows, high-speed 60-to-90-second machines typically terminate immediately after the hot rinse-aid spray so plates flash-dry rapidly without manual toweling.'
        },
        {
          question: 'Does EU Regulation (EC) No 648/2004 ban alcohol ethoxylates in dishwasher rinse aids?',
          answer: 'No. Regulation (EC) No 648/2004 requires surfactants like alcohol ethoxylates to meet ultimate aerobic biodegradability standards and sets ingredient disclosure and phosphate limits, rather than banning alcohol ethoxylates outright.'
        },
        {
          question: 'Does the JACI 2023 organoid study prove restaurant dishes cause inflammatory bowel disease?',
          answer: 'No. It provides strong mechanistic laboratory evidence in human intestinal organoid models, not a randomized clinical trial proving direct causation in humans. However, low-effort exposure reductions are prudent for IBD, celiac, and pediatric households.'
        },
        {
          question: 'What are the safest low-residue alternatives to synthetic rinse aid at home?',
          answer: 'Using extra-rinse cycles with plain potable water, hand-rinsing silicone and plastic items, or using a diluted food-grade citric acid (10%) or distilled white vinegar (5%) rinse—if approved by your dishwasher manufacturer—avoids synthetic alcohol ethoxylate carryover.'
        }
      ],
      relatedTools: [
        { name: 'Commercial Dishwasher Rinse Aid & Gut Barrier Modeler', url: '/tools/commercial-dishwasher-rinse-aid-modeler/' },
        { name: 'Dishwasher Thermal Sanitization (NSF/ANSI 184) Calculator', url: '/tools/dishwasher-thermal-sanitize-calculator/' },
        { name: 'Commercial Cookware NSF/ANSI Inspector', url: '/tools/commercial-cookware-nsf-inspector/' }
      ]
    },
    {
      slug: 'ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide',
      title: 'Ceramic Plates Lead & Cadmium Alerts: EU RASFF 2026.6316 & 2026.4680 (84/500/EEC Guide)',
      excerpt: 'Analysis of EU RASFF 2026.6316 (cadmium in ceramic plates, Germany) and serious-risk alert 2026.4680 (lead & cadmium across 11+ EU states, Poland) alongside Directive 84/500/EEC and 2005/31/EC limits.',
      date: DATE,
      readTime: '8 min read',
      author: AUTHOR,
      intro: 'Decorative glazes and bright red, orange, or yellow pigments make ceramic plates and glassware attractive—yet improperly fired glazes remain one of the most frequent sources of heavy-metal migration into acidic foods. In mid-2026, two European Rapid Alert System for Food and Feed (RASFF) notifications underscored that risk: Germany reported notification 2026.6316 (July 15, 2026) for cadmium migration from Chinese ceramic plates, following Poland’s serious-risk alert 2026.4680 (May 28, 2026) involving both lead and cadmium migration distributed across 11 or more European countries.',
      sections: [
        {
          title: '1. EU RASFF 2026.6316 (July 15, 2026): Cadmium From Ceramic Plates',
          type: 'warning',
          boxText: 'Germany notified EU RASFF 2026.6316 after market testing detected cadmium migrating from ceramic plates originating in China.',
          content: 'Cadmium-based pigments produce vivid glossy reds, oranges, and yellows on glazed tableware. When kiln firing temperatures run too low or acidic flux ratios are misformulated, cadmium ions are poorly bound inside the silicate glass matrix. Once hot vinegar, tomato sauce, or citrus juice touches the surface, cadmium leaches directly into the meal—prompting Germany’s July 15, 2026 RASFF notification (2026.6316).'
        },
        {
          title: '2. EU RASFF 2026.4680 (May 28, 2026): Serious-Risk Lead & Cadmium Across 11+ Countries',
          type: 'warning',
          boxText: 'Poland’s serious-risk notification 2026.4680 flagged lead and cadmium migration from glass/ceramic food-contact items distributed across at least 11 EU states.',
          content: 'On May 28, 2026, Poland escalated RASFF 2026.4680 as a serious risk after finding elevated lead and cadmium migration from food-contact glass/ceramic tableware originating in China. Distribution tracking spanned Austria, Bulgaria, Croatia, Czechia, Germany, Hungary, Italy, the Netherlands, Portugal, Romania, and Slovenia—illustrating how a single decorative glaze batch can rapidly reach millions of households through discount retail chains and cross-border marketplaces.'
        },
        {
          title: '3. Legal EU Limits: Directive 84/500/EEC & 2005/31/EC Migration Caps',
          type: 'regulation',
          boxText: 'Flat plates (Category 1): 0.8 mg/dm² lead and 0.07 mg/dm² cadmium. Fillable cups/bowls (Category 2): 4.0 mg/L lead and 0.3 mg/L cadmium.',
          content: 'Under Council Directive 84/500/EEC as amended by Commission Directive 2005/31/EC, ceramic articles must pass 4% acetic acid extraction testing across three defined geometries. Category 1 (flat or shallow items up to 25 mm internal depth, such as dinner plates) is capped at 0.8 mg/dm² for lead and 0.07 mg/dm² for cadmium. Category 2 (fillable vessels deeper than 25 mm, such as mugs and bowls) is capped at 4.0 mg/L for lead and 0.3 mg/L for cadmium. Category 3 (cooking ware and storage vessels over 3 liters) is capped at 1.5 mg/L for lead and 0.1 mg/L for cadmium. Directive 2005/31/EC also requires a written Declaration of Compliance (DoC) through the trade chain.'
        },
        {
          title: '4. Why Acid, Heat, and Dishwashing Accelerate Heavy-Metal Leaching',
          type: 'science',
          boxText: 'Citric acid, vinegar, coffee, and tomato sauce dissolve lead and cadmium ions from crazed or overglaze-decorated ceramics.',
          content: 'Lead and cadmium sit inside glassy glazes as trapped cations. High temperatures, prolonged contact times (such as storing leftovers overnight on a decorated plate), and low-pH foods (pH below 4.5) trigger ion-exchange reactions that pull metals out of the glaze. Over time, abrasive scouring pads and alkaline dishwasher detergents etch microscopic crazing lines and erode bright overglaze decals, multiplying leaching rates on older or chipped dinnerware.'
        },
        {
          title: '5. How to Spot High-Risk Dinnerware at Home & in Stores',
          type: 'data',
          boxText: 'Treat vintage, souvenir, hand-painted, brightly rimmed, or chalky-glazed plates as decorative-only unless lab-certified lead-free.',
          content: 'At-home swab tests can miss low-level chronic leaching or false-negative deep glazes, so inspect visually and buy smart: avoid brightly colored red/orange/yellow interior surfaces on unbranded imports, never serve hot soup or citrus in chipped or crazed vintage bowls, verify written Declarations of Compliance or Proposition 65 / FDA Compliance Policy Guide compliance for tableware, and prefer plain white vitrified porcelain, tempered glass, or passivated stainless steel for acidic daily meals.'
        },
        {
          title: '6. Safe Replacement Checklist for Everyday Family Plates',
          type: 'action',
          boxText: 'Retire crazed or brightly painted imported plates from microwave and acidic-food duty; reserve clear white glaze or tempered glass for daily dining.',
          content: 'First, move unverified decorative or souvenir plates to wall display only. Second, never microwave food on antique, cracked, or uncertified painted ceramics. Third, verify current EU RASFF and national recall lists when buying bulk discount sets. Fourth, use plain undyed vitrified porcelain, borosilicate or clear soda-lime glass, or 304 stainless steel plates for toddlers and pregnant family members, who face the highest neurotoxic and renal vulnerability to lead and cadmium.'
        }
      ],
      conclusion: 'EU RASFF notifications 2026.6316 and 2026.4680 show that lead and cadmium migration from decorative ceramic and glass tableware remains an active 2026 enforcement priority. Knowing Directive 84/500/EEC limits and switching daily acidic meals to plain vitrified white porcelain, clear glass, or stainless steel keeps cumulative heavy-metal exposure minimal.',
      faqs: [
        {
          question: 'What did EU RASFF alert 2026.6316 flag on July 15, 2026?',
          answer: 'Germany issued RASFF notification 2026.6316 on July 15, 2026 after detecting cadmium migration exceeding food-contact safety expectations from ceramic plates originating in China.'
        },
        {
          question: 'Why was EU RASFF 2026.4680 classified as a serious risk?',
          answer: 'On May 28, 2026, Poland reported lead and cadmium migration from glass/ceramic food-contact items from China distributed across at least 11 European countries, prompting a serious-risk classification because both metals bioaccumulate with toxic neurological and kidney effects.'
        },
        {
          question: 'What are the legal EU lead and cadmium limits for flat ceramic plates?',
          answer: 'Under Directive 84/500/EEC (amended by 2005/31/EC), Category 1 flatware (internal depth up to 25 mm) may release no more than 0.8 mg/dm² of lead and 0.07 mg/dm² of cadmium.'
        },
        {
          question: 'Why do cups, mugs, and cookware have different units (mg/L) than flat plates (mg/dm²)?',
          answer: 'Flat plates cannot be filled with a measurable volume, so migration is measured per surface area (mg/dm²). Fillable vessels deeper than 25 mm (Category 2: 4.0 mg/L Pb, 0.3 mg/L Cd) and cooking ware over 3 L (Category 3: 1.5 mg/L Pb, 0.1 mg/L Cd) are measured by liquid volume.'
        },
        {
          question: 'Can you reliably remove lead or cadmium risk by washing a plate in the dishwasher?',
          answer: 'No. Repeated alkaline dishwasher cycles actually etch and degrade decorative overglazes, which can increase heavy-metal release over time rather than sealing it in.'
        }
      ],
      relatedTools: [
        { name: 'Kitchenware Toxic Leaching & PFAS Scorecard', url: '/tools/toxic-leaching-scorecard/' },
        { name: 'Product Recalls & Packaging Scanner', url: '/tools/product-recalls-scanner/' },
        { name: 'Food Contact Chemical Migration Predictor', url: '/tools/food-contact-migration-predictor/' }
      ]
    },
    {
      slug: 'town-food-service-aluminum-saucepan-lead-recall-safety-guide',
      title: 'Town Food Service Aluminum Saucepan Lead Recall (FDA Dec 2025): SKUs & Commercial Swap Guide',
      excerpt: 'Complete FDA recall breakdown for Town Food Service Equipment Co. 1–3 qt aluminum saucepans (Items 35400–35403, SKUs 843784003559–843784003580) distributed across 34 U.S. states, Puerto Rico, and Quebec City.',
      date: DATE,
      readTime: '8 min read',
      author: AUTHOR,
      intro: 'Commercial restaurants and home cooks often assume heavy riveted metal saucepans sold through foodservice distributors are automatically free of heavy metals. In December 2025, an FDA sampling program proved why routine verification matters: Brooklyn-based Town Food Service Equipment Co., Inc. recalled four sizes of aluminum saucepans (1 qt, 1.5 qt, 2 qt, and 3 qt) after laboratory testing revealed leachable lead capable of contaminating food. Distributed between January 1, 2023 and November 30, 2025 across 34 U.S. states, Puerto Rico, and Quebec City, Canada, the recall highlights how recycled or impure aluminum alloys pose silent heavy-metal hazards.',
      sections: [
        {
          title: '1. Exact Recalled Models, Item Numbers & UPC/SKUs',
          type: 'warning',
          boxText: 'Check interior volume graduations and plated steel riveted handles against Items 35400, 35401, 35402, and 35403.',
          content: 'The December 12, 2025 recall announcement covers four aluminum saucepans featuring indented interior capacity markings and riveted plated-steel handles: 1 Quart Aluminum Saucepan (Item 35400, SKU 843784003559), 1.5 Quart (Item 35401, SKU 843784003566), 2 Quart (Item 35402, SKU 843784003573), and 3 Quart (Item 35403, SKU 843784003580). Recall tracking indicates initiation steps began in October 2025 ahead of the broad December public alert.'
        },
        {
          title: '2. Geographic Distribution Window (2023–2025)',
          type: 'data',
          boxText: 'Shipped Jan 1, 2023 – Nov 30, 2025 to restaurants, supply houses, and retail buyers across 34 U.S. states, Puerto Rico & Quebec City.',
          content: 'Because commercial foodservice distributors sell both to independent restaurants and walk-in residential shoppers, recalled saucepans frequently end up far beyond restaurant lines—in catering vans, church kitchens, food trucks, and home pantries. Any buyer who purchased unbranded or Town-branded graduated aluminum saucepans during 2023–2025 should audit SKU receipts and handle stampings immediately.'
        },
        {
          title: '3. Why Impure Aluminum Alloys Leach Lead Into Sauces',
          type: 'science',
          boxText: 'Acidic simmering sauces (tomato, vinegar, citrus, wine) dissolve unpassivated lead impurities straight from scrap-smelted aluminum.',
          content: 'Food-grade wrought aluminum (such as certified 3003/3004 alloys) tightly restricts lead trace levels. However, when secondary or scrap-metal feedstocks are inadequately refined or poorly controlled overseas, lead accumulates along metallic grain boundaries. During simmering—especially with acidic reductions, marinara, broth, or salted water—heat and low pH strip the protective alumina film and release dissolved lead ions directly into the sauce.'
        },
        {
          title: '4. Health Risks of Chronic Dietary Lead Exposure',
          type: 'warning',
          boxText: 'There is no safe blood lead level—infants, young children, and pregnant individuals face irreversible neurodevelopmental harm.',
          content: 'Unlike acute microbial foodborne illness, lead exposure from cookware rarely alters taste, color, or odor. Repeated consumption of sauces prepared in lead-leaching pans elevates blood lead levels over weeks and months, risking developmental delays, reduced IQ, learning difficulties, hypertension, and kidney damage. Commercial kitchens serving children, schools, or healthcare patients face heightened liability and public-health stakes.'
        },
        {
          title: '5. Immediate Action Steps & Disposal Warning',
          type: 'regulation',
          boxText: 'Stop using immediately, do NOT donate or resell, and return to the place of purchase for a refund (718-388-5650).',
          content: 'FDA guidance directs both businesses and home consumers to immediately remove recalled aluminum saucepans from food preparation and storage. Never donate, refurbish, or give away lead-contaminated cookware to thrift stores or community kitchens. Return affected units to the original distributor or retailer for a full refund, or contact Town Food Service Equipment Co. at 718-388-5650 (Mon–Fri, 9:00 AM–5:00 PM EST).'
        },
        {
          title: '6. Upgrading Commercial & Home Saucepans Safely',
          type: 'action',
          boxText: 'Replace bare unverified aluminum saucepans with NSF-listed 18-8 / 304 tri-ply stainless steel for all acidic and daily reductions.',
          content: 'When replacing bare aluminum saucepans—especially for tomato sauces, vinegar glazes, and high-frequency batch prep—select NSF/ANSI 2–certified tri-ply 304 (18-8) stainless steel with an encapsulated aluminum core (so food contacts only inert chromium-oxide-passivated steel). Always request manufacturer alloy traceability or FDA/NSF documentation when sourcing budget commercial cookware from unfamiliar importers.'
        }
      ],
      conclusion: 'The FDA’s December 2025 Town Food Service aluminum saucepan recall reinforces a simple rule for both restaurant operators and home cooks: unverified bare aluminum alloys can hide leachable lead, especially during acidic simmering. Check Items 35400–35403 immediately, never donate recalled pans, and standardize acidic sauce prep on certified 304 stainless steel.',
      faqs: [
        {
          question: 'Which Town Food Service aluminum saucepans were recalled for lead?',
          answer: 'Four sizes sold with interior indented graduations and riveted plated-steel handles: 1 qt (Item 35400 / SKU 843784003559), 1.5 qt (35401 / 843784003566), 2 qt (35402 / 843784003573), and 3 qt (35403 / 843784003580).'
        },
        {
          question: 'When and where were the recalled saucepans distributed?',
          answer: 'They were distributed from January 1, 2023 through November 30, 2025 across 34 U.S. states, Puerto Rico, and Quebec City, Canada, with the FDA announcement published on December 12, 2025.'
        },
        {
          question: 'Can I still use a recalled aluminum saucepan for boiling plain water or steaming?',
          answer: 'No. The FDA instructs businesses and consumers to immediately stop using recalled lead-leaching cookware for any cooking or food storage, and not to donate or pass it along.'
        },
        {
          question: 'How do consumers contact Town Food Service for refund details?',
          answer: 'Affected buyers should return the pans to the place of purchase for a refund or contact Town Food Service Equipment Co., Inc. at 718-388-5650 (Monday–Friday, 9:00 AM to 5:00 PM EST).'
        },
        {
          question: 'What is the safest saucepan replacement for simmering tomato or acidic sauces?',
          answer: 'Tri-ply 304 (18-8) stainless steel saucepans—ideally NSF/ANSI Standard 2 certified for commercial kitchens—deliver fast even heating from an enclosed aluminum core while exposing food solely to corrosion-resistant stainless steel.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls & Packaging Scanner', url: '/tools/product-recalls-scanner/' },
        { name: 'Kitchenware Toxic Leaching & PFAS Scorecard', url: '/tools/toxic-leaching-scorecard/' },
        { name: 'Safe Kitchenware Material Swap Calculator', url: '/tools/material-swap-calculator/' }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide',
      title: 'Abrillantador de Lavavajillas Comercial, Etoxilados de Alcohol y Barrera Intestinal (JACI 2023)',
      excerpt: 'Análisis científico de Ogulur et al. (2023, JACI 151(2):469-484, PMID: 36464527) sobre residuos de etoxilados de alcohol, NSF/ANSI 3, FDA 21 CFR § 178.1010 y el Reglamento UE 648/2004.',
      date: DATE,
      readTime: '9 min de lectura',
      author: AUTHOR,
      intro: 'Restaurantes, comedores escolares y hospitales operan lavavajillas comerciales con ciclos de apenas 60 a 90 segundos. Para lograr un secado rápido sin manchas de agua, las bombas inyectan abrillantadores concentrados—generalmente formulados con etoxilados de alcohol (AEO)—en el aclarado final a 82°C–85°C sin un enjuague posterior de agua potable. El estudio de referencia de Ogulur et al. (2023) del Instituto Suizo de Alergia y Asma (SIAF), publicado en JACI (151(2):469–484, PMID: 36464527, DOI: 10.1016/j.jaci.2022.10.020), analizó cómo estos residuos afectan la barrera epitelial intestinal humana.',
      sections: [
        {
          title: '1. Qué Evaluó Ogulur et al. (2023, JACI / PMID: 36464527)',
          type: 'science',
          boxText: 'Diluciones de etoxilados de alcohol de 1:20.000 a 1:40.000 dañaron las uniones estrechas y redujeron el TEER en organoides intestinales humanos.',
          content: 'Dirigido por el Prof. Cezmi Akdis en el SIAF (Universidad de Zúrich), el equipo expuso monocapas epiteliales y organoides intestinales humanos a detergentes y abrillantadores comerciales y domésticos. Los detergentes por sí solos tuvieron baja toxicidad en diluciones habituales, mientras que los abrillantadores con etoxilados de alcohol provocaron muerte celular epitelial, caída drástica del TEER, degradación de claudina-1 y ZO-1 y señales inflamatorias incluso en diluciones de 1:20.000 a 1:40.000.'
        },
        {
          title: '2. Por Qué los Ciclos Comerciales de 60–90 s Dejan Mayor Residuo',
          type: 'warning',
          boxText: 'La mayoría de las máquinas comerciales de capota, cinta y bar omiten un segundo enjuague con agua limpia tras el abrillantador.',
          content: 'Bajo la norma NSF/ANSI 3, los equipos comerciales de alta temperatura aplican un enjuague final mínimo de 82°C (180°F) para alcanzar 71°C en la superficie del utensilio en segundos. Al priorizar el secado rápido, el tensioactivo se evapora directamente sobre el plato. En cambio, los lavavajillas domésticos funcionan entre 90 y 180 minutos con varios aclarados y drenajes completos de agua fresca, reduciendo drásticamente los residuos.'
        },
        {
          title: '3. Marco Legal: FDA 21 CFR § 178.1010 y Reglamento UE 648/2004',
          type: 'regulation',
          boxText: 'Los desinfectantes y los tensioactivos están regulados por normas distintas de aditivos indirectos y biodegradabilidad.',
          content: 'En EE. UU., FDA 21 CFR § 178.1010 regula las soluciones sanitizantes (cloro, yodo, amonio cuaternario), mientras que NSF/ANSI 3 evalúa el rendimiento de los equipos comerciales. En la UE, el Reglamento (CE) n.º 648/2004 exige biodegradabilidad aeróbica total de los tensioactivos como los etoxilados de alcohol, limita el fósforo y exige fichas de ingredientes, aunque aún no establece un límite residual sobre platos vinculado a ensayos TEER.'
        },
        {
          title: '4. Materiales de Vajilla que Retienen Más Película Química',
          type: 'data',
          boxText: 'Silicona, melamina y polipropileno rayado retienen mucho más tensioactivo que la porcelana vitrificada o el acero 18/10.',
          content: 'Los etoxilados de alcohol son anfifílicos. La cerámica vitrificada lisa y el acero inoxidable pasivado retienen poca cantidad, pero los polímeros hidrofóbicos—especialmente platos infantiles de silicona, bandejas de melamina y recipientes de polipropileno—atrapan moléculas dentro de microarañazos. Las bebidas calientes ácidas (café, té, sopa de tomate) y comidas grasas extraen esos residuos con mucha mayor eficacia que los alimentos secos fríos.'
        },
        {
          title: '5. Contexto Clínico: Qué Poblaciones Deben Tomar Precauciones',
          type: 'tip',
          boxText: 'Los hallazgos en organoides son mecanísticos y justifican precauciones simples en intestinos sensibles.',
          content: 'Conviene mantener rigor científico: los modelos de organoides in vitro no reproducen completamente la dilución gástrica, el moco ni la renovación celular del intestino humano real. Sin embargo, quienes padecen enfermedad de Crohn, colitis ulcerosa, celiaquía, esofagitis eosinofílica o tienen niños menores de 3 años pueden beneficiarse de reducir fácilmente la exposición evitable.'
        },
        {
          title: '6. Cuatro Pasos Prácticos para Reducir el Arrastre de Abrillantador',
          type: 'action',
          boxText: 'Enjuagar con agua potable o usar vinagre blanco al 5% / ácido cítrico al 10% en casa elimina la mayor parte del riesgo.',
          content: 'Primero, enjuague o limpie vasos y cubiertos con agua potable o una servilleta limpia al comer fuera. Segundo, nunca lave silicona infantil ni vasos de plástico en máquinas comerciales: lávelos a mano con jabón neutro y agua corriente. Tercero, los restaurantes pueden añadir un aclarado final con agua limpia o calibrar la bomba dosificadora. Cuarto, en casa sustituya abrillantadores sintéticos por vinagre blanco al 5% o ácido cítrico al 10% si el manual del aparato lo permite.'
        }
      ],
      conclusion: 'Ogulur et al. (2023, JACI, PMID: 36464527) abrió un debate científico necesario sobre los etoxilados de alcohol en lavavajillas comerciales. Mientras avanzan estudios clínicos en humanos, hábitos sencillos como aclarar vasos fuera de casa, lavar silicona infantil a mano y elegir ácidos naturales en el hogar ofrecen protección práctica.',
      faqs: [
        { question: '¿Qué compuesto identificó Ogulur et al. (2023, PMID: 36464527) como principal responsable?', answer: 'El estudio suizo del SIAF señaló a los etoxilados de alcohol—tensioactivos no iónicos de los abrillantadores comerciales—como el componente que redujo el TEER y dañó claudina-1 y ZO-1 en organoides intestinales humanos en diluciones de 1:20.000 a 1:40.000.' },
        { question: '¿Están obligados los lavavajillas comerciales a hacer un aclarado posterior con agua limpia?', answer: 'No. Bajo NSF/ANSI 3, los ciclos rápidos de 60–90 segundos suelen terminar justo tras el rociado caliente con abrillantador para acelerar el secado.' },
        { question: '¿Prohíbe el Reglamento UE 648/2004 los etoxilados de alcohol?', answer: 'No. Exige biodegradabilidad aeróbica final, límites de fosfatos y divulgación de ingredientes, sin prohibir estos tensioactivos.' },
        { question: '¿Demuestra el estudio JACI 2023 que comer en restaurantes causa enfermedad inflamatoria intestinal?', answer: 'No. Aporta sólida evidencia mecanística in vitro, no un ensayo clínico causal en humanos, aunque recomienda precauciones sencillas en personas vulnerables.' },
        { question: '¿Cuáles son las alternativas domésticas con menos residuos?', answer: 'Programas con enjuague extra de agua potable, lavado manual de silicona/plásticos y, si lo admite el fabricante, vinagre blanco al 5% o ácido cítrico al 10%.' }
      ],
      relatedTools: [
        { name: 'Modelador de Abrillantador y Barrera Intestinal', url: '/es/tools/commercial-dishwasher-rinse-aid-modeler/' },
        { name: 'Calculadora de Sanitización Térmica NSF/ANSI 184', url: '/es/tools/dishwasher-thermal-sanitize-calculator/' },
        { name: 'Inspector Comercial NSF/ANSI 2 y 51', url: '/es/tools/commercial-cookware-nsf-inspector/' }
      ]
    },
    {
      slug: 'ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide',
      title: 'Plomo y Cadmio en Platos de Cerámica: Alertas UE RASFF 2026.6316 y 2026.4680 (84/500/CEE)',
      excerpt: 'Análisis de las alertas UE RASFF 2026.6316 (cadmio en platos cerámicos, Alemania) y 2026.4680 (riesgo grave por plomo y cadmio en 11+ países, Polonia) bajo las Directivas 84/500/CEE y 2005/31/CE.',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'Los esmaltes decorativos y pigmentos rojos, naranjas o amarillos hacen atractiva la vajilla cerámica, pero si se cuecen incorrectamente pueden liberar metales pesados en alimentos ácidos. A mediados de 2026, dos notificaciones del sistema europeo RASFF confirmaron este riesgo: Alemania emitió la alerta 2026.6316 (15 de julio de 2026) por migración de cadmio en platos cerámicos de China, tras la alerta de riesgo grave de Polonia 2026.4680 (28 de mayo de 2026) por plomo y cadmio en artículos de vidrio/cerámica distribuidos en al menos 11 países europeos.',
      sections: [
        {
          title: '1. Alerta UE RASFF 2026.6316 (15 de julio de 2026): Cadmio en Platos Cerámicos',
          type: 'warning',
          boxText: 'Alemania notificó RASFF 2026.6316 tras detectar migración de cadmio en platos de cerámica procedentes de China.',
          content: 'Los pigmentos a base de cadmio generan tonos rojos, naranjas y amarillos intensos. Cuando la cocción es insuficiente o la fórmula del esmalte es inestable, los iones de cadmio no quedan atrapados en la matriz vítrea y se transfieren a salsa de tomate, vinagre o cítricos calientes.'
        },
        {
          title: '2. Alerta UE RASFF 2026.4680 (28 de mayo de 2026): Riesgo Grave en 11+ Países',
          type: 'warning',
          boxText: 'Polonia calificó RASFF 2026.4680 como riesgo grave por migración de plomo y cadmio distribuida en al menos 11 Estados miembros.',
          content: 'El 28 de mayo de 2026 Polonia alertó sobre vajillas de vidrio/cerámica procedentes de China distribuidas en Austria, Bulgaria, Croacia, Chequia, Alemania, Hungría, Italia, Países Bajos, Portugal, Rumanía y Eslovenia, evidenciando el rápido alcance de un lote defectuoso en cadenas minoristas y plataformas online.'
        },
        {
          title: '3. Límites Legales UE: Directivas 84/500/CEE y 2005/31/CE',
          type: 'regulation',
          boxText: 'Platos planos (Cat. 1): 0,8 mg/dm² plomo y 0,07 mg/dm² cadmio. Tazas/boles (Cat. 2): 4,0 mg/L plomo y 0,3 mg/L cadmio.',
          content: 'La Directiva 84/500/CEE modificada por 2005/31/CE fija pruebas con ácido acético al 4%: Categoría 1 (platos planos hasta 25 mm de profundidad) 0,8 mg/dm² Pb y 0,07 mg/dm² Cd; Categoría 2 (recipientes >25 mm) 4,0 mg/L Pb y 0,3 mg/L Cd; Categoría 3 (menaje de cocción y envases >3 L) 1,5 mg/L Pb y 0,1 mg/L Cd. Además exige Declaración de Conformidad (DoC) escrita.'
        },
        {
          title: '4. Por Qué el Ácido, el Calor y el Lavavajillas Aceleran la Lixiviación',
          type: 'science',
          boxText: 'Cítricos, vinagre, café y salsas ácidas liberan plomo y cadmio de esmaltes agrietados o calcomanías sobrecubierta.',
          content: 'Los alimentos con pH inferior a 4,5, las altas temperaturas y el almacenamiento prolongado provocan intercambio iónico en el esmalte. Con el tiempo, los estropajos abrasivos y los detergentes alcalinos erosionan las decoraciones sobre esmalte y generan microgrietas que incrementan la liberación metálica.'
        },
        {
          title: '5. Cómo Identificar Vajillas de Alto Riesgo en Casa y Tiendas',
          type: 'data',
          boxText: 'Use piezas vintage, recuerdos o platos pintados intensamente solo como decoración salvo certificación de laboratorio.',
          content: 'Evite interiores pintados de rojo/naranja/amarillo sin marca, no sirva sopas calientes ni cítricos en piezas antiguas astilladas o craqueladas, solicite documentación de conformidad y prefiera porcelana blanca vitrificada, vidrio templado transparente o acero inoxidable 304 para uso diario.'
        },
        {
          title: '6. Lista de Sustitución Segura para el Menaje Familiar',
          type: 'action',
          boxText: 'Retire platos craquelados del microondas y de alimentos ácidos; elija esmalte blanco liso o vidrio templado.',
          content: 'Relegue piezas decorativas dudosas a la pared, no caliente en microondas cerámica antigua o agrietada, revise las alertas RASFF vigentes y priorice porcelana blanca lisa, borosilicato o acero inoxidable 304 para niños pequeños y embarazadas.'
        }
      ],
      conclusion: 'Las alertas RASFF 2026.6316 y 2026.4680 recuerdan que el plomo y el cadmio en cerámicas decorativas siguen siendo una prioridad de control en 2026. Conocer la Directiva 84/500/CEE y usar porcelana blanca vitrificada o vidrio claro minimiza la exposición diaria.',
      faqs: [
        { question: '¿Qué notificó Alemania en RASFF 2026.6316 el 15 de julio de 2026?', answer: 'Detectó migración de cadmio en platos cerámicos originarios de China en controles oficiales de mercado.' },
        { question: '¿Por qué RASFF 2026.4680 fue catalogada como riesgo grave?', answer: 'Polonia reportó el 28 de mayo de 2026 migración de plomo y cadmio en vajillas distribuidas en al menos 11 países europeos; ambos metales se bioacumulan y dañan sistema nervioso y riñones.' },
        { question: '¿Cuál es el límite legal europeo para platos planos de cerámica?', answer: 'Bajo 84/500/CEE (Categoría 1, profundidad hasta 25 mm): 0,8 mg/dm² de plomo y 0,07 mg/dm² de cadmio.' },
        { question: '¿Por qué tazas y ollas usan mg/L y los platos planos mg/dm²?', answer: 'Los platos planos se miden por superficie (mg/dm²), mientras que los recipientes llenables (>25 mm) y ollas (>3 L) se miden por volumen (mg/L).' },
        { question: '¿Lavar un plato decorado en el lavavajillas reduce el plomo o cadmio?', answer: 'No. Los detergentes alcalinos desgastan los sobre-esmaltes y pueden aumentar la liberación con el tiempo.' }
      ],
      relatedTools: [
        { name: 'Evaluador de Lixiviación Tóxica y PFAS', url: '/es/tools/toxic-leaching-scorecard/' },
        { name: 'Escáner de Alertas y Retiradas de Productos', url: '/es/tools/product-recalls-scanner/' },
        { name: 'Predictor de Migración Química', url: '/es/tools/food-contact-migration-predictor/' }
      ]
    },
    {
      slug: 'town-food-service-aluminum-saucepan-lead-recall-safety-guide',
      title: 'Retirada FDA de Cazos de Aluminio Town Food Service por Plomo (Dic 2025): SKUs y Sustitutos',
      excerpt: 'Detalles de la retirada FDA de diciembre de 2025 para cazos de aluminio Town Food Service (artículos 35400–35403, SKUs 843784003559–843784003580) distribuidos en 34 estados de EE. UU., Puerto Rico y Quebec.',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'Tanto restaurantes como consumidores suelen asumir que los cazos metálicos profesionales están libres de metales pesados. En diciembre de 2025, un muestreo de la FDA demostró lo contrario: Town Food Service Equipment Co., Inc. (Brooklyn, NY) retiró cuatro tamaños de cazos de aluminio (1 qt, 1,5 qt, 2 qt y 3 qt) por riesgo de lixiviación de plomo hacia los alimentos. Distribuidos entre el 1 de enero de 2023 y el 30 de noviembre de 2025 en 34 estados de EE. UU., Puerto Rico y Quebec, ilustran el peligro oculto en aleaciones de aluminio impuras.',
      sections: [
        {
          title: '1. Modelos Exactos, Códigos de Artículo y SKUs Retirados',
          type: 'warning',
          boxText: 'Verifique las marcas interiores grabadas y mangos remachados contra los artículos 35400, 35401, 35402 y 35403.',
          content: 'El anuncio del 12 de diciembre de 2025 abarca cuatro cazos con escala interior grabada y mango de acero chapado remachado: 1 qt (art. 35400, SKU 843784003559), 1,5 qt (art. 35401, SKU 843784003566), 2 qt (art. 35402, SKU 843784003573) y 3 qt (art. 35403, SKU 843784003580). Las acciones de seguimiento comenzaron en octubre de 2025.'
        },
        {
          title: '2. Alcance de Distribución (2023–2025)',
          type: 'data',
          boxText: 'Vendidos entre el 1 de enero de 2023 y el 30 de noviembre de 2025 en 34 estados, Puerto Rico y Ciudad de Quebec.',
          content: 'Al comercializarse tanto a restaurantes como a público general en tiendas de hostelería, muchos cazos terminaron en food trucks, comedores comunitarios y cocinas domésticas. Conviene revisar facturas y grabados si se adquirieron cazos de aluminio graduados en 2023–2025.'
        },
        {
          title: '3. Por Qué el Aluminio Impuro Libera Plomo en Salsas',
          type: 'science',
          boxText: 'Salsas ácidas (tomate, vinagre, cítricos, vino) extraen el plomo presente en aleaciones recicladas mal refinadas.',
          content: 'El aluminio alimentario certificado (3003/3004) restringe estrictamente el plomo. Sin embargo, materias primas recicladas sin control riguroso concentran impurezas en los límites de grano, que se liberan al hervir salsas ácidas o saladas cuando se altera la capa protectora de alúmina.'
        },
        {
          title: '4. Riesgos Sanitarios de la Exposición Crónica al Plomo',
          type: 'warning',
          boxText: 'No existe un nivel seguro de plomo en sangre; bebés, niños y embarazadas sufren el mayor riesgo neurológico.',
          content: 'El plomo no cambia el sabor ni el color de la comida. Su ingesta repetida eleva los niveles en sangre y se asocia con retrasos del desarrollo, menor coeficiente intelectual, hipertensión y daño renal.'
        },
        {
          title: '5. Qué Hacer Inmediatamente y Prohibición de Donar',
          type: 'regulation',
          boxText: 'Deje de usarlo, NO lo done ni revenda, y devuélvalo en el punto de compra para reembolso (718-388-5650).',
          content: 'La FDA insta a retirar estos cazos de inmediato de cualquier uso culinario o de almacenamiento. Nunca deben donarse a terceros ni comedores benéficos. Devuélvalos para reembolso íntegro o llame al 718-388-5650 (lunes a viernes, 9:00–17:00 EST).'
        },
        {
          title: '6. Sustitutos Seguros para Cocinas Profesionales y Domésticas',
          type: 'action',
          boxText: 'Reemplace cazos de aluminio sin certificar por acero inoxidable 304 (18-8) tricapa certificado NSF.',
          content: 'Para salsas ácidas y reducciones diarias, elija acero inoxidable 304 tricapa con núcleo encapsulado de aluminio certificado bajo NSF/ANSI 2. Así conserva gran conductividad térmica exponiendo el alimento únicamente a acero pasivado.'
        }
      ],
      conclusion: 'La retirada de Town Food Service en diciembre de 2025 confirma que las aleaciones de aluminio no verificadas pueden ocultar plomo lixiviable. Revise los códigos 35400–35403, nunca done cazos retirados y cocine salsas ácidas en acero inoxidable 304.',
      faqs: [
        { question: '¿Qué cazos Town Food Service fueron retirados por plomo?', answer: 'Los tamaños de 1 qt (35400 / 843784003559), 1,5 qt (35401 / 843784003566), 2 qt (35402 / 843784003573) y 3 qt (35403 / 843784003580).' },
        { question: '¿Cuándo y dónde se distribuyeron?', answer: 'Entre el 1 de enero de 2023 y el 30 de noviembre de 2025 en 34 estados de EE. UU., Puerto Rico y Ciudad de Quebec, Canadá.' },
        { question: '¿Puedo usarlos solo para hervir agua?', answer: 'No. La FDA ordena dejar de usarlos por completo para cocinar o almacenar alimentos y no donarlos.' },
        { question: '¿Cómo solicitar el reembolso?', answer: 'Devuélvalos al establecimiento de compra o contacte al 718-388-5650 (lunes a viernes, 9:00–17:00 EST).' },
        { question: '¿Cuál es el mejor reemplazo para salsas de tomate o ácidas?', answer: 'Cazos de acero inoxidable 304 (18-8) tricapa, preferiblemente certificados NSF/ANSI 2.' }
      ],
      relatedTools: [
        { name: 'Escáner de Alertas y Retiradas', url: '/es/tools/product-recalls-scanner/' },
        { name: 'Evaluador de Lixiviación Tóxica', url: '/es/tools/toxic-leaching-scorecard/' },
        { name: 'Calculadora de Sustitución Segura de Materiales', url: '/es/tools/material-swap-calculator/' }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide',
      title: 'Secante de Lava-Louças Comercial, Etoxilados de Álcool e Barreira Intestinal (JACI 2023)',
      excerpt: 'Análise revisada por pares de Ogulur et al. (2023, JACI 151(2):469-484, PMID: 36464527) sobre resíduos de etoxilados de álcool, NSF/ANSI 3, FDA 21 CFR § 178.1010 e Regulamento UE 648/2004.',
      date: DATE,
      readTime: '9 min de leitura',
      author: AUTHOR,
      intro: 'Restaurantes, refeitórios e hospitais utilizam lava-louças comerciais com ciclos de 60 a 90 segundos. Para secar rapidamente sem manchas, bombas injetam secantes concentrados—à base de etoxilados de álcool (AEO)—no enxágue final a 82°C–85°C sem segundo enxágue de água potável. O estudo de Ogulur et al. (2023) do SIAF suíço no JACI (151(2):469–484, PMID: 36464527, DOI: 10.1016/j.jaci.2022.10.020) investigou como esses resíduos afetam a barreira epitelial intestinal humana.',
      sections: [
        {
          title: '1. O Que Ogulur et al. (2023, JACI / PMID: 36464527) Testaram',
          type: 'science',
          boxText: 'Etoxilados de álcool em diluições de 1:20.000 a 1:40.000 prejudicaram junções celulares e reduziram o TEER em organoides intestinais humanos.',
          content: 'Conduzido pelo Prof. Cezmi Akdis no SIAF (Universidade de Zurique), o trabalho expôs monocamadas e organoides intestinais humanos a detergentes e secantes em diluições seriadas. Detergentes isolados tiveram menor impacto, enquanto os secantes com etoxilados de álcool reduziram o TEER, alteraram claudina-1 e ZO-1 e induziram apoptose mesmo em diluições de 1:20.000 a 1:40.000.'
        },
        {
          title: '2. Por Que Ciclos Comerciais de 60–90 s Deixam Mais Resíduo',
          type: 'warning',
          boxText: 'A maioria das máquinas comerciais omite um segundo enxágue de água potável após o agente secante.',
          content: 'Pela norma NSF/ANSI 3, máquinas comerciais de alta temperatura usam enxágue final mínimo de 82°C para atingir 71°C na louça em segundos. Como a secagem é instantânea, o surfactante seca sobre o prato. Já máquinas domésticas operam de 90 a 180 minutos com vários enxágues e drenagens completas, reduzindo significativamente os resíduos.'
        },
        {
          title: '3. Panorama Legal: FDA 21 CFR § 178.1010 e Regulamento UE 648/2004',
          type: 'regulation',
          boxText: 'Sanitizantes e surfactantes seguem normas separadas de aditivos indiretos e biodegradabilidade.',
          content: 'Nos EUA, FDA 21 CFR § 178.1010 rege soluções sanitizantes químicas e NSF/ANSI 3 cobre equipamentos comerciais. Na UE, o Regulamento (CE) n.º 648/2004 exige biodegradabilidade aeróbica final de surfactantes como os etoxilados de álcool, restringe fosfatos e exige divulgação de ingredientes, sem fixar ainda limite residual no prato baseado em TEER.'
        },
        {
          title: '4. Materiais Que Mais Retêm Filme de Surfactante',
          type: 'data',
          boxText: 'Silicone, melamina e polipropileno riscado retêm bem mais surfactante do que porcelana vitrificada ou aço 18/10.',
          content: 'Etoxilados de álcool são moléculas anfifílicas. Porcelana lisa e aço inoxidável retêm pouco resíduo, enquanto polímeros hidrofóbicos—especialmente pratos infantis de silicone, bandejas de melamina e potes plásticos—absorvem o filme químico. Bebidas quentes ácidas e refeições gordurosas extraem o resíduo com muito mais eficiência.'
        },
        {
          title: '5. Nuance Clínica: Quem Deve Ter Cuidado Redobrado',
          type: 'tip',
          boxText: 'Os dados de organoides são mecanísticos, não prova clínica direta, mas justificam cuidados simples.',
          content: 'Modelos in vitro não reproduzem totalmente a diluição gástrica, o muco e a renovação epitelial humana. Mesmo assim, pessoas com Crohn, colite ulcerativa, doença celíaca, esofagite eosinofílica e crianças menores de 3 anos se beneficiam de reduzir exposições evitáveis.'
        },
        {
          title: '6. Quatro Passos Práticos para Reduzir o Resíduo Hoje',
          type: 'action',
          boxText: 'Enxaguar copos fora de casa ou usar vinagre branco a 5% / ácido cítrico a 10% em casa elimina boa parte do risco.',
          content: 'Primeiro, passe água potável ou guardanapo em copos e talheres em restaurantes. Segundo, nunca coloque silicone infantil em máquinas comerciais: lave à mão com sabão neutro. Terceiro, cozinhas institucionais podem adotar enxágue secundário com água limpa e calibrar bombas dosadoras. Quarto, em casa use vinagre branco a 5% ou ácido cítrico a 10% se permitido no manual da máquina.'
        }
      ],
      conclusion: 'Ogulur et al. (2023, JACI, PMID: 36464527) abriu um debate crucial sobre etoxilados de álcool em lava-louças comerciais. Enquanto estudos clínicos evoluem, enxágue rápido em restaurantes, lavagem manual de itens infantis e ácidos orgânicos domésticos oferecem proteção prática.',
      faqs: [
        { question: 'O que Ogulur et al. (2023, PMID: 36464527) apontou como vilão nos secantes?', answer: 'Os etoxilados de álcool, surfactantes não-iônicos que reduziram o TEER e romperam claudina-1 e ZO-1 em organoides intestinais humanos em diluições de 1:20.000 a 1:40.000.' },
        { question: 'Lava-louças comerciais são obrigadas a fazer segundo enxágue limpo?', answer: 'Não. Pela prática NSF/ANSI 3, ciclos de 60–90 segundos encerram logo após o jato quente de secante para secagem rápida.' },
        { question: 'O Regulamento UE 648/2004 proíbe etoxilados de álcool?', answer: 'Não. Ele exige biodegradabilidade aeróbica, limites de fosfato e transparência de formulação.' },
        { question: 'O estudo JACI 2023 prova que restaurantes causam DII?', answer: 'Não. É evidência mecanística in vitro robusta, não ensaio clínico causal, mas apoia medidas preventivas simples.' },
        { question: 'Quais alternativas domésticas deixam menos resíduos?', answer: 'Enxágue extra com água, lavagem manual de silicone/plásticos e, se aceito pelo fabricante, vinagre branco a 5% ou ácido cítrico a 10%.' }
      ],
      relatedTools: [
        { name: 'Modelador de Secante e Barreira Intestinal', url: '/pt/tools/commercial-dishwasher-rinse-aid-modeler/' },
        { name: 'Calculadora de Sanitização Térmica NSF/ANSI 184', url: '/pt/tools/dishwasher-thermal-sanitize-calculator/' },
        { name: 'Inspetor Comercial NSF/ANSI 2 e 51', url: '/pt/tools/commercial-cookware-nsf-inspector/' }
      ]
    },
    {
      slug: 'ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide',
      title: 'Chumbo e Cádmio em Pratos de Cerâmica: Alertas UE RASFF 2026.6316 e 2026.4680 (84/500/CEE)',
      excerpt: 'Análise dos alertas UE RASFF 2026.6316 (cádmio em pratos cerâmicos, Alemanha) e 2026.4680 (risco grave por chumbo e cádmio em 11+ países, Polônia) sob as Diretivas 84/500/CEE e 2005/31/CE.',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Esmaltes decorativos e pigmentos vermelhos, laranjas ou amarelos tornam pratos cerâmicos atraentes, mas queimados de forma inadequada podem liberar metais pesados em alimentos ácidos. Em 2026, dois alertas do sistema europeu RASFF destacaram esse risco: a Alemanha notificou o caso 2026.6316 (15 de julho de 2026) por cádmio em pratos chineses, após o alerta grave da Polônia 2026.4680 (28 de maio de 2026) por chumbo e cádmio distribuídos em ao menos 11 países da UE.',
      sections: [
        {
          title: '1. Alerta UE RASFF 2026.6316 (15 de julho de 2026): Cádmio em Pratos',
          type: 'warning',
          boxText: 'A Alemanha emitiu o alerta 2026.6316 após detectar migração de cádmio em pratos de cerâmica vindos da China.',
          content: 'Pigmentos à base de cádmio criam cores vibrantes. Quando a temperatura de queima é baixa ou a formulação é instável, alimentos ácidos como tomate, vinagre e frutas cítricas dissolvem íons de cádmio da superfície vidrada.'
        },
        {
          title: '2. Alerta UE RASFF 2026.4680 (28 de maio de 2026): Risco Grave em 11+ Países',
          type: 'warning',
          boxText: 'A Polônia classificou o alerta 2026.4680 como risco grave por chumbo e cádmio distribuídos em 11 ou mais países europeus.',
          content: 'O lote atingiu Áustria, Bulgária, Croácia, Tchéquia, Alemanha, Hungria, Itália, Países Baixos, Portugal, Romênia e Eslovênia, mostrando como uma única remessa defeituosa pode se espalhar rapidamente pelo varejo.'
        },
        {
          title: '3. Limites Legais UE: Diretivas 84/500/CEE e 2005/31/CE',
          type: 'regulation',
          boxText: 'Pratos rasos (Cat. 1): 0,8 mg/dm² Pb e 0,07 mg/dm² Cd. Xícaras/tigelas (Cat. 2): 4,0 mg/L Pb e 0,3 mg/L Cd.',
          content: 'A Diretiva 84/500/CEE (atualizada pela 2005/31/CE) define limites em ácido acético 4%: Categoria 1 (rasos até 25 mm) 0,8 mg/dm² Pb e 0,07 mg/dm² Cd; Categoria 2 (>25 mm) 4,0 mg/L Pb e 0,3 mg/L Cd; Categoria 3 (panelas e potes >3 L) 1,5 mg/L Pb e 0,1 mg/L Cd, exigindo Declaração de Conformidade (DoC).'
        },
        {
          title: '4. Por Que Ácido, Calor e Lava-Louças Elevam a Lixiviação',
          type: 'science',
          boxText: 'Alimentos com pH < 4,5, calor e detergentes alcalinos aceleram a liberação de metais de esmaltes trincados.',
          content: 'Sucos cítricos, vinagre e molho de tomate provocam troca iônica na superfície. O uso contínuo de esponjas abrasivas e lava-louças desgasta decalques sobre o esmalte, elevando a liberação com o tempo.'
        },
        {
          title: '5. Como Identificar Louças de Risco',
          type: 'data',
          boxText: 'Trate peças vintage, artesanais sem laudo e pratos muito coloridos como decorativos até certificação.',
          content: 'Evite superfícies internas vermelhas/laranjas/amarelas sem procedência, não sirva sopas ácidas em peças trincadas e prefira porcelana branca vitrificada, vidro transparente ou aço inox 304 no dia a dia.'
        },
        {
          title: '6. Checklist de Substituição Segura',
          type: 'action',
          boxText: 'Retire peças craqueladas do micro-ondas e alimentos ácidos; adote porcelana branca lisa ou vidro temperado.',
          content: 'Separe peças decorativas sem comprovação apenas para exibição, nunca leve cerâmica antiga rachada ao micro-ondas e priorize aço inox 304 ou vidro borossilicato para crianças e gestantes.'
        }
      ],
      conclusion: 'Os alertas RASFF 2026.6316 e 2026.4680 confirmam que chumbo e cádmio em cerâmicas seguem sob fiscalização rigorosa em 2026. Conhecer a Diretiva 84/500/CEE e optar por porcelana branca lisa ou vidro claro reduz o risco diário.',
      faqs: [
        { question: 'O que a Alemanha reportou no alerta RASFF 2026.6316?', answer: 'Em 15 de julho de 2026, reportou migração de cádmio em pratos cerâmicos fabricados na China.' },
        { question: 'Por que o alerta RASFF 2026.4680 foi risco grave?', answer: 'Por detectar migração de chumbo e cádmio em louças distribuídas em ao menos 11 países da UE, metais bioacumulativos tóxicos ao sistema nervoso e rins.' },
        { question: 'Qual o limite legal europeu para pratos rasos?', answer: 'Categoria 1 (até 25 mm): 0,8 mg/dm² de chumbo e 0,07 mg/dm² de cádmio pela Diretiva 84/500/CEE.' },
        { question: 'Por que xícaras usam mg/L e pratos rasos mg/dm²?', answer: 'Pratos rasos são avaliados por área superficial (mg/dm²), enquanto recipientes enchíveis (>25 mm) e panelas (>3 L) usam volume (mg/L).' },
        { question: 'Lavar na lava-louças reduz o risco de chumbo?', answer: 'Não. Detergentes alcalinos corroem decorações sobre o esmalte e podem aumentar a liberação.' }
      ],
      relatedTools: [
        { name: 'Avaliador de Lixiviação Tóxica e PFAS', url: '/pt/tools/toxic-leaching-scorecard/' },
        { name: 'Scanner de Recalls de Produtos', url: '/pt/tools/product-recalls-scanner/' },
        { name: 'Preditor de Migração Química', url: '/pt/tools/food-contact-migration-predictor/' }
      ]
    },
    {
      slug: 'town-food-service-aluminum-saucepan-lead-recall-safety-guide',
      title: 'Recall FDA de Panelas de Alumínio Town Food Service por Chumbo (Dez 2025): SKUs e Trocas',
      excerpt: 'Detalhes do recall FDA de dezembro de 2025 para panelas de alumínio Town Food Service (itens 35400–35403, SKUs 843784003559–843784003580) em 34 estados dos EUA, Porto Rico e Quebec.',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Restaurantes e cozinheiros domésticos costumam acreditar que panelas profissionais não apresentam risco de metais pesados. Em dezembro de 2025, testes da FDA revelaram o contrário: a Town Food Service Equipment Co., Inc. (Brooklyn, NY) recolheu quatro tamanhos de panelas de alumínio (1 qt, 1,5 qt, 2 qt e 3 qt) devido a potencial lixiviação de chumbo para os alimentos. Distribuídas entre 1º de janeiro de 2023 e 30 de novembro de 2025 em 34 estados dos EUA, Porto Rico e Quebec, o caso reforça o risco de ligas impuras.',
      sections: [
        {
          title: '1. Modelos, Itens e SKUs Afetados',
          type: 'warning',
          boxText: 'Confira marcações internas e cabos rebitados contra os itens 35400, 35401, 35402 e 35403.',
          content: 'O recall de 12 de dezembro de 2025 inclui: 1 qt (Item 35400, SKU 843784003559), 1,5 qt (Item 35401, SKU 843784003566), 2 qt (Item 35402, SKU 843784003573) e 3 qt (Item 35403, SKU 843784003580), com etapas iniciais iniciadas em outubro de 2025.'
        },
        {
          title: '2. Período e Abrangência da Distribuição',
          type: 'data',
          boxText: 'Vendidas de 01/01/2023 a 30/11/2025 em 34 estados americanos, Porto Rico e Cidade de Quebec.',
          content: 'Como distribuidores comerciais também atendem clientes finais, unidades podem estar em cozinhas residenciais, food trucks e cantinas comunitárias.'
        },
        {
          title: '3. Por Que Ligas de Alumínio Impuras Liberam Chumbo',
          type: 'science',
          boxText: 'Molhos ácidos (tomate, vinagre, cítricos) extraem chumbo de ligas recicladas mal refinadas.',
          content: 'Ligas alimentícias certificadas (3003/3004) limitam drasticamente o chumbo. Já alumínio de sucata mal controlado acumula chumbo que migra rapidamente em preparos quentes e ácidos.'
        },
        {
          title: '4. Riscos da Exposição Crônica ao Chumbo',
          type: 'warning',
          boxText: 'Não há nível seguro de chumbo no sangue; crianças e gestantes correm maior risco neurológico.',
          content: 'O chumbo não altera sabor nem odor e pode provocar atrasos de desenvolvimento, redução de QI, hipertensão e lesões renais com o uso repetido.'
        },
        {
          title: '5. Providências Imediatas e Restrição de Doação',
          type: 'regulation',
          boxText: 'Interrompa o uso, NÃO doe nem revenda e devolva ao local de compra para reembolso (718-388-5650).',
          content: 'A FDA orienta o descarte ou devolução imediata para reembolso integral e proíbe doar ou repassar as panelas contaminadas. Contato nos EUA: 718-388-5650 (seg–sex, 9h–17h EST).'
        },
        {
          title: '6. Substituições Seguras para Molhos e Uso Intenso',
          type: 'action',
          boxText: 'Substitua alumínio nu não certificado por aço inoxidável 304 (18-8) triplo fundo com selo NSF.',
          content: 'Panelas de aço inox 304 triply com núcleo encapsulado de alumínio (certificação NSF/ANSI 2) mantêm aquecimento rápido expondo o alimento apenas a aço passivado.'
        }
      ],
      conclusion: 'O recall da Town Food Service mostra que alumínio comercial sem rastreabilidade pode esconder chumbo lixiviável. Verifique os itens 35400–35403, nunca doe panelas recolhidas e padronize molhos ácidos em aço inox 304.',
      faqs: [
        { question: 'Quais panelas Town Food Service entraram no recall?', answer: '1 qt (35400 / 843784003559), 1,5 qt (35401 / 843784003566), 2 qt (35402 / 843784003573) e 3 qt (35403 / 843784003580).' },
        { question: 'Quando e onde foram vendidas?', answer: 'Entre 1º de janeiro de 2023 e 30 de novembro de 2025 em 34 estados dos EUA, Porto Rico e Quebec.' },
        { question: 'Posso usar só para ferver água?', answer: 'Não. A FDA recomenda interromper totalmente o uso para cozinhar ou armazenar alimentos.' },
        { question: 'Como pedir reembolso?', answer: 'Devolva ao local de compra ou ligue para 718-388-5650 (seg–sex, 9h–17h EST).' },
        { question: 'Qual o substituto mais seguro para molhos ácidos?', answer: 'Aço inoxidável 304 (18-8) triply, de preferência certificado NSF/ANSI 2.' }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: '/pt/tools/product-recalls-scanner/' },
        { name: 'Avaliador de Lixiviação Tóxica', url: '/pt/tools/toxic-leaching-scorecard/' },
        { name: 'Calculadora de Troca Segura de Materiais', url: '/pt/tools/material-swap-calculator/' }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide',
      title: '商业洗碗机漂洗剂、脂肪醇聚氧乙烯醚与肠屏障安全指南（JACI 2023 解读）',
      excerpt: '权威解读 Ogulur 等（2023，JACI 151(2):469-484，PMID: 36464527）关于醇醚表面活性剂残留的研究，并对照 NSF/ANSI 3、FDA 21 CFR § 178.1010 与欧盟 (EC) 648/2004。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: AUTHOR,
      intro: '餐厅、食堂与医院的商用洗碗机通常采用 60–90 秒极速洗涤程序。为实现无水渍闪干，自动泵会在 82°C–85°C 的最后漂洗段注入浓缩漂洗剂（核心成分通常为非离子表面活性剂脂肪醇聚氧乙烯醚，AEO），且通常缺少二次清水冲洗。瑞士过敏与哮喘研究所（SIAF）Ogulur 等（2023）发表于《过敏与临床免疫学杂志》（JACI 151(2):469–484，PMID: 36464527，DOI: 10.1016/j.jaci.2022.10.020）的研究，引发了对餐具残留表面活性剂影响肠道上皮屏障的广泛关注。',
      sections: [
        {
          title: '1. Ogulur 等（2023，JACI / PMID: 36464527）的核心发现',
          type: 'science',
          boxText: '1:20,000 至 1:40,000 高稀释浓度的脂肪醇聚氧乙烯醚仍可降低人肠道类器官 TEER 并破坏紧密连接。',
          content: '苏黎世大学 SIAF 团队（Cezmi Akdis 教授领衔）将人肠上皮细胞单层与肠道类器官暴露于商用及家用洗碗剂和漂洗剂的不同稀释液中。研究发现，单独洗涤剂在常见稀释比下毒性较低，而含脂肪醇聚氧乙烯醚的商用漂洗剂即使在 1:20,000 至 1:40,000 的极高稀释度下，仍可引发上皮细胞死亡、TEER 下降、Claudin-1/ZO-1 受损及炎症信号上调。'
        },
        {
          title: '2. 为何商用 60–90 秒循环比家用机残留更高',
          type: 'warning',
          boxText: '绝大多数商用揭盖机、履带机与吧台洗杯机在喷洒漂洗剂后没有独立清水复冲。',
          content: '依据 NSF/ANSI 3 标准，商用高温洗碗机依赖最低 82°C 的末次热水喷淋在数秒内使餐具表面达到 71°C 消毒温度，并立即风干出机，使表面活性剂直接干固于餐具表面。相比之下，家用洗碗机运行 90–180 分钟并配备多道清水注水与彻底排水，残留量显著更低。'
        },
        {
          title: '3. 法规背景：FDA 21 CFR § 178.1010 与欧盟 (EC) 648/2004',
          type: 'regulation',
          boxText: '消杀剂限量与表面活性剂生物降解分属不同法规框架。',
          content: '在美国，FDA 21 CFR § 178.1010 规范氯、碘、季铵盐等食品接触消杀溶液，商用洗碗机性能由 NSF/ANSI 3 认证。在欧盟，洗涤剂法规 (EC) No 648/2004 要求脂肪醇聚氧乙烯醚等表面活性剂满足最终好氧生物降解并限制磷酸盐含量，但目前尚未设定基于类器官 TEER 的餐具表面残留限值。'
        },
        {
          title: '4. 哪些餐具材质最容易吸附表面活性剂薄膜',
          type: 'data',
          boxText: '硅胶、密胺树脂与划伤的聚丙烯塑料残留明显高于釉面瓷器与 18/10 不锈钢。',
          content: '脂肪醇聚氧乙烯醚具有两亲性结构。光滑釉面瓷器与钝化不锈钢吸附较少，但疏水性高分子——尤其是婴幼儿硅胶吸盘碗、食堂密胺托盘及老化塑料盒——会在微划痕和网络中牢固截留表面活性剂。热咖啡、番茄汤与油腻餐食的溶出率远高于冷干食物。'
        },
        {
          title: '5. 临床提示：谁最需要提前防护',
          type: 'tip',
          boxText: '类器官实验属机制性证据而非直接临床定论，但支持敏感人群采取低成本减害措施。',
          content: '科学解读同样关键：体外类器官模型不能完全模拟人体胃液稀释、黏液缓冲与肠上皮快速更新。但对于克罗恩病、溃疡性结肠炎、乳糜泻、嗜酸细胞性食管炎患者及 3 岁以下婴幼儿家庭，减少可避免的残留暴露依然明智。'
        },
        {
          title: '6. 立即可用的四步减害方法',
          type: 'action',
          boxText: '外食前用饮用水冲拭、婴儿硅胶手洗、家用改用 5% 白醋或 10% 柠檬酸即可大幅降险。',
          content: '第一，餐厅或食堂用餐前用清水冲一下杯具或用干净纸巾擦拭。第二，切勿将婴儿硅胶碗与塑料吸管杯送入商用高速机，改用无香精手洗皂加流水冲洗。第三，餐饮机构可加装二次清水喷淋并校准投药泵。第四，家用机在说明书允许的前提下，可用 5% 食品级白醋或 10% 柠檬酸替代合成漂洗剂。'
        }
      ],
      conclusion: 'Ogulur 等（2023，JACI，PMID: 36464527）为商用漂洗剂醇醚残留与肠道健康之间建立起重要研究起点。配合外食冲水、婴儿硅胶手洗及家用温和替代方案，即可在日常生活中有效降低风险。',
      faqs: [
        { question: 'Ogulur 等（2023，PMID: 36464527）指出的核心问题成分是什么？', answer: '瑞士 SIAF 研究指出，商用漂洗剂中的非离子表面活性剂脂肪醇聚氧乙烯醚在 1:20,000 至 1:40,000 稀释下仍可导致人肠道类器官 TEER 下降并损伤 Claudin-1 与 ZO-1。' },
        { question: '商用洗碗机是否必须配备二次清水漂洗？', answer: '并非强制。NSF/ANSI 3 高速机型通常在高温漂洗剂喷洒后直接结束循环以实现闪干。' },
        { question: '欧盟法规 (EC) 648/2004 是否禁止脂肪醇聚氧乙烯醚？', answer: '没有禁止，但要求其满足最终好氧生物降解、成分披露及磷酸盐限制。' },
        { question: 'JACI 2023 研究是否直接证明餐厅餐具导致炎症性肠病？', answer: '不能直接等同临床因果证明；它提供了强有力的体外机制证据，支持敏感人群采取简便预防。' },
        { question: '家庭洗碗机有哪些低残留替代方案？', answer: '增加清水漂洗程序、硅胶与塑料手洗，或在机身允许时改用 5% 白醋或 10% 柠檬酸。' }
      ],
      relatedTools: [
        { name: '商业洗碗机漂洗剂与肠屏障模型', url: '/zh-cn/tools/commercial-dishwasher-rinse-aid-modeler/' },
        { name: '洗碗机高温热力消杀 (NSF/ANSI 184) 计算器', url: '/zh-cn/tools/dishwasher-thermal-sanitize-calculator/' },
        { name: '商用厨具 NSF/ANSI 2 与 51 检测仪', url: '/zh-cn/tools/commercial-cookware-nsf-inspector/' }
      ]
    },
    {
      slug: 'ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide',
      title: '陶瓷餐盘铅镉超标警报：欧盟 RASFF 2026.6316 与 2026.4680（84/500/EEC 指南）',
      excerpt: '深度解析欧盟 RASFF 2026.6316（德国通报陶瓷盘镉迁移）与严重风险警报 2026.4680（波兰通报 11+ 国铅镉迁移），对照 84/500/EEC 与 2005/31/EC 限量。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '鲜艳的红、橙、黄釉彩让陶瓷餐盘极具吸引力，但烧成温度不足或釉上彩不稳定时，铅和镉极易迁移进入酸性食物。2026 年中，欧盟食品和饲料快速预警系统（RASFF）连发两起警报：德国于 2026 年 7 月 15 日通报 2026.6316（中国产陶瓷盘镉迁移），此前波兰于 2026 年 5 月 28 日发出严重风险警报 2026.4680（铅和镉迁移，波及至少 11 个欧洲国家）。',
      sections: [
        {
          title: '1. RASFF 2026.6316（2026 年 7 月 15 日）：陶瓷盘镉迁移',
          type: 'warning',
          boxText: '德国市场抽检发现中国产陶瓷餐盘存在镉迁移并上报 RASFF 2026.6316。',
          content: '镉系颜料用于呈现亮红、亮橙与明黄色。若窑温偏低或助熔配方失衡，热番茄酱、食醋或柑橘汁会直接浸出镉离子。'
        },
        {
          title: '2. RASFF 2026.4680（2026 年 5 月 28 日）：严重风险波及 11+ 国',
          type: 'warning',
          boxText: '波兰将该批铅镉迁移玻璃/陶瓷餐具定级为严重风险，流通覆盖奥地利、德国、葡萄牙等至少 11 国。',
          content: '该批次涉及奥地利、保加利亚、克罗地亚、捷克、德国、匈牙利、意大利、荷兰、葡萄牙、罗马尼亚与斯洛文尼亚，凸显跨境渠道的风险扩散速度。'
        },
        {
          title: '3. 欧盟法定限量：指令 84/500/EEC 与 2005/31/EC',
          type: 'regulation',
          boxText: '平盘（第 1 类）：铅 0.8 mg/dm²、镉 0.07 mg/dm²；杯碗（第 2 类）：铅 4.0 mg/L、镉 0.3 mg/L。',
          content: '指令 84/500/EEC（经 2005/31/EC 修订）以 4% 乙酸测试三类制品：第 1 类（深度不超过 25 mm 的平盘）限值为 Pb 0.8 mg/dm²、Cd 0.07 mg/dm²；第 2 类（深度超过 25 mm 的杯碗）为 Pb 4.0 mg/L、Cd 0.3 mg/L；第 3 类（容量超 3 L 的烹调/储存器皿）为 Pb 1.5 mg/L、Cd 0.1 mg/L，并须附书面符合性声明（DoC）。'
        },
        {
          title: '4. 为何酸性、高温与机洗会加剧析出',
          type: 'science',
          boxText: 'pH 低于 4.5 的食物、高温及碱性洗碗机洗涤剂会加速釉面微裂与金属离子释出。',
          content: '长期盛放酸汤、柠檬汁或番茄酱会引发离子交换；粗糙百洁布和强碱洗碗剂则会磨蚀釉上贴花，导致旧餐具析出更高。'
        },
        {
          title: '5. 如何识别高风险陶瓷餐具',
          type: 'data',
          boxText: '无检测证明的古董、纪念品或内壁大面积鲜艳彩绘餐盘建议仅作装饰。',
          content: '避免来源不明的鲜红/橙/黄内壁彩盘，破损开片器皿不盛热酸食物，日常优先纯白釉面瓷器、透明玻璃或 304 不锈钢。'
        },
        {
          title: '6. 家庭安全替换清单',
          type: 'action',
          boxText: '将开片彩绘盘移出微波炉与酸性菜品用途，儿童与孕期家庭优先纯白瓷或高硼硅玻璃。',
          content: '装饰盘仅用于陈列，避免微波加热老旧裂纹陶瓷，购买大宗促销餐具前核查 RASFF 预警。'
        }
      ],
      conclusion: 'RASFF 2026.6316 与 2026.4680 表明彩釉陶瓷铅镉迁移仍是 2026 年监管重点。了解 84/500/EEC 限值并选用纯白釉面瓷或透明玻璃，可大幅降低日常重金属暴露。',
      faqs: [
        { question: '德国在 RASFF 2026.6316 中通报了什么？', answer: '2026 年 7 月 15 日通报中国产陶瓷餐盘在市场抽检中检出镉迁移。' },
        { question: '为什么 RASFF 2026.4680 被列为严重风险？', answer: '2026 年 5 月 28 日波兰通报中国产玻璃/陶瓷餐具铅镉迁移并覆盖至少 11 个欧盟国家，铅镉具神经与肾脏蓄积毒性。' },
        { question: '欧盟对平盘的铅镉法定限值是多少？', answer: '依据 84/500/EEC（第 1 类，深度 ≤25 mm）：铅 0.8 mg/dm²，镉 0.07 mg/dm²。' },
        { question: '为什么杯碗用 mg/L 而平盘用 mg/dm²？', answer: '平盘无法注液计容，故按面积计（mg/dm²）；深碗杯与大于 3 L 器皿按容积计（mg/L）。' },
        { question: '用洗碗机反复清洗能洗掉铅镉风险吗？', answer: '不能，强碱洗涤剂反而可能腐蚀釉上彩并增加重金属释放。' }
      ],
      relatedTools: [
        { name: '厨具重金属与 PFAS 有毒浸出评分卡', url: '/zh-cn/tools/toxic-leaching-scorecard/' },
        { name: '产品召回与包装扫描器', url: '/zh-cn/tools/product-recalls-scanner/' },
        { name: '食品接触材料迁移预测器', url: '/zh-cn/tools/food-contact-migration-predictor/' }
      ]
    },
    {
      slug: 'town-food-service-aluminum-saucepan-lead-recall-safety-guide',
      title: 'FDA 召回 Town Food Service 铝制奶锅（含铅风险，2025 年 12 月）：SKU 与替代指南',
      excerpt: '详列 FDA 2025 年 12 月召回的 Town Food Service 1–3 夸脱铝制奶锅（编号 35400–35403，SKU 843784003559–843784003580），涵盖美国 34 州、波多黎各与魁北克。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '不少餐厅与家庭默认商用渠道销售的铆接金属奶锅一定不含重金属。2025 年 12 月，FDA 抽检揭露了潜在风险：纽约布鲁克林 Town Food Service Equipment Co., Inc. 因检出可浸出铅而召回四款铝制奶锅（1 qt、1.5 qt、2 qt、3 qt）。这批产品于 2023 年 1 月 1 日至 2025 年 11 月 30 日销往美国 34 个州、波多黎各及加拿大魁北克市。',
      sections: [
        {
          title: '1. 涉事型号、货号与 UPC/SKU 清单',
          type: 'warning',
          boxText: '核对内壁压印刻度与铆接镀钢手柄，重点排查 35400、35401、35402 与 35403。',
          content: '2025 年 12 月 12 日公告涵盖：1 夸脱（35400，SKU 843784003559）、1.5 夸脱（35401，SKU 843784003566）、2 夸脱（35402，SKU 843784003573）与 3 夸脱（35403，SKU 843784003580）。前期召回启动始于 2025 年 10 月。'
        },
        {
          title: '2. 流通时间与地区覆盖',
          type: 'data',
          boxText: '2023 年 1 月 1 日至 2025 年 11 月 30 日流通至美国 34 州、波多黎各与魁北克市。',
          content: '商用厨具供应店同样面向零售家庭，因此涉事奶锅可能已流入餐车、社区食堂及个人厨房。'
        },
        {
          title: '3. 为何劣质再生铝合金会析出铅',
          type: 'science',
          boxText: '番茄、食醋、柑橘与葡萄酒等酸性酱汁在炖煮时会溶解未精炼合金中的铅杂质。',
          content: '合规 3003/3004 食品级铝材严格控铅，但再生废料若缺乏提纯与检测，铅易富集于晶界并在高温酸性炖煮中释放入汤汁。'
        },
        {
          title: '4. 慢性铅暴露的健康危害',
          type: 'warning',
          boxText: '血铅没有安全阈值；婴幼儿、儿童与孕妇面临不可逆的神经发育损伤风险。',
          content: '铅不会改变食物外观或味道，长期摄入会推高血铅并引发发育迟缓、智力下降、高血压与肾损伤。'
        },
        {
          title: '5. 立即处置与禁止捐赠提醒',
          type: 'regulation',
          boxText: '立即停用、严禁捐赠或转售，退回购买处全额退款（联系电话 718-388-5650）。',
          content: 'FDA 要求企业与消费者立即停用涉事锅具且不得转赠公益机构。退款或咨询可联系 718-388-5650（周一至周五 9:00–17:00 EST）。'
        },
        {
          title: '6. 安全升级替代方案',
          type: 'action',
          boxText: '日常酸性炖煮优先选用 NSF 认证 304（18-8）三层复合不锈钢奶锅。',
          content: '夹铝三层复合 304 不锈钢（优选 NSF/ANSI 2 认证）既导热均匀，又确保食物仅接触耐蚀钝化钢面。'
        }
      ],
      conclusion: 'Town Food Service 召回警示我们：缺乏溯源证明的裸铝锅可能潜藏可浸出铅。请立即核对 35400–35403 货号，切勿捐赠，并将酸性酱汁统一改用 304 不锈钢锅具。',
      faqs: [
        { question: '哪些 Town Food Service 铝制奶锅被召回？', answer: '1 qt（35400 / 843784003559）、1.5 qt（35401 / 843784003566）、2 qt（35402 / 843784003573）与 3 qt（35403 / 843784003580）。' },
        { question: '销售时间与地区有哪些？', answer: '2023 年 1 月 1 日至 2025 年 11 月 30 日销往美国 34 州、波多黎各及加拿大魁北克市。' },
        { question: '还能只用来烧开水吗？', answer: '不能。FDA 明确指示企业与消费者立即彻底停用涉事含铅铝制奶锅进行任何烹饪或食物储存，且严禁捐赠或转售。' },
        { question: '涉事铝制奶锅如何办理退货退款？', answer: '退回原购买处或致电 718-388-5650（美东时间周一至周五 9:00–17:00）。' },
        { question: '炖番茄或酸性酱汁推荐什么替代锅？', answer: '推荐 NSF/ANSI 2 认证的 304（18-8）三层复合不锈钢奶锅。' }
      ],
      relatedTools: [
        { name: '产品召回与包装扫描器', url: '/zh-cn/tools/product-recalls-scanner/' },
        { name: '厨具重金属与 PFAS 有毒浸出评分卡', url: '/zh-cn/tools/toxic-leaching-scorecard/' },
        { name: '厨具材质安全替换计算器', url: '/zh-cn/tools/material-swap-calculator/' }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-dishwasher-rinse-aid-alcohol-ethoxylates-gut-barrier-guide',
      title: '業務用食洗機リンス剤・アルコールエトキシレート＆腸管バリア安全ガイド（JACI 2023）',
      excerpt: 'Ogulur ら（2023年・JACI 151(2):469-484・PMID: 36464527）の論文解説と NSF/ANSI 3・FDA 21 CFR § 178.1010・EU 規則 (EC) 648/2004 の整理。',
      date: DATE,
      readTime: '9分で読める',
      author: AUTHOR,
      intro: '飲食店や給食施設、病院の業務用食洗機は 60〜90 秒の超高速サイクルで稼働します。水垢を防いで瞬間乾燥させるため、82〜85℃の最終すすぎ時に非イオン界面活性剤アルコールエトキシレート（AEO）を含む濃縮リンス剤が注入され、真水の二次すすぎは省かれがちです。スイスアレルギー喘息研究所（SIAF）の Ogulur ら（2023年）が JACI 誌（151(2):469–484、PMID: 36464527、DOI: 10.1016/j.jaci.2022.10.020）で発表した研究は、この乾燥被膜が腸管上皮バリアに与える影響を検証しました。',
      sections: [
        {
          title: '1. Ogulur ら（2023年・JACI / PMID: 36464527）の検証内容',
          type: 'science',
          boxText: '1:20,000〜1:40,000 の高希釈アルコールエトキシレートでもヒト腸管オルガノイドの TEER 低下とタイトジャンクション損傷が確認された。',
          content: 'チューリッヒ大学 SIAF の Cezmi Akdis 教授らのチームは、ヒト腸管上皮細胞と腸オルガノイドに業務用・家庭用食洗剤およびリンス剤を段階希釈して曝露しました。洗剤単体よりも、リンス剤の主成分アルコールエトキシレートが TEER 低下・Claudin-1/ZO-1 分解・細胞死・炎症シグナル上昇を強く引き起こしました。'
        },
        {
          title: '2. なぜ業務用 60〜90 秒サイクルは家庭用より残留が多いのか',
          type: 'warning',
          boxText: '大半の業務用フード・コンベア・グラス洗浄機にはリンス剤後の真水二次すすぎがない。',
          content: 'NSF/ANSI 3 に準拠する高温業務用機は 82℃以上の最終すすぎで食器表面を 71℃以上に達しさせ、そのまま乾燥させます。対して家庭用食洗機は 90〜180 分かけて複数回の清水すすぎと完全排水を行うため、残留量は大幅に低くなります。'
        },
        {
          title: '3. 規制背景：FDA 21 CFR § 178.1010 と EU 規則 (EC) 648/2004',
          type: 'regulation',
          boxText: '殺菌剤規定と界面活性剤の生分解性規制は別々の枠組みで運用されている。',
          content: '米国では FDA 21 CFR § 178.1010 が塩素・ヨウ素・第四級アンモニウム等の殺菌溶液を規定し、業務用機性能は NSF/ANSI 3 が担います。EU では規則 (EC) No 648/2004 がアルコールエトキシレートの最終好気的生分解性やリン制限・成分開示を義務付けていますが、TEER 試験に基づく食器表面の残留上限値は未設定です。'
        },
        {
          title: '4. 界面活性剤を最も吸着しやすい食器素材',
          type: 'data',
          boxText: 'シリコン・メラミン樹脂・傷のついた PP は施釉磁器や 18-10 ステンレスより大幅に多く残留を保持する。',
          content: '両親媒性の AEO は疎水性ポリマーと微細傷に結合しやすく、乳幼児用シリコンプレートや食堂メラミントレイに残りやすくなります。熱いコーヒー・トマトスープ・脂質の多い料理が乾燥被膜を効率よく溶出させます。'
        },
        {
          title: '5. 臨床的視点：特に配慮したい人',
          type: 'tip',
          boxText: 'オルガノイド結果は機序的知見であり直接の臨床証明ではないが、敏感な消化管では合理的な予防価値がある。',
          content: '試験管内モデルは胃液希釈や粘液緩衝・上皮ターンオーバーを完全には再現しません。ただしクローン病・潰瘍性大腸炎・セリアック病・好酸球性食道炎・3歳未満の乳幼児では、負担の少ない回避策が有益です。'
        },
        {
          title: '6. 今日から実践できる4ステップ対策',
          type: 'action',
          boxText: '外食時の水洗い、乳幼児シリコンの手洗い、家庭での 5% 白酢／10% クエン酸代用で曝露を大幅削減。',
          content: '①外食時にグラスやカトラリーを水でさっと濯ぐかペーパーで拭く。②乳幼児用シリコン食器は業務用機に入れず無香料洗剤で手洗い。③施設側では二次清水すすぎ導入と注入ポンプ較正を進める。④家庭では機種仕様で許可されている場合、5%ホワイトビネガーまたは10%クエン酸を活用する。'
        }
      ],
      conclusion: 'Ogulur ら（2023年・JACI・PMID: 36464527）は業務用リンス剤残留と腸管バリアに関する重要な学術的議論を拓きました。外食時の水洗い・乳幼児食器の手洗い・家庭用代替策といった小さな習慣で日常の曝露を現実的に下げられます。',
      faqs: [
        { question: 'Ogulur ら（2023年・PMID: 36464527）が問題視した成分は？', answer: '業務用リンス剤に含まれる非イオン界面活性剤アルコールエトキシレートで、1:20,000〜1:40,000 希釈でも TEER 低下や Claudin-1/ZO-1 損傷を引き起こしました。' },
        { question: '業務用食洗機に真水二次すすぎの法的義務はありますか？', answer: 'いいえ。NSF/ANSI 3 準拠の高速機でも瞬間乾燥のため最終リンス剤噴射後すぐ終了する設計が一般的です。' },
        { question: 'EU 規則 (EC) 648/2004 はアルコールエトキシレートを禁止していますか？', answer: '禁止していません。好気的生分解性・成分情報開示・リン規制を求めています。' },
        { question: 'JACI 2023 研究は外食が IBD の原因と証明したのですか？', answer: '直接の臨床因果証明ではなく強力な機序的実験データですが、脆弱な層での現実的予防を裏付けます。' },
        { question: '家庭で使える低残留の代替品は？', answer: '追加清水すすぎ・シリコンの手洗い、メーカー許可範囲での 5% 白酢または 10% クエン酸が挙げられます。' }
      ],
      relatedTools: [
        { name: '業務用食洗機リンス剤＆腸管バリアモデラー', url: '/ja/tools/commercial-dishwasher-rinse-aid-modeler/' },
        { name: '食洗機熱殺菌 (NSF/ANSI 184) 計算機', url: '/ja/tools/dishwasher-thermal-sanitize-calculator/' },
        { name: '業務用調理器具 NSF/ANSI 2・51 診断', url: '/ja/tools/commercial-cookware-nsf-inspector/' }
      ]
    },
    {
      slug: 'ceramic-plates-lead-cadmium-rasff-2026-6316-4680-safety-guide',
      title: '陶磁器プレートの鉛・カドミウム警告：EU RASFF 2026.6316・2026.4680（84/500/EEC）',
      excerpt: 'ドイツ通知 RASFF 2026.6316（カドミウム）とポーランド重大リスク通知 2026.4680（11か国以上に流通した鉛・カドミウム）を指令 84/500/EEC・2005/31/EC と解説。',
      date: DATE,
      readTime: '8分で読める',
      author: AUTHOR,
      intro: '鮮やかな赤・橙・黄色の釉薬は陶磁器を魅力的にしますが、焼成不良や上絵具の不具合があると酸性食品へ重金属が溶出します。2026年半ば、EU の RASFF で2件の重要通知が発生しました。ドイツは 2026年7月15日に中国製陶磁器プレートからのカドミウム移行（2026.6316）を通知し、ポーランドは 2026年5月28日に少なくとも 11か国に流通したガラス／陶磁器の鉛・カドミウム移行（2026.4680・重大リスク）を通報しました。',
      sections: [
        {
          title: '1. EU RASFF 2026.6316（2026年7月15日）：陶磁器プレートのカドミウム',
          type: 'warning',
          boxText: 'ドイツの市場検査で中国製陶磁器プレートからカドミウム移行が検出され、2026.6316 が通知された。',
          content: 'カドミウム顔料は鮮やかな赤・橙・黄色を発色します。焼成温度不足や不安定な釉薬組成では、トマトソース・酢・柑橘汁との接触でカドミウムが溶け出します。'
        },
        {
          title: '2. EU RASFF 2026.4680（2026年5月28日）：11か国以上の重大リスク通知',
          type: 'warning',
          boxText: 'ポーランドは鉛・カドミウム移行を重大リスクと判定し、欧州 11か国以上への流通が追跡された。',
          content: '流通先はオーストリア、ブルガリア、クロアチア、チェコ、ドイツ、ハンガリー、イタリア、オランダ、ポルトガル、ルーマニア、スロベニアに及び、安価な輸入食器が一気に広範囲へ拡散する構造を示しました。'
        },
        {
          title: '3. EU 法定上限：指令 84/500/EEC と 2005/31/EC',
          type: 'regulation',
          boxText: '平皿（カテゴリ1）：鉛 0.8 mg/dm²・カドミウム 0.07 mg/dm²。深皿・マグ（カテゴリ2）：鉛 4.0 mg/L・カドミウム 0.3 mg/L。',
          content: '指令 84/500/EEC（2005/31/EC 改正）は4%酢酸抽出試験でカテゴリ1（深さ 25 mm 以下）を Pb 0.8 mg/dm²・Cd 0.07 mg/dm²、カテゴリ2（25 mm 超）を Pb 4.0 mg/L・Cd 0.3 mg/L、カテゴリ3（調理用・3 L 超）を Pb 1.5 mg/L・Cd 0.1 mg/L と規定し、適合宣言書（DoC）を義務付けています。'
        },
        {
          title: '4. 酸・熱・食洗機が溶出を加速させる理由',
          type: 'science',
          boxText: 'pH 4.5 未満の酸性食品や高温・アルカリ性洗剤が上絵具や貫入の劣化を早める。',
          content: '酢・柑橘・トマトの酸はイオン交換で重金属を引き出します。研磨スポンジや食洗機のアルカリ洗浄も上絵具を侵食し溶出リスクを高めます。'
        },
        {
          title: '5. 高リスク食器を見分けるポイント',
          type: 'data',
          boxText: '試験証明のないヴィンテージ品・土産品・鮮やかな内面絵付皿は装飾専用に。',
          content: '出所不明の赤・橙・黄色の内面着色を避け、欠けや貫入のある古い皿で熱い酸性料理を扱わないことが重要です。'
        },
        {
          title: '6. 安全な入れ替えチェックリスト',
          type: 'action',
          boxText: '貫入のある彩釉皿は電子レンジや酸性食品から外し、白い磁器か透明ガラスへ。',
          content: '装飾品は観賞専用とし、乳幼児・妊婦向けには無着色の磁器・ホウケイ酸ガラス・304 ステンレスを優先してください。'
        }
      ],
      conclusion: 'RASFF 2026.6316 と 2026.4680 は 2026年も陶磁器の鉛・カドミウムが主要監査対象であることを示しています。84/500/EEC の基準を知り、白い施釉磁器や透明ガラスを日常使いに選ぶことが最善の対策です。',
      faqs: [
        { question: 'ドイツは RASFF 2026.6316 で何を通知しましたか？', answer: '2026年7月15日、中国製陶磁器プレートからのカドミウム移行を市場検査で検出しました。' },
        { question: 'なぜ RASFF 2026.4680 は重大リスク扱いなのですか？', answer: '欧州 11か国以上に流通した食器から神経・腎毒性の蓄積性重金属（鉛・カドミウム）が移行したためです。' },
        { question: 'EU の平皿に対する鉛・カドミウム上限は？', answer: 'カテゴリ1（深さ 25 mm 以下）で鉛 0.8 mg/dm²、カドミウム 0.07 mg/dm² です。' },
        { question: 'なぜマグカップは mg/L、平皿は mg/dm² なのですか？', answer: '平皿は液体を満たせないため面積基準（mg/dm²）、深皿や3 L超の容器は容積基準（mg/L）を用いるためです。' },
        { question: '食洗機で洗えば鉛やカドミウムは安全になりますか？', answer: 'いいえ。アルカリ性洗剤が上絵具を傷め、かえって溶出が増えることがあります。' }
      ],
      relatedTools: [
        { name: '調理器具重金属＆PFAS溶出スコアカード', url: '/ja/tools/toxic-leaching-scorecard/' },
        { name: 'リコール＆製品スキャナー', url: '/ja/tools/product-recalls-scanner/' },
        { name: '食品接触材料化学移行予測器', url: '/ja/tools/food-contact-migration-predictor/' }
      ]
    },
    {
      slug: 'town-food-service-aluminum-saucepan-lead-recall-safety-guide',
      title: 'Town Food Service アルミ片手鍋の鉛リコール（FDA 2025年12月）：SKU・交換ガイド',
      excerpt: 'FDA が 2025年12月に公表した Town Food Service 製アルミ片手鍋 1〜3 qt（品番 35400〜35403・SKU 843784003559〜843784003580）の鉛リコールを解説。',
      date: DATE,
      readTime: '8分で読める',
      author: AUTHOR,
      intro: '業務用流通のアルミ片手鍋は重金属フリーと思われがちですが、2025年12月の FDA 抜取検査は重要な警告を発しました。ニューヨーク州ブルックリンの Town Food Service Equipment Co., Inc. は、溶出性鉛のリスクから 4 サイズ（1 qt・1.5 qt・2 qt・3 qt）のアルミ片手鍋をリコールしました。2023年1月1日〜2025年11月30日に米国 34州、プエルトリコ、カナダ・ケベック市へ流通しています。',
      sections: [
        {
          title: '1. 対象モデル・品番・SKU 一覧',
          type: 'warning',
          boxText: '内面の目盛り刻印とリベット留めスチール柄を持つ 35400〜35403 を確認。',
          content: '2025年12月12日発表の対象は 1 qt（35400 / SKU 843784003559）、1.5 qt（35401 / 843784003566）、2 qt（35402 / 843784003573）、3 qt（35403 / 843784003580）の 4 製品です。'
        },
        {
          title: '2. 流通期間と対象地域',
          type: 'data',
          boxText: '2023年1月1日〜2025年11月30日に米国 34州・プエルトリコ・ケベック市で流通。',
          content: '業務用卸を通じて一般家庭やフードトラックにも流入している可能性があり、購入履歴の確認が欠かせません。'
        },
        {
          title: '3. 不純アルミ合金から鉛が溶出する仕組み',
          type: 'science',
          boxText: 'トマト・酢・柑橘・ワインなど酸性ソースの加熱が合金中の鉛不純物を抽出する。',
          content: '規格準拠の 3003/3004 材と異なり、精錬管理の甘い再生アルミでは結晶粒界に鉛が混入し、高温・低 pH 調理で溶け出します。'
        },
        {
          title: '4. 慢性的な鉛曝露の健康リスク',
          type: 'warning',
          boxText: '血中鉛濃度に安全域はなく、乳幼児・子ども・妊婦に重大な神経発達リスクがある。',
          content: '鉛は無味無臭で食品の外観を変えず、反復摂取で発達遅滞・IQ低下・高血圧・腎障害を招く恐れがあります。'
        },
        {
          title: '5. 即時対応と譲渡禁止',
          type: 'regulation',
          boxText: '直ちに使用中止し、絶対に寄付・転売せず購入店へ返金相談（米国窓口 718-388-5650）。',
          content: 'FDA はすべての調理・保存からの即時除外と譲渡禁止を求めています。問い合わせは 718-388-5650（平日 9:00〜17:00 EST）です。'
        },
        {
          title: '6. 安全なステンレス鍋への切り替え',
          type: 'action',
          boxText: '酸性ソース調理は NSF 認証 304（18-8）三層ステンレス片手鍋へ移行。',
          content: 'アルミ芯を挟んだ三層 304 ステンレス（NSF/ANSI 2 推奨）なら高い熱伝導を維持しつつ、食品接触面を耐食鋼に限定できます。'
        }
      ],
      conclusion: 'Town Food Service のリコールは、出所・規格不明の裸アルミ鍋が鉛リスクを伴う現実を示しました。品番 35400〜35403 を確認し、譲渡せず、酸性調理には 304 ステンレスを選んでください。',
      faqs: [
        { question: 'リコール対象の Town Food Service 鍋は？', answer: '1 qt（35400 / 843784003559）、1.5 qt（35401 / 843784003566）、2 qt（35402 / 843784003573）、3 qt（35403 / 843784003580）です。' },
        { question: 'いつ・どこで流通しましたか？', answer: '2023年1月1日〜2025年11月30日に米国 34州、プエルトリコ、ケベック市で流通しました。' },
        { question: 'お湯を沸かすだけなら使えますか？', answer: 'いいえ。FDA は調理・保存すべてでの即時使用中止と寄付禁止を指示しています。' },
        { question: '返金・問い合わせ先は？', answer: '購入店へ返品するか 718-388-5650（米国東部時間 平日 9:00〜17:00）に連絡してください。' },
        { question: 'トマトや酸性ソース向きの代替鍋は？', answer: 'NSF/ANSI 2 認証の三層 304（18-8）ステンレス片手鍋が最適です。' }
      ],
      relatedTools: [
        { name: 'リコール＆製品スキャナー', url: '/ja/tools/product-recalls-scanner/' },
        { name: '調理器具重金属＆PFAS溶出スコアカード', url: '/ja/tools/toxic-leaching-scorecard/' },
        { name: '安全な調理器具素材スワップ計算機', url: '/ja/tools/material-swap-calculator/' }
      ]
    }
  ]
};

const LANG_FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json'
};

for (const [lang, relPath] of Object.entries(LANG_FILES)) {
  const fullPath = path.join(ROOT, relPath);
  const existing = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const toAdd = GUIDES[lang];
  let added = 0;

  for (const guide of toAdd) {
    const idx = existing.findIndex((g) => g.slug === guide.slug);
    if (idx >= 0) {
      existing[idx] = guide;
    } else {
      existing.push(guide);
      added++;
    }
  }

  fs.writeFileSync(fullPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`✅ ${relPath}: total=${existing.length} (added=${added})`);
}
