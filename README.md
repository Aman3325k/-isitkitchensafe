# Is It Kitchen Safe?

A static kitchen safety reference platform and interactive consumer tool suite answering *"Can you put X in Y?"* and everyday food, cookware, and appliance safety questions.

## Overview

IsItKitchenSafe delivers **13587+ static pages** across **11 verticals** and **5 languages** (**EN, ES, PT, ZH-CN, JA**), pairing fast appliance-safety verdicts with **210 interactive tools** (**1,050 localized tool pages**, including **118 Google-indexed Everyday Consumer Kitchen Safety Tools**), **224 evergreen guides × 5 languages = 1,120 localized articles**, **383 comparisons × 5 languages = 1,915 localized pages**, **1,307 item pages per language (6,535 localized reference pages)**, **WCAG 2.1 AA accessibility**, and transparent E-E-A-T verification standards.

## Tech Stack
- **Framework**: Astro.js (MPA static generation)
- **Styling**: Tailwind CSS v4
- **Hosting & Edge**: Cloudflare Pages + Cloudflare Pages Functions (`functions/api/og.svg.js`, `functions/_redirects-map.js`)
- **Operations**: Autonomous Growth & Ops Engine v2.0 + 15-Minute Autonomous Growth Roadmap (`logs/website_growth_roadmap.json`)

## Consumer Growth, E-E-A-T & Retention Architecture

