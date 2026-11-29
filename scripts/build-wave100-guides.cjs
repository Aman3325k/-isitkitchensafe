'use strict';
/**
 * Wave 100 Guides Builder — TOOL-CONSUMER-127 (Milestone 2)
 * Publishes 3 authoritative, fact-checked safety guides across all 5 languages
 * (149 -> 152 guides / 760 localized articles total) idempotently.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LOCALES = ['en', 'es', 'pt', 'zh-cn', 'ja'];
const BLOG_FILES = {
  en: 'src/data/blog.json',
  es: 'src/data/blog.es.json',
  pt: 'src/data/blog.pt.json',
  'zh-cn': 'src/data/blog.zh-cn.json',
  ja: 'src/data/blog.ja.json',
};

const GUIDES = [
  {
    slug: 'ice-machine-pink-slime-black-mold-legionella-biofilm-safety-guide',
    date: '2026-11-29',
    readTime: {
      en: '9 min read',
      es: '9 min de lectura',
      pt: '9 min de leitura',
      'zh-cn': '9 分钟阅读',
      ja: '約9分で読めます',
    },
    author: {
      en: 'IsItKitchenSafe',
      es: 'Equipo Editorial IsItKitchenSafe',
      pt: 'Equipe Editorial IsItKitchenSafe',
      'zh-cn': '厨房安全指南编辑部',
      ja: 'キッチン安全チェッカー編集部',
    },
    en: {
      title: 'Ice Machine Pink Slime, Black Mold & Legionella Biofilm: FDA 4-602.11, Nickel-Safe Descaling & Countertop Cleaning Guide',
      excerpt: 'Why FDA Food Code § 1-201.10 classifies ice as food, how Methylobacterium pink slime, Cladosporium black mold, and Legionella thrive inside cold evaporators, why carbon filters breed bacteria, and how to descale without pitting nickel plating.',
      intro: 'Many home cooks and restaurant staff assume freezing temperatures sterilize ice cubes automatically. In reality, the U.S. Food and Drug Administration (FDA) Food Code (§ 1-201.10) legally defines ice as a food product because commercial ice makers, bar undercounter machines, and countertop nugget or bullet ice makers harbor cold-tolerant biofilms inside continuously wet evaporators, plastic curtains, and un-drained sumps. Understanding pink slime bacteria, black mold hyphae, Legionella bio-aerosols, and nickel-safe two-stage descaling keeps every cold drink strictly potable.',
      sections: [
        {
          title: '1. Why Pink Slime & Black Mold Grow in 0°C–4°C Ice Machines',
          content: 'Freezing water slows microbial metabolism without killing microorganisms. Inside commercial cubers and countertop portable ice makers, oxygenated tap water cascades continuously across evaporator plates and water troughs at 0°C to 4°C (32°F–39°F). That cold, dark moisture niche favors psychrophilic biofilms secreting protective Extracellular Polymeric Substance (EPS) slime: pink-pigmented Methylobacterium and Serratia marcescens ("pink slime"), Pseudomonas aeruginosa, and airborne Cladosporium or Exophiala black molds. Facilities with fermentation or flour dust—such as craft beer bars, breweries, and bakeries—feed yeasts (Saccharomyces) and volatile ethanol vapors directly into the sump air intake, multiplying slime buildup three- to four-fold.',
          type: 'warning',
          boxText: 'FDA FOOD RULE (§ 1-201.10 & § 4-602.11): Ice is legally food. Visible pink slime, black mold, or slimy curtain buildup inside any commercial bin or chute is an immediate health-code violation.',
        },
        {
          title: '2. Legionella pneumophila, Hot-Gas Harvest Aerosols & ASHRAE 188',
          content: 'While swallowing contaminated ice can trigger gastrointestinal upset when heterotrophic plate counts (HPC) climb from the EPA 500 CFU/mL drinking water benchmark to 10,000–100,000+ CFU/mL, respiratory infection stems from bio-aerosols. Feed lines routed near warm refrigeration compressors (20°C–45°C) allow Legionella pneumophila to amplify before entering the ice maker. During hot-gas harvest defrost cycles (-5°C to +15°C) and condenser fan operation, respirable water droplets smaller than 5 µm can disperse Legionella aerosols into bar or healthcare air—prompting CDC Water Management Programs and ASHRAE Standard 188 to flag ice machines as critical control points.',
          type: 'fact',
          boxText: 'Keep municipal ice meltwater below the EPA 500 CFU/mL HPC potable threshold and include healthcare or hospitality ice makers inside facility ASHRAE 188 Water Management Plans.',
        },
        {
          title: '3. The Carbon Filter Paradox & Countertop Reservoir Stagnation',
          content: 'Two hidden equipment quirks accelerate ice slime silently. First, standard 5-micron activated carbon filters strip municipal chlorine residual (0.5–1.5 ppm) to improve taste without providing antimicrobial protection—turning unserviced warm sumps and carbon cartridges into bacterial incubators unless upgraded to 0.2 µm sub-micron filtration with silver-ion bacteriostatic media and polyphosphate scale control. Second, compact countertop portable ice makers lack floor drains; stagnant meltwater drains back into the reservoir and recycles sloughed bacteria continuously unless drained and sanitized weekly.',
          type: 'warning',
          boxText: 'WARNING: An expired standard carbon filter strips protective chlorine while harboring biofilms. Commercial machines need 0.2 µm silver-ion cartridges; portable makers need weekly draining.',
        },
        {
          title: '4. Acid Descaling BEFORE Sanitizing & Protecting Nickel Evaporators',
          content: 'Never spray sanitizer straight onto crusty white mineral scale: bacteria embed inside porous calcium carbonate (CaCO3) crevices where EPS slime shields them from chlorine or quaternary ammonium biocides. Always execute a two-stage NSF/ANSI 12 protocol after emptying 100% of ice: Stage 1, circulate a nickel-safe sulfamic, phosphoric, or dilute food-grade citric acid descaler for 15 minutes to dissolve mineral anchors without pitting electroless nickel-plated copper evaporators (never use hydrochloric/muriatic acid or prolonged concentrated bleach, which corrodes nickel and exposes raw copper). Stage 2, manually scrub the plastic splash curtain and trough every 14 days, circulate a 200 ppm EPA food-contact sanitizer for 10 minutes, and triple-rinse with potable water.',
          type: 'tip',
          boxText: 'NICKEL PROTECTION RULE: Always acid-descale BEFORE sanitizing, avoid hydrochloric acid or strong bleach soaks on nickel-plated coils, and discard the first 1–2 ice batches after cleaning.',
        },
        {
          title: '5. Weekly Countertop Ice Maker Routine & Ice Scoop Cross-Contamination',
          content: 'For portable home nugget or bullet ice makers, unplug the unit weekly, drain the reservoir plug completely, wash the removable basket and scoop in hot soapy water, run a 15–20 minute cleaning cycle using diluted food-grade citric acid (odorless and non-tainting) or equal-parts water and white vinegar (if permitted by your OEM manual), scrub pump intake corners with a clean soft brush, flush 2–3 cycles with fresh water, and air-dry thoroughly. Never bury the ice scoop handle inside the ice bin—FDA Food Code rules require storing scoops externally in a clean, dry holder so hand bacteria never transfer to clean ice.',
          type: 'success',
          boxText: 'SCOOP & BIN RULE: Store ice scoops in an external clean dry holder (handle out of ice), drain portable ice makers weekly, and replace commercial filters on schedule.',
        },
      ],
      conclusion: 'Clean-looking ice cubes can still carry dense bacterial biofilms if evaporator plates, water curtains, and carbon filters are neglected. By treating ice as food under FDA § 4-602.11, descaling with nickel-safe acids before sanitizing, keeping scoops outside the bin, and draining portable reservoirs weekly, both restaurants and home kitchens stay clear of pink slime, black mold, and Legionella hazards.',
      faqs: [
        {
          question: 'What is the pink slime inside my ice maker and is it dangerous?',
          answer: 'Pink slime in ice machines is typically caused by airborne and waterborne bacteria such as Methylobacterium and Serratia marcescens thriving in cold, damp EPS biofilms. While low counts rarely harm healthy adults, visible slime signals biofilm colonization alongside Pseudomonas and molds that can cause GI distress or opportunistic infections in vulnerable people.',
        },
        {
          question: 'Can you use bleach to clean a countertop or commercial ice maker?',
          answer: 'Use extreme caution. Many OEM manuals prohibit concentrated bleach because prolonged sodium hypochlorite pits electroless nickel-plated evaporators and stainless parts, while poorly rinsed bleach leaves chemical fumes and off-tastes. If sanitizing with chlorine, use only an EPA-approved food-contact dilution (up to 200 ppm) AFTER nickel-safe acid descaling and rinse thoroughly.',
        },
        {
          question: 'Is citric acid or white vinegar better for descaling an ice maker?',
          answer: 'Food-grade citric acid (or an OEM nickel-safe sulfamic/phosphoric descaler) is generally preferred because it dissolves calcium scale effectively without leaving lingering acetic odor or sour flavor in subsequent ice batches, unlike white vinegar. Never exceed recommended dwell times or use strong mineral acids like hydrochloric acid.',
        },
        {
          question: 'How often should a commercial or portable countertop ice maker be cleaned?',
          answer: 'FDA Food Code § 4-602.11(E)(4) mandates cleaning at manufacturer-specified intervals (typically every 30 days in bars/bakeries and at least every 6 months in clean kitchens), plus 14-day splash curtain checks. Portable countertop makers without drain lines should be drained, descaled, rinsed 2–3 times, and air-dried weekly.',
        },
        {
          question: 'Why does a water filter sometimes make ice machine slime worse?',
          answer: 'Standard 5-micron carbon filters remove municipal free chlorine (0.5–1.5 ppm) without adding antimicrobial protection. If cartridges go past replacement intervals, bacteria proliferate inside the filter and dechlorinated sump. Upgrading to 0.2 µm sub-micron silver-ion filtration with polyphosphate scale inhibition prevents this.',
        },
      ],
      relatedTools: [
        { name: 'Commercial & Countertop Ice Machine Biofilm Modeler', url: '/tools/commercial-ice-machine-biofilm-modeler/' },
        { name: 'RO & Carbon Water Filter Efficiency Analyzer', url: '/tools/water-filter-efficiency-analyzer/' },
        { name: 'Appliance Citric Acid Descaling Calculator', url: '/tools/appliance-descaling-calculator/' },
      ],
    },
    es: {
      title: 'Baba Rosada, Moho Negro y Legionella en Máquinas de Hielo: FDA 4-602.11, Desincrustación Segura para Níquel y Limpieza Portátil',
      excerpt: 'Por qué FDA Food Code § 1-201.10 clasifica el hielo como alimento, cómo crecen Methylobacterium, Serratia, Cladosporium y Legionella en evaporadores fríos, la paradoja del filtro de carbón y cómo desincrustar sin dañar el níquel.',
      intro: 'Muchos usuarios y hosteleros creen erróneamente que la congelación esteriliza los cubitos de hielo. En realidad, el Código Alimentario de la FDA (§ 1-201.10) clasifica el hielo legalmente como alimento porque tanto las máquinas comerciales como los fabricadores portátiles de encimera albergan biopelículas psicrófilas en evaporadores húmedos, cortinas plásticas y depósitos sin drenaje. Conocer las bacterias de baba rosada, el moho negro, los bioaerosoles de Legionella y la limpieza en dos fases protege cada bebida fría.',
      sections: [
        {
          title: '1. Por Qué Crecen Baba Rosada y Moho Negro entre 0°C y 4°C',
          content: 'Congelar el agua ralentiza el metabolismo microbiano pero no mata las bacterias. En cubeteros comerciales y máquinas portátiles, el agua oxigenada recircula constantemente entre 0°C y 4°C (32°F–39°F). Ese nicho frío y húmedo selecciona biopelículas secretoras de matriz EPS: bacterias rosadas como Methylobacterium y Serratia marcescens, Pseudomonas aeruginosa y mohos negros Cladosporium y Exophiala. En bares de cerveza artesanal y panaderías, las levaduras Saccharomyces y vapores de alcohol aspirados por la ventilación multiplican la biopelícula entre 3 y 4 veces.',
          type: 'warning',
          boxText: 'NORMA FDA (§ 1-201.10 y § 4-602.11): El hielo es alimento. Cualquier baba rosada, moho negro o limo visible en la cubeta o cortina plástica constituye una infracción sanitaria directa.',
        },
        {
          title: '2. Legionella pneumophila, Bioaerosoles de Cosecha y ASHRAE 188',
          content: 'Mientras el consumo de hielo contaminado provoca riesgo gastrointestinal cuando el recuento heterotrófico (HPC) sube del límite EPA de 500 UFC/mL a 10.000–100.000+ UFC/mL, la amenaza respiratoria surge por inhalación. Las líneas de agua próximas al compresor caliente (20°C–45°C) permiten la multiplicación de Legionella pneumophila; durante el desescarche por gas caliente (-5°C a +15°C) y el flujo del ventilador, microgotas menores de 5 µm se dispersan al aire, por lo que CDC y ASHRAE Standard 188 exigen incluir estas máquinas en planes de control hídrico.',
          type: 'fact',
          boxText: 'Mantenga el agua de deshielo bajo el límite potable EPA de 500 UFC/mL e incorpore las máquinas de hielo hospitalarias u hoteleras en planes ASHRAE 188.',
        },
        {
          title: '3. Paradoja del Filtro de Carbón y Agua Estancada en Máquinas Portátiles',
          content: 'Dos fallos ocultos disparan el limo: primero, los filtros estándar de carbón de 5 micras eliminan el cloro municipal residual (0,5–1,5 ppm) sin aportar bacteriostasis, convirtiendo el agua tibia del depósito en caldo de cultivo salvo que se instalen cartuchos submicrónicos de 0,2 µm con iones de plata y polifosfatos. Segundo, las máquinas portátiles domésticas carecen de desagüe continuo y reciclan una y otra vez el agua de fusión si no se vacían y limpian cada semana.',
          type: 'warning',
          boxText: 'ATENCIÓN: Un filtro de carbón caducado quita el cloro protector e incuba bacterias. Use cartuchos de 0,2 µm con plata en equipos comerciales y drene semanalmente las portátiles.',
        },
        {
          title: '4. Desincrustar con Ácido ANTES de Desinfectar y Cuidar el Níquel',
          content: 'Nunca aplique desinfectante sobre cal blanca incrustada: las bacterias se esconden en los microporos del carbonato cálcico (CaCO3) donde la matriz EPS bloquea el cloro y los amonios cuaternarios. Tras vaciar todo el hielo, ejecute el protocolo NSF/ANSI 12 en 2 etapas: (1) recircule 15 minutos un ácido sulfámico, fosfórico o cítrico diluido seguro para níquel (jamás ácido clorhídrico ni baños largos con lejía concentrada que pican el baño de níquel sobre cobre); (2) cepille la cortina plástica cada 14 días, circule sanitizante EPA a 200 ppm durante 10 minutos y enjuague tres veces con agua potable.',
          type: 'tip',
          boxText: 'REGLA DEL NÍQUEL: Desincruste SIEMPRE antes de desinfectar, prohíba el ácido clorhídrico o lejía fuerte en placas niqueladas y deseche las 1–2 primeras tandas de hielo.',
        },
        {
          title: '5. Rutina Semanal en Máquinas Portátiles y Cucharón Externo',
          content: 'En fabricadores portátiles de hielo nugget o bala, desenchufe el equipo semanalmente, retire el tapón de drenaje, lave cesta y pala con agua jabonosa caliente, ejecute un ciclo de 15–20 minutos con ácido cítrico alimentario diluido (sin olor residual) o partes iguales de agua y vinagre blanco (si lo admite su manual), cepille las esquinas de la bomba con cepillo suave, enjuague 2–3 ciclos con agua limpia y seque al aire. Nunca entierre el cucharón dentro del hielo: guárdelo en un soporte externo limpio y seco.',
          type: 'success',
          boxText: 'REGLA DE PALA Y DEPÓSITO: Guarde el cucharón en soporte externo seco, drene semanalmente las máquinas portátiles y renueve los filtros a tiempo.',
        },
      ],
      conclusion: 'Unos cubitos transparentes pueden contener biopelículas densas si se descuidan evaporadores, cortinas plásticas y filtros de carbón. Al tratar el hielo como alimento según FDA § 4-602.11, desincrustar con ácidos compatibles con níquel antes de sanitizar, mantener la pala fuera del hielo y vaciar los depósitos portátiles cada semana, cocinas y bares eliminan la baba rosada, el moho negro y el riesgo de Legionella.',
      faqs: [
        {
          question: '¿Qué es la baba rosada dentro de la máquina de hielo y es peligrosa?',
          answer: 'La baba rosada suele deberse a bacterias ambientales y acuáticas como Methylobacterium y Serratia marcescens que crecen en biopelículas EPS húmedas y frías. Aunque dosis bajas rara vez dañan a adultos sanos, su presencia indica colonización junto a Pseudomonas y mohos capaces de causar trastornos gastrointestinales o infecciones en personas vulnerables.',
        },
        {
          question: '¿Se puede usar lejía para limpiar una máquina de hielo portátil o comercial?',
          answer: 'Debe extremarse la precaución. Muchos fabricantes prohíben la lejía concentrada porque pica las placas niqueladas y deja residuos aromáticos o gases si queda mal enjuagada. Si usa cloro EPA, hágalo solo a 200 ppm tras desincrustar con ácido seguro para níquel y realice triple enjuague potable.',
        },
        {
          question: '¿Es mejor ácido cítrico o vinagre blanco para descalcificar la máquina de hielo?',
          answer: 'El ácido cítrico de grado alimentario (o descalcificadores comerciales seguros para níquel) es preferible porque disuelve la cal de CaCO3 eficazmente sin dejar olor ni sabor ácido residual en los siguientes cubitos como ocurre con el vinagre blanco.',
        },
        {
          question: '¿Cada cuánto debe limpiarse una máquina de hielo comercial o portátil?',
          answer: 'FDA Food Code § 4-602.11(E)(4) exige limpieza periódica según fabricante (habitualmente cada 30 días en bares/panaderías o mínimo cada 6 meses en cocinas limpias) con revisión de cortina cada 14 días. Las máquinas portátiles domésticas sin desagüe deben vaciarse, descalcificarse, enjuagarse 2–3 veces y secarse cada semana.',
        },
        {
          question: '¿Por qué un filtro de agua puede empeorar el limo de la máquina de hielo?',
          answer: 'Los filtros de carbón estándar de 5 micras eliminan el cloro libre municipal (0,5–1,5 ppm) sin añadir protección antimicrobiana. Si el cartucho se satura, las bacterias proliferan en el filtro y en el depósito sin cloro; la solución es filtración submicrónica de 0,2 µm con iones de plata.',
        },
      ],
      relatedTools: [
        { name: 'Simulador de Biopelículas en Máquinas de Hielo', url: '/es/tools/commercial-ice-machine-biofilm-modeler/' },
        { name: 'Analizador de Filtros de Agua RO y Carbón', url: '/es/tools/water-filter-efficiency-analyzer/' },
        { name: 'Calculadora de Descalcificación con Ácido Cítrico', url: '/es/tools/appliance-descaling-calculator/' },
      ],
    },
    pt: {
      title: 'Lodo Rosado, Mofo Preto e Legionella em Máquinas de Gelo: FDA 4-602.11, Desincrustação Segura para Níquel e Limpeza Portátil',
      excerpt: 'Por que o FDA Food Code § 1-201.10 define o gelo como alimento, como Methylobacterium, Serratia, Cladosporium e Legionella crescem em evaporadores frios, o paradoxo do filtro de carvão e como limpar sem corroer níquel.',
      intro: 'Muitos cozinheiros e bares presumem que o congelamento esteriliza o gelo automaticamente. Na prática, o Código Alimentar da FDA (§ 1-201.10) classifica o gelo como alimento porque fabricadores comerciais e máquinas portáteis de bancada formam biofilmes resistentes ao frio em evaporadores úmidos, cortinas plásticas e reservatórios sem drenagem. Entender o lodo rosa, mofo preto, aerossóis de Legionella e a limpeza em duas etapas mantém toda bebida segura.',
      sections: [
        {
          title: '1. Por Que Crescem Lodo Rosado e Mofo Preto entre 0°C e 4°C',
          content: 'Congelar a água desacelera micróbios sem esterilizar. Em máquinas comerciais e portáteis, água oxigenada escorre continuamente entre 0°C e 4°C (32°F–39°F), criando o nicho ideal para biofilmes com matriz EPS: bactérias rosadas Methylobacterium e Serratia marcescens, Pseudomonas aeruginosa e fungos pretos Cladosporium e Exophiala. Bares de chope artesanal e padarias lançam leveduras Saccharomyces e vapores de etanol no ar, acelerando o acúmulo de limo em 3 a 4 vezes.',
          type: 'warning',
          boxText: 'REGRA FDA (§ 1-201.10 e § 4-602.11): Gelo é alimento. Lodo rosa, mofo escuro ou gosma visível no depósito ou cortina configuram infração sanitária imediata.',
        },
        {
          title: '2. Legionella pneumophila, Bioaerossóis de Colheita e ASHRAE 188',
          content: 'Enquanto ingerir gelo contaminado acima do limite potável EPA de 500 UFC/mL (chegando a 10.000–100.000+ UFC/mL em máquinas abandonadas) traz risco gastrointestinal, o risco respiratório vem de bioaerossóis. Tubulações próximas ao compressor quente (20°C–45°C) amplificam Legionella pneumophila; durante o degelo a gás quente (-5°C a +15°C) e a ventilação do condensador, gotículas respiráveis (<5 µm) espalham-se pelo ar, levando CDC e ASHRAE 188 a exigir planos hídricos.',
          type: 'fact',
          boxText: 'Mantenha o degelo abaixo de 500 UFC/mL (EPA) e inclua máquinas de gelo de hospitais e hotéis nos planos ASHRAE Standard 188.',
        },
        {
          title: '3. O Paradoxo do Filtro de Carvão e Água Parada em Portáteis',
          content: 'Dois fatores ocultos aceleram o problema: primeiro, filtros comuns de carvão de 5 micras removem o cloro residual da rede pública (0,5–1,5 ppm) sem oferecer ação bacteriostática, transformando reservatórios mornos em incubadoras sem filtragem de 0,2 µm com íons de prata e polifosfatos. Segundo, máquinas portáteis de bancada sem dreno reciclam a mesma água derretida continuamente se não forem esvaziadas toda semana.',
          type: 'warning',
          boxText: 'ALERTA: Filtro de carvão comum vencido retira o cloro protetor e cultiva bactérias. Use cartucho de 0,2 µm com prata em comerciais e drene portáteis semanalmente.',
        },
        {
          title: '4. Desincrustação Ácida ANTES da Sanitização e Proteção do Níquel',
          content: 'Nunca aplique desinfetante direto sobre calcário branco: as bactérias escondem-se nos poros do CaCO3 sob a gosma EPS, bloqueando cloro e quaternário de amônio. Esvazie 100% do gelo e siga o protocolo NSF/ANSI 12 em 2 etapas: (1) circule por 15 minutos ácido sulfâmico, fosfórico ou cítrico diluído seguro para níquel (nunca ácido clorídrico ou água sanitária concentrada prolongada, que corroem o revestimento niquelado); (2) escove a cortina plástica a cada 14 dias, circule sanitizante EPA a 200 ppm por 10 minutos e faça triplo enxágue potável.',
          type: 'tip',
          boxText: 'REGRA DO NÍQUEL: Desincruste SEMPRE antes de sanitizar, proíba ácido clorídrico ou cloro forte em placas niqueladas e descarte as 1–2 primeiras levas de gelo.',
        },
        {
          title: '5. Rotina Semanal em Máquinas Portáteis e Pá Externa',
          content: 'Em máquinas portáteis domésticas, desligue da tomada semanalmente, esgote o tampão inferior, lave cesto e pá em água quente com detergente, rode um ciclo de 15–20 minutos com ácido cítrico alimentício diluído (sem cheiro) ou água com vinagre branco em partes iguais (se aprovado pelo manual), escove os cantos da bomba com escova macia, faça 2–3 enxágues com água limpa e seque ao ar. Jamais deixe a pá enterrada no gelo; armazene-a em suporte externo seco.',
          type: 'success',
          boxText: 'REGRA DA PÁ E CUBA: Guarde a pá fora do gelo em suporte seco, drene portáteis toda semana e troque os filtros no prazo.',
        },
      ],
      conclusion: 'Cubos de gelo aparentemente limpos podem abrigar biofilmes densos se evaporadores, cortinas e filtros forem esquecidos. Tratando o gelo como alimento pela norma FDA § 4-602.11, desincrustando com ácidos seguros para níquel antes da desinfecção, guardando a pá fora do depósito e drenando máquinas portáteis semanalmente, elimina-se lodo rosa, mofo preto e Legionella.',
      faqs: [
        {
          question: 'O que é o lodo rosa dentro da máquina de gelo e faz mal à saúde?',
          answer: 'O lodo rosado costuma ser formado por bactérias ambientais como Methylobacterium e Serratia marcescens crescendo em biofilmes EPS frios e úmidos. Embora cargas baixas raramente afetem adultos saudáveis, sua presença indica contaminação junto a Pseudomonas e fungos capazes de causar desconforto gastrointestinal ou infecções em vulneráveis.',
        },
        {
          question: 'Posso usar água sanitária para limpar máquina de gelo portátil ou comercial?',
          answer: 'Tenha cautela extrema. Muitos manuais proíbem água sanitária concentrada porque corrói placas niqueladas e deixa resíduos tóxicos e gosto forte se mal enxaguada. Se usar cloro EPA, utilize apenas diluição própria para contato com alimentos (até 200 ppm) APÓS desincrustar com ácido seguro para níquel e enxágue três vezes.',
        },
        {
          question: 'Ácido cítrico ou vinagre branco é melhor para descalcificar máquina de gelo?',
          answer: 'O ácido cítrico alimentício (ou removedor sulfâmico/fosfórico seguro para níquel) costuma ser superior porque remove o calcário CaCO3 sem deixar cheiro forte nem gosto azedo nas próximas pedras de gelo como faz o vinagre.',
        },
        {
          question: 'Com que frequência limpar máquinas de gelo comerciais e portáteis?',
          answer: 'A norma FDA 4-602.11(E)(4) exige limpeza conforme o fabricante (em geral a cada 30 dias em bares/padarias ou no mínimo a cada 6 meses em cozinhas limpas), além de inspeção da cortina a cada 14 dias. Máquinas portáteis sem dreno devem ser esvaziadas, descalcificadas, enxaguadas 2–3 vezes e secas semanalmente.',
        },
        {
          question: 'Por que o filtro de água às vezes piora o lodo da máquina de gelo?',
          answer: 'Filtros comuns de carvão de 5 micras retiram o cloro livre da rede pública (0,5–1,5 ppm) sem proteção antimicrobiana. Sem troca regular, bactérias proliferam no filtro e no tanque sem cloro; filtros de 0,2 µm com prata bacteriostática evitam esse efeito.',
        },
      ],
      relatedTools: [
        { name: 'Simulador de Biofilmes em Máquinas de Gelo', url: '/pt/tools/commercial-ice-machine-biofilm-modeler/' },
        { name: 'Analisador de Filtros de Água RO e Carvão', url: '/pt/tools/water-filter-efficiency-analyzer/' },
        { name: 'Calculadora de Descalcificação com Ácido Cítrico', url: '/pt/tools/appliance-descaling-calculator/' },
      ],
    },
    'zh-cn': {
      title: '制冰机粉红黏液、黑霉与军团菌生物膜安全指南：FDA 4-602.11 规范、镀镍安全除垢与便携制冰机清洗',
      excerpt: '深度解析为何美国 FDA § 1-201.10 将冰块界定为食品、甲基杆菌与沙雷氏菌粉红黏液及黑霉如何耐寒生长、活性炭滤芯除氯滋菌悖论以及镀镍蒸发板不伤金属除垢消杀流程。',
      intro: '许多家庭与餐饮从业者误以为零度低温能自动杀死冰块里的细菌。事实上，美国食品药品监督管理局（FDA）食品法典（§ 1-201.10）明确将食用冰定义为食品，因为无论是商用制冰机还是家用台式便携制冰机，其持续湿润的蒸发板、塑料阻水帘与循环蓄水盘都是嗜冷性生物膜的温床。掌握粉红黏液菌、黑霉孢子、军团菌生物气溶胶及镀镍安全除垢规程，才能真正守护每一杯冷饮安全。',
      sections: [
        {
          title: '1. 为什么 0°C–4°C 制冰机依然会长出粉红黏液与黑霉？',
          content: '冷冻只会减缓微生物分裂，绝不等于灭菌。制冰机运行中 0°C 至 4°C（32°F–39°F）的富氧流动冷水正适合分泌胞外聚合物（EPS）黏液膜的嗜冷菌群：呈粉红色的甲基杆菌（Methylobacterium）与粘质沙雷氏菌（Serratia marcescens）、铜绿假单胞菌，以及空气中的枝孢霉（Cladosporium）和外瓶霉黑霉。在精酿酒吧和烘焙房，散热风扇吸入空气中的啤酒酵母（Saccharomyces）、乙醇挥发物与面粉颗粒，更会使生物膜滋生速度加快 3 至 4 倍。',
          type: 'warning',
          boxText: 'FDA 食品法规（§ 1-201.10 与 § 4-602.11）：冰块属于食品。储冰桶或水帘出现肉眼可见粉红黏液、黑霉斑块均属直接卫生违规。',
        },
        {
          title: '2. 嗜肺军团菌、热气脱冰生物气溶胶与 ASHRAE 188 标准',
          content: '当冰融水异养菌落总数（HPC）从 EPA 饮用水 500 CFU/mL 限值飙升至 10,000–100,000+ CFU/mL 时可诱发胃肠不适，而更大的隐形威胁来自呼吸道吸入。紧邻高温压缩机（20°C–45°C）的进水软管会让嗜肺军团菌大量扩增；在热气脱冰循环（-5°C 骤升至 +15°C）与冷凝风扇吹拂下，小于 5 µm 的带菌微滴会气溶胶化飘散至吧台与病房空气，因此 CDC 与 ASHRAE Standard 188 将制冰机列为关键水系统控制点。',
          type: 'fact',
          boxText: '应将冰融水菌落数严控在 EPA 500 CFU/mL 以下，医疗与酒店场所必须将制冰机纳入 ASHRAE 188 水质管理计划。',
        },
        {
          title: '3. 活性炭滤芯除氯滋菌悖论与台式便携机死水循环陷阱',
          content: '两大设备盲区最容易酿成污染：第一，普通 5 微米颗粒活性炭滤芯去除了市政自来水中原本起抑菌作用的余氯（0.5–1.5 ppm），自身却不带杀菌功能，导致下游温水接水盘沦为细菌培养皿，必须升级至带银离子抑菌剂和阻垢剂的 0.2 µm 亚微米滤芯；第二，家用台式便携制冰机没有排水管，融化的陈水与脱落皮屑细菌会不断在底部水箱循环往复，若不每周排干清洗将迅速恶臭长霉。',
          type: 'warning',
          boxText: '警示：过期普通炭棒滤芯去氯不杀菌反而助长生物膜！商用机应配 0.2 µm 银离子滤芯，台式便携机必须每周彻底排水。',
        },
        {
          title: '4. 先除水垢再消毒（镀镍安全酸洗 vs. 漂白水腐蚀点蚀）',
          content: '严禁未除垢直接喷洒消毒剂——细菌根系深埋在多孔碳酸钙（CaCO3）水垢微孔中，表面黏液膜会阻挡含氯或季铵盐杀菌剂。清空 100% 存冰后必须执行 NSF/ANSI 12 两阶段流程：第一阶段先循环镀镍安全型氨基磺酸、磷酸或稀释食品级柠檬酸 15 分钟以剥离钙垢（切勿用盐酸或长时间高浓度漂白水浸泡，否则会腐蚀点蚀镀镍铜蒸发盘）；第二阶段每 14 天手刷塑料水帘，运行 200 ppm EPA 食品级杀菌循环 10 分钟后用净水充分漂洗三次。',
          type: 'tip',
          boxText: '护镍铁律：务必先除水垢后杀菌，严禁盐酸或浓漂白水浸泡镀镍盘管，清洗后务必丢弃前 1–2 批新冰。',
        },
        {
          title: '5. 家用便携制冰机每周养护与冰铲桶外干燥存放规则',
          content: '家用台式制冰机请每周断电拔下底部排水塞彻底排空陈水，用热洗洁精水洗净冰篮与冰铲；水箱注入稀释食品级柠檬酸溶液（无刺鼻味且不残留怪味）或等比例白醋水（若说明书允许），运行自清洁/制冰循环 15–20 分钟，用干净软刷刷洗水泵进水口死角，再连续换纯净水冲洗 2–3 轮并彻底风干。最后切记：FDA 规定严禁将冰铲手柄插在食用冰堆里，应悬挂在桶外干燥支架上。',
          type: 'success',
          boxText: '冰铲与水箱铁律：冰铲必须挂在桶外干燥处（严禁埋进冰块），台式便携机每周排水柠檬酸清洗，滤芯按期更换。',
        },
      ],
      conclusion: '晶莹剔透的冰块若遇上久未清洗的蒸发格栅、水帘与普通炭滤芯，照样可能暗藏高密度细菌生物膜。只要依循 FDA § 4-602.11 把冰视作食品管理，坚持先镀镍安全除垢再消毒、冰铲桶外干燥收纳、便携机每周排干清洗，无论餐厅还是家庭都能彻底告别粉红黏液、黑霉与军团菌威胁。',
      faqs: [
        {
          question: '制冰机里面出现的粉红色黏液是什么？有害吗？',
          answer: '制冰机粉红黏液通常由甲基杆菌（Methylobacterium）和粘质沙雷氏菌（Serratia marcescens）等环境及水生菌在冷湿 EPS 生物膜中增殖所致。虽然少量接触未必令健康成人立刻发病，但它标志着铜绿假单胞菌与霉菌已大量定植，可能对老人、儿童或免疫力低下者引发胃肠不适或机会性感染。',
        },
        {
          question: '能直接用 84 消毒液（漂白水）清洗家用或商用制冰机吗？',
          answer: '需极其谨慎。许多原厂说明书明确禁止使用高浓度漂白水，因为次氯酸钠长期浸泡会点蚀镀镍铜蒸发器与金属件，且漂洗不净会残留刺鼻氯气和毒性。若需含氯消毒，只能在镀镍安全酸洗除垢后使用合规稀释的食品接触浓度（≤200 ppm），并执行三次以上净水彻底漂洗。',
        },
        {
          question: '制冰机除水垢用食品级柠檬酸好还是白醋好？',
          answer: '普遍更推荐食品级柠檬酸（或专用镀镍安全氨基磺酸/磷酸除垢剂），因为它既能高效溶解碳酸钙水垢，又不会像白醋那样在塑料管路中残留顽固酸味影响后续冰块口感。',
        },
        {
          question: '商用制冰机和家用台式制冰机多久需要彻底清洗消毒一次？',
          answer: '美国 FDA Food Code § 4-602.11(E)(4) 要求按厂商周期或防长霉频次执行清洗（酒吧与烘焙房通常每 14–30 天，洁净厨房至少每 6 个月），且水帘建议每 14 天刷洗。没有下水管的家用便携台式机应每周排空水箱、除垢漂洗 2–3 次并风干。',
        },
        {
          question: '为什么装了净水滤芯之后制冰机反而更容易长黏液？',
          answer: '普通 5 微米活性炭滤芯在除去自来水余氯（0.5–1.5 ppm）的同时自身没有抑菌功能，超期服役或配合温暖蓄水盘反而会加速细菌增殖。更换为带银离子抑菌晶体与阻垢功能的 0.2 微米亚微米滤芯即可解决。',
        },
      ],
      relatedTools: [
        { name: '商用与家用制冰机生物膜与军团菌模拟器', url: '/zh-cn/tools/commercial-ice-machine-biofilm-modeler/' },
        { name: 'RO 反渗透与活性炭净水器过滤分析仪', url: '/zh-cn/tools/water-filter-efficiency-analyzer/' },
        { name: '厨房电器柠檬酸安全除垢配比计算器', url: '/zh-cn/tools/appliance-descaling-calculator/' },
      ],
    },
    ja: {
      title: '製氷機のピンクぬめり・黒カビ・レジオネラ菌対策：FDA 4-602.11・ニッケル保護酸洗浄・卓上製氷機お手入れガイド',
      excerpt: 'FDA 食品衛生法 § 1-201.10 が氷を食品と定義する理由、メチロバクテリウムのピンクぬめりやクラドスポリウム黒カビ、レジオネラエアロゾルの発生機序、活性炭フィルターの逆効果、ニッケルメッキを傷めない洗浄手順を解説。',
      intro: '「水が凍れば菌も死ぬ」というのは厨房で最も多い誤解の一つです。米国 FDA 食品衛生法（§ 1-201.10）は氷を法的にも「食品」と位置づけています。業務用キューブ製氷機から家庭用の卓上ポータブル製氷機まで、常に冷水が循環する蒸発板・樹脂製水カーテン・排水されない貯水トレイは好冷性バイオフィルムの温床になりやすいため、ピンクぬめりや黒カビ、レジオネラ菌を防ぐ二段階洗浄プロトコルが不可欠です。',
      sections: [
        {
          title: '1. なぜ 0°C〜4°C の製氷機でピンクぬめりや黒カビが繁殖するのか',
          content: '凍結温度は細菌を殺滅せず、増殖速度を遅らせるだけです。製氷機内部では酸素を含む水道水が 0°C〜4°C（32°F–39°F）で循環し続けており、細胞外高分子物質（EPS）の粘液膜を作る好冷性微生物にとって最適な環境となります。代表的な原因菌がピンクぬめりのメチロバクテリウムやセラチア・マルセッセンス、緑膿菌、そして黒カビのクラドスポリウムやエクソフィアラです。バーやベーカリーではビール酵母（サッカロマイセス）やアルコール蒸気・小麦粉粉塵を吸気ファンが吸い込み、粘液増殖が通常の 3〜4 倍に加速します。',
          type: 'warning',
          boxText: 'FDA 食品規定（§ 1-201.10 ＆ § 4-602.11）：氷は食品です。貯氷庫や水カーテンにピンクぬめり・黒カビが見える状態は衛生法違反に直結します。',
        },
        {
          title: '2. レジオネラ菌・離氷ホットガスエアロゾルと ASHRAE 188',
          content: '一般生菌数（HPC）が EPA 飲料水基準 500 CFU/mL を超えて 10,000〜100,000+ CFU/mL に達すると胃腸障害を招きますが、呼吸器感染の脅威はバイオエアロゾル吸入にあります。コンプレッサー付近の温かい給水配管（20°C〜45°C）で増えたレジオネラ菌が、ホットガス離氷（-5°C→+15°C）と冷却ファンの風により 5µm 未満の微細飛沫となって飛散します。そのため CDC や ASHRAE Standard 188 では製氷機を水管理計画（WMP）の重要管理点に指定しています。',
          type: 'fact',
          boxText: '氷融解水は EPA 500 CFU/mL 未満に保ち、医療・宿泊施設の製氷機は ASHRAE 188 水管理計画に必ず組み込んでください。',
        },
        {
          title: '3. 活性炭フィルターの塩素除去パラドックスと卓上型の死水循環',
          content: '衛生悪化を加速させる 2 つの盲点があります。第 1 に、標準的な 5µm 活性炭フィルターはカルキ臭を抜くために水道水の消毒用残留塩素（0.5〜1.5 ppm）まで除去してしまう一方、抗菌力を持たないため下流トレイが細菌培養槽と化します。0.2µm サブミクロン銀イオン抗菌＋スケール抑制フィルターへの更新が有効です。第 2 に、排水管のない家庭用卓上製氷機は溶けた水と剥がれた菌をタンクで繰り返し再循環させるため、毎週排水しないと急速に汚染されます。',
          type: 'warning',
          boxText: '注意：交換遅れの活性炭フィルターは塩素を奪い菌を培養します。業務用は 0.2µm 銀イオンフィルターを、卓上型は週1回の完全排水を徹底してください。',
        },
        {
          title: '4. 殺菌の前に「ニッケル対応酸洗浄」を行う理由と漂白剤リスク',
          content: '白い炭酸カルシウム（CaCO3）水垢の上から消毒剤を掛けても効果はありません。菌根は多孔質のスケール奥深くに隠れ、EPS 粘液が塩素や逆性石鹸を弾くためです。必ず氷を 100% 廃棄してから NSF/ANSI 12 準拠の 2 段階手順を実施してください。（1）ニッケル対応のスルファミン酸・リン酸または希釈クエン酸を 15 分循環しスケールを溶かす（塩酸や濃い塩素系漂白剤の長時間はニッケルメッキ銅板を腐食・孔食させます）。（2）14日ごとに水カーテンを手洗いし、200 ppm 食品接触殺菌剤を 10 分循環させ、飲料水で 3 回すすぎます。',
          type: 'tip',
          boxText: 'ニッケル保護ルール：必ず「酸洗浄でスケール除去 → 殺菌」の順で行い、塩酸や濃漂白剤を避け、清掃後の最初の 1〜2 回の氷は廃棄してください。',
        },
        {
          title: '5. 家庭用卓上製氷機の週次ケアとアイススコップ庫外保管ルール',
          content: '家庭用の小型卓上製氷機は毎週コンセントを抜き、底面の排水栓から水を完全に抜き、バスケットとスコップを中性洗剤で洗います。タンクに食品グレードの希釈クエン酸水（酢と違い臭い移りなし）またはメーカー許可時は等量のホワイトビネガー水を入れ、15〜20 分循環させてポンプ吸込口などを柔らかいブラシで擦り、清水で 2〜3 回すすぎサイクルを回して乾燥させます。なお FDA 規則により、アイススコップの柄を氷の中に埋めるのは厳禁です。必ず庫外の清潔な乾燥ホルダーに保管してください。',
          type: 'success',
          boxText: 'スコップ＆卓上機ルール：スコップは必ず庫外の清潔なホルダーへ保管し、卓上型は週1回排水・クエン酸洗浄・乾燥を実施してください。',
        },
      ],
      conclusion: '透明に見える氷でも、蒸発板・水カーテン・浄水フィルターの手入れを怠れば高濃度のバイオフィルムを含んでいる恐れがあります。FDA § 4-602.11 に沿って氷を食品として扱い、ニッケル対応の酸洗浄を殺菌より先に行い、スコップを庫外管理して卓上機を毎週排水すれば、ピンクぬめり・黒カビ・レジオネラのリスクを根絶できます。',
      faqs: [
        {
          question: '製氷機の中にできるピンク色のぬめりの正体と健康への危険性は？',
          answer: '製氷機のピンクぬめりは、主にメチロバクテリウム属やセラチア・マルセッセンスといった環境・水系細菌が冷湿な EPS バイオフィルムを形成したものです。健康な成人への影響は軽微なことが多いものの、緑膿菌やカビの温床サインであり、免疫力の低い方には胃腸障害や日和見感染のリスクとなります。',
        },
        {
          question: '製氷機の掃除にキッチンハイター（塩素系漂白剤）を使っても大丈夫ですか？',
          answer: '極めて慎重な取り扱いが必要です。多くのメーカーは高濃度の次亜塩素酸ナトリウムがニッケルメッキ蒸発板を腐食させ、すすぎ残しによる塩素臭・薬剤残留の危険があるため禁止しています。使用する場合はニッケル対応酸洗浄の「後」に EPA 認定食品接触濃度（200 ppm 以下）で短時間循環し、3 回以上徹底的にすすいでください。',
        },
        {
          question: '製氷機のスケール除去にはクエン酸とお酢（ホワイトビネガー）のどちらが良いですか？',
          answer: '食品用クエン酸（またはニッケル対応のスルファミン酸・リン酸系専用洗浄剤）のほうが優れています。カルシウム水垢をしっかり溶かしつつ、お酢のように樹脂パーツへ強い酸臭や味が残らないためです。',
        },
        {
          question: '業務用製氷機と家庭用卓上製氷機はどのくらいの頻度で洗浄すべきですか？',
          answer: 'FDA 4-602.11(E)(4) に基づきメーカー指定頻度（バーやパン屋では 14〜30 日ごと、衛生的な厨房でも最低半年ごと）の分解洗浄と、14日ごとの水カーテン点検が推奨されます。排水管のない卓上ポータブル機は毎週完全排水・除垢・2〜3 回のすすぎ・乾燥を行ってください。',
        },
        {
          question: '浄水器をつけると製氷機のぬめりがかえって増えることがあるのはなぜですか？',
          answer: '標準的な 5µm 活性炭フィルターが水道水の残留塩素（0.5–1.5 ppm）を取り除く一方で抗菌機能がないため、交換遅れのカートリッジや水槽で雑菌が急増するためです。銀イオン抗菌付きの 0.2µm サブミクロンフィルターに交換することで防げます。',
        },
      ],
      relatedTools: [
        { name: '業務用・卓上製氷機バイオフィルム＆レジオネラモデラー', url: '/ja/tools/commercial-ice-machine-biofilm-modeler/' },
        { name: 'RO逆浸透＆活性炭浄水器アナライザー', url: '/ja/tools/water-filter-efficiency-analyzer/' },
        { name: '調理家電クエン酸スケール除去計算機', url: '/ja/tools/appliance-descaling-calculator/' },
      ],
    },
  },
  {
    slug: 'washing-raw-chicken-sink-splatter-aerosol-usda-safety-guide',
    date: '2026-11-29',
    readTime: {
      en: '7 min read',
      es: '7 min de lectura',
      pt: '7 min de leitura',
      'zh-cn': '7 分钟阅读',
      ja: '約7分で読めます',
    },
    author: {
      en: 'IsItKitchenSafe',
      es: 'Equipo Editorial IsItKitchenSafe',
      pt: 'Equipe Editorial IsItKitchenSafe',
      'zh-cn': '厨房安全指南编辑部',
      ja: 'キッチン安全チェッカー編集部',
    },
    en: {
      title: 'Why You Should Never Wash Raw Chicken: USDA 3-Foot Aerosol Splatter Study, 60% Sink Contamination & Safe Kitchen Sanitizing',
      excerpt: 'Inside USDA FSIS observational kitchen research: 60% of raw poultry washers contaminated their sink, 14% failed cleanup, and 26% transferred Salmonella/Campylobacter to salad lettuce across a 3-foot splatter radius.',
      intro: 'Rinsing raw chicken, turkey, or beef under the kitchen faucet remains one of cooking’s most stubborn habits—yet public health data from the U.S. Department of Agriculture (USDA FSIS) and the Centers for Disease Control and Prevention (CDC) proves washing raw meat does not remove pathogens and actively sprays invisible bacteria across your kitchen. Understanding the 3-foot splatter radius, why acid or salt rinses fail, and how 73.9°C (165°F) thermal lethality works protects every meal from Campylobacter and Salmonella.',
      sections: [
        {
          title: '1. The USDA FSIS Sink Study: 60% Contamination & 26% Salad Transfer',
          content: 'In a controlled USDA Food Safety and Inspection Service (FSIS) observational test-kitchen study tracking cooks preparing poultry and fresh salad, washing raw chicken caused dramatic cross-contamination: 60% of participants who rinsed raw poultry in the sink left viable bacteria behind in the sink basin. Even more alarming, among those who tried to clean and sanitize the sink afterward, 14% still harbored lingering bacteria on sink surfaces. Ultimately, 26% of raw-poultry washers accidentally transferred raw chicken bacteria directly onto ready-to-eat salad lettuce.',
          type: 'warning',
          boxText: 'USDA OBSERVATION: 60% of cooks who washed raw poultry left bacteria in their sink, 14% failed sink cleanup, and 26% contaminated ready-to-eat salad greens.',
        },
        {
          title: '2. The 3-Foot (1-Meter) Aerosol & Droplet Splatter Physics',
          content: 'Running tap water striking slippery poultry skin fragments into high-velocity micro-droplets and bio-aerosols carrying Campylobacter, Salmonella, Staphylococcus aureus, Listeria, and E. coli. USDA and food-protection splash experiments demonstrate droplets travel up to 3 feet (roughly 1 meter) radially from the faucet basin—landing invisibly on faucet handles, dish drying racks, clean plates, spice jars, kitchen towels, and nearby cutting boards.',
          type: 'fact',
          boxText: 'Faucet splash aerosols carry Campylobacter and Salmonella up to 3 feet (~1 meter) away—contaminating drying racks, towels, and faucet handles invisibly.',
        },
        {
          title: '3. Why Vinegar, Lemon Juice & Saltwater Brine Washes Do Not Sterilize Meat',
          content: 'Many home cooks ask whether soaking raw chicken in vinegar, lime juice, or saltwater safely eliminates bacteria if running water sprays. Food microbiology testing confirms quick acid or salt rinses only alter surface flavor slightly and cannot eradicate bacteria embedded inside feather follicles, skin folds, or muscle crevices—while still creating hazardous contaminated sink wastewater when poured down the drain. Only heat achieves validated pathogen reduction.',
          type: 'warning',
          boxText: 'MYTH DEBUNKED: Brief vinegar, lemon, or saltwater baths do not kill Salmonella or Campylobacter in skin crevices—and pouring out the soak still contaminates your sink.',
        },
        {
          title: '4. The 73.9°C (165°F) Thermal Kill & Produce-First Prep Order',
          content: 'Every major foodborne pathogen on raw poultry (Salmonella, Campylobacter, Listeria) is reliably destroyed when cooked to a safe minimum internal temperature verified by a digital probe thermometer: 165°F (73.9°C) for all poultry (whole, ground, breasts, thighs), 160°F (71.1°C) for ground beef/pork, and 145°F (62.8°C) with a 3-minute rest for whole cuts of beef, pork, or fish. To eliminate cross-contamination: (1) Always wash and chop raw salads and ready-to-eat produce FIRST before touching raw meat packages; (2) Pat excess surface moisture off raw chicken directly over its tray with disposable paper towels and discard straight into the trash.',
          type: 'tip',
          boxText: 'SAFE SEQUENCE: Prep salads and produce FIRST, blot excess poultry moisture with disposable paper towels (never rinse under a tap), and cook poultry to 165°F (73.9°C).',
        },
        {
          title: '5. Proper Two-Step Sink & Cutting Board Decontamination (Never Mix Cleaners)',
          content: 'If raw meat juices drip into your sink, refrigerator shelf, or countertop, rinsing with water alone is insufficient. Follow the USDA two-step rule: Step 1, wash the entire sink basin, drain strainer, faucet handles, and surrounding 3-foot counter zone with hot soapy water to strip fats and proteins; Step 2, apply a registered kitchen sanitizer (such as diluted household bleach solution per label—roughly 1 tablespoon liquid chlorine bleach per gallon of water—air-dried or rinsed after contact time). CRITICAL SAFETY RULE: NEVER mix chlorine bleach with white vinegar, lemon juice, or ammonia, because acid + bleach releases toxic chlorine gas and ammonia + bleach releases lethal chloramine vapors.',
          type: 'success',
          boxText: 'NEVER MIX BLEACH + VINEGAR: Clean raw-meat drips with hot dish soap first, then sanitize separately with properly diluted bleach—never combine bleach with vinegar or ammonia.',
        },
      ],
      conclusion: 'Skipping the tap rinse is one of the fastest, highest-impact food-safety upgrades any kitchen can make. By prepping produce first, blotting raw chicken dry with disposable paper towels if needed, cooking poultry to 165°F (73.9°C), and sanitizing meat-contact sinks safely without mixing incompatible chemicals, you eliminate the 3-foot splatter zone entirely.',
      faqs: [
        {
          question: 'Does washing raw chicken actually remove Salmonella or Campylobacter?',
          answer: 'No. USDA FSIS and CDC testing confirm rinsing raw poultry under water does not kill or remove bacteria reliably; instead, splashing faucet droplets aerosolize Campylobacter and Salmonella up to 3 feet (1 meter) across sinks, counters, and nearby foods.',
        },
        {
          question: 'Is it safe to wash raw chicken in vinegar, lemon juice, or lime water?',
          answer: 'No. Brief acidic or saltwater washes do not sterilize bacteria trapped inside chicken skin folds or muscle tissue, and pouring the contaminated soak liquid into the sink still spreads raw meat pathogens across the drain and counter.',
        },
        {
          question: 'What temperature kills Salmonella and Campylobacter in chicken?',
          answer: 'Cook all poultry—whole birds, breasts, thighs, wings, and ground poultry—to an internal temperature of 165°F (73.9°C) measured in the thickest part with an instant-read food thermometer.',
        },
        {
          question: 'How should I dry chicken skin for crispy roasting without washing it?',
          answer: 'Blot raw chicken gently with disposable paper towels right inside its package or on a dedicated prep plate, immediately throw the soiled towels in the trash, and wash your hands with warm soap and water for 20 seconds.',
        },
        {
          question: 'How do I sanitize a kitchen sink after raw poultry juices drip into it?',
          answer: 'Wash the basin, strainer, and faucet handles thoroughly with hot soapy water first to remove organic residue, rinse, and then apply a kitchen sanitizer (such as properly diluted bleach water) separately—never mix bleach with vinegar or dish soap containing ammonia.',
        },
      ],
      relatedTools: [
        { name: 'Refrigerator Raw Meat Cross-Contamination Modeler', url: '/tools/refrigerator-cross-contamination-modeler/' },
        { name: 'USDA Safe Internal Cooking Temperature Chart', url: '/tools/internal-cooking-temp-chart/' },
        { name: 'Kitchen Cleaner Mixing Danger Checker', url: '/tools/cleaner-mixing-danger-checker/' },
      ],
    },
    es: {
      title: 'Por Qué Nunca Debe Lavar el Pollo Crudo: Estudio USDA de Salpicaduras a 1 Metro, 60% de Contaminación en Fregaderos y Desinfección Segura',
      excerpt: 'Datos del estudio observacional del USDA FSIS: el 60% de quienes lavaron pollo crudo contaminaron su fregadero, el 14% falló al limpiarlo y el 26% transfirió Salmonella y Campylobacter a ensaladas en un radio de 90 cm.',
      intro: 'Enjuagar el pollo o la carne cruda bajo el grifo sigue siendo una costumbre muy extendida, pero la evidencia del Departamento de Agricultura de EE. UU. (USDA FSIS) y los CDC demuestra que lavar carne cruda no elimina patógenos y pulveriza bacterias invisibles por toda la cocina. Conocer el radio de salpicadura de 1 metro (3 pies), por qué fallan los lavados con limón o vinagre y cómo actúa la cocción a 73,9°C (165°F) protege cada comida.',
      sections: [
        {
          title: '1. Estudio USDA FSIS en Fregaderos: 60% Contaminado y 26% en Ensaladas',
          content: 'En un estudio observacional controlado del USDA FSIS con cocineros preparando aves crudas y ensalada fresca, enjuagar el pollo generó una contaminación cruzada alarmante: el 60% de quienes lavaron pollo crudo dejaron bacterias viables en el fregadero. Aún más grave, entre quienes intentaron limpiar y desinfectar después, el 14% siguió reteniendo bacterias activas en el fregadero, y el 26% terminó transfiriendo bacterias del pollo directamente a la lechuga lista para comer.',
          type: 'warning',
          boxText: 'DATO USDA: El 60% de quienes lavaron pollo crudo contaminaron el fregadero, el 14% conservó bacterias tras limpiarlo y el 26% contaminó la ensalada.',
        },
        {
          title: '2. Física del Aerosol y Salpicaduras de hasta 1 Metro (3 Pies)',
          content: 'El chorro del grifo al impactar sobre la piel resbaladiza del pollo se fragmenta en microgotas rápidas y bioaerosoles con Campylobacter, Salmonella, Staphylococcus aureus, Listeria y E. coli. Las pruebas de salpicadura demuestran que estas gotículas viajan hasta 3 pies (~1 metro) alrededor del fregadero, depositándose de forma invisible sobre el grifo, el escurreplatos, paños de cocina, frascos de especias y tablas limpias.',
          type: 'fact',
          boxText: 'Las gotas del grifo lanzan Campylobacter y Salmonella hasta ~1 metro (3 pies) de distancia, contaminando grifos, paños y vajilla seca.',
        },
        {
          title: '3. Por Qué Vinagre, Limón o Salmuera No Esterilizan el Pollo Crudo',
          content: 'Muchos cocineros preguntan si remojar el pollo en vinagre, jugo de limón o agua con sal mata las bacterias sin salpicar. La microbiología demuestra que estos baños ácidos o salinos breves no destruyen las bacterias alojadas en folículos de plumas ni pliegues musculares, y al verter el líquido contaminado por el fregadero igual esparcen patógenos en el desagüe.',
          type: 'warning',
          boxText: 'MITO DESMENTIDO: Los baños breves con vinagre, limón o sal no eliminan Salmonella ni Campylobacter y contaminan el fregadero al desechar el líquido.',
        },
        {
          title: '4. Muerte Térmica a 73,9°C (165°F) y Orden Seguro de Preparación',
          content: 'Todos los patógenos del pollo crudo mueren de forma fiable al cocinar hasta la temperatura interna mínima verificada con termómetro digital: 73,9°C (165°F) en todas las aves (pechugas, muslos, carne picada), 71,1°C (160°F) en carnes picadas rojas y 62,8°C (145°F) más 3 minutos de reposo en cortes enteros o pescado. Para evitar contaminación cruzada: (1) lave y corte SIEMPRE primero las ensaladas y vegetales crudos antes de abrir envases de carne; (2) si desea piel crujiente, seque con papel de cocina desechable directo al cubo de basura.',
          type: 'tip',
          boxText: 'SECUENCIA SEGURA: Prepare primero frutas y ensaladas, seque el pollo con papel desechable (nunca bajo el grifo) y cocine a ≥73,9°C (165°F).',
        },
        {
          title: '5. Desinfección en 2 Pasos del Fregadero (Nunca Mezcle Lejía y Vinagre)',
          content: 'Si caen jugos de carne cruda en el fregadero o encimera, enjuagar con agua sola no basta. Aplique la regla USDA en 2 pasos: Paso 1, lave el fregadero, desagüe, grifo y un radio de 1 metro con agua caliente y jabón lavavajillas para retirar grasas y proteínas; Paso 2, aplique un desinfectante de cocina aprobado (como lejía diluida según etiqueta: aprox. 1 cucharada por galón de agua). REGLA CRÍTICA: NUNCA mezcle lejía con vinagre, limón ni amoníaco, ya que generan gas cloro o cloraminas letales.',
          type: 'success',
          boxText: 'NO MEZCLE LEJÍA + VINAGRE: Lave primero con jabón caliente y luego desinfecte con lejía diluida por separado; jamás combine lejía con ácidos o amoníaco.',
        },
      ],
      conclusion: 'Dejar de lavar el pollo bajo el grifo es una de las mejoras más eficaces y sencillas en seguridad alimentaria. Preparando vegetales primero, secando la piel con papel desechable, alcanzando los 73,9°C (165°F) internos y desinfectando el fregadero sin mezclar químicos peligrosos, eliminará por completo el radio de contaminación de 1 metro.',
      faqs: [
        {
          question: '¿Lavar el pollo crudo elimina la Salmonella o el Campylobacter?',
          answer: 'No. Los estudios del USDA FSIS y CDC confirman que el agua del grifo no limpia las bacterias de la carne; al contrario, proyecta gotículas y aerosoles con Salmonella y Campylobacter hasta 1 metro (3 pies) de distancia por toda la encimera.',
        },
        {
          question: '¿Es seguro lavar el pollo con limón, vinagre o agua con sal?',
          answer: 'No. Los remojos breves con ácido cítrico, vinagre o sal no esterilizan bacterias escondidas en poros de la piel ni tejidos internos, y vaciar ese agua contaminada en el fregadero sigue diseminando patógenos.',
        },
        {
          question: '¿A qué temperatura mueren las bacterias del pollo crudo?',
          answer: 'Cocine todas las aves (enteras, pechugas, muslos, alitas y pollo molido) hasta que el centro alcance 73,9°C (165°F) medidos con un termómetro digital de lectura instantánea.',
        },
        {
          question: '¿Cómo seco la piel del pollo para asarlo crujiente sin lavarlo?',
          answer: 'Presione suavemente la superficie con papel absorbente de cocina desechable sobre su bandeja, tire el papel directamente a la basura y lávese las manos con agua tibia y jabón durante 20 segundos.',
        },
        {
          question: '¿Cómo desinfecto el fregadero tras derrames de pollo crudo?',
          answer: 'Lave primero el seno, colador y manijas del grifo con agua caliente y jabón, aclare y aplique después una dilución desinfectante segura (como lejía alimentaria diluida) por separado. Nunca mezcle lejía con vinagre ni amoníaco.',
        },
      ],
      relatedTools: [
        { name: 'Simulador de Contaminación Cruzada en el Frigorífico', url: '/es/tools/refrigerator-cross-contamination-modeler/' },
        { name: 'Tabla USDA de Temperaturas Internas Seguras', url: '/es/tools/internal-cooking-temp-chart/' },
        { name: 'Verificador de Mezclas Peligrosas de Limpiadores', url: '/es/tools/cleaner-mixing-danger-checker/' },
      ],
    },
    pt: {
      title: 'Por Que Nunca Lavar Frango Cru: Estudo USDA de Respingos a 1 Metro, 60% de Contaminação na Pia e Higienização Segura',
      excerpt: 'Resultados do estudo observacional do USDA FSIS: 60% de quem lavou frango cru contaminou a pia, 14% manteve bactérias após limpar e 26% transferiu Salmonella/Campylobacter para a salada num raio de 90 cm.',
      intro: 'Enxaguar frango ou carnes cruas na torneira continua sendo um hábito comum nas cozinhas, mas levantamentos do USDA FSIS e do CDC comprovam que lavar carne crua não elimina patógenos e espalha gotículas microscópicas pela cozinha inteira. Entender o raio de respingo de ~1 metro (3 pés), por que banhos de limão ou vinagre falham e como a cocção a 73,9°C (165°F) garante segurança protege cada refeição.',
      sections: [
        {
          title: '1. O Estudo USDA FSIS na Pia: 60% Contaminado e 26% na Salada',
          content: 'Em um estudo observacional controlado do USDA FSIS com cozinheiros preparando frango cru e salada fresca, lavar as aves causou contaminação cruzada expressiva: 60% dos participantes que lavaram frango na pia deixaram bactérias viáveis no bojo. Entre os que tentaram lavar e sanitizar a pia em seguida, 14% ainda mantinham bactérias residuais, e 26% acabaram transferindo bactérias do frango cru diretamente para as folhas de salada prontas para o consumo.',
          type: 'warning',
          boxText: 'DADO USDA: 60% de quem lavou frango cru deixou bactérias na pia, 14% falhou na limpeza posterior e 26% contaminou a salada pronta.',
        },
        {
          title: '2. Física do Aerossol e Respingos de até 1 Metro (3 Pés)',
          content: 'O jato da torneira ao bater na pele escorregadia do frango fragmenta-se em microgotículas velozes e bioaerossóis com Campylobacter, Salmonella, Staphylococcus aureus, Listeria e E. coli. Experimentos mostram que essas gotículas viajam até 3 pés (~1 metro) de distância ao redor da pia, atingindo invisivelmente registros da torneira, escorredor de louças, panos de prato, potes de temperos e tábuas limpas.',
          type: 'fact',
          boxText: 'Respingos da torneira lançam Campylobacter e Salmonella por até ~1 metro (3 pés), contaminando escorredores, panos e torneiras de forma invisível.',
        },
        {
          title: '3. Por Que Vinagre, Limão e Salmoura Não Esterilizam Carne Crua',
          content: 'Muitas pessoas perguntam se deixar o frango de molho em vinagre, limão ou água com sal elimina bactérias sem usar o jato da torneira. A microbiologia mostra que banhos ácidos ou salinos rápidos não erradicam bactérias alojadas em folículos da pele ou dobras musculares — e despejar o caldo contaminado na pia continua espalhando patógenos pelo ralo.',
          type: 'warning',
          boxText: 'MITO DERRUBADO: Molhos curtos de vinagre, limão ou sal não eliminam Salmonella nem Campylobacter e ainda contaminam a pia ao escorrer o líquido.',
        },
        {
          title: '4. Eliminação Térmica a 73,9°C (165°F) e Ordem Segura de Preparo',
          content: 'Todos os patógenos das aves cruas são destruídos com segurança ao atingir a temperatura interna mínima verificada com termômetro culinário: 73,9°C (165°F) para todas as aves, 71,1°C (160°F) para carnes moídas e 62,8°C (145°F) com 3 minutos de descanso para cortes inteiros ou peixes. Para evitar contato cruzado: (1) higienize e corte SEMPRE primeiro saladas e vegetais crus antes de abrir embalagens de carne; (2) para pele crocante, seque com papel-toalha descartável e jogue direto no lixo.',
          type: 'tip',
          boxText: 'ORDEM SEGURA: Prepare primeiro vegetais e saladas, seque o frango com papel-toalha descartável (nunca na torneira) e asse até 73,9°C (165°F).',
        },
        {
          title: '5. Sanitização em 2 Etapas da Pia (Jamais Misture Água Sanitária e Vinagre)',
          content: 'Se sucos de carne crua pingarem na pia ou bancada, apenas enxaguar com água não resolve. Siga a regra USDA em 2 etapas: Etapa 1, lave o bojo da pia, ralo, torneira e 1 metro ao redor com água quente e detergente para remover gordura e proteínas; Etapa 2, aplique sanitizante apropriado (como solução diluída de água sanitária conforme rótulo — cerca de 1 colher de sopa por galão de água). REGRA CRÍTICA: NUNCA misture água sanitária com vinagre, limão ou amônia, pois libera gás cloro ou cloraminas letais.',
          type: 'success',
          boxText: 'NÃO MISTURE ÁGUA SANITÁRIA + VINAGRE: Lave primeiro com detergente e água quente e sanitizar depois separadamente com cloro diluído.',
        },
      ],
      conclusion: 'Abandonar a lavagem de frango cru na torneira é uma das mudanças mais simples e eficientes para evitar intoxicação alimentar. Preparando saladas antes, secando com papel descartável se necessário, cozinhando aves até 73,9°C (165°F) e higienizando a pia sem misturas químicas perigosas, você elimina toda a zona de respingo de 1 metro.',
      faqs: [
        {
          question: 'Lavar frango cru na pia realmente remove Salmonella ou Campylobacter?',
          answer: 'Não. Testes do USDA FSIS e CDC provam que a água corrente não limpa essas bactérias; pelo contrário, projeta gotículas e aerossóis com Campylobacter e Salmonella a até 1 metro (3 pés) sobre pias, bancadas e alimentos vizinhos.',
        },
        {
          question: 'É seguro lavar frango cru com limão, vinagre ou salmoura?',
          answer: 'Não. Enxágues rápidos em ácido ou sal não esterilizam bactérias presas na pele ou tecido muscular, e descartar o líquido contaminado na pia continua espalhando patógenos no ralo e nas superfícies.',
        },
        {
          question: 'Qual temperatura elimina Salmonella e Campylobacter do frango?',
          answer: 'Cozinhe todas as aves (peito, coxa, inteiro ou moído) até atingir 73,9°C (165°F) no ponto mais espesso, conferido com termômetro culinário digital.',
        },
        {
          question: 'Como deixar a pele do frango seca para assar crocante sem lavar?',
          answer: 'Pressione papel-toalha descartável suavemente sobre a pele dentro da própria assadeira ou prato exclusivo, descarte o papel direto no lixo e lave as mãos com água morna e sabão por 20 segundos.',
        },
        {
          question: 'Como higienizar a pia após contato com caldo de frango cru?',
          answer: 'Lave primeiro o bojo, ralo e torneira com água quente e detergente, enxágue e aplique depois uma solução sanitizante (como água sanitária diluída) separadamente — nunca misture cloro com vinagre ou amônia.',
        },
      ],
      relatedTools: [
        { name: 'Simulador de Contaminação Cruzada na Geladeira', url: '/pt/tools/refrigerator-cross-contamination-modeler/' },
        { name: 'Tabela USDA de Temperaturas Internas Seguras', url: '/pt/tools/internal-cooking-temp-chart/' },
        { name: 'Verificador de Mistura Perigosa de Produtos de Limpeza', url: '/pt/tools/cleaner-mixing-danger-checker/' },
      ],
    },
    'zh-cn': {
      title: '为什么绝不能在水龙头下洗生鸡肉：USDA 1米飞溅气溶胶研究、60%水槽污染率与安全消杀规程',
      excerpt: '解析美国农业部 USDA FSIS 实测研究：洗生鸡肉者 60% 污染了水槽，14% 在清洗消毒后仍残留活菌，26% 将沙门氏菌与弯曲杆菌跨界污染至 1 米（3 英尺）外的即食沙拉生菜。',
      intro: '买回生鸡肉、鸭肉或猪肉先放在水龙头下冲洗，是许多家庭厨房沿袭多年的习惯。然而美国农业部食品安全检验局（USDA FSIS）与疾控中心（CDC）的权威实验证实：水洗生肉根本无法冲走致病菌，反而会把隐形细菌水雾喷洒到厨房各处。认清 1 米（3 英尺）飞溅扩散半径、酸洗泡盐水无效真相以及 73.9°C (165°F) 高温灭菌规律，才能切断交叉污染。',
      sections: [
        {
          title: '1. USDA 水槽实测数据：60% 水槽污染率与 26% 沙拉跨界中招',
          content: '在 USDA FSIS 开展的受控观察性厨房测试中，研究人员追踪了志愿者同时处理生鸡肉与新鲜沙拉的过程：在水龙头下冲洗生鸡肉的人群中，高达 60% 在厨房水槽内遗留了活菌；更令人警觉的是，在自认为已经清洗消毒水槽的参与者中，仍有 14% 没能彻底清除水槽内残菌；最终共有 26% 的洗鸡肉者意外将生禽肉致病菌转移到了即食生菜沙拉上。',
          type: 'warning',
          boxText: 'USDA 实测警告：60% 洗生鸡肉者污染了自家水槽，14% 在事后刷洗后仍残存致病菌，26% 把细菌沾到了即食沙拉生菜上。',
        },
        {
          title: '2. 3 英尺（约 1 米）水雾飞溅与生物气溶胶物理扩散半径',
          content: '自来水柱冲击滑腻的生鸡皮表面时，会瞬间破碎成高速飞溅微滴与含菌生物气溶胶，裹挟空肠弯曲杆菌（Campylobacter）、沙门氏菌、金黄色葡萄球菌、李斯特菌及大肠杆菌。飞溅物理实验证明，肉眼看不见的含菌水滴最远可飞散至距水槽 3 英尺（约 1 米）范围——悄无声息地落满水龙头把手、沥水碗架、干净餐盘、调味罐、擦手毛巾与相邻切菜板。',
          type: 'fact',
          boxText: '水龙头水花可将弯曲杆菌与沙门氏菌抛射到约 1 米（3 英尺）外，悄然污染沥水碗架、擦手巾与水龙头开关。',
        },
        {
          title: '3. 为什么醋洗、柠檬汁或淡盐水浸泡同样不能给生肉灭菌？',
          content: '不少厨友会问：既然自来水冲会溅得到处都是，改用白醋、青柠汁或盐水浸泡洗鸡肉总安全了吧？食品微生物学实验表明，短时间酸液或盐水浸泡只能轻微改变肉表风味，根本无法杀灭潜藏在毛囊孔与肌肉褶皱中的细菌；而且在把泡肉污水倒进下水道时，同样会严重污染水槽与台面。唯有充分加热烹煮才能可靠灭菌。',
          type: 'warning',
          boxText: '误区澄清：短时间醋泡、柠檬汁或盐水搓洗不能杀死藏在鸡皮褶皱里的沙门氏菌与弯曲杆菌，倒掉泡水照样污染水槽。',
        },
        {
          title: '4. 73.9°C (165°F) 中心高温杀菌与“先生菜、后生肉”动线',
          content: '所有附着在生禽肉上的主要致病菌（沙门氏菌、弯曲杆菌、李斯特菌），在使用食物探针温度计测得核心达到法定最低温度后均可彻底消灭：所有禽肉（整鸡、鸡胸、鸡腿、鸡肉馅）需达 73.9°C（165°F），猪牛绞肉需达 71.1°C（160°F），整块猪牛鱼肉需达 62.8°C（145°F）并静置 3 分钟。彻底防交叉污染的黄金顺序：（1）碰任何生肉包装前，先洗净并切完生食沙拉与蔬果；（2）如需烤出脆皮吸干水分，直接在包装盒或专用盘内用一次性厨房纸按压擦干并立即丢入垃圾桶。',
          type: 'tip',
          boxText: '安全先后顺序：永远先处理蔬果和凉拌菜；可用厨房纸按干鸡皮（切勿开水龙头冲洗）并丢入垃圾桶；鸡肉中心温度须达 73.9°C (165°F)。',
        },
        {
          title: '5. 生肉污染水槽的两步清洗消毒法（严禁混用漂白水与白醋）',
          content: '若生肉血水不慎滴进水槽或台面，只用清水冲洗远远不够。请执行 USDA 两步法：第一步，先用热洗洁精水彻底刷洗整个水槽、地漏滤网、水龙头开关以及周围 1 米台面，剥离油脂与蛋白质污垢；第二步，冲净后再单独喷洒厨房消毒剂（如按说明稀释的含氯漂白水——约每加仑水配 1 汤匙家用液体氯漂白水，保持湿润作用时间后晾干或冲净）。生死警示：严禁将含氯漂白水与白醋、柠檬汁或含氨清洁剂混用，否则会瞬时释放剧毒氯气或氯胺！',
          type: 'success',
          boxText: '严禁漂白水混白醋：沾染生肉汁后先用热洗洁精水去油，再单独用合规稀释氯水消毒——切勿将漂白水与白醋、柠檬或氨水混用。',
        },
      ],
      conclusion: '放弃“开水龙头洗生鸡肉”是家庭厨房性价比最高的食品安全升级。坚持先切蔬果沙拉、用一次性厨房纸擦干表面、禽肉中心温度烤熟至 73.9°C (165°F)，并在沾污后采用不相克的两步消毒法清理水槽，即可彻底消除这 1 米细菌飞溅隐患。',
      faqs: [
        {
          question: '在水龙头下冲洗生鸡肉真的能洗掉沙门氏菌或弯曲杆菌吗？',
          answer: '不能。USDA FSIS 与 CDC 研究证实，自来水冲洗既洗不掉也杀不死肉表细菌，反而会把含有弯曲杆菌与沙门氏菌的水花气溶胶喷溅至周围约 1 米（3 英尺）范围的水槽、餐具与台面上。',
        },
        {
          question: '改用白醋、柠檬汁或淡盐水清洗生鸡肉安全吗？',
          answer: '依然不够安全。短暂的酸水或盐水浸泡无法杀灭藏在鸡皮毛孔与肌理深处的致病菌，而且把浸泡后的生肉污水倒入下水道时仍会污染整个水槽与滤网。',
        },
        {
          question: '鸡肉要煮到多少度才能彻底杀死沙门氏菌和弯曲杆菌？',
          answer: '用食物探针温度计测得最厚肉芯达到 73.9°C（165°F）即可（整鸡、鸡胸、鸡腿及鸡肉糜均适用）。',
        },
        {
          question: '不洗鸡肉的话，烤鸡或煎鸡皮怎么吸干表面水分？',
          answer: '直接在生肉托盘或专用生食盘内用一次性厨房纸巾轻轻按压吸干水汽，随后立刻将湿纸巾扔进带盖垃圾桶，并用温肥皂水认真洗手 20 秒。',
        },
        {
          question: '生鸡肉血水滴进厨房水槽后该如何正确消毒？',
          answer: '先用热水配洗洁精把水槽内壁、滤网与水龙头开关刷洗干净去除蛋白质与油脂，冲净后再单独使用合规稀释的含氯消毒液等厨房杀菌剂消毒，切忌将漂白水与白醋或氨水混合。',
        },
      ],
      relatedTools: [
        { name: '冰箱生肉交叉污染与气溶胶模拟器', url: '/zh-cn/tools/refrigerator-cross-contamination-modeler/' },
        { name: 'USDA 肉类安全内部烹饪温度查询表', url: '/zh-cn/tools/internal-cooking-temp-chart/' },
        { name: '厨房清洁剂混用有毒气体危险检查器', url: '/zh-cn/tools/cleaner-mixing-danger-checker/' },
      ],
    },
    ja: {
      title: '生鶏肉を水道で洗ってはいけない科学的理由：USDA 90cm 飛沫エアロゾル調査・シンク汚染率 60% と安全殺菌手順',
      excerpt: '米国農務省 USDA FSIS 実験が示した衝撃事実：生肉を洗った調理者の 60% がシンクを汚染、14% が清掃後も菌を残存、26% が約 90cm（3フィート）先の生サラダへカンピロバクター等を拡散させました。',
      intro: '調理前に生の鶏肉や精肉をキッチンの水道水で洗い流す習慣は根強いものの、米国農務省食品安全検査局（USDA FSIS）および米国疾病予防管理センター（CDC）の実験は「水洗いは食中毒菌を落とせないばかりか、目に見えない細菌を台所中に噴霧するだけ」であると結論付けています。約 90cm（3フィート）に及ぶ飛沫の物理、お酢・レモン洗い無効の理由、73.9°C (165°F) 加熱殺菌の原則を詳しく解説します。',
      sections: [
        {
          title: '1. USDA FSIS シンク実験：60% がシンク汚染、26% がサラダへ二次汚染',
          content: '生の鶏肉と生野菜サラダを並行して調理する人を観察した USDA FSIS の実地テストキッチン研究では、水洗いによる深刻な交差汚染が確認されました。生の鶏肉をシンクで洗った参加者の 60% がシンク槽内に細菌を残存させ、その後シンクを洗浄・除菌しようと試みた人のうち 14% でもなおシンク表面に細菌が生き残っていました。最終的に、鶏肉を洗った人の 26% がすぐ食べるレタスサラダへ生鶏肉の細菌を付着させてしまいました。',
          type: 'warning',
          boxText: 'USDA 観測結果：生鶏肉を洗った人の 60% がシンクに菌を残し、14% は洗浄後も菌が残存、26% がそのまま食べるサラダを汚染しました。',
        },
        {
          title: '2. 半径 90cm（3フィート）へ拡散する水道水飛沫・エアロゾルの物理',
          content: '水道の水流が滑りやすい鶏皮の表面に当たると、カンピロバクター、サルモネラ菌、黄色ブドウ球菌、リステリア菌、大腸菌を含んだ微小水滴やバイオエアロゾルが高速で弾き飛ばされます。実験により、これらの飛沫はシンクから半径約 90cm（3フィート / 約 1m）まで飛び散り、蛇口ハンドル、水切りカゴの皿、ふきん、スパイス瓶、隣のまな板へ目に見えない形で付着することが実証されています。',
          type: 'fact',
          boxText: '蛇口の水ハネはカンピロバクターやサルモネラ菌を約 90cm〜1m 先まで飛ばし、清潔な食器カゴやタオルを気づかぬうちに汚染します。',
        },
        {
          title: '3. お酢・レモン果汁・塩水洗いでも生肉を殺菌できない理由',
          content: '「流水ではなくお酢やレモン汁、塩水に漬けて洗えば菌が死ぬのでは」という疑問もよく挙げられます。食品微生物学上、短時間の酸や塩水洗いでは毛穴や筋繊維の隙間に潜む細菌を死滅させることはできず、むしろ使用後の汚染された漬け汁をシンクへ流す際に排水口や周囲を汚染してしまいます。確実な殺菌手段は加熱のみです。',
          type: 'warning',
          boxText: '誤解に注意：短時間のお酢・レモン・塩水洗いでは皮膚の隙間のカンピロバクターやサルモネラ菌は死滅せず、排水時にシンクを汚染します。',
        },
        {
          title: '4. 73.9°C (165°F) 加熱殺菌と「生野菜が先・生肉が後」の下ごしらえ順',
          content: '鶏肉表面や内部の食中毒菌は、調理用中心温度計で安全な目標温度まで加熱すれば確実に死滅します：鶏・七面鳥など家禽類全般（ひき肉含む）は 73.9°C（165°F）、牛豚ひき肉は 71.1°C（160°F）、牛豚魚の一枚肉は 62.8°C（145°F）＋3分休ませ（日本厚労省は中心 75°C 1分間以上）。交差汚染を防ぐ手順：（1）生肉のパックを開ける「前」にサラダ用野菜をすべて洗い終えること；（2）皮をパリッと焼くため水気を取りたい時は、トレイの上で使い捨てキッチンペーパーで押さえて拭き取り、即座にゴミ箱へ捨てます。',
          type: 'tip',
          boxText: '安全手順：生野菜サラダを必ず「先に」準備し、生鶏肉は水洗いせずキッチンペーパーで水気を拭き取って捨て、中心 73.9°C (165°F) 以上に加熱してください。',
        },
        {
          title: '5. シンクの正しい 2段階除菌（塩素系漂白剤とお酢の混ぜるな危険）',
          content: '生肉のドリップがシンクや調理台に落ちた場合は、水流しだけでは不十分です。USDA 2段階ルールに従い、第 1 に温かい食器用洗剤水でシンク全体、排水口バスケット、蛇口ハンドル、周辺 1m をしっかり洗って脂とタンパク質を落とし、第 2 にキッチン用除菌剤（適切な濃度に希釈した塩素系漂白剤など）を単独で使用してください。厳禁事項：塩素系漂白剤とお酢・レモン・アンモニアを混ぜると有毒な塩素ガス・クロラミンが発生するため絶対に同時使用しないでください。',
          type: 'success',
          boxText: '塩素×酸は絶対厳禁：まず熱い石鹸水で洗ってから、希釈した塩素系除菌剤を「単独で」使用してください。お酢やアンモニアとの混用は厳禁です。',
        },
      ],
      conclusion: '「生鶏肉を水道で洗わない」というルールを取り入れるだけで、家庭での食中毒リスクは劇的に下がります。生野菜を先に下ごしらえし、水気はキッチンペーパーで拭き取り、中心温度 73.9°C (165°F) 以上（国内推奨 75°C 1分）でしっかり加熱し、汚れたシンクを安全な手順で除菌することで 90cm 飛沫ゾーンを完全に断ち切れます。',
      faqs: [
        {
          question: '生の鶏肉を水道水で洗うとサルモネラ菌やカンピロバクターは落ちますか？',
          answer: 'いいえ。USDA FSIS と CDC の研究により、水洗いでは細菌を除去できないどころか、水しぶきとエアロゾルが菌を半径約 90cm〜1m（3フィート）の範囲のシンク、ふきん、隣り合う食材へ拡散させることが判明しています。',
        },
        {
          question: 'お酢やレモン汁、塩水で鶏肉を洗うなら安全ですか？',
          answer: '安全とは言えません。短時間の酸や塩水では鶏皮の毛穴や筋線維の奥の細菌を殺菌できず、洗った後の水をシンクに流す際に周囲を汚染するリスクが残ります。',
        },
        {
          question: '鶏肉のカンピロバクターやサルモネラ菌は何°C で死滅しますか？',
          answer: '鶏肉の最も厚い部分の中心温度が USDA 基準の 73.9°C (165°F) に達すれば安全に死滅します（日本の厚生労働省基準では中心部 75°C で 1分間以上の加熱が推奨されています）。',
        },
        {
          question: '鶏肉を洗わずに皮をパリッと焼くための下処理は？',
          answer: 'パックや専用皿の上で使い捨てのペーパータオルを軽く押し当てて余分なドリップを拭き取り、ペーパーをそのままゴミ箱へ捨ててから石鹸と温水で 20 秒間手を洗ってください。',
        },
        {
          question: '生鶏肉のドリップがシンクに落ちた後の正しい消毒方法は？',
          answer: 'まず熱い石鹸・洗剤水でシンク内壁・ゴミ受け・蛇口レバーを洗って有機物を落とし、すすいだ後にキッチン用除菌剤（希釈した塩素系漂白剤など）を単独で使用してください。塩素系漂白剤とお酢やアンモニアは絶対に混ぜないでください。',
        },
      ],
      relatedTools: [
        { name: '冷蔵庫 生肉交差汚染＆エアロゾルモデラー', url: '/ja/tools/refrigerator-cross-contamination-modeler/' },
        { name: 'USDA 食肉安全調理温度チャート', url: '/ja/tools/internal-cooking-temp-chart/' },
        { name: 'キッチン洗剤 混ぜるな危険チェッカー', url: '/ja/tools/cleaner-mixing-danger-checker/' },
      ],
    },
  },
  {
    slug: 'rice-inorganic-arsenic-excess-water-cooking-fda-efsa-guide',
    date: '2026-11-29',
    readTime: {
      en: '8 min read',
      es: '8 min de lectura',
      pt: '8 min de leitura',
      'zh-cn': '8 分钟阅读',
      ja: '約8分で読めます',
    },
    author: {
      en: 'IsItKitchenSafe',
      es: 'Equipo Editorial IsItKitchenSafe',
      pt: 'Equipe Editorial IsItKitchenSafe',
      'zh-cn': '厨房安全指南编辑部',
      ja: 'キッチン安全チェッカー編集部',
    },
    en: {
      title: 'Inorganic Arsenic in Rice: Why Rinsing Fails, FDA 6:1–10:1 Excess-Water Boiling (40%–60% Drop), EU 2023/465 Limits & Enriched Nutrient Trade-Offs',
      excerpt: 'Why paddy rice absorbs inorganic arsenic, why cold rinsing removes almost none, how pasta-style 6:1–10:1 boiling removes 40%–60% (and 50%–70% of enriched vitamins), EU 2023/465 limits (100–250 ppb), and Bacillus cereus cooling rules.',
      intro: 'Rice is a global dietary staple, yet unlike wheat or oats, rice grows in flooded paddy fields that allow plant roots to absorb soil-bound inorganic arsenic efficiently. Decades of testing by the U.S. Food and Drug Administration (FDA) and the European Food Safety Authority (EFSA) clarify what actually cuts exposure in a home kitchen—showing why cold raw rinsing barely helps, how pasta-style excess-water cooking eliminates 40% to 60% of inorganic arsenic, and where enriched-vitamin trade-offs and leftover Bacillus cereus cooling rules fit in.',
      sections: [
        {
          title: '1. Why Rice Concentrates Inorganic Arsenic & Global Regulatory Caps',
          content: 'Flooded paddy conditions mobilize inorganic arsenic—a toxic carcinogen linked to long-term cardiovascular, developmental, and skin-lesion risks—allowing rice grains to accumulate roughly 10 times more inorganic arsenic than other cereal grains. Under Commission Regulation (EU) 2023/465, Europe enforces binding maximum levels: 0.15 mg/kg (150 ppb) for non-parboiled milled white rice, 0.25 mg/kg (250 ppb) for parboiled and husked brown rice (which retains outer bran layers where arsenic concentrates), 0.10 mg/kg (100 ppb) for infant/young-child rice foods, and 0.30 mg/kg (300 ppb) for rice crackers and waffles. In the U.S., the FDA sets an action level of 100 ppb (0.1 ppm) specifically for infant rice cereal.',
          type: 'warning',
          boxText: 'REGULATORY BENCHMARKS: EU 2023/465 caps white rice at 150 ppb, brown/parboiled rice at 250 ppb, and infant rice products at 100 ppb (matching the FDA infant rice cereal action level).',
        },
        {
          title: '2. Why Rinsing Raw Rice Before Cooking Removes Minimal Arsenic',
          content: 'Many home cooks rinse raw rice three or four times hoping to wash away arsenic alongside surface starch. FDA laboratory analyses prove that cold raw-rice washing removes starch dust but has a minimal effect on inorganic arsenic bound inside the grain endosperm and bran layers. In contrast, rinsing raw rice DOES strip away 50% to 70% of water-soluble added iron, folate, niacin, and thiamine sprayed onto enriched white rice.',
          type: 'fact',
          boxText: 'FDA TESTING FACT: Cold rinsing raw rice removes almost no inorganic arsenic while washing off 50%–70% of sprayed-on B vitamins and iron in enriched white rice.',
        },
        {
          title: '3. Pasta-Style Excess-Water Boiling (6:1 to 10:1): 40%–60% Arsenic Reduction',
          content: 'According to FDA food-safety research, cooking rice like pasta—boiling 1 cup of rice in 6 to 10 cups of potable low-arsenic water until tender and draining off the excess cooking water—reduces inorganic arsenic content by 40% to 60% across rice varieties. Because brown rice concentrates more inorganic arsenic in its intact bran layer (up to ~250 ppb EU limit vs. 150 ppb white) and is not coated with synthetic vitamin sprays, excess-water boiling is particularly practical for plain brown rice, infant grains, and households eating rice daily.',
          type: 'tip',
          boxText: 'PASTA METHOD: Boil 1 part rice in 6–10 parts low-arsenic water and drain thoroughly to cut inorganic arsenic by 40%–60%—best suited for unenriched brown or high-intake rice.',
        },
        {
          title: '4. The Enriched White Rice Vitamin Trade-Off & Choosing Safer Varieties',
          content: 'Excess-water draining comes with a documented nutritional trade-off: FDA studies show boiling and draining enriched white or parboiled rice also strips 50% to 70% of fortified iron, folate, thiamine, and niacin. Balance arsenic reduction with nutrition by: (1) Alternating rice with low-arsenic grains (oats, quinoa, barley, buckwheat, farro), especially for infants and toddlers whose intake per kilogram body weight is highest; (2) Using low-arsenic cooking water verified via certified NSF/ANSI 58 Reverse Osmosis filters if you rely on private well water; and (3) Choosing aromatic basmati or sushi/jasmine varieties grown in lower-arsenic regions when cooking by absorption.',
          type: 'fact',
          boxText: 'NUTRIENT BALANCE: Rotating grains (quinoa, oats, barley) and filtering well water with NSF/ANSI 58 RO cuts arsenic exposure without sacrificing fortified folate and iron.',
        },
        {
          title: '5. Never Leave Drained or Boiled Rice Out: Preventing Bacillus cereus Toxin',
          content: 'Whether cooked by absorption or excess-water boiling, draining hot cooked rice creates moist, neutral-pH starch ideal for heat-resistant Bacillus cereus spores ("fried rice syndrome"). Never cool a hot pot or colander of cooked rice at room temperature for hours—spores germinate between 4°C and 60°C (40°F–140°F) and produce heat-stable emetic cereulide toxin that reheating cannot destroy. Spread leftover rice in shallow containers (<2 inches deep) and refrigerate at ≤4°C (≤40°F) within 2 hours (1 hour if kitchen air exceeds 32°C / 90°F), eating leftovers within 3 to 4 days.',
          type: 'success',
          boxText: 'COOLING RULE: Refrigerate cooked rice in shallow containers within 2 hours (1 hour above 32°C / 90°F) to block Bacillus cereus cereulide toxin.',
        },
      ],
      conclusion: 'Cutting inorganic arsenic in rice relies on cooking chemistry rather than cold pre-rinses. Boiling brown or high-intake rice in 6:1 to 10:1 excess water and draining drops inorganic arsenic by 40% to 60%, while rotating grains for infants, using low-arsenic filtered water, and rapidly chilling leftover rice within 2 hours keeps both heavy-metal exposure and Bacillus cereus risks thoroughly controlled.',
      faqs: [
        {
          question: 'Does washing raw rice before cooking remove arsenic?',
          answer: 'No. FDA research shows rinsing raw rice before cooking removes very little inorganic arsenic (which sits inside the grain and bran), while stripping away 50%–70% of surface-fortified B vitamins and iron on enriched white rice.',
        },
        {
          question: 'How much arsenic does boiling rice in excess water (pasta method) remove?',
          answer: 'Cooking rice in 6 to 10 parts water to 1 part rice and draining off the cooking water reduces inorganic arsenic by 40% to 60%, according to FDA analytical studies.',
        },
        {
          question: 'Does brown rice have more inorganic arsenic than white rice?',
          answer: 'Yes. Because arsenic accumulates in the outer bran layer removed during white rice milling, brown rice typically contains higher inorganic arsenic (reflected in EU Regulation 2023/465 limits of 250 ppb for brown rice vs. 150 ppb for white rice).',
        },
        {
          question: 'What is the FDA and EU arsenic limit for baby rice cereal?',
          answer: 'Both the U.S. FDA action level for infant rice cereal and the European Union Regulation (EU) 2023/465 limit for infant and young-child rice foods are set at 100 parts per billion (0.10 mg/kg).',
        },
        {
          question: 'How long can cooked rice sit on the counter before refrigerating?',
          answer: 'Under USDA FSIS rules, refrigerate cooked rice in shallow containers within 2 hours (or within 1 hour if ambient room temperature exceeds 90°F / 32°C) to prevent Bacillus cereus spores from producing heat-stable cereulide toxin.',
        },
      ],
      relatedTools: [
        { name: 'Kitchenware & Food Toxic Leaching Scorecard', url: '/tools/toxic-leaching-scorecard/' },
        { name: 'RO & Carbon Water Filter Efficiency Analyzer', url: '/tools/water-filter-efficiency-analyzer/' },
        { name: 'USDA Leftover Shelf-Life Countdown Calculator', url: '/tools/leftover-shelf-life-calculator/' },
      ],
    },
    es: {
      title: 'Arsénico Inorgánico en el Arroz: Por Qué Enjuagar No Sirve, Cocción FDA 6:1–10:1 (Baja 40%–60%), Límites UE 2023/465 y Nutrientes',
      excerpt: 'Por qué el arroz de inundación absorbe arsénico inorgánico, por qué lavarlo en crudo apenas reduce el metal, cómo hervirlo como pasta (6:1–10:1) elimina 40%–60%, límites UE 2023/465 (100–250 ppb) y enfriado contra Bacillus cereus.',
      intro: 'El arroz alimenta a más de la mitad del planeta, pero su cultivo en campos inundados facilita la absorción radicular de arsénico inorgánico del suelo. Décadas de análisis de la FDA estadounidense y la Autoridad Europea de Seguridad Alimentaria (EFSA) revelan qué métodos caseros funcionan de verdad: enjuagar el grano en crudo apenas sirve, cocerlo con exceso de agua como pasta elimina entre el 40% y el 60% del arsénico inorgánico, y conviene equilibrar vitaminas enriquecidas y enfriado rápido.',
      sections: [
        {
          title: '1. Por Qué el Arroz Concentra Arsénico Inorgánico y Límites Legales',
          content: 'Los arrozales anegados movilizan arsénico inorgánico —un contaminante tóxico asociado a cáncer, alteraciones cardiovasculares y lesiones cutáneas—, haciendo que el arroz acumule alrededor de 10 veces más arsénico que otros cereales. El Reglamento (UE) 2023/465 impone límites máximos estrictos: 0,15 mg/kg (150 ppb) para arroz blanco molido no vaporizado, 0,25 mg/kg (250 ppb) para arroz integral y vaporizado (el arsénico se concentra en el salvado externo), 0,10 mg/kg (100 ppb) para alimentos infantiles con arroz y 0,30 mg/kg (300 ppb) para tortitas de arroz. En EE. UU., la FDA fija 100 ppb (0,1 ppm) para cereales infantiles de arroz.',
          type: 'warning',
          boxText: 'LÍMITES OFICIALES: El Reglamento UE 2023/465 limita el arroz blanco a 150 ppb, el integral/vaporizado a 250 ppb y los productos infantiles a 100 ppb (igual que la FDA).',
        },
        {
          title: '2. Por Qué Lavar el Arroz Crudo Apenas Elimina Arsénico',
          content: 'Muchos cocineros enjuagan el arroz crudo tres o cuatro veces esperando arrastrar el arsénico con el almidón superficial. Sin embargo, los análisis de la FDA demuestran que el lavado en crudo tiene un efecto mínimo sobre el arsénico inorgánico atrapado dentro del endospermo y el salvado, pero sí arrastra entre el 50% y el 70% del hierro, ácido fólico, niacina y tiamina añadidos en arroz blanco enriquecido.',
          type: 'fact',
          boxText: 'DATO FDA: Lavar arroz crudo casi no reduce el arsénico inorgánico, pero elimina el 50%–70% de vitaminas B y hierro añadidos en arroz blanco enriquecido.',
        },
        {
          title: '3. Cocción Tipo Pasta con Exceso de Agua (6:1 a 10:1): Reduce 40%–60%',
          content: 'Según estudios analíticos de la FDA, cocer el arroz como pasta —hirviendo 1 parte de arroz en 6 a 10 partes de agua potable baja en arsénico y escurriendo todo el líquido sobrante— reduce el contenido de arsénico inorgánico entre un 40% y un 60%. Dado que el arroz integral retiene mayor cantidad en su salvado (hasta ~250 ppb frente a 150 ppb en blanco) y no lleva rociado sintético de vitaminas, este método resulta ideal para arroz integral o dietas con consumo diario.',
          type: 'tip',
          boxText: 'MÉTODO PASTA: Hierva 1 parte de arroz en 6–10 partes de agua baja en arsénico y escurra al terminar para eliminar 40%–60% del arsénico inorgánico.',
        },
        {
          title: '4. Balance con Vitaminas Enriquecidas y Rotación de Cereales',
          content: 'Escurrir el exceso de agua implica un compromiso nutricional documentado por la FDA: también elimina entre el 50% y el 70% del hierro, folato, tiamina y niacina fortificados en arroz blanco o vaporizado enriquecido. Equilibre ambos factores: (1) alterne el arroz con avena, quinoa, cebada, trigo sarraceno o farro, especialmente en bebés y niños pequeños (el grupo con mayor exposición por peso corporal); (2) use agua filtrada por Ósmosis Inversa certificada NSF/ANSI 58 si depende de agua de pozo.',
          type: 'fact',
          boxText: 'EQUILIBRIO NUTRICIONAL: Alternar granos (quinoa, avena, cebada) y usar agua purificada por ósmosis inversa NSF 58 minimiza el arsénico sin perder hierro ni folato.',
        },
        {
          title: '5. No Deje el Arroz Cocido a Temperatura Ambiente: Evite Bacillus cereus',
          content: 'Tanto si lo cuece por absorción como escurrido en exceso de agua, el arroz cocido húmedo es un medio perfecto para esporas resistentes de Bacillus cereus ("síndrome del arroz frito"). Nunca deje ollas o coladores enfriando horas en la encimera: entre 4°C y 60°C germinan esporas y producen toxina emética cereulida termoestable que no se destruye al recalentar. Extienda el arroz sobrante en envases poco profundos (<5 cm) y refrigere a ≤4°C en menos de 2 horas (1 hora si la cocina supera 32°C), consumiéndolo en 3–4 días.',
          type: 'success',
          boxText: 'REGLA DE ENFRIADO: Refrigere el arroz cocido en recipientes bajos antes de 2 horas (1 hora sobre 32°C) para bloquear la toxina cereulida de Bacillus cereus.',
        },
      ],
      conclusion: 'Reducir el arsénico inorgánico en el arroz depende de la técnica de cocción, no del lavado en crudo. Hervir el arroz integral o de consumo frecuente en proporción 6:1–10:1 y escurrir elimina el 40%–60% del arsénico; rotar cereales en niños pequeños, usar agua baja en arsénico y refrigerar sobras antes de 2 horas protege contra metales pesados y Bacillus cereus.',
      faqs: [
        {
          question: '¿Lavar el arroz crudo bajo el grifo elimina el arsénico?',
          answer: 'No. Los análisis de la FDA confirman que enjuagar el grano crudo reduce mínimamente el arsénico inorgánico interno, pero sí lava entre el 50% y el 70% de las vitaminas B y hierro agregados al arroz blanco enriquecido.',
        },
        {
          question: '¿Cuánto arsénico elimina hervir el arroz con exceso de agua como pasta?',
          answer: 'Cocer 1 parte de arroz en 6 a 10 partes de agua y escurrir el líquido sobrante reduce el arsénico inorgánico entre un 40% y un 60% según estudios de la FDA.',
        },
        {
          question: '¿El arroz integral tiene más arsénico inorgánico que el arroz blanco?',
          answer: 'Sí. El arsénico se acumula en la capa externa del salvado que se retira al pulir el arroz blanco; por ello la normativa UE 2023/465 fija un tope de 250 ppb para arroz integral frente a 150 ppb para blanco.',
        },
        {
          question: '¿Cuál es el límite legal de arsénico en cereales infantiles de arroz?',
          answer: 'Tanto el nivel de acción de la FDA en EE. UU. como el límite del Reglamento (UE) 2023/465 para alimentos infantiles a base de arroz están fijados en 100 partes por mil millones (0,10 mg/kg).',
        },
        {
          question: '¿Cuánto tiempo puede quedar el arroz cocido fuera de la nevera?',
          answer: 'Según normas USDA FSIS, debe refrigerarse en envases poco profundos en menos de 2 horas (o 1 hora si la temperatura ambiente supera 32°C / 90°F) para evitar que Bacillus cereus forme toxina termoestable.',
        },
      ],
      relatedTools: [
        { name: 'Evaluador de Riesgo Tóxico y Lixiviación en Cocina', url: '/es/tools/toxic-leaching-scorecard/' },
        { name: 'Analizador de Filtros de Agua RO y Carbón', url: '/es/tools/water-filter-efficiency-analyzer/' },
        { name: 'Calculadora USDA de Caducidad de Sobras', url: '/es/tools/leftover-shelf-life-calculator/' },
      ],
    },
    pt: {
      title: 'Arsênio Inorgânico no Arroz: Por Que Lavar Falha, Cozimento FDA 6:1–10:1 (Cai 40%–60%), Limites UE 2023/465 e Nutrientes',
      excerpt: 'Por que o arroz alagado absorve arsênio inorgânico, por que lavar cru mal reduz o metal, como ferver em excesso de água (6:1–10:1) elimina 40%–60% (e 50%–70% das vitaminas enriquecidas), tetos UE 2023/465 e resfriamento Bacillus cereus.',
      intro: 'O arroz é base alimentar mundial, mas diferente do trigo ou da aveia, o cultivo em várzeas inundadas faz as raízes absorverem facilmente o arsênio inorgânico do solo. Décadas de testes laboratoriais da FDA americana e da Autoridade Europeia para a Segurança dos Alimentos (EFSA) mostram o que realmente funciona na cozinha: lavar o grão cru quase não ajuda, ferver como macarrão em excesso de água remove 40% a 60% do arsênio inorgânico, mas pede atenção a nutrientes enriquecidos e resfriamento rápido.',
      sections: [
        {
          title: '1. Por Que o Arroz Concentra Arsênio Inorgânico e Limites Oficiais',
          content: 'Áreas alagadas mobilizam arsênio inorgânico — contaminante cancerígeno associado a riscos cardiovasculares, de desenvolvimento e lesões de pele — levando o arroz a acumular cerca de 10 vezes mais arsênio que outros cereais. O Regulamento (UE) 2023/465 fixa limites rígidos: 0,15 mg/kg (150 ppb) para arroz branco polido não parboilizado, 0,25 mg/kg (250 ppb) para arroz integral e parboilizado (o arsênio concentra-se no farelo), 0,10 mg/kg (100 ppb) para alimentos infantis de arroz e 0,30 mg/kg (300 ppb) para biscoitos/waffles de arroz. Nos EUA, a FDA adota nível de ação de 100 ppb (0,1 ppm) em cereal de arroz infantil.',
          type: 'warning',
          boxText: 'TETOS REGULATÓRIOS: A norma UE 2023/465 limita arroz branco a 150 ppb, integral/parboilizado a 250 ppb e alimentos infantis a 100 ppb (igual à FDA).',
        },
        {
          title: '2. Por Que Lavar Arroz Cru Antes de Cozinhar Quase Não Remove Arsênio',
          content: 'Muitas pessoas lavam o arroz cru várias vezes tentando retirar arsênio com o amido solto. Contudo, ensaios da FDA comprovam que a lavagem a frio tem efeito mínimo sobre o arsênio inorgânico retido dentro do endosperma e do farelo — porém remove entre 50% e 70% do ferro, ácido fólico, niacina e tiamina adicionados no arroz branco enriquecido.',
          type: 'fact',
          boxText: 'DADO FDA: Lavar arroz cru quase não reduz arsênio inorgânico, mas arrasta 50%–70% das vitaminas B e ferro pulverizados no arroz branco enriquecido.',
        },
        {
          title: '3. Método Macarrão (Água em Excesso 6:1 a 10:1): Queda de 40%–60%',
          content: 'Segundo pesquisas analíticas da FDA, cozinhar o arroz como massa — fervendo 1 parte de arroz em 6 a 10 partes de água potável pobre em arsênio até ficar macio e escorrendo toda a água restante — reduz o arsênio inorgânico de 40% a 60% em diversas variedades. Como o arroz integral acumula mais arsênio no farelo (até ~250 ppb contra 150 ppb do branco) e não recebe pulverização sintética de vitaminas, esse método é ideal para arroz integral ou consumo diário intenso.',
          type: 'tip',
          boxText: 'MÉTODO MASSA: Ferva 1 medida de arroz em 6–10 medidas de água limpa e escorra bem para eliminar 40%–60% do arsênio inorgânico.',
        },
        {
          title: '4. O Equilíbrio das Vitaminas Enriquecidas e Rotação de Grãos',
          content: 'Escorrer excesso de água traz uma perda nutricional documentada pela FDA: reduz também em 50% a 70% ferro, folato, tiamina e niacina adicionados ao arroz branco ou parboilizado fortificado. Equilibre segurança e nutrição: (1) alterne arroz com aveia, quinoa, cevada, trigo-sarraceno ou farro — essencial para bebês e crianças pequenas; (2) utilize água filtrada por Osmose Reversa NSF/ANSI 58 se depender de poço artesiano; e (3) priorize variedades aromáticas basmati ou jasmim de regiões com menor arsênio no solo.',
          type: 'fact',
          boxText: 'EQUILÍBRIO: Alternar grãos (quinoa, aveia, cevada) e filtrar água de poço com Osmose Reversa NSF 58 reduz arsênio sem sacrificar ferro e folato.',
        },
        {
          title: '5. Não Deixe Arroz Cozido Fora da Geladeira: Previna Bacillus cereus',
          content: 'Seja cozido por absorção ou escorrido em excesso de água, o arroz cozido úmido é ideal para esporos resistentes de Bacillus cereus ("síndrome do arroz frito"). Jamais deixe a panela ou escorredor esfriando por horas na pia: entre 4°C e 60°C, os esporos germinam e produzem toxina cereulida termoestável que o reaquecimento não destrói. Espalhe sobras em potes rasos (<5 cm) e leve à geladeira (≤4°C) em até 2 horas (1 hora acima de 32°C), consumindo em 3–4 dias.',
          type: 'success',
          boxText: 'REGRA DE RESFRIAMENTO: Refrigere arroz cozido em potes rasos em até 2 horas (1 hora acima de 32°C) para impedir a toxina cereulida de Bacillus cereus.',
        },
      ],
      conclusion: 'Diminuir o arsênio inorgânico no arroz depende da química do cozimento, e não de lavar o grão cru. Ferver arroz integral ou frequente em proporção 6:1–10:1 de água e escorrer corta 40%–60% do arsênio, enquanto alternar cereais para crianças, filtrar água de poço e refrigerar sobras em até 2 horas protege contra metais pesados e Bacillus cereus.',
      faqs: [
        {
          question: 'Lavar o arroz cru antes de cozinhar remove o arsênio?',
          answer: 'Não. Estudos da FDA mostram que enxaguar arroz cru remove muito pouco arsênio inorgânico interno, ao mesmo tempo que retira 50%–70% das vitaminas B e ferro aplicados na superfície do arroz branco enriquecido.',
        },
        {
          question: 'Quanto arsênio sai ao cozinhar arroz em excesso de água (tipo macarrão)?',
          answer: 'Cozinhar 1 parte de arroz em 6 a 10 partes de água e escorrer o líquido excedente reduz o arsênio inorgânico em 40% a 60%, segundo pesquisas da FDA.',
        },
        {
          question: 'O arroz integral tem mais arsênio inorgânico do que o arroz branco?',
          answer: 'Sim. Como o arsênio concentra-se na película externa do farelo removida no polimento do arroz branco, o arroz integral apresenta níveis mais altos (refletidos no teto europeu UE 2023/465 de 250 ppb contra 150 ppb no branco).',
        },
        {
          question: 'Qual é o limite da FDA e da UE para arsênio em cereal infantil de arroz?',
          answer: 'Tanto o nível de ação da FDA nos EUA quanto o limite máximo do Regulamento (UE) 2023/465 para alimentos infantis à base de arroz são de 100 partes por bilhão (0,10 mg/kg).',
        },
        {
          question: 'Quanto tempo o arroz cozido pode ficar fora da geladeira?',
          answer: 'Pelas normas USDA FSIS, refrigere em recipientes rasos em até 2 horas (ou 1 hora se o ambiente passar de 32°C / 90°F) para evitar que esporos de Bacillus cereus produzam toxina termoestável.',
        },
      ],
      relatedTools: [
        { name: 'Calculadora de Risco Tóxico e Lixiviação em Utensílios', url: '/pt/tools/toxic-leaching-scorecard/' },
        { name: 'Analisador de Filtros de Água RO e Carvão', url: '/pt/tools/water-filter-efficiency-analyzer/' },
        { name: 'Calculadora USDA de Validade de Sobras', url: '/pt/tools/leftover-shelf-life-calculator/' },
      ],
    },
    'zh-cn': {
      title: '大米中的无机砷：为什么生淘洗无效、FDA 6:1–10:1 过量水煮倒汤降砷 40%–60%、欧盟 2023/465 限值与营养权衡',
      excerpt: '解析水稻为何富集无机砷、冷水淘洗为何几乎降不了砷、像煮意面一样用 6:1–10:1 水煮倒汤如何去除 40%–60% 无机砷（与流失 50%–70% 强化维生素的权衡）、欧盟 2023/465 限值及蜡样芽孢杆菌冷却守则。',
      intro: '稻米是半数以上人口的主食，但与小麦、燕麦不同，水稻生长在淹水田中，导致稻根极易吸收土壤中的无机砷。美国 FDA 与欧洲食品安全局（EFSA）数十年实验室检测澄清了厨房操作的真相：冷水反复淘洗生米几乎无法除去米粒内部砷元素，而像煮意面一样用过量清水煮沸再倒掉多余米汤可减少 40%–60% 的无机砷——但同时也涉及强化营养素流失与剩饭防“炒饭综合征”快速冷却规则。',
      sections: [
        {
          title: '1. 为什么大米易富集无机砷及欧盟 (EU) 2023/465 / FDA 限值',
          content: '淹水稻田土壤环境会活化无机砷——这种毒理学一类致癌物与长期心血管、发育及皮肤病变相关，使稻米富集的无机砷约为其他谷物的 10 倍。欧盟委员会条例 (EU) 2023/465 制定了严格的法定最高限量：非蒸谷精白米 0.15 mg/kg（150 ppb），蒸谷米与糙米 0.25 mg/kg（250 ppb，因砷主要富集在未打磨掉的米糠麸皮层），婴幼儿米制品 0.10 mg/kg（100 ppb），米饼米果 0.30 mg/kg（300 ppb）。美国 FDA 同样对婴幼儿米粉设定了 100 ppb（0.1 ppm）行动限量。',
          type: 'warning',
          boxText: '法定红线：欧盟 (EU) 2023/465 规定白米无机砷上限 150 ppb、糙米/蒸谷米 250 ppb、婴幼儿米制品 100 ppb（与美国 FDA 婴幼儿米粉标准一致）。',
        },
        {
          title: '2. 为什么煮前冷水淘洗生米几乎不能降低无机砷',
          content: '许多家庭煮饭前习惯反复淘洗三四遍，指望顺便洗掉重金属。但 FDA 实验室测定明确显示，生米冷水淘洗只能冲走表面淀粉碎屑，对结合在胚乳与米糠层内部的无机砷几乎无效；相反，若购买的是强化营养白米，生洗或过度过水会洗掉 50% 至 70% 喷涂在米粒表面的铁、叶酸、烟酸和硫胺素（维生素 B1）。',
          type: 'fact',
          boxText: 'FDA 实测结论：冷水淘洗生米几乎降不了无机砷，却会冲掉强化白米表面 50%–70% 的水溶性 B 族维生素与铁。',
        },
        {
          title: '3. 意面式过量水煮沥汤法（水米比 6:1–10:1）：降砷 40%–60%',
          content: 'FDA 食品安全研究表明，采用类似煮意大利面的做法——按 6 至 10 份低砷洁净水配 1 份大米煮沸至熟，随后彻底倒掉多余米汤——可将各类大米中的无机砷含量大幅降低 40% 至 60%。由于保留完整米糠层的糙米无机砷含量显著高于精白米（欧盟限值高达 250 ppb vs 白米 150 ppb）且通常未经人工喷涂强化维生素，过量水煮沥汤法尤其适合频繁吃糙米或婴幼儿家庭采用。',
          type: 'tip',
          boxText: '过水沥汤法：用 6–10 倍低砷清水煮沸 1 份大米并滤干米汤，可削减 40%–60% 无机砷，特别适用于非强化糙米或高频率主食大米。',
        },
        {
          title: '4. 强化白米营养流失权衡与谷物轮换策略',
          content: '过量水煮倒汤并非全无代价：FDA 研究发现，该做法同样会让强化白米和强化蒸谷米流失 50% 至 70% 的添加铁、叶酸、烟酸与维生素 B1。最佳厨房平衡策略包括：（1）与低砷谷物（燕麦、藜麦、大麦、荞麦、斯佩耳特小麦）轮换搭配，尤其是单位体重摄入量最高的婴幼儿；（2）若依赖农村自备井水，先通过 NSF/ANSI 58 认证 RO 反渗透滤芯过滤饮用水中的砷再煮饭；（3）采用常规焖煮时优先选购低砷产地的巴斯马蒂香米或茉莉香米。',
          type: 'fact',
          boxText: '营养与减毒平衡：轮换藜麦、燕麦、大麦等谷物，并用 NSF 58 反渗透净水煮饭，既能大幅降砷又不损失铁与叶酸摄入。',
        },
        {
          title: '5. 沥干煮熟的米饭切勿室温久放：谨防蜡样芽孢杆菌毒素',
          content: '无论是常规焖饭还是过水沥汤煮出的米饭，湿润中性淀粉都是耐热蜡样芽孢杆菌（Bacillus cereus，“炒饭综合征”）芽孢的理想培养基。绝不可将热米饭或沥水筛留在厨房室温冷却数小时——芽孢在 4°C–60°C 区间迅速萌发并分泌耐热呕吐毒素（Cereulide），事后回锅爆炒或微波加热也无法破坏。务必将剩余米饭分装进浅盘（厚度 <5 厘米），在出锅 2 小时内（室温 >32°C 时缩短至 1 小时内）放入 ≤4°C 冰箱冷藏，并在 3–4 天内吃完。',
          type: 'success',
          boxText: '安全冷却红线：煮熟米饭须在 2 小时内（32°C 以上高温天限 1 小时内）浅盒分装冷藏于 ≤4°C，防止耐热蜡样芽孢杆菌产毒。',
        },
      ],
      conclusion: '降低大米中的无机砷靠的是高温水煮沥汤化学原理，而非冷水淘洗。将糙米或高频食用的大米按 6:1–10:1 过量清水煮熟倒汤可减少 40%–60% 无机砷，配合多样化谷物轮换、低砷滤水以及出锅 2 小时内快速冷藏剩饭，即可全面把控重金属与微生物双重风险。',
      faqs: [
        {
          question: '煮饭前用冷水多淘洗几次大米能洗掉砷吗？',
          answer: '不能。FDA 研究证实，生米淘洗对去除米粒内部的无机砷效果极微，反而会洗掉强化白米表面 50%–70% 的 B 族维生素与铁。',
        },
        {
          question: '用 6:1 到 10:1 过量清水煮饭再倒汤能去掉多少无机砷？',
          answer: '依据 FDA 实验测定，按水米比 6:1 至 10:1 煮熟后彻底滤除多余米汤，可去除 40% 至 60% 的无机砷。',
        },
        {
          question: '糙米的无机砷含量真的比精白米更高吗？',
          answer: '是的。因为无机砷主要聚集在米粒外层的米糠麸皮中，打磨去皮的白米砷含量更低；欧盟法规 (EU) 2023/465 对糙米上限设定为 250 ppb，白米则为 150 ppb。',
        },
        {
          question: '美国 FDA 与欧盟对婴儿米粉的无机砷限值是多少？',
          answer: '美国 FDA 婴幼儿米粉行动限量与欧盟法规 (EU) 2023/465 婴幼儿米制品法定最高限量均设定为 100 ppb（即 0.10 mg/kg）。',
        },
        {
          question: '煮好的米饭在室温下最多可以放多久？',
          answer: '根据 USDA FSIS 规范，熟米饭必须在 2 小时内（室温超过 32°C/90°F 时需在 1 小时内）分装浅盒冷藏，以阻止耐热蜡样芽孢杆菌芽孢产生不可逆毒素。',
        },
      ],
      relatedTools: [
        { name: '厨具与食品有毒浸出风险评分卡', url: '/zh-cn/tools/toxic-leaching-scorecard/' },
        { name: 'RO 反渗透与活性炭净水器分析仪', url: '/zh-cn/tools/water-filter-efficiency-analyzer/' },
        { name: 'USDA 剩菜冰箱安全保质期倒计时器', url: '/zh-cn/tools/leftover-shelf-life-calculator/' },
      ],
    },
    ja: {
      title: 'お米の無機ヒ素対策：生米研ぎでは減らない理由・FDA 6:1〜10:1 茹でこぼし（40%–60%削減）・EU 2023/465 基準と栄養バランス',
      excerpt: '水田稲作で無機ヒ素が米に蓄積する理由、冷たい水研ぎでほとんど減らない実態、パスタ式の多量水茹でこぼし（水6〜10倍）で 40%–60% 削減する手法と強化栄養素の損失・EU 2023/465 上限値（100〜250 ppb）・セレウス菌冷却ルールを解説。',
      intro: '日本の食卓に欠かせないお米ですが、小麦やオーツ麦と異なり水田で湛水栽培されるため、土壌中の無機ヒ素を根から吸収・蓄積しやすい性質を持ちます。米国食品医薬品局（FDA）や欧州食品安全機関（EFSA）の分析により、「調理前の生米の水研ぎでは無機ヒ素はほとんど抜けない」「パスタのように 6〜10 倍の湯で茹でて湯切りする（茹でこぼし）ことで 40%〜60% 減らせる」こと、さらに強化栄養素とのトレードオフや炊飯後のセレウス菌対策が明らかになっています。',
      sections: [
        {
          title: '1. お米に無機ヒ素が集まりやすい理由と EU 2023/465・FDA 規制値',
          content: '湛水された水田土壌では無機ヒ素（発がん性や心血管・発達・皮膚への影響が懸念される形態）が溶出しやすくなり、米は他の穀物の約 10 倍の無機ヒ素を取り込みます。欧州連合の規則 (EU) 2023/465 では厳格な最大基準値が定められており、パーボイルド加工なしの精白米が 0.15 mg/kg（150 ppb）、ヒ素が多く残る糠層を含む玄米・パーボイルド米が 0.25 mg/kg（250 ppb）、乳幼児向け米製品が 0.10 mg/kg（100 ppb）、米菓・ワッフル類が 0.30 mg/kg（300 ppb）となっています。米国 FDA も乳児用ライスシリアルの基準（アクションレベル）を 100 ppb（0.1 ppm）に設定しています。',
          type: 'warning',
          boxText: '国際基準：EU 規則 2023/465 は精白米 150 ppb・玄米/パーボイルド米 250 ppb・乳幼児用米食品 100 ppb（FDA 乳児用シリアル基準と同水準）を上限としています。',
        },
        {
          title: '2. 炊飯前の「生米研ぎ」で無機ヒ素がほとんど減らない科学的理由',
          content: '米を数回水洗いすれば表面のヒ素が落ちると思われがちですが、FDA の分析試験では、生米の冷水洗いは表面のデンプン粉を流すだけで米粒内部や糠層に結合した無機ヒ素の削減効果は極めて小さいことが確認されています。一方で、米国等の栄養強化精白米の場合は、研ぐことで表面に吹き付けられた水溶性ビタミンB群（葉酸・ナイアシン・チアミン）や鉄分の 50%〜70% が流れ落ちてしまいます。',
          type: 'fact',
          boxText: 'FDA 検証事実：生米を水で研いでも無機ヒ素はほぼ減りませんが、栄養強化白米に含まれるビタミンB群や鉄は 50%〜70% 流出します。',
        },
        {
          title: '3. パスタ式の過剰水茹でこぼし（水 6〜10 倍）で無機ヒ素 40%〜60% 削減',
          content: 'FDA の研究によれば、米 1 カップに対してヒ素の少ない飲料水 6〜10 カップ（水米比 6:1〜10:1）を用いてパスタのように茹で上げ、残った茹で汁をザルで完全に捨てる（湯取り・茹でこぼし）ことで、米の種類にかかわらず無機ヒ素含有量を 40%〜60% 削減できます。玄米は糠層に無機ヒ素が集まりやすく（EU 上限 250 ppb vs 白米 150 ppb）、人工的なビタミン塗布も行われていないため、特に玄米食や離乳食向けの実践法として有効です。',
          type: 'tip',
          boxText: '湯取り法：米 1 に対して 6〜10 倍の浄水で茹でて茹で汁を捨てると無機ヒ素を 40%〜60% カットできます（特に玄米や毎日多食する場合に有効）。',
        },
        {
          title: '4. 栄養強化米のビタミン流出トレードオフと穀物ローテーション',
          content: '茹でこぼし法には FDA も指摘する栄養面のトレードオフがあり、栄養強化された白米やパーボイルド米を過剰水で茹でて湯切りすると、添加された鉄分・葉酸・チアミン・ナイアシンの 50%〜70% も同時に失われます。安全性と栄養を両立するには、（1）特に体重あたり摂取量が高い乳幼児には、オーツ麦・キヌア・大麦・そば等ヒ素の少ない穀物をローテーションすること、（2）井戸水地域では NSF/ANSI 58 認証の RO 逆浸透膜浄水器でヒ素を除いた水を使うこと、（3）通常の炊飯時はヒ素含有量が比較的低いバスマティ米やジャスミン米等も織り交ぜることが推奨されます。',
          type: 'fact',
          boxText: '栄養バランス：キヌアやオーツ麦・大麦を混ぜて主食を多様化し、井戸水地域では NSF 58 RO 浄水を使うことで栄養損失なしにリスクを下げられます。',
        },
        {
          title: '5. 茹でた・炊いたご飯の常温放置厳禁：セレウス菌（チャーハン症候群）対策',
          content: '炊飯器で炊いたご飯でも茹でこぼしご飯でも、温かく湿ったデンプンは耐熱性芽胞を作るセレウス菌（Bacillus cereus）の格好の培地になります。鍋やザルのまま室温で何時間も冷ますと、4°C〜60°C の危険温度帯で芽胞が発芽し、再加熱しても壊れない耐熱性嘔吐毒（セレウリド）を産生します。余ったご飯は浅い保存容器（厚さ 5cm 未満）に広げて 2 時間以内（室温 32°C 超の夏場は 1 時間以内）に 4°C 以下へ冷蔵し、3〜4 日以内に食べ切ってください。',
          type: 'success',
          boxText: '急冷ルール：炊きたて・茹で上がりご飯は 2 時間以内（32°C 超では 1 時間以内）に浅い容器で 4°C 以下へ冷蔵し、セレウス菌毒素を阻止してください。',
        },
      ],
      conclusion: 'お米の無機ヒ素を減らす鍵は「冷水での研ぎ洗い」ではなく「調理熱化学」にあります。玄米や頻繁に食べるお米を 6:1〜10:1 のたっぷりの水で茹でこぼして 40%〜60% 削減し、乳幼児には他の穀物も織り交ぜ、井戸水地域では浄水を使い、炊き上がったご飯を 2 時間以内に急冷することで重金属リスクとセレウス菌食中毒の双方を確実に防げます。',
      faqs: [
        {
          question: '炊く前に生米を水でよく研ぐとヒ素は抜けますか？',
          answer: 'いいえ。FDA の分析によれば、生米の冷水洗いは米粒内部の無機ヒ素をほとんど減らせず、栄養強化米の場合は表面に添加されたビタミンB群や鉄分を 50%〜70% 流出してしまいます。',
        },
        {
          question: 'お湯をたっぷり（6:1〜10:1）使って茹でこぼすとヒ素はどのくらい減りますか？',
          answer: 'FDA の試験データでは、米 1 に対して水 6〜10 の割合で茹でて茹で汁を捨てる（湯取り法）ことで、無機ヒ素を 40%〜60% 削減できることが示されています。',
        },
        {
          question: '玄米は白米より無機ヒ素が多いというのは本当ですか？',
          answer: '本当です。無機ヒ素は精米時に取り除かれる外側の糠（ぬか）層に濃縮されるため玄米のほうが高く、EU 規則 2023/465 でも白米上限 150 ppb に対し玄米上限は 250 ppb と設定されています。',
        },
        {
          question: 'ベビーフード（乳児用ライスシリアル）の無機ヒ素基準値は？',
          answer: '米国 FDA の乳児用ライスシリアル指針値および欧州連合 (EU) 2023/465 の乳幼児向け米加工品上限値はいずれも 100 ppb（0.10 mg/kg）に設定されています。',
        },
        {
          question: '炊いたご飯・茹でたお米は室温に何時間まで置いて大丈夫ですか？',
          answer: 'USDA FSIS 基準では 2 時間以内（室温が 32°C / 90°F を超える場合は 1 時間以内）に浅い容器へ小分けして冷蔵庫（4°C 以下）に入れる必要があり、それ以上放置すると再加熱で壊れないセレウス菌毒素が生じる危険があります。',
        },
      ],
      relatedTools: [
        { name: '調理器具・食品 有害物質溶出リスクスコアカード', url: '/ja/tools/toxic-leaching-scorecard/' },
        { name: 'RO逆浸透＆活性炭浄水器 除去効率アナライザー', url: '/ja/tools/water-filter-efficiency-analyzer/' },
        { name: 'USDA 冷蔵保存期限カウントダウン計算機', url: '/ja/tools/leftover-shelf-life-calculator/' },
      ],
    },
  },
];

for (const loc of LOCALES) {
  const filePath = path.join(ROOT, BLOG_FILES[loc]);
  const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const bySlug = new Map(existing.map((entry, idx) => [entry.slug, idx]));

  for (const g of GUIDES) {
    const locObj = g[loc];
    const record = {
      slug: g.slug,
      title: locObj.title,
      excerpt: locObj.excerpt,
      date: g.date,
      readTime: g.readTime[loc],
      author: g.author[loc],
      intro: locObj.intro,
      sections: locObj.sections,
      conclusion: locObj.conclusion,
      faqs: locObj.faqs,
      relatedTools: locObj.relatedTools,
    };

    if (bySlug.has(g.slug)) {
      existing[bySlug.get(g.slug)] = record;
    } else {
      existing.push(record);
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`✓ ${BLOG_FILES[loc]}: ${existing.length} guides`);
}
