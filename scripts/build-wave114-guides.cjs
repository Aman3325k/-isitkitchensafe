'use strict';
/**
 * Wave 114 Guides Builder — TOOL-CONSUMER-141 (Milestone 2)
 * Publishes 3 authoritative, fact-checked safety guides across all 5 languages
 * (170 -> 173 guides / 865 localized articles total) idempotently.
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
    slug: 'commercial-steam-jacket-kettle-overpressure-vacuum-implosion-safety-guide',
    date: '2026-12-19',
    readTime: {
      en: '10 min read',
      es: '10 min de lectura',
      pt: '10 min de leitura',
      'zh-cn': '10 分钟阅读',
      ja: '約10分で読めます',
    },
    author: {
      en: 'IsItKitchenSafe',
      es: 'Equipo Editorial IsItKitchenSafe',
      pt: 'Equipe Editorial IsItKitchenSafe',
      'zh-cn': '厨房安全指南编辑部',
      ja: 'キッチン安全チェッカー編集部',
    },
    en: {
      title: 'Steam-Jacketed Kettle Safety: ASME Section VIII Overpressure, Safety Relief Valve Scaling, Vacuum Implosion & BLEVE Prevention',
      excerpt: 'Why commercial gas steam-jacketed kettles require strict ASME BPVC Section VIII Division 1 maintenance, why plugging a weeping safety relief valve creates a BLEVE bomb, how stuck vacuum breakers crush 316L liners, and FDA § 3-501.14 batch cooling rules.',
      intro: 'Commercial steam-jacketed kettles (such as 40-to-60 gallon Cleveland, Groen, Vulcan, and Crown models) cook huge batches uniformly using saturated steam sealed inside a 2/3-height stainless annular jacket rated to 30 or 50 PSI MAWP under ASME Boiler & Pressure Vessel Code (BPVC) Section VIII, Division 1 and OSHA 29 CFR 1910.169. Yet three preventable maintenance errors—plugging a weeping safety relief valve, letting mineral scale freeze the vacuum breaker, or topping off jackets with hard tap water—turn everyday commissary kettles into overpressure BLEVE or vacuum-implosion hazards.',
      sections: [
        {
          title: '1. ASME BPVC Section VIII § UG-125: 110% MAWP & Choked Orifice Relieving',
          content: 'Every compliant commercial kettle carries a National Board stamped nameplate stating its Maximum Allowable Working Pressure (typically 30 PSI or 50 PSI). Under ASME Section VIII Div 1 § UG-125 and § UG-133, even if a burner fires at full 100,000–150,000 BTU/hr capacity with zero product heat draw-off, the safety relief valve (SRV) must vent steam fast enough (W = 51.5·K_d·A·P_rel lbs/hr) that internal jacket pressure never exceeds 110% of MAWP (55 PSI on a 50 PSI kettle).',
          type: 'fact',
          boxText: 'ASME Redline: Never operate a 30 PSI kettle above 33 PSI or a 50 PSI kettle above 55 PSI; trip the SRV test lever monthly and replace scaled valves every 3–5 years.',
        },
        {
          title: '2. Why Threading a Brass Pipe Plug Into a Weeping SRV Creates a BLEVE Bomb',
          content: 'When mineral deposits prevent a relief valve seat from sealing cleanly, staff sometimes thread a 3/4-inch brass hex pipe plug into the discharge port to silence dripping water. Blocking the exhaust port drives relieving capacity to zero (W = 0). Inside an unvented jacket, 147.6°C (297.7°F) superheated water accumulates past 80–100 PSI until weld seams rupture in a Boiling Liquid Expanding Vapor Explosion (BLEVE)—releasing over 350 kJ of blast energy (roughly 85 g TNT equivalent) plus scalding shrapnel.',
          type: 'warning',
          boxText: 'Zero-Plug Mandate: NEVER cap, plug, or install a reducer on a safety relief valve outlet. If a valve weeps, shut off gas immediately and replace the UV-stamped ASME valve.',
        },
        {
          title: '3. 1,600:1 Condensation Collapse & Timoshenko Hemispherical Liner Implosion',
          content: 'Steam occupies ~1,600 times the volume of liquid water. When a hot kettle cools down or receives cold washdown water, trapped steam condenses rapidly, pulling a deep vacuum down to -28 inHg (-95 kPa). Normally a spring-loaded atmospheric vacuum breaker cracks open at -0.5 PSI to admit air. If caramelized sugar or limescale jams it shut, external 14.7 PSI atmospheric pressure exceeds Timoshenko’s spherical shell buckling limit (P_crit ≈ 0.366·E·(t/R)² ≈ 12.0 PSI for 4.76 mm 316L steel), collapsing the inner liner inward.',
          type: 'warning',
          boxText: 'Vacuum Breaker Check: Inspect and de-lime the 1/2" NPT vacuum relief breaker quarterly so cooling steam never crushes the hemispherical 316L cooking liner.',
        },
        {
          title: '4. Hard-Water Top-Offs, LWCO Scale Bridging & 550°C Bare-Steel Dry-Firing',
          content: 'Self-contained kettles use a sealed charge of distilled water and corrosion inhibitor monitored by a conductive Low Water Cut-Off (LWCO) probe. Topping off a leaking sight glass with untreated hard tap water coats the probe’s ceramic insulator with conductive calcium carbonate (calcite) scale. The scale bridges electrical current to the chassis even when the jacket boils bone dry, keeping the burner energized to >550°C bare-metal burnout—causing catastrophic flash steam shock if cold stock is poured in.',
          type: 'warning',
          boxText: 'Distilled-Only Charge: Never refill self-contained steam jackets with untreated tap water or jumper-wire the LWCO relay; inspect and clean probes semi-annually.',
        },
        {
          title: '5. High-Viscosity Polenta & Refried Bean Thermal Boundary Layer Choking',
          content: 'Thin broths transfer heat vigorously by natural buoyancy convection (U ≈ 1,850 W/m²·K), keeping jacket steam condensing steadily. In contrast, thick pseudoplastic foods—polenta, refried beans, heavy starch roux, tomato paste (>15,000 cP)—form a stagnant insulating boundary layer (U < 100 W/m²·K). Because heat cannot enter the food mass, steam stops condensing and all 140,000+ BTU/hr of burner energy drives rapid pressure spikes; continuous paddle agitation or manual scraping is essential.',
          type: 'tip',
          boxText: 'Viscous Batch Rule: Engage mechanical scraper agitators or stir continuously when heating thick starches and bean purees to prevent hot-spot scorching and continuous SRV popping.',
        },
        {
          title: '6. FDA Food Code § 3-501.14 Two-Stage Cooling & Cold-Jacket Rapid Chilling',
          content: 'Under FDA Food Code § 3-501.14, large kettle batches must cool from 135°F (57.2°C) to 70°F (21.1°C) within 2 hours and to ≤41°F (5°C) within 6 hours total to prevent Clostridium perfringens spore outgrowth. Never leave 40 gallons of chili cooling inside an unvented deep kettle overnight; either use an approved chilled-water jacket quench after venting or decant into ≤2-inch (50 mm) shallow stainless hotel pans inside a blast chiller or ice-water bath.',
          type: 'fact',
          boxText: 'Cooling Compliance: Transfer finished hot batches out of kettles into ≤2-inch shallow pans or ice-wand/chilled-jacket cooling to pass 135°F→70°F in ≤2 hours.',
        },
      ],
      conclusion: 'Commercial steam-jacketed kettles deliver unmatched cooking uniformity when ASME Section VIII safeguards stay intact: never plug a weeping relief valve, keep vacuum breakers spotless, top off only with distilled water to protect LWCO probes, stir viscous batches, and cool bulk foods via FDA § 3-501.14 two-stage protocols.',
      faqs: [
        {
          question: 'Why is plugging a leaking safety relief valve on a steam-jacketed kettle dangerous?',
          answer: 'Plugging the 3/4" NPT discharge port eliminates pressure relief (W = 0), allowing burner firing to drive superheated jacket water past 80–100 PSI until weld seams rupture in an explosive BLEVE.',
        },
        {
          question: 'What causes the inner stainless liner of a steam kettle to collapse inward?',
          answer: 'When steam cools and condenses 1,600-fold into liquid water, a stuck or calcified vacuum relief breaker traps a -28 inHg vacuum so outside 14.7 PSI atmospheric pressure buckles the inner shell inward.',
        },
        {
          question: 'What is the maximum allowed ASME pressure accumulation above MAWP?',
          answer: 'Under ASME BPVC Section VIII Div 1 § UG-125, a kettle’s safety relief valve must prevent internal pressure from exceeding 110% of MAWP (55 PSI max for a 50 PSI vessel, 33 PSI max for a 30 PSI vessel).',
        },
        {
          question: 'Can you top off a self-contained steam kettle jacket with regular tap water?',
          answer: 'No. Untreated tap water deposits conductive calcite scale on the Low Water Cut-Off (LWCO) insulator, falsely signaling safe water levels during empty dry-firing above 550°C.',
        },
        {
          question: 'Why do polenta and refried beans trigger steam relief valve popping faster than soup?',
          answer: 'High-viscosity starches (>15,000 cP) block natural convection (U < 100 W/m²·K), insulating the liner so jacket steam stops condensing and pressure spikes unless continuously agitated.',
        },
      ],
      relatedTools: [
        {
          name: 'Commercial Steam Jacket Kettle Overpressure Modeler',
          url: '/tools/commercial-steam-jacket-kettle-modeler/',
        },
        {
          name: 'Commercial Tilting Braising Pan Thermal Shock Modeler',
          url: '/tools/commercial-tilting-braising-pan-modeler/',
        },
        {
          name: 'Pressure Cooker & Instant Pot Explosion Risk Simulator',
          url: '/tools/pressure-cooker-instant-pot-safety-simulator/',
        },
      ],
    },
    es: {
      title: 'Seguridad en Marmitas con Camisa de Vapor: Sobrepresión ASME Sección VIII, Sarro en Válvulas, Implosión por Vacío y Prevención BLEVE',
      excerpt: 'Por qué las marmitas a gas con camisa de vapor exigen mantenimiento estricto ASME BPVC Sección VIII Div 1, por qué taponar una válvula que gotea crea una bomba BLEVE y cómo evitar implosiones de forro 316L.',
      intro: 'Las marmitas comerciales con camisa de vapor (de 40 a 60 galones como Cleveland, Groen, Vulcan y Crown) cocinan grandes lotes mediante vapor saturado sellado a 30 o 50 PSI MAWP bajo ASME BPVC Sección VIII División 1 y OSHA 29 CFR 1910.169. Sin embargo, tres fallos evitables—taponar una válvula de alivio que gotea, dejar que la cal trabe la rompedora de vacío o rellenar con agua dura—convierten el equipo en riesgo de explosión BLEVE o implosión.',
      sections: [
        {
          title: '1. ASME BPVC Sección VIII § UG-125: Límite del 110% MAWP y Flujo Sónico',
          content: 'Cada marmita certificada lleva una placa National Board con su Presión Máxima de Trabajo Permisible (30 o 50 PSI). Bajo ASME Sección VIII Div 1 § UG-125 y § UG-133, incluso a máxima potencia de quemador (100,000–150,000 BTU/h) sin extracción térmica, la válvula de alivio debe descargar vapor suficiente (W = 51.5·K_d·A·P_rel lbs/h) para no superar jamás el 110% de MAWP (55 PSI en unidades de 50 PSI).',
          type: 'fact',
          boxText: 'Línea Roja ASME: Nunca opere una marmita de 30 PSI por encima de 33 PSI ni una de 50 PSI sobre 55 PSI; pruebe la palanca mensualmente y cambie la válvula cada 3–5 años.',
        },
        {
          title: '2. Por Qué Colocar un Tapón Roscado en la Válvula de Alivio Crea una Bomba BLEVE',
          content: 'Cuando el sarro impide que la válvula selle por completo, algunos técnicos enroscan un tapón hexagonal de bronce de 3/4" NPT en el escape para frenar el goteo. Esto reduce el caudal de alivio a cero (W = 0). Sin escape, el agua sobrecalentada a 147.6°C acumula más de 80–100 PSI hasta desgarrar las soldaduras en una explosión BLEVE que libera >350 kJ de energía expansiva.',
          type: 'warning',
          boxText: 'Prohibición Total de Tapones: JAMÁS tape, tapone ni reduzca la salida de una válvula de seguridad. Si gotea, corte el gas y reemplace la válvula certificada UV.',
        },
        {
          title: '3. Contracción 1,600:1 por Condensación e Implosión del Forro Hemisférico',
          content: 'El vapor ocupa ~1,600 veces el volumen del agua líquida. Al enfriarse o recibir lavado con agua fría, el vapor atrapado condensa generando un vacío de hasta -28 inHg (-95 kPa). Si caramelo o cal bloquean la válvula rompedora de vacío (-0.5 PSI), la presión atmosférica exterior (14.7 PSI) supera el límite de pandeo de Timoshenko (P_crit ≈ 0.366·E·(t/R)² ≈ 12.0 PSI), aplastando hacia adentro el forro 316L.',
          type: 'warning',
          boxText: 'Revisión de Rompedora de Vacío: Desmonte y descalcifique cada trimestre la válvula rompedora de 1/2" NPT para que el vacío jamás hunda el fondo hemisférico.',
        },
        {
          title: '4. Agua Dura, Puentes de Calcita en Sonda LWCO y Quemado en Seco a 550°C',
          content: 'Las marmitas autónomas usan una carga sellada de agua destilada con inhibidores supervisada por un sensor de bajo nivel (LWCO). Rellenar con agua corriente dura deposita carbonato cálcico conductor en el aislante cerámico del electrodo. La costra conduce corriente a tierra incluso con la camisa seca, manteniendo el quemador encendido hasta >550°C y provocando choque de vapor si se vierte caldo frío.',
          type: 'warning',
          boxText: 'Solo Agua Destilada: Nunca añada agua de grifo a la camisa ni puentee el relé LWCO; limpie las sondas cada seis meses.',
        },
        {
          title: '5. Polenta Espesa, Frijoles Refritos y Bloqueo Térmico de Capa Límite',
          content: 'Caldos claros transfieren calor rápido por convección natural (U ≈ 1,850 W/m²·K). Alimentos espesos pseudoplásticos (>15,000 cP) como polenta, frijoles refritos o salsas de almidón crean una capa aislante estancada (U < 100 W/m²·K) que impide la condensación en la camisa y eleva rápidamente la presión; la agitación mecánica o raspado continuo es obligatoria.',
          type: 'tip',
          boxText: 'Regla de Alta Viscosidad: Use agitadores raspadores mecánicos o remueva continuamente salsas espesas para evitar quemaduras locales y disparos constantes de válvula.',
        },
        {
          title: '6. Enfriamiento en Dos Etapas FDA § 3-501.14 y Prevención de Esporas',
          content: 'Bajo FDA Food Code § 3-501.14, los lotes cocinados deben enfriarse de 135°F (57.2°C) a 70°F (21.1°C) en ≤2 horas y a ≤41°F (5°C) en ≤6 horas totales para frenar Clostridium perfringens. Nunca deje 150 litros de guiso enfriándose toda la noche dentro de la marmita; trasvase a bandejas poco profundas de ≤50 mm o use chaqueta enfriada tras despresurizar.',
          type: 'fact',
          boxText: 'Control de Enfriamiento: Trasvase lotes calientes a bandejas ≤5 cm o use abatidor para cumplir la rampa 57°C→21°C en menos de 2 horas.',
        },
      ],
      conclusion: 'Las marmitas con camisa de vapor ofrecen uniformidad insuperable cuando se respetan las reglas ASME Sección VIII: jamás tapone una válvula de alivio, limpie la rompedora de vacío, rellene solo con agua destilada, agite lotes espesos y enfríe según FDA § 3-501.14.',
      faqs: [
        {
          question: '¿Por qué es peligroso poner un tapón en una válvula de alivio que gotea?',
          answer: 'Un tapón de 3/4" NPT anula toda descarga (W = 0), elevando la presión del vapor sobrecalentado más allá de 80–100 PSI hasta causar una explosión BLEVE.',
        },
        {
          question: '¿Qué provoca que el forro interior de acero inoxidable se colapse hacia adentro?',
          answer: 'Cuando el vapor se condensa 1,600 veces y la rompedora de vacío está trabada por cal, se forma un vacío de -28 inHg y la presión atmosférica externa (14.7 PSI) aplasta el forro hacia adentro.',
        },
        {
          question: '¿Cuál es el límite máximo de acumulación de presión ASME sobre la MAWP?',
          answer: 'Bajo ASME BPVC Sección VIII Div 1 § UG-125, la válvula debe impedir superar el 110% de MAWP (máximo 55 PSI en equipos de 50 PSI y 33 PSI en equipos de 30 PSI).',
        },
        {
          question: '¿Se puede rellenar la camisa sellada con agua potable del grifo?',
          answer: 'No. Los minerales forman incrustaciones conductoras en el aislante de la sonda LWCO, simulando nivel seguro mientras la camisa se quema en seco por encima de 550°C.',
        },
        {
          question: '¿Por qué la polenta y los frijoles hacen saltar la válvula de seguridad más rápido que el caldo?',
          answer: 'Los almidones muy viscosos (>15,000 cP) bloquean la convección natural (U < 100 W/m²·K), aislando la pared metálica e impidiendo que el vapor condense sin agitación.',
        },
      ],
      relatedTools: [
        {
          name: 'Simulador de Sobrepresión en Marmitas a Vapor',
          url: '/es/tools/commercial-steam-jacket-kettle-modeler/',
        },
        {
          name: 'Simulador de Sartén Basculante y Choque Térmico',
          url: '/es/tools/commercial-tilting-braising-pan-modeler/',
        },
        {
          name: 'Simulador de Riesgo de Explosión en Ollas a Presión',
          url: '/es/tools/pressure-cooker-instant-pot-safety-simulator/',
        },
      ],
    },
    pt: {
      title: 'Segurança em Caldeirões com Camisa de Vapor: Sobrepressão ASME Seção VIII, Calcificação da Válvula, Implosão por Vácuo e Prevenção BLEVE',
      excerpt: 'Por que caldeirões industriais a gás exigem manutenção rigorosa ASME BPVC Seção VIII Div 1, por que tampar válvulas com bujão cria uma bomba BLEVE e como evitar implosão da cuba 316L.',
      intro: 'Caldeirões industriais com camisa de vapor (modelos de 40 a 60 galões Cleveland, Groen, Vulcan e Crown) cozinham grandes volumes com vapor saturado confinado a 30 ou 50 PSI MAWP sob a ASME BPVC Seção VIII Divisão 1 e OSHA 29 CFR 1910.169. Três erros evitáveis—tampar a saída da válvula de alívio, deixar o calcário travar o quebra-vácuo ou abastecer com água dura—transformam o equipamento em risco de explosão BLEVE ou implosão.',
      sections: [
        {
          title: '1. ASME BPVC Seção VIII § UG-125: Limite de 110% MAWP e Fluxo Crítico',
          content: 'Todo caldeirão certificado exibe placa National Board com sua Pressão Máxima de Trabalho Admissível (30 ou 50 PSI). Pela ASME Seção VIII Div 1 § UG-125 e § UG-133, mesmo com queimadores a 100.000–150.000 BTU/h e dreno fechado, a válvula de segurança deve descarregar vapor rápido o bastante (W = 51,5·K_d·A·P_rel lbs/h) para não ultrapassar 110% da MAWP (55 PSI em modelo de 50 PSI).',
          type: 'fact',
          boxText: 'Limite ASME: Nunca opere caldeirão de 30 PSI acima de 33 PSI nem de 50 PSI acima de 55 PSI; acione a alavanca de teste todo mês e troque a válvula a cada 3–5 anos.',
        },
        {
          title: '2. Por Que Rosquear um Bujão de Latão na Válvula de Alívio Cria uma Bomba BLEVE',
          content: 'Quando incrustações minerais fazem a válvula gotejar, técnicos despreparados às vezes roscam um bujão sextavado de latão de 3/4" NPT na saída. Isso zera o alívio (W = 0). Sem escape, água superaquecida a 147,6°C ultrapassa 80–100 PSI até rasgar as soldas em uma explosão BLEVE, liberando >350 kJ de onda de choque e estilhaços ferventes.',
          type: 'warning',
          boxText: 'Proibição Absoluta de Bujões: JAMAIS instale tampão, bujão ou redutor na saída da válvula de segurança. Se gotejar, desligue o gás e troque a válvula UV.',
        },
        {
          title: '3. Colapso de 1.600:1 por Condensação e Implosão da Cuba Hemisférica',
          content: 'O vapor ocupa ~1.600 vezes o volume da água líquida. No resfriamento ou lavagem fria, o vapor condensa subitamente criando vácuo de até -28 inHg (-95 kPa). Se açúcar caramelizado ou calcário travarem o quebra-vácuo (-0,5 PSI), a pressão atmosférica externa (14,7 PSI) supera a carga crítica de Timoshenko (P_crit ≈ 0,366·E·(t/R)² ≈ 12,0 PSI), esmagando a cuba 316L para dentro.',
          type: 'warning',
          boxText: 'Vistoria do Quebra-Vácuo: Limpe e descalcifique a válvula quebra-vácuo de 1/2" NPT a cada trimestre para evitar que o vácuo amasse o fundo hemisférico.',
        },
        {
          title: '4. Água Dura, Ponte de Calcita na Sonda LWCO e Queima a Seco a 550°C',
          content: 'Caldeirões autônomos operam com água destilada e inibidor monitorados por sonda de nível mínimo (LWCO). Repor o nível com água comum de torneira deposita calcário condutivo sobre o isolador cerâmico. Essa crosta fecha curto para a carcaça mesmo com a camisa seca, mantendo a chama ativa acima de 550°C e causando explosão de vapor se caldo frio entrar.',
          type: 'warning',
          boxText: 'Somente Água Destilada: Nunca complete a camisa de vapor com água de torneira nem faça jumper no relé LWCO; limpe os eletrodos a cada 6 meses.',
        },
        {
          title: '5. Polenta Espessa, Feijão e Bloqueio Térmico na Camada Limite',
          content: 'Caldos ralos dissipam calor rapidamente por convecção natural (U ≈ 1.850 W/m²·K). Já massas espessas pseudoplásticas (>15.000 cP)—polenta, purê de feijão, molhos de amido—formam camada isolante imóvel (U < 100 W/m²·K) que interrompe a condensação e dispara picos de pressão na camisa; agitação contínua por pás raspadoras é obrigatória.',
          type: 'tip',
          boxText: 'Regra para Alta Viscosidade: Acione agitadores mecânicos ou mexa continuamente preparos densos para evitar queima na parede e abertura constante da válvula.',
        },
        {
          title: '6. Resfriamento em Dois Estágios FDA § 3-501.14 e Controle de Esporos',
          content: 'Pelo FDA Food Code § 3-501.14, grandes lotes cozidos devem resfriar de 57,2°C (135°F) para 21,1°C (70°F) em ≤2 horas e atingir ≤5°C (41°F) em ≤6 horas totais contra Clostridium perfringens. Nunca deixe 150 L esfriarem durante a noite dentro do caldeirão; transfira para cubas rasas ≤50 mm ou use camisa refrigerada após despressurizar.',
          type: 'fact',
          boxText: 'Padrão de Resfriamento: Fracione lotes quentes em GNs rasas ≤5 cm ou use resfriador rápido para cruzar 57°C→21°C em até 2 horas.',
        },
      ],
      conclusion: 'Caldeirões com camisa de vapor oferecem cocção uniforme e segura quando os controles ASME Seção VIII são respeitados: jamais tampe uma válvula de alívio, limpe o quebra-vácuo, use apenas água destilada, agite lotes espessos e siga o resfriamento FDA § 3-501.14.',
      faqs: [
        {
          question: 'Por que tampar uma válvula de alívio que pinga em um caldeirão a vapor é tão perigoso?',
          answer: 'Colocar um bujão de 3/4" NPT anula o escoamento (W = 0), permitindo que a pressão supere 80–100 PSI até romper as soldas em uma explosão BLEVE.',
        },
        {
          question: 'O que faz a cuba interna de aço inox do caldeirão amassar para dentro?',
          answer: 'Quando o vapor condensa encolhendo 1.600 vezes e a válvula quebra-vácuo está travada por calcário, forma-se vácuo de -28 inHg e a atmosfera (14,7 PSI) esmaga a cuba.',
        },
        {
          question: 'Qual é o limite máximo de sobrepressão permitido pela norma ASME acima da MAWP?',
          answer: 'Pela ASME BPVC Seção VIII Div 1 § UG-125, a válvula deve impedir que a pressão exceda 110% da MAWP (55 PSI máximo para vasos de 50 PSI e 33 PSI para vasos de 30 PSI).',
        },
        {
          question: 'Posso completar a camisa selada de um caldeirão a vapor com água comum da torneira?',
          answer: 'Não. A água dura deposita calcita condutora sobre o isolador da sonda LWCO, simulando nível seguro mesmo durante queima a seco acima de 550°C.',
        },
        {
          question: 'Por que polenta e feijão fazem a válvula de alívio disparar mais rápido do que sopas ralas?',
          answer: 'Alimentos espessos ricos em amido (>15.000 cP) bloqueiam a convecção (U < 100 W/m²·K), isolando a parede e impedindo a condensação do vapor sem agitação contínua.',
        },
      ],
      relatedTools: [
        {
          name: 'Simulador de Sobrepressão em Caldeirões a Vapor',
          url: '/pt/tools/commercial-steam-jacket-kettle-modeler/',
        },
        {
          name: 'Simulador de Choque Térmico em Frigideira Basculante',
          url: '/pt/tools/commercial-tilting-braising-pan-modeler/',
        },
        {
          name: 'Simulador de Explosão em Panela de Pressão',
          url: '/pt/tools/pressure-cooker-instant-pot-safety-simulator/',
        },
      ],
    },
    'zh-cn': {
      title: '商用夹层蒸汽锅安全指南：ASME 第八篇超压防护、安全阀结垢堵塞、真空内吸坍塌与 BLEVE 预防',
      excerpt: '深入解析为何商用燃气夹层蒸汽锅必须严格执行 ASME BPVC Section VIII Div 1 维护规范、封堵滴水安全阀如何制造 BLEVE 炸弹、真空破除阀卡死为何压瘪 316L 内胆及 FDA § 3-501.14 冷却红线。',
      intro: '商用燃气夹层蒸汽锅（如 40 至 60 加仑 Cleveland、Groen、Vulcan、Crown 型号）依据 ASME 锅炉与压力容器规范（BPVC）第八篇第一分册及 OSHA 29 CFR 1910.169 制造，利用 2/3 高度密闭不锈钢夹套内的饱和蒸汽（30 或 50 PSI MAWP）高效均匀烹煮大批量食材。然而三大常见违章操作——给滴水安全阀拧丝堵、放任水垢卡死真空破除阀、向夹套补充未处理自来水——会把标准厨具变成致命的 BLEVE 超压炸弹或真空坍塌废品。',
      sections: [
        {
          title: '1. ASME BPVC 第八篇 § UG-125：110% MAWP 上限与音速临界流泄放',
          content: '每台合规夹层锅均在 National Board 钢印铭牌上标注最大允许工作压力（MAWP，通常为 30 或 50 PSI）。依据 ASME Section VIII Div 1 § UG-125 与 § UG-133，即便燃烧器以 100,000–150,000 BTU/h 满负荷燃烧且锅内零吸热，安全泄放阀（SRV）排汽能力（W = 51.5·K_d·A·P_rel lbs/hr）必须确保夹套内压绝不超过 MAWP 的 110%（50 PSI 锅体最高 55 PSI）。',
          type: 'fact',
          boxText: 'ASME 安全红线：30 PSI 设备绝不可超 33 PSI，50 PSI 设备绝不可超 55 PSI；每月拨动测试扳把一次，每 3–5 年强制更换安全阀。',
        },
        {
          title: '2. 为何往滴漏安全阀排汽口拧入黄铜丝堵会制造 BLEVE 炸弹',
          content: '当水垢导致安全阀阀座微漏滴水时，违规人员常在 3/4 英寸 NPT 排汽口拧入实心黄铜丝堵止漏。封死排汽口使泄放能力归零（W = 0），夹套内 147.6°C 过热水压迅速飙升至 80–100 PSI 以上，最终焊缝撕裂引发沸腾液体扩展蒸汽爆炸（BLEVE）——释放超过 350 kJ 爆破能量（相当于约 85 克 TNT）与高速滚烫碎片。',
          type: 'warning',
          boxText: '严禁封堵禁令：绝对禁止在安全阀排汽口拧入丝堵、管帽或异径管。一旦滴漏立即关停燃气总阀并更换原厂 UV 认证安全阀。',
        },
        {
          title: '3. 1,600:1 冷凝体积坍缩与 Timoshenko 半球形内胆吸瘪',
          content: '水蒸气占液态水约 1,600 倍体积。关火冷却或冷水冲洗时，夹套蒸汽迅速冷凝产生高达 -28 inHg（-95 kPa）的深真空。正常情况下弹簧式真空破除阀在 -0.5 PSI 自动吸气平衡负压；若被焦化糖垢或水垢卡死，外部 14.7 PSI 大气压将突破 Timoshenko 球壳临界屈曲极限（P_crit ≈ 0.366·E·(t/R)² ≈ 12.0 PSI），瞬间将 4.76 mm 厚 316L 内胆向内压瘪。',
          type: 'warning',
          boxText: '真空阀维保：每季度拆检并用食品级柠檬酸清理 1/2" NPT 真空破除器，防止冷却负压压溃内胆。',
        },
        {
          title: '4. 补注硬水、LWCO 水垢导电虚接与 550°C 裸钢干烧',
          content: '自产汽夹层锅出厂注入经缓蚀处理的蒸馏水，并由低水位切断（LWCO）电导探头监控。若用未软化自来水补水，碳酸钙水垢会包裹电极陶瓷绝缘套，即便夹套水已彻底烧干仍把电流导通接地，欺骗控制板持续点火干烧至 >550°C——此时若倒入冷水食材将触发破坏性闪蒸爆响。',
          type: 'warning',
          boxText: '仅限蒸馏水：严禁向自产汽夹套补注自来水或用跳线短接 LWCO 继电器；每半年拆出探头除垢检查。',
        },
        {
          title: '5. 高粘度玉米糊与豆泥导致的边界层热阻滞超压',
          content: '稀薄高汤依靠强烈自然对流高效吸热（U ≈ 1,850 W/m²·K），使夹套蒸汽稳定冷凝。但玉米糊、豆沙泥、浓稠淀粉酱汁（>15,000 cP）会在内壁形成无对流隔热焦糊层（U < 100 W/m²·K），热量无法传导给食物，蒸汽停止冷凝并导致内压快速爬升触发安全阀频繁起跳；必须开启机械刮壁搅拌。',
          type: 'tip',
          boxText: '高粘度作业规程：烹煮高淀粉糊状物料必须开启机械刮壁搅拌器或持续人工搅拌，消除局部焦糊与连续超压报警。',
        },
        {
          title: '6. FDA 食品法典 § 3-501.14 两阶段急速冷却与芽孢防控',
          content: '依据 FDA Food Code § 3-501.14，大锅烹制食物必须在 2 小时内从 57.2°C（135°F）降至 21.1°C（70°F），并在总计 6 小时内降至 ≤5°C（41°F），以防产气荚膜梭菌芽孢增殖。严禁将 40 加仑浓汤留在未泄压深锅内过夜慢冷；应及时分装至 ≤50 mm 浅不锈钢餐盘入速冷机或冰水浴降温。',
          type: 'fact',
          boxText: '冷却合规线：出锅后分装进 ≤5 cm 浅盘或采用冰棒/冷水夹套急冷，确保 2 小时内穿过 57°C→21°C 高危温区。',
        },
      ],
      conclusion: '只要严守 ASME 第八篇安全准则，商用夹层蒸汽锅即可提供无可替代的均匀烹煮性能：绝不封堵安全阀、定期清洗真空破除器、仅用蒸馏水维护 LWCO 探头、高粘度食材强制搅拌并执行 FDA § 3-501.14 两阶段冷却。',
      faqs: [
        {
          question: '为什么给滴水的蒸汽夹层锅安全阀拧上丝堵非常危险？',
          answer: '在 3/4" NPT 排汽口拧入丝堵会使泄放量为零（W = 0），燃烧器持续加热将使过热水压突破 80–100 PSI，最终导致焊缝撕裂并发生 BLEVE 爆炸。',
        },
        {
          question: '什么原因会导致蒸汽夹层锅不锈钢内胆向内凹陷坍塌？',
          answer: '蒸汽冷却冷凝收缩 1,600 倍时若真空破除阀被水垢卡死，夹套会形成 -28 inHg 真空，外部 14.7 PSI 大气压会瞬间压瘪内胆。',
        },
        {
          question: 'ASME 规范允许的最高超压累积百分比是多少？',
          answer: '根据 ASME BPVC 第八篇第一分册 § UG-125，安全泄放阀必须将内部压力限制在 MAWP 的 110% 以内（50 PSI 锅体最高 55 PSI，30 PSI 锅体最高 33 PSI）。',
        },
        {
          question: '可以用普通自来水给独立式夹层蒸汽锅夹套补水吗？',
          answer: '不可以。硬水会在低水位切断（LWCO）探头绝缘套结垢导电，造成缺水干烧至 550°C 以上时仍误判满水。',
        },
        {
          question: '为什么煮玉米糊和豆泥比煮清汤更容易引起安全阀频繁起跳？',
          answer: '高粘度淀粉物料（>15,000 cP）几乎无自然对流（U < 100 W/m²·K），形成隔热层阻碍蒸汽冷凝散热，若不持续搅拌内压会迅速飙升。',
        },
      ],
      relatedTools: [
        {
          name: '商用蒸汽夹层锅超压与泄放能力模拟器',
          url: '/zh-cn/tools/commercial-steam-jacket-kettle-modeler/',
        },
        {
          name: '商用倾翻式炒锅热冲击与密封模拟器',
          url: '/zh-cn/tools/commercial-tilting-braising-pan-modeler/',
        },
        {
          name: '高压锅超压防爆物理风险模拟器',
          url: '/zh-cn/tools/pressure-cooker-instant-pot-safety-simulator/',
        },
      ],
    },
    ja: {
      title: '業務用蒸気ジャケットケトル安全ガイド：ASME Section VIII 過圧防止・安全弁スケール閉塞・真空圧潰・BLEVE爆発対策',
      excerpt: '業務用ガス蒸気ジャケットケトルが ASME BPVC Section VIII Div 1 の厳格な保守を要する理由、安全弁へのプラグ封止が BLEVE 爆弾を生む機構、真空弁固着による 316L 内釜圧潰と FDA § 3-501.14 冷却基準を徹底解説。',
      intro: '業務用ガス蒸気ジャケットケトル（Cleveland・Groen・Vulcan・Crown 等の 40〜60 ガロン機）は、ASME ボイラー・圧力容器規格（BPVC）Section VIII Division 1 および OSHA 29 CFR 1910.169 に準拠し、30 または 50 PSI MAWP の密閉ジャケット内飽和蒸気で大量調理を均一に行います。しかし安全弁へのプラグ封止、真空破壊弁の固着、水道水補充という 3 つの人為ミスが、BLEVE 爆発や内釜圧潰を招きます。',
      sections: [
        {
          title: '1. ASME BPVC Section VIII § UG-125：110% MAWP 上限と音速チョーク排気',
          content: '適合ケトルには National Board 刻印銘板に最高許容使用圧力（MAWP：30 または 50 PSI）が明記されています。ASME Section VIII Div 1 § UG-125 / § UG-133 では、100,000〜150,000 BTU/h 全開燃焼・無吸熱時でも安全リリーフ弁（SRV）が十分排気し（W = 51.5·K_d·A·P_rel lbs/h）、内圧を MAWP の 110% 以下（50 PSI 機で最大 55 PSI）に抑える必要があります。',
          type: 'fact',
          boxText: 'ASME 限界：30 PSI 機は 33 PSI 超、50 PSI 機は 55 PSI 超での運転厳禁。毎月テストレバーを手動確認し、3〜5 年ごとに安全弁を交換してください。',
        },
        {
          title: '2. 滴下する安全弁への真鍮プラグねじ込みが BLEVE 爆弾になる理由',
          content: 'カルシウムスケールで弁座から水滴が漏れる際、漏れ止めのために 3/4" NPT 排気口に真鍮プラグをねじ込む違法処置が重大事故の原因となります。排気能力がゼロ（W = 0）になると、147.6°C の過熱水圧が 80〜100 PSI 超へ暴走し、溶接部が破断して BLEVE（沸騰液体膨張蒸気爆発）を起こし、350 kJ 超の爆風（TNT 約 85g 相当）と熱湯破片が飛散します。',
          type: 'warning',
          boxText: 'プラグ封止厳禁：安全弁排気口にプラグ・キャップ・異径継手を絶対に取り付けないでください。漏れがある場合はガスを遮断し UV 刻印新品弁へ交換します。',
        },
        {
          title: '3. 1,600:1 凝縮収縮とティモシェンコ半球状内釜の負圧圧潰',
          content: '水蒸気は液体の水の約 1,600 倍の体積を持ちます。冷却や冷水洗浄で蒸気が急凝縮すると -28 inHg（-95 kPa）の深真空が発生します。通常は -0.5 PSI で真空破壊弁が外気を入れますが、焦げ糖分やスケールで固着すると、外気圧（14.7 PSI）がティモシェンコ球殻座屈限界（P_crit ≈ 0.366·E·(t/R)² ≈ 12.0 PSI）を超え、4.76 mm 厚の 316L 内釜を内側に押し潰します。',
          type: 'warning',
          boxText: '真空ブレーカー点検：1/2" NPT 真空破壊弁を四半期ごとに分解・クエン酸洗浄し、冷却時の負圧座屈を防止してください。',
        },
        {
          title: '4. 硬水補充による LWCO スケール短絡と 550°C 空焚き焼損',
          content: '自立式ケトルは防錆剤入り蒸留水を封入し、導電式低水位遮断（LWCO）プローブで監視します。減水を水道水（硬水）で補充すると炭酸カルシウムが絶縁碍子に析出し、ジャケットが空でも通電して「満水」と誤判定します。バーナーが裸鋼を 550°C 超まで赤熱させ、冷水投入で水蒸気爆発を引き起こします。',
          type: 'warning',
          boxText: '蒸留水専用：水道水の補充や LWCO リレーのジャンパー短絡は厳禁です。半年ごとに電極を点検・除石灰してください。',
        },
        {
          title: '5. 高粘度ポレンタ・豆ペーストによる境界層熱滞留と過圧上昇',
          content: '透明なスープは自然対流が活発（U ≈ 1,850 W/m²·K）で蒸気が安定凝縮します。一方ポレンタ、つぶし豆、濃厚ルー（>15,000 cP）は釜肌に断熱境界層（U < 100 W/m²·K）を形成して伝熱を妨げ、バーナー熱量すべてが蒸気圧上昇に直結します。連続的な機械攪拌または手動スクレープが必須です。',
          type: 'tip',
          boxText: '高粘度調理ルール：高粘度デンプンメニューでは必ずスクレーパー攪拌機または連続攪拌を行い、焦げ付きと安全弁吹鳴を防いでください。',
        },
        {
          title: '6. FDA 食品衛生規程 § 3-501.14 2段階急速冷却と芽胞対策',
          content: 'FDA Food Code § 3-501.14 に従い、大量調理品は 57.2°C（135°F）から 21.1°C（70°F）へ 2 時間以内、さらに 5°C（41°F）以下へ合計 6 時間以内に冷却しウェルシュ菌芽胞の増殖を防ぐ必要があります。深釜に一晩放置せず、50 mm 以下の浅型ステンレスホテルパンへ小分けしブラストチラーまたは氷水浴で急冷してください。',
          type: 'fact',
          boxText: '急速冷却基準：仕上がり後は 5 cm 以下の浅型パンへ移し替え、2 時間以内に 57°C→21°C を通過させてください。',
        },
      ],
      conclusion: '業務用蒸気ジャケットケトルは ASME Section VIII の基本規則を守れば比類のない均一加熱を実現します：安全弁にプラグを入れない、真空ブレーカーを清掃する、蒸留水のみを補充して LWCO を守る、高粘度料理を攪拌する、そして FDA § 3-501.14 で急速冷却することです。',
      faqs: [
        {
          question: '蒸気ケトルの安全弁から水が漏れるときにプラグで塞ぐとなぜ危険なのですか？',
          answer: '3/4" NPT 排気口をプラグで塞ぐとリリーフ能力がゼロ（W = 0）になり、過熱水圧が 80〜100 PSI を超えて溶接部が破裂する BLEVE 爆発を起こします。',
        },
        {
          question: '蒸気ジャケットケトルのステンレス内釜が内側に凹んで潰れる原因は何ですか？',
          answer: '冷却時に蒸気が 1,600 分の 1 に凝縮収縮する際、真空破壊弁がスケールで固着していると -28 inHg の真空が生じ、外気圧（14.7 PSI）で内釜が座屈圧潰します。',
        },
        {
          question: 'ASME 規格で許容されている最高使用圧力（MAWP）超過限界は何％ですか？',
          answer: 'ASME BPVC Section VIII Div 1 § UG-125 により、安全弁は内圧を MAWP の 110% 以内（50 PSI 機は最大 55 PSI、30 PSI 機は最大 33 PSI）に抑える必要があります。',
        },
        {
          question: '密閉式蒸気ケトルのジャケットに普通の水道水を補充してもよいですか？',
          answer: 'いいえ。水道水のカルシウムスケールが低水位遮断（LWCO）プローブの絶縁部を短絡させ、空焚きで 550°C 以上に加熱しても満水と誤認識されます。',
        },
        {
          question: 'スープよりもポレンタや豆煮で安全リリーフ弁が作動しやすいのはなぜですか？',
          answer: '高粘度デンプン食品（>15,000 cP）は自然対流が起きず（U < 100 W/m²·K）壁面が断熱されるため、攪拌しないと蒸気凝縮が止まり圧力が急上昇するためです。',
        },
      ],
      relatedTools: [
        {
          name: '業務用ガス蒸気ジャケットケトル過圧モデラー',
          url: '/ja/tools/commercial-steam-jacket-kettle-modeler/',
        },
        {
          name: '業務用ティルティングパン熱歪み・油圧診断',
          url: '/ja/tools/commercial-tilting-braising-pan-modeler/',
        },
        {
          name: '圧力鍋爆発・安全リリーフ物理シミュレーター',
          url: '/ja/tools/pressure-cooker-instant-pot-safety-simulator/',
        },
      ],
    },
  },
  {
    slug: 'aga-la-cornue-insignia-gas-range-2026-cpsc-recalls-safety-guide',
    date: '2026-12-19',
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
      title: '2026 Gas & Dual-Fuel Range Recalls: AGA & La Cornue CornuFé (#26-756), Best Buy Insignia (#26-606), Gas Leak Physics & NO2/Benzene Ventilation',
      excerpt: 'Verified CPSC Recall #26-756 (AGA Elise/Mercury & La Cornue CornuFé missing gas test-port caps) and Recall #26-606 (Insignia NS-RGFGSS1/NS-RGFCGS2 accidental knob ignition)—plus Stanford NO2 & benzene exhaust hood safeguards.',
      intro: 'Gas and dual-fuel kitchen ranges combine pressurized fuel manifolds with open ignition sources—making small hardware omissions or accidental front-knob bumps immediate fire and explosion hazards. In 2026, two U.S. Consumer Product Safety Commission (CPSC) recalls flagged very different gas range failures: Recall #26-756 (September 10, 2026) covering ~3,992 US (+336 Canadian) luxury AGA Elise, AGA Mercury, and La Cornue CornuFé dual-fuel ranges missing a gas manifold test-port cap, and Recall #26-606 (July 9, 2026) covering ~3,820 US (+~700 Canadian) Best Buy Insignia front-control gas ranges whose knobs can turn on inadvertently.',
      sections: [
        {
          title: '1. CPSC Recall #26-756 (Sept 10, 2026): AGA & La Cornue Dual-Fuel Gas Leak Risk',
          content: 'Recall #26-756 affects roughly 3,992 freestanding dual-fuel ranges in the United States (plus 336 in Canada) manufactured between March 19, 2025 and July 24, 2026—specifically AGA Elise and Mercury Series (36- and 48-inch) and La Cornue CornuFé Series (36- and 43-inch / CornuFé 90 and 110) models. A missing threaded cap on the internal gas manifold test port permits raw natural gas or propane to leak into the chassis cavity near electric oven relays and spark igniters, creating acute fire and explosion risks.',
          type: 'warning',
          boxText: 'AGA / La Cornue Action: Shut off the gas supply valve to affected Mar 2025–Jul 2026 units immediately and book a free test-cap repair at 1-888-257-7912 or agarangeusa.com/testcap-recall / lacornueusa.com/testcap-recall.',
        },
        {
          title: '2. CPSC Recall #26-606 (July 9, 2026): Best Buy Insignia Front-Knob Accidental Ignition',
          content: 'Recall #26-606 spans approximately 3,820 Best Buy Insignia front-control gas ranges in the U.S. (plus ~700 in Canada), covering Models NS-RGFGSS1 and NS-RGFCGS2 sold through March 2026. Front-mounted burner control knobs positioned along the waist-height fascia can be bumped and rotated inadvertently by adults, children, or jumping pets—releasing unlit gas or igniting paper towels, wooden cutting boards, or empty pans left resting on cooktop grates.',
          type: 'warning',
          boxText: 'Insignia Gas Range Action: Check oven-door/frame rating labels for NS-RGFGSS1 or NS-RGFCGS2, keep the cooktop totally clear, and claim your free remedy via recallrtr.com/range or 800-566-7498.',
        },
        {
          title: '3. Gas Manifold Pressure, Mercaptan Odorant & LEL Explosion Limits',
          content: 'Residential natural gas appliances operate at roughly 3.5 to 7 inches water column (~0.13–0.25 PSI, or 10–11 inWC for LP propane) regulated ahead of burner valves. Even a pinhole test-port leak inside an enclosed range body can rapidly raise pocket concentrations into the Lower Explosive Limit (LEL) for methane (5.0% by volume) or propane (2.1% by volume)—explaining why NFPA 54 strictly bans checking leaks with matches and requires electronic combustible gas sensors or soapy-bubble solution.',
          type: 'fact',
          boxText: 'Odor Emergency Rule: If you smell rotten-egg mercaptan near any stove, do NOT flip light switches or unplug cords; evacuate immediately, shut the exterior gas valve if safe, and call emergency services.',
        },
        {
          title: '4. Stanford & PubMed Research: NO2 & Carcinogenic Benzene Emissions During Routine Cooking',
          content: 'Even leak-free gas ranges produce indoor combustion byproducts. Peer-reviewed Stanford studies (Lebel et al., 2022 and Kashtan et al., 2023 in Environmental Science & Technology) measured elevated nitrogen dioxide (NO₂) and carcinogenic benzene from gas burners and ovens—with benzene plumes lingering throughout bedrooms for hours in unventilated kitchens and NO₂ frequently exceeding EPA 1-hour outdoor benchmarks (100 ppb) during routine boiling or roasting.',
          type: 'fact',
          boxText: 'Air Quality Target: Always run an externally vented range hood (≥250–400 CFM capture) on back burners whenever lighting gas burners or preheating a gas oven.',
        },
        {
          title: '5. Why Recirculating Charcoal-Filter Hoods Fail Gas Combustion Byproducts',
          content: 'Many apartment microwave-hood combos simply blow stove exhaust through thin aluminum grease meshes and small carbon pads back into the kitchen. While grease baffles trap aerosolized oil droplets, recirculating units cannot remove CO, NO₂, ultrafine particulates, or volatile benzene effectively. Pairing rear-burner cooking with an externally ducted exhaust hood—or opening cross-breeze windows with a box fan exhausting outward—cuts peak indoor NO₂ and benzene levels by 70%–90%.',
          type: 'tip',
          boxText: 'Ventilation Upgrade: Verify your hood ducts outdoors (not back onto top cabinets); cook long simmers on rear burners directly under the hood capture canopy.',
        },
        {
          title: '6. 60-Second Gas Range Audit: Knob Locks, CO Alarms & Induction Upgrades',
          content: 'Protect any gas-equipped kitchen with three steps: (1) inspect the rating plate against Recall #26-756, #26-606, and front-knob LG/Samsung notices; (2) install UL-listed combination carbon monoxide + explosive gas detectors ~10–15 feet from the kitchen and test batteries monthly; and (3) keep cooktop grates 100% free of pizza boxes, plastic bags, and cutting boards—or switch to induction when replacing aging gas units.',
          type: 'tip',
          boxText: '3-Step Check: Verify model plates, never store combustibles on stove grates, and verify your kitchen has an active UL 2034 / 1484 CO + gas alarm.',
        },
      ],
      conclusion: 'CPSC Recalls #26-756 (AGA / La Cornue missing manifold cap) and #26-606 (Insignia front-mounted knobs) underscore that gas ranges demand both hardware verification and active ventilation. Check your model tag today, install free recall repairs immediately, and run ducted exhaust every time burners ignite.',
      faqs: [
        {
          question: 'Which ranges are included in CPSC Recall #26-756?',
          answer: 'Recall #26-756 (Sept 10, 2026) covers ~3,992 US and 336 Canadian freestanding AGA Elise and Mercury (36" & 48") and La Cornue CornuFé (36" & 43" / 90 & 110) dual-fuel ranges built March 19, 2025 through July 24, 2026 that may lack a gas test-port cap.',
        },
        {
          question: 'Which Best Buy Insignia gas ranges were recalled under #26-606?',
          answer: 'Recall #26-606 (July 9, 2026) covers ~3,820 US (plus ~700 Canadian) Insignia front-control gas ranges, Models NS-RGFGSS1 and NS-RGFCGS2, due to accidental front-knob activation fire hazards.',
        },
        {
          question: 'How do I claim free repairs for the AGA / La Cornue or Insignia recalls?',
          answer: 'For AGA / La Cornue (#26-756), shut off gas and call 1-888-257-7912 or visit agarangeusa.com/testcap-recall or lacornueusa.com/testcap-recall. For Insignia (#26-606), visit recallrtr.com/range or call Best Buy at 800-566-7498.',
        },
        {
          question: 'Do gas stoves emit benzene and NO2 even when there is no gas leak?',
          answer: 'Yes. Peer-reviewed Stanford research (Kashtan et al., 2023; Lebel et al., 2022) measured significant NO₂ and benzene formation from normal methane/propane combustion—making externally ducted range hoods essential.',
        },
        {
          question: 'How should I check for a suspected gas leak around a stove?',
          answer: 'Never use a flame or switch electrical lights on or off. Evacuate immediately if you smell sulfur/mercaptan odor, call your gas utility or 911 from outside, and use soapy-water bubble checks or UL-certified gas detectors only on low-pressure inspection.',
        },
      ],
      relatedTools: [
        {
          name: 'Kitchen Product & Barcode Recalls Scanner',
          url: '/tools/product-recalls-scanner/',
        },
        {
          name: 'Gas Stove Benzene & NO2 Exposure Calculator',
          url: '/tools/gas-stove-benzene-no2-calculator/',
        },
        {
          name: 'Range Hood Extraction Efficiency Modeler',
          url: '/tools/range-hood-extraction-efficiency-modeler/',
        },
      ],
    },
    es: {
      title: 'Retiradas 2026 de Estufas a Gas y Duales: AGA y La Cornue CornuFé (#26-756), Best Buy Insignia (#26-606) y Ventilación contra NO2/Benceno',
      excerpt: 'Detalles oficiales de la retirada CPSC #26-756 (estufas AGA Elise/Mercury y La Cornue CornuFé sin tapón de prueba de gas) y #26-606 (Insignia NS-RGFGSS1/NS-RGFCGS2 por perillas frontales), más física de fugas y extracción de NO₂/benceno.',
      intro: 'Las estufas a gas y duales combinan colectores de combustible presurizados con chispas eléctricas y llamas abiertas. En 2026, dos retiradas de la CPSC de EE. UU. revelaron fallos críticos: la retirada #26-756 (10 de septiembre de 2026) sobre ~3,992 unidades en EE. UU. (+336 en Canadá) de estufas AGA Elise, AGA Mercury y La Cornue CornuFé a las que puede faltarles el tapón del puerto de prueba de gas, y la retirada #26-606 (9 de julio de 2026) de ~3,820 estufas Best Buy Insignia cuyos mandos frontales pueden encenderse por roce accidental.',
      sections: [
        {
          title: '1. Retirada CPSC #26-756 (Sept 2026): Fuga de Gas en AGA y La Cornue CornuFé',
          content: 'Abarca ~3,992 estufas duales en EE. UU. (+336 en Canadá) fabricadas del 19 de marzo de 2025 al 24 de julio de 2026: series AGA Elise y Mercury (36 y 48 pulgadas) y La Cornue CornuFé (36 y 43 pulgadas / modelos 90 y 110). La ausencia de un tapón roscado en el puerto de prueba del colector permite fugas de gas natural o propano hacia el chasis eléctrico, creando riesgo grave de incendio y explosión.',
          type: 'warning',
          boxText: 'Acción AGA / La Cornue: Cierre la llave de gas de inmediato y solicite reparación gratuita al 1-888-257-7912 o en agarangeusa.com/testcap-recall y lacornueusa.com/testcap-recall.',
        },
        {
          title: '2. Retirada CPSC #26-606 (Jul 2026): Mandos Frontales Best Buy Insignia',
          content: 'Incluye ~3,820 estufas de gas Insignia en EE. UU. (+~700 en Canadá), modelos NS-RGFGSS1 y NS-RGFCGS2 vendidos hasta marzo de 2026. Las perillas frontales a la altura de la cintura pueden girarse accidentalmente por contacto humano o de mascotas, encendiendo quemadores bajo cajas de pizza, tablas de cortar o trapos.',
          type: 'warning',
          boxText: 'Acción Insignia: Revise la placa de modelo (NS-RGFGSS1 / NS-RGFCGS2), mantenga la cubierta libre de objetos y solicite asistencia gratuita en recallrtr.com/range o al 800-566-7498.',
        },
        {
          title: '3. Presión de Colector, Odorante Mercaptano y Límites Explosivos (LEL)',
          content: 'Los quemadores domésticos operan a ~3.5–7 pulgadas de columna de agua en gas natural (10–11 inWC en propano). Incluso una fuga minúscula en una cavidad cerrada puede alcanzar el Límite Inferior de Explosividad del metano (5.0% vol.) o propano (2.1% vol.), razón por la que la norma NFPA 54 prohíbe llamas para detectar fugas y exige detectores electrónicos o solución jabonosa.',
          type: 'fact',
          boxText: 'Emergencia por Olor: Si percibe olor a huevo podrido (mercaptano), NO accione interruptores ni desenchufe cables; evacue, cierre la válvula exterior si es seguro y llame a emergencias.',
        },
        {
          title: '4. Estudios Stanford/PubMed: Emisión de NO2 y Benceno al Cocinar',
          content: 'Incluso sin fugas, la combustión de gas produce contaminantes tóxicos. Estudios revisados por pares de Stanford (Lebel et al., 2022 y Kashtan et al., 2023 en Environmental Science & Technology) midieron altas concentraciones de dióxido de nitrógeno (NO₂) y benceno carcinógeno que permanecen horas en viviendas sin campana extractora exterior.',
          type: 'fact',
          boxText: 'Calidad del Aire: Encienda siempre una campana con salida al exterior (≥250–400 CFM) y cocine en los quemadores traseros al usar gas.',
        },
        {
          title: '5. Por Qué las Campanas Recirculantes de Carbón Fallan Frente al NO2',
          content: 'Los microondas-campana recirculantes devuelven el aire a la cocina tras pasar por mallas antigrasa y filtros finos de carbón que no retienen CO, NO₂ ni benceno gaseoso. Ventilar al exterior o combinar quemadores traseros con flujo cruzado hacia ventana reduce los picos de NO₂ y benceno entre 70% y 90%.',
          type: 'tip',
          boxText: 'Mejora de Ventilación: Verifique si su campana expulsa el aire fuera del edificio; reserve cocciones largas para los quemadores posteriores.',
        },
        {
          title: '6. Lista de 60 Segundos: Bloqueos, Detectores UL y Transición a Inducción',
          content: 'Proteja su cocina en tres pasos: (1) verifique su placa frente a #26-756, #26-606 y avisos de LG/Samsung; (2) instale alarmas combinadas de monóxido de carbono y gas combustible certificadas UL; y (3) mantenga la estufa libre de cartón o plásticos, o evalúe pasar a inducción electromagnética.',
          type: 'tip',
          boxText: 'Auditoría Rápida: Compruebe modelos, retire objetos inflamables de las parrillas y verifique detectores UL 2034 / 1484 activos.',
        },
      ],
      conclusion: 'Las retiradas CPSC #26-756 (AGA / La Cornue sin tapón de colector) y #26-606 (perillas frontales Insignia) demuestran que toda estufa a gas exige revisión física y extracción exterior constante. Compruebe su modelo hoy y ventile al exterior en cada uso.',
      faqs: [
        {
          question: '¿Qué estufas abarca la retirada CPSC #26-756?',
          answer: 'Cubre ~3,992 unidades en EE. UU. y 336 en Canadá de AGA Elise, AGA Mercury (36" y 48") y La Cornue CornuFé (36" y 43" / 90 y 110) fabricadas entre el 19 de marzo de 2025 y el 24 de julio de 2026.',
        },
        {
          question: '¿Qué modelos Insignia de Best Buy están en la retirada #26-606?',
          answer: 'Incluye ~3,820 unidades en EE. UU. (+~700 en Canadá) de los modelos NS-RGFGSS1 y NS-RGFCGS2 por encendido accidental de perillas frontales.',
        },
        {
          question: '¿Cómo solicito la reparación gratuita de AGA, La Cornue o Insignia?',
          answer: 'Para AGA/La Cornue (#26-756) cierre el gas y llame al 1-888-257-7912 o entre a agarangeusa.com/testcap-recall / lacornueusa.com/testcap-recall. Para Insignia (#26-606), visite recallrtr.com/range o llame al 800-566-7498.',
        },
        {
          question: '¿Las estufas a gas emiten benceno y NO2 aunque no tengan fugas?',
          answer: 'Sí. Estudios de Stanford (Kashtan et al., 2023; Lebel et al., 2022) comprobaron emisiones significativas de NO₂ y benceno durante la combustión normal sin extracción exterior.',
        },
        {
          question: '¿Cómo debo actuar si sospecho una fuga de gas en la cocina?',
          answer: 'Nunca encienda fósforos ni toque interruptores eléctricos. Evacue de inmediato ante olor a mercaptano y llame al servicio de emergencia desde el exterior.',
        },
      ],
      relatedTools: [
        {
          name: 'Escáner de Retiradas y Códigos de Cocina',
          url: '/es/tools/product-recalls-scanner/',
        },
        {
          name: 'Calculadora de Benceno y NO2 en Estufas a Gas',
          url: '/es/tools/gas-stove-benzene-no2-calculator/',
        },
        {
          name: 'Simulador de Extracción de Campana de Cocina',
          url: '/es/tools/range-hood-extraction-efficiency-modeler/',
        },
      ],
    },
    pt: {
      title: 'Recalls 2026 de Fogões a Gás e Dual-Fuel: AGA e La Cornue CornuFé (#26-756), Best Buy Insignia (#26-606) e Ventilação contra NO2/Benzeno',
      excerpt: 'Detalhes oficiais do recall CPSC #26-756 (fogões AGA Elise/Mercury e La Cornue CornuFé sem tampão de teste de gás) e #26-606 (Insignia NS-RGFGSS1/NS-RGFCGS2 por botões frontais), mais física de vazamentos e exaustão de NO₂/benzeno.',
      intro: 'Fogões a gás e dual-fuel combinam coletores pressurizados com faíscas elétricas e chamas abertas. Em 2026, dois recalls da CPSC americana destacaram falhas graves: o Recall #26-756 (10 de setembro de 2026) cobrindo ~3.992 unidades nos EUA (+336 no Canadá) dos modelos AGA Elise, AGA Mercury e La Cornue CornuFé sem tampão na porta de teste de gás, e o Recall #26-606 (9 de julho de 2026) de ~3.820 fogões Best Buy Insignia cujos botões frontais podem girar acidentalmente.',
      sections: [
        {
          title: '1. Recall CPSC #26-756 (Set 2026): Risco de Vazamento em AGA e La Cornue CornuFé',
          content: 'O recall #26-756 envolve ~3.992 fogões dual-fuel nos EUA (+336 no Canadá) fabricados de 19 de março de 2025 a 24 de julho de 2026—séries AGA Elise e Mercury (36" e 48") e La Cornue CornuFé (36" e 43" / 90 e 110). A falta do tampão roscado na porta de teste do coletor permite vazamento de gás natural ou GLP junto a relés e acendedores elétricos, criando risco grave de incêndio e explosão.',
          type: 'warning',
          boxText: 'Ação AGA / La Cornue: Feche o registro de gás imediatamente e agende o reparo gratuito pelo 1-888-257-7912 ou em agarangeusa.com/testcap-recall e lacornueusa.com/testcap-recall.',
        },
        {
          title: '2. Recall CPSC #26-606 (Jul 2026): Botões Frontais Best Buy Insignia',
          content: 'Envolve ~3.820 fogões a gás Insignia nos EUA (+~700 no Canadá), modelos NS-RGFGSS1 e NS-RGFCGS2 vendidos até março de 2026. Os botões frontais na altura da cintura podem ser acionados acidentalmente por adultos, crianças ou animais, liberando gás sem chama ou incendiando tábuas, caixas de pizza e panos sobre as grelhas.',
          type: 'warning',
          boxText: 'Ação Insignia: Confira a etiqueta do modelo (NS-RGFGSS1 / NS-RGFCGS2), mantenha as grelhas livres e solicite o reparo gratuito em recallrtr.com/range ou 800-566-7498.',
        },
        {
          title: '3. Pressão de Coletor, Odorante Mercaptano e Limites Explosivos (LEL)',
          content: 'Queimadores residenciais operam a ~3,5–7 polegadas de coluna d’água em gás natural (10–11 inWC em GLP). Mesmo um microvazamento no chassi fechado atinge rápido o Limite Inferior de Explosividade do metano (5,0% vol.) ou propano (2,1% vol.), razão pela qual a NFPA 54 proíbe chama para testes e exige sensores eletrônicos ou espuma de sabão.',
          type: 'fact',
          boxText: 'Emergência de Cheiro: Ao sentir odor de enxofre/ovo podre perto do fogão, NÃO acione interruptores nem tomadas; evacue, feche o registro externo se seguro e chame socorro.',
        },
        {
          title: '4. Estudos Stanford/PubMed: Emissão de NO2 e Benzeno no Uso Diário',
          content: 'Mesmo sem vazamentos, queimadores a gás geram subprodutos tóxicos. Pesquisas de Stanford (Lebel et al., 2022 e Kashtan et al., 2023 na Environmental Science & Technology) detectaram picos de dióxido de nitrogênio (NO₂) e benzeno cancerígeno permanecendo por horas em cozinhas sem coifa com duto externo.',
          type: 'fact',
          boxText: 'Meta de Ventilação: Ligue sempre uma coifa com exaustão externa (≥250–400 CFM) e priorize os queimadores traseiros sob a zona de captura.',
        },
        {
          title: '5. Por Que Coifas Depuradoras de Carvão Falham contra NO2 e Benzeno',
          content: 'Micro-ondas/depuradores recirculantes devolvem gases à cozinha após filtrar apenas gordura e parte de odores, sendo ineficazes contra CO, NO₂ e benzeno gasoso. Exaustão dutada para fora ou ventilação cruzada dirigida para janela reduz picos de NO₂ e benzeno em 70%–90%.',
          type: 'tip',
          boxText: 'Upgrade de Exaustão: Confira se sua coifa possui duto externo real; concentre cozimentos longos nas bocas traseiras diretamente sob a coifa.',
        },
        {
          title: '6. Checklist de 60 Segundos: Travas, Detectores UL e Indução',
          content: 'Proteja sua cozinha em três passos: (1) confira a placa contra #26-756, #26-606 e alertas LG/Samsung; (2) instale detectores UL combinados de CO e gás combustível; e (3) nunca apoie caixas de papelão ou tábuas nas grelhas, avaliando fogões de indução na próxima troca.',
          type: 'tip',
          boxText: 'Auditoria em 3 Passos: Cheque placas de modelo, libere as grelhas de inflamáveis e mantenha detector UL 2034 / 1484 ativo.',
        },
      ],
      conclusion: 'Os recalls CPSC #26-756 (AGA / La Cornue sem tampão no coletor) e #26-606 (botões frontais Insignia) reforçam a importância de inspecionar o equipamento e ventilar gases de combustão para fora em todo preparo.',
      faqs: [
        {
          question: 'Quais fogões fazem parte do Recall CPSC #26-756?',
          answer: 'Cobre ~3.992 unidades nos EUA e 336 no Canadá dos modelos AGA Elise, AGA Mercury (36" e 48") e La Cornue CornuFé (36" e 43" / 90 e 110) fabricados entre 19 de março de 2025 e 24 de julho de 2026.',
        },
        {
          question: 'Quais fogões Insignia da Best Buy foram recolhidos no #26-606?',
          answer: 'Abrange ~3.820 unidades nos EUA (+~700 no Canadá) dos modelos NS-RGFGSS1 e NS-RGFCGS2 devido ao risco de acionamento acidental dos botões frontais.',
        },
        {
          question: 'Como solicitar o reparo gratuito para AGA, La Cornue ou Insignia?',
          answer: 'Para AGA / La Cornue (#26-756), feche o gás e ligue para 1-888-257-7912 ou acesse agarangeusa.com/testcap-recall e lacornueusa.com/testcap-recall. Para Insignia (#26-606), acesse recallrtr.com/range ou ligue para 800-566-7498.',
        },
        {
          question: 'Fogões a gás liberam benzeno e NO2 mesmo sem vazamento?',
          answer: 'Sim. Estudos da Universidade Stanford (Kashtan et al., 2023; Lebel et al., 2022) comprovaram formação relevante de NO₂ e benzeno na queima cotidiana sem exaustão dutada.',
        },
        {
          question: 'Como agir se houver suspeita de vazamento de gás na cozinha?',
          answer: 'Jamais acenda fósforos nem mexa em interruptores de luz. Evacue imediatamente ao sentir odor de gás e acione a companhia de gás pelo telefone fora do imóvel.',
        },
      ],
      relatedTools: [
        {
          name: 'Scanner de Recalls e Códigos de Cozinha',
          url: '/pt/tools/product-recalls-scanner/',
        },
        {
          name: 'Calculadora de Benzeno e NO2 em Fogões a Gás',
          url: '/pt/tools/gas-stove-benzene-no2-calculator/',
        },
        {
          name: 'Modelador de Extração de Coifa de Cozinha',
          url: '/pt/tools/range-hood-extraction-efficiency-modeler/',
        },
      ],
    },
    'zh-cn': {
      title: '2026 燃气与双燃料灶召回安全指南：AGA & La Cornue (#26-756)、Best Buy Insignia (#26-606) 漏气隐患与 NO2/苯排风防护',
      excerpt: '权威核查 CPSC 召回 #26-756（AGA Elise/Mercury 与 La Cornue CornuFé 缺失燃气测压口堵头）及 #26-606（Insignia NS-RGFGSS1/NS-RGFCGS2 前置旋钮误触点火）召回措施，并解析斯坦福 NO₂/苯排放科学防护。',
      intro: '燃气灶和双燃料炉灶同时集合了可燃气管路与高频电火花点火器，微小的装配疏漏或前置旋钮误触即可酿成严重火灾与爆燃事故。2026 年美国消费品安全委员会（CPSC）接连发布两项重要燃气灶召回：#26-756（2026 年 9 月 10 日）涉及美国 ~3,992 台及加拿大 336 台缺失燃气测试口堵头的 AGA Elise、Mercury 与 La Cornue CornuFé 双燃料炉灶；#26-606（2026 年 7 月 9 日）涵盖 ~3,820 台 Best Buy Insignia 前置旋钮误触起火燃气灶。',
      sections: [
        {
          title: '1. CPSC 召回 #26-756（2026年9月）：AGA 与 La Cornue 缺失燃气测试口堵头',
          content: '召回 #26-756 涉及 2025 年 3 月 19 日至 2026 年 7 月 24 日生产的 AGA Elise/Mercury（36 及 48 英寸）与 La Cornue CornuFé（36 及 43 英寸 / 90 与 110 型）独立式双燃料炉灶（美国 ~3,992 台、加拿大 336 台）。内部燃气管汇测压口可能遗漏密封螺纹堵头，导致天然气或丙烷直接漏入电器腔体，引发严重的火灾与爆炸风险。',
          type: 'warning',
          boxText: 'AGA / La Cornue 紧急处理：立即关闭涉事 2025–2026 年款炉灶燃气总阀，致电 1-888-257-7912 或登录 agarangeusa.com/testcap-recall / lacornueusa.com/testcap-recall 预约免费维修。',
        },
        {
          title: '2. CPSC 召回 #26-606（2026年7月）：Best Buy Insignia 前置旋钮误触起火',
          content: '召回 #26-606 覆盖美国 ~3,820 台及加拿大 ~700 台截至 2026 年 3 月售出的 Best Buy Insignia 前置控气燃气灶（型号 NS-RGFGSS1 与 NS-RGFCGS2）。位于腰部高度的前面板旋钮极易被成人身体、儿童或宠物意外碰转点火，释放未燃燃气或引燃灶台上的披萨盒、木砧板与厨房纸。',
          type: 'warning',
          boxText: 'Insignia 核查行动：检查炉门铭牌是否为 NS-RGFGSS1 或 NS-RGFCGS2，严禁在灶面放置任何杂物，通过 recallrtr.com/range 或 800-566-7498 申请免费整改方案。',
        },
        {
          title: '3. 燃气管压、乙硫醇加臭剂与甲烷/丙烷爆炸下限 (LEL)',
          content: '家用天然气灶阀前供气压力约为 3.5–7 英寸水柱（液化丙烷约 10–11 inWC）。即使在炉体封闭内腔发生针孔微漏，甲烷（爆炸下限 LEL 5.0% 体积比）或丙烷（LEL 2.1%）也会迅速积聚至爆燃浓度。NFPA 54 严禁明火试漏，仅允许使用电子可燃气体检漏仪或肥皂水检漏。',
          type: 'fact',
          boxText: '漏气应急守则：闻到臭鸡蛋味（加臭剂）时绝对禁止开关电灯或拔插头！立即撤离室外、关闭室外总阀并拨打燃气抢修或火警电话。',
        },
        {
          title: '4. 斯坦福大学同行评审研究：正常明火烹饪产生的 NO2 与致癌物苯',
          content: '即便灶具完全无漏气，燃气明火燃烧仍会释放室内污染物。斯坦福大学发表于《Environmental Science & Technology》的同行评审研究（Lebel et al., 2022；Kashtan et al., 2023）实测证明，燃气灶与燃气烤箱会持续生成二氧化氮（NO₂）和致癌物苯——在未开外排油烟机时苯浓度可在室内停留数小时，NO₂ 亦常突破 EPA 1 小时 100 ppb 安全参考线。',
          type: 'fact',
          boxText: '室内空气红线：每次点燃燃气灶或预热燃气烤箱时，必须开启直通室外的抽油烟机（≥250–400 CFM），并优先使用靠墙后灶眼。',
        },
        {
          title: '5. 为何内循环活性炭油烟机无法消除 NO2 与苯危害',
          content: '许多公寓使用的无外排微波炉一体烟机仅通过金属防油网和薄活性炭棉过滤后便将废气排回室内。此类装置虽可拦截部分油滴，却几乎无法吸附 CO、NO₂、超细颗粒物及气态苯。换装外排烟道或烹饪时开启对流窗户并向外排风可将峰值 NO₂ 与苯降低 70%–90%。',
          type: 'tip',
          boxText: '排风升级：确认油烟机烟管真正直排室外而非吹回吊柜顶部；长时间炖煮务必放在油烟机正下方的后排炉眼。',
        },
        {
          title: '6. 60 秒燃气灶安全巡检：旋钮锁、UL 报警器与电磁感应替代',
          content: '三步加固家庭燃气安全：(1) 核对铭牌排查 #26-756、#26-606 及 LG/Samsung 前置旋钮召回；(2) 在距厨房约 3–4.5 米处安装 UL 认证一氧化碳+可燃气体双模报警器并每月测试；(3) 保持炉面绝对清空，老旧换代时优先考虑无明火电磁感应灶。',
          type: 'tip',
          boxText: '三步安全巡检：核查型号铭牌、严禁灶面堆放纸盒砧板、确认 UL 2034 / 1484 双报警器电池正常。',
        },
      ],
      conclusion: 'CPSC 召回 #26-756（AGA / La Cornue 缺失测试堵头）与 #26-606（Insignia 前置旋钮误触）再次表明，燃气灶需要及时的硬件召回核查与持续的外排通风。请立即核对您家中炉灶型号并全程开启外排油烟机。',
      faqs: [
        {
          question: 'CPSC 召回 #26-756 涵盖哪些品牌与型号的炉灶？',
          answer: '涵盖 2025 年 3 月 19 日至 2026 年 7 月 24 日生产的 AGA Elise、AGA Mercury（36/48 英寸）与 La Cornue CornuFé（36/43 英寸 / 90 与 110 型）双燃料炉灶（美国 ~3,992 台、加拿大 336 台）。',
        },
        {
          question: 'Best Buy Insignia #26-606 召回涉及哪些型号？',
          answer: '涉及约 3,820 台美国及 ~700 台加拿大销售的 Insignia 前置控气燃气灶，型号为 NS-RGFGSS1 和 NS-RGFCGS2，存在前置旋钮意外碰撞点火起火隐患。',
        },
        {
          question: '如何申请 AGA / La Cornue 或 Insignia 的免费召回维修？',
          answer: 'AGA/La Cornue（#26-756）请关闭燃气后致电 1-888-257-7912 或访问 agarangeusa.com/testcap-recall / lacornueusa.com/testcap-recall；Insignia（#26-606）请访问 recallrtr.com/range 或致电 800-566-7498。',
        },
        {
          question: '燃气灶没有漏气时也会排放苯和二氧化氮（NO2）吗？',
          answer: '会的。斯坦福大学发表于 ES&T 的研究（Kashtan 等 2023；Lebel 等 2022）证实正常甲烷/丙烷燃烧会产生显著 NO₂ 和致癌物苯，必须依赖直排室外油烟机排出。',
        },
        {
          question: '怀疑燃气灶周围漏气时应该如何正确排查？',
          answer: '绝对禁止使用打火机试漏或触动电源开关。闻到臭鸡蛋异味应立即撤离室外并拨打燃气抢修电话；专业人员仅使用肥皂水或防爆电子检漏仪查漏。',
        },
      ],
      relatedTools: [
        {
          name: '厨房产品条码与官方召回扫描器',
          url: '/zh-cn/tools/product-recalls-scanner/',
        },
        {
          name: '燃气灶苯与二氧化氮室内暴露计算器',
          url: '/zh-cn/tools/gas-stove-benzene-no2-calculator/',
        },
        {
          name: '厨房抽油烟机排风效率模拟器',
          url: '/zh-cn/tools/range-hood-extraction-efficiency-modeler/',
        },
      ],
    },
    ja: {
      title: '2026年 ガスコンロ・デュアルフューエルレンジ リコール安全ガイド：AGA & La Cornue (#26-756)・Best Buy Insignia (#26-606) と NO2/ベンゼン換気',
      excerpt: 'CPSC リコール #26-756（AGA Elise/Mercury・La Cornue CornuFé のガス試験口キャップ欠落）および #26-606（Insignia NS-RGFGSS1/NS-RGFCGS2 前面つまみ誤作動発火）の公式対処法と、スタンフォード大学 NO₂・ベンゼン排出研究を解説。',
      intro: 'ガスレンジやデュアルフューエルレンジは、加圧されたガス配管と電気点火装置・裸火が同居するため、わずかな部品欠落や前面つまみの誤接触が火災や爆発へ直結します。2026 年、米国 CPSC は 2 件のガスレンジリコールを発表しました：#26-756（2026年9月10日、AGA Elise/Mercury および La Cornue CornuFé 約 3,992 台のテストポートキャップ欠落）と #26-606（2026年7月9日、Best Buy Insignia 約 3,820 台の前面ノブ誤点灯リスク）です。',
      sections: [
        {
          title: '1. CPSC リコール #26-756（2026年9月）：AGA ＆ La Cornue ガス漏れ火災リスク',
          content: '2025年3月19日〜2026年7月24日製造の AGA Elise / Mercury（36・48インチ）および La Cornue CornuFé（36・43インチ / 90・110）自立型デュアルフューエルレンジ（米国約 3,992 台、カナダ 336 台）が対象です。内部ガスマニホールドのテストポート用ねじキャップが欠落していると、オーブン電気リレー付近へ生ガスが漏れ火災・爆発を引き起こす恐れがあります。',
          type: 'warning',
          boxText: 'AGA / La Cornue 対処：直ちにガス元栓を閉じ、1-888-257-7912 または agarangeusa.com/testcap-recall / lacornueusa.com/testcap-recall で無償点検修理を申し込んでください。',
        },
        {
          title: '2. CPSC リコール #26-606（2026年7月）：Best Buy Insignia 前面ノブ誤作動',
          content: '2026年3月まで販売された Best Buy Insignia 前面操作式ガスレンジ（NS-RGFGSS1 / NS-RGFCGS2、米国約 3,820 台、カナダ約 700 台）が対象です。腰の高さに並ぶ前面バーナーつまみに体やペットが触れて意図せず点火し、五徳の上のピザ箱や木製まな板に着火する危険があります。',
          type: 'warning',
          boxText: 'Insignia 対処：本体銘板で NS-RGFGSS1 / NS-RGFCGS2 を確認し、コンロ上に物を置かず recallrtr.com/range または 800-566-7498 で無償対策キットを請求してください。',
        },
        {
          title: '3. マニホールド供給圧・付臭剤メルカプタンと爆発下限界 (LEL)',
          content: '家庭用ガスコンロの供給圧は都市ガスで約 3.5〜7 インチ水柱（プロパン約 10〜11 inWC）です。密閉されたレンジ内部での微少漏れでも、メタン（爆発下限界 LEL 5.0%）やプロパン（2.1%）の爆発濃度に達する可能性があるため、NFPA 54 は火気点検を厳禁とし電子検知器または石鹸水のみを認めています。',
          type: 'fact',
          boxText: 'ガス臭緊急手順：腐卵臭（メルカプタン）を感じたら絶対に照明スイッチやコンセントに触れず、直ちに屋外へ避難しガス会社・消防へ通報してください。',
        },
        {
          title: '4. スタンフォード大学論文：日常調理での NO2 と発がん性ベンゼン排出',
          content: 'ガス漏れがなくても燃焼副生成物は発生します。スタンフォード大学の査読論文（Lebel et al., 2022; Kashtan et al., 2023, Environmental Science & Technology）は、ガスバーナー・ガスオーブン使用時に二酸化窒素（NO₂）や発がん性ベンゼンが排出され、換気扇未使用時には数時間室内に滞留し NO₂ が EPA 1時間値（100 ppb）を超え得ることを実証しました。',
          type: 'fact',
          boxText: '換気基準：ガス点火やオーブン予熱時は必ず屋外排気型レンジフード（≥250–400 CFM）を稼働し、可能な限り奥側のバーナーを使用してください。',
        },
        {
          title: '5. 循環式（ダクトレス）活性炭フードが NO2 やベンゼンを除去できない理由',
          content: 'グリスフィルターと薄い活性炭パッドを通し室内へ空気を戻す循環式フードは、油煙は捕捉できても一酸化炭素、NO₂、気体ベンゼンはほとんど除去できません。屋外直結ダクト排気への切り替え、または奥側コンロ調理＋窓の交差換気でピーク NO₂・ベンゼン濃度を 70%〜90% 低減できます。',
          type: 'tip',
          boxText: '換気改善策：レンジフードが屋外へ排気されているかダクトを確認し、長時間の煮込みはフード真下の奥コンロで行ってください。',
        },
        {
          title: '6. 60秒コンロ安全点検：ノブロック・UL 警報器・IH への更新検討',
          content: '3 ステップで安全を確保しましょう：(1) 銘板を #26-756・#26-606 や LG/Samsung リコールと照合、(2) 台所付近に UL 認証の CO＋可燃性ガス警報器を設置し月次テスト、(3) 五徳の上に紙袋・ピザ箱・まな板を絶対置かない（買い替え時は IH クッキングヒーターも検討）。',
          type: 'tip',
          boxText: '3点点検：型式確認、コンロ上の可燃物ゼロ徹底、UL 2034 / 1484 一酸化炭素・ガス警報器の作動確認を実施しましょう。',
        },
      ],
      conclusion: 'CPSC リコール #26-756（AGA / La Cornue キャップ欠落）と #26-606（Insignia 前面ノブ誤点灯）は、ガス機器の型式点検と常時屋外換気の重要性を示しています。今すぐ銘板を確認し、リコール修理と適切な排気運転を徹底してください。',
      faqs: [
        {
          question: 'CPSC リコール #26-756 の対象となるガスレンジはどれですか？',
          answer: '2025年3月19日〜2026年7月24日製造の AGA Elise・Mercury（36/48インチ）および La Cornue CornuFé（36/43インチ / 90・110）自立型デュアルフューエルレンジ（米国約 3,992 台・カナダ 336 台）です。',
        },
        {
          question: 'Best Buy Insignia #26-606 リコール対象の型番は何ですか？',
          answer: '前面操作ガスレンジの NS-RGFGSS1 および NS-RGFCGS2（米国約 3,820 台・カナダ約 700 台）で、前面つまみの誤接触による火災リスクが理由です。',
        },
        {
          question: 'AGA / La Cornue と Insignia の無償修理はどこから申し込めますか？',
          answer: 'AGA/La Cornue（#26-756）はガスを止め 1-888-257-7912 または agarangeusa.com/testcap-recall / lacornueusa.com/testcap-recall へ。Insignia（#26-606）は recallrtr.com/range または 800-566-7498 へ連絡してください。',
        },
        {
          question: 'ガス漏れがなくてもコンロの火からベンゼンや NO2 は発生しますか？',
          answer: 'はい。スタンフォード大学の研究（Kashtan et al., 2023; Lebel et al., 2022）により、通常のガス燃焼で NO₂ やベンゼンが生成されるため屋外排気換気が不可欠と示されています。',
        },
        {
          question: 'ガス漏れが疑われる場合、どのように確認すればよいですか？',
          answer: '絶対に火を近づけたり照明スイッチを入切したりしないでください。ガス臭があれば直ちに屋外へ避難してガス会社へ通報し、点検は石鹸水または防爆電子ガス検知器のみを使用します。',
        },
      ],
      relatedTools: [
        {
          name: 'キッチン用品リコール・バーコードスキャナー',
          url: '/ja/tools/product-recalls-scanner/',
        },
        {
          name: 'ガスコンロ・ベンゼン＆NO2曝露計算シミュレーター',
          url: '/ja/tools/gas-stove-benzene-no2-calculator/',
        },
        {
          name: 'レンジフード排気効率＆大気質モデラー',
          url: '/ja/tools/range-hood-extraction-efficiency-modeler/',
        },
      ],
    },
  },
  {
    slug: 'pizza-box-lead-phthalates-rasff-2026-11025-bamboo-melamine-2026-7922-guide',
    date: '2026-12-19',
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
      title: 'Recycled Pizza Boxes & Bamboo Tableware Alerts: EU RASFF 2026.11025 (Lead & Phthalates DBP/DEHP/DIBP) and RASFF 2026.7922 Explained',
      excerpt: 'Why December 10, 2026 EU RASFF Alert 2026.11025 flagged recycled pizza boxes for high lead and endocrine-disrupting phthalates (DBP, DEHP, DIBP), alongside RASFF 2026.7922 unauthorized bamboo-plastic tableware.',
      intro: 'Hot delivery pizza and colorful "eco-friendly" bamboo dinnerware often conceal recycled industrial contaminants behind innocent paperboard or plant-fiber branding. On December 10, 2026, France notified EU Rapid Alert System for Food and Feed (RASFF) case 2026.11025 against pizza boxes originating from Romania due to high levels of toxic lead alongside ortho-phthalates DBP, DEHP, and DIBP. Earlier on September 8, 2026, Greece notified RASFF 2026.7922 blocking unauthorized bamboo fiber blended into plastic tableware from China. Understanding how hot fats and acidic foods extract these additives protects your household from avoidable chemical exposure.',
      sections: [
        {
          title: '1. December 10, 2026 EU RASFF 2026.11025: Lead, DBP, DEHP & DIBP in Pizza Boxes',
          content: 'EU RASFF Notification 2026.11025 (filed December 10, 2026 by France on pizza boxes manufactured in Romania) uncovered high lead content together with three regulated ortho-phthalate plasticizers: dibutyl phthalate (DBP), di(2-ethylhexyl) phthalate (DEHP), and diisobutyl phthalate (DIBP). Recycled corrugated paperboard frequently inherits lead-based pigments, recycled printing-ink plasticizers, and glue residues from non-food waste streams unless separated by an intact virgin-fiber or certified barrier layer.',
          type: 'warning',
          boxText: 'RASFF 2026.11025 Alert: Never reheat pizza or greasy takeout directly inside printed or recycled corrugated cardboard boxes; transfer food onto clean ceramic or glass plates on arrival.',
        },
        {
          title: '2. Why Hot Cheese & Pepperoni Grease Accelerates Lipid-Soluble Phthalate Transfer',
          content: 'Unlike mineral salts, ortho-phthalates (DBP, DEHP, DIBP) are lipophilic plasticizers unbound to cellulose fibers. When steaming hot pizza (65°C–85°C) saturates unlined box bottoms with melted dairy fat and olive oil, Fickian diffusion and oil-phase partitioning rapidly extract phthalates, mineral oil hydrocarbons (MOSH/MOAH), and residual ink compounds directly into the crust bottom—even during a 20-minute delivery ride.',
          type: 'fact',
          boxText: 'Delivery Plating Rule: Move hot pizza slices from cardboard boxes onto porcelain, stoneware, or borosilicate glass plates within 10–15 minutes of delivery.',
        },
        {
          title: '3. EU 2026 Packaging Rules: PFHxA Ban (EU 2024/2462) & PPWR (EU 2025/40) PFAS Phase-Out',
          content: 'Paperboard food contact regulation tightened sharply across 2026: EU REACH Entry 79 (Regulation (EU) 2024/2462) enforced strict PFHxA bans on food-contact paper and cardboard starting October 10, 2026, while the Packaging and Packaging Waste Regulation (PPWR, (EU) 2025/40) phases in strict total-PFAS caps across food packaging from August 2026 alongside U.S. FDA voluntary greaseproofing phase-outs. Yet removing fluorinated coatings without upgrading virgin barrier quality can tempt suppliers into heavier recycled inks and glues.',
          type: 'fact',
          boxText: 'Barrier Reality Check: Never confuse "PFAS-Free" cardboard with inert cookware—unlined recycled boxes should never serve as oven trays or microwave reheating dishes.',
        },
        {
          title: '4. September 8, 2026 EU RASFF 2026.7922: Unauthorized Bamboo-Plastic Tableware',
          content: 'On September 8, 2026, Greece triggered EU RASFF Alert 2026.7922 covering unauthorized bamboo additives in Chinese-origin plastic tableware sets under Regulation (EU) No 10/2011. As German BfR and European Food Safety Authority (EFSA) evaluations repeatedly demonstrated, finely ground bamboo powder embedded inside melamine-formaldehyde resins wicks hot liquids into the matrix, accelerating formaldehyde (>15 mg/kg) and melamine (>2.5 mg/kg) migration—and falsifying "100% natural bamboo" eco claims.',
          type: 'warning',
          boxText: 'Bamboo-Plastic Trap: Avoid lightweight molded "bamboo fiber" kids bowls, mugs, and travel cups unless verified 100% solid carved bamboo; never microwave or pour boiling tea into composite bamboo-melamine.',
        },
        {
          title: '5. Never Microwave, Air-Fry, or Oven-Warm Food Inside Takeout Boxes',
          content: 'Reheating leftover pizza in its cardboard box inside an oven, toaster oven, or air fryer combines two hazards: corrugated cardboard ignites near heating elements or air-fryer upper coils, while 100°C–180°C heat drives exponentially faster volatilization of adhesive phthalates, printing ink photoinitiators, and heavy metal dust. Even microwave reheating traps steam inside recycled paperboard, loosening inks and softening plastic-coated takeout clamshells.',
          type: 'warning',
          boxText: 'Zero-Cardboard Heat Rule: Keep all takeout cartons, waxed wrappers, and recycled pizza boxes strictly out of ovens, air fryers, and microwaves.',
        },
        {
          title: '6. Safe Swaps: Unpainted Borosilicate Glass, Lead-Free Porcelain & 304 Steel',
          content: 'Replace single-use takeout boxes and questionable bamboo-plastic dishware with genuinely inert kitchen surfaces: Type 3.3 borosilicate glass (Pyrex/OXO-grade) for fridge storage and microwave/oven reheating, undecorated white vitrified porcelain or tempered opal glass for everyday pizza and kids’ plates, and unlined 304 (18/8) stainless steel bento boxes for packed lunches.',
          type: 'tip',
          boxText: 'Inert Gold Standard: Reheat leftovers strictly in clear borosilicate glass or plain porcelain; store pizza slices wrapped in unbleached parchment inside glass snap-lid containers.',
        },
      ],
      conclusion: 'EU RASFF Alerts 2026.11025 (lead and DBP/DEHP/DIBP phthalates in pizza boxes) and 2026.7922 (unauthorized bamboo-plastic tableware) highlight why food packaging is meant for brief transport—never cooking or hot storage. Plate hot takeout immediately onto inert glass or porcelain and retire composite bamboo-melamine dishes.',
      faqs: [
        {
          question: 'What did EU RASFF Notification 2026.11025 find in pizza boxes on December 10, 2026?',
          answer: 'Notified by France regarding pizza boxes originating from Romania, RASFF 2026.11025 flagged elevated lead along with high levels of the ortho-phthalate plasticizers DBP, DEHP, and DIBP.',
        },
        {
          question: 'Is it safe to warm pizza inside its cardboard box in the oven or microwave?',
          answer: 'No. Heating corrugated recycled boxes creates a fire hazard in ovens/air fryers and accelerates oil- and steam-driven migration of phthalates, printing inks, and mineral oil hydrocarbons (MOSH/MOAH) into cheese and crust.',
        },
        {
          question: 'Why was bamboo tableware flagged in EU RASFF Notification 2026.7922?',
          answer: 'Notified September 8, 2026 by Greece, RASFF 2026.7922 flagged unauthorized bamboo additives in plastic tableware under Regulation (EU) No 10/2011—a known trigger for elevated melamine and formaldehyde leaching in hot liquids.',
        },
        {
          question: 'Does a "PFAS-Free" pizza box mean zero chemical migration risk?',
          answer: 'No. Even without fluorinated grease barriers, unlined recycled corrugated board can still carry recycled ink residues, phthalates, mineral oil hydrocarbons, and trace metals if hot greasy food sits directly on printed or uncertified pulp.',
        },
        {
          question: 'What are the safest containers for storing and reheating leftover pizza?',
          answer: 'Transfer slices into Type 3.3 borosilicate glass containers (lined with plain unbleached parchment if stacking) and reheat on bare ceramic, cast iron, or glass—never in cardboard or plastic.',
        },
      ],
      relatedTools: [
        {
          name: 'Plasticizer & Microplastic Burden Estimator',
          url: '/tools/plasticizer-microplastic-burden-estimator/',
        },
        {
          name: 'Food Contact Chemical Migration Predictor',
          url: '/tools/food-contact-migration-predictor/',
        },
        {
          name: 'Melamine Tableware Formaldehyde Leaching Modeler',
          url: '/tools/melamine-tableware-formaldehyde-modeler/',
        },
      ],
    },
    es: {
      title: 'Alertas en Cajas de Pizza Recicladas y Vajilla de Bambú: EU RASFF 2026.11025 (Plomo y Ftalatos DBP/DEHP/DIBP) y RASFF 2026.7922',
      excerpt: 'Por qué la alerta EU RASFF 2026.11025 del 10 de diciembre de 2026 detectó plomo y ftalatos disruptores endocrinos (DBP, DEHP, DIBP) en cajas de pizza, junto con la alerta RASFF 2026.7922 de vajilla plástica con bambú no autorizada.',
      intro: 'Las cajas de pizza caliente y la vajilla ecológica de fibra de bambú suelen ocultar contaminantes reciclados bajo diseños cotidianos. El 10 de diciembre de 2026, Francia notificó la alerta europea RASFF 2026.11025 sobre cajas de pizza procedentes de Rumanía por alto contenido de plomo y los ftalatos DBP, DEHP y DIBP. Antes, el 8 de septiembre de 2026, Grecia emitió la alerta RASFF 2026.7922 contra aditivos de bambú no autorizados en vajilla plástica de China.',
      sections: [
        {
          title: '1. Alerta EU RASFF 2026.11025 (10 Dic 2026): Plomo y Ftalatos en Cajas de Pizza',
          content: 'La notificación RASFF 2026.11025 (Francia, origen Rumanía) detectó concentraciones elevadas de plomo junto con tres ftalatos regulados: DBP, DEHP y DIBP. El cartón corrugado reciclado suele arrastrar pigmentos con plomo, tintas de impresión y colas plastificantes cuando no existe una barrera certificada virgen.',
          type: 'warning',
          boxText: 'Alerta RASFF 2026.11025: Nunca recaliente pizza ni comida grasienta dentro de cajas de cartón reciclado; trasvase al instante a platos de porcelana o vidrio.',
        },
        {
          title: '2. Por Qué el Queso Caliente Acelera la Migración de Ftalatos Liposolubles',
          content: 'Los ortoftalatos (DBP, DEHP, DIBP) son plastificantes lipofílicos no enlazados químicamente a la celulosa. Cuando la grasa caliente (65°C–85°C) impregna el fondo de cartón sin barrera, la difusión de Fick transfiere ftalatos e hidrocarburos de aceites minerales (MOSH/MOAH) directamente a la masa en minutos.',
          type: 'fact',
          boxText: 'Regla al Recibir Comida: Pase las porciones calientes a platos de cerámica, gres o vidrio borosilicato en los primeros 10–15 minutos.',
        },
        {
          title: '3. Normativa UE 2026: Prohibición de PFHxA (2024/2462) y PPWR (2025/40)',
          content: 'En 2026 entraron en vigor restricciones clave como REACH Entrada 79 (Reglamento UE 2024/2462 contra PFHxA en papel/cartón desde octubre de 2026) y el Reglamento de Envases PPWR (UE 2025/40) contra PFAS. Sin embargo, eliminar fluorados sin reforzar pulpa virgen puede dejar residuos de tintas y adhesivos reciclados.',
          type: 'fact',
          boxText: 'Cartón "Sin PFAS": Que una caja sea libre de PFAS no la vuelve apta para horno o microondas; úsela solo para transporte breve.',
        },
        {
          title: '4. Alerta EU RASFF 2026.7922 (8 Sept 2026): Vajilla Plástica con Bambú',
          content: 'Grecia notificó RASFF 2026.7922 bajo el Reglamento (UE) nº 10/2011 por uso no autorizado de polvo de bambú en vajilla plástica de China. La EFSA y el BfR alemán confirmaron que mezclar fibra de bambú con resina de melamina-formaldehído dispara la migración de formaldehído (>15 mg/kg) y melamina (>2.5 mg/kg) con bebidas calientes.',
          type: 'warning',
          boxText: 'Trampa Bambú-Melamina: Evite platos y vasos infantiles moldeados de "fibra de bambú"; nunca los meta al microondas ni sirva líquidos hirviendo.',
        },
        {
          title: '5. Jamás Hornee, Ponga en Air Fryer ni Caliente en Microondas Cajas de Cartón',
          content: 'Recalentar pizza en su caja dentro del horno o freidora de aire crea riesgo inmediato de incendio junto a resistencias y acelera la volatilización de ftalatos, fotoiniciadores de tinta y polvo metálico entre 100°C y 180°C.',
          type: 'warning',
          boxText: 'Cero Cartón al Calor: Mantenga todas las cajas de entrega y envoltorios de papel fuera de hornos, freidoras de aire y microondas.',
        },
        {
          title: '6. Alternativas Inertes: Vidrio Borosilicato, Porcelana Blanca y Acero 304',
          content: 'Sustituya envases desechables y vajillas de bambú-plástico por vidrio borosilicato Tipo 3.3 para conservar y recalentar, porcelana vitrificada sin barnices decorativos o vidrio templado opal para platos infantiles, y fiambreras de acero inoxidable 304 (18/8) sin revestimientos.',
          type: 'tip',
          boxText: 'Estándar Seguro: Guarde sobras en tápers de vidrio borosilicato con tapa hermética y recaliente en cerámica o vidrio limpio.',
        },
      ],
      conclusion: 'Las alertas EU RASFF 2026.11025 (plomo y ftalatos DBP/DEHP/DIBP en cajas de pizza) y 2026.7922 (bambú en plásticos) recuerdan que el embalaje de reparto no es utensilio térmico: sirva en cerámica o vidrio al recibir y retire vajillas compuestas de bambú.',
      faqs: [
        {
          question: '¿Qué detectó la alerta EU RASFF 2026.11025 en cajas de pizza?',
          answer: 'Notificada el 10 de diciembre de 2026 por Francia (origen Rumanía), detectó alto contenido de plomo y niveles elevados de los ftalatos DBP, DEHP y DIBP.',
        },
        {
          question: '¿Es seguro calentar pizza dentro de su caja de cartón en el horno o microondas?',
          answer: 'No. Supone riesgo de incendio en hornos/air fryers y acelera la migración térmica de ftalatos, tintas recicladas e hidrocarburos MOSH/MOAH hacia el queso caliente.',
        },
        {
          question: '¿Por qué se prohibió vajilla con bambú en la alerta RASFF 2026.7922?',
          answer: 'Notificada el 8 de septiembre de 2026 por Grecia bajo el Reglamento (UE) 10/2011, señaló fibra de bambú no autorizada en plásticos, un acelerador conocido de liberación de melamina y formaldehído.',
        },
        {
          question: '¿Una caja "sin PFAS" garantiza cero migración química?',
          answer: 'No. El cartón reciclado sin barrera virgen aún puede transferir tintas residuales, ftalatos, MOSH/MOAH y metales traza ante grasas calientes.',
        },
        {
          question: '¿Cuál es la forma más segura de guardar y recalentar sobras de pizza?',
          answer: 'Guárdelas en recipientes de vidrio borosilicato Tipo 3.3 (separadas con papel vegetal sin blanquear si se apilan) y recaliéntelas sobre cerámica, hierro o vidrio.',
        },
      ],
      relatedTools: [
        {
          name: 'Estimador de Ftalatos y Microplásticos',
          url: '/es/tools/plasticizer-microplastic-burden-estimator/',
        },
        {
          name: 'Predictor de Migración Química en Envases',
          url: '/es/tools/food-contact-migration-predictor/',
        },
        {
          name: 'Modelador de Formaldehído en Melamina',
          url: '/es/tools/melamine-tableware-formaldehyde-modeler/',
        },
      ],
    },
    pt: {
      title: 'Alertas em Caixas de Pizza Recicladas e Louças de Bambu: EU RASFF 2026.11025 (Chumbo e Ftalatos DBP/DEHP/DIBP) e RASFF 2026.7922',
      excerpt: 'Por que o alerta EU RASFF 2026.11025 de 10 de dezembro de 2026 flagrou caixas de pizza com chumbo e ftalatos (DBP, DEHP, DIBP), ao lado do alerta RASFF 2026.7922 contra fibra de bambu em plásticos.',
      intro: 'Caixas de pizza quente e pratos ecológicos de bambu frequentemente escondem contaminantes reciclados. Em 10 de dezembro de 2026, a França notificou o alerta europeu RASFF 2026.11025 contra caixas de pizza originárias da Romênia por altos teores de chumbo e ftalatos DBP, DEHP e DIBP. Antes, em 8 de setembro de 2026, a Grécia emitiu o RASFF 2026.7922 bloqueando fibra de bambu não autorizada em louças plásticas da China.',
      sections: [
        {
          title: '1. Alerta EU RASFF 2026.11025 (10 Dez 2026): Chumbo e Ftalatos em Caixas de Pizza',
          content: 'A notificação RASFF 2026.11025 (França, origem Romênia) identificou níveis altos de chumbo combinados a três plastificantes ftalatos regulados: DBP, DEHP e DIBP. Papelão ondulado reciclado frequentemente herda pigmentos com chumbo, solventes de tintas e colas industriais quando falta barreira certificada de fibra virgem.',
          type: 'warning',
          boxText: 'Alerta RASFF 2026.11025: Nunca reaqueça pizza ou frituras dentro de caixas de papelão reciclado; transfira para pratos de vidro ou porcelana ao receber.',
        },
        {
          title: '2. Por Que Queijo Quente Acelera a Extração de Ftalatos Lipossolúveis',
          content: 'Ortoftalatos (DBP, DEHP, DIBP) são plastificantes lipofílicos não ligados quimicamente à celulose. Quando gordura quente (65°C–85°C) encharca o fundo sem barreira, a difusão de Fick transfere ftalatos e hidrocarbonetos minerais (MOSH/MOAH) direto para a massa.',
          type: 'fact',
          boxText: 'Regra do Delivery: Passe fatias quentes da caixa de papelão para pratos de porcelana, cerâmica ou borossilicato nos primeiros 10–15 minutos.',
        },
        {
          title: '3. Regras UE 2026: Banimento de PFHxA (2024/2462) e PPWR (2025/40)',
          content: 'Em 2026 entraram em vigor o banimento de PFHxA em papel/papelão (REACH Entrada 79 / Reg. UE 2024/2462 em out/2026) e o Regulamento de Embalagens PPWR (UE 2025/40). Porém remover PFAS sem garantir celulose virgem ainda deixa risco de tintas recicladas e colas com ftalatos.',
          type: 'fact',
          boxText: 'Papelão "Sem PFAS": Ser livre de PFAS não torna a caixa própria para forno ou micro-ondas; use-a apenas para transporte breve.',
        },
        {
          title: '4. Alerta EU RASFF 2026.7922 (8 Set 2026): Louça Plástica com Bambu Não Autorizado',
          content: 'A Grécia notificou o RASFF 2026.7922 sob o Regulamento (UE) nº 10/2011 por uso proibido de pó de bambu em louças plásticas chinesas. Análises do BfR e EFSA mostram que pó de bambu em resina de melamina-formaldeído acelera a lixiviação de formaldeído (>15 mg/kg) e melamina (>2,5 mg/kg) em líquidos quentes.',
          type: 'warning',
          boxText: 'Armadilha Bambu-Melamina: Evite pratinhos e canecas moldadas de "fibra de bambu"; nunca use no micro-ondas nem sirva bebidas ferventes.',
        },
        {
          title: '5. Jamais Leve Caixas de Entrega ao Forno, Air Fryer ou Micro-ondas',
          content: 'Reaquecer pizza na caixa dentro do forno ou air fryer gera risco de incêndio próximo às resistências e acelera a volatilização de ftalatos, fotoiniciadores de tinta e poeira metálica entre 100°C e 180°C.',
          type: 'warning',
          boxText: 'Zero Papelão no Calor: Mantenha caixas de pizza, sacos encerados e cartões de delivery longe de fornos, air fryers e micro-ondas.',
        },
        {
          title: '6. Trocas Seguras: Vidro Borossilicato, Porcelana Lisa e Aço Inox 304',
          content: 'Substitua embalagens descartáveis e louças mistas de bambu por vidro borossilicato Tipo 3.3 para armazenar e reaquecer, porcelana branca lisa ou vidro opalino temperado para refeições infantis, e marmitas de aço inox 304 (18/8) sem revestimento.',
          type: 'tip',
          boxText: 'Padrão Ouro Inerte: Armazene sobras em potes de vidro borossilicato e reaqueça exclusivamente em vidro ou cerâmica lisa.',
        },
      ],
      conclusion: 'Os alertas EU RASFF 2026.11025 (chumbo e ftalatos DBP/DEHP/DIBP em caixas de pizza) e 2026.7922 (bambu em plásticos) reforçam que embalagens são apenas para transporte breve: sirva o alimento quente em vidro ou porcelana ao chegar e aposente utensílios de bambu-melamina.',
      faqs: [
        {
          question: 'O que o alerta EU RASFF 2026.11025 detectou em caixas de pizza em 10/12/2026?',
          answer: 'Notificado pela França para caixas originárias da Romênia, o RASFF 2026.11025 apontou teores elevados de chumbo e altos níveis dos ftalatos DBP, DEHP e DIBP.',
        },
        {
          question: 'É seguro aquecer pizza dentro da caixa de papelão no forno ou micro-ondas?',
          answer: 'Não. Há risco de fogo em fornos/air fryers e o calor acelera a migração de ftalatos, tintas recicladas e hidrocarbonetos MOSH/MOAH para o queijo.',
        },
        {
          question: 'Por que louças de bambu foram bloqueadas no alerta RASFF 2026.7922?',
          answer: 'Notificado em 8 de setembro de 2026 pela Grécia sob o Regulamento (UE) 10/2011, o alerta apontou adição não autorizada de bambu em plástico, ligada à migração excessiva de melamina e formaldeído.',
        },
        {
          question: 'Uma caixa de pizza "sem PFAS" tem zero risco químico?',
          answer: 'Não. Sem barreira virgem adequada, papelão reciclado ainda pode transferir tintas, ftalatos, óleos minerais MOSH/MOAH e traços metálicos ao contato com gordura quente.',
        },
        {
          question: 'Qual a forma mais segura de guardar e aquecer sobras de pizza?',
          answer: 'Guarde as fatias em potes de vidro borossilicato Tipo 3.3 (com papel manteiga sem branqueamento entre fatias) e aqueça em prato de cerâmica, ferro ou vidro.',
        },
      ],
      relatedTools: [
        {
          name: 'Estimador de Ftalatos e Microplásticos',
          url: '/pt/tools/plasticizer-microplastic-burden-estimator/',
        },
        {
          name: 'Preditor de Migração Química em Embalagens',
          url: '/pt/tools/food-contact-migration-predictor/',
        },
        {
          name: 'Modelador de Formaldeído em Melamina',
          url: '/pt/tools/melamine-tableware-formaldehyde-modeler/',
        },
      ],
    },
    'zh-cn': {
      title: '外卖披萨盒铅与邻苯二甲酸酯 (EU RASFF 2026.11025) 及竹纤维塑料餐具警报 (RASFF 2026.7922) 全解析',
      excerpt: '深度解读 2026 年 12 月 10 日欧盟 RASFF 通报 2026.11025（罗马尼亚披萨盒检出高浓度铅与邻苯二甲酸酯 DBP/DEHP/DIBP）及 2026.7922 非法竹粉塑料餐具警报，揭示热油脂迁移风险与安全替代方案。',
      intro: '热腾腾的外卖披萨盒与印有“天然环保”的竹纤维餐具，往往在工业再生材料中隐藏着重金属与内分泌干扰物。2026 年 12 月 10 日，法国通过欧盟食品和饲料快速预警系统（RASFF）发布编号 2026.11025 通报，指出罗马尼亚产披萨盒检出高浓度铅以及邻苯二甲酸酯 DBP、DEHP 和 DIBP；此前 2026 年 9 月 8 日希腊通报 RASFF 2026.7922 拦截中国产含未授权竹纤维的塑料餐具。掌握热油萃取机理可大幅降低居家化学暴露。',
      sections: [
        {
          title: '1. 2026年12月10日 EU RASFF 2026.11025：披萨盒检出高含量铅与邻苯二甲酸酯',
          content: '法国通报的 EU RASFF 2026.11025 针对罗马尼亚产食品接触级纸板披萨盒，检出超标铅以及受严控的三种邻苯二甲酸酯增塑剂：邻苯二甲酸二丁酯（DBP）、邻苯二甲酸二(2-乙基己基)酯（DEHP）及邻苯二甲酸二异丁酯（DIBP）。再生瓦楞纸板若缺乏原生浆阻隔膜，极易残留再生油墨颜料重金属与胶粘剂增塑剂。',
          type: 'warning',
          boxText: 'RASFF 2026.11025 警示：绝不将再生纸板披萨盒直接送入烤箱或微波炉复热；收到热外卖后请立即转移至玻璃或纯白瓷盘。',
        },
        {
          title: '2. 为何热芝士与油脂加速脂溶性邻苯二甲酸酯溶出',
          content: '邻苯二甲酸酯（DBP、DEHP、DIBP）属于亲脂性小分子，并未与纤维素共价键合。当 65°C–85°C 的披萨热奶酪与橄榄油浸润无内衬纸盒底部时，Fick 扩散与油相分配效应会在短短十几分钟配送期内把增塑剂、印刷油墨残留与矿物油烃（MOSH/MOAH）快速萃取至饼底。',
          type: 'fact',
          boxText: '外卖分装黄金时间：送达 10–15 分钟内即将热食移入高硼硅玻璃或无釉面纯白陶瓷盘，切断热油浸泡迁移。',
        },
        {
          title: '3. 2026 欧盟食品包装法规：PFHxA 禁令 (2024/2462) 与 PPWR (2025/40)',
          content: '2026 年欧盟大幅收紧纸质包装法规：REACH 法规第 79 条（(EU) 2024/2462）自 2026 年 10 月起全面禁止食品接触纸板含 PFHxA（C6 PFAS），欧盟包装法规 PPWR（(EU) 2025/40）亦推进全品类 PFAS 限值。然而部分厂商取消含氟防油剂后，仍可能使用未合规再生浆油墨和增塑胶水，需警惕“无 PFAS”并不等于“可耐热烹煮”。',
          type: 'fact',
          boxText: '认知纠偏：标注“PFAS-Free”的纸盒仍不可当作烤盘或微波容器，仅适合常温或短暂盛装传输。',
        },
        {
          title: '4. 2026年9月8日 EU RASFF 2026.7922：未授权竹粉塑料餐具警报',
          content: '希腊依据 (EU) No 10/2011 法规通报 RASFF 2026.7922，拦截含未授权竹纤维添加剂的塑料餐具套装。德国 BfR 与欧洲食品安全局（EFSA）多次证实，在密胺-甲醛树脂中掺入竹粉会产生毛细吸液微通道，盛装热汤时甲醛（>15 mg/kg）与三聚氰胺（>2.5 mg/kg）溶出急剧飙升，严重误导消费者。',
          type: 'warning',
          boxText: '竹纤维餐具陷阱：停用“竹纤维环保碗/儿童餐盘”，绝对禁止用其盛装沸汤或放入微波炉加热。',
        },
        {
          title: '5. 严禁将外卖纸盒放进烤箱、空气炸锅或微波炉加热',
          content: '直接连盒加热剩披萨同时触发双重风险：在 100°C–180°C 烤箱或空气炸锅内，瓦楞纸板靠近加热管极易起火；同时高温会指数级加速胶水增塑剂、油墨光引发剂与重金属尘埃向食物挥发渗透，微波蒸汽更会软化纸板油墨层。',
          type: 'warning',
          boxText: '纸盒零加热原则：所有外卖纸盒、蜡纸衬垫和披萨盒严禁进入烤箱、空气炸锅或微波炉。',
        },
        {
          title: '6. 安全替代清单：高硼硅玻璃、纯白瓷器与 304 不锈钢',
          content: '彻底规避打包盒及复合竹纤维餐具危害：冷藏与复热一律使用 3.3 型高硼硅玻璃保鲜盒；儿童及日常热食改用无内壁彩绘的纯白釉瓷盘或钢化乳白玻璃盘；带饭优选无涂层 304（18/8）不锈钢便当盒。',
          type: 'tip',
          boxText: '安全替代标准：剩菜剩披萨装入高硼硅玻璃保鲜盒（可垫原色硅油烘焙纸防粘），复热只用玻璃、铸铁或纯白瓷盘。',
        },
      ],
      conclusion: 'EU RASFF 通报 2026.11025（披萨盒铅及 DBP/DEHP/DIBP 邻苯二甲酸酯）和 2026.7922（非法竹粉塑料餐具）清晰表明：食品外包装仅用于短暂运输，绝非烹饪或热储存器具。外卖到手及时换盘、淘汰竹塑复合碗碟即可轻松规避风险。',
      faqs: [
        {
          question: '2026年12月10日的 EU RASFF 2026.11025 在披萨盒中检出了什么？',
          answer: '法国通报来自罗马尼亚的披萨盒（RASFF 2026.11025）检出高浓度重金属铅以及受限邻苯二甲酸酯增塑剂 DBP、DEHP 和 DIBP。',
        },
        {
          question: '能直接把披萨连同纸盒放进烤箱或微波炉加热吗？',
          answer: '绝对不行。烤箱和空气炸锅内加热纸盒极易着火，且高温会加速增塑剂、印刷油墨和矿物油烃（MOSH/MOAH）向热奶酪迁移。',
        },
        {
          question: '为什么竹纤维塑料餐具会在 EU RASFF 2026.7922 中被通报拦截？',
          answer: '希腊于 2026 年 9 月 8 日依据 (EU) No 10/2011 通报其含未授权竹纤维添加剂——该结构在热水中极易诱发超标甲醛和三聚氰胺析出。',
        },
        {
          question: '标榜“不含 PFAS”的披萨盒就一定完全无化学迁移风险吗？',
          answer: '不是。即使不含氟表面活性剂，未覆合规原生阻隔膜的再生纸板依然可能在热油接触时迁出再生油墨、邻苯二甲酸酯及微量重金属。',
        },
        {
          question: '保存和复热剩余披萨最安全的容器是什么？',
          answer: '请将剩披萨装入 3.3 型高硼硅玻璃保鲜盒（叠放时可夹入无漂白烘焙纸）冷藏，复热时直接放在纯白瓷盘、玻璃烤盘或铸铁锅上。',
        },
      ],
      relatedTools: [
        {
          name: '塑料增塑剂与微塑料暴露评估器',
          url: '/zh-cn/tools/plasticizer-microplastic-burden-estimator/',
        },
        {
          name: '食品接触材料化学迁移动力学预测器',
          url: '/zh-cn/tools/food-contact-migration-predictor/',
        },
        {
          name: '密胺餐具甲醛与三聚氰酸溶出模拟器',
          url: '/zh-cn/tools/melamine-tableware-formaldehyde-modeler/',
        },
      ],
    },
    ja: {
      title: '再生ピザ箱の鉛・フタル酸エステル (EU RASFF 2026.11025) ＆ 竹繊維プラ食器違反 (RASFF 2026.7922) 安全ガイド',
      excerpt: '2026年12月10日の EU RASFF 警報 2026.11025（ルーマニア産ピザ箱から高濃度の鉛・フタル酸エステル DBP/DEHP/DIBP 検出）と、9月8日の RASFF 2026.7922 無許可竹粉入りプラスチック食器の詳細・対策を解説。',
      intro: '熱々のデリバリーピザ箱や「エコ素材」を謳う竹繊維食器には、再生原料由来の重金属や可塑剤が潜む場合があります。2026年12月10日、フランスは EU RASFF 警報 2026.11025 にてルーマニア産ピザ箱から高濃度の鉛およびフタル酸エステル（DBP・DEHP・DIBP）を報告しました。また 9月8日にはギリシャが RASFF 2026.7922 で中国製竹粉入りプラスチック食器を規定違反として通報しています。油脂と熱による溶出物理を知り家庭の安全を守りましょう。',
      sections: [
        {
          title: '1. 2026年12月10日 EU RASFF 2026.11025：ピザ箱の鉛・DBP/DEHP/DIBP',
          content: 'フランスが通報した RASFF 2026.11025（原産国ルーマニア）では、食品接触紙製品（ピザ箱）から高濃度の鉛に加え、規制対象フタル酸エステル可塑剤である DBP、DEHP、DIBP が検出されました。認証済みバージンパルプ遮断層のない再生段ボールは、古紙由来の顔料鉛、印刷インキ可塑剤、接着剤残留物を引き継ぐリスクがあります。',
          type: 'warning',
          boxText: 'RASFF 2026.11025 警告：再生段ボール製のピザ箱ごとオーブン・トースター・電子レンジで温め直すのは厳禁です。到着後すぐ陶器やガラス皿へ移しましょう。',
        },
        {
          title: '2. 溶けたチーズと油分が脂溶性フタル酸エステルの移行を加速する理由',
          content: 'フタル酸エステル（DBP・DEHP・DIBP）はセルロース繊維と化学結合していない親油性可塑剤です。65°C〜85°C の熱いチーズ油やオリーブオイルが紙箱底面に染み込むと、フィックの拡散法則と油相分配により、配送中のわずか数十分でも可塑剤・鉱物油炭化水素（MOSH/MOAH）・インキ成分がピザ生地底面へ移行します。',
          type: 'fact',
          boxText: 'デリバリー移し替えルール：届いてから 10〜15 分以内に熱いピザを清潔な磁器・ストーンウェア・ホウケイ酸ガラス皿へ移してください。',
        },
        {
          title: '3. 2026年 EU 食品包装規制：PFHxA 禁止 (2024/2462) と PPWR (2025/40)',
          content: '2026年は食品包装の化学規制が大きく強化されました（EU REACH 項目79 規則 2024/2462 による PFHxA 禁止が 10月施行、包装規則 PPWR 2025/40 も PFAS 規制を段階導入）。しかしフッ素耐油加工を廃しても再生古紙のインキや接着剤品質が伴わなければ、別種の化学移行リスクが残ります。',
          type: 'fact',
          boxText: '「PFAS フリー」の注意点：PFAS 不使用と記載された紙箱であっても耐熱調理容器ではありません。あくまで短時間の運搬用途に限定してください。',
        },
        {
          title: '4. 2026年9月8日 EU RASFF 2026.7922：無許可の竹繊維入りプラスチック食器',
          content: 'ギリシャは規則 (EU) No 10/2011 違反として RASFF 2026.7922 を通報し、中国製プラスチック食器への無許可の竹粉添加を摘発しました。ドイツ BfR と EFSA が繰り返し警告してきた通り、メラミン樹脂に竹粉を混ぜた「バンブー食器」は熱い汁物で樹脂内部に水分が浸透し、ホルムアルデヒド（>15 mg/kg）およびメラミン（>2.5 mg/kg）の溶出を急増させます。',
          type: 'warning',
          boxText: 'バンブー複合食器の罠：成形された「竹繊維・バンブーファイバー」製ボウルやマグの使用を避け、電子レンジや熱湯は絶対に使用しないでください。',
        },
        {
          title: '5. テイクアウト箱をオーブン・エアフライヤー・電子レンジで加熱厳禁',
          content: '段ボール箱ごとピザを再加熱すると 2 重の危険が生じます。100°C〜180°C のオーブンやエアフライヤーではヒーター近接による段ボール発火火災の危険があり、同時に接着剤フタル酸エステル・印刷インキ光重合開始剤・重金属ダストの揮発移行が急増します。',
          type: 'warning',
          boxText: '紙箱加熱ゼロ原則：テイクアウト容器・ワックス紙・ピザ箱は絶対にオーブン・エアフライヤー・電子レンジへ入れないでください。',
        },
        {
          title: '6. 安全な代替素材：ホウケイ酸ガラス・無装飾白磁・304 ステンレス',
          content: '使い捨て箱や竹プラ複合食器は、完全に不活性な素材に置き換えましょう。冷蔵保存と電子レンジ・オーブン再加熱には Type 3.3 ホウケイ酸ガラス（パイレックス等）、子ども用・日常の取り皿には無地白磁や強化オパールガラス、お弁当箱には無塗装の 304（18/8）ステンレスが最適です。',
          type: 'tip',
          boxText: '安全スタンダード：残ったピザは密閉ガラス容器（重ねる場合は無漂白クッキングシートを挟む）で保存し、陶器かガラス皿・鉄フライパンで温め直しましょう。',
        },
      ],
      conclusion: 'EU RASFF 警報 2026.11025（ピザ箱の鉛・DBP/DEHP/DIBP）および 2026.7922（無許可竹粉プラスチック食器）は、食品包装があくまで一時的な輸送用であり調理・高温保存用ではないことを示しています。配達直後にガラス・陶器へ移し替え、竹メラミン複合食器は手放すことで確実にリスクを防げます。',
      faqs: [
        {
          question: '2026年12月10日の EU RASFF 2026.11025 はピザ箱から何を検出しましたか？',
          answer: 'フランスがルーマニア産ピザ箱について通報した RASFF 2026.11025 では、高濃度の鉛とともにフタル酸エステル可塑剤 DBP、DEHP、DIBP が検出されました。',
        },
        {
          question: 'ピザを段ボール箱のままオーブンや電子レンジで温め直しても安全ですか？',
          answer: 'いいえ。オーブンやエアフライヤーでは火災の原因になり、加熱によりフタル酸エステル・インキ成分・鉱物油炭化水素（MOSH/MOAH）の食品移行が加速します。',
        },
        {
          question: 'なぜ竹繊維食器が EU RASFF 2026.7922 で違反通報されたのですか？',
          answer: '2026年9月8日にギリシャが規則 (EU) No 10/2011 違反として通報したもので、プラスチックへの無許可の竹添加剤が熱い食品でのメラミン・ホルムアルデヒド溶出を増大させるためです。',
        },
        {
          question: '「PFAS フリー」と表示されたピザ箱なら化学物質の移行リスクはありませんか？',
          answer: 'いいえ。フッ素系耐油剤を使っていなくても、バージン層のない再生紙段ボールは熱い油に触れると印刷インキ、フタル酸エステル、MOSH/MOAH や微量金属が移行する可能性があります。',
        },
        {
          question: '残ったピザを最も安全に保存・再加熱する方法は何ですか？',
          answer: 'Type 3.3 ホウケイ酸ガラスの密閉保存容器（重ねる際は無漂白クッキングシートを挟む）で冷蔵し、無地陶器皿・ガラス耐熱皿・鋳鉄フライパンで温め直してください。',
        },
      ],
      relatedTools: [
        {
          name: '可塑剤・マイクロプラスチック曝露推定器',
          url: '/ja/tools/plasticizer-microplastic-burden-estimator/',
        },
        {
          name: '食品接触材料 化学移行予測シミュレーター',
          url: '/ja/tools/food-contact-migration-predictor/',
        },
        {
          name: 'メラミン食器ホルムアルデヒド溶出モデラー',
          url: '/ja/tools/melamine-tableware-formaldehyde-modeler/',
        },
      ],
    },
  },
];

function buildGuides() {
  for (const lang of LOCALES) {
    const filePath = path.join(ROOT, BLOG_FILES[lang]);
    const posts = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let added = 0;

    for (const g of GUIDES) {
      const loc = g[lang];
      const newPost = {
        slug: g.slug,
        title: loc.title,
        excerpt: loc.excerpt,
        date: g.date,
        readTime: g.readTime[lang],
        author: g.author[lang],
        intro: loc.intro,
        sections: loc.sections,
        conclusion: loc.conclusion,
        faqs: loc.faqs,
        relatedTools: loc.relatedTools,
      };

      const existingIdx = posts.findIndex((p) => p.slug === g.slug);
      if (existingIdx !== -1) {
        posts[existingIdx] = newPost;
      } else {
        posts.push(newPost);
        added++;
      }
    }

    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2) + '\n', 'utf8');
    console.log(`✅ ${BLOG_FILES[lang]}: total=${posts.length} (added ${added}, synced ${GUIDES.length})`);
  }
}

buildGuides();