### Everyday Consumer Kitchen Safety Tools (118 Google-Indexed Tools)
All 210 interactive tools are split cleanly between everyday consumer utilities and specialized commercial/lab simulators (**118 Home Kitchen Safety** + **92 Commercial & Industrial Engineering Lab** = **1,050 localized tool pages** across 5 languages). **118 high-utility consumer tools** are explicitly allowlisted for search indexing in [`src/data/consumer-tools-allowlist.json`](src/data/consumer-tools-allowlist.json) across all 5 languages, including:
- **Commercial Continuous Cold Hydrodynamic Cavitation (CHC) Modeler** (`commercial-continuous-cold-hydrodynamic-cavitation-modeler`)
- **Commercial Continuous Cold Atmospheric Plasma-Activated Water (PAW) Hydrodynamic Reactor Modeler** (`commercial-continuous-cold-atmospheric-plasma-activated-water-modeler`)
- **Commercial Continuous Pulsed UV-C Fluid Disinfection & Pyrimidine Dimer Modeler** (`commercial-continuous-puvc-disinfection-modeler`)
- **Commercial Continuous Cold Gaseous Ozone (O₃) Conveyor Spore Sterilization & Off-Gas Modeler** (`commercial-continuous-cold-gaseous-ozone-modeler`)
- **Commercial Retort Autoclave F0 Sterilization & Can Seam Stress Modeler** (`commercial-retort-autoclave-botulinum-modeler`)
- **Commercial Continuous Cold-Plasma (CP) In-Package Decontamination & RNS Modeler** (`commercial-cold-plasma-decontamination-modeler`)
- **Commercial Conveyor Toaster Nichrome Filament Cr(VI) & Acrylamide Surface Modeler** (`commercial-conveyor-toaster-modeler`)
- **Commercial Pressure Steamer Door Gasket Hydrolytic Rupture & Scald Jet Modeler** (`commercial-pressure-steamer-gasket-modeler`)
- **Commercial Continuous Conveyor Smoker PAH & Wood Pellet Creosote Modeler** (`commercial-conveyor-smoker-pah-modeler`)
- **Commercial Rotisserie Gas Burner Radiant Heat Flare & Fat Creosote Deposition Modeler** (`commercial-rotisserie-creosote-modeler`)
- **Commercial Conveyor Broiler Catalytic Converter Thermal Choke & Grease Aerosol Autoignition Modeler** (`commercial-conveyor-broiler-catalytic-modeler`)
- **Commercial Ventless Kitchen Hood ESP, Ozone & Grease Vapor Modeler** (`commercial-ventless-hood-esp-modeler`)
- **Commercial Conveyor Pizza Oven Thermal Plume & Carbon Monoxide Dispersion Modeler** (`commercial-conveyor-pizza-oven-modeler`)
- **Commercial Charbroiler Radiant Heat Flare-Up & Polycyclic Aromatic Hydrocarbon (PAH) Emission Modeler** (`commercial-charbroiler-pah-modeler`)
- **Commercial Conveyor Dishwasher Acidic Descaler Chemical Vapor & Cavitation Modeler** (`commercial-dishwasher-acidic-descaler-modeler`)
- **Commercial Dishwasher Rinse Aid Surfactant & Gut Barrier Disruption Modeler** (`commercial-dishwasher-rinse-aid-modeler`)
- **Commercial Cookware NSF/ANSI Certification & Sanitation Lifecycle Inspector** (`commercial-cookware-nsf-inspector`)
- **Commercial Steam-Jacketed Kettle Overpressure, SRV & Vacuum Implosion Modeler** (`commercial-steam-jacket-kettle-modeler`)
- **Commercial Tilting Braising Pan Hydraulic Seal & Thermal Shock Warp Modeler** (`commercial-tilting-braising-pan-modeler`)
- **Commercial Combi Oven Boiler Descaling Acid Aerosol & Steam Inversion Modeler** (`commercial-combi-oven-descaling-modeler`)
- **Commercial Heated Food Holding Cabinet Relative Humidity & Bacterial Enterotoxin Desiccation Modeler** (`commercial-heated-holding-cabinet-modeler`)
- **Commercial Steam Table & Chafing Dish Spore Outgrowth Modeler** (`commercial-steam-table-spore-modeler`)
- **Commercial Blast Chiller Evaporator Coil Psychrotrophic Spore & Airflow Defrost Modeler** (`commercial-blast-chiller-spore-modeler`)
- **Commercial Soft-Serve Ice Cream Machine Heat-Treatment Cycle & Listeria Persistence Modeler** (`commercial-soft-serve-listeria-modeler`)
- **Commercial & Countertop Ice Machine Biofilm, Mold & Legionella Modeler** (`commercial-ice-machine-biofilm-modeler`)
- **Commercial Immersion Circulator Water Bath Biofilm & Thermal Stratification Modeler** (`commercial-immersion-circulator-modeler`)
- **Toaster & Convection Oven Nichrome Element Hexavalent Chromium & Acrylamide Risk Simulator** (`toaster-element-acrylamide-safety-simulator`)
- **Sous Vide High-Temperature Pouch Seam Delamination & Microplastic Modeler** (`sous-vide-pouch-delamination-modeler`)
- **Wooden Spoon Micro-Crack Bacterial Biofilm & Moisture Modeler** (`wooden-utensil-biofilm-modeler`)
- **Refrigerator Raw Meat Cross-Contamination & Bio-Aerosol Modeler** (`refrigerator-cross-contamination-modeler`)
- **Refrigerator Warm / Freezer Cold Defrost Failure & Pathogen Modeler** (`refrigerator-defrost-safety-modeler`)
- **Kitchen Exhaust Range Hood VOC, NO2 & PM2.5 Extraction Efficiency Modeler** (`range-hood-extraction-efficiency-modeler`)
- **Aluminum Foil & Cookware Acidic Leaching & Neurotoxicity Simulator** (`aluminum-foil-acidic-leaching-simulator`)
- **Microwave Plastic Steam Cover Phthalate Condensate Modeler** (`microwave-plastic-steam-cover-modeler`)
- **Electric Kettle Nickel Leaching & Scale Thermal Decoupling Modeler** (`electric-kettle-nickel-modeler`)
- **Wooden Cutting Board Deep-Groove Pathogen Desorption & Sanitization Modeler** (`wooden-cutting-board-pathogen-modeler`)
- **Plastic Water Kettle Micro-Crack Heating Element Leaching Simulator** (`plastic-water-kettle-microplastic-simulator`)
- **Dishwasher Melamine Formaldehyde & Cyanuric Acid Leaching Simulator** (`dishwasher-melamine-leaching-simulator`)
- **Electric Kettle Nickel, Microplastics & Descaling Leaching Simulator** (`electric-kettle-descaling-leaching-simulator`)
- **Air Fryer Parchment vs. Silicone Liner Airflow & Fire Hazard Simulator** (`air-fryer-liner-fire-hazard-simulator`)
- **Microwave Steam Splash, Venting & Warped Container Leaching Simulator** (`microwave-steam-splash-simulator`)
- **Kitchen Plastic Leaching & Hot Food Safe Container Checker** (`kitchen-plastic-leaching-checker`)
- **Dishwasher Rinse Aid, White Film & Water Hardness Scale Troubleshooter** (`dishwasher-rinse-aid-scale-troubleshooter`)
- **Outdoor Grill, BBQ, Smoker & Griddle Safety & Charcoal/Propane Checker** (`outdoor-grill-bbq-safety-checker`)
- **Coffee, Espresso, Cold Brew & Tea Safe Brewing, Storage & Kettle Material Checker** (`coffee-tea-brew-safety-checker`)
- **Kitchen Knife Care, Honing vs. Sharpening & Safe Cutting Board Matcher** (`knife-care-cutting-board-matcher`)
- **Slow Cooker & Crock-Pot Food Safety Checker** (`slow-cooker-food-safety-checker`)
- **Pressure Cooker & Instant Pot Fill-Line & Release Safety Checker** (`instant-pot-pressure-release-checker`)
- **Kitchen Grease Fire, Electrical & Burn Emergency First-Response Guide** (`kitchen-fire-emergency-guide`)
- **Oven Rack Position, Convection & Bakeware Material Heat Adjuster** (`oven-rack-bakeware-heat-adjuster`)
- **USDA Moldy Food Cut-Around vs. Throw-Out Safety Checker** (`moldy-food-safety-checker`)
- **Pantry, Spices & Dry Goods Shelf-Life & Safety Lookup** (`pantry-dry-goods-shelf-life-checker`)
- **Kitchen Food Allergy & Cross-Contact Safety Checker** (`food-allergy-cross-contact-checker`)
- **Induction Cookware Compatibility & 3-Second Magnet Test Checker** (`induction-cookware-compatibility-checker`)
- **Dishwasher Detergent, Rinse Aid & Hard Water Safety Calculator** (`dishwasher-detergent-dosage-calculator`)
- **Interactive Kitchen Safety IQ Quiz** (`kitchen-safety-iq-quiz`)
- **Cast Iron & Carbon Steel Seasoning & Rust Troubleshooter** (`cast-iron-seasoning-troubleshooter`)
- **Interactive Refrigerator Organization & Safe Shelf-Zone Planner** (`fridge-organization-zone-planner`)
- **Cooking Oil Smoke Point & Safe Frying Temperature Finder** (`cooking-oil-smoke-point-finder`)
- **Baby Bottle, Sippy Cup & Kids Kitchenware Safety Checker** (`baby-bottle-safety-checker`)
- **Fridge & Freezer Power Outage Food Safety Checker** (`power-outage-food-safety-checker`)
- **Microwave Wattage Time Converter (600W–1250W)** (`microwave-wattage-converter`)
- **Kitchen Bottom Symbol Decoder** (`kitchen-symbol-decoder`)
- **USDA Leftover Shelf-Life Countdown Calculator** (`leftover-shelf-life-calculator`)
- **USDA Meat & Turkey Thawing Calculator** (`meat-thawing-calculator`)
- **Plastic Recycling Code `#1–#7` Safety Checker** (`plastic-code-checker`)
- **Air Fryer & Oven Temp Converter** (`air-fryer-oven-converter`)
- **Cookware Safe Oven Temp Lookup** (`cookware-oven-temp-lookup`)
- **USDA Safe Internal Cooking Temp Chart** (`internal-cooking-temp-chart`)
- **Coffee Maker & Kettle Descaling Calculator** (`appliance-descaling-calculator`)
- **Kitchen Cleaner Mixing Danger Checker** (`cleaner-mixing-danger-checker`)
- **Pan Scratch Inspector** (`pan-scratch-inspector`)
- Plus recall scanning, thermal shock, culinary oil smoke point, cookware brand transparency, and hazard triage tools.

