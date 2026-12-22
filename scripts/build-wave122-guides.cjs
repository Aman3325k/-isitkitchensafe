#!/usr/bin/env node
/**
 * Wave 122 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (182 -> 185 / 925 localized articles):
 *   1. commercial-charbroiler-pah-nfpa-96-osha-safety-guide
 *   2. nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide
 *   3. sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide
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
      slug: 'commercial-charbroiler-pah-nfpa-96-osha-safety-guide',
      title: 'Commercial Charbroiler PAH Safety: NFPA 96 Ventilation, OSHA 0.20 mg/m³ PEL & EU 2023/915 BaP Limits',
      excerpt: 'Evidence-based combustion safety guide covering open gas charbroiler benzo[a]pyrene pyrolysis, Commission Regulation (EU) 2023/915 PAH4 limits, OSHA/NIOSH smoke exposure limits, NFPA 96 CFM requirements, and flare-up control.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'Commercial open radiant gas charbroilers deliver unmistakable seared flavor—but dripping triglycerides hitting 500°C–800°C radiants generate intense plumes of polycyclic aromatic hydrocarbons (PAHs), ultrafine PM2.5 grease aerosols, and flash-fire hazards. Aligning kitchen design with NFPA 96, UL 710, OSHA 29 CFR 1910.1000, NIOSH, and Commission Regulation (EU) 2023/915 protects both line cooks and diners.',
      sections: [
        {
          title: '1. How Lipid Pyrolysis Synthesizes Benzo[a]pyrene (BaP)',
          type: 'science',
          boxText: 'Fat droplets cracking on 500°C–800°C radiants recombine via HACA radical pathways into IARC Group 1 carcinogen Benzo[a]pyrene.',
          content: 'When rendered beef, pork, or poultry fat drips onto glowing cast iron, stainless, or porous ceramic radiants, carbon-carbon bonds shatter into ethylene, acetylene, and alkyl radicals. Inside oxygen-starved flame pockets, sequential Hydrogen-Abstraction-Carbon-Addition (HACA) reactions fuse those fragments into multi-ring aromatics—including Benzo[a]pyrene (BaP), chrysene, benz[a]anthracene, and benzo[b]fluoranthene—which condense onto cooling meat surfaces and ride convective smoke plumes upward.'
        },
        {
          title: '2. EU Regulation 2023/915 Limits (Formerly 835/2011)',
          type: 'regulation',
          boxText: 'General smoked meats: 2.0 µg/kg BaP & 12.0 µg/kg PAH4. Heat-treated grilled retail meats & traditional derogations: 5.0 / 30.0 µg/kg.',
          content: 'Commission Regulation (EU) 2023/915 repealed and consolidated EC 1881/2006 and Regulation 835/2011. For standard commercially smoked meats, maximum levels stand at 2.0 µg/kg for Benzo[a]pyrene and 12.0 µg/kg for PAH4 (the sum of BaP, chrysene, benz[a]anthracene, and benzo[b]fluoranthene). For meat and meat products heat-treated by grilling/barbecuing sold to the final consumer—and specific traditional smoking derogations—the higher 5.0 µg/kg BaP and 30.0 µg/kg PAH4 benchmarks apply.'
        },
        {
          title: '3. OSHA PEL (0.20 mg/m³) & NIOSH REL (0.10 mg/m³) for Smoke',
          type: 'regulation',
          boxText: 'OSHA Table Z-1 caps Coal Tar Pitch Volatiles at 0.20 mg/m³ (8-hr TWA). NIOSH recommends 0.10 mg/m³ (10-hr TWA).',
          content: 'Under OSHA 29 CFR 1910.1000 Table Z-1, pyrolysis-derived PAHs are regulated under Coal Tar Pitch Volatiles (benzene-soluble fraction) at an 8-hour TWA Permissible Exposure Limit (PEL) of 0.20 mg/m³ (200 µg/m³). NIOSH sets a stricter 10-hour TWA Recommended Exposure Limit (REL) of 0.10 mg/m³ (cyclohexane-extractable fraction) and classifies these volatiles as potential occupational carcinogens requiring exposure control as low as feasible. Undersized or grease-fouled hoods routinely push grill-station breathing zones past both benchmarks.'
        },
        {
          title: '4. NFPA 96, UL 710 & IMC Ventilation Design Requirements',
          type: 'data',
          boxText: 'Wall-mounted canopy hoods over heavy-duty charbroilers typically require 400–500+ CFM/linear ft and ≥500 fpm duct velocity.',
          content: 'Open gas charbroilers sit in the heavy-duty/extra-heavy-duty appliance tier under NFPA 96, UL 710, and the International Mechanical Code (IMC). Unlisted wall-mounted canopy hoods typically require 400 to 500+ CFM per linear foot of hood length (with island hoods needing higher flow, roughly 1.4×–1.5×), a minimum nominal duct velocity around 500 fpm, balanced non-shearing makeup air, and UL 300 wet-chemical automatic fire suppression. Solid-fuel wood/charcoal charbroilers trigger monthly NFPA 96 cleaning and spark arrestors.'
        },
        {
          title: '5. Why Water Spray Bottles Trigger Flash-Steam Explosions',
          type: 'warning',
          boxText: 'Liquid water expands ~1,700× into steam on 600°C+ grease fires, atomizing fat into a fireball and spiking PM2.5/PAH plumes.',
          content: 'Using a plastic squirt bottle to tame charbroiler flames is one of foodservice’s most dangerous habits. Flashing water on 600°C+ molten fat creates violent micro-explosions (~1,700× volumetric steam expansion) that aerosolize burning grease into an expanding fireball, spike respirable PM2.5 and gas-phase PAHs by up to 400%, and inflict severe facial and arm flash burns.'
        },
        {
          title: '6. Engineering Controls: 15° Chevron Grates & Daily Scraping',
          type: 'action',
          boxText: 'Channel 70%–85% of fat away from radiants, scrape slag every shift, and switch away from recalled wire-bristle brushes.',
          content: 'Specify 8°–15° inclined inverted-V (chevron) grates that divert 70%–85% of melted fat into an unheated, water-filled front trough before droplets hit glowing radiants. Scrape carbonized slag daily (using solid stainless scrapers rather than shedding wire-bristle brushes), keep baffle filters degreased, balance makeup air away from the hood lip to avoid 0.4–0.8 m/s cross-drafts, and verify burner temperatures stay at controlled sear levels rather than runaway >700°C flares.'
        }
      ],
      conclusion: 'Safe commercial charbroiling blends combustion control with disciplined ventilation and grate hygiene. Pairing 400–500+ CFM/ft Type I NFPA 96 capture, inclined grease-channeling grates, zero water-spray quenching, and daily mechanical scraping keeps workers inside OSHA/NIOSH limits and meat well below EU 2023/915 PAH benchmarks.',
      faqs: [
        {
          question: 'What is the difference between OSHA’s PEL and NIOSH’s REL for charbroiler PAH smoke?',
          answer: 'OSHA 29 CFR 1910.1000 Table Z-1 caps Coal Tar Pitch Volatiles (benzene-soluble fraction) at 0.20 mg/m³ as an 8-hour TWA. NIOSH recommends a stricter 0.10 mg/m³ 10-hour TWA (cyclohexane-extractable fraction) with lowest-feasible-concentration carcinogen guidance.'
        },
        {
          question: 'Did EU Regulation 2023/915 replace Regulation 835/2011 for PAHs?',
          answer: 'Yes. Commission Regulation (EU) 2023/915 consolidated and repealed EC 1881/2006 (amended by 835/2011). General smoked meats are capped at 2.0 µg/kg BaP and 12.0 µg/kg PAH4, while heat-treated grilled/barbecued meats sold to the final consumer and traditional smoking derogations reference 5.0 µg/kg BaP and 30.0 µg/kg PAH4.'
        },
        {
          question: 'How much exhaust CFM per linear foot does a commercial charbroiler need?',
          answer: 'Under typical NFPA 96 / IMC guidance for heavy-duty wall-mounted canopy hoods, charbroilers require 400–500+ CFM per linear foot (higher for open island hoods), unless a UL 710 listed hood certifies lower capture flow.'
        },
        {
          question: 'Why should line cooks never spray water on charbroiler grease flare-ups?',
          answer: 'Water flashes into steam (~1,700× volume expansion) against 600°C+ grease, atomizing fat into a fireball aerosol that multiplies PM2.5/PAH emissions and causes severe flash burns.'
        },
        {
          question: 'How much fat do 15-degree inclined chevron grates divert away from radiants?',
          answer: 'Well-designed inverted-V chevron grates with an 8°–15° forward slope typically evacuate 70%–85% of liquefied fat into a cool front drip tray before droplets strike hot radiants.'
        }
      ],
      relatedTools: [
        { name: 'Commercial Charbroiler PAH Modeler', url: prefixUrl('en', 'commercial-charbroiler-pah-modeler') },
        { name: 'Charcoal vs. Gas Grill PAH/HCA Modeler', url: prefixUrl('en', 'charcoal-gas-grill-pah-hca-modeler') },
        { name: 'Range Hood Extraction Efficiency Modeler', url: prefixUrl('en', 'range-hood-extraction-efficiency-modeler') }
      ]
    },
    {
      slug: 'nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide',
      title: 'Nexgrill & Cuisinart Wire Grill Brush Recall (CPSC #26-339, #26-601 & #26-717): 13.8M Units & Safe Swaps',
      excerpt: 'Complete model-number lookup for the 2026 CPSC recalls of 10.2M Nexgrill (#26-339) and 3.6M Cuisinart/Conair (#26-601, #26-717) wire-bristle grill brushes, confirmed GI injuries, and bristle-free grate cleaning swaps.',
      date: DATE,
      readTime: '8 min read',
      author: AUTHOR,
      intro: 'In 2026, the U.S. Consumer Product Safety Commission (CPSC) executed one of the largest kitchen-tool recall waves on record: roughly 13.8 million metal wire-bristle grill brushes across Nexgrill (#26-339) and Conair’s Cuisinart line (#26-601 and expansion #26-717). When thin wire bristles break loose, stick to blackened grill grates, and transfer into burgers or steaks, they pose silent internal perforation hazards requiring endoscopic or surgical removal.',
      sections: [
        {
          title: '1. Nexgrill Recall #26-339 (~10.2 Million Units, Home Depot)',
          type: 'regulation',
          boxText: 'Recalled March 26, 2026. Models: 530-0024, 530-0024G, 530-0034, 530-0039, 530-0041, 530-0042. 68 reports, 5 ingestions.',
          content: 'On March 26, 2026, CPSC Recall No. 26-339 covered approximately 10.2 million Nexgrill 18- to 21-inch metal wire bristle grill brushes with black plastic or wood handles sold at Home Depot stores and homedepot.com. Affected model numbers include 530-0024, 530-0024G, 530-0034, 530-0039, 530-0041, and 530-0042. Nexgrill documented at least 68 reports and reviews of detached wire bristles, including 5 consumers who swallowed metal bristles and required medical treatment to extract them from the throat or digestive tract.'
        },
        {
          title: '2. Cuisinart / Conair Recall #26-601 & Expansion #26-717 (~3.6 Million Total)',
          type: 'regulation',
          boxText: 'Initial July 2, 2026 (#26-601, ~1.7M) + August 27, 2026 expansion (#26-717, +~1.9M). 54 reports, 3 confirmed ingestions.',
          content: 'Conair LLC initially recalled about 1.7 million Cuisinart metal wire bristle grill brushes on July 2, 2026 (CPSC #26-601: models CCB-100, CCB-4125, CCB-5014, CCB-6450, CCB-8012, CCB-4114, CCB-W2, and CSBS-777). On August 27, 2026, CPSC #26-717 expanded the recall by roughly 1.9 million additional units—including CGWM-024, CGWM-059, FCB-501, CGS-W18, CCB-134, CGWM-061, CB-395, CCB-3001, CGWM-077, CGWM-058, CCB-012/021, CGWM-060, and FBH-51—sold at Walmart, TJ Maxx, Ross, Amazon, and Cuisinart.com (individually and inside grill tool sets). Conair received at least 54 reports of detached bristles, including 3 confirmed ingestions requiring medical removal.'
        },
        {
          title: '3. Why Tiny Wire Bristles Escape Visual Inspection & X-Rays',
          type: 'science',
          boxText: 'Hair-thin 0.2–0.4 mm carbonized bristles blend into black char marks and can pierce the tongue, throat, esophagus, or bowel.',
          content: 'Thermal cycling, alkaline ash corrosion, and scraping force fatigue the crimped wire staples holding individual bristles inside grill brush heads. Broken steel bristles (~1–2 cm long) darken with grease and hide invisibly between cast-iron grate ridges and Maillard sear marks on patties. Worse, their slender diameter can produce faint shadows on standard plain-film radiographs, frequently requiring CT imaging and urgent ENT endoscopy or abdominal surgery if swallowed.'
        },
        {
          title: '4. Immediate Action: Stop Using, Inspect Grates & Claim Remedies',
          type: 'warning',
          boxText: 'Do not keep using worn wire brushes “carefully.” Stop immediately, photograph the brush head, and contact the manufacturer.',
          content: 'Consumers holding any affected Nexgrill or Cuisinart brush—even if bundled inside an older multi-piece grill caddy—should stop using it immediately, dispose of it safely so others do not retrieve it, and follow the CPSC recall instructions (typically full refund or replacement credit after submitting model details/disposal proof). Before grilling again, wipe cooled grates thoroughly with a damp heavy-duty paper towel and inspect under bright flashlight angle to ensure zero stray wires remain.'
        },
        {
          title: '5. Verified Bristle-Free Alternatives for Home & Commercial Grills',
          type: 'action',
          boxText: 'Switch to solid 316L stainless scrapers, heavy coil-helix scrubbers, chainmail pads, seasoned wooden paddles, or coiled steam brushes.',
          content: 'Safe, shedding-free grate cleaners eliminate detached wire ingestion entirely: (1) solid rigid stainless-steel grooved scrapers (ideal for heavy carbon slag on commercial charbroiler chevrons), (2) welded 316L chainmail scrubbers or tightly coiled continuous-helix wire cleaners with zero cut bristle tips, (3) hardwood cedar/oak paddles that conform to grate grooves over time, and (4) crumpled heavy-duty aluminum foil balls or halved onions rubbed with tongs on warm (not flaming) grates.'
        },
        {
          title: '6. Commercial Charbroiler Maintenance Protocol',
          type: 'data',
          boxText: 'Pair daily rigid-blade scraping with bright lighting checks and keep metal grill brushes out of food-prep stations.',
          content: 'Restaurant operators should ban stapled bristle brushes from open gas charbroilers altogether. Rigid-edged stainless scrapers not only eliminate guest wire-ingestion liability but also scrape baked-on lipid slag more completely—lowering secondary smoldering smoke and Benzo[a]pyrene adsorption during peak service.'
        }
      ],
      conclusion: 'With roughly 13.8 million Nexgrill (#26-339) and Cuisinart (#26-601 / #26-717) wire-bristle brushes recalled in 2026 alone—and 8 documented medical extractions between just these two manufacturers—retiring cut-wire bristle brushes in favor of rigid scrapers or bristle-free helix/wood tools is one of the highest-impact kitchen safety upgrades available.',
      faqs: [
        {
          question: 'Which Nexgrill grill brush models are included in CPSC Recall #26-339?',
          answer: 'CPSC Recall #26-339 (March 26, 2026; ~10.2 million units sold at Home Depot) covers Nexgrill models 530-0024, 530-0024G, 530-0034, 530-0039, 530-0041, and 530-0042.'
        },
        {
          question: 'How many Cuisinart wire grill brushes were recalled under #26-601 and #26-717?',
          answer: 'Conair recalled about 1.7 million units under #26-601 (July 2, 2026) and expanded by roughly 1.9 million units under #26-717 (August 27, 2026), totaling ~3.6 million Cuisinart brushes sold individually and in tool sets.'
        },
        {
          question: 'Were any injuries reported in the Nexgrill and Cuisinart recalls?',
          answer: 'Yes. Nexgrill logged 68 bristle-detachment reports including 5 consumers who swallowed wire bristles requiring medical removal. Conair logged 54 reports including 3 confirmed ingestions requiring medical removal from the throat or digestive tract.'
        },
        {
          question: 'What should I do if I think I swallowed a metal grill bristle?',
          answer: 'Seek immediate medical evaluation—especially if you feel sharp throat pain, pain when swallowing, drooling, or unexplained abdominal pain. Tell the clinician a metal grill bristle may have been ingested, as fine wires may require CT localization.'
        },
        {
          question: 'What are the safest replacements for wire-bristle grill brushes?',
          answer: 'Rigid stainless-steel blade scrapers, continuous coil-helix bristle-free brushes, welded 316L stainless chainmail scrubbers, solid hardwood grate paddles, or crumpled foil gripped with long tongs on cooled/warm grates.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls & Packaging Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Outdoor Grill & BBQ Safety Checker', url: prefixUrl('en', 'outdoor-grill-bbq-safety-checker') },
        { name: 'Commercial Charbroiler PAH Modeler', url: prefixUrl('en', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide',
      title: 'Sonex, Silver Horse, Chef Brand & IKM Lead Cookware Recalls (FDA 2025–2026): Full SKU Checklist',
      excerpt: 'Brand-by-brand FDA lead-leaching cookware recall directory covering Sonex Cookware, Silver Horse (Caldero, Degda, Kadai), Chef Brand 24-cm milk pans, and IKM (UPC 7023672411878), plus certified lead-free swaps.',
      date: DATE,
      readTime: '8 min read',
      author: AUTHOR,
      intro: 'Following its landmark August 2025 imported cookware safety alert, the U.S. FDA and state partners expanded targeted recalls and public warnings through 2026 for specific uncoated aluminum, brass, and traditional alloy pots shown to leach unsafe levels of lead into hot food. If you shop at specialty South Asian, Middle Eastern, or international grocery stores, verify your cabinet against these exact recalled brands and items.',
      sections: [
        {
          title: '1. Sonex Cookware & Silver Horse Recall Breakdown',
          type: 'regulation',
          boxText: 'Sonex (Gujranwala, Pakistan; Alanwar Food Corp. / Balady Foods, Nov 2025) & Silver Horse (Goyal Group Inc.) aluminum vessels.',
          content: 'FDA recall records flag Sonex Cookware aluminum pots (manufactured in Gujranwala, Pakistan and distributed by Alanwar Food Corp. / Balady Foods in Brooklyn, NY; recalled November 2025) alongside multiple Silver Horse items distributed by Goyal Group Inc. and sold through regional grocers including Punjab Supermarket (Maryland) and Patel Brothers—specifically Aluminum Caldero 28, Degda 24, Degda 20, Mathar Kadai 26, and Aluminum Milk Pans.'
        },
        {
          title: '2. Chef Brand 24-cm Milk Pans & IKM California Recall (UPC 7023672411878)',
          type: 'data',
          boxText: 'IKM (San Jose, CA) recalled 118 pieces across 4 SKUs incl. 9" wooden-handle saucepan UPC 7023672411878; Chef Brand 24-cm milk pans flagged.',
          content: 'Additional FDA-tracked actions cover Chef Brand 24-cm Milk Pans (distributed via Shata Traders / Punjab Supermarket) and IKM (Indian Kitchen Mart / Lotus Mom Corp., San Jose, CA), which recalled four imported lots distributed across California grocers in Sunnyvale, Santa Clara, Fremont, Hayward, Milpitas, Tracy, San Jose, and Fresno: A-cook Aluminum Kadai Size 5 (43 pcs, Kraftwares India Ltd.), Brass Tope (10 pcs), IKM 4-quart Pital Brass Pot (9 pcs), and IKM 9-inch Aluminum Saucepan with Wooden Handle (56 pcs, UPC 7023672411878, JSM Foods, New Delhi).'
        },
        {
          title: '3. Why Uncoated Imported Aluminum & Brass Alloys Leach Lead',
          type: 'science',
          boxText: 'Recycled scrap alloys (Hindalium/Hindolium, Indalium/Indolium) and low-grade brass can release lead rapidly under acidic/hot simmering.',
          content: 'Food-grade virgin aluminum meets strict impurity caps, but certain low-cost recycled aluminum, Hindalium/Indalium, and traditional brass cookware contain substantial lead (Pb) impurities—either intentionally added for machinability in brass or unintentionally carried over from scrap smelting. Acidic foods (tomatoes, tamarind, lemon juice, yogurt marinades), salt, and prolonged boiling mobilize lead directly from bare metal into every serving.'
        },
        {
          title: '4. Health Risks: Zero Safe Blood Lead Level',
          type: 'warning',
          boxText: 'Infants, young children, and pregnant or breastfeeding women face the highest irreversible neurodevelopmental risk from lead exposure.',
          content: 'Both the FDA and CDC emphasize there is no safe blood lead level. Chronic low-dose dietary ingestion accumulates in bone and blood, causing IQ loss, learning/behavioral impairment, slowed growth in children, and hypertension or kidney damage in adults. Because lead is colorless, odorless, and tasteless, home cooks cannot detect leaching by flavor or pan discoloration.'
        },
        {
          title: '5. Official FDA Disposal Directive: Do NOT Donate or Refurbish',
          type: 'action',
          boxText: 'Stop cooking and storing food in affected pots immediately. Trash them—never donate, resell, gift, or tin-reline suspected pieces.',
          content: 'If you own any Sonex, Silver Horse, Chef Brand, or IKM vessel matching these descriptions—or unbranded imported brass/aluminum pots sold at specialty markets without verifiable FDA-compliant heavy-metal certificates—stop using them immediately. The FDA specifically advises discarding affected cookware in the trash rather than donating, reselling, or refurbishing it, so it does not re-enter another household’s kitchen. Contact a healthcare provider if you are concerned about past exposure.'
        },
        {
          title: '6. Certified Lead-Free Cookware Upgrades',
          type: 'data',
          boxText: 'Choose 304/316L (18/8 or 18/10) multi-ply stainless steel, bare seasoned cast iron, or certified lead-free enameled cast iron.',
          content: 'For traditional kadai, milk-pan, and slow-simmer dishes (including acidic dals, curries, and tomato bases), switch to multi-ply 304 (18/8) or 316L stainless steel with fully encapsulated aluminum cores—so food contacts only inert chromium-oxide-passivated steel—or reputable, third-party-verified bare cast iron / lead-free glass-enameled cast iron. Never rely on consumer DIY lead swab kits alone to declare an unbranded metal pot “safe.”'
        }
      ],
      conclusion: 'Targeted FDA recalls for Sonex, Silver Horse, Chef Brand, and IKM cookware illustrate why material traceability matters just as much as brand reputation. Inspect specialty imported aluminum and brass pots today, discard recalled or unverified vessels without donating them, and standardize acidic simmering on certified 304/316L stainless steel.',
      faqs: [
        {
          question: 'Which specific IKM cookware items were recalled for lead leaching?',
          answer: 'IKM (San Jose, CA / Indian Kitchen Mart / Lotus Mom Corp.) recalled 4 items: A-cook Aluminum Kadai Size 5 (43 pcs), Brass Tope (10 pcs), IKM 4-quart Pital Brass Pot (9 pcs), and IKM 9-inch Aluminum Saucepan with Wooden Handle (56 pcs, UPC 7023672411878).'
        },
        {
          question: 'Which Silver Horse and Sonex products were flagged by the FDA?',
          answer: 'Silver Horse items distributed by Goyal Group Inc. include Aluminum Caldero 28, Degda 24, Degda 20, Mathar Kadai 26, and Aluminum Milk Pans. Sonex Cookware aluminum pots (Gujranwala, Pakistan; Alanwar Food Corp. / Balady Foods, Brooklyn, NY) were recalled in November 2025.'
        },
        {
          question: 'What Chef Brand cookware item appeared in the FDA lead-leaching notices?',
          answer: 'Chef Brand 24-cm Milk Pans (distributed via Shata Traders / Punjab Supermarket) were included alongside Silver Horse aluminum vessels.'
        },
        {
          question: 'Can I donate or pass on recalled aluminum or brass cookware?',
          answer: 'No. The FDA explicitly instructs consumers not to donate, sell, or refurbish cookware flagged for lead leaching—discard it safely so no one else is exposed.'
        },
        {
          question: 'What is the safest everyday replacement for boiling acidic curries or milk?',
          answer: 'Tri-ply or 5-ply 304 (18/8) / 316L stainless steel cookware with sealed cores—where food never touches bare aluminum or brass—is inert, non-leaching, and ideal for tomatoes, tamarind, dairy, and high-heat simmering.'
        }
      ],
      relatedTools: [
        { name: 'Product Recalls & Packaging Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Toxic Leaching & Heavy Metal Scorecard', url: prefixUrl('en', 'toxic-leaching-scorecard') },
        { name: 'Cookware Brand Transparency Index', url: prefixUrl('en', 'cookware-brand-transparency-index') }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-charbroiler-pah-nfpa-96-osha-safety-guide',
      title: 'Seguridad HAP en Parrillas Comerciales: NFPA 96, OSHA 0,20 mg/m³ y Límites UE 2023/915',
      excerpt: 'Guía técnica sobre pirólisis de benzo[a]pireno en parrillas de gas abiertas, límites PAH4 de (UE) 2023/915, exposición OSHA/NIOSH, extracción NFPA 96 y control de llamaradas.',
      date: DATE,
      readTime: '9 min de lectura',
      author: AUTHOR,
      intro: 'Las parrillas comerciales radiantes de gas generan un sellado intenso, pero la grasa que gotea sobre radiantes a 500°C–800°C produce hidrocarburos aromáticos policíclicos (HAP), aerosoles PM2.5 y riesgo de llamaradas. Cumplir NFPA 96, UL 710, OSHA 29 CFR 1910.1000, NIOSH y el Reglamento (UE) 2023/915 protege a cocineros y comensales.',
      sections: [
        {
          title: '1. Cómo la Pirólisis Lipídica Sintetiza Benzo[a]pireno (BaP)',
          type: 'science',
          boxText: 'Las gotas de grasa a 500°C–800°C forman Benzo[a]pireno (carcinógeno Grupo 1 IARC) vía radicales HACA.',
          content: 'Al caer grasa sobre hierro fundido, acero o briquetas cerámicas incandescentes, los triglicéridos se rompen en etileno, acetileno y radicales alquilo. En zonas pobres en oxígeno, las reacciones HACA fusionan anillos aromáticos (BaP, criseno, benz[a]antraceno y benzo[b]fluoranteno) que se depositan sobre la carne y ascienden en el humo.'
        },
        {
          title: '2. Límites del Reglamento (UE) 2023/915 (antes 835/2011)',
          type: 'regulation',
          boxText: 'Ahumados generales: 2,0 µg/kg BaP y 12,0 µg/kg PAH4. Asados/derogaciones: 5,0 y 30,0 µg/kg.',
          content: 'El Reglamento (UE) 2023/915 sustituyó al 1881/2006 y al 835/2011. Para carnes ahumadas generales fija 2,0 µg/kg BaP y 12,0 µg/kg PAH4. Para carnes sometidas a tratamiento térmico (parrilla/barbacoa) vendidas al consumidor final y derogaciones tradicionales rigen 5,0 y 30,0 µg/kg.'
        },
        {
          title: '3. Límites OSHA PEL (0,20 mg/m³) y NIOSH REL (0,10 mg/m³)',
          type: 'regulation',
          boxText: 'OSHA Tabla Z-1: 0,20 mg/m³ (TWA 8 h). NIOSH REL: 0,10 mg/m³ (TWA 10 h).',
          content: 'OSHA 29 CFR 1910.1000 Tabla Z-1 regula los volátiles de brea de alquitrán (fracción soluble en benceno) con un PEL de 0,20 mg/m³. NIOSH recomienda 0,10 mg/m³ (fracción extraíble en ciclohexano) tratándolos como carcinógenos ocupacionales que deben minimizarse.'
        },
        {
          title: '4. Requisitos de Extracción NFPA 96, UL 710 e IMC',
          type: 'data',
          boxText: 'Campanas murales sobre parrillas pesadas: 400–500+ CFM/pie lineal y ≥500 fpm en conducto.',
          content: 'Bajo NFPA 96 / UL 710 / IMC, las campanas murales Tipo I para parrillas radiantes requieren típicamente 400–500+ CFM/pie lineal (más en isla), velocidad de conducto ≥500 fpm, aire de reposición equilibrado y supresión UL 300. Las de combustible sólido exigen limpieza mensual.'
        },
        {
          title: '5. Por Qué Rociar Agua Causa Explosiones de Vapor',
          type: 'warning',
          boxText: 'El agua se expande ~1.700× sobre grasa a >600°C, formando bolas de fuego y disparando PM2.5/HAP.',
          content: 'Usar pulverizadores de agua sobre llamaradas de grasa provoca microexplosiones instantáneas (~1.700× de expansión) que atomizan lípidos en aerosol inflamable, multiplicando PM2.5 y HAP hasta un 400% y provocando quemaduras graves.'
        },
        {
          title: '6. Control de Ingeniería: Rejillas Chevron a 15° y Raspado Diario',
          type: 'action',
          boxText: 'Drene 70%–85% de la grasa a una bandeja fría, raspe a diario y evite cepillos de cerdas metálicas.',
          content: 'Las rejillas en V invertida con 8°–15° de inclinación evacuan del 70% al 85% de la grasa hacia una canaleta fría. Combine raspado rígido diario, limpieza de filtros deflectores y balance del aire de reposición para evitar corrientes cruzadas de 0,4–0,8 m/s.'
        }
      ],
      conclusion: 'Combinar campanas Tipo I de 400–500+ CFM/pie, rejillas inclinadas de drenaje, prohibición absoluta de rociar agua y raspado rígido mantiene al personal dentro de OSHA/NIOSH y bajo los valores de (UE) 2023/915.',
      faqs: [
        { question: '¿Cuál es la diferencia entre OSHA PEL y NIOSH REL para humo de parrilla?', answer: 'OSHA fija 0,20 mg/m³ TWA (8 h, fracción soluble en benceno). NIOSH recomienda 0,10 mg/m³ TWA (10 h, fracción ciclohexano) como nivel más bajo factible.' },
        { question: '¿Sustituyó el Reglamento (UE) 2023/915 al 835/2011?', answer: 'Sí. Fija 2,0/12,0 µg/kg para ahumados generales y 5,0/30,0 µg/kg para carnes tratadas térmicamente (parrilla) y derogaciones tradicionales.' },
        { question: '¿Cuántos CFM por pie lineal necesita una parrilla comercial?', answer: 'Típicamente 400–500+ CFM/pie lineal para campanas murales Tipo I (mayor en isla), salvo campanas certificadas UL 710 con caudal específico.' },
        { question: '¿Por qué no debe rociarse agua sobre llamas de grasa?', answer: 'El agua se expande ~1.700× al evaporarse sobre grasa a >600°C, generando bolas de fuego y hasta 4× más humo tóxico.' },
        { question: '¿Cuánta grasa evacuan las rejillas chevron inclinadas?', answer: 'Entre el 70% y el 85% de la grasa fundida fluye hacia una bandeja fría antes de tocar los radiantes.' }
      ],
      relatedTools: [
        { name: 'Simulador de HAP en Parrillas Comerciales', url: prefixUrl('es', 'commercial-charbroiler-pah-modeler') },
        { name: 'Modelador HAP/HCA Carbón vs. Gas', url: prefixUrl('es', 'charcoal-gas-grill-pah-hca-modeler') },
        { name: 'Eficiencia de Campana Extractora', url: prefixUrl('es', 'range-hood-extraction-efficiency-modeler') }
      ]
    },
    {
      slug: 'nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide',
      title: 'Retirada CPSC de Cepillos de Alambre Nexgrill y Cuisinart (#26-339, #26-601 y #26-717): 13,8M Unidades',
      excerpt: 'Guía de modelos retirados en 2026: 10,2M cepillos Nexgrill (#26-339) y 3,6M Cuisinart/Conair (#26-601, #26-717), lesiones confirmadas y alternativas sin cerdas metálicas.',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'En 2026, la CPSC ordenó una retirada histórica de aproximadamente 13,8 millones de cepillos metálicos para parrilla de Nexgrill (#26-339) y Cuisinart/Conair (#26-601 y #26-717). Las cerdas rotas se adhieren a las rejillas y pueden perforar garganta o intestino si se ingieren.',
      sections: [
        {
          title: '1. Retirada Nexgrill #26-339 (~10,2 Millones en Home Depot)',
          type: 'regulation',
          boxText: '26 de marzo de 2026. Modelos: 530-0024, 530-0024G, 530-0034, 530-0039, 530-0041, 530-0042. 68 reportes, 5 ingestiones.',
          content: 'Abarca ~10,2 millones de cepillos Nexgrill de 18–21 pulgadas vendidos en Home Depot y homedepot.com. Se registraron al menos 68 reportes de cerdas desprendidas y 5 personas tuvieron que acudir a atención médica para extraer alambres de la garganta o tracto digestivo.'
        },
        {
          title: '2. Retirada Cuisinart / Conair #26-601 y Ampliación #26-717 (~3,6 Millones)',
          type: 'regulation',
          boxText: 'Julio 2026 (#26-601, ~1,7M) + agosto 2026 (#26-717, +~1,9M). 54 reportes y 3 ingestiones confirmadas.',
          content: 'Conair retiró ~1,7M de cepillos Cuisinart (#26-601: CCB-100, CCB-4125, CCB-5014, CCB-6450, CCB-8012, CCB-4114, CCB-W2, CSBS-777) y amplió en ~1,9M más (#26-717: CGWM-024, CGWM-059, FCB-501, CGS-W18, CCB-134, CGWM-061, CB-395, CCB-3001, CGWM-077, CGWM-058, CCB-012/021, CGWM-060, FBH-51) vendidos en Walmart, TJ Maxx, Ross, Amazon y Cuisinart.com, sumando 54 reportes y 3 ingestiones médicas.'
        },
        {
          title: '3. Por Qué las Cerdas Metálicas Pasan Desapercibidas',
          type: 'science',
          boxText: 'Los alambres de 0,2–0,4 mm se camuflan entre la costra negra y pueden requerir TC para detectarlos.',
          content: 'El choque térmico y la corrosión fatigan las grapas metálicas del cabezal. Las cerdas oscurecidas por grasa se confunden con marcas de sellado y pueden producir sombras tenues en radiografías simples, exigiendo tomografía y endoscopia urgente.'
        },
        {
          title: '4. Acción Inmediata y Reclamaciones',
          type: 'warning',
          boxText: 'Deje de usar inmediatamente cualquier cepillo afectado, aunque forme parte de un estuche de utensilios.',
          content: 'Retire el cepillo de circulación, deséchelo de forma segura y solicite el reembolso o crédito conforme al aviso de la CPSC. Antes de volver a asar, limpie las rejillas frías con papel grueso húmedo e inspeccione con linterna.'
        },
        {
          title: '5. Alternativas Seguras sin Cerdas',
          type: 'action',
          boxText: 'Raspadores rígidos de acero 316L, espirales continuas sin puntas cortadas, mallas chainmail o paletas de madera.',
          content: 'Reemplace los cepillos de cerdas por raspadores macizos de acero inoxidable, limpiadores de hélice continua, almohadillas de malla soldada 316L, paletas de madera dura o bolas de papel aluminio sujetas con pinzas sobre rejillas templadas.'
        },
        {
          title: '6. Protocolo para Parrillas Comerciales',
          type: 'data',
          boxText: 'Las hojas rígidas eliminan riesgo legal por ingestión y remueven mejor la escoria de carbono.',
          content: 'En cocinas comerciales, eliminar cepillos de cerdas reduce tanto incidentes médicos como la acumulación de hollín poroso que dispara la emisión de Benzo[a]pireno.'
        }
      ],
      conclusion: 'Con ~13,8 millones de unidades retiradas y 8 extracciones médicas documentadas entre Nexgrill y Cuisinart, sustituir los cepillos de alambre por herramientas rígidas sin cerdas es esencial.',
      faqs: [
        { question: '¿Qué modelos Nexgrill cubre la retirada #26-339?', answer: 'Los modelos 530-0024, 530-0024G, 530-0034, 530-0039, 530-0041 y 530-0042 (~10,2 millones vendidos en Home Depot).' },
        { question: '¿Cuántos cepillos Cuisinart incluyen #26-601 y #26-717?', answer: 'Unos 1,7 millones iniciales (#26-601) más ~1,9 millones en la ampliación (#26-717), cerca de 3,6 millones en total.' },
        { question: '¿Hubo lesiones confirmadas?', answer: 'Sí: 5 ingestiones con atención médica en Nexgrill (68 reportes) y 3 en Cuisinart (54 reportes).' },
        { question: '¿Qué hacer ante sospecha de ingestión de una cerda?', answer: 'Acudir de inmediato a urgencias ante dolor al tragar, dolor de garganta o abdominal e informar al médico para considerar una TC.' },
        { question: '¿Cuál es la alternativa más segura?', answer: 'Raspadores rígidos de acero inoxidable, espirales continuas sin cerdas, malla soldada 316L o paletas de madera.' }
      ],
      relatedTools: [
        { name: 'Escáner de Retiradas de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Verificador de Seguridad para Parrillas', url: prefixUrl('es', 'outdoor-grill-bbq-safety-checker') },
        { name: 'Simulador de HAP en Parrillas Comerciales', url: prefixUrl('es', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide',
      title: 'Retiradas FDA por Plomo en Ollas Sonex, Silver Horse, Chef Brand e IKM (2025–2026)',
      excerpt: 'Lista exacta de marcas y SKU con alerta FDA por lixiviación de plomo: Sonex, Silver Horse (Caldero, Degda, Kadai), Chef Brand 24 cm e IKM (UPC 7023672411878).',
      date: DATE,
      readTime: '8 min de lectura',
      author: AUTHOR,
      intro: 'Tras su alerta de agosto de 2025, la FDA amplió hasta 2026 las retiradas de ollas importadas de aluminio, latón y aleaciones tradicionales que lixivian niveles peligrosos de plomo. Verifique su cocina frente a estos registros exactos.',
      sections: [
        {
          title: '1. Retiradas Sonex Cookware y Silver Horse',
          type: 'regulation',
          boxText: 'Sonex (Pakistán; Alanwar Food Corp. / Balady Foods, nov. 2025) y Silver Horse (Goyal Group Inc.).',
          content: 'Los registros de la FDA incluyen ollas de aluminio Sonex (Gujranwala, Pakistán; importadas por Alanwar Food Corp. / Balady Foods, Brooklyn, NY) y artículos Silver Horse distribuidos por Goyal Group Inc. (Aluminum Caldero 28, Degda 24, Degda 20, Mathar Kadai 26 y ollas de leche) vendidos en mercados regionales como Punjab Supermarket MD y Patel Brothers.'
        },
        {
          title: '2. Chef Brand 24 cm e IKM California (UPC 7023672411878)',
          type: 'data',
          boxText: 'IKM (San José, CA) retiró 118 piezas en 4 lotes, incluido el cazo de 9" UPC 7023672411878.',
          content: 'También figuran cacerolas para leche Chef Brand de 24 cm (Shata Traders / Punjab Supermarket) e IKM (Indian Kitchen Mart / Lotus Mom Corp., San José, CA): A-cook Aluminum Kadai Size 5 (43 uds., Kraftwares India Ltd.), Brass Tope (10 uds.), Pital Brass Pot 4 qt (9 uds.) y cazo de aluminio de 9" con mango de madera (56 uds., UPC 7023672411878, JSM Foods, Nueva Delhi).'
        },
        {
          title: '3. Por Qué el Aluminio y Latón Reciclados Liberan Plomo',
          type: 'science',
          boxText: 'Aleaciones como Hindalium/Indalium y latón sin certificar liberan plomo ante ácidos y calor.',
          content: 'El plomo presente como impureza de chatarra o añadido para mecanizado en latón se moviliza rápidamente al hervir tomates, tamarindo, limón, sal o lácteos en recipientes sin recubrimiento certificado.'
        },
        {
          title: '4. Riesgos Sanitarios: Ningún Nivel de Plomo Es Seguro',
          type: 'warning',
          boxText: 'Riesgo neurotóxico irreversible especialmente en bebés, niños y embarazadas.',
          content: 'El plomo carece de sabor u olor y se acumula en huesos y sangre, pudiendo causar daño cognitivo infantil, hipertensión y afecciones renales. La FDA y los CDC subrayan que no existe nivel seguro en sangre.'
        },
        {
          title: '5. Instrucción FDA: NO Donar ni Restaurar',
          type: 'action',
          boxText: 'Deseche las ollas afectadas en la basura. Nunca las done, revenda ni reestañe.',
          content: 'Suspenda de inmediato el uso y almacenamiento de alimentos en los lotes afectados. Descarte los utensilios sin donarlos para evitar que lleguen a otro hogar y consulte a un médico si sospecha exposición.'
        },
        {
          title: '6. Sustitutos Certificados Libres de Plomo',
          type: 'data',
          boxText: 'Acero inoxidable multicapa 304/316L, hierro fundido curado o hierro esmaltado certificado.',
          content: 'Para salsas ácidas, currys y cocción de leche, utilice acero inoxidable 304 (18/8) o 316L con núcleo sellado o hierro fundido esmaltado libre de plomo certificado.'
        }
      ],
      conclusion: 'Revise sus ollas importadas de aluminio y latón frente a Sonex, Silver Horse, Chef Brand e IKM. Deseche las afectadas sin donarlas y cocine alimentos ácidos en acero inoxidable 304/316L.',
      faqs: [
        { question: '¿Qué productos retiró IKM en California?', answer: 'A-cook Aluminum Kadai Size 5 (43 uds.), Brass Tope (10), Pital Brass Pot 4 qt (9) y cazo de aluminio de 9" con mango de madera (56, UPC 7023672411878).' },
        { question: '¿Qué artículos Silver Horse y Sonex fueron señalados?', answer: 'Silver Horse Caldero 28, Degda 24/20, Mathar Kadai 26 y ollas de leche (Goyal Group Inc.), además de ollas de aluminio Sonex (nov. 2025).' },
        { question: '¿Qué producto Chef Brand aparece en los avisos?', answer: 'Las cacerolas para leche Chef Brand de 24 cm (Shata Traders / Punjab Supermarket).' },
        { question: '¿Puedo donar estas ollas si ya no las uso?', answer: 'No. La FDA indica desecharlas para impedir que otra familia sufra exposición al plomo.' },
        { question: '¿Qué reemplazo es seguro para currys y leche?', answer: 'Acero inoxidable multicapa 304/316L con núcleo encapsulado o hierro fundido certificado sin plomo.' }
      ],
      relatedTools: [
        { name: 'Escáner de Retiradas de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Índice de Lixiviación Tóxica', url: prefixUrl('es', 'toxic-leaching-scorecard') },
        { name: 'Índice de Transparencia de Marcas', url: prefixUrl('es', 'cookware-brand-transparency-index') }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-charbroiler-pah-nfpa-96-osha-safety-guide',
      title: 'Segurança de HAP em Charbroilers Comerciais: NFPA 96, OSHA 0,20 mg/m³ e UE 2023/915',
      excerpt: 'Guia técnico sobre pirólise de benzo[a]pireno em grelhas a gás abertas, limites PAH4 do Regulamento (UE) 2023/915, exposição OSHA/NIOSH e exaustão NFPA 96.',
      date: DATE,
      readTime: '9 min de leitura',
      author: AUTHOR,
      intro: 'Charbroilers radiantes a gás garantem selagem intensa, mas o gotejo de gordura sobre placas a 500°C–800°C gera hidrocarbonetos aromáticos policíclicos (HAP), aerossóis PM2.5 e risco de incêndio. Seguir NFPA 96, UL 710, OSHA 1910.1000, NIOSH e UE 2023/915 protege equipe e clientes.',
      sections: [
        { title: '1. Como a Pirólise Lipídica Gera Benzo[a]pireno (BaP)', type: 'science', boxText: 'Gordura a 500°C–800°C gera BaP (Grupo 1 IARC) via reação radicalar HACA.', content: 'Ao atingir radiantes incandescentes, triglicerídeos quebram-se em radicais que se recombinam em zonas pobres em oxigênio formando BaP, criseno e outros anéis aromáticos adsorvidos pela carne e carregados pela fumaça.' },
        { title: '2. Limites do Regulamento (UE) 2023/915 (antigo 835/2011)', type: 'regulation', boxText: 'Defumados gerais: 2,0 / 12,0 µg/kg. Grelhados ao consumidor e derrogações: 5,0 / 30,0 µg/kg.', content: 'O Regulamento (UE) 2023/915 substituiu EC 1881/2006 e 835/2011, mantendo 2,0 µg/kg BaP e 12,0 µg/kg PAH4 para carnes defumadas gerais e 5,0 / 30,0 µg/kg para carnes grelhadas tratadas termicamente e derrogações tradicionais.' },
        { title: '3. OSHA PEL (0,20 mg/m³) e NIOSH REL (0,10 mg/m³)', type: 'regulation', boxText: 'OSHA Tabela Z-1: 0,20 mg/m³ (8 h). NIOSH REL: 0,10 mg/m³ (10 h).', content: 'A OSHA 29 CFR 1910.1000 limita voláteis de piche de alcatrão (fração benzeno) a 0,20 mg/m³ TWA. O NIOSH recomenda 0,10 mg/m³ (fração ciclohexano) no menor nível viável.' },
        { title: '4. Requisitos de Exaustão NFPA 96, UL 710 e IMC', type: 'data', boxText: 'Coifas de parede sobre charbroilers: 400–500+ CFM/pé linear e ≥500 fpm no duto.', content: 'Equipamentos pesados exigem coifas Tipo I com 400–500+ CFM/pé linear (mais em ilha), velocidade mínima de 500 fpm no duto, reposição de ar balanceada e supressão UL 300. Combustível sólido requer limpeza mensal.' },
        { title: '5. Por Que Borrifar Água Causa Explosões de Vapor', type: 'warning', boxText: 'Expansão de ~1.700× sobre gordura a >600°C gera bola de fogo e pico de HAP.', content: 'Borrifar água sobre labaredas de gordura vaporiza instantaneamente, atomizando óleo em bola de fogo e elevando PM2.5 e HAP em até 400%, com graves queimaduras.' },
        { title: '6. Controles: Grelhas Chevron 15° e Raspagem Diária', type: 'action', boxText: 'Escoe 70%–85% da gordura para bandeja fria e abandone escovas de cerdas soltas.', content: 'Grelhas em V inclinadas em 8°–15° desviam 70%–85% da gordura para calha fria. Faça raspagem rígida diária, limpe filtros e evite correntes cruzadas sobre a borda da coifa.' }
      ],
      conclusion: 'Exaustão NFPA 96 adequada, grelhas inclinadas, zero água em labaredas e raspagem rígida mantêm a cozinha dentro dos parâmetros OSHA/NIOSH e UE 2023/915.',
      faqs: [
        { question: 'Qual a diferença entre OSHA PEL e NIOSH REL?', answer: 'OSHA define 0,20 mg/m³ TWA (8 h, fração benzeno); NIOSH recomenda 0,10 mg/m³ TWA (10 h, fração ciclohexano).' },
        { question: 'O Regulamento (UE) 2023/915 substituiu o 835/2011?', answer: 'Sim: 2,0/12,0 µg/kg para defumados gerais e 5,0/30,0 µg/kg para grelhados e derrogações tradicionais.' },
        { question: 'Quantos CFM por pé linear um charbroiler requer?', answer: 'Geralmente 400–500+ CFM/pé linear em coifas de parede Tipo I (maior em ilha), salvo certificação UL 710.' },
        { question: 'Por que nunca usar borrifador de água em labaredas?', answer: 'A água expande ~1.700× em vapor, criando bola de fogo e elevando HAP em até 400%.' },
        { question: 'Quanto de gordura as grelhas inclinadas removem?', answer: 'Cerca de 70% a 85% antes de atingir os radiantes quentes.' }
      ],
      relatedTools: [
        { name: 'Simulador de HAP em Charbroilers', url: prefixUrl('pt', 'commercial-charbroiler-pah-modeler') },
        { name: 'Modelador HAP/HCA Carvão vs. Gás', url: prefixUrl('pt', 'charcoal-gas-grill-pah-hca-modeler') },
        { name: 'Eficiência de Coifa e Exaustão', url: prefixUrl('pt', 'range-hood-extraction-efficiency-modeler') }
      ]
    },
    {
      slug: 'nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide',
      title: 'Recall CPSC de Escovas de Aço Nexgrill e Cuisinart (#26-339, #26-601 e #26-717): 13,8M Unidades',
      excerpt: 'Lista completa de modelos no recall de 2026: 10,2M Nexgrill (#26-339) e 3,6M Cuisinart/Conair (#26-601 e #26-717), lesões confirmadas e substitutos sem cerdas.',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Em 2026, a CPSC promoveu o recall de cerca de 13,8 milhões de escovas de cerdas metálicas da Nexgrill (#26-339) e Cuisinart/Conair (#26-601 e #26-717), após casos de ingestão cirúrgica de fios soltos.',
      sections: [
        { title: '1. Recall Nexgrill #26-339 (~10,2 Milhões, Home Depot)', type: 'regulation', boxText: '26/03/2026. Modelos: 530-0024, 530-0024G, 530-0034, 530-0039, 530-0041, 530-0042. 68 relatos, 5 ingestões.', content: 'Cerca de 10,2M de escovas de 18–21" vendidas na Home Depot. Foram 68 relatos de fios soltos, incluindo 5 consumidores que engoliram cerdas e precisaram de remoção médica.' },
        { title: '2. Recall Cuisinart / Conair #26-601 e #26-717 (~3,6 Milhões)', type: 'regulation', boxText: 'Jul/2026 (~1,7M) + Ago/2026 (+~1,9M). 54 relatos e 3 ingestões.', content: 'Modelos CCB-100, CCB-4125, CCB-5014, CCB-6450, CCB-8012, CCB-4114, CCB-W2, CSBS-777 e expansão CGWM-024, CGWM-059, FCB-501, CGS-W18, CCB-134, CGWM-061, CB-395, CCB-3001, CGWM-077, CGWM-058, CCB-012/021, CGWM-060, FBH-51 vendidos em Walmart, TJ Maxx, Ross, Amazon e Cuisinart.com.' },
        { title: '3. Por Que Fios Finos Escapam ao Olho Nu', type: 'science', boxText: 'Fios de 0,2–0,4 mm camuflam-se na crosta preta e podem exigir tomografia.', content: 'A fadiga térmica solta fios curtos que se misturam à fuligem da grelha e frequentemente aparecem de modo tênue em raios-X simples, exigindo TC e endoscopia.' },
        { title: '4. Ação Imediata e Reembolso', type: 'warning', boxText: 'Pare de usar imediatamente qualquer unidade afetada e solicite reembolso.', content: 'Descarte com segurança para evitar reuso, solicite o reembolso conforme instruções da CPSC e limpe as grelhas frias com papel úmido sob lanterna antes de assar.' },
        { title: '5. Alternativas Seguras sem Cerdas', type: 'action', boxText: 'Raspadores rígidos inox 316L, espirais contínuas, chainmail ou espátula de madeira.', content: 'Ferramentas sem pontas metálicas soltas eliminam o risco de ingestão: raspadores maciços, limpadores helicoidais contínuos, malha 316L, madeira dura ou bola de alumínio com pinça.' },
        { title: '6. Protocolo Comercial para Charbroilers', type: 'data', boxText: 'Raspadores rígidos reduzem risco jurídico e a crosta geradora de BaP.', content: 'Restaurantes devem banir escovas de cerdas metálicas e padronizar lâminas rígidas para higienização diária.' }
      ],
      conclusion: 'Com 13,8 milhões de unidades recolhidas e 8 remoções médicas confirmadas, substituir escovas de cerdas metálicas é medida imediata de segurança.',
      faqs: [
        { question: 'Quais modelos Nexgrill entram no #26-339?', answer: '530-0024, 530-0024G, 530-0034, 530-0039, 530-0041 e 530-0042 (~10,2M unidades).' },
        { question: 'Quantas escovas Cuisinart foram recolhidas?', answer: 'Cerca de 1,7M (#26-601) mais ~1,9M (#26-717), totalizando ~3,6M.' },
        { question: 'Houve lesões confirmadas?', answer: 'Sim: 5 ingestões médicas (Nexgrill) e 3 (Cuisinart).' },
        { question: 'O que fazer se engolir uma cerda?', answer: 'Procure atendimento médico imediato e informe possível ingestão metálica para avaliação com TC.' },
        { question: 'Qual o substituto mais seguro?', answer: 'Raspadores rígidos inox, espirais contínuas sem cerdas soltas, malha 316L ou madeira.' }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Verificador de Segurança de Churrasqueiras', url: prefixUrl('pt', 'outdoor-grill-bbq-safety-checker') },
        { name: 'Simulador de HAP em Charbroilers', url: prefixUrl('pt', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide',
      title: 'Recalls FDA por Chumbo em Panelas Sonex, Silver Horse, Chef Brand e IKM (2025–2026)',
      excerpt: 'Diretório de marcas e SKUs com alerta FDA de lixiviação de chumbo: Sonex, Silver Horse, Chef Brand 24 cm e IKM (UPC 7023672411878).',
      date: DATE,
      readTime: '8 min de leitura',
      author: AUTHOR,
      intro: 'Após o alerta de agosto de 2025, a FDA ampliou recalls em 2026 contra panelas importadas de alumínio e latão que lixiviam chumbo em alimentos quentes. Confira os modelos exatos.',
      sections: [
        { title: '1. Sonex Cookware e Silver Horse', type: 'regulation', boxText: 'Sonex (Paquistão; Alanwar/Balady Foods, nov/2025) e Silver Horse (Goyal Group Inc.).', content: 'Incluem panelas de alumínio Sonex e itens Silver Horse (Aluminum Caldero 28, Degda 24, Degda 20, Mathar Kadai 26 e leiteiras) distribuídos por Goyal Group Inc.' },
        { title: '2. Chef Brand 24 cm e IKM Califórnia (UPC 7023672411878)', type: 'data', boxText: 'IKM (San Jose, CA) recolheu 118 peças em 4 lotes, incluindo caçarola 9" UPC 7023672411878.', content: 'Abrange também leiteiras Chef Brand 24 cm (Shata Traders) e lotes IKM: A-cook Aluminum Kadai Size 5 (43), Brass Tope (10), Pital Brass Pot 4 qt (9) e caçarola de alumínio 9" com cabo de madeira (56, UPC 7023672411878).' },
        { title: '3. Por Que Alumínio e Latão Reciclados Liberam Chumbo', type: 'science', boxText: 'Ligas Hindalium/Indalium e latão não certificado liberam chumbo sob calor e acidez.', content: 'Impurezas de sucata ou chumbo para usinagem migram rapidamente com tomate, tamarindo, limão, sal e fervura prolongada.' },
        { title: '4. Risco à Saúde: Sem Nível Seguro', type: 'warning', boxText: 'Risco neurológico irreversível para crianças e gestantes.', content: 'O chumbo não altera cor ou sabor e se acumula no organismo; FDA e CDC reforçam que não há nível sanguíneo seguro.' },
        { title: '5. Orientação FDA: NÃO Doe nem Restaure', type: 'action', boxText: 'Descarte imediatamente no lixo comum sem doar ou revender.', content: 'Interrompa o uso e descarte os utensílios para impedir exposição de terceiros; consulte um médico em caso de dúvida.' },
        { title: '6. Substitutos Certificados Sem Chumbo', type: 'data', boxText: 'Inox 304/316L multicamada, ferro fundido curado ou esmaltado certificado.', content: 'Para molhos ácidos, curries e leite, padronize panelas de aço inox 304/316L com núcleo encapsulado ou ferro fundido certificado sem chumbo.' }
      ],
      conclusion: 'Verifique itens Sonex, Silver Horse, Chef Brand e IKM, descarte lotes afetados sem doar e migre para inox 304/316L certificado.',
      faqs: [
        { question: 'Quais itens IKM foram recolhidos?', answer: 'A-cook Kadai Size 5 (43), Brass Tope (10), Pital Brass Pot 4 qt (9) e caçarola 9" UPC 7023672411878 (56).' },
        { question: 'Quais modelos Silver Horse e Sonex constam na FDA?', answer: 'Silver Horse Caldero 28, Degda 24/20, Mathar Kadai 26, leiteiras e panelas de alumínio Sonex (nov/2025).' },
        { question: 'Qual item Chef Brand foi listado?', answer: 'Leiteiras Chef Brand de 24 cm (Shata Traders / Punjab Supermarket).' },
        { question: 'Posso doar panelas recolhidas?', answer: 'Não. A FDA orienta descartar no lixo para evitar que outras pessoas sejam expostas.' },
        { question: 'Qual substituto mais seguro?', answer: 'Inox 304/316L multicamada ou ferro fundido certificado livre de chumbo.' }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Scorecard de Lixiviação Tóxica', url: prefixUrl('pt', 'toxic-leaching-scorecard') },
        { name: 'Índice de Transparência de Marcas', url: prefixUrl('pt', 'cookware-brand-transparency-index') }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-charbroiler-pah-nfpa-96-osha-safety-guide',
      title: '商用炙烤炉 PAH 安全指南：NFPA 96 排烟、OSHA 0.20 mg/m³ 限值与欧盟 2023/915',
      excerpt: '系统解析开放式燃气炙烤炉苯并[a]芘热解机理、欧盟 (EU) 2023/915 PAH4 限量、OSHA/NIOSH 职业烟雾限值、NFPA 96 风量与起火抑制规范。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: AUTHOR,
      intro: '商用开放式燃气炙烤炉（Charbroiler）虽能带来出色焦香，但油脂滴落至 500°C–800°C 辐射板会产生大量多环芳烃（PAH）、PM2.5 气溶胶及爆燃风险。严格对标 NFPA 96、UL 710、OSHA 29 CFR 1910.1000、NIOSH 与法规 (EU) 2023/915 是后厨安全核心。',
      sections: [
        { title: '1. 油脂热解如何合成苯并[a]芘（BaP）', type: 'science', boxText: '脂滴在 500°C–800°C 辐射板上经 HACA 自由基机制生成 IARC 1 类致癌物苯并[a]芘。', content: '牛猪鸡肉油脂滴落至红热铸铁、不锈钢或陶瓷砖时断链裂解出乙炔与自由基，在缺氧明火中经 HACA 路径环化合成 BaP、䓛及苯并[b]荧蒽，冷凝于肉表并随烟羽扩散。' },
        { title: '2. 欧盟法规 (EU) 2023/915 限量（取代 835/2011）', type: 'regulation', boxText: '一般熏肉：BaP 2.0 / PAH4 12.0 µg/kg；热处理烤肉及传统豁免：5.0 / 30.0 µg/kg。', content: '(EU) 2023/915 废止并整合 EC 1881/2006 与 835/2011。普通商业熏制肉上限为 BaP 2.0、PAH4 12.0 µg/kg；向终消费者销售的高温烧烤热处理肉及传统豁免参照 5.0 与 30.0 µg/kg。' },
        { title: '3. OSHA PEL (0.20 mg/m³) 与 NIOSH REL (0.10 mg/m³)', type: 'regulation', boxText: 'OSHA 表 Z-1：0.20 mg/m³ (8h TWA)；NIOSH REL：0.10 mg/m³ (10h TWA)。', content: 'OSHA 29 CFR 1910.1000 表 Z-1 规定煤焦油沥青挥发物（苯可溶分）8h TWA 上限为 0.20 mg/m³；NIOSH 建议更严的 0.10 mg/m³（环己烷可溶分）并尽可能降低暴露。' },
        { title: '4. NFPA 96、UL 710 与 IMC 排烟设计标准', type: 'data', boxText: '壁挂式重负荷排烟罩建议 400–500+ CFM/线性英尺，风道 ≥500 fpm。', content: '开放式燃气炙烤炉属重负荷设备，壁挂式 Type I 罩通常需 400–500+ CFM/英尺（岛式更高）、≥500 fpm 风道风速、均衡新风及 UL 300 自动灭火；木炭/柴火炉还需每月清洗与防火星网。' },
        { title: '5. 严禁用喷水壶扑灭炙烤炉油脂起火', type: 'warning', boxText: '水接触 >600°C 油火约 1,700 倍汽化膨胀，引发火球与最高 4× PM2.5/PAH 飙升。', content: '向炽热油火喷水会导致瞬间蒸汽微爆，将油脂雾化成巨型火球并显著增加可吸入致癌烟雾与重度烧伤风险。' },
        { title: '6. 工程控制：15° 深 V 导油网与每日刚性刮除', type: 'action', boxText: '导走 70%–85% 熔融油脂至冷水盘，淘汰掉毛钢丝刷。', content: '8°–15° 前倾倒 V 烤网可在油脂接触红热辐射板前导流 70%–85% 液体。结合每日刚性不锈钢刮刀除碳、清洗滤网与控制穿堂风，可稳定满足 OSHA/NIOSH 与欧盟指标。' }
      ],
      conclusion: '重负荷 400–500+ CFM/英尺排风、倾斜导油槽、禁止喷水及每日刚性除碳共同构筑商用炙烤炉健康防线。',
      faqs: [
        { question: 'OSHA PEL 与 NIOSH REL 有何区别？', answer: 'OSHA 为 0.20 mg/m³（8h TWA 苯可溶分），NIOSH 建议 0.10 mg/m³（10h TWA 环己烷可溶分）并降至最低可行浓度。' },
        { question: '欧盟 2023/915 是否已替代 835/2011？', answer: '是的。一般熏肉 2.0/12.0 µg/kg，热处理烤肉及传统豁免参考 5.0/30.0 µg/kg。' },
        { question: '商用炙烤炉排烟罩需多大风量？', answer: '壁挂式 Type I 罩通常为 400–500+ CFM/线性英尺（岛式更高），除非 UL 710 另有认证。' },
        { question: '为何不能喷水压制油脂火苗？', answer: '水遇 >600°C 油脂膨胀约 1,700 倍形成火球并剧增 PAH/PM2.5 烟雾。' },
        { question: '15 度倾斜烤网能排走多少油脂？', answer: '可将 70%–85% 的熔融油脂提前导入冷水接油盘。' }
      ],
      relatedTools: [
        { name: '商用炙烤炉 PAH 释放模拟器', url: prefixUrl('zh-cn', 'commercial-charbroiler-pah-modeler') },
        { name: '炭烤 vs. 燃气烧烤 PAH/HCA 模型', url: prefixUrl('zh-cn', 'charcoal-gas-grill-pah-hca-modeler') },
        { name: '油烟机捕集效率模拟器', url: prefixUrl('zh-cn', 'range-hood-extraction-efficiency-modeler') }
      ]
    },
    {
      slug: 'nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide',
      title: 'Nexgrill 与 Cuisinart 钢丝烧烤刷 CPSC 召回（#26-339 / #26-601 / #26-717）：1,380 万件核查',
      excerpt: '汇总 2026 年 CPSC 大规模烧烤刷召回型号：Nexgrill 1,020 万件（#26-339）及 Cuisinart 360 万件（#26-601 / #26-717）、误吞伤情与无刷毛替代方案。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '2026 年美国 CPSC 针对钢丝烧烤刷发起约 1,380 万件规模召回，涉及 Nexgrill（#26-339）与 Conair 旗下 Cuisinart（#26-601 与扩容 #26-717）。脱落钢丝可隐匿于黑色烤网上并造成严重消化道穿孔伤害。',
      sections: [
        { title: '1. Nexgrill #26-339 召回（约 1,020 万件，Home Depot）', type: 'regulation', boxText: '2026-03-26 召回型号：530-0024、530-0024G、530-0034、530-0039、530-0041、530-0042；68 起报告、5 起误吞。', content: '覆盖在 Home Depot 门店及官网销售的 18–21 英寸黑塑/木柄钢丝刷。至少 68 起掉丝反馈，5 名消费者误吞钢丝需就医从咽喉或消化道取出。' },
        { title: '2. Cuisinart / Conair #26-601 与扩容 #26-717（约 360 万件）', type: 'regulation', boxText: '2026-07-02 首批 170 万 + 2026-08-27 扩召 190 万；54 起报告、3 起误吞。', content: '涉及 CCB-100 等首批 8 款及扩召的 CGWM-024、CGWM-059、FCB-501、CGS-W18、CCB-134、CGWM-061、CB-395、CCB-3001、CGWM-077、CGWM-058、CCB-012/021、CGWM-060、FBH-51，售于 Walmart、TJ Maxx、Ross、Amazon 及官网。' },
        { title: '3. 为何细钢丝难以肉眼与普通 X 光发现', type: 'science', boxText: '0.2–0.4 mm 钢丝易混入焦黑油垢，常需 CT 与内镜排查。', content: '热循环与腐蚀使固定卡扣疲劳，断丝熏黑后隐于烤网缝隙；若被吞入，普通平片易漏诊，往往需 CT 定位并急诊手术或内镜取出。' },
        { title: '4. 立即停用与理赔处置', type: 'warning', boxText: '即使随工具套装购买也须立即停用，拍照留证并申请退款。', content: '安全弃置涉事刷具防止误用，按 CPSC 指引申请退款或抵用；下次烧烤前用湿厚纸巾擦拭冷却烤网并在强光下检查。' },
        { title: '5. 无刷毛安全替代工具', type: 'action', boxText: '316L 刚性不锈钢刮刀、一体螺旋清洁器、锁子甲清洁垫或硬木刮板。', content: '采用无断丝风险的整体不锈钢槽刮刀、连续螺旋无毛刷、焊接 316L 链甲垫、硬木刮板或夹持铝箔球清理余温烤网。' },
        { title: '6. 商用炙烤炉维护规范', type: 'data', boxText: '刚性刮刀既杜绝异物索赔，又更彻底铲除积碳减少 BaP。', content: '餐厅应全面禁用植毛钢丝刷，统一配备刚性刮刀每日除碳。' }
      ],
      conclusion: '面对 1,380 万件召回与 8 起公开就医取出案例，立即淘汰切头钢丝刷并升级为刚性无刷毛工具刻不容缓。',
      faqs: [
        { question: 'Nexgrill #26-339 包含哪些型号？', answer: '530-0024、530-0024G、530-0034、530-0039、530-0041 与 530-0042（约 1,020 万件）。' },
        { question: 'Cuisinart 两轮召回共多少件？', answer: '#26-601 约 170 万件，#26-717 扩召约 190 万件，合计约 360 万件。' },
        { question: '这两轮钢丝烧烤刷召回是否有确认伤情？', answer: '有：Nexgrill 5 起就医取出（68 报告），Cuisinart 3 起就医取出（54 报告）。' },
        { question: '怀疑误吞钢丝怎么办？', answer: '如咽喉剧痛、吞咽困难或腹痛应立即急诊，主动提示可能误吞细金属丝以便考虑 CT 检查。' },
        { question: '最安全的替代刷具是什么？', answer: '刚性不锈钢刮刀、连续螺旋无毛刷、316L 链甲垫或硬木刮板。' }
      ],
      relatedTools: [
        { name: '产品召回与包装扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '户外烧烤与烤网安全核查器', url: prefixUrl('zh-cn', 'outdoor-grill-bbq-safety-checker') },
        { name: '商用炙烤炉 PAH 释放模拟器', url: prefixUrl('zh-cn', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide',
      title: 'FDA 含铅炊具召回核查：Sonex、Silver Horse、Chef Brand 与 IKM（2025–2026）',
      excerpt: '逐项整理 FDA 通报铅溶出风险的进口铝制及黄铜锅具召回：Sonex、Silver Horse、Chef Brand 24cm 奶锅与 IKM（UPC 7023672411878）。',
      date: DATE,
      readTime: '8 分钟阅读',
      author: AUTHOR,
      intro: '继 2025 年 8 月发布进口金属炊具安全警示后，FDA 及州机构在 2025–2026 年持续推动针对 Sonex、Silver Horse、Chef Brand 与 IKM 铝/黄铜锅具的铅溶出召回核查。',
      sections: [
        { title: '1. Sonex 与 Silver Horse 召回明细', type: 'regulation', boxText: 'Sonex（巴基斯坦；Alanwar / Balady Foods，2025年11月）与 Silver Horse（Goyal Group Inc.）。', content: '涵盖巴基斯坦制造、纽约布鲁克林进口商召回的 Sonex 铝锅，以及 Goyal Group Inc. 分销的 Silver Horse Aluminum Caldero 28、Degda 24/20、Mathar Kadai 26 与铝奶锅。' },
        { title: '2. Chef Brand 24cm 奶锅与 IKM 加州召回（UPC 7023672411878）', type: 'data', boxText: 'IKM（加州圣何塞）召回 4 款共 118 件，含 9 英寸木柄铝奶锅 UPC 7023672411878。', content: '另含 Chef Brand 24cm 奶锅（Shata Traders / Punjab Supermarket）及 IKM 召回清单：A-cook Aluminum Kadai Size 5（43 件）、Brass Tope（10 件）、4夸脱 Pital 黄铜锅（9 件）与 9 英寸木柄铝锅（56 件，UPC 7023672411878）。' },
        { title: '3. 为何无涂层再生铝与黄铜会溶出铅', type: 'science', boxText: 'Hindalium/Indalium 等再生合金与低质黄铜在酸热煮沸下加速析铅。', content: '废铝熔炼残余铅或黄铜车削添加铅在接触番茄、罗望子、柠檬汁、食盐及长时间炖煮时会直接迁移进入食物。' },
        { title: '4. 健康危害：不存在安全血铅值', type: 'warning', boxText: '婴幼儿、儿童与孕妇面临不可逆神经发育风险。', content: '铅无色无味，无法通过口感识别，长期低剂量摄入会蓄积于骨骼与血液。FDA 与 CDC 强调没有安全血铅水平。' },
        { title: '5. FDA 强制指引：严禁捐赠或翻新', type: 'action', boxText: '立即停用并安全丢弃，绝不转赠、二手出售或重新镀锡。', content: '若持有涉事锅具或无合规重金属检测证明的进口铝/黄铜锅，应立即报废丢弃以防流入其他家庭；如担心过往暴露请咨询医生。' },
        { title: '6. 合规无铅替代材质', type: 'data', boxText: '304/316L 多层复合不锈钢、合规铸铁或认证无铅搪瓷铸铁。', content: '酸性咖喱、番茄炖菜与煮奶应首选食品接触面仅接触惰性钢材的 304/316L 封底复合不锈钢锅或经第三方验证的无铅铸铁锅具。' }
      ],
      conclusion: '立即对照核查 Sonex、Silver Horse、Chef Brand 与 IKM 批次，涉事锅具务必直接丢弃勿转赠，并升级至 304/316L 不锈钢。',
      faqs: [
        { question: 'IKM 具体召回了哪 4 款锅具？', answer: 'A-cook Kadai Size 5（43 件）、Brass Tope（10 件）、4夸脱 Pital 黄铜锅（9 件）及 9 英寸木柄铝锅 UPC 7023672411878（56 件）。' },
        { question: 'Silver Horse 与 Sonex 涉及哪些产品？', answer: 'Silver Horse Caldero 28、Degda 24/20、Mathar Kadai 26 与奶锅；Sonex 铝锅于 2025 年 11 月召回。' },
        { question: 'Chef Brand 哪款产品被点名？', answer: 'Chef Brand 24cm 奶锅（Shata Traders / Punjab Supermarket）。' },
        { question: '能否把召回铝锅捐给二手店？', answer: '不行。FDA 明确禁止捐赠、转售或翻新，要求安全弃置。' },
        { question: '炖酸辣菜或煮奶用什么锅最安全？', answer: '全包覆芯材的 304（18/8）或 316L 多层不锈钢锅，或经无铅认证的搪瓷铸铁锅。' }
      ],
      relatedTools: [
        { name: '产品召回与包装扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '有毒溶出风险评分卡', url: prefixUrl('zh-cn', 'toxic-leaching-scorecard') },
        { name: '炊具品牌透明度指数', url: prefixUrl('zh-cn', 'cookware-brand-transparency-index') }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-charbroiler-pah-nfpa-96-osha-safety-guide',
      title: '業務用チャーブロイラー PAH 安全ガイド：NFPA 96 排気・OSHA 0.20 mg/m³・EU 2023/915',
      excerpt: '開放型ガスチャーブロイラーのベンゾ[a]ピレン生成、EU規則2023/915のPAH4上限、OSHA/NIOSH許容濃度、NFPA 96換気風量と炎抑制を詳解。',
      date: DATE,
      readTime: '9分で読める',
      author: AUTHOR,
      intro: '業務用チャーブロイラーは強火の香ばしさを生む一方、500°C〜800°Cの偏向板へ落ちる油脂が多環芳香族炭化水素（PAH）やPM2.5油煙、火災リスクを引き起こします。NFPA 96・UL 710・OSHA・NIOSH・EU規則2023/915への準拠が不可欠です。',
      sections: [
        { title: '1. 脂質熱分解とベンゾ[a]ピレン（BaP）生成機構', type: 'science', boxText: '500°C〜800°Cでの油脂熱分解とHACAラジカル反応がIARCグループ1のBaPを生成。', content: '赤熱した鋳鉄・ステンレス・セラミック板に脂が落ちると、酸素不足の炎内でアセチレン等から縮合多環芳香族（BaP・クリセン等）が合成され肉表面や煙プルームへ移行します。' },
        { title: '2. EU規則2023/915 基準値（旧835/2011を統合）', type: 'regulation', boxText: '一般燻製肉：BaP 2.0 / PAH4 12.0 µg/kg。加熱グリル肉・伝統特例：5.0 / 30.0 µg/kg。', content: 'EU規則2023/915はEC 1881/2006と835/2011を廃止・統合しました。一般燻製肉は2.0/12.0 µg/kg、消費者向け加熱グリル肉や伝統特例では5.0/30.0 µg/kgが適用されます。' },
        { title: '3. OSHA PEL (0.20 mg/m³) と NIOSH REL (0.10 mg/m³)', type: 'regulation', boxText: 'OSHA表Z-1：0.20 mg/m³（8時間TWA）。NIOSH REL：0.10 mg/m³（10時間TWA）。', content: 'OSHA 1910.1000はCTPV（ベンゼン可溶分）を0.20 mg/m³以下に制限。NIOSHは0.10 mg/m³（シクロヘキサン抽出分）で可能な限り低減を推奨します。' },
        { title: '4. NFPA 96・UL 710・IMC の排気要件', type: 'data', boxText: '重負荷壁付けフードは400〜500+ CFM/ft・ダクト風速≥500 fpmが目安。', content: '開放型ガスチャーブロイラーはType Iフード（400〜500+ CFM/ft、アイランド型はさらに増強）、UL 300自動消火、適正メイクアップエアを要します。木炭・薪式は月次清掃が義務です。' },
        { title: '5. 脂火災への水スプレー噴射が厳禁な理由', type: 'warning', boxText: '600°C超の油で水が約1,700倍へ瞬間蒸気爆発し、PM2.5とPAHが急増。', content: '水霧は溶融油脂を火球エアロゾルに変え、PAH放散を最大400%押し上げ重度火傷を招きます。' },
        { title: '6. 15度傾斜シェブロン網と日次剛性スクレーピング', type: 'action', boxText: '油脂の70〜85%を冷水受皿へ逃し、毛抜けワイヤーブラシを廃止。', content: '8〜15度前傾V溝で脂を早期排出し、毎日の剛性スクレーパー清掃とバッフル洗浄で衛生と安全を維持します。' }
      ],
      conclusion: '400〜500+ CFM/ftのNFPA 96排気、傾斜排油網、水スプレー禁止、剛性スクレーパー運用が基準遵守の柱です。',
      faqs: [
        { question: 'OSHA PELとNIOSH RELの違いは？', answer: 'OSHAは0.20 mg/m³（8時間TWA・ベンゼン可溶分）、NIOSHは0.10 mg/m³（10時間TWA・シクロヘキサン抽出分）です。' },
        { question: 'EU規則2023/915は835/2011を置き換えましたか？', answer: 'はい。一般燻製肉は2.0/12.0 µg/kg、加熱グリル肉・伝統特例は5.0/30.0 µg/kgです。' },
        { question: '必要排気風量（CFM/ft）の目安は？', answer: '壁付けType Iフードで400〜500+ CFM/ft以上が一般的です（UL 710認証品除く）。' },
        { question: 'なぜ水を吹きかけてはいけないのですか？', answer: '約1,700倍の蒸気爆発で火球と最大4倍のPAH煙が生じるためです。' },
        { question: '15度傾斜網の排油効果は？', answer: '液化油脂の約70〜85%を冷水トレイへ逃します。' }
      ],
      relatedTools: [
        { name: 'チャーブロイラー PAH 放散モデラー', url: prefixUrl('ja', 'commercial-charbroiler-pah-modeler') },
        { name: '炭火 vs. ガスグリル PAH/HCA モデラー', url: prefixUrl('ja', 'charcoal-gas-grill-pah-hca-modeler') },
        { name: 'レンジフード捕集効率モデラー', url: prefixUrl('ja', 'range-hood-extraction-efficiency-modeler') }
      ]
    },
    {
      slug: 'nexgrill-cuisinart-wire-grill-brush-cpsc-recall-26-339-26-601-26-717-guide',
      title: 'Nexgrill・Cuisinart ワイヤーグリルブラシ CPSC リコール（#26-339 / #26-601 / #26-717）：1,380万本',
      excerpt: '2026年CPSC大規模リコール対象型番：Nexgrill 1,020万本（#26-339）とCuisinart 360万本（#26-601 / #26-717）、誤飲症例と安全代替品。',
      date: DATE,
      readTime: '8分で読める',
      author: AUTHOR,
      intro: '2026年、米国CPSCはNexgrill（#26-339）およびConair/Cuisinart（#26-601・拡大#26-717）の金属ワイヤーグリルブラシ約1,380万本をリコールしました。抜け落ちた金属毛の誤飲事故が相次いでいます。',
      sections: [
        { title: '1. Nexgrill リコール #26-339（約1,020万本・Home Depot）', type: 'regulation', boxText: '2026/3/26発表。型番：530-0024, 530-0024G, 530-0034, 530-0039, 530-0041, 530-0042。68件報告・5名誤飲。', content: 'Home Depot販売の18〜21インチ品。68件以上の毛抜け報告と、咽喉・消化管からの摘出治療を要した5名の誤飲症例が含まれます。' },
        { title: '2. Cuisinart / Conair #26-601・#26-717（計約360万本）', type: 'regulation', boxText: '7月約170万本＋8月拡大約190万本。54件報告・3名誤飲。', content: 'CCB-100等8型番に加え、CGWM-024, CGWM-059, FCB-501, CGS-W18, CCB-134, CGWM-061, CB-395, CCB-3001, CGWM-077, CGWM-058, CCB-012/021, CGWM-060, FBH-51等へ拡大。Walmart・Amazon等で流通しました。' },
        { title: '3. 細いワイヤーが見落とされやすい理由', type: 'science', boxText: '0.2〜0.4 mmの黒化した金属毛は網や焦げに紛れ、単純X線で写りにくい。', content: '熱疲労で外れた細線は発見が難しく、誤飲時にはCT検査や緊急内視鏡・外科摘出が必要となる場合があります。' },
        { title: '4. 直ちにすべき対応と返金手続き', type: 'warning', boxText: 'ツールセット付属品を含め即使用停止・廃棄・返金申請を。', content: 'CPSC案内に従い廃棄の上で返金またはクレジットを申請し、次回使用前に冷めた網を湿った厚手ペーパーで拭いライト確認してください。' },
        { title: '5. 毛抜けゼロの安全な代替清掃器具', type: 'action', boxText: '316L剛性スクレーパー・連続コイルブラシ・チェーンメイル・木製パドル。', content: '切断毛を持たない一体型ステンレスヘラ、コイルヘリックス型、316Lチェーンメイル、硬木パドル、トングで掴んだアルミホイル球へ切替えましょう。' },
        { title: '6. 業務用チャーブロイラー運用指針', type: 'data', boxText: '剛性ブレードは異物混入リスクと積炭BaPの両方を低減。', content: '飲食店では植毛ワイヤーブラシを全面禁止し、剛性スクレーパーによる日次清掃を標準化してください。' }
      ],
      conclusion: '1,380万本規模のリコールと計8件の医療摘出報告を受け、毛抜けリスクのない剛性清掃ツールへの即時移行が推奨されます。',
      faqs: [
        { question: 'Nexgrill #26-339の対象型番は？', answer: '530-0024、530-0024G、530-0034、530-0039、530-0041、530-0042です。' },
        { question: 'Cuisinartのリコール本数は？', answer: '#26-601（約170万本）と#26-717（約190万本）の合計約360万本です。' },
        { question: '健康被害はありましたか？', answer: 'はい。Nexgrillで5名、Cuisinartで3名の誤飲摘出治療が報告されています。' },
        { question: '誤飲が疑われる場合は？', answer: '喉の痛み・嚥下痛・腹痛があれば直ちに受診し、金属毛誤飲の可能性を伝えてCT評価を相談してください。' },
        { question: 'ワイヤーブラシの安全な代替品は何ですか？', answer: '剛性ステンレススクレーパー、連続コイルブラシ、316Lチェーンメイル、硬木パドルです。' }
      ],
      relatedTools: [
        { name: '製品リコール＆包装スキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: '屋外グリル＆BBQ安全チェッカー', url: prefixUrl('ja', 'outdoor-grill-bbq-safety-checker') },
        { name: 'チャーブロイラー PAH 放散モデラー', url: prefixUrl('ja', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'sonex-silver-horse-chef-brand-fda-lead-cookware-recall-guide',
      title: 'FDA 鉛溶出リコール総覧：Sonex・Silver Horse・Chef Brand・IKM（2025〜2026）',
      excerpt: 'FDA公表の輸入アルミ・真鍮鍋リコール詳細：Sonex、Silver Horse、Chef Brand 24cmミルクパン、IKM（UPC 7023672411878）と安全な代替材質。',
      date: DATE,
      readTime: '8分で読める',
      author: AUTHOR,
      intro: '2025年8月の安全警報以降、FDAは2026年にかけて特定の輸入アルミ・真鍮鍋に対する鉛溶出リコールを拡大しました。対象ブランドと品番を確認してください。',
      sections: [
        { title: '1. Sonex と Silver Horse の対象品', type: 'regulation', boxText: 'Sonex（パキスタン製・Alanwar/Balady Foods、2025年11月）および Silver Horse（Goyal Group Inc.）。', content: 'Sonexアルミ鍋、ならびにSilver HorseのAluminum Caldero 28・Degda 24/20・Mathar Kadai 26・ミルクパンが公表されています。' },
        { title: '2. Chef Brand 24cm と IKM カリフォルニア（UPC 7023672411878）', type: 'data', boxText: 'IKM（サンノゼ）は計118点4品番（9インチ片手鍋 UPC 7023672411878 含む）を自主回収。', content: 'Chef Brand 24cmミルクパン（Shata Traders）に加え、IKMのA-cook Kadai Size 5（43点）、Brass Tope（10点）、4qt Pital真鍮鍋（9点）、9インチ木柄アルミ片手鍋（56点、UPC 7023672411878）が対象です。' },
        { title: '3. 再生アルミ・真鍮合金から鉛が溶け出す理由', type: 'science', boxText: 'Hindalium/Indalium系合金や低品質真鍮は酸性・高温調理で鉛を溶出。', content: 'スクラップ由来の鉛不純物や切削用添加鉛が、トマト・タマリンド・レモン・塩・長時間煮沸により食品へ移行します。' },
        { title: '4. 健康リスク：安全な血中鉛濃度はゼロ', type: 'warning', boxText: '乳幼児・子ども・妊婦に不可逆的な神経発達影響のリスク。', content: '鉛は無味無臭で判別できません。FDAとCDCは安全な血中鉛レベルは存在しないと強調しています。' },
        { title: '5. FDA方針：寄付・再利用・修理の禁止', type: 'action', boxText: '直ちに使用中止し廃棄してください。譲渡・再販・錫引き直しは厳禁。', content: '他家庭への二次暴露を防ぐため、対象品は必ず廃棄処分し、不安がある場合は医療機関へ相談してください。' },
        { title: '6. 認証済み鉛フリー代替鍋', type: 'data', boxText: '304/316L多層ステンレス・シーズニング鋳鉄・鉛フリー認証ホーロー鋳鉄。', content: '酸性カレーやミルクの煮沸には、食品接触面が304/316L不働態鋼の多層鍋または認証済み鋳鉄製品を選びましょう。' }
      ],
      conclusion: 'Sonex・Silver Horse・Chef Brand・IKMの対象品は寄付せず廃棄し、認証304/316Lステンレスへ移行しましょう。',
      faqs: [
        { question: 'IKMの回収対象4品番は？', answer: 'A-cook Kadai Size 5（43点）、Brass Tope（10点）、4qt Pital真鍮鍋（9点）、9インチ木柄アルミ片手鍋 UPC 7023672411878（56点）です。' },
        { question: 'Silver HorseとSonexの対象は？', answer: 'Silver Horse Caldero 28・Degda 24/20・Mathar Kadai 26・ミルクパン、および2025年11月回収のSonexアルミ鍋です。' },
        { question: 'Chef Brandの該当品は？', answer: 'Chef Brand 24cmミルクパン（Shata Traders / Punjab Supermarket）です。' },
        { question: '不要になった対象鍋を寄付してもいいですか？', answer: '不可です。FDAは他者への暴露防止のため廃棄を指示しています。' },
        { question: '鉛フリーで安全な代替鍋はどれですか？', answer: '芯材封入の304/316L多層ステンレス鍋または鉛フリー認証ホーロー鋳鉄です。' }
      ],
      relatedTools: [
        { name: '製品リコール＆包装スキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: '有害溶出リスクスコアカード', url: prefixUrl('ja', 'toxic-leaching-scorecard') },
        { name: '調理器具ブランド透明性指数', url: prefixUrl('ja', 'cookware-brand-transparency-index') }
      ]
    }
  ]
};

const LANGS = ['en', 'es', 'pt', 'zh-cn', 'ja'];
for (const lang of LANGS) {
  const rel = lang === 'en' ? 'src/data/blog.json' : `src/data/blog.${lang}.json`;
  const full = path.join(ROOT, rel);
  const raw = fs.readFileSync(full, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const arr = JSON.parse(raw);
  const incoming = GUIDES[lang];
  let added = 0;
  for (const g of incoming) {
    if (!arr.some((x) => x.slug === g.slug)) {
      arr.push(g);
      added++;
    }
  }
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(full, eol === '\r\n' ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`✅ ${rel}: +${added} (total=${arr.length})`);
}
console.log('\n🎉 Wave 122 safety guides synced across all 5 languages.');
