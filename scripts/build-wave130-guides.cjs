#!/usr/bin/env node
/**
 * Wave 130 Safety Guides Builder (Idempotent)
 * Adds 3 authoritative, fact-checked guides across all 5 languages (194 -> 197 / 985 localized articles):
 *   1. commercial-rotisserie-creosote-nfpa-96-safety-guide
 *   2. nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide
 *   3. gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATE = '2026-12-25';
const AUTHOR = 'IsItKitchenSafe';

function prefixUrl(lang, slug) {
  return lang === 'en' ? `/tools/${slug}/` : `/${lang}/tools/${slug}/`;
}

const GUIDES = {
  en: [
    {
      slug: 'commercial-rotisserie-creosote-nfpa-96-safety-guide',
      title: 'Commercial Rotisserie Creosote Safety: NFPA 96 (2024), EU 2023/915 PAHs & OSHA Limits',
      excerpt: 'Complete fire-engineering and toxicology guide to commercial gas rotisserie ovens: NFPA 96 (2024 Table 12.4) schedules, 0.078 in (2,000 µm) duct cleaning trigger, poultry lipid autoignition, EU 2023/915 PAH ceilings, and OSHA/NIOSH/ACGIH exposure limits.',
      date: DATE,
      readTime: '9 min read',
      author: AUTHOR,
      intro: 'Supermarket deli and commissary rotisseries roast 32 to 64 broiler chickens per batch, rendering 8 to 20 liters of poultry fat and hundreds of grams of aerosolized lipids per hour. Without high-velocity Type I capture hoods, intact ceramic burners, and active drain troughs, sub-micron fat vapors condense into flammable duct creosote while cracked emitters drive flare-ups, Benzo[a]pyrene deposition, and Class K pool fire hazards.',
      sections: [
        {
          title: '1. Poultry Lipid Autoignition & Ceramic Infrared Tile Failure',
          type: 'science',
          boxText: 'Poultry fat flashes near 315°C–330°C and autoignites at 360°C–390°C; cracked cordierite tiles produce >980°C gas-blowby hotspots.',
          content: 'Intact cordierite infrared emitters operate uniformly at 800°C–920°C (2.5–3.5 µm), vaporizing micro-spatters cleanly. When thermal cycling cracks a ceramic tile or carbon glaze clogs burner pores, unburned gas-air mixtures blow through fissures, generating localized >980°C torch flames that ignite dripping chicken fat and launch sustained yellow plumes toward the exhaust collar.'
        },
        {
          title: '2. Thermophoretic Creosote Condensation in Exhaust Ducts',
          type: 'science',
          boxText: 'Exhaust velocities below 1,500 FPM allow grease vapors to cool below ~140°C, polymerizing flammable tar-like creosote along horizontal duct inverts.',
          content: 'Mechanical UL 1046 baffle filters trap heavy droplets via inertial impaction, but sub-micron lipid aerosols escape into the ductwork. Long uninsulated horizontal runs or undersized blowers drop exhaust gas temperatures below the ~140°C fatty acid dew point. Thermophoresis drives particles onto cool steel walls where oxidative polymerization forms thick, highly combustible creosote.'
        },
        {
          title: '3. NFPA 96 (2024) Table 12.4 Schedules & 2,000 µm Cleaning Trigger',
          type: 'regulation',
          boxText: 'Duct trigger: 0.078 in (2.0 mm / 2,000 µm); fan housing trigger: 0.125 in (3,175 µm); post-cleaning bare-metal limit: 0.002 in (50 µm).',
          content: 'Under NFPA 96 (2024 Edition) Table 12.4 (older editions Table 11.4), exhaust systems must be inspected monthly (solid fuel), quarterly (high-volume), semiannually (moderate-volume), or annually (low-volume). Regardless of calendar schedule, certified technicians must clean the system down to bare metal (≤0.002 in / 50 µm residual) whenever measured duct grease hits 0.078 in (2.0 mm / 2,000 µm) or fan housing grease hits 0.125 in (3,175 µm). Companion FDA Food Code provisions require adequate hood capacity (§ 4-301.14), drip prevention (§ 4-204.11), and cleanable filters (§ 4-202.18).'
        },
        {
          title: '4. PAH Food Limits Under Commission Regulation (EU) 2023/915',
          type: 'regulation',
          boxText: 'EU 2023/915 (replaced EU 835/2011): standard smoked meat max 2.0 µg/kg BaP & 12.0 µg/kg PAH4 (traditional derogation: 5.0 / 30.0 µg/kg).',
          content: 'Pyrolysis of dripping fat above 500°C synthesizes polycyclic aromatic hydrocarbons (PAHs) via radical recombination. Commission Regulation (EU) 2023/915 repealed and replaced EU 835/2011, enforcing maximum levels in standard smoked meats of 2.0 µg/kg Benzo[a]pyrene (BaP) and 12.0 µg/kg PAH4 (sum of BaP, benz[a]anthracene, benzo[b]fluoranthene, and chrysene). Higher limits of 5.0 µg/kg BaP and 30.0 µg/kg PAH4 apply only under specific Member State traditional-smoking derogations.'
        },
        {
          title: '5. OSHA, NIOSH & ACGIH Worker Exposure Limits (CTPV & Acrolein)',
          type: 'data',
          boxText: 'CTPV: OSHA 0.2 mg/m³, NIOSH 0.1 mg/m³, ACGIH 0.2 mg/m³ (A1). Acrolein: OSHA 0.1 ppm, NIOSH 0.1 ppm (STEL 0.3), ACGIH 0.1 ppm C.',
          content: 'Under-ventilated deli lines expose staff to polycyclic fumes and irritating aldehydes. For Coal Tar Pitch Volatiles (CAS 65996-93-2), OSHA enforces an 8-hr TWA PEL of 0.2 mg/m³ (benzene-soluble, 29 CFR 1910.1000 Table Z-1 / 1910.1002), NIOSH sets a 10-hr REL of 0.1 mg/m³ (cyclohexane-extractable), and ACGIH sets 0.2 mg/m³ (A1 confirmed human carcinogen). For Acrolein (CAS 107-02-8), OSHA PEL is 0.1 ppm (0.25 mg/m³), NIOSH REL is 0.1 ppm (STEL 0.3 ppm), and ACGIH TLV is a 0.1 ppm ceiling (Skin).'
        },
        {
          title: '6. Daily Drain Flushing & UL 300 Fire Readiness Protocol',
          type: 'action',
          boxText: 'Flush grease troughs daily, inspect drains for bones/skin debris, maintain ≥1,500 FPM duct velocity, and verify UL 300 wet chemical suppression.',
          content: 'Prevent Class K pool fires and duct flashovers with four controls: (1) drain and flush sloped grease basins or water-bath troughs after every shift so debris cannot pool 10–20 L of 180°C fat; (2) seat UL 1046 baffle filters tightly with zero bypass gaps; (3) swap cracked ceramic emitters before lighting the next batch; and (4) maintain active UL 300 wet chemical suppression (e.g., Ansul R-102) paired with certified hydro-jet duct degreasing.'
        }
      ],
      conclusion: 'Commercial rotisserie fire safety depends on active grease drainage, intact infrared emitters, ≥1,500 FPM Type I capture, and strict adherence to NFPA 96 (2024 Table 12.4) cleaning triggers. Run our interactive Commercial Rotisserie Creosote Modeler to check your flare-up probability, monthly deposition rate, and compliance margin.',
      faqs: [
        { question: 'What grease depth triggers mandatory duct cleaning under NFPA 96 (2024)?', answer: 'Exhaust ducts must be cleaned down to bare metal (≤0.002 in / 50 µm residual) whenever measured grease reaches 0.078 in (2.0 mm / 2,000 µm). Exhaust fan housings trigger at 0.125 in (3,175 µm).' },
        { question: 'Did EU Regulation 2023/915 replace EU 835/2011 for PAH limits?', answer: 'Yes. Commission Regulation (EU) 2023/915 sets standard smoked-meat ceilings of 2.0 µg/kg BaP and 12.0 µg/kg PAH4, with 5.0 / 30.0 µg/kg reserved strictly for eligible traditional-smoking derogations.' },
        { question: 'What is the minimum recommended duct transport velocity for grease exhaust?', answer: 'Commercial grease exhaust systems target at least 1,500 FPM (feet per minute) to keep volatilized lipids above their condensation dew point until discharged.' },
        { question: 'At what temperature does poultry fat autoignite?', answer: 'Rendered poultry fat flashes near 315°C–330°C and autoignites between 360°C and 390°C (680°F–734°F).' },
        { question: 'Which FDA Food Code sections govern commercial kitchen ventilation?', answer: 'FDA Food Code 2022 § 4-301.14 covers hood adequacy, § 4-204.11 requires drip prevention onto food and utensils, and § 4-202.18 requires removable/cleanable grease filters.' }
      ],
      relatedTools: [
        { name: 'Rotisserie Creosote Modeler', url: prefixUrl('en', 'commercial-rotisserie-creosote-modeler') },
        { name: 'Conveyor Broiler Catalytic Modeler', url: prefixUrl('en', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'Charbroiler PAH Emission Modeler', url: prefixUrl('en', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide',
      title: 'Nutribullet 600 & 900 Blender Recall (CPSC #27-122): ~31.5M Units & Cup Rim Remedy',
      excerpt: 'Official CPSC Recall #27-122 lookup (Dec 10, 2026) covering ~31.5 million U.S. Nutribullet 600W and 900W personal blenders: damaged cup rim over-pressurization, 330+ reported injuries, and free replacement cup photo-upload remedy.',
      date: DATE,
      readTime: '6 min read',
      author: AUTHOR,
      intro: 'On December 10, 2026, Capital Brands Distribution, LLC and the U.S. Consumer Product Safety Commission (CPSC) announced Recall #27-122 covering approximately 31.5 million Nutribullet 600 and 900 Series personal blenders in the United States (plus roughly 782,914 units in Canada). Damaged cup rims can allow over-pressurization and forcible blade-cup separation during blending.',
      sections: [
        {
          title: '1. Official Recall #27-122 Scope & How to Identify Your Unit',
          type: 'regulation',
          boxText: 'Issued Dec 10, 2026 · ~31.5M U.S. units (+782,914 Canada) · Sold Mar 2012–Nov 2026 at Walmart, Target, Home Depot, Best Buy & Amazon.',
          content: 'The recall covers Nutribullet 600-watt and 900-watt personal blenders across multiple colors. Look for "Nutribullet" printed on the front of the power base and "600W" or "900W" embossed on the underside.'
        },
        {
          title: '2. Over-Pressurization Mechanism & Injury Counts',
          type: 'warning',
          boxText: '1,350+ incident reports since 2012, including 330+ injuries (lacerations and 1st/2nd-degree burns).',
          content: 'When a blending cup rim develops visible dents, chips, cracks, or notches, the threaded seal loses structural integrity. Friction heat and trapped vapor rapidly build internal pressure, which can forcibly separate the cup from the blade assembly and eject liquids or sharp fragments. Capital Brands received over 1,350 incident reports and more than 330 injury reports involving cuts and first- or second-degree burns.'
        },
        {
          title: '3. Immediate Rim Inspection Checklist',
          type: 'action',
          boxText: 'Inspect every blending cup rim under bright light for indentations, chips, cracks, or notches before using again.',
          content: 'Stop using any cup showing rim damage immediately. Do not discard the damaged cup until your recall registration and photo upload have been approved by Capital Brands.'
        },
        {
          title: '4. Free Replacement Cup & Photo-Upload Remedy',
          type: 'regulation',
          boxText: 'Upload a photo of the damaged rim at Nutribullet.com (product recalls) for a free replacement cup, updated instructions & warning sticker.',
          content: 'Affected owners with rim damage can register online at Nutribullet.com (recalls section), contact Capital Brands toll-free at 866-204-6110 (Mon–Fri, 8 a.m.–5 p.m. ET), or email CapitalBrands5077@sedgwick.com. Approved claims receive a free replacement cup plus updated safety instructions and a warning sticker.'
        },
        {
          title: '5. One-Minute Blend Rule & Prohibited Liquids',
          type: 'science',
          boxText: 'Never blend longer than 1 minute per cycle; never blend hot, warm, or carbonated ingredients in sealed bullet cups.',
          content: 'Even undamaged personal blender cups are sealed pressure vessels with no steam vent. Blending hot soup, boiling tea, or carbonated beverages rapidly expands vapor and CO2 gas inside the jar, multiplying ejection force—always vent or use an open-lid pitcher blender for hot foods.'
        },
        {
          title: '6. Safe Care Habits to Prevent Cup Rim Fatigue',
          type: 'action',
          boxText: 'Hand-wash rims gently, avoid dishwasher high-heat dry cycles, and never force misaligned blade collars.',
          content: 'Keep replacement cups intact by checking thread alignment before locking, avoiding dropping cups on tile floors, and keeping blade gaskets clean and pliable. Inspect rims quarterly so hairline notches are caught early.'
        }
      ],
      conclusion: 'With roughly 31.5 million U.S. units covered by CPSC Recall #27-122, every Nutribullet 600W/900W owner should inspect all cup rims immediately, stop blending hot or carbonated ingredients, and claim a free replacement cup if any rim damage is visible.',
      faqs: [
        { question: 'What is the official CPSC recall number for the December 2026 Nutribullet recall?', answer: 'It is CPSC Recall #27-122, announced December 10, 2026 by Capital Brands Distribution, LLC.' },
        { question: 'Which Nutribullet models are covered?', answer: 'Nutribullet 600-watt and 900-watt personal blenders sold from March 2012 through November 2026 (~31.5 million U.S. units and ~782,914 Canadian units).' },
        { question: 'Should I throw away a damaged cup right now?', answer: 'No—stop using it immediately, photograph the rim damage, and wait until your recall submission is approved before discarding it.' },
        { question: 'How do I contact Capital Brands for the free replacement cup?', answer: 'Visit Nutribullet.com (product recalls section), call 866-204-6110 (Mon–Fri, 8 a.m.–5 p.m. ET), or email CapitalBrands5077@sedgwick.com.' },
        { question: 'Can I blend warm soup or fizzy drinks in a Nutribullet cup?', answer: 'No. Updated instructions explicitly prohibit hot or carbonated ingredients and limit blending cycles to 1 minute.' }
      ],
      relatedTools: [
        { name: 'Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Blender Blade & Cavitation Modeler', url: prefixUrl('en', 'blender-blade-cavitation-safety-modeler') },
        { name: 'Kitchen Hazard Emergency Triage', url: prefixUrl('en', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide',
      title: 'Gourmia 9-Slice Air Fryer Oven Recall (CPSC #27-069): Model GTF7530 Door Burn Remedy',
      excerpt: 'Official CPSC Recall #27-069 lookup (Nov 2026) for ~176,000 Gourmia Stainless Steel Digital 9-Slice Air Fryer Ovens (Model GTF7530, UPC 810002862779) sold at Target: French door snap-shut burn hazard, 40 injuries & free repair kit.',
      date: DATE,
      readTime: '5 min read',
      author: AUTHOR,
      intro: 'In November 2026, the U.S. Consumer Product Safety Commission (CPSC) announced Recall #27-069 covering approximately 176,000 (175,951) Gourmia Stainless Steel Digital 9-Slice Air Fryer Ovens sold exclusively at Target stores and Target.com. The spring-loaded glass French doors can unexpectedly snap shut when bumped, causing dozens of hand and wrist burns.',
      sections: [
        {
          title: '1. Official Recall #27-069 Identification & UPC',
          type: 'regulation',
          boxText: 'Model: GTF7530 · UPC: 810002862779 · ~176,000 units sold at Target / Target.com (Oct 2021–June 2026, ~$150).',
          content: 'Check the rating label on the back or bottom of your Gourmia Stainless Steel Digital 9-Slice Air Fryer Oven for Model GTF7530 and UPC 810002862779. Only units matching this model sold at Target are covered under Recall #27-069.'
        },
        {
          title: '2. Why Spring-Loaded French Doors Cause Burns',
          type: 'warning',
          boxText: '57 incident reports of doors closing unexpectedly, resulting in 40 burn injuries to hands and wrists.',
          content: 'While retrieving trays or flipping food at 200°C (400°F), slight elbow or utensil contact can trip the spring-loaded glass French doors past their detent angle, snapping hot glass edges shut across the user’s forearms, hands, or wrists.'
        },
        {
          title: '3. Immediate Stop-Use Guidance',
          type: 'action',
          boxText: 'Stop using Model GTF7530 immediately until the manufacturer doorstop repair kit is installed.',
          content: 'Unplug the oven, allow it to cool completely, and avoid opening the French doors near bare skin or children while awaiting the repair kit.'
        },
        {
          title: '4. How to Order the Free Gourmia Doorstop Repair Kit',
          type: 'regulation',
          boxText: 'Free mail-in repair kit with added doorstop + instructions via gourmia.com/recall.asp or 888-834-0092.',
          content: 'Contact Gourmia toll-free at 888-834-0092 (Monday–Friday, 9 a.m.–5 p.m. ET) or visit www.gourmia.com/recall.asp (or click "Recall Information" at Gourmia.com) to request the free mail-in doorstop repair kit and installation guide.'
        },
        {
          title: '5. How This Differs from the Kalorik MAXX Oct 2026 Warning',
          type: 'data',
          boxText: 'Unlike Kalorik MAXX (no recall—disposal advised), Gourmia GTF7530 has an active free CPSC repair kit.',
          content: 'Consumers should note a key distinction from October 2026’s separate CPSC safety warning on Kalorik MAXX and MAXX Advance French-door air fryer ovens (where original importers ceased operations and CPSC advised disposal). Gourmia GTF7530 owners have an active, free manufacturer-backed repair kit.'
        },
        {
          title: '6. Burn-Prevention Habits for Countertop Convection Ovens',
          type: 'action',
          boxText: 'Use insulated oven mitts past the wrist, pull racks halfway onto flat heat-safe pads, and verify positive door-open detents.',
          content: 'Even after installing the doorstop kit, treat dual-door countertop ovens like high-heat broilers: extend forearm protection past the wrist, stabilize racks with a silicone mat, and verify doors stay firmly latched open before reaching inside.'
        }
      ],
      conclusion: 'If you bought a Gourmia 9-Slice Digital Air Fryer Oven at Target between October 2021 and June 2026, check for Model GTF7530 (UPC 810002862779) and stop use until Gourmia’s free doorstop repair kit is installed.',
      faqs: [
        { question: 'What is the CPSC recall number for the Gourmia 9-Slice Air Fryer Oven?', answer: 'It is CPSC Recall #27-069, announced in November 2026 for about 176,000 units sold exclusively at Target.' },
        { question: 'What model number and UPC are affected?', answer: 'Model GTF7530 with UPC 810002862779, sold between October 2021 and June 2026 for about $150.' },
        { question: 'How many injuries were reported?', answer: 'Gourmia received 57 reports of doors unexpectedly closing, resulting in 40 hand or wrist burn injuries.' },
        { question: 'How do I get the free repair kit?', answer: 'Visit www.gourmia.com/recall.asp or call Gourmia toll-free at 888-834-0092 (Mon–Fri, 9 a.m.–5 p.m. ET).' },
        { question: 'Should I throw away my Gourmia GTF7530?', answer: 'No—stop using it temporarily and install Gourmia’s free mail-in doorstop repair kit.' }
      ],
      relatedTools: [
        { name: 'Product Recalls Scanner', url: prefixUrl('en', 'product-recalls-scanner') },
        { name: 'Air Fryer & Oven Converter', url: prefixUrl('en', 'air-fryer-oven-converter') },
        { name: 'Kitchen Fire Emergency Guide', url: prefixUrl('en', 'kitchen-fire-emergency-guide') }
      ]
    }
  ],
  es: [
    {
      slug: 'commercial-rotisserie-creosote-nfpa-96-safety-guide',
      title: 'Seguridad de Creosota en Asadores Comerciales: NFPA 96 (2024), UE 2023/915 y OSHA',
      excerpt: 'Guía de ingeniería contra incendios y toxicología para asadores de pollos comerciales: Tabla 12.4 de NFPA 96 (2024), umbral 0,078 pulg (2.000 µm), autoignición de grasa avícola, HAP UE 2023/915 y límites OSHA/NIOSH/ACGIH.',
      date: DATE,
      readTime: '9 min de lectura',
      author: AUTHOR,
      intro: 'Los asadores comerciales de supermercados asan entre 32 y 64 pollos por lote, liberando 8 a 20 litros de grasa avícola y cientos de gramos de aerosoles por hora. Sin campanas Tipo I de alta velocidad, quemadores cerámicos íntegros y drenajes despejados, los vapores se condensan en creosota inflamable y elevan el riesgo de incendios Clase K y benzo[a]pireno.',
      sections: [
        { title: '1. Autoignición de Grasa Avícola y Falla Cerámica', type: 'science', boxText: 'Inflamación ~315°C–330°C; autoignición 360°C–390°C; placas agrietadas generan puntos >980°C.', content: 'Los emisores de cordierita sanos operan a 800°C–920°C (2,5–3,5 µm) y vaporizan microgotas. Las grietas permiten fuga de mezcla gas-aire y producen llamas amarillas intensas capaces de incendiar la grasa.' },
        { title: '2. Condensación Termoforética de Creosota en Conductos', type: 'science', boxText: 'Por debajo de 1.500 FPM el vapor se enfría bajo ~140°C y forma creosota combustible.', content: 'Los aerosoles submicrónicos atraviesan filtros UL 1046 y se enfrían en tramos horizontales largos. La termoforesis deposita lípidos oxidados en las paredes metálicas formando alquitrán altamente inflamable.' },
        { title: '3. Tabla 12.4 de NFPA 96 (2024) y Umbral de 2.000 µm', type: 'regulation', boxText: 'Conductos: 0,078 pulg (2,0 mm / 2.000 µm); extractores: 0,125 pulg (3.175 µm); residual: ≤0,002 pulg (50 µm).', content: 'NFPA 96 (2024) Tabla 12.4 exige inspección mensual (sólidos), trimestral (alto volumen), semestral (moderado) o anual (bajo). Debe limpiarse hasta el metal desnudo al alcanzar 2.000 µm en conductos o 3.175 µm en ventiladores. FDA Food Code exige campana adecuada (§ 4-301.14), prevención de goteo (§ 4-204.11) y filtros lavables (§ 4-202.18).' },
        { title: '4. Límites de HAP bajo Reglamento (UE) 2023/915', type: 'regulation', boxText: 'UE 2023/915 (derogó UE 835/2011): 2,0 µg/kg BaP y 12,0 µg/kg PAH4 (exención tradicional: 5,0 / 30,0 µg/kg).', content: 'La pirólisis de grasa a >500°C forma HAP. El Reglamento (UE) 2023/915 limita carnes ahumadas estándar a 2,0 µg/kg BaP y 12,0 µg/kg PAH4; los techos de 5,0 / 30,0 µg/kg aplican solo a ahumado tradicional exento.' },
        { title: '5. Límites Laborales OSHA, NIOSH y ACGIH', type: 'data', boxText: 'CTPV: OSHA 0,2 mg/m³, NIOSH 0,1 mg/m³, ACGIH 0,2 mg/m³ (A1). Acroleína: 0,1 ppm (NIOSH STEL 0,3 ppm).', content: 'En cocinas mal ventiladas, OSHA limita volátiles de brea de hulla (CTPV) a 0,2 mg/m³ (fracción benceno), NIOSH a 0,1 mg/m³ y ACGIH a 0,2 mg/m³ (A1). Acroleína: OSHA 0,1 ppm TWA, NIOSH 0,1 ppm (STEL 0,3 ppm) y ACGIH techo 0,1 ppm (Piel).' },
        { title: '6. Protocolo Diario de Drenaje y Supresión UL 300', type: 'action', boxText: 'Purgar bandejas diario, mantener ≥1.500 FPM y verificar supresión húmeda UL 300.', content: 'Evite incendios Clase K vaciando sumideros cada turno, sellando filtros UL 1046 sin holguras, reemplazando cerámicas fisuradas y manteniendo activo un sistema UL 300 (Ansul R-102).' }
      ],
      conclusion: 'Use nuestro Simulador de Asadores y Creosota para comprobar su margen de autoignición, tasa de deposición mensual y cumplimiento NFPA 96 (2024).',
      faqs: [
        { question: '¿Qué espesor obliga a limpiar conductos según NFPA 96 (2024)?', answer: '0,078 pulg (2,0 mm / 2.000 µm) en conductos o 0,125 pulg (3.175 µm) en extractores, limpiando hasta ≤50 µm residual.' },
        { question: '¿Sustituyó UE 2023/915 al UE 835/2011?', answer: 'Sí. Fija 2,0 µg/kg BaP y 12,0 µg/kg PAH4 estándar; 5,0 / 30,0 µg/kg solo en exenciones tradicionales.' },
        { question: '¿Cuál es la velocidad mínima recomendada en conductos?', answer: 'Al menos 1.500 FPM para evitar que los vapores se condensen en las paredes.' },
        { question: '¿A qué temperatura se autoinflama la grasa de pollo?', answer: 'Entre 360°C y 390°C (punto de inflamación ~315°C–330°C).' },
        { question: '¿Qué artículos del FDA Food Code aplican a campanas?', answer: '§ 4-301.14 (capacidad adecuada), § 4-204.11 (sin goteo sobre alimentos) y § 4-202.18 (filtros limpiables).' }
      ],
      relatedTools: [
        { name: 'Simulador de Asadores y Creosota', url: prefixUrl('es', 'commercial-rotisserie-creosote-modeler') },
        { name: 'Simulador Catalítico de Asador Continuo', url: prefixUrl('es', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'Simulador de HAP en Parrilla', url: prefixUrl('es', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide',
      title: 'Retiro Nutribullet 600 y 900 (CPSC #27-122): ~31,5M Unidades y Reemplazo Gratuito',
      excerpt: 'Retiro oficial CPSC #27-122 (10 dic 2026) para ~31,5M licuadoras Nutribullet 600W y 900W en EE. UU.: sobrepresión por borde dañado, 330+ lesiones y reemplazo gratuito.',
      date: DATE,
      readTime: '6 min de lectura',
      author: AUTHOR,
      intro: 'El 10 de diciembre de 2026, Capital Brands y la CPSC anunciaron el retiro #27-122 para aproximadamente 31,5 millones de licuadoras personales Nutribullet series 600 y 900 en EE. UU. (más ~782.914 en Canadá) por riesgo de sobrepresión si el borde del vaso presenta daños.',
      sections: [
        { title: '1. Alcance Oficial del Retiro #27-122', type: 'regulation', boxText: '10 dic 2026 · ~31,5M EE. UU. (+782.914 Canadá) · Vendidas mar 2012–nov 2026.', content: 'Incluye licuadoras Nutribullet 600W y 900W con el logotipo frontal y la potencia grabada en la base inferior, vendidas en Walmart, Target, Home Depot, Best Buy y Amazon.' },
        { title: '2. Riesgo de Sobrepresión e Incidentes', type: 'warning', boxText: '1.350+ reportes desde 2012 y 330+ lesiones (cortes y quemaduras de 1.º y 2.º grado).', content: 'Abolladuras, muescas o grietas en el borde impiden un sello seguro; la presión puede separar violentamente vaso y cuchillas.' },
        { title: '3. Inspección Inmediata del Borde', type: 'action', boxText: 'Revise todos los vasos bajo luz brillante antes de usarlos.', content: 'Suspenda el uso de cualquier vaso con daño visible y no lo deseche hasta que aprueben su fotografía en el portal.' },
        { title: '4. Reemplazo Gratuito con Fotografía', type: 'regulation', boxText: 'Suba foto en Nutribullet.com, llame al 866-204-6110 o escriba a CapitalBrands5077@sedgwick.com.', content: 'Los clientes aprobados reciben un vaso de reemplazo gratuito, instrucciones actualizadas y etiqueta de advertencia.' },
        { title: '5. Regla de 1 Minuto y Líquidos Prohibidos', type: 'science', boxText: 'Nunca licúe líquidos calientes ni carbonatados; máximo 1 minuto por ciclo.', content: 'Un vaso sellado acumula vapor y CO2 rápidamente; use siempre licuadora con ventilación para sopas calientes.' },
        { title: '6. Cuidado Preventivo de Rosca y Vasos', type: 'action', boxText: 'Lave a mano, evite secado intenso en lavavajillas y alinee bien las cuchillas.', content: 'Inspeccione los bordes periódicamente para detectar muescas tempranas.' }
      ],
      conclusion: 'Revise sus vasos Nutribullet 600W/900W hoy mismo y solicite el reemplazo gratuito bajo CPSC #27-122 si detecta cualquier daño en el borde.',
      faqs: [
        { question: '¿Cuál es el número oficial del retiro Nutribullet 2026?', answer: 'CPSC Recall #27-122, anunciado el 10 de diciembre de 2026.' },
        { question: '¿Qué modelos están cubiertos?', answer: 'Nutribullet 600W y 900W vendidas entre marzo 2012 y noviembre 2026 (~31,5M en EE. UU.).' },
        { question: '¿Debo tirar el vaso dañado de inmediato?', answer: 'No. Deje de usarlo, tome una foto y espere la aprobación antes de desecharlo.' },
        { question: '¿Dónde gestiono el vaso gratuito?', answer: 'En Nutribullet.com (retiros), 866-204-6110 o CapitalBrands5077@sedgwick.com.' },
        { question: '¿Se pueden licuar líquidos calientes?', answer: 'No. Nunca licúe ingredientes calientes o carbonatados y respete el límite de 1 minuto.' }
      ],
      relatedTools: [
        { name: 'Escáner de Retiros de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Simulador de Cavitación de Licuadora', url: prefixUrl('es', 'blender-blade-cavitation-safety-modeler') },
        { name: 'Triaje de Emergencia en Cocina', url: prefixUrl('es', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide',
      title: 'Retiro Horno Air Fryer Gourmia 9 Rebanadas (CPSC #27-069): Modelo GTF7530',
      excerpt: 'Retiro oficial CPSC #27-069 (nov 2026) para ~176.000 hornos Gourmia GTF7530 (UPC 810002862779) vendidos en Target: riesgo de quemaduras por puertas francesas y kit gratuito.',
      date: DATE,
      readTime: '5 min de lectura',
      author: AUTHOR,
      intro: 'En noviembre de 2026, la CPSC anunció el retiro #27-069 para ~176.000 (175.951) hornos Gourmia Stainless Steel Digital 9-Slice Air Fryer Oven vendidos exclusivamente en Target. Sus puertas francesas con resorte pueden cerrarse de golpe y causar quemaduras.',
      sections: [
        { title: '1. Identificación Oficial del Modelo GTF7530', type: 'regulation', boxText: 'Modelo GTF7530 · UPC 810002862779 · Target / Target.com (oct 2021–jun 2026, ~$150).', content: 'Verifique la etiqueta trasera o inferior del horno para confirmar el modelo GTF7530 y el código UPC 810002862779.' },
        { title: '2. Peligro de Quemaduras e Incidentes', type: 'warning', boxText: '57 reportes de cierre inesperado y 40 quemaduras en manos o muñecas.', content: 'Un leve roce al sacar bandejas calientes puede disparar los resortes y cerrar el vidrio caliente sobre el brazo.' },
        { title: '3. Suspensión Inmediata de Uso', type: 'action', boxText: 'Desenchufe el equipo hasta instalar el tope de puerta gratuito.', content: 'No opere el horno sin el kit oficial de reparación.' },
        { title: '4. Kit Gratuito de Reparación Gourmia', type: 'regulation', boxText: 'Solicítelo en gourmia.com/recall.asp o al 888-834-0092 (lun–vie, 9–17 ET).', content: 'Gourmia envía sin costo un kit por correo con tope de puerta adicional e instrucciones.' },
        { title: '5. Diferencia frente a Kalorik MAXX (oct 2026)', type: 'data', boxText: 'Kalorik MAXX recibió advertencia de desecho; Gourmia ofrece kit gratuito activo.', content: 'A diferencia del aviso sobre Kalorik MAXX sin importador activo, Gourmia sí provee solución gratuita respaldada.' },
        { title: '6. Hábitos Seguros con Hornos de Puerta Doble', type: 'action', boxText: 'Use guantes largos y confirme que la puerta quede fija abierta.', content: 'Extraiga las rejillas con precaución sobre superficies resistentes al calor.' }
      ],
      conclusion: 'Si compró el horno Gourmia GTF7530 en Target, detenga su uso y solicite el kit gratuito de tope de puerta bajo CPSC #27-069.',
      faqs: [
        { question: '¿Cuál es el número de retiro CPSC de Gourmia?', answer: 'CPSC Recall #27-069 (noviembre de 2026), ~176.000 unidades en Target.' },
        { question: '¿Qué modelo y UPC aplican?', answer: 'Modelo GTF7530, UPC 810002862779 (oct 2021–jun 2026).' },
        { question: '¿Cuántas lesiones se reportaron?', answer: '57 reportes y 40 quemaduras en manos o muñecas.' },
        { question: '¿Cómo pido el kit gratuito?', answer: 'En www.gourmia.com/recall.asp o llamando al 888-834-0092.' },
        { question: '¿Debo desechar el horno?', answer: 'No; instale el kit gratuito de reparación de tope de puerta.' }
      ],
      relatedTools: [
        { name: 'Escáner de Retiros de Productos', url: prefixUrl('es', 'product-recalls-scanner') },
        { name: 'Conversor Air Fryer y Horno', url: prefixUrl('es', 'air-fryer-oven-converter') },
        { name: 'Guía de Emergencia por Incendio', url: prefixUrl('es', 'kitchen-fire-emergency-guide') }
      ]
    }
  ],
  pt: [
    {
      slug: 'commercial-rotisserie-creosote-nfpa-96-safety-guide',
      title: 'Segurança de Creosoto em Frangueiras Comerciais: NFPA 96 (2024), UE 2023/915 e OSHA',
      excerpt: 'Guia técnico de prevenção de incêndios e toxicologia para frangueiras comerciais: Tabela 12.4 da NFPA 96 (2024), gatilho 0,078 pol (2.000 µm), UE 2023/915 e limites OSHA/NIOSH/ACGIH.',
      date: DATE,
      readTime: '9 min de leitura',
      author: AUTHOR,
      intro: 'Frangueiras comerciais assam de 32 a 64 frangos por lote, liberando 8 a 20 litros de gordura e centenas de gramas de aerossóis por hora. Sem coifas Tipo I de alta velocidade, queimadores cerâmicos íntegros e drenos desobstruídos, vapores condensam em creosoto inflamável e elevam riscos de incêndio Classe K e HAP.',
      sections: [
        { title: '1. Autoignição da Gordura e Falha em Placas Cerâmicas', type: 'science', boxText: 'Fulgor ~315°C–330°C; autoignição 360°C–390°C; trincas geram >980°C.', content: 'Emissores de cordierita íntegros (800°C–920°C) vaporizam microgotas. Rachaduras permitem escape de gás e criam chamas amarelas contínuas.' },
        { title: '2. Condensação Termoforética de Creosoto nos Dutos', type: 'science', boxText: 'Abaixo de 1.500 FPM os vapores resfriam abaixo de ~140°C e formam creosoto combustível.', content: 'Aerossóis submicrométricos passam pelos filtros UL 1046 e condensam em dutos horizontais frios, polimerizando em crostas inflamáveis.' },
        { title: '3. Tabela 12.4 da NFPA 96 (2024) e Gatilho de 2.000 µm', type: 'regulation', boxText: 'Dutos: 0,078 pol (2,0 mm / 2.000 µm); ventiladores: 0,125 pol (3.175 µm); pós-limpeza: ≤50 µm.', content: 'A NFPA 96 (2024) Tabela 12.4 exige inspeção mensal (sólidos), trimestral (alto volume), semestral (moderado) ou anual (baixo), com limpeza até o metal nu ao atingir 2.000 µm. O FDA Food Code exige adequação (§ 4-301.14), prevenção de gotejamento (§ 4-204.11) e filtros removíveis (§ 4-202.18).' },
        { title: '4. Limites de HAP sob Regulamento (UE) 2023/915', type: 'regulation', boxText: 'UE 2023/915 (substituiu UE 835/2011): 2,0 µg/kg BaP e 12,0 µg/kg PAH4 (exceção tradicional: 5,0 / 30,0 µg/kg).', content: 'A pirólise acima de 500°C gera HAP. O Regulamento (UE) 2023/915 define limites padrão de 2,0 µg/kg BaP e 12,0 µg/kg PAH4; 5,0 / 30,0 µg/kg valem apenas para derrogações tradicionais.' },
        { title: '5. Limites Ocupacionais OSHA, NIOSH e ACGIH', type: 'data', boxText: 'CTPV: OSHA 0,2 mg/m³, NIOSH 0,1 mg/m³, ACGIH 0,2 mg/m³ (A1). Acroleína: 0,1 ppm (NIOSH STEL 0,3 ppm).', content: 'Para CTPV: OSHA PEL 0,2 mg/m³ (benzeno), NIOSH REL 0,1 mg/m³ (ciclohexano) e ACGIH 0,2 mg/m³ (A1). Acroleína: OSHA 0,1 ppm TWA, NIOSH 0,1 ppm (STEL 0,3 ppm) e ACGIH teto 0,1 ppm (Pele).' },
        { title: '6. Drenagem Diária e Supressão UL 300', type: 'action', boxText: 'Lavar calhas todo turno, manter ≥1.500 FPM e verificar supressão UL 300.', content: 'Evite incêndios Classe K desobstruindo drenos diariamente, vedando filtros UL 1046, trocando cerâmicas trincadas e mantendo sistema UL 300 ativo.' }
      ],
      conclusion: 'Use nosso Simulador de Frangueiras e Creosoto para monitorar risco de labaredas, taxa mensal de deposição e conformidade NFPA 96 (2024).',
      faqs: [
        { question: 'Qual espessura exige limpeza obrigatória na NFPA 96 (2024)?', answer: '0,078 pol (2,0 mm / 2.000 µm) nos dutos ou 0,125 pol (3.175 µm) nos ventiladores, limpando até ≤50 µm.' },
        { question: 'O Regulamento UE 2023/915 substituiu o UE 835/2011?', answer: 'Sim: 2,0 µg/kg BaP e 12,0 µg/kg PAH4 padrão; 5,0 / 30,0 µg/kg somente em derrogações tradicionais.' },
        { question: 'Qual é a velocidade mínima nos dutos de exaustão?', answer: 'Pelo menos 1.500 FPM para manter os vapores acima do ponto de orvalho.' },
        { question: 'Qual o ponto de autoignição da gordura de frango?', answer: 'Entre 360°C e 390°C (fulgor ~315°C–330°C).' },
        { question: 'Quais seções do FDA Food Code regem coifas?', answer: '§ 4-301.14 (capacidade), § 4-204.11 (sem gotejamento) e § 4-202.18 (filtros laváveis).' }
      ],
      relatedTools: [
        { name: 'Simulador de Frangueiras e Creosoto', url: prefixUrl('pt', 'commercial-rotisserie-creosote-modeler') },
        { name: 'Simulador Catalítico de Grelhador', url: prefixUrl('pt', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'Simulador de HAP em Charbroiler', url: prefixUrl('pt', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide',
      title: 'Recall Nutribullet 600 e 900 (CPSC #27-122): ~31,5M Unidades e Copo Gratuito',
      excerpt: 'Recall oficial CPSC #27-122 (10 dez 2026) para ~31,5M liquidificadores Nutribullet 600W e 900W: sobrepressão por borda danificada, 330+ lesões e substituição gratuita.',
      date: DATE,
      readTime: '6 min de leitura',
      author: AUTHOR,
      intro: 'Em 10 de dezembro de 2026, a Capital Brands e a CPSC anunciaram o recall #27-122 para cerca de 31,5 milhões de liquidificadores Nutribullet 600W e 900W nos EUA (mais ~782.914 no Canadá) por risco de sobrepressão em copos com borda danificada.',
      sections: [
        { title: '1. Escopo Oficial do Recall #27-122', type: 'regulation', boxText: '10 dez 2026 · ~31,5M EUA (+782.914 Canadá) · Mar 2012–nov 2026.', content: 'Modelos Nutribullet 600W e 900W identificados na base inferior, vendidos em Walmart, Target, Home Depot, Best Buy e Amazon.' },
        { title: '2. Sobrepressão e Contagem de Lesões', type: 'warning', boxText: '1.350+ relatos desde 2012 e 330+ lesões (cortes e queimaduras de 1º/2º grau).', content: 'Amassados, lascas ou trincas na borda podem causar separação forçada entre copo e lâmina durante o uso.' },
        { title: '3. Inspeção Imediata dos Copos', type: 'action', boxText: 'Verifique todas as bordas sob boa iluminação antes de usar.', content: 'Não descarte copos danificados antes de ter a foto aprovada no registro.' },
        { title: '4. Copo Substituto Gratuito com Foto', type: 'regulation', boxText: 'Envie foto em Nutribullet.com, 866-204-6110 ou CapitalBrands5077@sedgwick.com.', content: 'Pedidos aprovados recebem copo gratuito, instruções atualizadas e adesivo de advertência.' },
        { title: '5. Regra de 1 Minuto e Líquidos Proibidos', type: 'science', boxText: 'Nunca bata ingredientes quentes ou gaseificados; limite de 1 minuto.', content: 'Recipientes selados acumulam vapor e CO2 rapidamente; use liquidificador ventilado para sopas quentes.' },
        { title: '6. Prevenção de Danos na Borda', type: 'action', boxText: 'Lave à mão e evite secagem a alta temperatura.', content: 'Inspecione roscas e bordas trimestralmente.' }
      ],
      conclusion: 'Verifique seus copos Nutribullet 600W/900W e solicite o copo gratuito sob CPSC #27-122 caso haja qualquer dano na borda.',
      faqs: [
        { question: 'Qual é o número oficial do recall Nutribullet?', answer: 'CPSC Recall #27-122 (10 de dezembro de 2026).' },
        { question: 'Quais modelos estão incluídos?', answer: 'Nutribullet 600W e 900W vendidos de mar 2012 a nov 2026 (~31,5M EUA).' },
        { question: 'Devo jogar fora o copo danificado agora?', answer: 'Não. Pare de usar, fotografe o dano e aguarde aprovação.' },
        { question: 'Como pedir a reposição gratuita?', answer: 'Em Nutribullet.com, 866-204-6110 ou CapitalBrands5077@sedgwick.com.' },
        { question: 'Posso bater sopas quentes ou bebidas com gás?', answer: 'Não. Nunca bata líquidos quentes ou gaseificados e respeite 1 minuto.' }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Simulador de Cavitação de Liquidificador', url: prefixUrl('pt', 'blender-blade-cavitation-safety-modeler') },
        { name: 'Triagem de Emergência na Cozinha', url: prefixUrl('pt', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide',
      title: 'Recall Forno Air Fryer Gourmia 9 Fatias (CPSC #27-069): Modelo GTF7530',
      excerpt: 'Recall oficial CPSC #27-069 (nov 2026) para ~176.000 fornos Gourmia GTF7530 (UPC 810002862779) na Target: queimaduras por portas francesas e kit gratuito.',
      date: DATE,
      readTime: '5 min de leitura',
      author: AUTHOR,
      intro: 'Em novembro de 2026, a CPSC anunciou o recall #27-069 para ~176.000 (175.951) fornos Gourmia Stainless Steel Digital 9-Slice Air Fryer Oven vendidos exclusivamente na Target. As portas francesas com mola podem fechar bruscamente e causar queimaduras.',
      sections: [
        { title: '1. Identificação do Modelo GTF7530', type: 'regulation', boxText: 'Modelo GTF7530 · UPC 810002862779 · Target (out 2021–jun 2026, ~$150).', content: 'Confira o modelo e o código UPC na etiqueta traseira ou inferior do aparelho.' },
        { title: '2. Risco de Queimaduras', type: 'warning', boxText: '57 relatos de fechamento inesperado e 40 queimaduras em mãos/punhos.', content: 'Um toque leve ao retirar assadeiras aciona as molas e fecha o vidro quente sobre o braço.' },
        { title: '3. Interrupção Imediata de Uso', type: 'action', boxText: 'Desligue da tomada até instalar o batente gratuito.', content: 'Não utilize o forno sem o kit oficial de reparo.' },
        { title: '4. Kit Gratuito Gourmia', type: 'regulation', boxText: 'Peça em gourmia.com/recall.asp ou 888-834-0092 (seg–sex, 9–17 ET).', content: 'A Gourmia envia gratuitamente um batente adicional com instruções de instalação.' },
        { title: '5. Diferença para Kalorik MAXX (out 2026)', type: 'data', boxText: 'Kalorik MAXX teve recomendação de descarte; Gourmia oferece kit gratuito.', content: 'O modelo GTF7530 conta com reparo oficial ativo do fabricante.' },
        { title: '6. Hábitos Seguros', type: 'action', boxText: 'Use luvas longas e confirme o travamento das portas abertas.', content: 'Apoie bandejas quentes em superfícies planas resistentes ao calor.' }
      ],
      conclusion: 'Se você comprou o Gourmia GTF7530 na Target, pare o uso e solicite o kit gratuito sob CPSC #27-069.',
      faqs: [
        { question: 'Qual é o número do recall Gourmia?', answer: 'CPSC Recall #27-069 (novembro de 2026), ~176.000 unidades.' },
        { question: 'Qual modelo e UPC são afetados?', answer: 'Modelo GTF7530, UPC 810002862779 (out 2021–jun 2026).' },
        { question: 'Quantas lesões ocorreram?', answer: '57 relatos e 40 queimaduras em mãos ou punhos.' },
        { question: 'Como pedir o kit gratuito?', answer: 'Em www.gourmia.com/recall.asp ou pelo telefone 888-834-0092.' },
        { question: 'Preciso descartar o forno?', answer: 'Não; basta instalar o kit gratuito de reparo.' }
      ],
      relatedTools: [
        { name: 'Scanner de Recalls de Produtos', url: prefixUrl('pt', 'product-recalls-scanner') },
        { name: 'Conversor Air Fryer e Forno', url: prefixUrl('pt', 'air-fryer-oven-converter') },
        { name: 'Guia de Emergência de Incêndio', url: prefixUrl('pt', 'kitchen-fire-emergency-guide') }
      ]
    }
  ],
  'zh-cn': [
    {
      slug: 'commercial-rotisserie-creosote-nfpa-96-safety-guide',
      title: '商用烤鸡炉油焦与防火指南：NFPA 96（2024）、EU 2023/915 PAH 与 OSHA 限值',
      excerpt: '面向商用燃气旋转烤鸡炉的完整消防与毒理学指南：NFPA 96（2024 表12.4）检查周期、0.078 英寸（2,000 µm）清洗线、欧盟 2023/915 PAH 限量及 OSHA/NIOSH/ACGIH 职业暴露限值。',
      date: DATE,
      readTime: '9 分钟阅读',
      author: AUTHOR,
      intro: '超市熟食商用烤鸡炉单批可烤制 32–64 只肉鸡，析出 8–20 升禽油并产生每小时数百克油雾。若缺少高速 Type I 排烟罩、完好红外陶瓷板及畅通排油槽，油雾将在烟道冷凝为易燃杂酚油，并诱发 K 类池火与苯并[a]芘超标。',
      sections: [
        { title: '1. 禽油自燃与红外陶瓷板裂损', type: 'science', boxText: '闪点 ~315°C–330°C；自燃点 360°C–390°C；开裂热点 >980°C。', content: '完好堇青石陶瓷板工作在 800°C–920°C（2.5–3.5 µm）可瞬时汽化微油滴；开裂或积碳板面会导致燃气直喷并引燃滴落油脂。' },
        { title: '2. 排烟管道热泳油焦冷凝', type: 'science', boxText: '风速低于 1,500 FPM 时油雾冷却跌破 ~140°C，冷凝成易燃焦油垢。', content: '亚微米级油雾穿透 UL 1046 挡板滤网进入长水平冷管段后，经热泳力沉积并氧化聚合形成厚重杂酚油。' },
        { title: '3. NFPA 96（2024）表12.4 与 2,000 µm 清洗线', type: 'regulation', boxText: '烟道：0.078 英寸（2.0 mm / 2,000 µm）；风机壳体：0.125 英寸（3,175 µm）；清洗后残余：≤50 µm。', content: 'NFPA 96（2024）表12.4 规定：固体燃料每月、高负荷每季、中负荷每半年、低负荷每年检查。达 2,000 µm 须立即清洗至裸金属（≤50 µm）。FDA 食品法典同步要求充分排烟（§ 4-301.14）、防滴漏（§ 4-204.11）和可拆洗滤网（§ 4-202.18）。' },
        { title: '4. 欧盟 (EU) 2023/915 PAH 限量', type: 'regulation', boxText: 'EU 2023/915（替代 EU 835/2011）：常规 BaP ≤ 2.0 µg/kg、PAH4 ≤ 12.0 µg/kg（传统豁免：5.0 / 30.0）。', content: '高温不完全热解生成多环芳烃。EU 2023/915 对常规熏制肉类设定 2.0 µg/kg BaP 和 12.0 µg/kg PAH4 上限；5.0 / 30.0 仅适用于特定成员国传统豁免。' },
        { title: '5. OSHA、NIOSH 与 ACGIH 职业暴露限值', type: 'data', boxText: 'CTPV：OSHA 0.2 mg/m³、NIOSH 0.1 mg/m³、ACGIH 0.2 mg/m³（A1）。丙烯醛：0.1 ppm。', content: '煤焦油沥青挥发物（CTPV）：OSHA 8 小时 PEL 0.2 mg/m³、NIOSH REL 0.1 mg/m³、ACGIH TLV 0.2 mg/m³（A1）。丙烯醛：OSHA 0.1 ppm、NIOSH 0.1 ppm（STEL 0.3）、ACGIH 顶值 0.1 ppm（皮）。' },
        { title: '6. 每日清槽与 UL 300 消防就绪', type: 'action', boxText: '每班冲洗接油槽，维持 ≥1,500 FPM 风速并核验 UL 300 湿化学灭火系统。', content: '及时清理碎骨鸡皮防止积油成池，严密封堵滤网缝隙，更换裂损陶瓷板并定期委托高压水力洗烟道。' }
      ],
      conclusion: '使用我们的商用烤鸡炉油焦模拟器实时评估爆燃风险、月度沉积厚度与 NFPA 96（2024）合规余量。',
      faqs: [
        { question: 'NFPA 96（2024）的强制烟道清洗厚度是多少？', answer: '烟道达 0.078 英寸（2.0 mm / 2,000 µm）或风机壳体达 0.125 英寸（3,175 µm），须清洗至 ≤50 µm 残余。' },
        { question: 'EU 2023/915 是否已替代 EU 835/2011？', answer: '是的。常规上限为 BaP 2.0 µg/kg 与 PAH4 12.0 µg/kg；5.0 / 30.0 仅限传统豁免。' },
        { question: '排烟管道建议最低风速是多少？', answer: '至少 1,500 FPM，避免油雾在烟道内冷凝。' },
        { question: '禽油的自燃温度是多少？', answer: '约 360°C–390°C（闪点约 315°C–330°C）。' },
        { question: 'FDA 食品法典哪些条款规范排烟罩？', answer: '§ 4-301.14（能力充足）、§ 4-204.11（防滴漏）及 § 4-202.18（可清洗滤网）。' }
      ],
      relatedTools: [
        { name: '商用烤鸡炉油焦模拟器', url: prefixUrl('zh-cn', 'commercial-rotisserie-creosote-modeler') },
        { name: '链式烤炉催化阻塞模拟器', url: prefixUrl('zh-cn', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: '商用炭烤炉 PAH 模拟器', url: prefixUrl('zh-cn', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide',
      title: 'Nutribullet 600/900 破壁机召回（CPSC #27-122）：约 3,150 万台与免费换杯',
      excerpt: 'CPSC 官方召回 #27-122（2026 年 12 月 10 日）：涵盖约 3,150 万台美版 Nutribullet 600W/900W，杯口受损易过压爆裂、330+ 受伤与拍照免费换杯流程。',
      date: DATE,
      readTime: '6 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 12 月 10 日，Capital Brands 与 CPSC 宣布召回 #27-122，涉及美国约 3,150 万台（加拿大约 782,914 台）Nutribullet 600W 与 900W 个人破壁机。杯口受损可能导致过压爆裂并弹射刀头。',
      sections: [
        { title: '1. 召回 #27-122 官方覆盖范围', type: 'regulation', boxText: '2026-12-10 发布 · 美国约 3,150 万台 · 2012 年 3 月–2026 年 11 月销售。', content: '机身正面印有 “Nutribullet”，底部印有 “600W” 或 “900W”，曾在 Walmart、Target、Home Depot、Best Buy 与 Amazon 等销售。' },
        { title: '2. 过压风险与受伤统计', type: 'warning', boxText: '2012 年以来 1,350+ 起报告、330+ 人受伤（割伤与 1–2 度烫伤）。', content: '杯口出现凹陷、缺口或裂纹会破坏密封强度，运行时压力骤升可能导致杯体与刀座强制分离。' },
        { title: '3. 立即检查杯口边缘', type: 'action', boxText: '在强光下逐个检查所有搅拌杯杯口是否缺损。', content: '停用任何受损杯体，在拍照提交获批前请勿丢弃。' },
        { title: '4. 拍照申请免费更换杯体', type: 'regulation', boxText: 'Nutribullet.com（召回专区）、866-204-6110 或 CapitalBrands5077@sedgwick.com。', content: '审核通过后免费寄送新杯、更新版说明书及警示贴纸。' },
        { title: '5. 1 分钟规则与禁用热饮/汽水', type: 'science', boxText: '单次搅拌不超过 1 分钟；严禁搅拌热食或碳酸饮料。', content: '密封杯无排气阀，热饮或碳酸气体会迅速产生高压危险。' },
        { title: '6. 预防杯口疲劳损伤', type: 'action', boxText: '手洗杯口、避免高温烘干并确保刀座螺纹对齐。', content: '建议每季度复查杯口状态。' }
      ],
      conclusion: '请立即排查家中 Nutribullet 600W/900W 搅拌杯边缘，发现任何损伤按 CPSC #27-122 申请免费换杯。',
      faqs: [
        { question: '官方召回编号是什么？', answer: 'CPSC Recall #27-122（2026 年 12 月 10 日发布）。' },
        { question: '此次召回涵盖哪些 Nutribullet 型号？', answer: '2012 年 3 月至 2026 年 11 月销售的 Nutribullet 600W 与 900W。' },
        { question: '受损杯子要立刻扔掉吗？', answer: '不要。先停用并拍照上传，待审批通过后再处置。' },
        { question: '如何联系免费换杯？', answer: 'Nutribullet.com、866-204-6110 或 CapitalBrands5077@sedgwick.com。' },
        { question: '能搅拌热汤或碳酸饮料吗？', answer: '不能。严禁热食/碳酸液体，且每次不超过 1 分钟。' }
      ],
      relatedTools: [
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '破壁机刀头气蚀模拟器', url: prefixUrl('zh-cn', 'blender-blade-cavitation-safety-modeler') },
        { name: '厨房危险应急分诊', url: prefixUrl('zh-cn', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide',
      title: 'Gourmia 9 片空气炸烤箱召回（CPSC #27-069）：GTF7530 免费维修包指南',
      excerpt: 'CPSC 官方召回 #27-069（2026 年 11 月）：涵盖 Target 约 17.6 万台 Gourmia GTF7530（UPC 810002862779），法式门弹回烫伤与免费门挡维修包。',
      date: DATE,
      readTime: '5 分钟阅读',
      author: AUTHOR,
      intro: '2026 年 11 月，CPSC 宣布召回 #27-069，涉及 Target 独家销售的约 17.6 万台（175,951 台）Gourmia 不锈钢数显 9 片空气炸烤箱（型号 GTF7530）。弹簧法式玻璃门可能意外弹回夹伤手腕导致烫伤。',
      sections: [
        { title: '1. 型号 GTF7530 与 UPC 核对', type: 'regulation', boxText: '型号 GTF7530 · UPC 810002862779 · Target（2021-10 至 2026-06，约 150 美元）。', content: '检查机身背面或底部铭牌确认型号 GTF7530 与 UPC 810002862779。' },
        { title: '2. 意外关门烫伤统计', type: 'warning', boxText: '57 起意外关门报告，40 人手部或手腕烫伤。', content: '取餐时轻微碰触可能触发弹簧让高温玻璃门猛然回弹。' },
        { title: '3. 立即停用提示', type: 'action', boxText: '安装官方门挡维修包前请拔电停用。', content: '请勿在未加装门挡的情况下继续高温烘烤。' },
        { title: '4. 领取免费门挡维修包', type: 'regulation', boxText: '访问 gourmia.com/recall.asp 或致电 888-834-0092（美东周一至五 9–17 点）。', content: 'Gourmia 免费邮寄附加门挡及安装说明。' },
        { title: '5. 与 Kalorik MAXX 安全警告的区别', type: 'data', boxText: 'Kalorik MAXX 建议报废；Gourmia GTF7530 提供在效免费维修包。', content: '与 2026 年 10 月无在营进口商的 Kalorik 警告不同，Gourmia 提供完整官方维修方案。' },
        { title: '6. 双门台式烤箱安全习惯', type: 'action', boxText: '佩戴长款隔热手套并确认门体完全锁止开启。', content: '拉出烤盘后置于耐热垫上操作。' }
      ],
      conclusion: '若您在 Target 购入 Gourmia GTF7530，请停用并按 CPSC #27-069 领取免费门挡维修包。',
      faqs: [
        { question: 'Gourmia 召回编号是多少？', answer: 'CPSC Recall #27-069（2026 年 11 月），约 17.6 万台。' },
        { question: '受影响型号与 UPC 是什么？', answer: '型号 GTF7530，UPC 810002862779。' },
        { question: '共报告多少起受伤？', answer: '57 起报告，40 起手部/手腕烫伤。' },
        { question: '如何申请免费维修包？', answer: '访问 www.gourmia.com/recall.asp 或致电 888-834-0092。' },
        { question: 'Gourmia GTF7530 需要直接丢弃吗？', answer: '不需要；安装官方免费门挡维修包即可恢复安全使用。' }
      ],
      relatedTools: [
        { name: '产品召回扫描器', url: prefixUrl('zh-cn', 'product-recalls-scanner') },
        { name: '空气炸锅与烤箱温度换算', url: prefixUrl('zh-cn', 'air-fryer-oven-converter') },
        { name: '厨房火灾应急指南', url: prefixUrl('zh-cn', 'kitchen-fire-emergency-guide') }
      ]
    }
  ],
  ja: [
    {
      slug: 'commercial-rotisserie-creosote-nfpa-96-safety-guide',
      title: '業務用ロティサリー油煙・防火ガイド：NFPA 96（2024）、EU 2023/915 PAH、OSHA 基準',
      excerpt: '業務用ガスロティサリー焼成機の防火工学と毒性学ガイド。NFPA 96（2024 表12.4）点検周期、0.078 インチ（2,000 µm）清掃基準、EU 2023/915 PAH 上限、OSHA/NIOSH/ACGIH 規制値を解説。',
      date: DATE,
      readTime: '9分で読了',
      author: AUTHOR,
      intro: 'スーパーやデリカ厨房の業務用ロティサリーは1バッチ32〜64羽を焼き上げ、8〜20 L の鶏脂と大量の油煙エアロゾルを発生させます。専用 Type I フード・健全なセラミックバーナー・確実な排油管理が欠けると、ダクト内タール凝縮やクラス K プール火災、ベンゾ[a]ピレン汚染のリスクが急増します。',
      sections: [
        { title: '1. 鶏脂の自然発火とセラミック板破損', type: 'science', boxText: '引火点 ~315°C〜330°C、自然発火点 360°C〜390°C、破断時は >980°C。', content: '清浄なコージライト放射板（800°C〜920°C）は微細油滴を気化させますが、亀裂や煤詰まりは生ガス流出と連続火炎を招きます。' },
        { title: '2. 排気ダクト内の熱泳動タール凝縮', type: 'science', boxText: '1,500 FPM 未満では ~140°C 未満へ冷え、可燃性タールが壁面に凝縮。', content: 'UL 1046 フィルターを抜けた微細油煙は長尺水平ダクト内で冷却され、熱泳動により酸化重合したタール層を形成します。' },
        { title: '3. NFPA 96（2024）表12.4 と 2,000 µm 清掃基準', type: 'regulation', boxText: 'ダクト：0.078 in（2.0 mm / 2,000 µm）、ファン：0.125 in（3,175 µm）、清掃後：≤50 µm。', content: 'NFPA 96（2024）表12.4 は固形燃料＝毎月、高負荷＝四半期、中負荷＝半年、低負荷＝年1回の点検を要求し、2,000 µm 到達時は地金露出（≤50 µm）までの清掃が必須です。FDA 食品コードは § 4-301.14（能力）・§ 4-204.11（滴下防止）・§ 4-202.18（着脱フィルター）を定めます。' },
        { title: '4. EU 2023/915 の PAH 食品上限', type: 'regulation', boxText: 'EU 2023/915（EU 835/2011 置換）：BaP 2.0 µg/kg・PAH4 12.0 µg/kg（伝統製法例外：5.0 / 30.0）。', content: '高温不完全熱分解で生成する PAH に対し、EU 2023/915 は通常の燻製肉で BaP 2.0 µg/kg・PAH4 12.0 µg/kg を上限としています。' },
        { title: '5. OSHA・NIOSH・ACGIH 労働安全基準', type: 'data', boxText: 'CTPV：OSHA 0.2 mg/m³、NIOSH 0.1 mg/m³、ACGIH 0.2 mg/m³（A1）。アクロレイン：0.1 ppm。', content: 'CTPV は OSHA PEL 0.2 mg/m³、NIOSH REL 0.1 mg/m³、ACGIH TLV 0.2 mg/m³（A1）。アクロレインは OSHA 0.1 ppm、NIOSH 0.1 ppm（STEL 0.3）、ACGIH 天井値 0.1 ppm（経皮）です。' },
        { title: '6. 毎日排油と UL 300 消火設備確認', type: 'action', boxText: '毎シフト油受けを洗浄し、1,500 FPM 以上と UL 300 湿式消火を維持。', content: '骨片や焦げ皮でドレンを塞がせない管理、フィルター隙間封止、亀裂セラミック交換、有資格高圧洗浄を組み合わせます。' }
      ],
      conclusion: '業務用ロティサリー油煙モデラーで発火確率、月間堆積厚、NFPA 96（2024）適合余裕を定量診断してください。',
      faqs: [
        { question: 'NFPA 96（2024）の強制清掃基準値は？', answer: 'ダクト内 0.078 インチ（2.0 mm / 2,000 µm）、ファン内 0.125 インチ（3,175 µm）で、残余 ≤50 µm まで清掃します。' },
        { question: 'EU 2023/915 は EU 835/2011 を置き換えましたか？', answer: 'はい。標準上限は BaP 2.0 µg/kg・PAH4 12.0 µg/kg、5.0 / 30.0 は伝統製法例外のみです。' },
        { question: 'ダクト内推奨最低風速は？', answer: '1,500 FPM 以上を維持し、露点以下の凝縮を防ぎます。' },
        { question: '鶏脂の自然発火温度は？', answer: '約 360°C〜390°C（引火点 ~315°C〜330°C）です。' },
        { question: 'FDA 食品コードの該当条項は？', answer: '§ 4-301.14（能力）・§ 4-204.11（滴下防止）・§ 4-202.18（着脱可能フィルター）です。' }
      ],
      relatedTools: [
        { name: 'ロティサリー油煙モデラー', url: prefixUrl('ja', 'commercial-rotisserie-creosote-modeler') },
        { name: 'コンベアブロイラー触媒モデラー', url: prefixUrl('ja', 'commercial-conveyor-broiler-catalytic-modeler') },
        { name: 'チャーブロイラー PAH モデラー', url: prefixUrl('ja', 'commercial-charbroiler-pah-modeler') }
      ]
    },
    {
      slug: 'nutribullet-600-900-blender-cpsc-recall-27-122-safety-guide',
      title: 'Nutribullet 600/900 ミキサーリコール（CPSC #27-122）：約3,150万台と無償交換',
      excerpt: '2026年12月10日発表 CPSC #27-122。約3,150万台の Nutribullet 600W/900W でカップ縁損傷による過圧分離リスク、330件超の負傷報告と無償交換カップ手続き。',
      date: DATE,
      readTime: '6分で読了',
      author: AUTHOR,
      intro: '2026年12月10日、Capital Brands と CPSC は米国約3,150万台（カナダ約782,914台）の Nutribullet 600W/900W パーソナルブレンダーに対しリコール #27-122 を発表しました。カップ縁の損傷で過圧・強制分離が起きる恐れがあります。',
      sections: [
        { title: '1. リコール #27-122 の対象範囲', type: 'regulation', boxText: '2026年12月10日発表・米国約3,150万台・2012年3月〜2026年11月販売。', content: '前面に「Nutribullet」、底面に「600W」または「900W」の刻印があるモデルが対象です。' },
        { title: '2. 過圧分離リスクと負傷件数', type: 'warning', boxText: '2012年以降1,350件超の報告、330件超の切傷・1〜2度熱傷。', content: '縁のへこみ・欠け・ひび割れで密閉性が低下すると、運転中にカップとブレードが激しく分離する場合があります。' },
        { title: '3. カップ縁の即時点検', type: 'action', boxText: '明るい照明の下ですべてのカップ縁の損傷を確認してください。', content: '損傷したカップは直ちに使用を中止し、写真承認まで破棄しないでください。' },
        { title: '4. 写真提出による無償カップ交換', type: 'regulation', boxText: 'Nutribullet.com・866-204-6110・CapitalBrands5077@sedgwick.com。', content: '承認後、無償交換カップ・改訂説明書・警告ステッカーが送付されます。' },
        { title: '5. 1分間ルールと熱湯・炭酸禁止', type: 'science', boxText: '連続運転は1分以内。熱い液体・炭酸飲料は厳禁。', content: '密閉カップは圧力逃げがないため、熱いスープには開放型ブレンダーを使用してください。' },
        { title: '6. 損傷予防のケア習慣', type: 'action', boxText: '手洗い推奨・高温乾燥回避・ねじ合わせ確認を徹底。', content: '四半期ごとに縁の欠けを点検してください。' }
      ],
      conclusion: 'ご家庭の Nutribullet 600W/900W カップを今すぐ点検し、損傷があれば CPSC #27-122 で無償交換を申請してください。',
      faqs: [
        { question: '公式 CPSC リコール番号は？', answer: 'CPSC Recall #27-122（2026年12月10日発表）です。' },
        { question: 'Nutribullet リコールの対象モデルはどれですか？', answer: '2012年3月〜2026年11月販売の Nutribullet 600W / 900W です。' },
        { question: '傷んだカップはすぐ捨ててよいですか？', answer: 'いいえ。使用中止して写真を撮り、承認後に廃棄してください。' },
        { question: '無償交換の連絡先は？', answer: 'Nutribullet.com、866-204-6110、CapitalBrands5077@sedgwick.com。' },
        { question: '温かい飲み物や炭酸は使えますか？', answer: 'いいえ。熱い・炭酸入り食材は厳禁で、1分以内に制限されます。' }
      ],
      relatedTools: [
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: 'ブレンダーキャビテーションモデラー', url: prefixUrl('ja', 'blender-blade-cavitation-safety-modeler') },
        { name: '厨房ハザード緊急トリアージ', url: prefixUrl('ja', 'kitchen-hazard-emergency-triage') }
      ]
    },
    {
      slug: 'gourmia-9-slice-air-fryer-oven-cpsc-recall-27-069-safety-guide',
      title: 'Gourmia 9枚エアフライヤーオーブンリコール（CPSC #27-069）：GTF7530 無償修理',
      excerpt: '2026年11月 CPSC #27-069。Target 限定約17.6万台の Gourmia GTF7530（UPC 810002862779）で観音扉のやけど危険、40件の負傷と無償ドアストップキット。',
      date: DATE,
      readTime: '5分で読了',
      author: AUTHOR,
      intro: '2026年11月、CPSC は Target 限定販売の Gourmia 9枚デジタルエアフライヤーオーブン（型番 GTF7530、約17.6万台）に対しリコール #27-069 を発表しました。ばね式観音扉が不意に閉まり、手・手首の熱傷が発生しています。',
      sections: [
        { title: '1. 型番 GTF7530 と UPC の確認', type: 'regulation', boxText: '型番 GTF7530・UPC 810002862779・Target（2021-10〜2026-06、約$150）。', content: '背面または底面のラベルで型番 GTF7530 と UPC を確認してください。' },
        { title: '2. 熱傷事故の報告数', type: 'warning', boxText: '扉の予期せぬ閉鎖57件、手・手首の熱傷40件。', content: 'トレイを取り出す際のわずかな接触で高温ガラス扉が跳ね返る恐れがあります。' },
        { title: '3. 即時使用中止', type: 'action', boxText: '無償ドアストップキット装着まで電源プラグを抜いて保管。', content: '修理キット取り付け前は使用しないでください。' },
        { title: '4. 無償修理キット申込方法', type: 'regulation', boxText: 'gourmia.com/recall.asp または 888-834-0092（平日9〜17時 ET）。', content: '追加ドアストップと手順書が郵送で無償提供されます。' },
        { title: '5. Kalorik MAXX 警告（2026年10月）との違い', type: 'data', boxText: 'Kalorik MAXX は廃棄勧告、Gourmia GTF7530 は無償修理キット対応。', content: 'Gourmia は公式の無償修理プログラムを実施中です。' },
        { title: '6. 両開きオーブンの安全習慣', type: 'action', boxText: '長袖ミトンを使用し、扉の開放保持を確認。', content: '取り出したトレイは耐熱マット上で扱ってください。' }
      ],
      conclusion: 'Target で Gourmia GTF7530 を購入した方は使用を中止し、CPSC #27-069 の無償修理キットを申し込んでください。',
      faqs: [
        { question: 'Gourmia のリコール番号は？', answer: 'CPSC Recall #27-069（2026年11月）です。' },
        { question: '対象型番・UPC は？', answer: '型番 GTF7530、UPC 810002862779 です。' },
        { question: 'Gourmia GTF7530 の負傷件数は何件ですか？', answer: '57件の報告のうち、40件の手・手首の熱傷が発生しています。' },
        { question: '無償キットの入手方法は？', answer: 'www.gourmia.com/recall.asp または 888-834-0092 に連絡します。' },
        { question: '廃棄が必要ですか？', answer: 'いいえ。無償ドアストップキットを取り付けて対応します。' }
      ],
      relatedTools: [
        { name: '製品リコールスキャナー', url: prefixUrl('ja', 'product-recalls-scanner') },
        { name: 'エアフライヤー・オーブン換算', url: prefixUrl('ja', 'air-fryer-oven-converter') },
        { name: '厨房火災緊急対応ガイド', url: prefixUrl('ja', 'kitchen-fire-emergency-guide') }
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

for (const [lang, relFile] of Object.entries(LANG_FILES)) {
  const fullPath = path.join(ROOT, relFile);
  const existing = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const toAdd = GUIDES[lang];
  const existingSlugs = new Set(existing.map((g) => g.slug));
  let added = 0;
  for (const guide of toAdd) {
    if (!existingSlugs.has(guide.slug)) {
      existing.unshift(guide);
      added++;
    }
  }
  if (added > 0) {
    fs.writeFileSync(fullPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
    console.log(`✅ ${relFile}: added ${added} guides (total ${existing.length})`);
  } else {
    console.log(`ℹ️ ${relFile}: already contains all 3 Wave 130 guides (total ${existing.length})`);
  }
}

console.log('\n🎉 Wave 130 safety guides build complete.');