### Content & Comparison Verticals
- **224 Evergreen Multilingual Blog Guides** (**224 evergreen guides × 5 languages = 1,120 localized articles**) with **100% 5-language slug parity** across EN, ES, PT, ZH-CN, and JA.
- **383 High-Intent Brand & Material Comparisons** (`/compare/`, **383 comparisons × 5 languages = 1,915 localized pages**), covering popular cookware, drinkware, and kitchen material matchups across 5 languages.
- **Original SVG Visual Safety Diagrams** embedded across all **7 appliance hubs** (Dishwasher, Microwave, Freezer, Oven, Dryer, Air Fryer, Refrigerator).

### E-E-A-T, Discovery, Accessibility & Retention Features
- **WCAG 2.1 AA Accessibility**: Consistent keyboard `:focus-visible` outlines, `prefers-reduced-motion` support, skip-to-content navigation, and semantic ARIA landmarks across templates and interactive calculators.
- **Live Instant Directory Search**: Client-side instant search and filtering across every major directory hub (`/tools/`, `/blog/`, `/how-long/`, `/refreeze/`, `/compare/`, `/material/`, `/what-happens/`) in all 5 languages.
- **Multilingual Verification Standards**: Localized `/methodology/` pages detailing USDA, FDA, NSF, and materials-science review standards.
- **Printable 1-Page Fridge Safety Cheat Sheet**: Localized `/saved/` bookmark hub with clean print layout for kitchen reference.
- **1080×1350 Browser PNG Safety Card Exporter**: One-click client-side social/reference card download.
- **Dynamic Cloudflare Edge OG/Pinterest Card Generator**: On-the-fly SVG card rendering at [`functions/api/og.svg.js`](functions/api/og.svg.js).
- **Global Quick Search**: Instant keyboard-accessible `Ctrl+K` / `/` search across items, tools, and guides.
- **Syndication, PWA & AI Discovery**:
  - **RSS 2.0 Feed**: `/rss.xml`
  - **PWA Web App Manifest**: [`public/manifest.webmanifest`](public/manifest.webmanifest)
  - **AI Search Directory**: [`public/llms.txt`](public/llms.txt)

