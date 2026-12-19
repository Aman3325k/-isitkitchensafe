#!/usr/bin/env node
/**
 * Wave 116 Multilingual Safety Guides Builder (Idempotent & CRLF-safe)
 * Publishes 3 authoritative, regulatory-grounded safety guides across 5 languages (173 -> 176, 880 articles):
 *   1. commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide
 *   2. cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide
 *   3. nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-19';

const FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json'
};

function tUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

const GUIDES = {
  en: [
    {
      slug: 'commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide',
      title: 'NSF/ANSI 2, 51 & FDA Food Code 2022 Cookware Sanitation Guide: When to Resurface or Discard',
      excerpt: 'How NSF/ANSI Standard 2 (1/4-inch corner radii), Standard 51, NSF 3, and FDA Food Code § 4-101.11 / § 4-501.12 / § 4-501.114 govern cookware biofilms, cutting boards, and sanitizer corrosion.',
      date: DATE,
      readTime: '9 min read',
      author: 'IsItKitchenSafe',
      intro: 'In both restaurant kitchens and heavy-use home kitchens, food safety failures rarely begin with spotless cookware—they start inside knife grooves, pitted stainless welds, flaking coatings, and cloudy plastic containers where organic residue shields bacteria from heat and chemical sanitizers. NSF/ANSI Standards 2, 3, and 51 paired with the US FDA Food Code 2022 establish precise engineering and operational limits explaining when multiuse equipment stays safe, when it must be resurfaced, and when immediate condemnation is required.',
      sections: [
        {
          title: '1. NSF/ANSI Standard 2: Smoothness, Cleanability & the 1/4-Inch Corner Radius Rule',
          type: 'fact',
          boxText: 'NSF/ANSI 2 eliminates sharp 90° interior welds: food-zone internal angles require a continuous 1/4-inch (6.35 mm) minimum radius so cleaning tools reach every surface.',
          content: 'NSF/ANSI Standard 2 (Food Equipment) establishes minimum sanitation and design criteria for commercial food-handling gear including prep tables, sinks, stockpots, pans, and cutting boards. Every food-contact surface must be smooth, corrosion-resistant, non-absorbent, and easily cleanable without hidden seams, unsealed rivets, or rough casting pores. Critically, internal vertical and horizontal intersections inside food zones cannot form sharp 90-degree corners—they must be coved to a minimum continuous 1/4-inch (6.35 mm) radius so brushes, cloths, and detergent jets dislodge grease before biofilms mature.'
        },
        {
          title: '2. NSF/ANSI Standard 51: Chemical Purity of Plastics, Coatings & Elastomers',
          type: 'fact',
          boxText: 'Standard 51 requires solvent extraction screening so food-zone polymers, coatings, and gaskets resist chemical leaching and sanitizer degradation.',
          content: 'While Standard 2 governs geometry and structural cleanability, NSF/ANSI Standard 51 (Food Equipment Materials) regulates material formulation safety. Plastics, non-stick coatings, silicone spatulas, rubber blender gaskets, and sealants undergo chemical extraction and thermal-durability testing to ensure they do not migrate hazardous metals, monomers, phthalates, or odors during hot-food contact or repeated chemical sanitizing cycles.'
        },
        {
          title: '3. FDA Food Code § 4-501.12: Deeply Grooved Cutting Boards & Persistent Biofilms',
          type: 'warning',
          boxText: 'When knife scores exceed 1.0–1.5 mm in HDPE cutting boards, fats and proteins block sanitizer contact—turning boards into reservoirs for Listeria and Salmonella.',
          content: 'Under FDA Food Code 2022 § 4-501.12 (Cutting Surfaces), plastic or wood cutting boards that become heavily scratched, scored, or pitted can no longer be effectively cleaned and sanitized. Once deep grooves accumulate lipids and meat proteins, neither hot wash water nor chemical sanitizers penetrate the bottom of the crevice, allowing bacterial biofilms such as Listeria monocytogenes and Salmonella enterica to survive washing. Operations must mechanically plane/resurface qualifying boards or discard them immediately.'
        },
        {
          title: '4. NSF/ANSI 3 vs. FDA § 4-501.114: High-Temp Thermal vs. Chemical Sanitizer Corrosion',
          type: 'warning',
          boxText: 'Chlorine bleach (50–100 ppm) pits 304 stainless steel welds over time; high-alkalinity dishwasher detergents (pH > 11) strip bare aluminum oxide layers.',
          content: 'Commercial warewashing relies on two validated pathways: thermal sanitization under NSF/ANSI Standard 3 (minimum 180°F / 82°C final rinse achieving 160°F / 71°C utensil surface temperature) or chemical sanitization under FDA Food Code § 4-501.114 (such as chlorine bleach at 50–100 ppm or quaternary ammonium at 150–400 ppm, verified with test strips). Low-temp chlorine machines accelerate chloride pitting along stress welds in 304 stainless steel and craze polycarbonate storage tubs, while caustic alkaline detergents corrode bare 3003/3004 aluminum into black smudge oxide.'
        },
        {
          title: '5. FDA § 4-101.11 & § 4-101.14: Multiuse Non-Stick Flaking & Reactive Metal Limits',
          type: 'warning',
          boxText: 'Peeling PTFE, crazed polycarbonate, or bare aluminum/copper in pH < 5.0 acidic sauces violate multiuse food-contact material integrity rules.',
          content: 'FDA Food Code § 4-101.11 requires multiuse utensils to resist chipping, cracking, crazing, scoring, and pitting throughout service life. Even NSF-certified commercial non-stick fry pans (typically heavy-gauge 3.5–4.5 mm 3004 aluminum or clad steel) must be decommissioned the moment coatings flake or expose bare core metal. Under § 4-101.14, bare aluminum, galvanized metal, and unlined copper must not remain in contact with acidic foods such as tomatoes, citrus marinades, or vinegar.'
        },
        {
          title: '6. Health Inspection Priority Violations vs. Home Kitchen Audit Checklist',
          type: 'tip',
          boxText: 'Use test strips for sanitizers, retire flaking coated pans immediately, replace cloudy polycarbonate bins with #5 PP or 304 stainless, and inspect gaskets weekly.',
          content: 'During commercial health inspections, cracked, pitted, or biofilm-harboring food-contact surfaces can trigger an FDA Priority Violation requiring immediate removal or corrective action within 24 hours. At home, adopting the same lifecycle checklist prevents hidden exposure: discard non-stick skillets once flaking begins, sand or replace deeply gouged cutting boards, swap clouded polycarbonate tubs for clear #5 polypropylene or borosilicate glass, hand-wash bare aluminum sheet pans with neutral pH soap, and disassemble blender blade gaskets after every hot-liquid batch.'
        }
      ],
      conclusion: 'NSF/ANSI Standards 2, 3, and 51 plus FDA Food Code 2022 translate microbiology and materials science into clear retirement triggers. Audit your cookware surface condition and warewashing chemistry regularly to stop biofilm buildup and premature metal or polymer degradation before it reaches food.',
      faqs: [
        {
          question: 'What is the difference between NSF/ANSI Standard 2 and Standard 51?',
          answer: 'NSF/ANSI Standard 2 governs the physical design, cleanability, and construction of commercial food equipment—such as smooth non-absorbent finishes and the minimum 1/4-inch (6.35 mm) internal corner radius. NSF/ANSI Standard 51 evaluates the toxicological purity and chemical safety of the underlying materials (plastics, coatings, resins, and elastomers) used in food zones.'
        },
        {
          question: 'Why does FDA Food Code § 4-501.12 require discarding or resurfacing grooved cutting boards?',
          answer: 'Deep knife scores (above 1.0–1.5 mm) trap proteins and fats inside narrow crevices that brushes and sanitizers cannot reach. This shields Listeria and Salmonella biofilms across wash cycles, creating ongoing cross-contamination risk to ready-to-eat foods.'
        },
        {
          question: 'What sanitizer concentrations does FDA Food Code § 4-501.114 specify?',
          answer: 'For no-rinse food-contact sanitizing, FDA § 4-501.114 specifies narrow verified bands—typically 50–100 ppm for chlorine bleach (hypochlorite) or 150–400 ppm for quaternary ammonium compounds (quat) matching label instructions, monitored using chemical test strips.'
        },
        {
          question: 'Can bare aluminum pans go through a commercial high-temp dishwasher?',
          answer: 'No. High-alkalinity commercial dishwasher detergents (pH > 11) attack aluminum oxide, producing powdery black oxidation residue and accelerating surface pitting. Hand-wash bare aluminum cookware with neutral-pH detergent (pH 6.5–8.0) or upgrade to 304 stainless steel pans.'
        },
        {
          question: 'When should a commercial or home non-stick pan be permanently retired?',
          answer: 'Retire any PTFE or ceramic-coated pan immediately if it flakes, peels, blisters, develops deep gouges down to the aluminum core, or loses release integrity after overheating above 260°C (500°F).'
        }
      ],
      relatedTools: [
        { name: 'Commercial Cookware NSF/ANSI Inspector', url: tUrl('en', 'commercial-cookware-nsf-inspector') },
        { name: 'Cutting Board Microplastic & Pathogen Analyzer', url: tUrl('en', 'cutting-board-microplastic-pathogen-analyzer') },
        { name: 'Dishwasher Thermal Sanitize Calculator', url: tUrl('en', 'dishwasher-thermal-sanitize-calculator') }
      ]
    },
    {
      slug: 'cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide',
      title: 'Cast Iron Pan Arsenic Migration Alerts: EU RASFF 2026.5127 & 2026.4271 Safety Guide',
      excerpt: 'Why Austria issued back-to-back serious EU RASFF alerts (2026.4271 & 2026.5127) in May–June 2026 for arsenic migrating from cast iron pans, plus CoE CM/Res(2020)9 limits and safe-use checks.',
      date: DATE,
      readTime: '8 min read',
      author: 'IsItKitchenSafe',
      intro: 'Traditional cast iron skillets are widely praised as PFAS-free kitchen workhorses—yet metallurgy quality still matters. In May and June 2026, Austria filed two consecutive "serious risk" EU Rapid Alert System for Food and Feed (RASFF) notifications—2026.4271 (May 15, 2026, origin Netherlands) and 2026.5127 (June 10, 2026, origin Canada via the Netherlands)—flagging hazardous arsenic migration from cast iron pans. Here is what those alerts mean, how Europe sets elemental release limits, and how home cooks can protect their kitchens.',
      sections: [
        {
          title: '1. Verified Timeline: EU RASFF Alerts 2026.4271 & 2026.5127',
          type: 'warning',
          boxText: 'RASFF 2026.4271 (May 15, 2026) and 2026.5127 (June 10, 2026) both classified arsenic migration from cast iron pans as a "serious" food-contact risk.',
          content: 'Austria notified EU RASFF case 2026.4271 on May 15, 2026 covering arsenic migration from a cast iron pan linked to the Netherlands. Less than a month later on June 10, 2026, Austria issued follow-up alert 2026.5127 targeting arsenic migration from a cast iron pan originating in Canada and distributed through the Netherlands, prompting multi-country distribution tracking across EU states including Finland, Slovenia, Sweden, and Germany. Both alerts rated the health risk decision as serious.'
        },
        {
          title: '2. Why Can Trace Arsenic Appear in Uncertified Cast Iron Alloys?',
          type: 'fact',
          boxText: 'Scrap-metal feedstock variability and poor foundry refining can carry trace arsenic, lead, or antimony into raw iron castings.',
          content: 'Pure iron itself does not contain arsenic, and reputable heritage foundries source tightly assayed pig iron and certified clean steel scrap. However, poorly controlled recycled scrap streams or inferior foundry coatings/sand-mold binders can introduce trace elemental contaminants—including arsenic (As), lead (Pb), or antimony (Sb). When acidic or salty foods simmer in raw or poorly seasoned cast iron, iron dissolves alongside any tramp impurities embedded in the surface metal.'
        },
        {
          title: '3. Council of Europe CM/Res(2020)9 & the 0.002 mg/kg Arsenic Release Limit',
          type: 'fact',
          boxText: 'The EDQM Technical Guide supporting CoE CM/Res(2020)9 sets a strict Specific Release Limit (SRL) for arsenic of 0.002 mg/kg (2 µg/kg) in food or simulant.',
          content: 'In Europe, food-contact metals and alloys are evaluated under Council of Europe Resolution CM/Res(2020)9 and the accompanying EDQM Technical Guide for Metals and Alloys used in Food Contact Materials. Because inorganic arsenic is a known human carcinogen with no safe excess threshold, its Specific Release Limit (SRL) as a contaminant is set extremely low at 0.002 mg/kg (2 micrograms per kilogram of food simulant)—far tighter than limits for iron, zinc, or aluminum.'
        },
        {
          title: '4. Acidic Foods, Simmering Time & Seasoning Integrity',
          type: 'warning',
          boxText: 'Simmering tomato sauce, vinegar glazes, or wine reductions (pH < 4.5) in bare cast iron sharply accelerates metal dissolution and strips seasoning layers.',
          content: 'Even in compliant raw cast iron, prolonged contact with acidic foods (pH below 4.5) hydrolyzes polymerized triglyceride seasoning and exposes bare metallic iron to organic acid chelation. In a pan carrying trace alloy impurities or defective pre-seasoning, boiling vinegar or tomato sauces for 20–60 minutes dramatically elevates elemental migration compared to quick high-heat searing of dry proteins in a well-seasoned skillet.'
        },
        {
          title: '5. How to Identify Safer Cast Iron & Check Recall Notices',
          type: 'tip',
          boxText: 'Favor transparent foundries offering third-party EN 13834 / CM/Res(2020)9 or ISO 17025 lab test reports, and check EU Safety Gate / national recall portals.',
          content: 'If you purchased a cast iron skillet sold across Europe between 2024 and 2026, inspect your retailer account emails, the EU RASFF Window, and national food-agency recall pages for batch matches tied to alerts 2026.4271 or 2026.5127. When buying new cast iron, avoid unbranded ultra-cheap imports with vague "pre-seasoned coating" claims; choose established manufacturers publishing raw-material provenance and heavy-metal extraction testing against CoE CM/Res(2020)9.'
        },
        {
          title: '6. Best Practices: Matching Cookware Substrate to Dish Acidity',
          type: 'tip',
          boxText: 'Reserve raw cast iron for searing, roasting, and frying; switch to passivated 304/316L stainless steel, enameled cast iron, or borosilicate glass for acidic simmers.',
          content: 'The simplest risk-reduction habit requires zero extra equipment: keep seasoned raw cast iron for dry, neutral, or high-fat cooking (steaks, cornbread, roasted vegetables, shallow frying), and reach for certified 304/316L tri-ply stainless steel or Type 3.3 borosilicate glass for tomato sauces, citrus braises, and wine reductions. Never use suspect or recalled cast iron for food preparation—stop use immediately and contact the seller.'
        }
      ],
      conclusion: 'EU RASFF alerts 2026.5127 and 2026.4271 prove that even classic "non-toxic" cookware categories require supply-chain accountability. Choose foundry-transparent cast iron, respect the 0.002 mg/kg CoE CM/Res(2020)9 arsenic benchmark, and cook acidic sauces in passivated stainless steel or borosilicate glass.',
      faqs: [
        {
          question: 'What were EU RASFF Alerts 2026.4271 and 2026.5127?',
          answer: 'Both were serious-risk food-contact alert notifications filed by Austria in May and June 2026 concerning arsenic migration from cast iron pans: 2026.4271 (May 15, 2026, origin Netherlands) and 2026.5127 (June 10, 2026, origin Canada distributed via the Netherlands to EU markets including Finland, Slovenia, Sweden, and Germany).'
        },
        {
          question: 'What is the European limit for arsenic release from metal cookware?',
          answer: 'Under the EDQM Technical Guide tied to Council of Europe Resolution CM/Res(2020)9, the Specific Release Limit (SRL) for arsenic as a contaminant in food-contact metals and alloys is 0.002 mg/kg (2 µg/kg) of food or simulant.'
        },
        {
          question: 'Are all cast iron skillets unsafe because of these recalls?',
          answer: 'No. Properly assayed cast iron from reputable foundries using clean iron feedstock remains a durable, PFAS-free cookware option. Alerts 2026.4271 and 2026.5127 highlight why alloy purity testing and avoiding uncertified discount imports matter.'
        },
        {
          question: 'Does simmering tomato sauce in cast iron increase heavy-metal leaching?',
          answer: 'Yes. Low-pH ingredients such as tomatoes, vinegar, lemon juice, and wine erode protective oil seasoning and accelerate chemical dissolution of iron and any trace tramp impurities present in the casting.'
        },
        {
          question: 'What should I do if my cast iron pan may be affected by a recall?',
          answer: 'Stop using it for cooking immediately, check your purchase receipt or product packaging against EU RASFF / national food safety recall notices, and contact the retailer or distributor for refund or safe disposal guidance.'
        }
      ],
      relatedTools: [
        { name: 'Cast Iron Seasoning Degradation Modeler', url: tUrl('en', 'cast-iron-seasoning-degradation-modeler') },
        { name: 'Toxic Leaching & PFAS Risk Scorecard', url: tUrl('en', 'toxic-leaching-scorecard') },
        { name: 'Safe Material Swap Calculator', url: tUrl('en', 'material-swap-calculator') }
      ]
    },
    {
      slug: 'nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide',
      title: 'Nylon Spatula MDA Migration (RASFF 2026.10256) & Polypropylene Plates (2026.3522): 2026 EU Rules',
      excerpt: 'Inside France’s November 2026 RASFF alert 2026.10256 (4,4’-methylenedianiline in a nylon spatula), Italy’s PP plate rejection 2026.3522, Regulation (EU) 2026/245, and BPA update 2026/250.',
      date: DATE,
      readTime: '9 min read',
      author: 'IsItKitchenSafe',
      intro: 'Everyday plastic spatulas and reusable picnic plates face aggressive heat, fats, and acids—exactly the conditions where residual polymerization monomers leach into meals. On November 18, 2026, France notified EU RASFF case 2026.10256 flagging carcinogenic primary aromatic amine 4,4’-methylenedianiline (MDA) migration from a non-scratch nylon spatula made in China. Earlier on April 23, 2026, Italy issued border rejection 2026.3522 blocking reusable polypropylene plates from Türkiye that exceeded overall migration limits. Here is how these cases intersect with Regulation (EU) No 10/2011 and the major 2026 EU plastic amendments.',
      sections: [
        {
          title: '1. Nov 18, 2026 EU RASFF 2026.10256: 4,4’-Methylenedianiline (MDA) in Nylon Spatulas',
          type: 'warning',
          boxText: 'RASFF 2026.10256 flagged 4,4’-methylenedianiline (CAS 101-77-9), a regulated primary aromatic amine (PAA), migrating from a non-scratch nylon spatula.',
          content: 'France submitted RASFF notification 2026.10256 on November 18, 2026 covering a non-scratch nylon spatula originating from China after laboratory migration tests detected 4,4’-methylenedianiline (MDA). Classified as an information notification for follow-up with a potentially serious risk profile, the finding echoes a recurring industry issue: poorly polymerized polyamide (nylon 6 / 6,6) utensils, black carbon-based dyes, or fiberglass-reinforced resin blends can release residual aromatic amine monomers when dipped into simmering soups, acidic sauces, or hot frying oils.'
        },
        {
          title: '2. Why Primary Aromatic Amines Have a Zero-Detection Threshold in EU Law',
          type: 'fact',
          boxText: 'Under Regulation (EU) No 10/2011, unlisted primary aromatic amines (PAAs) must not be detectable above 0.01 mg/kg (10 µg/kg) in food or food simulant.',
          content: '4,4’-Methylenedianiline is classified in the EU as a suspected human carcinogen and potent sensitizer. Commission Regulation (EU) No 10/2011 prohibits plastic food-contact articles from releasing PAAs in detectable quantities—setting an analytical detection ceiling of 0.01 mg/kg of food or food simulant for unlisted PAAs (such as hot 3% acetic acid migration tests simulating tomato sauce or vinegar cooking). Even leaving a cheap nylon turner resting inside a hot skillet multiplies extraction kinetics dramatically.'
        },
        {
          title: '3. Apr 23, 2026 EU RASFF 2026.3522: Polypropylene Plates Failing Overall Migration Limits',
          type: 'warning',
          boxText: 'Italy rejected a shipment of reusable, recyclable polypropylene (#5 PP) plates from Türkiye after overall migration exceeded Regulation (EU) No 10/2011 limits.',
          content: 'On April 23, 2026, Italy triggered border rejection RASFF 2026.3522 against reusable and recyclable polypropylene plates originating in Türkiye, citing overall migration beyond legal EU thresholds (potentially serious risk). Overall Migration Limits (OML) cap the total non-volatile material transferred from plastic into food simulants—10 mg/dm² of surface area (or 60 mg/kg of food)—preventing low-molecular-weight waxes, stabilizers, or degraded recycled oligomers from altering food composition during repeated hot-meal contact.'
        },
        {
          title: '4. 2026 EU Food-Contact Amendments: Reg. (EU) 2026/245 & BPA Corrigendum 2026/250',
          type: 'fact',
          boxText: 'Reg. (EU) 2026/245 (Feb 2026) updated the 10/2011 Union List with 6 new substances; Reg. (EU) 2026/250 clarified the July 20, 2026 BPA ban transition.',
          content: 'Europe tightened plastic compliance throughout 2026. Commission Regulation (EU) 2026/245 (adopted February 2, 2026) amended Annex I of Regulation (EU) No 10/2011 by authorizing six new substances (including oxidized rice bran waxes and specific amine/amide derivatives) with strict Specific Migration Limits, infant-formula exclusions, and clarified water simulant test rules. Simultaneously, Commission Regulation (EU) 2026/250 corrected technical definitions in the sweeping EU BPA ban (Regulation (EU) 2024/3190) ahead of its July 20, 2026 primary transition milestone. (Note: Commission Regulation (EU) 2026/1380 was a linguistic correction strictly to the Estonian version of Article 8(1) purity wording.)'
        },
        {
          title: '5. Practical Spatula & Dinnerware Safety Swaps at Home',
          type: 'tip',
          boxText: 'Swap discolored, melted-edge, or unbranded black nylon spatulas for solid hardwood, 304 stainless steel, or LFGB / BfR XV platinum-cured silicone.',
          content: 'Not all plastic utensils behave identically under high heat. Discard any nylon spatula showing chalky surface haze, frayed melted tips, or lingering chemical odors—and never rest nylon tools on hot skillet rims while cooking. Upgrade stir-frying and flipping tools to one-piece solid maple/cherry hardwood (gentle on non-stick), 304 stainless steel (for bare steel and cast iron), or verified platinum-cured silicone (FDA 21 CFR § 177.2600 / German BfR XV). For children’s and hot-meal plates, favor tempered opal glass, porcelain, or 304 stainless steel over lightweight unverified plastic plates.'
        },
        {
          title: '6. Auditing Commercial & Home Plastic Tool Wear',
          type: 'tip',
          boxText: 'Heat, acidic marinades, and dishwasher alkalinity accelerate polymer crazing—retire cracked, warped, or cloudy plasticware before chemicals migrate.',
          content: 'Whether evaluating reusable #5 PP plates at home or NSF/ANSI Standard 51 plastic containers in a restaurant, surface condition acts as your earliest visual warning. Micro-cracking, milky opacity, and permanent oil staining indicate polymer chain scission and swelling—raising both chemical migration rates and microbial biofilm harboring risks. Keep plastic contact brief and warm rather than boiling, and run regular visual inspections using structured lifecycle criteria.'
        }
      ],
      conclusion: 'EU RASFF cases 2026.10256 (MDA in nylon spatulas) and 2026.3522 (excess overall migration in PP plates) reinforce that heat plus acids exposes weak plastic formulations fast. Follow 2026 EU migration science by retiring worn nylon tools early and choosing inert hardwood, platinum silicone, 304 stainless steel, or glass for high-heat and acidic meals.',
      faqs: [
        {
          question: 'What is 4,4’-methylenedianiline (MDA) and why was a nylon spatula flagged in RASFF 2026.10256?',
          answer: '4,4’-Methylenedianiline (CAS 101-77-9) is a primary aromatic amine (PAA) classified in Europe as a suspected human carcinogen. France notified RASFF 2026.10256 on November 18, 2026 after detecting MDA migration from a Chinese-made non-scratch nylon spatula.'
        },
        {
          question: 'What is the legal EU migration limit for primary aromatic amines like MDA?',
          answer: 'Under Commission Regulation (EU) No 10/2011, unlisted primary aromatic amines must not be detectable in food or food simulants above the analytical limit of 0.01 mg/kg (10 µg/kg).'
        },
        {
          question: 'What happened in EU RASFF border rejection 2026.3522?',
          answer: 'On April 23, 2026, Italy issued border rejection 2026.3522 blocking reusable and recyclable polypropylene (#5 PP) plates from Türkiye after laboratory testing showed total non-volatile overall migration exceeded Regulation (EU) No 10/2011 limits.'
        },
        {
          question: 'What did Commission Regulation (EU) 2026/245 change?',
          answer: 'Adopted February 2, 2026, Regulation (EU) 2026/245 amended Annex I of Regulation (EU) No 10/2011 by authorizing six new substances with specific migration limits and infant-formula restrictions while clarifying water simulant migration testing.'
        },
        {
          question: 'Which cooking utensils are the safest alternatives to black nylon spatulas?',
          answer: 'Use one-piece solid hardwood (for coated pans), verified platinum-cured silicone compliant with FDA 21 CFR § 177.2600 / German BfR XV, or bare 304 stainless steel turners (for cast iron, carbon steel, and stainless steel cookware).'
        }
      ],
      relatedTools: [
        { name: 'Kitchen Plastic Leaching Checker', url: tUrl('en', 'kitchen-plastic-leaching-checker') },
        { name: 'Food Contact Chemical Migration Predictor', url: tUrl('en', 'food-contact-migration-predictor') },
        { name: 'Commercial Cookware NSF/ANSI Inspector', url: tUrl('en', 'commercial-cookware-nsf-inspector') }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide',
      title: 'Guía de Saneamiento NSF/ANSI 2, 51 y Código Alimentario FDA 2022: Cuándo Renovar o Desechar Utensilios',
      excerpt: 'Cómo las normas NSF/ANSI 2 (radio mínimo de 6,35 mm), 51, 3 y el Código FDA § 4-101.11 / § 4-501.12 / § 4-501.114 regulan biopelículas, tablas de corte y corrosión por desinfectantes.',
      date: DATE,
      readTime: '9 min de lectura',
      author: 'IsItKitchenSafe',
      intro: 'Tanto en restaurantes como en cocinas domésticas intensivas, los fallos sanitarios rara vez ocurren en utensilios nuevos: empiezan dentro de surcos de cuchillo, soldaduras picadas, recubrimientos descascarados y recipientes plásticos opacos donde los restos orgánicos protegen a las bacterias. Las normas NSF/ANSI 2, 3 y 51 junto al Código Alimentario FDA 2022 establecen criterios claros para saber cuándo un utensilio sigue siendo apto, cuándo cepillarlo y cuándo retirarlo de inmediato.',
      sections: [
        {
          title: '1. NSF/ANSI Standard 2: Superficies Lisas y Radio Mínimo de 1/4 Pulgada (6,35 mm)',
          type: 'fact',
          boxText: 'NSF/ANSI 2 prohíbe esquinas interiores rectas de 90° en zonas alimentarias: exige un radio continuo mínimo de 1/4 pulgada (6,35 mm).',
          content: 'La norma NSF/ANSI 2 fija requisitos mínimos de diseño sanitario para mesas, fregaderos, ollas, bandejas y tablas comerciales. Todas las superficies en contacto con alimentos deben ser lisas, no absorbentes, resistentes a la corrosión y fáciles de limpiar sin remaches sueltos ni porosidades. Las uniones internas deben redondearse con un radio mínimo de 6,35 mm para permitir la limpieza total y evitar la formación de biopelículas.'
        },
        {
          title: '2. NSF/ANSI Standard 51: Pureza Química de Plásticos, Recubrimientos y Elastómeros',
          type: 'fact',
          boxText: 'La norma 51 exige pruebas de extracción con disolventes para garantizar que plásticos, juntas y recubrimientos no liberen tóxicos.',
          content: 'Mientras la norma 2 evalúa geometría y limpieza, NSF/ANSI 51 controla la seguridad toxicológica de los materiales. Resinas plásticas, recubrimientos antiadherentes, espátulas de silicona y juntas de goma se someten a ensayos térmicos y químicos para asegurar que no migren metales pesados, ftalatos ni monómeros bajo calor o desinfección frecuente.'
        },
        {
          title: '3. Código Alimentario FDA § 4-501.12: Tablas con Surcos Profundos y Biopelículas',
          type: 'warning',
          boxText: 'Cuando los cortes en tablas HDPE superan 1,0–1,5 mm, grasas y proteínas bloquean el desinfectante y permiten sobrevivir a Listeria y Salmonella.',
          content: 'Según FDA Food Code 2022 § 4-501.12, las tablas de corte severamente rayadas o con surcos profundos ya no pueden limpiarse ni desinfectarse eficazmente. Al acumular restos orgánicos en el fondo de las grietas, los desinfectantes no logran contacto directo y las biopelículas sobreviven al lavado. Deben cepillarse mecánicamente para nivelarlas o desecharse.'
        },
        {
          title: '4. NSF/ANSI 3 vs. FDA § 4-501.114: Desinfección Térmica frente a Corrosión Química',
          type: 'warning',
          boxText: 'El cloro (50–100 ppm) pica soldaduras de acero 304; detergentes muy alcalinos (pH > 11) disuelven la capa protectora del aluminio desnudo.',
          content: 'El lavado comercial utiliza dos vías validadas: desinfección térmica NSF/ANSI 3 (enjuague final mínimo a 82 °C / 180 °F logrando 71 °C / 160 °F en el utensilio) o química FDA § 4-501.114 (cloro 50–100 ppm o amonio cuaternario 150–400 ppm medidos con tiras reactivas). El cloro acelera picaduras en acero 304 y opaca el policarbonato, mientras los detergentes cáusticos oscurecen y oxidan el aluminio.'
        },
        {
          title: '5. FDA § 4-101.11 y § 4-101.14: Antiadherentes Descascarados y Metales Reactivos',
          type: 'warning',
          boxText: 'PTFE pelado, policarbonato cuarteado o aluminio/cobre desnudo con salsas ácidas (pH < 5,0) incumplen las reglas de materiales multiuso.',
          content: 'La sección § 4-101.11 exige que los utensilios multiuso resistan astillado, grietas, cuarteado y picaduras. Incluso una sartén antiadherente comercial NSF debe retirarse si el recubrimiento se desprende. Además, § 4-101.14 prohíbe el contacto prolongado de aluminio desnudo, metal galvanizado o cobre sin revestir con alimentos ácidos como tomate, cítricos o vinagre.'
        },
        {
          title: '6. Lista Práctica de Auditoría para Restaurantes y Hogares',
          type: 'tip',
          boxText: 'Verifica desinfectantes con tiras, retira sartenes peladas, sustituye policarbonato opaco por #5 PP o acero 304 y revisa juntas cada semana.',
          content: 'En inspecciones sanitarias, los utensilios agrietados o con biopelículas generan una Infracción Prioritaria con retirada en menos de 24 horas. En casa, aplica el mismo rigor: desecha sartenes con descascaramiento, cepilla o reemplaza tablas muy rayadas, pasa a vidrio borosilicato o acero 304, lava el aluminio a mano con jabón neutro y desmonta las juntas de licuadoras.'
        }
      ],
      conclusion: 'Las normas NSF/ANSI 2, 3 y 51 junto al Código FDA 2022 convierten la microbiología en reglas claras de mantenimiento. Revisar el desgaste superficial y la química de lavado evita la acumulación de biopelículas y la degradación prematura.',
      faqs: [
        {
          question: '¿Qué diferencia existe entre NSF/ANSI Standard 2 y Standard 51?',
          answer: 'NSF/ANSI 2 regula el diseño físico y facilidad de limpieza (acabados lisos no absorbentes y radio interno mínimo de 6,35 mm). NSF/ANSI 51 evalúa la seguridad toxicológica y pureza química de plásticos, recubrimientos y elastómeros.'
        },
        {
          question: '¿Por qué FDA § 4-501.12 obliga a retirar tablas muy rayadas?',
          answer: 'Los surcos profundos (> 1,0–1,5 mm) atrapan grasa y proteína donde los desinfectantes no penetran, permitiendo que Listeria y Salmonella sobrevivan al lavado y contaminen alimentos listos para consumir.'
        },
        {
          question: '¿Qué concentraciones de desinfectante indica FDA § 4-501.114?',
          answer: 'Para desinfección sin enjuague, establece rangos verificados con tiras reactivas: habitualmente 50–100 ppm de cloro activo o 150–400 ppm de amonio cuaternario según etiqueta.'
        },
        {
          question: '¿Se pueden meter bandejas de aluminio desnudo en un lavavajillas comercial?',
          answer: 'No. Los detergentes alcalinos (pH > 11) atacan el óxido de aluminio dejando residuo negro y picaduras. Deben lavarse a mano con jabón neutro o sustituirse por acero inoxidable 304.'
        },
        {
          question: '¿Cuándo retirar definitivamente una sartén antiadherente?',
          answer: 'En cuanto presente escamas, ampollas, desprendimiento, arañazos profundos que expongan el metal base o pérdida de antiadherencia tras sobrecalentamiento (> 260 °C).'
        }
      ],
      relatedTools: [
        { name: 'Inspector NSF/ANSI para Utensilios Comerciales', url: tUrl('es', 'commercial-cookware-nsf-inspector') },
        { name: 'Analizador de Microplásticos y Patógenos en Tablas', url: tUrl('es', 'cutting-board-microplastic-pathogen-analyzer') },
        { name: 'Calculadora de Desinfección Térmica en Lavavajillas', url: tUrl('es', 'dishwasher-thermal-sanitize-calculator') }
      ]
    },
    {
      slug: 'cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide',
      title: 'Alertas de Arsénico en Sartenes de Hierro Fundido: Guía EU RASFF 2026.5127 y 2026.4271',
      excerpt: 'Por qué Austria emitió dos alertas graves consecutivas (RASFF 2026.4271 y 2026.5127) en mayo y junio de 2026 por migración de arsénico en sartenes de hierro fundido y el límite europeo de 0,002 mg/kg.',
      date: DATE,
      readTime: '8 min de lectura',
      author: 'IsItKitchenSafe',
      intro: 'Las sartenes de hierro fundido gozan de gran reputación por estar libres de PFAS, pero la calidad metalúrgica sigue siendo decisiva. En mayo y junio de 2026, Austria publicó dos notificaciones consecutivas de "riesgo grave" en el sistema europeo RASFF: 2026.4271 (15 de mayo de 2026, origen Países Bajos) y 2026.5127 (10 de junio de 2026, origen Canadá vía Países Bajos), alertando sobre migración de arsénico en sartenes de hierro fundido.',
      sections: [
        {
          title: '1. Cronología Verificada: Alertas EU RASFF 2026.4271 y 2026.5127',
          type: 'warning',
          boxText: 'Las notificaciones RASFF 2026.4271 (mayo de 2026) y 2026.5127 (junio de 2026) clasificaron la migración de arsénico en hierro fundido como riesgo grave.',
          content: 'Austria notificó el caso 2026.4271 el 15 de mayo de 2026 por migración de arsénico en una sartén de hierro fundido vinculada a Países Bajos. El 10 de junio de 2026 emitió la alerta 2026.5127 sobre una sartén originaria de Canadá distribuida a través de Países Bajos, con seguimiento en países europeos como Finlandia, Eslovenia, Suecia y Alemania.'
        },
        {
          title: '2. ¿Por qué puede aparecer arsénico traza en hierro fundido no certificado?',
          type: 'fact',
          boxText: 'La variabilidad de la chatarra reciclada y un refinado deficiente pueden introducir arsénico, plomo o antimonio en la fundición.',
          content: 'El hierro puro no contiene arsénico; las fundiciones de prestigio utilizan arrabio y acero certificado. Sin embargo, lotes de chatarra industrial mal controlada o aglutinantes de moldeo de baja calidad pueden incorporar impurezas como arsénico, plomo o antimonio que se liberan al contacto con alimentos ácidos y salados.'
        },
        {
          title: '3. Resolución CM/Res(2020)9 del Consejo de Europa: Límite de 0,002 mg/kg',
          type: 'fact',
          boxText: 'La guía técnica EDQM vinculada a CM/Res(2020)9 fija un límite de liberación específica (SRL) para arsénico de 0,002 mg/kg (2 µg/kg).',
          content: 'En Europa, los metales y aleaciones en contacto con alimentos se evalúan mediante la Resolución CM/Res(2020)9 y la guía técnica EDQM. Dado que el arsénico inorgánico es carcinógeno, su límite específico de liberación como contaminante es sumamente estricto: 0,002 mg/kg en alimento o simulante.'
        },
        {
          title: '4. Alimentos Ácidos, Tiempo de Cocción e Integridad del Curado',
          type: 'warning',
          boxText: 'Cocer a fuego lento tomate, vinagre o vino (pH < 4,5) en hierro fundido desnudo acelera la disolución metálica y daña la pátina.',
          content: 'Los ingredientes ácidos hidrolizan la capa de aceite polimerizado y exponen el hierro desnudo. En una sartén con impurezas de aleación, hervir salsas ácidas durante 20–60 minutos eleva drásticamente la migración frente a un sellado rápido de alimentos neutros.'
        },
        {
          title: '5. Cómo Verificar Alertas y Elegir Fundición Segura',
          type: 'tip',
          boxText: 'Prioriza fabricantes que publiquen ensayos ISO 17025 / CM/Res(2020)9 y consulta los portales oficiales de alerta RASFF.',
          content: 'Si compraste sartenes de hierro fundido en Europa entre 2024 y 2026, revisa los avisos de tu tienda y el portal RASFF Window para los casos 2026.4271 y 2026.5127. Evita importaciones genéricas muy baratas sin trazabilidad metalúrgica.'
        },
        {
          title: '6. Práctica Recomendada según la Acidez del Plato',
          type: 'tip',
          boxText: 'Usa hierro fundido para sellar y asar; cambia a acero inoxidable 304/316L, esmaltado o vidrio borosilicato para salsas ácidas.',
          content: 'Reserva el hierro fundido curado para carnes, verduras asadas y panadería, y utiliza acero inoxidable pasivado 304/316L o vidrio borosilicato para reducciones de tomate, cítricos y vino. Si sospechas de un lote retirado, deja de usarlo de inmediato.'
        }
      ],
      conclusion: 'Las alertas RASFF 2026.5127 y 2026.4271 demuestran que incluso los materiales clásicos libres de PFAS requieren control de pureza. Elige fundiciones transparentes conforme a CM/Res(2020)9 (0,002 mg/kg As) y evita cocciones ácidas prolongadas en hierro sin esmaltar.',
      faqs: [
        {
          question: '¿Qué notificaron las alertas EU RASFF 2026.4271 y 2026.5127?',
          answer: 'Fueron alertas de riesgo grave emitidas por Austria en mayo y junio de 2026 sobre migración de arsénico desde sartenes de hierro fundido: 2026.4271 (Países Bajos) y 2026.5127 (Canadá vía Países Bajos, distribuida a varios países europeos).'
        },
        {
          question: '¿Cuál es el límite europeo de liberación de arsénico en utensilios metálicos?',
          answer: 'Según la guía EDQM de la Resolución CM/Res(2020)9, el límite específico de liberación (SRL) para arsénico es de 0,002 mg/kg (2 µg/kg).'
        },
        {
          question: '¿Son peligrosas todas las sartenes de hierro fundido?',
          answer: 'No. El hierro fundido bien controlado por fabricantes transparentes sigue siendo duradero y libre de PFAS. Las alertas resaltan la importancia del control metalúrgico.'
        },
        {
          question: '¿El tomate o el vinagre aumentan la lixiviación en hierro fundido?',
          answer: 'Sí. Los alimentos de pH bajo deterioran el curado protector y aceleran la disolución de hierro y cualquier impureza traza presente.'
        },
        {
          question: '¿Qué hacer si sospechas que tu sartén está afectada?',
          answer: 'Deja de cocinar con ella inmediatamente, comprueba el lote frente a los avisos oficiales RASFF o del distribuidor y solicita reembolso o retirada segura.'
        }
      ],
      relatedTools: [
        { name: 'Modelador de Degradación del Curado en Hierro Fundido', url: tUrl('es', 'cast-iron-seasoning-degradation-modeler') },
        { name: 'Evaluador de Fuga de Tóxicos y PFAS', url: tUrl('es', 'toxic-leaching-scorecard') },
        { name: 'Calculadora de Sustitución de Materiales Seguros', url: tUrl('es', 'material-swap-calculator') }
      ]
    },
    {
      slug: 'nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide',
      title: 'Espátula de Nailon con MDA (RASFF 2026.10256) y Platos PP (2026.3522): Normas UE 2026',
      excerpt: 'Análisis de la alerta francesa RASFF 2026.10256 (4,4’-metilendianilina en espátula de nailon), rechazo italiano 2026.3522 en platos PP, Reg. (UE) 2026/245 y corrección BPA 2026/250.',
      date: DATE,
      readTime: '9 min de lectura',
      author: 'IsItKitchenSafe',
      intro: 'Las espátulas plásticas y los platos reutilizables soportan calor intenso, grasas y ácidos, condiciones propicias para la migración de monómeros residuales. El 18 de noviembre de 2026, Francia notificó el caso RASFF 2026.10256 por migración de 4,4’-metilendianilina (MDA) desde una espátula de nailon fabricada en China. Meses antes, el 23 de abril de 2026, Italia rechazó en frontera platos reutilizables de polipropileno de Turquía (RASFF 2026.3522) por superar la migración global permitida.',
      sections: [
        {
          title: '1. 18 de noviembre de 2026 — RASFF 2026.10256: MDA en Espátula de Nailon',
          type: 'warning',
          boxText: 'RASFF 2026.10256 detectó 4,4’-metilendianilina (CAS 101-77-9), una amina aromática primaria regulada, migrando desde una espátula de nailon.',
          content: 'Francia emitió la notificación 2026.10256 el 18 de noviembre de 2026 sobre una espátula de nailon antiarañazos de China tras hallar migración de 4,4’-metilendianilina (MDA). Los utensilios de poliamida mal polimerizados, pigmentados con negro de carbón o reforzados con fibra pueden liberar aminas aromáticas residuales al sumergirse en salsas ácidas o aceites calientes.'
        },
        {
          title: '2. Límite No Detectable (0,01 mg/kg) para Aminas Aromáticas Primarias en la UE',
          type: 'fact',
          boxText: 'El Reglamento (UE) nº 10/2011 prohíbe detectar aminas aromáticas primarias no listadas por encima de 0,01 mg/kg (10 µg/kg).',
          content: 'La 4,4’-metilendianilina está clasificada en Europa como sospechosa de carcinogenicidad. El Reglamento (UE) nº 10/2011 exige que no se liberen aminas aromáticas primarias en cantidades detectables (límite analítico de 0,01 mg/kg en alimento o simulante). Dejar la espátula apoyada dentro de una sartén caliente multiplica la velocidad de extracción.'
        },
        {
          title: '3. 23 de abril de 2026 — RASFF 2026.3522: Platos de Polipropileno Fuera de Límite',
          type: 'warning',
          boxText: 'Italia rechazó en frontera platos reutilizables de polipropileno (#5 PP) de Turquía por superar los límites de migración global.',
          content: 'El 23 de abril de 2026, Italia notificó el rechazo fronterizo RASFF 2026.3522 de platos reutilizables y reciclables de polipropileno procedentes de Turquía por exceder los límites de migración global del Reglamento (UE) nº 10/2011 (10 mg/dm² o 60 mg/kg de alimento).'
        },
        {
          title: '4. Actualizaciones UE 2026: Reg. (UE) 2026/245 y Corrección BPA 2026/250',
          type: 'fact',
          boxText: 'El Reg. (UE) 2026/245 añadió 6 sustancias a la lista de 10/2011; el Reg. (UE) 2026/250 aclaró la transición de prohibición del BPA de julio de 2026.',
          content: 'El Reglamento (UE) 2026/245 (2 de febrero de 2026) actualizó el Anexo I del Reglamento 10/2011 incorporando seis nuevas sustancias con límites específicos de migración y exclusiones infantiles. Paralelamente, el Reglamento (UE) 2026/250 corrigió aspectos técnicos del Reglamento (UE) 2024/3190 sobre prohibición de BPA antes del hito del 20 de julio de 2026 (mientras que 2026/1380 fue únicamente una corrección lingüística en estonio).'
        },
        {
          title: '5. Alternativas Más Seguras en Casa',
          type: 'tip',
          boxText: 'Sustituye espátulas de nailon desgastadas o derretidas por madera maciza, acero inoxidable 304 o silicona platino certificada BfR XV.',
          content: 'Descarta cualquier espátula de nailon con puntas derretidas, aspecto blanquecino u olor químico persistente. Usa madera maciza de una pieza en sartenes antiadherentes, silicona platino certificada (FDA 21 CFR § 177.2600 / BfR XV) o acero inoxidable 304 en hierro y acero. Para platos calientes e infantiles, prefiere vidrio templado, porcelana o acero 304.'
        },
        {
          title: '6. Vigilancia del Desgaste en Plásticos Alimentarios',
          type: 'tip',
          boxText: 'El calor, los ácidos y el lavavajillas alcalino aceleran microfisuras: retira plásticos opacos, agrietados o deformados.',
          content: 'La aparición de opacidad lechosa, microfisuras o manchas grasas permanentes revela deterioro del polímero, elevando tanto la migración química como el riesgo de biopelículas bacterianas. Reduce el tiempo de contacto en caliente y sustituye los plásticos deteriorados oportunamente.'
        }
      ],
      conclusion: 'Las alertas RASFF 2026.10256 y 2026.3522 confirman que el calor y la acidez evidencian rápidamente los plásticos deficientes. Renueva a tiempo las espátulas de nailon deterioradas y opta por madera maciza, silicona platino, acero 304 o vidrio.',
      faqs: [
        {
          question: '¿Qué es la 4,4’-metilendianilina (MDA) de RASFF 2026.10256?',
          answer: 'Es una amina aromática primaria sospechosa de ser carcinógena en Europa. Francia la detectó migrando desde una espátula de nailon originaria de China en noviembre de 2026.'
        },
        {
          question: '¿Cuál es el límite europeo para aminas aromáticas primarias en plásticos?',
          answer: 'El Reglamento (UE) nº 10/2011 fija un límite analítico no detectable de 0,01 mg/kg (10 µg/kg) de alimento o simulante.'
        },
        {
          question: '¿Qué ocurrió en el rechazo fronterizo RASFF 2026.3522?',
          answer: 'En abril de 2026, Italia bloqueó platos reutilizables de polipropileno de Turquía por superar el límite legal de migración global del Reglamento (UE) nº 10/2011.'
        },
        {
          question: '¿Qué modificó el Reglamento (UE) 2026/245?',
          answer: 'Adoptado en febrero de 2026, añadió seis nuevas sustancias autorizadas al Anexo I de 10/2011 con límites estrictos, exclusiones infantiles y aclaraciones sobre ensayos con agua como simulante.'
        },
        {
          question: '¿Qué alternativas son más seguras que el nailon negro?',
          answer: 'Madera maciza de una pieza (para antiadherentes), silicona platino certificada FDA 21 CFR § 177.2600 / BfR XV y acero inoxidable 304.'
        }
      ],
      relatedTools: [
        { name: 'Verificador de Fuga en Plásticos de Cocina', url: tUrl('es', 'kitchen-plastic-leaching-checker') },
        { name: 'Predictor de Migración Química en Alimentos', url: tUrl('es', 'food-contact-migration-predictor') },
        { name: 'Inspector NSF/ANSI para Utensilios Comerciales', url: tUrl('es', 'commercial-cookware-nsf-inspector') }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide',
      title: 'Guia de Saneamento NSF/ANSI 2, 51 e Código Alimentar FDA 2022: Quando Recuperar ou Descartar',
      excerpt: 'Como os padrões NSF/ANSI 2 (raio interno de 6,35 mm), 51, 3 e FDA § 4-101.11 / § 4-501.12 / § 4-501.114 controlam biofilmes, tábuas de corte e corrosão por sanitizantes.',
      date: DATE,
      readTime: '9 min de leitura',
      author: 'IsItKitchenSafe',
      intro: 'Tanto em cozinhas profissionais quanto em casas com preparo intenso, falhas sanitárias começam em ranhuras de faca, soldas com pites, revestimentos descascando e potes plásticos opacos onde a matéria orgânica protege bactérias contra calor e sanitizantes. Os padrões NSF/ANSI 2, 3 e 51 combinados ao Código FDA 2022 definem limites técnicos claros para decidir entre higienização, aplainamento ou descarte imediato.',
      sections: [
        {
          title: '1. NSF/ANSI Standard 2: Superfícies Lisas e Raio Mínimo de 1/4 pol. (6,35 mm)',
          type: 'fact',
          boxText: 'A NSF/ANSI 2 elimina cantos vivos de 90° em zonas alimentícias: ângulos internos exigem raio contínuo mínimo de 6,35 mm (1/4 pol.).',
          content: 'A norma NSF/ANSI 2 estabelece requisitos mínimos de higiene estrutural para mesas, pias, panelas e tábuas de corte. Toda superfície em contato com alimentos deve ser lisa, não absorvente, resistente à corrosão e de fácil limpeza, sem rebites abertos ou porosidades. O arredondamento interno de pelo menos 6,35 mm permite que escovas e detergentes removam gordura antes da formação de biofilmes.'
        },
        {
          title: '2. NSF/ANSI Standard 51: Pureza Química de Plásticos, Revestimentos e Borrachas',
          type: 'fact',
          boxText: 'A norma 51 exige testes de extração por solventes para comprovar que polímeros, gaxetas e revestimentos não liberam substâncias tóxicas.',
          content: 'Enquanto a norma 2 regula geometria e limpeza, a NSF/ANSI 51 avalia a segurança toxicológica dos materiais. Plásticos, revestimentos antiaderentes, espátulas de silicone e anéis de vedação passam por ensaios térmicos e químicos para evitar migração de metais pesados, ftalatos ou monômeros sob calor e desinfecção.'
        },
        {
          title: '3. Código FDA § 4-501.12: Tábuas com Sulcos Profundos e Biofilmes',
          type: 'warning',
          boxText: 'Quando os riscos em tábuas HDPE passam de 1,0–1,5 mm, gorduras e proteínas bloqueiam o sanitizante e abrigam Listeria e Salmonella.',
          content: 'Pelo FDA Food Code 2022 § 4-501.12, tábuas de plástico ou madeira muito riscadas não podem mais ser limpas e sanitizadas de forma eficaz. Os sanitizantes não alcançam o fundo das ranhuras carregadas de resíduos orgânicos, exigindo aplainamento mecânico ou descarte imediato.'
        },
        {
          title: '4. NSF/ANSI 3 vs. FDA § 4-501.114: Desinfecção Térmica e Corrosão Química',
          type: 'warning',
          boxText: 'Cloro (50–100 ppm) provoca pites no inox 304; detergentes alcalinos (pH > 11) atacam a camada protetora do alumínio cru.',
          content: 'Lava-louças comerciais utilizam sanitização térmica NSF/ANSI 3 (enxágue final mínimo de 82 °C / 180 °F alcançando 71 °C / 160 °F na superfície) ou química conforme FDA § 4-501.114 (cloro 50–100 ppm ou quaternário de amônio 150–400 ppm validado com fitas de teste). O cloro corrói soldas de inox 304 e embaça policarbonato, enquanto detergentes cáusticos oxidam alumínio.'
        },
        {
          title: '5. FDA § 4-101.11 e § 4-101.14: Antiaderentes Descascando e Metais Reativos',
          type: 'warning',
          boxText: 'PTFE soltando lascas, policarbonato craquelado ou alumínio/cobre nu com ácidos (pH < 5,0) violam regras de segurança de utensílios.',
          content: 'A seção § 4-101.11 exige resistência a rachaduras, lascas e pites durante a vida útil. Mesmo frigideiras NSF devem ser descartadas quando descascam. Já a § 4-101.14 restringe o uso de alumínio cru, metal galvanizado e cobre não revestido com alimentos ácidos.'
        },
        {
          title: '6. Checklist de Auditoria para Cozinhas Comerciais e Residenciais',
          type: 'tip',
          boxText: 'Confira sanitizantes com fitas, descarte panelas descascadas, troque policarbonato turvo por #5 PP ou inox 304 e revise vedações semanalmente.',
          content: 'Em fiscalizações sanitárias, superfícies danificadas com risco de biofilme geram Infração Prioritária com retirada em até 24 horas. Em casa, adote a mesma disciplina: aposente frigideiras descascadas, recupere ou troque tábuas muito riscadas, prefira vidro borosilicato ou inox 304 e lave alumínio à mão com sabão neutro.'
        }
      ],
      conclusion: 'As normas NSF/ANSI 2, 3 e 51 junto ao Código FDA 2022 oferecem critérios objetivos de substituição para interromper biofilmes e degradação de materiais antes que contaminem os alimentos.',
      faqs: [
        {
          question: 'Qual é a diferença entre NSF/ANSI Standard 2 e Standard 51?',
          answer: 'A NSF/ANSI 2 regula projeto físico e limpeza (superfícies lisas e raio interno mínimo de 6,35 mm). A NSF/ANSI 51 avalia a pureza toxicológica de plásticos, revestimentos e elastômeros.'
        },
        {
          question: 'Por que o FDA § 4-501.12 exige descartar tábuas com sulcos profundos?',
          answer: 'Ranhuras acima de 1,0–1,5 mm retêm matéria orgânica onde o sanitizante não penetra, permitindo sobrevivência de Listeria e Salmonella.'
        },
        {
          question: 'Quais concentrações o FDA § 4-501.114 determina para sanitizantes?',
          answer: 'Normalmente 50–100 ppm de cloro ativo ou 150–400 ppm de quaternário de amônio em uso sem enxágue, verificados por fitas de teste.'
        },
        {
          question: 'Formas de alumínio cru podem ir à lava-louças comercial?',
          answer: 'Não. Detergentes alcalinos (pH > 11) atacam o óxido de alumínio deixando pó preto. Lave manualmente com detergente neutro ou troque por inox 304.'
        },
        {
          question: 'Quando aposentar uma frigideira antiaderente?',
          answer: 'Imediatamente ao detectar bolhas, descascamento, riscos profundos até o metal ou falha após superaquecimento (> 260 °C).'
        }
      ],
      relatedTools: [
        { name: 'Inspetor NSF/ANSI de Utensílios Comerciais', url: tUrl('pt', 'commercial-cookware-nsf-inspector') },
        { name: 'Analisador de Microplásticos e Patógenos em Tábuas', url: tUrl('pt', 'cutting-board-microplastic-pathogen-analyzer') },
        { name: 'Calculadora de Sanitização Térmica na Lava-louças', url: tUrl('pt', 'dishwasher-thermal-sanitize-calculator') }
      ]
    },
    {
      slug: 'cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide',
      title: 'Alertas de Arsênio em Panelas de Ferro Fundido: Guia EU RASFF 2026.5127 e 2026.4271',
      excerpt: 'Entenda por que a Áustria emitiu dois alertas graves consecutivos (RASFF 2026.4271 e 2026.5127) em maio–junho de 2026 por migração de arsênio em ferro fundido e o limite europeu de 0,002 mg/kg.',
      date: DATE,
      readTime: '8 min de leitura',
      author: 'IsItKitchenSafe',
      intro: 'Frigideiras de ferro fundido são reconhecidas por não conterem PFAS, mas a pureza metalúrgica continua essencial. Em maio e junho de 2026, a Áustria publicou duas notificações consecutivas de risco grave no EU RASFF: 2026.4271 (15 de maio de 2026, origem Países Baixos) e 2026.5127 (10 de junho de 2026, origem Canadá via Países Baixos), relatando migração de arsênio a partir de panelas de ferro fundido.',
      sections: [
        {
          title: '1. Linha do Tempo Verificada: EU RASFF 2026.4271 e 2026.5127',
          type: 'warning',
          boxText: 'Ambos os alertas (maio e junho de 2026) classificaram a migração de arsênio em panelas de ferro fundido como risco grave.',
          content: 'Em 15 de maio de 2026, a Áustria notificou o caso 2026.4271 (origem Países Baixos). Em 10 de junho de 2026, publicou o alerta 2026.5127 envolvendo uma panela oriunda do Canadá distribuída pelos Países Baixos, com rastreamento na Finlândia, Eslovênia, Suécia e Alemanha.'
        },
        {
          title: '2. Como o Arsênio Aparece em Ferro Fundido Sem Controle Metalúrgico?',
          type: 'fact',
          boxText: 'Sucata metálica contaminada e refino inadequado podem transferir traços de arsênio, chumbo ou antimônio para a peça.',
          content: 'Fundições confiáveis usam ferro-gusa e aço certificado. Já ligas baratas oriundas de sucata sem controle rigoroso podem reter impurezas metálicas que migram para alimentos ácidos e salgados.'
        },
        {
          title: '3. Resolução CM/Res(2020)9 e Limite de 0,002 mg/kg',
          type: 'fact',
          boxText: 'O guia técnico EDQM ligado à CM/Res(2020)9 estabelece limite específico de liberação (SRL) de 0,002 mg/kg (2 µg/kg) para arsênio.',
          content: 'Na Europa, ligas metálicas seguem a Resolução CM/Res(2020)9 do Conselho da Europa. Como o arsênio inorgânico é carcinogênico, seu limite de liberação é rigorosíssimo: apenas 0,002 mg/kg de alimento ou simulante.'
        },
        {
          title: '4. Alimentos Ácidos e Integridade da Cura',
          type: 'warning',
          boxText: 'Cozinhar tomate, vinagre ou vinho (pH < 4,5) no ferro cru desgasta a camada protetora e acelera a dissolução de metais.',
          content: 'Ácidos orgânicos rompem a película de óleo polimerizado e aumentam drasticamente a migração em longos cozimentos comparados a selagens rápidas de carnes neutras.'
        },
        {
          title: '5. Como Verificar Recalls e Escolher Boas Marcas',
          type: 'tip',
          boxText: 'Prefira fundições com laudos ISO 17025 / CM/Res(2020)9 e consulte alertas oficiais no portal RASFF Window.',
          content: 'Verifique avisos de compra se adquiriu panelas de ferro fundido na Europa entre 2024 e 2026 e evite importações genéricas sem certificação metalúrgica transparente.'
        },
        {
          title: '6. Combine o Material à Acidez do Prato',
          type: 'tip',
          boxText: 'Use ferro fundido para selar e assar; prefira inox 304/316L, ferro esmaltado ou vidro borosilicato para molhos ácidos.',
          content: 'Para molhos de tomate, reduções de vinho e marinadas cítricas, o aço inoxidável passivado 304/316L ou vidro borosilicato oferece inertidade química muito superior.'
        }
      ],
      conclusion: 'Os alertas RASFF 2026.5127 e 2026.4271 reforçam que até utensílios clássicos livres de PFAS exigem controle de pureza. Respeite o padrão europeu de 0,002 mg/kg para arsênio e reserve ferro cru para preparos pouco ácidos.',
      faqs: [
        {
          question: 'O que foram os alertas EU RASFF 2026.4271 e 2026.5127?',
          answer: 'Alertas graves emitidos pela Áustria em maio e junho de 2026 por migração de arsênio em panelas de ferro fundido ligadas aos Países Baixos e ao Canadá.'
        },
        {
          question: 'Qual é o limite europeu para liberação de arsênio em metais?',
          answer: 'Pelo guia EDQM da Resolução CM/Res(2020)9, o limite específico de liberação (SRL) é de 0,002 mg/kg (2 µg/kg).'
        },
        {
          question: 'Todas as panelas de ferro fundido são inseguras?',
          answer: 'Não. Produtos de fundições conceituadas com matéria-prima certificada continuam seguros e livres de PFAS.'
        },
        {
          question: 'Molho de tomate aumenta a migração no ferro fundido?',
          answer: 'Sim. Ingredientes ácidos degradam a cura e elevam a liberação de ferro e eventuais impurezas metálicas.'
        },
        {
          question: 'O que fazer se minha panela estiver sob alerta?',
          answer: 'Interrompa o uso imediatamente, confira os lotes no portal oficial RASFF ou junto ao varejista e solicite reembolso ou descarte.'
        }
      ],
      relatedTools: [
        { name: 'Modelador de Degradação da Cura em Ferro Fundido', url: tUrl('pt', 'cast-iron-seasoning-degradation-modeler') },
        { name: 'Calculadora de Liberação Tóxica e PFAS', url: tUrl('pt', 'toxic-leaching-scorecard') },
        { name: 'Calculadora de Troca de Materiais Seguros', url: tUrl('pt', 'material-swap-calculator') }
      ]
    },
    {
      slug: 'nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide',
      title: 'Espátula de Nylon com MDA (RASFF 2026.10256) e Pratos PP (2026.3522): Regras UE 2026',
      excerpt: 'Entenda o alerta francês RASFF 2026.10256 (4,4’-metilenodianilina em espátula de nylon), rejeição italiana 2026.3522 em pratos PP, Reg. (UE) 2026/245 e atualização BPA 2026/250.',
      date: DATE,
      readTime: '9 min de leitura',
      author: 'IsItKitchenSafe',
      intro: 'Espátulas plásticas e pratos reutilizáveis enfrentam calor, gordura e acidez—exatamente quando monômeros residuais mais migram. Em 18 de novembro de 2026, a França notificou o caso RASFF 2026.10256 por migração de 4,4’-metilenodianilina (MDA) em uma espátula de nylon fabricada na China. Antes disso, em 23 de abril de 2026, a Itália barrou pratos reutilizáveis de polipropileno da Turquia (RASFF 2026.3522) acima dos limites de migração global.',
      sections: [
        {
          title: '1. Nov 2026 — RASFF 2026.10256: MDA em Espátula de Nylon',
          type: 'warning',
          boxText: 'A notificação detectou 4,4’-metilenodianilina (CAS 101-77-9), amina aromática primária regulada, migrando de uma espátula de nylon.',
          content: 'Em 18 de novembro de 2026, a França reportou migração de MDA em uma espátula anti-riscos de nylon originária da China. Poliamidas mal polimerizadas, corantes pretos ou cargas com fibra podem liberar aminas aromáticas em molhos quentes ácidos e óleos.'
        },
        {
          title: '2. Limite Não Detectável de 0,01 mg/kg na UE',
          type: 'fact',
          boxText: 'O Regulamento (UE) nº 10/2011 proíbe aminas aromáticas primárias não listadas acima de 0,01 mg/kg (10 µg/kg).',
          content: 'A MDA é classificada na Europa como suspeita de carcinogenicidade. O contato prolongado de espátulas de nylon com panelas quentes acelera muito a extração de resíduos químicos para o alimento.'
        },
        {
          title: '3. Abr 2026 — RASFF 2026.3522: Pratos de Polipropileno Acima do Limite',
          type: 'warning',
          boxText: 'A Itália rejeitou pratos reutilizáveis de #5 PP da Turquia por excederem os limites de migração global.',
          content: 'O caso 2026.3522 (23 de abril de 2026) bloqueou pratos recicláveis de polipropileno cujo total de substâncias não voláteis transferidas ultrapassou os limites de 10 mg/dm² (ou 60 mg/kg) previstos no Regulamento (UE) nº 10/2011.'
        },
        {
          title: '4. Atualizações UE 2026: Reg. (UE) 2026/245 e 2026/250',
          type: 'fact',
          boxText: 'O Reg. (UE) 2026/245 adicionou 6 substâncias à lista 10/2011; o 2026/250 ajustou a transição da proibição do BPA em julho de 2026.',
          content: 'Em fevereiro de 2026, o Reg. (UE) 2026/245 autorizou seis novas substâncias com limites estritos e exclusões para fórmulas infantis, esclarecendo ensaios em simulante aquoso. Já o Reg. (UE) 2026/250 corrigiu definições do Reg. (UE) 2024/3190 sobre bisfenol A antes do prazo principal de 20 de julho de 2026.'
        },
        {
          title: '5. Substituições Seguras no Dia a Dia',
          type: 'tip',
          boxText: 'Troque espátulas de nylon gastas por madeira maciça, inox 304 ou silicone platina certificado BfR XV.',
          content: 'Descarte utensílios de nylon derretidos, opacos ou com cheiro químico. Prefira madeira maciça em peça única para antiaderentes, silicone platina certificado (FDA 21 CFR § 177.2600 / BfR XV) ou inox 304. Para pratos quentes, opte por vidro temperado, porcelana ou inox 304.'
        },
        {
          title: '6. Inspecione o Desgaste de Plásticos Alimentícios',
          type: 'tip',
          boxText: 'Calor, ácidos e lavagens alcalinas aceleram microtrincas—aposente plásticos turvos ou deformados.',
          content: 'Opacidade leitosa, microfissuras e manchas permanentes indicam degradação do polímero, elevando tanto a migração química quanto o abrigo de biofilmes bacterianos.'
        }
      ],
      conclusion: 'Os alertas RASFF 2026.10256 e 2026.3522 mostram que calor e acidez expõem rapidamente plásticos de baixa qualidade. Substitua nylon desgastado por madeira maciça, silicone platina, aço inox 304 ou vidro.',
      faqs: [
        {
          question: 'O que é a 4,4’-metilenodianilina (MDA) do alerta RASFF 2026.10256?',
          answer: 'Uma amina aromática primária suspeita de carcinogenicidade detectada pela França migrando de uma espátula de nylon chinesa em novembro de 2026.'
        },
        {
          question: 'Qual é o limite legal da UE para aminas aromáticas primárias?',
          answer: 'Não detectável acima de 0,01 mg/kg (10 µg/kg) conforme o Regulamento (UE) nº 10/2011.'
        },
        {
          question: 'O que aconteceu no caso RASFF 2026.3522?',
          answer: 'A Itália rejeitou na fronteira pratos reutilizáveis de polipropileno da Turquia por excederem os limites de migração global.'
        },
        {
          question: 'O que mudou com o Regulamento (UE) 2026/245?',
          answer: 'Incluiu seis novas substâncias autorizadas no Anexo I do Reg. 10/2011 com limites específicos, restrições infantis e regras de simulante aquoso.'
        },
        {
          question: 'Quais utensílios substituem melhor o nylon preto?',
          answer: 'Madeira maciça (para panelas revestidas), silicone platina certificado FDA/BfR XV e aço inox 304.'
        }
      ],
      relatedTools: [
        { name: 'Verificador de Liberação em Plásticos de Cozinha', url: tUrl('pt', 'kitchen-plastic-leaching-checker') },
        { name: 'Preditor de Migração Química em Alimentos', url: tUrl('pt', 'food-contact-migration-predictor') },
        { name: 'Inspetor NSF/ANSI de Utensílios Comerciais', url: tUrl('pt', 'commercial-cookware-nsf-inspector') }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide',
      title: 'NSF/ANSI 2、51 与美国 FDA 2022 食品法典厨具卫生指南：何时翻新、何时强制报废',
      excerpt: '深度解析 NSF/ANSI Standard 2（1/4 英寸内角圆弧）、Standard 51、NSF 3 与 FDA § 4-101.11 / § 4-501.12 / § 4-501.114 如何管控生物膜、砧板划痕与消杀剂腐蚀。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: 'IsItKitchenSafe',
      intro: '无论是商用后厨还是高频家庭厨房，食品安全隐患往往并非源自全新的锅具，而是藏身于砧板深刀痕、点蚀焊缝、剥落涂层与发雾塑料盒之中——有机物会阻隔热水与化学消杀剂接触致病菌。NSF/ANSI 2、3、51 标准叠加美国 FDA 2022 食品法典给出了清晰的工程与寿命判据。',
      sections: [
        {
          title: '1. NSF/ANSI Standard 2：平滑可清洁与 1/4 英寸（6.35 毫米）圆弧规则',
          type: 'fact',
          boxText: 'NSF/ANSI 2 禁止食品接触区出现直角 90° 焊缝：内部拐角必须保留至少 1/4 英寸（6.35 毫米）连续圆弧半径。',
          content: 'NSF/ANSI Standard 2（食品设备卫生标准）规定操作台、水槽、汤锅与砧板表面必须平滑、无吸附、耐腐蚀且易清洗，不得出现暗缝、未密封铆钉或粗糙铸造气孔。最小 6.35 毫米圆弧倒角确保刷具与清洁剂能触及每一个角落，杜绝生物膜滋生。'
        },
        {
          title: '2. NSF/ANSI Standard 51：塑料、涂层与密封弹性体的化学纯度',
          type: 'fact',
          boxText: 'Standard 51 要求通过溶剂萃取试验，确保食品级塑料、涂层与垫圈耐受消杀剂且不溶出有毒物。',
          content: '与关注几何结构的 Standard 2 不同，Standard 51 专门管控材料配方安全。塑料、不粘涂层、硅胶刮刀及料理机胶圈均须在高温与反复消杀条件下接受化学溶出测试，避免迁移重金属、邻苯二甲酸酯或有害单体。'
        },
        {
          title: '3. FDA 食品法典 § 4-501.12：深划痕砧板与耐药生物膜',
          type: 'warning',
          boxText: '当 HDPE 砧板刀痕深度超过 1.0–1.5 毫米时，油脂与蛋白阻断消杀液渗透，使李斯特菌与沙门氏菌得以存活。',
          content: 'FDA § 4-501.12 明确规定，严重划伤或起毛的切菜板无法彻底清洁消杀。微裂纹底部积聚的生物载荷让热水与消杀液难以抵达，必须使用商用刨板机翻新或直接报废更换。'
        },
        {
          title: '4. NSF/ANSI 3 与 FDA § 4-501.114：高温热力 vs. 化学消杀腐蚀',
          type: 'warning',
          boxText: '有效氯（50–100 ppm）长期会点蚀 304 不锈钢焊缝；强碱洗碗液（pH > 11）会剥蚀裸铝氧化膜。',
          content: '商用洗碗依赖两条合规路径：NSF/ANSI 3 高温热力消杀（最终漂洗 ≥ 82 °C / 180 °F，器具表面达 71 °C / 160 °F），或 FDA § 4-501.114 化学消杀（氯 50–100 ppm 或季铵盐 150–400 ppm，须用试纸核验）。低温含氯水会加速 304 点蚀与聚碳酸酯发雾，强碱洗涤剂则会让裸铝发黑掉粉。'
        },
        {
          title: '5. FDA § 4-101.11 与 § 4-101.14：涂层剥落与酸性金属限制',
          type: 'warning',
          boxText: '起皮 PTFE、龟裂 PC 容器或用裸铝/裸铜接触 pH < 5.0 酸性酱料均违反多用途器具安全要求。',
          content: 'FDA § 4-101.11 要求多用途器具能抗开裂、抗点蚀与抗龟裂。哪怕是 NSF 认证商用不粘锅，一旦起皮露底也须立即停用；§ 4-101.14 禁止裸铝、镀锌金属及无内衬铜器长期接触番茄、柑橘或醋等酸性食材。'
        },
        {
          title: '6. 后厨与家庭通用生命周期巡检清单',
          type: 'tip',
          boxText: '定期用试纸核验消杀浓度，果断淘汰起皮不粘锅，用 #5 PP/304 不锈钢替换发雾 PC 盒，每周拆洗胶圈。',
          content: '在卫生稽查中，严重受损且滋生生物膜的器具可能触发红牌重点违规（限期 24 小时移除）。家庭厨房同样适用：淘汰掉渣不粘锅、更新深划痕菜板、优先玻璃与 304 不锈钢、手洗裸铝烤盘并定期拆洗料理机密封垫圈。'
        }
      ],
      conclusion: 'NSF/ANSI 2、3、51 与 FDA 2022 食品法典将微生物学与材料工程转化为可执行的淘汰指标。定期检查表面磨损与消杀兼容性，才能真正阻断生物膜与有毒溶出风险。',
      faqs: [
        {
          question: 'NSF/ANSI Standard 2 和 Standard 51 有何区别？',
          answer: 'Standard 2 规范物理结构与可清洁性（如平滑无吸附与最小 6.35 毫米内角圆弧）；Standard 51 评估塑料、涂层和弹性体的化学毒性与耐消杀纯度。'
        },
        {
          question: '为何 FDA § 4-501.12 要求淘汰深划痕砧板？',
          answer: '超过 1.0–1.5 毫米的刀痕会窝藏油脂蛋白，阻止消杀液渗入，使李斯特菌与沙门氏菌生物膜反复交叉污染食材。'
        },
        {
          question: 'FDA § 4-501.114 规定的免冲洗消杀浓度是多少？',
          answer: '常见范围为含氯漂白液 50–100 ppm 或季铵盐 150–400 ppm（须符合标签说明并通过化学试纸检测）。'
        },
        {
          question: '裸铝烤盘能放进商用洗碗机吗？',
          answer: '不能。强碱洗碗液（pH > 11）会腐蚀氧化铝形成黑灰粉末并加速点蚀。建议用中性洗涤剂手洗或改用 304 不锈钢。'
        },
        {
          question: '不粘锅出现哪些现象必须永久报废？',
          answer: '一旦涂层起泡、剥落、露底划伤或超过 260 °C 干烧失稳，即应立即停用更换。'
        }
      ],
      relatedTools: [
        { name: '商用厨具 NSF/ANSI 认证检测仪', url: tUrl('zh-cn', 'commercial-cookware-nsf-inspector') },
        { name: '砧板微塑料与致病菌风险分析器', url: tUrl('zh-cn', 'cutting-board-microplastic-pathogen-analyzer') },
        { name: '洗碗机高温消杀与诺如杀灭计算器', url: tUrl('zh-cn', 'dishwasher-thermal-sanitize-calculator') }
      ]
    },
    {
      slug: 'cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide',
      title: '铸铁锅砷迁移警报：欧盟 RASFF 2026.5127 与 2026.4271 安全解读',
      excerpt: '奥地利在 2026 年 5–6 月连续发布两起严重风险警报（RASFF 2026.4271 与 2026.5127），警示铸铁锅砷迁移隐患，详解欧洲 CM/Res(2020)9 的 0.002 mg/kg 限值。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: 'IsItKitchenSafe',
      intro: '铸铁锅虽常被视为“无 PFAS 经典厨具”，但冶金原料纯度依然至关重要。2026 年 5 月 15 日与 6 月 10 日，奥地利连续两次通过欧盟 RASFF 通报“严重风险”警报：2026.4271（来源荷兰）与 2026.5127（原产加拿大经荷兰分销），均指出铸铁煎锅存在砷（Arsenic）迁移超标风险。',
      sections: [
        {
          title: '1. 核实时间线：欧盟 RASFF 2026.4271 与 2026.5127',
          type: 'warning',
          boxText: 'RASFF 2026.4271（2026-05-15）与 2026.5127（2026-06-10）均将铸铁锅砷迁移判定为“严重（Serious）”风险。',
          content: '奥地利于 2026 年 5 月 15 日发布警报 2026.4271（涉及荷兰来源铸铁锅），6 月 10 日再度发布 2026.5127（原产加拿大、经荷兰分销至芬兰、斯洛文尼亚、瑞典、德国等多个欧盟国家），引发跨国召回与排查。'
        },
        {
          title: '2. 为何低端铸铁锅可能混入痕量砷？',
          type: 'fact',
          boxText: '废钢原料杂乱与精炼控制不足会把痕量砷、铅或锑带入铸铁胚体。',
          content: '纯铁本身不含砷，规范铸造厂会选用可溯源的生铁与洁净钢材。但如果采用管控松散的回收废金属或劣质造型砂粘合剂，痕量有害元素可能在酸性、咸味烹饪中溶出。'
        },
        {
          title: '3. 欧洲委员会 CM/Res(2020)9 与 0.002 mg/kg 砷限值',
          type: 'fact',
          boxText: 'EDQM 金属与合金技术指南（依据 CM/Res(2020)9）规定砷特定释放限值（SRL）仅 0.002 mg/kg（2 µg/kg）。',
          content: '由于无机砷属于明确致癌物，欧盟与欧洲委员会框架下的金属食品接触指南对砷作为杂质释放设立了极为严苛的门槛：食品或模拟液中不超过 0.002 mg/kg。'
        },
        {
          title: '4. 酸性酱汁、炖煮时长与开锅油膜',
          type: 'warning',
          boxText: '在裸铸铁中慢炖番茄酱、醋或葡萄酒（pH < 4.5）会溶解油膜并成倍提升金属迁移。',
          content: '低 pH 酸性食材会水解聚合油膜并螯合裸露铁基体。若锅具本身含杂质，长时间炖煮 20–60 分钟带来的溶出风险远高于高温快煎中性肉类。'
        },
        {
          title: '5. 如何核查召回与筛选可靠铸铁锅',
          type: 'tip',
          boxText: '优选公开 ISO 17025 / CM/Res(2020)9 重金属检测报告的正规品牌，定期检索 RASFF Window。',
          content: '2024–2026 年间在欧洲购入铸铁锅的用户应检查商家通知与各国食品监管公告，核对是否涉及 2026.4271 或 2026.5127。避免购买来源不明、缺乏材质溯源的超低价产品。'
        },
        {
          title: '6. 按食材酸度科学分工',
          type: 'tip',
          boxText: '铸铁锅专注煎烤炸，酸性炖煮交给钝化 304/316L 不锈钢、合规搪瓷铸铁或高硼硅玻璃。',
          content: '日常只需养成一个简单习惯：生铁锅用于牛排、煎饼、烤蔬菜；番茄炖肉、柠檬酱和红酒收汁改用 304/316L 三层不锈钢或 3.3 高硼硅玻璃器皿。'
        }
      ],
      conclusion: 'RASFF 2026.5127 与 2026.4271 提醒我们，即便是不含 PFAS 的传统铸铁锅也需要供应链纯度监管。认准透明铸造、对照 CM/Res(2020)9（0.002 mg/kg 砷限值）并避开长时间酸性炖煮。',
      faqs: [
        {
          question: '欧盟 RASFF 2026.4271 和 2026.5127 是什么事件？',
          answer: '这是奥地利在 2026 年 5 月与 6 月发布的两起严重风险通报，均涉及铸铁锅迁移砷元素（来源分别为荷兰及加拿大经荷兰分销）。'
        },
        {
          question: '欧洲对金属厨具砷释放的限值是多少？',
          answer: '根据欧洲委员会 CM/Res(2020)9 及 EDQM 技术指南，砷特定释放限值（SRL）为 0.002 mg/kg（2 µg/kg）。'
        },
        {
          question: '所有铸铁锅都不安全吗？',
          answer: '不是。使用洁净原料并经过合规检测的优质铸铁锅依然是耐用、无 PFAS 的优质厨具。'
        },
        {
          question: '在铸铁锅里煮番茄酱会增加金属析出吗？',
          answer: '会。酸性环境会腐蚀保护油膜，加速铁以及任何痕量杂质的溶解迁移。'
        },
        {
          question: '怀疑家里铸铁锅涉及召回怎么办？',
          answer: '立即停止烹饪使用，对照 RASFF 或零售商公告核验批次并联系退换或安全处置。'
        }
      ],
      relatedTools: [
        { name: '铸铁与碳钢开锅油膜退化模拟器', url: tUrl('zh-cn', 'cast-iron-seasoning-degradation-modeler') },
        { name: '厨具重金属与 PFAS 有毒溶出测评', url: tUrl('zh-cn', 'toxic-leaching-scorecard') },
        { name: '健康无毒厨具材质替换计算器', url: tUrl('zh-cn', 'material-swap-calculator') }
      ]
    },
    {
      slug: 'nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide',
      title: '尼龙锅铲 MDA 迁移（RASFF 2026.10256）与聚丙烯餐盘超标（2026.3522）：2026 欧盟新规解析',
      excerpt: '深度解析法国 2026 年 11 月通报的尼龙锅铲 4,4’-二氨基二苯甲烷（MDA）迁移案、意大利拦截土耳其 PP 餐盘 2026.3522、欧盟法规 2026/245 及双酚 A 修订 2026/250。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: 'IsItKitchenSafe',
      intro: '尼龙锅铲与可重复使用塑料餐盘常在高温、油脂与酸性汤汁中服役，极易触发残留单体迁出。2026 年 11 月 18 日，法国通报欧盟 RASFF 2026.10256，检出中国产不伤锅尼龙锅铲迁移伯胺类物质 4,4’-二氨基二苯甲烷（MDA）；此前 4 月 23 日，意大利在边境拦截了总迁移量超标的土耳其产聚丙烯（PP）餐盘（RASFF 2026.3522）。',
      sections: [
        {
          title: '1. 2026 年 11 月 18 日 — RASFF 2026.10256：尼龙锅铲检出 MDA',
          type: 'warning',
          boxText: 'RASFF 2026.10256 检出 4,4’-二氨基二苯甲烷（CAS 101-77-9），属欧盟严格禁限的伯芳香胺（PAA）。',
          content: '法国于 2026 年 11 月 18 日就一款中国产尼龙锅铲发布后续关注通报（潜在严重风险）。聚合不充分的聚酰胺（尼龙）、炭黑颜料或玻纤复合树脂在接触滚烫酸汤或煎油时，容易释放残留芳香胺单体。'
        },
        {
          title: '2. 欧盟法规 (EU) No 10/2011 对伯芳香胺的“零检出”红线',
          type: 'fact',
          boxText: '未列名伯芳香胺在食品或模拟液中不得检出，分析检出限上限为 0.01 mg/kg（10 µg/kg）。',
          content: 'MDA 在欧盟被归类为疑似人类致癌物。将廉价尼龙铲长时间留在热锅中浸泡拌炒，会大幅提高模拟 3% 乙酸或油脂条件下的迁移速率。'
        },
        {
          title: '3. 2026 年 4 月 23 日 — RASFF 2026.3522：PP 餐盘总迁移量超标遭拦截',
          type: 'warning',
          boxText: '意大利在边境拒收土耳其产可重复使用/可回收 #5 PP 餐盘，原因系总迁移量突破欧盟法定阈值。',
          content: '欧盟法规 10/2011 对塑料总迁移量（OML）设定上限为 10 mg/dm²（或 60 mg/kg 食品），旨在防止低分子量蜡质、助剂或劣质再生低聚物在高温反复接触中混入食物。'
        },
        {
          title: '4. 2026 欧盟塑料新规：2026/245 修订与 2026/250 双酚 A 补正',
          type: 'fact',
          boxText: '2026/245 新增 6 种授权物质并收紧婴幼儿限制；2026/250 厘清 2026 年 7 月 20 日双酚 A 禁令过渡细则。',
          content: '2026 年 2 月 2 日通过的委员会法规 (EU) 2026/245 修订了 10/2011 附件 I，授权氧化米糠蜡等 6 种物质并明确水模拟液检测要求。法规 (EU) 2026/250 则修正了双酚 A 禁令 (EU) 2024/3190 的部分定义与过渡期文本（而 2026/1380 仅涉及爱沙尼亚语译文修订）。'
        },
        {
          title: '5. 家庭更安全的替代铲具与餐盘选择',
          type: 'tip',
          boxText: '用整木铲、304 不锈钢铲或通过德国 BfR XV 认证的铂金硅胶铲替换老化黑尼龙铲。',
          content: '发现尼龙铲边缘熔融起毛、发白或有异味时应立即丢弃，切勿将其长时间靠在热锅沿。不粘锅推荐整块硬枫木/樱桃木铲或合规铂金硅胶铲（FDA 21 CFR § 177.2600 / BfR XV）；铁锅和不锈钢锅可直接用 304 不锈钢铲；盛放热食及儿童餐盘建议钢化乳白玻璃、陶瓷或 304 不锈钢。'
        },
        {
          title: '6. 塑料制品老化淘汰视觉准则',
          type: 'tip',
          boxText: '高温、酸性汤料和强碱洗碗会加速聚合物微裂纹：出现发雾、变形或油污洗不净即应淘汰。',
          content: '塑料发白浑浊与微裂纹意味着高分子链断裂溶胀，既推高化学迁移率，也更容易残留细菌生物膜。缩短热食接触塑料时间并定期更换才是根本之策。'
        }
      ],
      conclusion: 'RASFF 2026.10256 与 2026.3522 再次印证，高温与酸性食品会迅速暴露劣质塑料配方。顺应 2026 欧盟迁移标准，及时淘汰老化尼龙厨具，优先选择实木、铂金硅胶、304 不锈钢和玻璃。',
      faqs: [
        {
          question: 'RASFF 2026.10256 检出的 4,4’-二氨基二苯甲烷（MDA）是什么？',
          answer: '它是一种伯芳香胺（PAA），在欧盟被列为疑似致癌物。2026 年 11 月法国在中国产尼龙锅铲中检出其迁移。'
        },
        {
          question: '欧盟对伯芳香胺迁移的法定上限是多少？',
          answer: '依据 (EU) No 10/2011，未列名伯芳香胺不得检出，检出限阈值上限为 0.01 mg/kg（10 µg/kg）。'
        },
        {
          question: 'RASFF 2026.3522 边境拦截原因是什么？',
          answer: '2026 年 4 月意大利检出土耳其产 #5 PP 可重复使用餐盘总迁移量超出欧盟 10/2011 法定限值而予以拒收。'
        },
        {
          question: '委员会法规 (EU) 2026/245 修订了什么？',
          answer: '于 2026 年 2 月通过，向 10/2011 附件 I 新增 6 种授权物质，设定迁移限值与婴幼儿排除条件并明晰水模拟液规则。'
        },
        {
          question: '哪些锅铲最适合替代黑色尼龙铲？',
          answer: '一体成型实木铲（护不粘涂层）、认证铂金硅胶铲（FDA 21 CFR § 177.2600 / BfR XV）及 304 不锈钢铲。'
        }
      ],
      relatedTools: [
        { name: '厨房塑料溶出与安全容器检测器', url: tUrl('zh-cn', 'kitchen-plastic-leaching-checker') },
        { name: '食品接触化学物质迁移预测器', url: tUrl('zh-cn', 'food-contact-migration-predictor') },
        { name: '商用厨具 NSF/ANSI 认证检测仪', url: tUrl('zh-cn', 'commercial-cookware-nsf-inspector') }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-cookware-nsf-2-51-fda-food-code-sanitation-guide',
      title: 'NSF/ANSI 2・51＆米国FDA 2022食品コード調理器具衛生ガイド：再生と廃棄の判断基準',
      excerpt: 'NSF/ANSI 2（最小6.35mm内角アール）、51、3およびFDA食品コード § 4-101.11 / § 4-501.12 / § 4-501.114 によるバイオフィルム・まな板傷・殺菌剤腐食の管理法。',
      date: DATE,
      readTime: '9 分で読める',
      author: 'IsItKitchenSafe',
      intro: '業務用厨房でも使用頻度の高い家庭キッチンでも、衛生事故の多くは新品の鍋ではなく、包丁傷の深いまな板、孔食した溶接部、剥がれ始めたフッ素塗膜、白濁した保存容器から発生します。NSF/ANSI 2・3・51 規格と FDA 2022 食品コードは、再研磨すべき時期と直ちに廃棄すべき基準を数値で明確化しています。',
      sections: [
        {
          title: '1. NSF/ANSI Standard 2：平滑清掃性と1/4インチ（6.35mm）内角アール基準',
          type: 'fact',
          boxText: '食品接触ゾーン内の直角90°溶接を禁止し、最小1/4インチ（6.35mm）の連続曲面アール加工を義務付けます。',
          content: 'NSF/ANSI 2 は作業台、シンク、鍋、まな板などの衛生設計要件を定めます。表面は平滑・非吸収・耐腐食性で容易に洗浄できる必要があり、隙間や粗い鋳巣を残せません。内角を 6.35mm 以上丸めることでブラシや洗浄剤が隅々まで届き、細菌バイオフィルムの定着を防ぎます。'
        },
        {
          title: '2. NSF/ANSI Standard 51：樹脂・コーティング・ゴムパッキンの化学純度',
          type: 'fact',
          boxText: '溶剤抽出試験により、高温調理や殺菌剤曝露下でも有害物質が溶出しないことを要求します。',
          content: '形状を規定する Standard 2 に対し、Standard 51 は材料組成の毒性学的安全性を審査します。プラスチック容器、ノンスティック塗膜、シリコンヘラ、ブレンダー用パッキンは、重金属やフタル酸エステル等の溶出抑制が必須です。'
        },
        {
          title: '3. FDA 食品コード § 4-501.12：深い包丁傷のまな板とバイオフィルム',
          type: 'warning',
          boxText: 'HDPEまな板の傷が1.0〜1.5mmを超えると有機物が殺菌剤を遮断し、リステリア菌やサルモネラ菌が残存します。',
          content: 'FDA § 4-501.12 は著しく傷んだまな板の再研磨または廃棄を義務付けます。溝の奥に残った脂質やタンパク質が殺菌水の浸透を防ぐため、表面を削り直すか新品へ更新する必要があります。'
        },
        {
          title: '4. NSF/ANSI 3 vs FDA § 4-501.114：高温殺菌と化学殺菌の腐食リスク',
          type: 'warning',
          boxText: '塩素（50〜100ppm）は304ステンレス溶接部の孔食を招き、強アルカリ洗剤（pH > 11）は裸アルミの酸化皮膜を溶かします。',
          content: '洗浄機の衛生確保は、NSF/ANSI 3 の熱水殺菌（最終すすぎ 82°C / 180°F 以上で表面 71°C / 160°F 到達）または FDA § 4-501.114 の化学殺菌（塩素 50〜100ppm、第4級アンモニウム塩 150〜400ppm を試験紙確認）で行います。塩素系は 304 ステンレスやポリカーボネートを劣化させ、アルカリ洗剤はアルミを黒変させます。'
        },
        {
          title: '5. FDA § 4-101.11／§ 4-101.14：塗膜剥離と酸性食品の金属制限',
          type: 'warning',
          boxText: '剥離した PTFE、細かなひびが入った PC 容器、裸アルミ／銅と酸性食品（pH < 5.0）の接触は基準違反です。',
          content: '§ 4-101.11 により多用途器具は割れ・欠け・孔食に耐える必要があります。NSF認証フライパンでも塗膜が剥がれたら廃棄対象です。§ 4-101.14 ではトマトや酢など酸性食品への裸アルミ・亜鉛メッキ・無めっき銅の使用を制限しています。'
        },
        {
          title: '6. 店舗・家庭で使える点検チェックリスト',
          type: 'tip',
          boxText: '殺菌濃度を試験紙で確認し、剥離した鍋は廃棄。白濁 PC は #5 PP や 304 ステンレスへ替え、パッキンを週次分解洗浄。',
          content: '保健所検査では劣化した器具が重点違反（24時間以内の撤去指導）につながります。家庭でも同じ基準を取り入れ、剥がれたパンの廃棄、まな板の更新、ガラス・304ステンレスの優先、裸アルミの手洗い、ブレンダーパッキン分解洗浄を徹底しましょう。'
        }
      ],
      conclusion: 'NSF/ANSI 2・3・51 と FDA 2022 食品コードは、微生物学と材料工学を明確な廃棄基準に落とし込んだ指標です。表面状態と洗浄剤の相性を定期監査し、バイオフィルムと素材劣化を防ぎましょう。',
      faqs: [
        {
          question: 'NSF/ANSI Standard 2 と Standard 51 の違いは何ですか？',
          answer: 'Standard 2 は平滑性や最小6.35mmの内角アールなど物理設計・清掃性を規定し、Standard 51 はプラスチック・塗膜・ゴム素材の溶出毒性や耐薬品性を審査します。'
        },
        {
          question: 'FDA § 4-501.12 が深い傷のまな板廃棄を命じる理由は？',
          answer: '1.0〜1.5mm超の溝に油脂やタンパク質が固着し、殺菌剤が届かずリステリア菌等のバイオフィルムが残るためです。'
        },
        {
          question: 'FDA § 4-501.114 が定める殺菌剤濃度レンジは？',
          answer: 'すすぎ不要用途で一般的に塩素系 50〜100 ppm、第4級アンモニウム塩 150〜400 ppm が基準となり、試験紙での確認が求められます。'
        },
        {
          question: '裸アルミ天板を業務用食洗機で洗えますか？',
          answer: 'いいえ。強アルカリ洗剤（pH > 11）がアルミ表面を侵食し黒い粉状の酸化物が生じます。中性洗剤での手洗いまたは304ステンレス製が推奨されます。'
        },
        {
          question: 'ノンスティックパンを永久廃棄すべきサインは？',
          answer: '塗膜の膨れ・剥がれ・素地が露出する深い傷、または260°C超の空焚きによる劣化が確認された時点で直ちに交換してください。'
        }
      ],
      relatedTools: [
        { name: '業務用調理器具 NSF/ANSI 認証インスペクター', url: tUrl('ja', 'commercial-cookware-nsf-inspector') },
        { name: 'まな板マイクロプラスチック＆病原菌解析ツール', url: tUrl('ja', 'cutting-board-microplastic-pathogen-analyzer') },
        { name: '食洗機高温殺菌＆ノロウイルス不活化計算機', url: tUrl('ja', 'dishwasher-thermal-sanitize-calculator') }
      ]
    },
    {
      slug: 'cast-iron-pan-arsenic-rasff-2026-5127-4271-safety-guide',
      title: '鋳鉄パンのヒ素溶出アラート：EU RASFF 2026.5127＆2026.4271 安全ガイド',
      excerpt: '2026年5〜6月にオーストリアが連続発報した重大リスク通知（RASFF 2026.4271・2026.5127）と欧州評議会 CM/Res(2020)9 のヒ素溶出基準 0.002 mg/kg を解説。',
      date: DATE,
      readTime: '8 分で読める',
      author: 'IsItKitchenSafe',
      intro: '鋳鉄フライパンは PFAS フリーの代表的な調理器具ですが、原材料の冶金純度は無視できません。2026年5月15日と6月10日、オーストリアは EU RASFF において鋳鉄パンからのヒ素（Arsenic）溶出を「重大リスク」として連続通報しました（2026.4271：オランダ原産、2026.5127：カナダ原産・オランダ経由）。',
      sections: [
        {
          title: '1. 確認済みタイムライン：EU RASFF 2026.4271＆2026.5127',
          type: 'warning',
          boxText: '2026年5月15日（2026.4271）および6月10日（2026.5127）の双方が「重大リスク（Serious）」と判定されました。',
          content: '2026.4271 はオランダ由来の鋳鉄パンにおけるヒ素溶出、2026.5127 はカナダ原産・オランダ経由でフィンランド、スロベニア、スウェーデン、ドイツ等へ流通した鋳鉄パンを対象に発報されました。'
        },
        {
          title: '2. なぜ管理不十分な鋳鉄に微量ヒ素が混入し得るのか？',
          type: 'fact',
          boxText: '回収スクラップのばらつきや精錬不足により、微量のヒ素・鉛・アンチモンが混入する場合があります。',
          content: '純鉄にヒ素は含まれません。大手鋳物メーカーは成分保証済みの銑鉄や鋼材を用いますが、出所不明の再生スクラップを使う安価製品では微量不純物が酸性・塩分調理中に溶出しやすくなります。'
        },
        {
          title: '3. 欧州評議会 CM/Res(2020)9 と 0.002 mg/kg のヒ素溶出上限',
          type: 'fact',
          boxText: 'EDQM技術ガイドラインは不純物としてのヒ素特定溶出限度（SRL）を 0.002 mg/kg（2 µg/kg）と極めて厳しく設定。',
          content: '無機ヒ素は発がん性が確認されているため、欧州の食品接触金属基準では他の金属に比べて桁違いに厳しい上限値が設けられています。'
        },
        {
          title: '4. 酸性食材・煮込み時間と油膜の保護力',
          type: 'warning',
          boxText: 'トマトソース・酢・ワイン（pH < 4.5）を無塗装鋳鉄で長時間煮込むと油膜が剥離し金属溶出が急増します。',
          content: '低 pH の有機酸は重合油膜を分解し裸鉄表面を露出させます。不純物を含む可能性がある鍋では、長時間の煮込みリスクが短時間の肉焼きに比べて大幅に上昇します。'
        },
        {
          title: '5. リコール確認と安全な鋳鉄パンの選び方',
          type: 'tip',
          boxText: 'ISO 17025 / CM/Res(2020)9 の試験成績を開示するメーカーを選び、RASFF Window を確認しましょう。',
          content: '2024〜2026年に欧州で購入した鋳鉄パンは販売店通知や RASFF の該当ケース番号を照合してください。産地・検査記録が曖昧な極端な格安輸入品は避けるべきです。'
        },
        {
          title: '6. 調理の酸度に応じた鍋の使い分け',
          type: 'tip',
          boxText: '鋳鉄は高温焼き付け・ロースト向け、酸性煮込みは不動態化 304/316L ステンレスやホウケイ酸ガラスへ。',
          content: '日常のリスク低減は極めて簡単です。ステーキや野菜ローストはシーズニング済み鋳鉄で、トマトや柑橘、ワイン煮込みは 304/316L 多層ステンレスまたはホウケイ酸ガラスを使用してください。'
        }
      ],
      conclusion: 'RASFF 2026.5127 と 2026.4271 は、PFAS フリーの伝統素材でも純度管理が欠かせないことを示しています。0.002 mg/kg 基準を意識し、透明性の高い製品と酸度別の使い分けを心がけましょう。',
      faqs: [
        {
          question: 'EU RASFF 2026.4271 と 2026.5127 はどのようなアラートですか？',
          answer: '2026年5〜6月にオーストリアが発報した、鋳鉄パンからのヒ素溶出に関する重大リスク通知です（オランダ由来およびカナダ原産・オランダ経由）。'
        },
        {
          question: '欧州の金属調理器具におけるヒ素溶出上限は？',
          answer: 'CM/Res(2020)9 関連の EDQM 技術ガイドラインで 0.002 mg/kg（2 µg/kg）に設定されています。'
        },
        {
          question: 'すべての鋳鉄フライパンが危険なのですか？',
          answer: 'いいえ。クリーンな原料を用い適切に検査された信頼メーカーの鋳鉄パンは引き続き安全な PFAS フリー選択肢です。'
        },
        {
          question: 'トマトソースを鋳鉄で煮込むと溶出が増えますか？',
          answer: 'はい。酸が油膜を痛め、鉄および微量不純物の溶出を加速させます。'
        },
        {
          question: '該当の可能性がある場合の対処法は？',
          answer: '直ちに使用を中止し、購入先の案内または RASFF 公開情報でロットを照合の上、返金や適切な廃棄手続きを行ってください。'
        }
      ],
      relatedTools: [
        { name: '鋳鉄・鉄鍋シーズニング劣化モデラー', url: tUrl('ja', 'cast-iron-seasoning-degradation-modeler') },
        { name: '有害物質溶出＆PFASリスク評価', url: tUrl('ja', 'toxic-leaching-scorecard') },
        { name: '安全な調理器具素材乗り換え計算機', url: tUrl('ja', 'material-swap-calculator') }
      ]
    },
    {
      slug: 'nylon-spatula-mda-rasff-2026-10256-pp-plates-2026-3522-guide',
      title: 'ナイロン製ヘラのMDA溶出（RASFF 2026.10256）＆PP皿（2026.3522）：2026年EU規制解説',
      excerpt: 'フランス発 RASFF 2026.10256（ナイロンヘラの4,4’-メチレンジアニリン溶出）、イタリアのPP皿輸入拒否 2026.3522、規則 (EU) 2026/245 および BPA 補正規則 2026/250 を網羅。',
      date: DATE,
      readTime: '9 分で読める',
      author: 'IsItKitchenSafe',
      intro: 'ナイロン製フライ返しや繰り返し使えるプラスチック皿は、高温・油脂・酸にさらされることで残留モノマーが溶出しやすくなります。2026年11月18日、フランスは中国製ナイロン製ヘラから発がん性懸念のある第一級芳香族アミン「4,4’-メチレンジアニリン（MDA）」が溶出したとして RASFF 2026.10256 を通報しました。また2026年4月23日にはイタリアが総移行量超過のトルコ製ポリプロピレン皿（2026.3522）を水際で輸入拒否しています。',
      sections: [
        {
          title: '1. 2026年11月18日 — RASFF 2026.10256：ナイロンヘラから MDA 検出',
          type: 'warning',
          boxText: 'RASFF 2026.10256 は規制対象の第一級芳香族アミン 4,4’-メチレンジアニリン（CAS 101-77-9）の溶出を報告しました。',
          content: '重合不十分なポリアミド（ナイロン）、カーボンブラック系着色剤、ガラス繊維配合樹脂は、煮立つ酸味スープや熱い揚げ油に触れると残留芳香族アミンを放出しやすくなります。'
        },
        {
          title: '2. EU 規則 (EU) No 10/2011 の「不検出（0.01 mg/kg）」基準',
          type: 'fact',
          boxText: 'リスト外第一級芳香族アミン（PAA）は 0.01 mg/kg（10 µg/kg）を超えて検出されてはなりません。',
          content: 'MDA は欧州でヒトへの発がん性が疑われる物質に分類されます。安価なナイロンヘラを熱いフライパン内に置きっぱなしにすると溶出速度が急上昇します。'
        },
        {
          title: '3. 2026年4月23日 — RASFF 2026.3522：PP皿が総移行量超過で水際拒否',
          type: 'warning',
          boxText: 'イタリアはトルコ製の再利用可能ポリプロピレン（#5 PP）皿を総移行量基準超過により輸入拒否しました。',
          content: 'EU規則 10/2011 の総移行量制限（OML：10 mg/dm² または 60 mg/kg 食品）は、低分子ワックスや添加剤・劣化した再生オリゴマーが食品へ過剰に移行することを防いでいます。'
        },
        {
          title: '4. 2026年EU食品接触改正：2026/245 および BPA 補正 2026/250',
          type: 'fact',
          boxText: '2026/245 は6物質を追加収載し乳児向け制限を設定。2026/250 は2026年7月20日の BPA 禁止移行規定を整理しました。',
          content: '2026年2月2日採択の委員会規則 (EU) 2026/245 は 10/2011 附属書 I に酸化米ぬかワックス等6物質を追加し、水疑似溶媒試験ルールを明確化しました。並行して (EU) 2026/250 が BPA 禁止規則 (EU) 2024/3190 の文言不整合を修正しています（2026/1380 はエストニア語版のみの言語訂正）。'
        },
        {
          title: '5. 家庭で選ぶ安全な代替ヘラ・食器',
          type: 'tip',
          boxText: '劣化した黒ナイロンヘラは、一枚板の天然広葉樹・304ステンレス・BfR XV認証プラチナシリコンへ交換。',
          content: '先端が溶けたり白く曇ったり異臭が残るナイロンヘラは即廃棄してください。フッ素加工パンには一枚板メープル／チェリー木ヘラや認証プラチナシリコン（FDA 21 CFR § 177.2600 / BfR XV）、鉄・ステンレス鍋には304ステンレス、温かい食事用プレートには強化ガラス・磁器・304ステンレスが安心です。'
        },
        {
          title: '6. プラスチック劣化の目視交換サイン',
          type: 'tip',
          boxText: '高温・酸・強アルカリ食洗機は微細クラックを加速。白濁・変形・油染み定着時は迷わず交換を。',
          content: '白濁や細かなひびは高分子劣化のサインであり、化学溶出リスクとバイオフィルム定着リスクの両方を高めます。高温接触時間を短くし計画的に更新しましょう。'
        }
      ],
      conclusion: 'RASFF 2026.10256 と 2026.3522 は、熱と酸が不十分なプラスチック配合を即座にあぶり出すことを示しています。傷んだナイロンヘラを早期に手放し、木製・プラチナシリコン・304ステンレス・ガラスを選びましょう。',
      faqs: [
        {
          question: 'RASFF 2026.10256 で検出された 4,4’-メチレンジアニリン（MDA）とは？',
          answer: '欧州で発がん性懸念のある第一級芳香族アミンです。2026年11月にフランスが中国製ナイロンヘラからの溶出を報告しました。'
        },
        {
          question: 'EU における第一級芳香族アミンの溶出制限は？',
          answer: '規則 (EU) No 10/2011 により、リスト外物質は 0.01 mg/kg（10 µg/kg）未満の不検出が求められます。'
        },
        {
          question: 'RASFF 2026.3522 が輸入拒否された理由は？',
          answer: '2026年4月、トルコ製 #5 PP 再利用可能皿の総移行量が EU 規則 10/2011 の上限を超えたためイタリアが水際で拒否しました。'
        },
        {
          question: '規則 (EU) 2026/245 で何が変わりましたか？',
          answer: '2026年2月採択の改正により、10/2011 附属書 I に6物質が追加され、特定移行量制限・乳児除外・水試験ルールが整理されました。'
        },
        {
          question: '黒ナイロンヘラの最も安全な代替品は？',
          answer: 'コーティング鍋には一枚板ハードウッドや認証プラチナシリコン、鉄・ステンレス鍋には304ステンレス製ヘラが最適です。'
        }
      ],
      relatedTools: [
        { name: 'キッチンプラスチック溶出チェッカー', url: tUrl('ja', 'kitchen-plastic-leaching-checker') },
        { name: '化学物質溶出タイムシリーズ予測', url: tUrl('ja', 'food-contact-migration-predictor') },
        { name: '業務用調理器具 NSF/ANSI 認証インスペクター', url: tUrl('ja', 'commercial-cookware-nsf-inspector') }
      ]
    }
  ]
};

for (const [lang, relPath] of Object.entries(FILES)) {
  const fullPath = path.join(ROOT, relPath);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const list = JSON.parse(raw);
  let added = 0;
  for (const guide of GUIDES[lang]) {
    if (!list.some((g) => g.slug === guide.slug)) {
      list.push(guide);
      added++;
    }
  }
  if (added > 0) {
    const out = JSON.stringify(list, null, 2) + '\n';
    fs.writeFileSync(fullPath, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
    console.log(`✅ ${relPath}: added ${added} guides (total ${list.length})`);
  } else {
    console.log(`ℹ️ ${relPath}: already up to date (total ${list.length})`);
  }
}