## Running Locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Autonomous Growth Roadmap & Ops Engine

The site tracks iterative consumer SEO, UX, and tool shipping waves on a **15-minute autonomous growth cadence** in [`logs/website_growth_roadmap.json`](logs/website_growth_roadmap.json), backed by automated validation and IndexNow discovery scripts:

```sh
# Run fast validation (<2s) across tools, parity, redirects, datasets, schemas, and CWV budgets
npm run ops:quick

# Run topical opportunity & autonomous growth radar
npm run ops:growth

# Run component registry parity audit (0 orphans)
npm run ops:parity

# Run sitemap XML and search engine indexing coverage audit
npm run ops:sitemaps

# Validate IndexNow key file, dist/sitemap-0.xml extraction, batching & priority consumer URLs (no live HTTP POST)
npm run ops:indexnow -- --dry-run

# Submit verified priority & sitemap URLs live via IndexNow (Bing, Yandex, Seznam)
npm run ops:indexnow

# Run targeted audits
npm run ops:seo        # Structured data (JSON-LD FAQPage, BreadcrumbList) & canonicals
npm run ops:cwv        # Core Web Vitals bundle budgets & asset geometry
node scripts/autonomous-growth-engine.cjs --tools      # 202 tools × 5 languages audit
node scripts/autonomous-growth-engine.cjs --redirects  # Cloudflare Pages 2k ceiling monitor
node scripts/autonomous-growth-engine.cjs --datasets   # Multilingual data assets audit

# Run all-day autonomous background daemon (default 30m heartbeat)
npm run ops:daemon

# Run full master cycle (audits + 11,107+-page static build + link verification)
npm run ops:engine
```

## Scale & Metrics
- **13,587+ Static Pages** across 11 verticals and 5 languages (EN, ES, PT, ZH-CN, JA)
- **210 Interactive Tools** across 5 languages (**1,050 Localized Tool Pages**; 100% 5-language parity: **118 Home Kitchen Safety** + **92 Commercial Engineering**), including **118 Google-indexed Consumer Utilities** (`src/data/consumer-tools-allowlist.json`)
- **224 Evergreen Guides × 5 Languages = 1,120 Articles** with 100% slug parity + **383 Comparisons × 5 Languages = 1,915 Pages**
- **1,307 Items per Language (6,535 Localized Reference Pages)** with 100% slug parity including modern kitchenware (Le Creuset, Yeti Rambler, HexClad, Caraway, Owala FreeSip, Ninja Creami, Always Pan, Stasher, Instant Pot)
- **WCAG 2.1 AA Accessibility** (`:focus-visible`, `prefers-reduced-motion`, ARIA landmarks) + **Live Instant Search** across `/tools/`, `/blog/`, `/how-long/`, `/refreeze/`, `/compare/`, `/material/`, and `/what-happens/`
- **1,600,000+ Audited Links / 0 Broken Links** (100% internal href resolution verified)
- **Verified XML Sitemaps & Real-Time Indexing** (`sitemap-index.xml`, `sitemap-0.xml`, `scripts/ping-indexnow.cjs`)
- **Cloudflare Edge Middleware & Dynamic OG/Pinterest Cards** (`functions/_redirects-map.js`, `functions/api/og.svg.js`)
- **100% JSON-LD Schema Compliance** across consumer tools, comparisons, guides, and reference pages

## SEO Investigation
A technical SEO investigation was conducted regarding a sudden drop in GSC traffic on July 14-15. See [SEO_INVESTIGATION_STATUS.md](SEO_INVESTIGATION_STATUS.md) for full details and findings.
