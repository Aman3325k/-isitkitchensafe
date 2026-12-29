const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');

const UPDATES = {
  'blog.es.json': {
    'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide': {
      title: 'Guía EFSA 2026 sobre Bisfenoles (e10368): Cerrando la Brecha de «Sin BPA»',
      excerpt: 'Análisis de la guía EFSA Journal 2026;24(10):e10368 (publicada el 16 de octubre de 2026; DOI 10.2903/j.efsa.2026.10368), que respalda el Reglamento (UE) 2024/3190 al exigir datos de inmunotoxicidad, metabolismo, toxicocinética y toxicidad reproductiva incluso por debajo de 0,05 mg/kg, abarcando también sustitutos del BPA no clasificados.',
      intro: 'Las etiquetas de «Sin BPA» han impulsado durante años a muchos fabricantes a sustituir el bisfenol A por análogos estructuralmente muy parecidos como el BPS, el BPF o el BPAF. El 16 de octubre de 2026, la Autoridad Europea de Seguridad Alimentaria (EFSA) publicó la guía técnica e10368 para cerrar esa laguna de sustitución lamentable en los materiales europeos en contacto con alimentos.',
      sections: [
        {
          title: '1. Cita Oficial y Vínculo con el Reglamento (UE) 2024/3190',
          type: 'regulation',
          boxText: 'EFSA Journal 2026;24(10):e10368 · Publicado el 16 oct. 2026 · DOI: 10.2903/j.efsa.2026.10368.',
          content: 'Titulada «Guidance on the data requirements for the safety assessment of bisphenols and bisphenol derivatives other than Bisphenol A (BPA)», la guía EFSA e10368 respalda de forma operativa el Reglamento (UE) 2024/3190, que prohíbe el BPA en recubrimientos, plásticos, adhesivos y siliconas en contacto con alimentos en la UE y restringe otros bisfenoles peligrosos.'
        },
        {
          title: '2. Fin del Atajo de Baja Migración por Debajo de 0,05 mg/kg',
          type: 'data',
          boxText: 'Incluso por debajo de 0,05 mg/kg de migración alimentaria se exige ahora toxicología completa multi-criterio.',
          content: 'Tradicionalmente, los expedientes europeos reducían drásticamente las pruebas toxicológicas exigidas cuando la migración caía por debajo de 0,05 mg/kg de alimento. Dado que los bisfenoles pueden producir efectos endocrinos, inmunitarios y metabólicos a dosis ultrabajas, la EFSA exige ahora datos de toxicocinética, inmunotoxicidad, toxicidad para el desarrollo y la reproducción y efectos metabólicos junto con genotoxicidad incluso en niveles traza inferiores a 0,05 mg/kg.'
        },
        {
          title: '3. Prevención de la «Sustitución Lamentable»',
          type: 'warning',
          boxText: 'Aplica a bisfenoles peligrosos clasificados bajo CLP Y a análogos estructurales aún no clasificados.',
          content: 'De forma decisiva, la EFSA establece explícitamente que estos requisitos reforzados también alcanzan a bisfenoles y derivados que todavía no cuentan con una clasificación armonizada en el Reglamento CLP (CE) n.º 1272/2008. Los fabricantes ya no pueden reemplazar el BPA por un compuesto primo poco estudiado simplemente porque carece de etiqueta formal de peligro.'
        },
        {
          title: '4. Qué Significan los Criterios Endocrinos, Inmunitarios y Metabólicos',
          type: 'science',
          boxText: 'Reproducción ampliada + inmunotoxicidad + cribado metabólico para evaluar exposiciones crónicas reales.',
          content: 'La reevaluación previa del BPA por parte de la EFSA puso de relieve efectos sobre el sistema inmunitario (proliferación de células Th17) con ingestas en escala de nanogramos. Extender esos mismos criterios a BPS, BPF, BPAF y derivados de BADGE garantiza que los nuevos recubrimientos de latas, juntas de sellado y plásticos rígidos transparentes se evalúen frente a exposiciones cotidianas prolongadas.'
        },
        {
          title: '5. Por Qué la Etiqueta «Sin BPA» Sola Ya No Garantiza Seguridad',
          type: 'warning',
          boxText: 'Alternativas al policarbonato o resinas epoxi «Sin BPA» pueden incluir otros bisfenoles u oligómeros no evaluados.',
          content: 'Muchos consumidores asumen que un sello «Sin BPA» equivale a un material totalmente inerte. Salvo que el fabricante especifique recubrimientos de poliéster o acrílico libres de bisfenoles, vidrio de borosilicato tipo 3.3 o acero inoxidable 304, la migración de bisfenoles alternativos o sustancias añadidas no intencionalmente (NIAS) puede acelerarse con el calor, el lavavajillas y salsas ácidas como el tomate.'
        },
        {
          title: '6. Lista Práctica para una Cocina Libre de Bisfenoles',
          type: 'action',
          boxText: 'Prioriza vidrio de borosilicato, acero inoxidable 304 y cerámica para alimentos calientes, grasos, ácidos e infantiles.',
          content: 'Sustituye conservas ácidas y biberones por frascos de vidrio, envases de cartón con barrera cuando proceda, biberones de borosilicato tipo 3.3 y recipientes de acero inoxidable 304 (18/8). Evita calentar en microondas cualquier plástico rígido etiquetado como «Sin BPA» con sopas, caldos grasos o salsas de tomate.'
        }
      ],
      conclusion: 'La guía EFSA e10368 eleva el estándar científico contra las sustituciones lamentables de bisfenoles, incluso por debajo de 0,05 mg/kg de migración. En la cocina doméstica, optar directamente por vidrio, cerámica y acero inoxidable 304 ofrece protección inmediata sin depender de qué análogo químico aparezca en la ficha técnica del fabricante.',
      faqs: [
        {
          question: '¿Cuándo se publicó la guía EFSA e10368 sobre bisfenoles?',
          answer: 'Se publicó el 16 de octubre de 2026 en EFSA Journal 2026;24(10):e10368 (DOI: 10.2903/j.efsa.2026.10368) como apoyo técnico al Reglamento (UE) 2024/3190.'
        },
        {
          question: '¿Qué cambió para sustancias con migración inferior a 0,05 mg/kg?',
          answer: 'Desaparece el atajo de pruebas reducidas: ahora se requieren estudios de toxicocinética, inmunotoxicidad, toxicidad reproductiva/del desarrollo y criterios metabólicos además de genotoxicidad incluso por debajo de 0,05 mg/kg.'
        },
        {
          question: '¿La guía cubre únicamente bisfenoles ya clasificados bajo CLP?',
          answer: 'No. También abarca bisfenoles y derivados estructurales aún no clasificados formalmente en el Reglamento CLP (CE) n.º 1272/2008 para impedir sustituciones lamentables.'
        },
        {
          question: '¿Un envase etiquetado «Sin BPA» garantiza estar libre de todos los bisfenoles?',
          answer: 'No necesariamente. El etiquetado «Sin BPA» puede ocultar el uso de BPS, BPF, BPAF u otros análogos similares; conviene confirmar «libre de bisfenoles» o elegir vidrio y acero inoxidable 304.'
        },
        {
          question: '¿Cuál es el cambio doméstico más rápido para reducir la exposición?',
          answer: 'Dejar de calentar plásticos en el microondas y almacenar comidas calientes, grasas, ácidas o fórmula infantil en vidrio de borosilicato tipo 3.3, cerámica vitrificada o acero inoxidable 304 (18/8).'
        }
      ]
    },
    'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide': {
      title: 'Reglamento UE 2026/2695: Primeros Límites Vinculantes de MOAH desde el 1 de Enero de 2027',
      excerpt: 'Desglose completo del paquete europeo de aceites minerales del 9 de diciembre de 2026: Reglamento (UE) 2026/2695 (primeros límites vinculantes de MOAH C10–C50 de 0,50 a 10,0 mg/kg), Reglamento de Ejecución (UE) 2026/2696 sobre muestreo, Recomendación (UE) 2026/2698 para vigilancia de MOSH/MOAH y cambios prácticos en casa.',
      intro: 'El 9 de diciembre de 2026, la Unión Europea publicó su paquete legislativo histórico sobre hidrocarburos de aceites minerales, estableciendo por primera vez límites máximos legalmente vinculantes para los hidrocarburos aromáticos de aceites minerales (MOAH) en alimentos, aplicables en su mayoría desde el 1 de enero de 2027.',
      sections: [
        {
          title: '1. El Paquete Legislativo de 3 Partes de la UE (9 dic. 2026)',
          type: 'regulation',
          boxText: 'Regl. (UE) 2026/2695 (Límites MOAH) · Regl. 2026/2696 (Muestreo) · Recom. 2026/2698 (Vigilancia MOSH/MOAH).',
          content: 'El Reglamento (UE) 2026/2695 modifica el Anexo I del Reglamento (UE) 2023/915 añadiendo la nueva Sección 5.5 con límites vinculantes de MOAH totales (C10–C50). El Reglamento de Ejecución (UE) 2026/2696 actualiza el Reglamento (CE) n.º 333/2007 para armonizar los criterios oficiales de muestreo y análisis, mientras que la Recomendación (UE) 2026/2698 fija un programa de vigilancia 2026–2029 con niveles indicativos de investigación.'
        },
        {
          title: '2. Límites Vinculantes de MOAH (0,50–10,0 mg/kg)',
          type: 'data',
          boxText: 'Aplicable el 1 ene. 2027 (reducciones graduales 2028–2030) en aceites, cereales, lácteos, cacao, especias e infantiles.',
          content: 'Los niveles máximos abarcan aproximadamente entre 0,50 mg/kg y 10,0 mg/kg según la categoría alimentaria y el contenido de grasa o aceite, reflejando la facilidad con la que las fracciones lipofílicas de aceites minerales se concentran en grasas, cereales secos, cacao y preparados infantiles. Determinadas categorías de mayor riesgo afrontan reducciones escalonadas entre 2028 y 2030.'
        },
        {
          title: '3. Por Qué los MOAH Preocupan Más que los MOSH',
          type: 'science',
          boxText: 'La EFSA advierte que los MOAH con ≥ 3 anillos aromáticos son potencialmente genotóxicos y carcinógenos.',
          content: 'Los hidrocarburos de aceites minerales se dividen en saturados (MOSH), que pueden acumularse en tejidos humanos, y aromáticos (MOAH). Según la evaluación de riesgos actualizada por la EFSA en 2023, las fracciones MOAH con tres o más anillos aromáticos siguen siendo la prioridad sanitaria por su potencial genotoxicidad y carcinogenicidad, lo que hace urgente minimizar su ingesta dietética.'
        },
        {
          title: '4. Cómo Llegan los MOAH a los Alimentos de la Despensa',
          type: 'warning',
          boxText: 'Vías principales: tintas de cartón reciclado, sacos de yute/sisal, lubricantes no alimentarios y gases de secado.',
          content: 'Las cajas fabricadas con papel periódico y cartón impreso reciclado pueden liberar vapores volátiles de aceites minerales C10–C24 directamente hacia pasta seca, arroz, harina, cereales y pizzas para llevar, incluso atravesando bolsas interiores finas de papel. Los lubricantes de maquinaria industrial y los humos de secado en cosecha también contribuyen a la contaminación.'
        },
        {
          title: '5. Reglamento (UE) 2026/2696 y Control Analítico Armonizado',
          type: 'regulation',
          boxText: 'Ensayos armonizados LC-GC-FID / GC×GC sustituyen interpretaciones dispares bajo el Artículo 14.',
          content: 'Hasta ahora, los Estados miembros dependían de declaraciones no vinculantes del comité SCoPAFF y del Artículo 14 del Reglamento (CE) n.º 178/2002. A partir del 1 de enero de 2027, los límites jurídicamente exigibles junto con los protocolos de muestreo del Reglamento 2026/2696 eliminan la ambigüedad en inspecciones fronterizas y retiradas del mercado.'
        },
        {
          title: '6. Cambios Prácticos en Casa para Reducir la Exposición a MOAH',
          type: 'action',
          boxText: 'Trasvasa granos y cereales a vidrio o acero 304 · Evita comida caliente y grasa en cajas recicladas sin barrera.',
          content: 'Pasa el arroz, la avena, la pasta y el cacao fuera del cartón impreso hacia tarros herméticos de vidrio borosilicato o botes de acero inoxidable 304. Evita guardar comida grasa caliente o hornear directamente en cajas recicladas sin revestimiento protector y busca envases de fibra virgen o con bolsa barrera funcional al comprar básicos de despensa.'
        }
      ],
      conclusion: 'El Reglamento (UE) 2026/2695 convierte el control de MOAH en ley vinculante a partir del 1 de enero de 2027. En casa, retirar alimentos secos y sobras grasas calientes del cartón reciclado impreso para guardarlos en vidrio o acero inoxidable elimina una de las rutas de exposición más fáciles de evitar.',
      faqs: [
        {
          question: '¿Cuándo entran en vigor los límites vinculantes de MOAH en la UE?',
          answer: 'La mayoría de los niveles máximos del Reglamento (UE) 2026/2695 se aplican desde el 1 de enero de 2027, con reducciones progresivas previstas para 2028 y 2030 en categorías específicas.'
        },
        {
          question: '¿Qué rango de límites fija el Reglamento (UE) 2026/2695?',
          answer: 'Los límites vinculantes de MOAH totales (C10–C50) oscilan generalmente entre 0,50 mg/kg y 10,0 mg/kg según la matriz alimentaria y su proporción de grasas o aceites.'
        },
        {
          question: '¿Qué regulan el Reglamento 2026/2696 y la Recomendación 2026/2698?',
          answer: 'El 2026/2696 armoniza el muestreo oficial y el rendimiento analítico modificando el Regl. (CE) n.º 333/2007; la Recomendación 2026/2698 fija vigilancia de MOSH/MOAH y valores indicativos para 2026–2029.'
        },
        {
          question: '¿Por qué los MOAH se consideran de mayor riesgo que los MOSH?',
          answer: 'Porque la EFSA clasifica los MOAH con tres o más anillos aromáticos como potencialmente genotóxicos y carcinógenos, lo que obliga a mantener la exposición lo más baja posible.'
        },
        {
          question: '¿Cómo reducir en casa la migración de aceites minerales desde envases?',
          answer: 'Trasvasando arroz, cereales, pasta y cacao desde cajas recicladas impresas a tarros de vidrio o acero inoxidable 304, y evitando almacenar comida grasa caliente en cartón reciclado sin capa barrera.'
        }
      ]
    },
    'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide': {
      title: 'Reglamento (UE) 2026/2412 Explicado: 4 Nuevos Aditivos Plásticos y Prohibiciones en Fórmula Infantil',
      excerpt: 'Desglose oficial del Reglamento (UE) 2026/2412 (adoptado el 28 oct. 2026; en vigor el 18 nov. 2026) que modifica el Anexo I del Regl. (UE) n.º 10/2011: FCM 1086 fibras de carbono en PEEK, FCM 1087 nano-CaCO3 sin recubrir, FCM 1088 ésteres PLA, FCM 1090 co-monómeros de poliamida NMDA/MODA, Notas 32/33 y exclusiones infantiles.',
      intro: 'El 29 de octubre de 2026, la Unión Europea publicó el Reglamento (UE) 2026/2412 (adoptado el 28 de octubre de 2026 y en vigor desde el 18 de noviembre de 2026), actualizando el Anexo I del Reglamento (UE) n.º 10/2011 con cuatro nuevas sustancias autorizadas para plásticos en contacto con alimentos, dos de ellas expresamente prohibidas en contacto con fórmula infantil.',
      sections: [
        {
          title: '1. Cronología Legislativa y Relación con el Regl. (UE) 2026/2376',
          type: 'regulation',
          boxText: 'Adoptado 28 oct. 2026 · Publicado 29 oct. 2026 · En vigor 18 nov. 2026 (modifica Anexo I de Regl. 10/2011).',
          content: 'El Reglamento (UE) 2026/2412 actualiza la lista de la Unión de sustancias plásticas vírgenes autorizadas tras los dictámenes de seguridad de la EFSA. Se publicó en paralelo al Reglamento (UE) 2026/2376, que reforzó la trazabilidad del plástico reciclado y las declaraciones de conformidad Tipo P / Tipo C bajo el Reglamento (UE) 2022/1616.'
        },
        {
          title: '2. FCM n.º 1086: Fibras de Carbono Cortadas en PEEK',
          type: 'data',
          boxText: 'Máx. 40% p/p en PEEK · Mín. 95% p/p de carbono · Escala no nanométrica (diámetro > 100 nm).',
          content: 'Las fibras de carbono cortadas procedentes de poliacrilonitrilo carbonizado se autorizan como carga y refuerzo hasta un 40% en peso exclusivamente en polímeros de poliéter éter cetona (PEEK). Las especificaciones exigen un contenido mínimo de carbono del 95% y prohíben fibras en nanoescala en cualquier dimensión (diámetro superior a 100 nm).'
        },
        {
          title: '3. FCM n.º 1087: Nano-Carbonato de Calcio sin Recubrir',
          type: 'warning',
          boxText: 'PROHIBIDO para fórmula infantil · SOLO forma nano sin recubrir · Nota 32 (riesgo OML en medio ácido).',
          content: 'El carbonato de calcio precipitado en nanoforma sin recubrir se permite como relleno polimérico, pero con dos salvaguardas clave: (1) NO debe emplearse en materiales destinados a entrar en contacto con preparados para lactantes, y (2) la Nota 32 advierte del riesgo de superar el límite de migración global (OML) de 10 mg/dm² al entrar en contacto con alimentos ácidos.'
        },
        {
          title: '4. FCM n.º 1088: Plastificantes Ésteres en PLA (LME 0,05 mg/kg)',
          type: 'data',
          boxText: 'Máx. 15% p/p en PLA sin almidón · LME 0,05 mg/kg · ≤ 40 °C / 10 días (agua, fruta/verdura, vinagre) · Nota 33.',
          content: 'Los ésteres n-octilo/n-decilo del ácido poli(2-hidroxipropanoico) se autorizan hasta un 15% p/p únicamente en artículos de ácido poliláctico (PLA) sin almidón ni aditivos que aumenten la migración. El uso se restringe a ≤ 40 °C durante un máximo de 10 días con alimentos concretos (agua, frutas y hortalizas frescas o refrigeradas y vinagre), con la Nota 33 advirtiendo posibles superaciones fuera del simulante B (ácido acético al 3%).'
        },
        {
          title: '5. FCM n.º 1090: Co-Monómeros de Poliamida NMDA/MODA',
          type: 'warning',
          boxText: 'PROHIBIDO para fórmula infantil y leche materna · LME 0,05 mg/kg (suma) · Oligómeros < 1.000 Da ≤ 5 mg/kg.',
          content: 'La mezcla de 1,9-nonanodiamina (NMDA) y 2-metil-1,8-octanodiamina (MODA) se aprueba como co-monómero junto al ácido tereftálico en poliamidas. Los controles estrictos fijan un límite de migración específica combinado de 0,05 mg/kg, un tope de 5 mg/kg para oligómeros inferiores a 1.000 Da y la prohibición explícita de contacto con fórmula infantil y leche materna.'
        },
        {
          title: '6. Claves Prácticas para Familias y Alimentación Infantil',
          type: 'action',
          boxText: 'Elige vidrio de borosilicato o acero inoxidable 304 para fórmula infantil, líquidos calientes y alimentos ácidos.',
          content: 'Estas normativas regulan la cadena industrial B2B: las etiquetas domésticas casi nunca muestran números de entrada FCM. Dado que los alimentos ácidos elevan el riesgo de migración global en polímeros con cargas y las exclusiones infantiles protegen frente a nanoformas y oligómeros, prepara fórmula tibia y purés ácidos en vidrio borosilicato tipo 3.3, tetinas de silicona platino o recipientes de acero inoxidable 304.'
        }
      ],
      conclusion: 'El Reglamento (UE) 2026/2412 mantiene los aditivos evaluados por la EFSA estrictamente acotados por tipo de polímero, simulante alimentario, temperatura y exclusiones para lactantes. En casa, el vidrio de borosilicato y el acero inoxidable 304 siguen siendo la opción más sencilla y segura para biberones y comidas ácidas calientes.',
      faqs: [
        {
          question: '¿Cuándo entró en vigor el Reglamento (UE) 2026/2412?',
          answer: 'Fue adoptado el 28 de octubre de 2026, publicado el 29 de octubre de 2026 y entró en vigor oficialmente el 18 de noviembre de 2026, modificando el Anexo I del Reglamento (UE) n.º 10/2011.'
        },
        {
          question: '¿Qué sustancias del Regl. 2026/2412 están prohibidas para fórmula infantil?',
          answer: 'La entrada FCM n.º 1087 (nano-carbonato de calcio sin recubrir) está prohibida en fórmula infantil, y la FCM n.º 1090 (co-monómeros NMDA/MODA de poliamida) está prohibida tanto en fórmula infantil como en leche materna.'
        },
        {
          question: '¿Qué advierte la Nota 32 respecto a FCM n.º 1087?',
          answer: 'Advierte que el nano-carbonato de calcio sin recubrir puede hacer que los artículos plásticos superen el límite de migración global (OML de 10 mg/dm²) al entrar en contacto con alimentos ácidos.'
        },
        {
          question: '¿El envase PLA con FCM n.º 1088 sirve para sopa caliente o microondas?',
          answer: 'No. Su autorización se limita a temperaturas de hasta 40 °C durante un máximo de 10 días con agua, frutas/verduras frescas o refrigeradas y vinagre.'
        },
        {
          question: '¿Cuál es el material más seguro para preparar fórmula infantil tibia?',
          answer: 'Biberones y jarras de vidrio de borosilicato tipo 3.3 o acero inoxidable 304 (18/8), evitando someter plásticos al calentamiento directo.'
        }
      ]
    },
    'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide': {
      title: 'Alertas UE RASFF #2026.8150 y #2026.10341: Cucharones con PAA y Trufas con Cadmio',
      excerpt: 'Verificación de dos notificaciones distintas del sistema UE RASFF de finales de 2026: alerta #2026.8150 (15 sep. 2026, Malta) por migración de aminas aromáticas primarias (PAA) desde cucharones de cocina vía Italia, y rechazo en frontera #2026.10341 (20 nov. 2026, Croacia) por cadmio excesivo en trufas frescas de China.',
      intro: 'Dos notificaciones oficiales del sistema europeo RASFF registradas en otoño de 2026 ilustran dos riesgos alimentarios muy diferentes que no deben confundirse: la migración química de aminas aromáticas primarias (PAA) desde utensilios de nailon caliente y la bioacumulación natural de cadmio en hongos culinarios.',
      sections: [
        {
          title: '1. Datos Exactos: Alerta UE RASFF #2026.8150 (Cucharón de Cocina)',
          type: 'regulation',
          boxText: 'Ref.: 2026.8150 · 15 sep. 2026 · Notificador: Malta · Origen: China (vía Italia) · Tipo: Alerta.',
          content: 'El 15 de septiembre de 2026, Malta emitió la notificación de alerta RASFF #2026.8150 tras detectar migración excesiva de aminas aromáticas primarias (PAA) desde un cucharón de cocina fabricado en China y distribuido a través de Italia. Las notificaciones de alerta indican un producto que alcanzó mercados europeos y exige seguimiento rápido y comprobaciones de retirada en los Estados miembros.'
        },
        {
          title: '2. Por Qué las PAA Activan Alertas Sanitarias en Europa',
          type: 'science',
          boxText: 'Regl. (UE) 2020/1245: PAA restringidas no detectables con LOD 0,002 mg/kg (otras PAA suma ≤ 0,01 mg/kg).',
          content: 'Las aminas aromáticas primarias son compuestos sospechosos de ser carcinógenos genotóxicos vinculados al curado incompleto de poliamidas/nailon, tintes azoicos oscuros y materias primas recicladas. Las sopas hirviendo, salsas ácidas de tomate y aceites aceleran su migración, especialmente cuando el cucharón queda apoyado sobre el borde abrasador de la olla.'
        },
        {
          title: '3. Control Fronterizo Europeo: Reglamento (UE) n.º 284/2011',
          type: 'regulation',
          boxText: 'Informes de laboratorio y declaraciones obligatorias para utensilios de nailon y melamina de China/HK.',
          content: 'Debido a los fallos recurrentes por PAA y formaldehído en menaje de poliamida y melamina de baja calidad, el Reglamento (UE) n.º 284/2011 exige Declaraciones de Conformidad documentales, certificados de ensayos de migración específica y controles fronterizos reforzados en las aduanas europeas.'
        },
        {
          title: '4. Datos Exactos: Rechazo UE RASFF #2026.10341 (Cadmio en Trufas Frescas)',
          type: 'data',
          boxText: 'Ref.: 2026.10341 · 20 nov. 2026 · Notificador: Croacia · Origen: China · Tipo: Rechazo en frontera.',
          content: 'El 20 de noviembre de 2026, Croacia emitió un rechazo en control fronterizo para trufas frescas originarias de China tras detectar niveles excesivos de cadmio. A diferencia de #2026.8150, un rechazo en frontera retiene el lote contaminado en el punto de entrada para impedir que acceda a la distribución minorista de la UE.'
        },
        {
          title: '5. Cómo Entra el Cadmio en los Hongos y Cómo Reducir el Riesgo',
          type: 'science',
          boxText: 'Los hongos bioacumulan cadmio del suelo · Diversifica especies y comprueba origen/trazabilidad.',
          content: 'Tanto los hongos silvestres como los cultivados (setas y trufas) pueden bioacumular cadmio procedente de suelos ricos en minerales o afectados industrialmente. Como el cadmio es acumulativo en riñones y huesos y no se elimina al lavar ni al cocinar, conviene variar las especies consumidas, elegir proveedores trazables sujetos a límites UE/FDA y evitar compras a granel sin verificar.'
        },
        {
          title: '6. Sustituciones Sin PAA y Hábitos frente a Alertas',
          type: 'action',
          boxText: 'Cambia cucharones de nailon negro por acero inoxidable 304 (18/8), madera maciza o silicona platino.',
          content: 'Descarta cucharones y espátulas de nailon negro rayados, reblandecidos o con olor químico. Para caldos hirviendo y guisos ácidos, el acero inoxidable 304 y la madera maciza sin barnizar eliminan por completo la migración de aminas poliméricas; reserva la silicona curada con platino verificada para sartenes antiadherentes.'
        }
      ],
      conclusion: 'La alerta UE RASFF #2026.8150 refuerza la conveniencia de sustituir cucharones de nailon negro por acero inoxidable 304 o madera maciza, mientras que el rechazo #2026.10341 demuestra por qué el cribado fronterizo y la trazabilidad resultan esenciales en hongos propensos a acumular metales pesados.',
      faqs: [
        {
          question: '¿Qué es la notificación UE RASFF #2026.8150?',
          answer: 'Es una notificación de alerta emitida por Malta el 15 de septiembre de 2026 por migración de aminas aromáticas primarias (PAA) desde un cucharón de cocina fabricado en China e importado a través de Italia.'
        },
        {
          question: '¿En qué se diferencia #2026.8150 de #2026.10341?',
          answer: '#2026.8150 es una alerta de mercado sobre un utensilio de cocina con PAA que requiere seguimiento, mientras que #2026.10341 es un rechazo en frontera de Croacia (20 nov. 2026) que bloqueó trufas frescas con exceso de cadmio antes de entrar al comercio minorista.'
        },
        {
          question: '¿Cuál es el límite de detección de PAA bajo el Regl. (UE) 2020/1245?',
          answer: '0,002 mg/kg LOD (no detectable) para las PAA restringidas del Apéndice 8 de la entrada 43 del Anexo XVII de REACH, y 0,01 mg/kg en suma para otras PAA no listadas.'
        },
        {
          question: '¿Lavar o cocinar elimina el cadmio de las trufas y setas?',
          answer: 'No. El cadmio se fija en el tejido del hongo y es termoestable; la prevención depende del control de suelos, pruebas en frontera y diversificación de proveedores.'
        },
        {
          question: '¿Cuál es el material más seguro para cucharones en salsas ácidas hirviendo?',
          answer: 'Acero inoxidable 304 (18/8) de una sola pieza o madera maciza sin tratar, evitando dejar utensilios de nailon sumergidos o apoyados en ollas calientes.'
        }
      ]
    }
  },
  'blog.pt.json': {
    'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide': {
      title: 'Guia EFSA 2026 sobre Bisfenóis (e10368): Fechando a Brecha do "Sem BPA"',
      excerpt: 'Análise do guia EFSA Journal 2026;24(10):e10368 (publicado em 16 out. 2026; DOI 10.2903/j.efsa.2026.10368), que sustenta o Regulamento (UE) 2024/3190 ao exigir dados de imunotoxicidade, metabolismo, toxicocinética e reprodução mesmo abaixo de 0,05 mg/kg — abrangendo também substitutos de BPA não classificados.',
      intro: 'Rótulos "Sem BPA" (BPA-Free) incentivaram durante anos fabricantes a trocar o Bisfenol A por análogos estruturalmente semelhantes como BPS, BPF ou BPAF. Em 16 de outubro de 2026, a EFSA publicou o guia técnico e10368 para fechar essa brecha de substituição lamentável em materiais europeus em contato com alimentos.',
      sections: [
        {
          title: '1. Citação Oficial e Ligação com o Regulamento (UE) 2024/3190',
          type: 'regulation',
          boxText: 'EFSA Journal 2026;24(10):e10368 · Publicado em 16 out. 2026 · DOI: 10.2903/j.efsa.2026.10368.',
          content: 'Intitulado "Guidance on the data requirements for the safety assessment of bisphenols and bisphenol derivatives other than Bisphenol A (BPA)", o documento EFSA e10368 operacionaliza o Regulamento (UE) 2024/3190, que proíbe o BPA em revestimentos, plásticos, adesivos e silicones de contato alimentar na UE e restringe outros bisfenóis perigosos.'
        },
        {
          title: '2. Fim do Atalho de Baixa Migração Abaixo de 0,05 mg/kg',
          type: 'data',
          boxText: 'Mesmo abaixo de 0,05 mg/kg de migração alimentar, agora exige-se toxicologia completa multi-desfecho.',
          content: 'Tradicionalmente, os dossiês europeus reduziam bastante as exigências toxicológicas quando a migração ficava abaixo de 0,05 mg/kg de alimento. Como os bisfenóis exibem efeitos endócrinos, imunológicos e metabólicos em doses ultrabaixas, a EFSA passa a exigir toxicocinética, imunotoxicidade, toxicidade reprodutiva/do desenvolvimento e dados metabólicos junto à genotoxicidade mesmo em níveis traço abaixo de 0,05 mg/kg.'
        },
        {
          title: '3. Impedindo a "Substituição Lamentável"',
          type: 'warning',
          boxText: 'Aplica-se a bisfenóis perigosos classificados no CLP E a análogos estruturais ainda não classificados.',
          content: 'De forma crucial, a EFSA afirma explicitamente que esses requisitos reforçados se estendem a bisfenóis e derivados que ainda não possuem classificação formal sob o Regulamento CLP (CE) n.º 1272/2008. Os fabricantes não podem mais substituir o BPA por um composto primo pouco estudado apenas por não ter rótulo formal de perigo.'
        },
        {
          title: '4. Desfechos Endócrinos, Imunológicos e Metabólicos Explicados',
          type: 'science',
          boxText: 'Toxicidade reprodutiva estendida + imunotoxicidade + triagem metabólica para riscos crônicos reais.',
          content: 'A reavaliação anterior do BPA feita pela EFSA destacou efeitos no sistema imune (proliferação de células Th17) em ingestões na escala de nanogramas. Estender esses parâmetros a BPS, BPF, BPAF e derivados de BADGE assegura que novos vernizes de latas, anéis de vedação e plásticos rígidos transparentes sejam testados para exposição crônica cotidiana.'
        },
        {
          title: '5. Por Que "Sem BPA" Sozinho Não Garante Segurança',
          type: 'warning',
          boxText: 'Alternativas ao policarbonato ou epóxi "Sem BPA" podem conter outros bisfenóis ou oligômeros não avaliados.',
          content: 'Consumidores costumam presumir que um selo "BPA-Free" garante um material inerte. A menos que a marca especifique revestimentos de poliéster/acrílico livres de bisfenóis, vidro borossilicato tipo 3.3 ou aço inoxidável 304, a migração traço de bisfenóis alternativos ou substâncias adicionadas não intencionalmente (NIAS) acelera com calor, lava-louças e molhos ácidos de tomate.'
        },
        {
          title: '6. Checklist Prático para uma Cozinha Sem Bisfenóis',
          type: 'action',
          boxText: 'Priorize vidro borossilicato, aço inox 304 e cerâmica para alimentos quentes, gordurosos, ácidos e infantis.',
          content: 'Troque enlatados ácidos e mamadeiras por potes de vidro, embalagens cartonadas com barreira quando adequado, mamadeiras de borossilicato tipo 3.3 e recipientes de aço inoxidável 304 (18/8). Evite aquecer no micro-ondas qualquer plástico rígido rotulado "Sem BPA" contendo sopas ou molhos de tomate.'
        }
      ],
      conclusion: 'O guia EFSA e10368 eleva o rigor científico contra trocas lamentáveis de bisfenóis, mesmo abaixo de 0,05 mg/kg de migração. Na cozinha de casa, trocar palpites sobre plásticos por vidro, cerâmica e aço inox 304 traz proteção imediata independentemente do análogo químico usado na fábrica.',
      faqs: [
        {
          question: 'Quando o guia EFSA e10368 sobre bisfenóis foi publicado?',
          answer: 'Em 16 de outubro de 2026 no EFSA Journal 2026;24(10):e10368 (DOI: 10.2903/j.efsa.2026.10368), apoiando o Regulamento (UE) 2024/3190.'
        },
        {
          question: 'O que mudou para substâncias que migram abaixo de 0,05 mg/kg?',
          answer: 'O atalho de testes reduzidos foi encerrado: agora exigem-se toxicocinética, imunotoxicidade, toxicidade reprodutiva/do desenvolvimento e avaliação metabólica junto com genotoxicidade mesmo abaixo de 0,05 mg/kg.'
        },
        {
          question: 'O guia vale só para bisfenóis já classificados no CLP?',
          answer: 'Não. Ele abrange também bisfenóis e derivados ainda sem classificação formal no Regulamento CLP (CE) n.º 1272/2008 para impedir substituições lamentáveis.'
        },
        {
          question: 'Um produto "Sem BPA" está livre de todos os bisfenóis?',
          answer: 'Não necessariamente. O rótulo pode ocultar BPS, BPF, BPAF ou derivados semelhantes; dê preferência à confirmação "livre de bisfenóis" ou a vidro e aço inoxidável 304.'
        },
        {
          question: 'Qual a troca mais prática para reduzir a exposição doméstica?',
          answer: 'Evitar micro-ondas com plásticos e usar vidro borossilicato tipo 3.3, cerâmica ou aço inox 304 (18/8) para líquidos quentes, alimentos ácidos e fórmula infantil.'
        }
      ]
    },
    'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide': {
      title: 'Regulamento UE 2026/2695: Primeiros Limites Obrigatórios de MOAH a Partir de 1º de Janeiro de 2027',
      excerpt: 'Análise completa do pacote europeu de óleos minerais de 9 de dezembro de 2026: Regulamento (UE) 2026/2695 (primeiros limites vinculantes de MOAH C10–C50 de 0,50 a 10,0 mg/kg), Regulamento de Execução (UE) 2026/2696 sobre amostragem, Recomendação (UE) 2026/2698 para monitoramento MOSH/MOAH e trocas seguras em casa.',
      intro: 'Em 9 de dezembro de 2026, a União Europeia publicou seu pacote legislativo histórico sobre hidrocarbonetos de óleos minerais, criando os primeiros limites máximos legalmente obrigatórios para hidrocarbonetos aromáticos de óleos minerais (MOAH) em alimentos — a maioria em vigor em 1º de janeiro de 2027.',
      sections: [
        {
          title: '1. O Pacote Legislativo Europeu em 3 Partes (9 dez. 2026)',
          type: 'regulation',
          boxText: 'Regul. (UE) 2026/2695 (Limites MOAH) · Regul. 2026/2696 (Amostragem) · Recom. 2026/2698 (Monitoramento).',
          content: 'O Regulamento (UE) 2026/2695 altera o Anexo I do Regulamento (UE) 2023/915 (nova Seção 5.5) com limites obrigatórios de MOAH totais (C10–C50). O Regulamento de Execução (UE) 2026/2696 atualiza o Regulamento (CE) n.º 333/2007 para harmonizar amostragem oficial e desempenho analítico, enquanto a Recomendação (UE) 2026/2698 define vigilância 2026–2029 e níveis indicativos.'
        },
        {
          title: '2. Limites Vinculantes de MOAH (0,50–10,0 mg/kg)',
          type: 'data',
          boxText: 'Em vigor em 1º jan. 2027 (reduções graduais 2028–2030) para óleos, cereais, laticínios, cacau, temperos e infantis.',
          content: 'Os níveis máximos vão aproximadamente de 0,50 mg/kg a 10,0 mg/kg conforme a categoria alimentar e o teor de gordura/óleo, refletindo como frações lipofílicas migram facilmente para óleos, cereais secos, cacau e fórmulas infantis. Categorias de maior risco enfrentarão limites ainda mais rígidos entre 2028 e 2030.'
        },
        {
          title: '3. Por Que MOAH Preocupa Mais do Que MOSH',
          type: 'science',
          boxText: 'A EFSA sinaliza MOAH com ≥ 3 anéis aromáticos como potencialmente genotóxicos e carcinogênicos.',
          content: 'Os hidrocarbonetos de óleo mineral dividem-se em saturados (MOSH), que podem se acumular nos tecidos, e aromáticos (MOAH). Segundo a avaliação atualizada da EFSA de 2023, as frações MOAH com três ou mais anéis aromáticos permanecem a prioridade devido ao potencial genotóxico e carcinogênico, tornando urgente minimizar a exposição pela dieta.'
        },
        {
          title: '4. Como o MOAH Entra na Despensa Doméstica',
          type: 'warning',
          boxText: 'Principais rotas: tintas de papelão reciclado, sacos de juta/sisal, lubrificantes não alimentícios e exaustão de secagem.',
          content: 'Caixas feitas de jornais e papelão impresso reciclado liberam vapores voláteis de óleo mineral C10–C24 diretamente para massas, arroz, farinha, cereais e pizzas delivery — mesmo atravessando saquinhos internos finos de papel. Lubrificantes de maquinário e gases de secagem na colheita também contribuem.'
        },
        {
          title: '5. Regulamento (UE) 2026/2696 e Fiscalização Analítica',
          type: 'regulation',
          boxText: 'Análises harmonizadas LC-GC-FID / GC×GC substituem interpretações nacionais desiguais pelo Art. 14.',
          content: 'Antes, os países dependiam de notas não vinculantes do SCoPAFF e do Artigo 14 do Regulamento (CE) n.º 178/2002. A partir de 1º de janeiro de 2027, tolerâncias juridicamente exigíveis somadas às regras de amostragem do Regulamento 2026/2696 eliminam dúvidas em inspeções de fronteira e recalls.'
        },
        {
          title: '6. Trocas Práticas em Casa para Cortar a Exposição a MOAH',
          type: 'action',
          boxText: 'Transfira grãos e cereais para vidro ou inox 304 · Evite comida quente gordurosa em caixas recicladas sem barreira.',
          content: 'Passe arroz, aveia, macarrão e cacau das caixas de papelão impresso para potes herméticos de vidro borossilicato ou aço inoxidável 304. Não guarde comida oleosa quente nem asse diretamente dentro de caixas recicladas sem revestimento e prefira embalagens de fibra virgem ou com barreira interna funcional.'
        }
      ],
      conclusion: 'O Regulamento (UE) 2026/2695 transforma o controle de MOAH em lei obrigatória em 1º de janeiro de 2027. Em casa, transferir mantimentos secos e sobras gordurosas quentes do papelão reciclado impresso para vidro ou aço inox elimina uma das vias mais simples de evitar.',
      faqs: [
        {
          question: 'Quando entram em vigor os limites obrigatórios de MOAH na UE?',
          answer: 'A maioria dos limites do Regulamento (UE) 2026/2695 vale a partir de 1º de janeiro de 2027, com reduções escalonadas em 2028 e 2030 para categorias específicas.'
        },
        {
          question: 'Qual a faixa de valores do Regulamento (UE) 2026/2695?',
          answer: 'Os limites vinculantes de MOAH totais (C10–C50) variam em geral entre 0,50 mg/kg e 10,0 mg/kg conforme o tipo de alimento e o teor de gordura ou óleo.'
        },
        {
          question: 'Qual o papel do Regulamento 2026/2696 e da Recomendação 2026/2698?',
          answer: 'O 2026/2696 padroniza a amostragem oficial e critérios laboratoriais (alterando o Regul. 333/2007); a Recomendação 2026/2698 estabelece vigilância de MOSH/MOAH e limites indicativos para 2026–2029.'
        },
        {
          question: 'Por que MOAH oferece mais risco do que MOSH?',
          answer: 'A EFSA alerta que frações MOAH com três ou mais anéis aromáticos são potencialmente genotóxicas e carcinogênicas.'
        },
        {
          question: 'Como diminuir a migração de óleo mineral das embalagens em casa?',
          answer: 'Transferindo grãos, massas, cereais e cacau do papelão reciclado impresso para potes de vidro ou aço inox 304, e mantendo alimentos gordurosos quentes fora de caixas recicladas sem barreira.'
        }
      ]
    },
    'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide': {
      title: 'Regulamento (UE) 2026/2412 Explicado: 4 Novos Plásticos e Proibições em Fórmula Infantil',
      excerpt: 'Análise oficial do Regulamento (UE) 2026/2412 (adotado em 28 out. 2026; em vigor em 18 nov. 2026) que altera o Anexo I do Regul. (UE) n.º 10/2011: FCM 1086 fibras de carbono em PEEK, FCM 1087 nano-CaCO3 não revestido, FCM 1088 ésteres PLA, FCM 1090 co-monômeros NMDA/MODA de poliamida, Notas 32/33 e restrições infantis.',
      intro: 'Em 29 de outubro de 2026, a União Europeia publicou o Regulamento (UE) 2026/2412 (adotado em 28 de outubro de 2026; em vigor desde 18 de novembro de 2026), atualizando o Anexo I do Regulamento (UE) n.º 10/2011 com quatro novas substâncias plásticas autorizadas — duas explicitamente proibidas em contato com fórmula infantil.',
      sections: [
        {
          title: '1. Linha do Tempo Legislativa e Vínculo com o Regul. (UE) 2026/2376',
          type: 'regulation',
          boxText: 'Adotado 28 out. 2026 · Publicado 29 out. 2026 · Em vigor 18 nov. 2026 (altera Anexo I do Regul. 10/2011).',
          content: 'O Regulamento (UE) 2026/2412 atualiza a lista da União de substâncias plásticas virgens autorizadas após pareceres científicos da EFSA. Foi publicado junto ao Regulamento (UE) 2026/2376, que endureceu a rastreabilidade de plásticos reciclados e as Declarações de Conformidade Tipo P / Tipo C sob o Regulamento (UE) 2022/1616.'
        },
        {
          title: '2. FCM n.º 1086: Fibras de Carbono Picadas em PEEK',
          type: 'data',
          boxText: 'Máx. 40% m/m em PEEK · Mín. 95% m/m de carbono · Não nanométrica (diâmetro > 100 nm).',
          content: 'Fibras de carbono picadas obtidas de poliacrilonitrila carbonizada são autorizadas como carga e reforço até 40% em peso exclusivamente em polímeros PEEK (poliéter-éter-cetona). As especificações exigem no mínimo 95% de carbono e proíbem fibras em nanoescala em qualquer dimensão (diâmetro > 100 nm).'
        },
        {
          title: '3. FCM n.º 1087: Nano-Carbonato de Cálcio Sem Revestimento',
          type: 'warning',
          boxText: 'PROIBIDO para fórmula infantil · SOMENTE nanoforma sem revestimento · Nota 32 (risco OML ácido).',
          content: 'O carbonato de cálcio precipitado em nanoforma não revestido é permitido como carga polimérica, mas traz duas salvaguardas centrais: (1) NÃO pode ser usado em materiais destinados a fórmula infantil, e (2) a Nota 32 alerta para risco de ultrapassar o limite de migração global (OML) de 10 mg/dm² em contato com alimentos ácidos.'
        },
        {
          title: '4. FCM n.º 1088: Plastificantes Ésteres de PLA (LME 0,05 mg/kg)',
          type: 'data',
          boxText: 'Máx. 15% m/m em PLA sem amido · LME 0,05 mg/kg · ≤ 40 °C / 10 dias (água, hortifrúti, vinagre) · Nota 33.',
          content: 'Os ésteres n-octil/n-decil de ácido poli(2-hidroxipropanoico) são aprovados até 15% m/m estritamente em artigos de ácido polilático (PLA) sem amido nem aditivos que elevem a migração. O uso fica limitado a ≤ 40 °C por até 10 dias com água, frutas/verduras frescas ou resfriadas e vinagre, com a Nota 33 alertando sobre possíveis excessos fora do simulante B (ácido acético 3%).'
        },
        {
          title: '5. FCM n.º 1090: Co-Monômeros de Poliamida NMDA/MODA',
          type: 'warning',
          boxText: 'PROIBIDO para fórmula infantil e leite materno · LME 0,05 mg/kg (soma) · Oligômeros < 1.000 Da ≤ 5 mg/kg.',
          content: 'A mistura de 1,9-nonanodiamina (NMDA) e 2-metil-1,8-octanodiamina (MODA) é autorizada como co-monômero com ácido tereftálico em poliamidas. Os controles exigem LME somado de 0,05 mg/kg, teto de 5 mg/kg para oligômeros abaixo de 1.000 Da e proibição explícita para fórmula infantil e leite humano.'
        },
        {
          title: '6. Dicas Práticas para Famílias e Alimentação Infantil',
          type: 'action',
          boxText: 'Prefira vidro borossilicato ou aço inox 304 para fórmula infantil, líquidos quentes e alimentos ácidos.',
          content: 'Essas regras regem cadeias industriais B2B — rótulos domésticos raramente informam códigos FCM. Como alimentos ácidos elevam a migração global em polímeros com carga e as restrições infantis protegem contra nanopartículas e oligômeros, prepare fórmula morna e papinhas ácidas em vidro borossilicato tipo 3.3, bicos de silicone platina ou recipientes de inox 304.'
        }
      ],
      conclusion: 'O Regulamento (UE) 2026/2412 mantém aditivos avaliados pela EFSA estritamente delimitados por polímero, simulante, temperatura e exclusões infantis. Em casa, vidro borossilicato e aço inox 304 continuam sendo a escolha mais simples e segura para mamadeiras e pratos ácidos quentes.',
      faqs: [
        {
          question: 'Quando o Regulamento (UE) 2026/2412 entrou em vigor?',
          answer: 'Foi adotado em 28 de outubro de 2026, publicado em 29 de outubro de 2026 e entrou em vigor em 18 de novembro de 2026, alterando o Anexo I do Regulamento (UE) n.º 10/2011.'
        },
        {
          question: 'Quais substâncias do Regul. 2026/2412 são proibidas em fórmula infantil?',
          answer: 'O FCM n.º 1087 (nano-carbonato de cálcio não revestido) é proibido em fórmula infantil, e o FCM n.º 1090 (co-monômeros NMDA/MODA de poliamida) é proibido tanto em fórmula infantil quanto em leite materno.'
        },
        {
          question: 'O que diz a Nota 32 do FCM n.º 1087?',
          answer: 'Alerta que o nano-carbonato de cálcio não revestido pode levar artigos plásticos a ultrapassar o limite de migração global (OML de 10 mg/dm²) em contato com alimentos ácidos.'
        },
        {
          question: 'Embalagem de PLA com FCM n.º 1088 serve para sopa quente ou micro-ondas?',
          answer: 'Não. Sua aprovação limita-se a ≤ 40 °C por até 10 dias com água, frutas/verduras frescas ou resfriadas e vinagre.'
        },
        {
          question: 'Qual o material mais seguro para preparar fórmula infantil morna?',
          answer: 'Vidro borossilicato tipo 3.3 ou aço inoxidável 304 (18/8), evitando aquecer plásticos com líquidos mornos ou quentes.'
        }
      ]
    },
    'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide': {
      title: 'Alertas UE RASFF #2026.8150 e #2026.10341: Conchas com PAA e Trufas com Cádmio',
      excerpt: 'Checagem de duas notificações distintas do sistema europeu RASFF no fim de 2026: alerta #2026.8150 (15 set. 2026, Malta) por migração de aminas aromáticas primárias (PAA) em concha de cozinha vinda via Itália, e rejeição na fronteira #2026.10341 (20 nov. 2026, Croácia) por cádmio elevado em trufas frescas da China.',
      intro: 'Duas notificações oficiais do sistema europeu RASFF no outono de 2026 exemplificam riscos alimentares completamente distintos que não devem ser misturados: a migração química de aminas aromáticas primárias (PAA) a partir de utensílios de náilon quente e a bioacumulação natural de cádmio em fungos culinários.',
      sections: [
        {
          title: '1. Fatos Exatos: Alerta UE RASFF #2026.8150 (Concha de Cozinha)',
          type: 'regulation',
          boxText: 'Ref.: 2026.8150 · 15 set. 2026 · Notificador: Malta · Origem: China (via Itália) · Tipo: Alerta.',
          content: 'Em 15 de setembro de 2026, Malta emitiu a notificação de alerta RASFF #2026.8150 após detectar migração de aminas aromáticas primárias (PAA) em uma concha de cozinha fabricada na China e importada via Itália. Alertas sinalizam produtos que alcançaram mercados europeus e exigem acompanhamento rápido e checagem de recolhimento pelos Estados-membros.'
        },
        {
          title: '2. Por Que as PAA Acionam Alertas na União Europeia',
          type: 'science',
          boxText: 'Regul. (UE) 2020/1245: PAA restritas não detectáveis (LOD 0,002 mg/kg; outras PAA soma ≤ 0,01 mg/kg).',
          content: 'Aminas aromáticas primárias são suspeitas de carcinogenicidade genotóxica e estão ligadas à cura incompleta de poliamida/náilon, corantes azoicos escuros e sucata reciclada. Caldos ferventes, molhos ácidos de tomate e óleo aceleram a migração — principalmente quando a concha descansa encostada na borda muito quente da panela.'
        },
        {
          title: '3. Controle de Fronteira na UE: Regulamento (UE) n.º 284/2011',
          type: 'regulation',
          boxText: 'Laudos laboratoriais e declarações obrigatórias para utensílios de náilon e melamina da China/HK.',
          content: 'Diante de falhas recorrentes de PAA e formaldeído em utensílios de poliamida e melamina de baixa qualidade, o Regulamento (UE) n.º 284/2011 exige Declarações de Conformidade, certificados de migração específica e inspeções direcionadas na entrada das fronteiras europeias.'
        },
        {
          title: '4. Fatos Exatos: Rejeição UE RASFF #2026.10341 (Cádmio em Trufas Frescas)',
          type: 'data',
          boxText: 'Ref.: 2026.10341 · 20 nov. 2026 · Notificador: Croácia · Origem: China · Tipo: Rejeição na fronteira.',
          content: 'Em 20 de novembro de 2026, a Croácia registrou rejeição em controle de fronteira para trufas frescas vindas da China após encontrar níveis excessivos de cádmio. Diferentemente de #2026.8150, rejeições de fronteira barram a carga na entrada, impedindo sua chegada ao varejo europeu.'
        },
        {
          title: '5. Como o Cádmio Entra nos Fungos e Como Reduzir o Risco',
          type: 'science',
          boxText: 'Cogumelos bioacumulam cádmio do solo · Varie espécies e priorize origem rastreável.',
          content: 'Fungos silvestres e cultivados (cogumelos e trufas) podem bioacumular cádmio de solos ricos em minerais ou impactados industrialmente. Como o cádmio se acumula nos rins e ossos e não sai com lavagem ou cozimento, vale variar as espécies consumidas, comprar de fornecedores rastreáveis dentro dos limites UE/FDA e evitar lotes a granel sem certificação.'
        },
        {
          title: '6. Trocas Livres de PAA e Hábitos de Segurança',
          type: 'action',
          boxText: 'Troque conchas de náilon preto por aço inox 304 (18/8), madeira maciça ou silicone curado com platina.',
          content: 'Aposente conchas e espátulas de náilon preto riscadas, amolecidas ou com odor forte. Em sopas ferventes e molhos ácidos, o aço inox 304 e a madeira maciza sem verniz eliminam a migração de aminas; reserve silicone curado com platina certificado apenas para proteger panelas antiaderentes.'
        }
      ],
      conclusion: 'O alerta RASFF #2026.8150 reforça a troca de conchas de náilon preto por aço inox 304 ou madeira maciça, enquanto #2026.10341 mostra por que a triagem de fronteira e a rastreabilidade são indispensáveis em fungos sujeitos à bioacumulação de metais pesados.',
      faqs: [
        {
          question: 'O que é a notificação UE RASFF #2026.8150?',
          answer: 'É um alerta emitido por Malta em 15 de setembro de 2026 por migração de aminas aromáticas primárias (PAA) de uma concha de cozinha fabricada na China e distribuída via Itália.'
        },
        {
          question: 'Qual a diferença entre #2026.8150 e #2026.10341?',
          answer: '#2026.8150 é um alerta sobre utensílio de cozinha (PAA) que exige verificação no mercado, enquanto #2026.10341 é uma rejeição de fronteira da Croácia (20 nov. 2026) que reteve trufas frescas com excesso de cádmio antes do varejo.'
        },
        {
          question: 'Qual o limite de detecção de PAA pelo Regul. (UE) 2020/1245?',
          answer: '0,002 mg/kg LOD (não detectável) para as PAA restritas do Anexo XVII Entrada 43 Apêndice 8 do REACH, e 0,01 mg/kg na soma de outras PAA não listadas.'
        },
        {
          question: 'Lavar ou cozinhar remove o cádmio das trufas ou cogumelos?',
          answer: 'Não. O cádmio liga-se aos tecidos fúngicos e resiste ao calor; a prevenção depende de solos seguros, testes de fronteira e variação de fornecedores.'
        },
        {
          question: 'Qual o material mais seguro para conchas em molhos ácidos ferventes?',
          answer: 'Aço inoxidável 304 (18/8) em peça única ou madeira maciça sem acabamento químico, evitando deixar conchas de náilon apoiadas em panelas quentes.'
        }
      ]
    }
  },
  'blog.zh-cn.json': {
    'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide': {
      title: 'EFSA 2026 双酚类指南（e10368）：彻底堵住“无 BPA”替代漏洞',
      excerpt: '深度解读欧洲食品安全局 2026 年 10 月 16 日发布的 EFSA Journal 2026;24(10):e10368（DOI: 10.2903/j.efsa.2026.10368），该指南支撑欧盟法规 (EU) 2024/3190，规定即使迁移量低于 0.05 mg/kg 也必须提交免疫毒性、代谢、毒代动力学与生殖毒性数据，并覆盖尚未分类的 BPA 替代物。',
      intro: '多年来，“无 BPA（BPA-Free）”标签促使不少制造商将双酚 A（BPA）替换为结构极其相似的 BPS、BPF 或 BPAF。2026 年 10 月 16 日，欧洲食品安全局（EFSA）发布里程碑式技术指南 e10368，正式堵上欧洲食品接触材料领域“令人遗憾的替代（Regrettable Substitution）”漏洞。',
      sections: [
        {
          title: '1. 官方文献引用及与 (EU) 2024/3190 法规的衔接',
          type: 'regulation',
          boxText: 'EFSA Journal 2026;24(10):e10368 · 2026 年 10 月 16 日发布 · DOI: 10.2903/j.efsa.2026.10368。',
          content: '该指南全称为《双酚 A 以外双酚类及双酚衍生物安全性评估数据要求指南》，从技术执行层面直接支撑欧盟委员会法规 (EU) 2024/3190——后者已禁止在欧盟食品接触涂层、塑料、黏合剂和硅胶中使用 BPA，并严格限制其他有害双酚类物质。'
        },
        {
          title: '2. 终结 < 0.05 mg/kg 低迁移量简化审查捷径',
          type: 'data',
          boxText: '即使食品迁移量低于 0.05 mg/kg，如今也必须提交完整的多终点毒理学数据。',
          content: '以往欧盟食品接触材料申报中，当迁移量低于 0.05 mg/kg 食品时，毒理学试验要求会大幅放宽。然而双酚类物质在极低剂量下即可干扰内分泌、免疫与代谢系统，因此 EFSA 明确规定，即便处于 0.05 mg/kg 以下的痕量水平，仍需与遗传毒性一并提供毒代动力学、免疫毒性、发育/生殖毒性及代谢终点数据。'
        },
        {
          title: '3. 严防“令人遗憾的替代（Regrettable Substitution）”',
          type: 'warning',
          boxText: '不仅适用于 CLP 已分类有害双酚，也覆盖尚未正式分类的结构类似物。',
          content: '尤为关键的是，EFSA 明确指出上述从严数据要求同样适用于欧盟 CLP 法规 (EC) No 1272/2008 尚未正式分类的双酚类与衍生物。企业不能再因为某种 BPA 类似物暂无正式危害标签，就将其直接作为安全替代品投入生产。'
        },
        {
          title: '4. 内分泌、免疫与代谢终点意味着什么',
          type: 'science',
          boxText: '扩展生殖毒性 + 免疫毒性 + 代谢筛查，直面真实低剂量慢性暴露。',
          content: 'EFSA 先前对 BPA 的重评已指出纳克级摄入即可触发免疫系统变化（如 Th17 细胞增殖）。将这些评估终点扩展至 BPS、BPF、BPAF 及 BADGE 衍生物，可确保新型罐头内涂层、密封圈和透明硬塑料在接受真实长期暴露考量后才能上市。'
        },
        {
          title: '5. 为何单靠“无 BPA”标签已不足以证明安全',
          type: 'warning',
          boxText: '标称“无 BPA”的聚碳酸酯替代料或环氧内涂，仍可能含未评估双酚或低聚物。',
          content: '许多消费者误以为贴有“BPA-Free”就代表材质完全惰性。除非品牌明确声明采用无双酚聚酯/丙烯酸内涂层、3.3 型高硼硅玻璃或 304 不锈钢，否则在高温、洗碗机与酸性番茄酱环境下，替代双酚及非有意添加物（NIAS）的痕量迁移仍可能加速。'
        },
        {
          title: '6. 家庭厨房零双酚升级清单',
          type: 'action',
          boxText: '盛放高温、高脂、酸性及婴幼儿食品时，优先选用高硼硅玻璃、304 不锈钢与陶瓷。',
          content: '将酸性罐头食材与婴儿喂养容器更换为玻璃罐、合适场景下的带阻隔层纸盒、3.3 型高硼硅玻璃奶瓶以及 304（18/8）不锈钢收纳盒。切勿将任何标称“无 BPA”的硬质塑料容器装入热汤或番茄酱后放入微波炉加热。'
        }
      ],
      conclusion: 'EFSA e10368 显著抬高了防止双酚类遗憾替代的科学门槛，即便迁移量低于 0.05 mg/kg 亦无例外。对普通家庭而言，避开对塑料配方的猜测、直接选择玻璃、陶瓷与 304 不锈钢，无论厂商使用何种双酚衍生物都能立即获得可靠保护。',
      faqs: [
        {
          question: 'EFSA 双酚类指南 e10368 是何时发布的？',
          answer: '该指南于 2026 年 10 月 16 日发表在 EFSA Journal 2026;24(10):e10368（DOI: 10.2903/j.efsa.2026.10368），作为欧盟 (EU) 2024/3190 的配套科学要求。'
        },
        {
          question: '迁移量低于 0.05 mg/kg 的规定发生了什么变化？',
          answer: '原有简化豁免不再适用：即便低于 0.05 mg/kg，也必须提交遗传毒性之外的毒代动力学、免疫毒性、发育/生殖毒性与代谢终点数据。'
        },
        {
          question: '指南是否仅涵盖已被 CLP 分类的双酚类？',
          answer: '不是。尚未在欧盟 CLP 法规 (EC) No 1272/2008 中正式分类的双酚及其衍生物同样适用，以彻底阻断令人遗憾的替代。'
        },
        {
          question: '标着“无 BPA”的塑料容器就一定不含其他双酚吗？',
          answer: '不一定。该标签仅排除双酚 A，仍可能含 BPS、BPF、BPAF 等替代物；建议认准“无双酚（Bisphenol-Free）”说明或直接选择玻璃和 304 不锈钢。'
        },
        {
          question: '家庭减少双酚暴露最直接的办法是什么？',
          answer: '停止用塑料容器微波加热食物，并在盛放热汤、油脂、酸性酱料及冲泡婴儿配方奶时改用 3.3 型高硼硅玻璃、陶瓷或 304 不锈钢。'
        }
      ]
    },
    'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide': {
      title: '欧盟法规 2026/2695 详解：首个强制性 MOAH 限量将于 2027 年 1 月 1 日生效',
      excerpt: '完整拆解 2026 年 12 月 9 日发布的欧盟矿物油立法一揽子文件：委员会法规 (EU) 2026/2695（首个强制性 C10–C50 MOAH 限量 0.50–10.0 mg/kg）、实施法规 (EU) 2026/2696 采样规则、建议书 (EU) 2026/2698 的 MOSH/MOAH 监测机制及家庭包装替换建议。',
      intro: '2026 年 12 月 9 日，欧盟正式发布里程碑式的矿物油烃类（MOH）一揽子立法包，首次针对食品中的芳香烃矿物油（MOAH）确立具有法律约束力的最高限量，大部分条款将于 2027 年 1 月 1 日起强制执行。',
      sections: [
        {
          title: '1. 欧盟三部曲立法包（2026 年 12 月 9 日发布）',
          type: 'regulation',
          boxText: '法规 (EU) 2026/2695（MOAH 强制限量）· 法规 2026/2696（官方采样）· 建议书 2026/2698（监测）。',
          content: '委员会法规 (EU) 2026/2695 修订法规 (EU) 2023/915 附件 I（新增第 5.5 节），设定总 MOAH（C10–C50）强制限量；实施法规 (EU) 2026/2696 修订法规 (EC) No 333/2007，统一官方采样与分析性能要求；建议书 (EU) 2026/2698 则建立 2026–2029 年 MOSH/MOAH 监测及提示性调查阈值。'
        },
        {
          title: '2. 强制性 MOAH 限量区间（0.50–10.0 mg/kg）',
          type: 'data',
          boxText: '2027 年 1 月 1 日生效（2028–2030 分阶段收紧），覆盖油脂、谷物、乳制品、可可、香辛料与婴幼儿食品。',
          content: '最高限量依据食品品类与油脂含量大致分布在 0.50 mg/kg 至 10.0 mg/kg 之间，反映亲脂性矿物油组分更易向油脂、干谷物、可可及婴幼儿配方粉中富集。部分高风险类别还将在 2028 年至 2030 年迎来分阶段下调的更严门槛。'
        },
        {
          title: '3. 为何 MOAH 的风险高于 MOSH',
          type: 'science',
          boxText: 'EFSA 警示含 3 个及以上苯环的 MOAH 具有潜在遗传毒性与致癌性。',
          content: '矿物油烃类分为饱和烃（MOSH，可在人体组织中蓄积）与芳香烃（MOAH）。根据 EFSA 2023 年更新的风险评估结论，含有三个或以上芳香环的 MOAH 组分因存在潜在遗传毒性与致癌风险，仍是食品安全的首要控制对象，必须尽可能压低膳食暴露。'
        },
        {
          title: '4. MOAH 如何渗入家庭厨房与食品储藏柜',
          type: 'warning',
          boxText: '主要来源：再生纸板油墨、黄麻/剑麻袋、非食品级加工润滑油及烘干废气。',
          content: '由废旧报纸与印刷纸板制成的再生纸盒会持续挥发 C10–C24 矿物油蒸气，直接迁移进入干意面、大米、面粉、麦片与外卖披萨——即便隔着薄纸内袋也难以完全阻断。加工设备润滑油渗漏和农产品烘干废气同样是重要污染渠道。'
        },
        {
          title: '5. 法规 (EU) 2026/2696 与统一检测执法',
          type: 'regulation',
          boxText: '统一 LC-GC-FID / GC×GC 方法取代此前各国依据第 14 条的不一致执法。',
          content: '此前欧盟成员国只能参考不具强制力的 SCoPAFF 声明以及法规 (EC) No 178/2002 第 14 条。自 2027 年 1 月 1 日起，具有法律强制力的限量结合法规 2026/2696 的统一采样准则，将消除边境抽检与品牌召回中的模糊地带。'
        },
        {
          title: '6. 家庭减少 MOAH 暴露的实用替换方法',
          type: 'action',
          boxText: '干粮谷物分装入玻璃罐或 304 不锈钢 · 避免将滚烫油腻食物装入无阻隔再生纸盒。',
          content: '将散装大米、燕麦、意面和可可粉从印刷纸板盒转移到密封高硼硅玻璃罐或 304 不锈钢罐中。避免用无内衬再生纸盒保存热油外卖或直接烘烤食物，选购常备干货时优先留意采用原生木浆或带功能阻隔内袋的包装。'
        }
      ],
      conclusion: '法规 (EU) 2026/2695 将 MOAH 管控从建议性声明升级为 2027 年 1 月 1 日起生效的强制法律。在家庭日常中，把干货与热油剩菜从印刷再生纸盒转移至玻璃或不锈钢容器，是成本最低、见效最快的防护措施。',
      faqs: [
        {
          question: '欧盟强制性 MOAH 最高限量何时生效？',
          answer: '委员会法规 (EU) 2026/2695 中的大多数限量将于 2027 年 1 月 1 日起实施，部分高风险品类将在 2028 年和 2030 年分阶段进一步收紧。'
        },
        {
          question: '法规 (EU) 2026/2695 设定的限量范围是多少？',
          answer: '总 MOAH（C10–C50）强制最高限量通常在 0.50 mg/kg 至 10.0 mg/kg 之间，具体取决于食品基质与脂肪/油脂含量。'
        },
        {
          question: '法规 2026/2696 与建议书 2026/2698 分别起什么作用？',
          answer: '2026/2696 修订 (EC) No 333/2007，统一 MOSH/MOAH 官方采样与实验室方法标准；2026/2698 建立 2026–2029 年监测与提示性调查阈值。'
        },
        {
          question: '为什么 MOAH 比 MOSH 风险更高？',
          answer: 'EFSA 指出含有三个或以上芳香环的 MOAH 组分具有潜在遗传毒性和致癌性，因此亟需从食品链和包装中严格压低含量。'
        },
        {
          question: '普通家庭怎样减少来自包装的矿物油迁移？',
          answer: '把大米、面粉、麦片与可可粉从印刷再生纸盒倒进高硼硅玻璃罐或 304 不锈钢密封罐，并避免让滚烫油腻食物接触无阻隔层再生纸盒。'
        }
      ]
    },
    'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide': {
      title: '欧盟法规 (EU) 2026/2412 解读：4 种新获批食品接触塑料添加剂及婴儿配方奶禁令',
      excerpt: '权威解读 2026 年 10 月 28 日通过、11 月 18 日生效的委员会法规 (EU) 2026/2412（修订 (EU) No 10/2011 附件 I）：涵盖 FCM 1086 PEEK 碳纤维、FCM 1087 无涂层纳米碳酸钙、FCM 1088 PLA 酯类增塑剂、FCM 1090 聚酰胺单体 NMDA/MODA、注释 32/33 及婴儿配方奶禁用规定。',
      intro: '2026 年 10 月 29 日，欧盟公布委员会法规 (EU) 2026/2412（2026 年 10 月 28 日通过、11 月 18 日生效），正式更新塑料法规 (EU) No 10/2011 附件 I，新增四种获批食品接触塑料物质——其中两种被明确禁止用于婴儿配方奶接触场景。',
      sections: [
        {
          title: '1. 立法时间线及与 (EU) 2026/2376 的联动',
          type: 'regulation',
          boxText: '2026-10-28 通过 · 2026-10-29 发布 · 2026-11-18 生效（修订 Reg. 10/2011 附件 I）。',
          content: '法规 (EU) 2026/2412 依据 EFSA 安全评估意见更新欧盟原生塑料授权清单，并与委员会法规 (EU) 2026/2376 同期公布——后者收紧了法规 (EU) 2022/1616 框架下的再生塑料追溯及 P 类 / C 类符合性声明要求。'
        },
        {
          title: '2. FCM 1086 号：PEEK 中的短切碳纤维',
          type: 'data',
          boxText: 'PEEK 中上限 40% w/w · 碳含量 ≥ 95% w/w · 严禁纳米尺度（直径 > 100 nm）。',
          content: '由聚丙烯腈碳化制得的短切碳纤维获批作为填充与增强材料，最高添加量为 40%（质量比），且仅限用于聚醚醚酮（PEEK）聚合物。技术规格要求碳含量至少达到 95%，并禁止任一维度达到纳米尺度（直径须 > 100 nm）。'
        },
        {
          title: '3. FCM 1087 号：无涂层纳米沉淀碳酸钙',
          type: 'warning',
          boxText: '严禁接触婴儿配方奶 · 仅限无涂层纳米形态 · 注释 32（酸性食品总迁移超标风险）。',
          content: '无涂层纳米沉淀碳酸钙获准作为聚合物填料，但附带两项关键限制：（1）不得用于拟接触婴儿配方奶的材料；（2）注释 32 明确警示在接触酸性食品时存在超出总迁移限量（OML 10 mg/dm²）的风险。'
        },
        {
          title: '4. FCM 1088 号：PLA 酯类增塑剂（SML 0.05 mg/kg）',
          type: 'data',
          boxText: '无淀粉 PLA 中上限 15% w/w · SML 0.05 mg/kg · ≤ 40°C / 10 天（水、果蔬、食醋）· 注释 33。',
          content: '聚(2-羟基丙酸)正辛酯/正癸酯仅限用于不含淀粉及促迁移助剂的聚乳酸（PLA）制品，最大添加量 15% w/w。使用条件严格限定在 ≤ 40°C、最长 10 天，适用于水、新鲜或冷藏果蔬及食醋；注释 33 同时提醒在模拟液 B（3% 乙酸）以外场景下存在超出 SML 风险。'
        },
        {
          title: '5. FCM 1090 号：NMDA/MODA 聚酰胺共聚单体',
          type: 'warning',
          boxText: '严禁接触婴儿配方奶及母乳 · SML 合计 0.05 mg/kg · < 1,000 Da 低聚物 ≤ 5 mg/kg。',
          content: '1,9-壬二胺（NMDA）与 2-甲基-1,8-辛二胺（MODA）混合物获批与对苯二甲酸共聚用于聚酰胺。管控条款包括合计 SML 0.05 mg/kg、分子量低于 1,000 Da 的迁移低聚物上限 5 mg/kg，以及明确禁止用于接触婴儿配方奶与人类母乳。'
        },
        {
          title: '6. 家庭与婴幼儿喂养的实用启示',
          type: 'action',
          boxText: '冲泡婴儿配方奶、盛装热饮与酸性食物请优先选高硼硅玻璃或 304 不锈钢。',
          content: '上述法规主要面向工业 B2B 供应链，零售商品标签极少标注 FCM 编号。由于酸性食品会抬高填充塑料的总迁移风险，且监管层专门通过排除条款保护婴幼儿免受纳米粒子与低聚物影响，日常冲泡温热配方奶或存放酸性果泥时应选用 3.3 型高硼硅玻璃、铂金硫化硅胶奶嘴及 304 不锈钢容器。'
        }
      ],
      conclusion: '法规 (EU) 2026/2412 将 EFSA 评估通过的新型添加剂严格约束在特定聚合物、模拟液、温度与婴儿禁令边界之内。对家庭而言，惰性的高硼硅玻璃与 304 不锈钢始终是宝宝喂养与酸性热食最省心的选择。',
      faqs: [
        {
          question: '欧盟委员会法规 (EU) 2026/2412 何时生效？',
          answer: '该法规于 2026 年 10 月 28 日通过、10 月 29 日公布，并于 2026 年 11 月 18 日正式生效，修订 (EU) No 10/2011 附件 I。'
        },
        {
          question: 'EU 2026/2412 中哪些物质禁止接触婴儿配方奶？',
          answer: 'FCM 1087 号（无涂层纳米沉淀碳酸钙）禁止接触婴儿配方奶；FCM 1090 号（NMDA/MODA 聚酰胺共聚单体）同时禁止接触婴儿配方奶和母乳。'
        },
        {
          question: 'FCM 1087 号的注释 32 是什么意思？',
          answer: '它警示无涂层纳米沉淀碳酸钙在接触酸性食品时，可能导致塑料制品的总迁移量超过 10 mg/dm² 上限（OML）。'
        },
        {
          question: '含 FCM 1088 号的 PLA 包装能用来装热汤或微波加热吗？',
          answer: '不能。其授权条件严格限定在 ≤ 40°C、最长 10 天内接触水、新鲜/冷藏果蔬及食醋。'
        },
        {
          question: '冲泡温热婴儿配方奶最安全的容器材质是什么？',
          answer: '3.3 型高硼硅玻璃或 304（18/8）不锈钢奶瓶与量杯，避免将塑料容器暴露在反复加热环境中。'
        }
      ]
    },
    'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide': {
      title: '欧盟 RASFF 通报 #2026.8150 与 #2026.10341：汤勺 PAA 迁移与鲜松露镉超标核查',
      excerpt: '核查 2026 年秋季两起截然不同的欧盟 RASFF 官方通报：#2026.8150 预警通报（2026-09-15，马耳他）涉及经意大利流转的尼龙汤勺迁移初级芳香胺（PAA）；#2026.10341 边境拒绝（2026-11-20，克罗地亚）拦截镉超标的中国产鲜松露。',
      intro: '2026 年秋季欧盟食品和饲料快速预警系统（RASFF）记录的两起官方通报展示了两类完全不同的食品安全风险，切勿混为一谈：一是高温尼龙厨具中初级芳香胺（PAA）的化学迁移，二是食用菌类在土壤中对重金属镉的生物富集。',
      sections: [
        {
          title: '1. 准确事实：欧盟 RASFF 预警 #2026.8150（厨房汤勺）',
          type: 'regulation',
          boxText: '编号：2026.8150 · 2026 年 9 月 15 日 · 通报国：马耳他 · 原产：中国（经意大利）· 类型：预警通报。',
          content: '2026 年 9 月 15 日，马耳他发布 RASFF #2026.8150 预警通报，检出经意大利流转的中国产厨房汤勺迁移出初级芳香胺（PAA）。预警通报（Alert）意味着涉事产品已进入欧盟市场，需要各成员国迅速开展流向追踪与下架核查。'
        },
        {
          title: '2. 为何 PAA 会触发欧盟预警通报',
          type: 'science',
          boxText: '法规 (EU) 2020/1245：受限 PAA 检出限 0.002 mg/kg（不得检出），其他未列名 PAA 总和 ≤ 0.01 mg/kg。',
          content: '初级芳香胺属于疑似基因毒性致癌物，常与聚酰胺/尼龙固化不完全、深色偶氮染料以及回收废料有关。滚烫热汤、酸性番茄酱与油脂会显著加速 PAA 迁移——尤其当汤勺长时间斜靠在滚烫锅沿时。'
        },
        {
          title: '3. 欧盟边境强制执法：法规 (EU) No 284/2011',
          type: 'regulation',
          boxText: '输欧中国/香港产尼龙与密胺厨具须随附强制实验室报告与批次声明。',
          content: '鉴于低质聚酰胺与密胺餐厨具反复出现 PAA 及甲醛超标问题，欧盟委员会法规 (EU) No 284/2011 强制要求提供书面符合性声明、特定迁移试验报告，并在欧盟口岸实施靶向查验。'
        },
        {
          title: '4. 准确事实：欧盟 RASFF 边境拒绝 #2026.10341（鲜松露镉超标）',
          type: 'data',
          boxText: '编号：2026.10341 · 2026 年 11 月 20 日 · 通报国：克罗地亚 · 原产：中国 · 类型：边境拒绝。',
          content: '2026 年 11 月 20 日，克罗地亚对一批原产中国的新鲜松露发出边境控制拒绝通知，原因是检出过量镉。与 #2026.8150 不同，边境拒绝会在入境口岸直接扣留问题批次，阻止其进入欧盟零售流通领域。'
        },
        {
          title: '5. 镉如何进入菌类以及家庭如何降低风险',
          type: 'science',
          boxText: '菌类易从土壤富集镉 · 多元化选购品种并核查产地与进口溯源信息。',
          content: '野生及人工栽培菌类（蘑菇、松露）都可能从富含矿物质或受工业影响的土壤中生物富集镉。由于镉会在肾脏与骨骼中长期蓄积，且清洗与烹煮都无法将其去除，消费者应多样化食用不同菌种、选择符合欧盟/FDA 限量要求的可溯源渠道，避免来历不明的散装进口货。'
        },
        {
          title: '6. 零 PAA 厨具替换方案与召回核查习惯',
          type: 'action',
          boxText: '将热汤勺升级为 304（18/8）不锈钢、原木整料或认证铂金硫化硅胶。',
          content: '及时淘汰出现划痕、发软或散发异味的黑色尼龙汤勺与锅铲。面对沸腾高汤与酸性炖菜，一体成型 304 不锈钢及未上漆整木可彻底消除聚合物胺类迁移；仅在需要保护不粘涂层时使用经过验证的铂金硫化硅胶工具。'
        }
      ],
      conclusion: '欧盟 RASFF #2026.8150 再次印证将黑色尼龙汤勺换成 304 不锈钢或整木的必要性，而 #2026.10341 则凸显口岸抽检与溯源采购对于易富集重金属的高端菌类食材何等关键。',
      faqs: [
        {
          question: '欧盟 RASFF 通报 #2026.8150 具体指什么？',
          answer: '那是马耳他于 2026 年 9 月 15 日发布的预警通报，指出经意大利流转的中国产厨房汤勺发生初级芳香胺（PAA）迁移。'
        },
        {
          question: '#2026.8150 与 #2026.10341 有何区别？',
          answer: '#2026.8150 是针对厨房用具（PAA）的市场预警通报，需成员国跟进核查；#2026.10341 则是克罗地亚于 2026 年 11 月 20 日发出的边境拒绝，在进入零售市场前即拦截镉超标鲜松露。'
        },
        {
          question: '法规 (EU) 2020/1245 规定的 PAA 检出限是多少？',
          answer: 'REACH 附件 XVII 第 43 条附录 8 所列受限 PAA 为 0.002 mg/kg LOD（不得检出），其他未列名 PAA 总和不得超过 0.01 mg/kg。'
        },
        {
          question: '清洗或加热烹调能去除松露和蘑菇里的镉吗？',
          answer: '不能。镉会结合在菌体组织内部且耐高温，防控只能依赖安全土壤、口岸检测以及多元化来源。'
        },
        {
          question: '煮沸酸性酱汁时最安全的汤勺材质是什么？',
          answer: '一体成型 304（18/8）不锈钢或未涂漆实木，避免将尼龙汤勺久留在高温锅内或斜靠在滚烫锅沿。'
        }
      ]
    }
  },
  'blog.ja.json': {
    'efsa-2026-bisphenols-guidance-e10368-regrettable-substitution-guide': {
      title: 'EFSA 2026 ビスフェノール指針（e10368）：「BPAフリー」代替の抜け穴を封鎖',
      excerpt: '2026年10月16日公表のEFSA Journal 2026;24(10):e10368（DOI: 10.2903/j.efsa.2026.10368）を解説。EU規則 (EU) 2024/3190 を技術面で支え、移行量 0.05 mg/kg 未満であっても免疫毒性・代謝・薬物動態・生殖毒性データを要求し、未分類のBPA代替物質まで対象に広げます。',
      intro: '「BPAフリー」表示が広がる一方で、多くのメーカーがビスフェノールA（BPA）をBPS・BPF・BPAFといった構造の酷似した類縁体へ切り替える動きが続いてきました。2026年10月16日、欧州食品安全機関（EFSA）は指針 e10368 を公表し、EU食品接触材料における「残念な代替（Regrettable Substitution）」の抜け穴を実質的に塞ぎました。',
      sections: [
        {
          title: '1. 公式書誌情報と EU 規則 (EU) 2024/3190 との連携',
          type: 'regulation',
          boxText: 'EFSA Journal 2026;24(10):e10368 · 2026年10月16日公表 · DOI: 10.2903/j.efsa.2026.10368。',
          content: '「ビスフェノールA（BPA）以外のビスフェノール類および誘導体の安全性評価データ要件ガイダンス」と題されたEFSA e10368は、EUの食品接触コーティング・プラスチック・接着剤・シリコーンにおけるBPA使用を禁止し、その他の有害ビスフェノールを規制する委員会規則 (EU) 2024/3190 を実務面から裏づけるものです。'
        },
        {
          title: '2. 0.05 mg/kg 未満の「低移行ショートカット」を廃止',
          type: 'data',
          boxText: '食品への移行量が 0.05 mg/kg 未満でも、多項目の完全毒性評価が義務化。',
          content: '従来のEU食品接触材料審査では、移行量が食品 0.05 mg/kg を下回ると毒性試験要件が大幅に軽減されていました。しかしビスフェノール類は極めて低用量で内分泌・免疫・代謝系へ影響するため、EFSAは 0.05 mg/kg 未満の微量領域であっても遺伝毒性に加えて薬物動態、免疫毒性、発生・生殖毒性、代謝データの提出を求めています。'
        },
        {
          title: '3. 「残念な代替（Regrettable Substitution）」の防止',
          type: 'warning',
          boxText: 'CLP分類済みの有害ビスフェノールに加え、未分類の構造類縁体も対象。',
          content: '重要な点として、EFSAはこの厳格なデータ要件がCLP規則 (EC) No 1272/2008 でまだ正式分類されていないビスフェノール類および誘導体にも及ぶと明記しました。危険性ラベルが未設定という理由だけで、検証不十分な類似化合物へBPAをすり替えることはできなくなります。'
        },
        {
          title: '4. 内分泌・免疫・代謝エンドポイントの意味',
          type: 'science',
          boxText: '拡張生殖毒性＋免疫毒性＋代謝スクリーニングで現実の慢性低用量ばく露を評価。',
          content: 'EFSAが以前実施したBPA再評価では、ナノグラム規模の摂取量での免疫系への影響（Th17細胞増殖）が注目されました。これらの評価項目をBPS・BPF・BPAFやBADGE誘導体にも広げることで、代替缶ライナー、パッキン、透明硬質プラスチックの長期ばく露リスクを厳密に精査できます。'
        },
        {
          title: '5. 「BPAフリー」表記だけでは安全と言い切れない理由',
          type: 'warning',
          boxText: 'BPAフリー代替樹脂やエポキシライナーに未評価のビスフェノールやオリゴマーが残る場合も。',
          content: '「BPAフリー」と書いてあれば完全に不活性だと考えがちですが、メーカーがビスフェノールフリーのポリエステル・アクリルライナー、3.3型ホウケイ酸ガラス、304ステンレス鋼を明示していない限り、加熱・食洗機・酸性トマトソースによって代替ビスフェノールや非意図的添加物質（NIAS）の移行が加速する可能性があります。'
        },
        {
          title: '6. 家庭キッチンで進めるゼロ・ビスフェノール対策',
          type: 'action',
          boxText: '高温・高脂肪・酸性食品・乳児用にはホウケイ酸ガラス・304ステンレス・陶器を優先。',
          content: '酸性の缶詰食材や哺乳瓶はガラス瓶、用途に応じたバリア紙パック、3.3型ホウケイ酸ガラス製ボトル、304（18/8）ステンレス容器へ切り替えましょう。「BPAフリー」表記の硬質プラスチック容器にスープやトマトソースを入れて電子レンジ加熱する使い方は避けてください。'
        }
      ],
      conclusion: 'EFSA e10368 は移行量 0.05 mg/kg 未満であっても残念なビスフェノール代替を許さない高い科学基準を打ち立てました。家庭のキッチンでは、樹脂配合の推測をせずガラス・陶器・304ステンレスを選ぶことが、工場でどの類縁体が使われているかに関わらず確実な防御策になります。',
      faqs: [
        {
          question: 'EFSAのビスフェノール指針 e10368 はいつ公表されましたか？',
          answer: '2026年10月16日に EFSA Journal 2026;24(10):e10368（DOI: 10.2903/j.efsa.2026.10368）として公表され、EU規則 (EU) 2024/3190 を支えています。'
        },
        {
          question: '移行量 0.05 mg/kg 未満の基準はどう変わりましたか？',
          answer: '試験軽減のショートカットが廃止され、遺伝毒性に加えて薬物動態、免疫毒性、発生・生殖毒性、代謝エンドポイントのデータ提出が求められます。'
        },
        {
          question: 'CLP規則で既に分類済みの物質だけが対象ですか？',
          answer: 'いいえ。残念な代替を防ぐため、CLP規則 (EC) No 1272/2008 で未分類のビスフェノール類や誘導体にも同じ要件が適用されます。'
        },
        {
          question: '「BPAフリー」製品ならすべてのビスフェノールが含まれませんか？',
          answer: '必ずしもそうではありません。BPS・BPF・BPAFなどの類縁体が使われている可能性があるため、「ビスフェノールフリー」表記やガラス・304ステンレスを確認しましょう。'
        },
        {
          question: '家庭で最も手早くばく露を減らす方法は？',
          answer: 'プラスチック容器の電子レンジ加熱をやめ、温かい飲み物・酸性料理・乳児用ミルクには3.3型ホウケイ酸ガラス、陶器、304ステンレスを使うことです。'
        }
      ]
    },
    'eu-regulation-2026-2695-moah-food-packaging-limits-2027-guide': {
      title: 'EU規則 2026/2695 解説：初の法的拘束力ある MOAH 上限が 2027年1月1日適用',
      excerpt: '2026年12月9日公表のEU鉱物油パッケージを総整理：委員会規則 (EU) 2026/2695（初の法的拘束力ある C10–C50 MOAH 上限 0.50〜10.0 mg/kg）、実施規則 (EU) 2026/2696 のサンプリング規定、勧告 (EU) 2026/2698 による MOSH/MOAH モニタリング、家庭の容器対策。',
      intro: '2026年12月9日、欧州連合（EU）は鉱物油炭化水素に関する画期的な3部構成の立法パッケージを公表し、食品中の芳香族鉱物油炭化水素（MOAH）に対する史上初の法的拘束力ある上限値を導入しました。大半の基準は2027年1月1日から適用されます。',
      sections: [
        {
          title: '1. EU 3部構成の立法パッケージ（2026年12月9日公表）',
          type: 'regulation',
          boxText: '規則 (EU) 2026/2695（MOAH上限）· 規則 2026/2696（サンプリング）· 勧告 2026/2698（監視）。',
          content: '委員会規則 (EU) 2026/2695 は規則 (EU) 2023/915 附属書I（新設5.5節）を改正し、総MOAH（C10–C50）の法的上限を設定しました。実施規則 (EU) 2026/2696 は規則 (EC) No 333/2007 を改正して公的サンプリングと分析性能基準を統一し、勧告 (EU) 2026/2698 は2026〜2029年のMOSH/MOAH監視と調査目安値を定めています。'
        },
        {
          title: '2. 法的拘束力ある MOAH 上限（0.50〜10.0 mg/kg）',
          type: 'data',
          boxText: '2027年1月1日適用（2028〜2030年に段階強化）。油脂・穀類・乳製品・ココア・香辛料・乳児食品など。',
          content: '最大基準値は食品カテゴリーおよび脂質含有量に応じ概ね 0.50 mg/kg〜10.0 mg/kg に設定されており、親油性の鉱物油画分が油脂・乾燥穀類・ココア・乳児用調製粉乳へ移行しやすい性質を反映しています。高リスクの一部カテゴリーには2028〜2030年にかけて段階的な引き下げが適用されます。'
        },
        {
          title: '3. MOSH より MOAH が重視される理由',
          type: 'science',
          boxText: 'EFSAは芳香環 3 個以上を含む MOAH に遺伝毒性・発がん性の懸念があると警告。',
          content: '鉱物油炭化水素は組織に蓄積し得る飽和炭化水素（MOSH）と芳香族炭化水素（MOAH）に分かれます。EFSAの2023年更新リスク評価によれば、3環以上の芳香環を含むMOAH画分は潜在的な遺伝毒性および発がん性の懸念があるため最優先事項であり、食事由来ばく露の低減が急務とされています。'
        },
        {
          title: '4. 家庭のパントリー食品へ MOAH が入る経路',
          type: 'warning',
          boxText: '主な経路：古紙再生板紙インキ、ジュート／サイザル袋、非食品グレード潤滑油、乾燥排気。',
          content: '新聞古紙や印刷済み再生段ボール箱は揮発性の C10–C24 鉱物油蒸気を放出し、薄い紙の内袋を通り抜けて乾燥パスタ・米・小麦粉・シリアル・テイクアウトピザへ直接移行することがあります。加工機械の潤滑油や収穫後の乾燥排気ガスも汚染源です。'
        },
        {
          title: '5. 規則 (EU) 2026/2696 と統一的な分析・取締り',
          type: 'regulation',
          boxText: '統一 LC-GC-FID / GC×GC 分析により、第14条に基づく国別解釈のばらつきを解消。',
          content: '従来、加盟国は法的拘束力のないSCoPAFF声明と規則 (EC) No 178/2002 第14条に依拠してきました。2027年1月1日からは法的基準値と規則 2026/2696 のサンプリング規定が組み合わさり、国境検査やリコール判断の曖昧さが解消されます。'
        },
        {
          title: '6. 家庭でできる MOAH ばく露低減の入れ替え策',
          type: 'action',
          boxText: '穀類やシリアルはガラス・304ステンレスへ移し替える · 熱い油物は無処理再生紙箱に入れない。',
          content: '大容量の米・オートミール・パスタ・ココアは印刷紙箱から密閉型のホウケイ酸ガラス瓶や304ステンレスキャニスターへ移しましょう。熱く油っぽい惣菜やピザを無裏打ちの再生板紙箱のまま保存・加熱せず、購入時はバージンパルプや機能性バリア内袋のパッケージを選ぶと安心です。'
        }
      ],
      conclusion: '規則 (EU) 2026/2695 により、MOAH規制は2027年1月1日から法的義務へと転換します。家庭では乾物や熱い油分の多い残り物を印刷再生紙箱からガラスやステンレス容器へ移すだけで、最も避けやすいばく露経路を確実に断てます。',
      faqs: [
        {
          question: 'EUのMOAH法的上限はいつから適用されますか？',
          answer: '委員会規則 (EU) 2026/2695 の大半の基準値は2027年1月1日に適用開始となり、特定カテゴリーでは2028年・2030年にかけて段階的に厳格化されます。'
        },
        {
          question: '規則 (EU) 2026/2695 の上限値レンジは？',
          answer: '総MOAH（C10–C50）の上限値は、食品マトリクスや油脂含有量に応じて概ね 0.50 mg/kg〜10.0 mg/kg の範囲です。'
        },
        {
          question: '規則 2026/2696 と勧告 2026/2698 の役割は？',
          answer: '2026/2696 は規則 333/2007 を改正して公的MOSH/MOAHサンプリングと分析基準を統一し、2026/2698 は2026〜2029年の監視プログラムと調査目安値を定めます。'
        },
        {
          question: 'なぜ MOAH は MOSH より高リスクなのですか？',
          answer: 'EFSAが3環以上の芳香環を含むMOAHを潜在的な遺伝毒性・発がん性物質として警戒しているためです。'
        },
        {
          question: '家庭で包装由来の鉱物油移行を減らす方法は？',
          answer: '米・麦・パスタ・ココアを印刷再生紙箱からガラスまたは304ステンレス容器へ移し替え、熱い油分の多い食品を無バリア再生紙箱に入れないことです。'
        }
      ]
    },
    'eu-regulation-2026-2412-food-contact-plastics-infant-formula-guide': {
      title: 'EU規則 (EU) 2026/2412 解説：新規食品接触プラスチック4物質と乳児用ミルク禁止規定',
      excerpt: '規則 (EU) No 10/2011 附属書Iを改正する委員会規則 (EU) 2026/2412（2026年10月28日採択、11月18日発効）を公式整理。FCM 1086 PEEK中炭素繊維、FCM 1087 未被覆ナノ炭酸カルシウム、FCM 1088 PLAエステル、FCM 1090 NMDA/MODAポリアミド共重合単量体、注32/33、乳児用ミルク除外を解説。',
      intro: '2026年10月29日、EUは委員会規則 (EU) 2026/2412（10月28日採択、11月18日発効）を公布し、規則 (EU) No 10/2011 附属書Iを更新して新たに4種類の食品接触プラスチック物質を認可しました。そのうち2物質は乳児用調製粉乳への接触が明確に禁止されています。',
      sections: [
        {
          title: '1. 法改正の経緯と規則 (EU) 2026/2376 との連携',
          type: 'regulation',
          boxText: '2026年10月28日採択 · 10月29日公布 · 11月18日発効（規則 10/2011 附属書I改正）。',
          content: '規則 (EU) 2026/2412 はEFSAの安全性評価意見に基づきバージンプラスチック認可リストを更新するものです。同じタイミングで、規則 (EU) 2022/1616 下の再生プラスチック追跡性とType P / Type C適合宣言を厳格化した委員会規則 (EU) 2026/2376 も公表されました。'
        },
        {
          title: '2. FCM No. 1086：PEEK用チョップド炭素繊維',
          type: 'data',
          boxText: 'PEEK中最大 40% w/w · 炭素含有率 95% w/w以上 · 非ナノスケール（径 > 100 nm）。',
          content: 'ポリアクリロニトリル炭化由来のチョップド炭素繊維は、ポリエーテルエーテルケトン（PEEK）樹脂専用で充填・補強材として最大40% w/wまで認可されました。炭素含有率95%以上が求められ、いずれの次元もナノスケール（直径100 nm以下）であってはなりません。'
        },
        {
          title: '3. FCM No. 1087：未被覆ナノ沈降炭酸カルシウム',
          type: 'warning',
          boxText: '乳児用ミルク接触禁止 · 未被覆ナノ形態限定 · 注32（酸性食品でOML超過リスク）。',
          content: '未被覆のナノ沈降炭酸カルシウムはポリマー充填剤として認められますが、2つの厳格な制約があります。（1）乳児用調製粉乳との接触用途には使用禁止、（2）注32により酸性食品との接触時に総移行量上限（OML 10 mg/dm²）を超える恐れがあると警告されています。'
        },
        {
          title: '4. FCM No. 1088：PLAエステル系可塑剤（SML 0.05 mg/kg）',
          type: 'data',
          boxText: 'デンプン非含有PLA中最大 15% w/w · SML 0.05 mg/kg · ≤40°C / 10日間（水・青果・食酢）· 注33。',
          content: 'ポリ(2-ヒドロキシプロパン酸) n-オクチル／n-デシルエステルは、デンプンや移行促進添加剤を含まないポリ乳酸（PLA）製品に限り最大15% w/wまで認可されます。接触条件は水・生鮮／冷蔵青果・食酢に対し40°C以下・最大10日間と厳しく、注33で擬似溶媒B（3%酢酸）以外でのSML超過可能性に注意が促されています。'
        },
        {
          title: '5. FCM No. 1090：NMDA/MODA ポリアミド共重合単量体',
          type: 'warning',
          boxText: '乳児用ミルク・母乳への接触禁止 · SML合計 0.05 mg/kg · 1,000 Da未満オリゴマー ≤ 5 mg/kg。',
          content: '1,9-ノナンジアミン（NMDA）と2-メチル-1,8-オクタンジアミン（MODA）の混合物がテレフタル酸とのポリアミド共重合単量体として認可されました。合計SML 0.05 mg/kg、分子量1,000 Da未満の移行オリゴマー5 mg/kg以下に加え、乳児用調製粉乳および母乳への接触が明文で禁止されています。'
        },
        {
          title: '6. 家庭とベビー授乳での実践ポイント',
          type: 'action',
          boxText: '粉ミルク・温かい飲み物・酸性食品にはホウケイ酸ガラスまたは304ステンレスを選択。',
          content: 'これらの規制はB2B産業サプライチェーンを対象としており、店頭表示にFCM番号が記載されることは稀です。酸性食品で充填ポリマーの総移行リスクが高まり、ナノ形態・オリゴマーの除外規定も乳児保護を主眼としているため、温めた粉ミルクや酸性離乳食は3.3型ホウケイ酸ガラス・医療グレードプラチナシリコーン乳首・304ステンレス容器を使いましょう。'
        }
      ],
      conclusion: '規則 (EU) 2026/2412 はEFSA評価済みの添加剤であっても樹脂種・擬似溶媒・温度・乳児除外で厳密に枠組みを決めています。家庭では不活性なホウケイ酸ガラスと304ステンレスを選ぶのが、授乳や温かい酸性料理における最も安心な方法です。',
      faqs: [
        {
          question: '委員会規則 (EU) 2026/2412 はいつ発効しましたか？',
          answer: '2026年10月28日に採択、10月29日に公布され、2026年11月18日に発効して規則 (EU) No 10/2011 附属書Iを改正しました。'
        },
        {
          question: 'EU 2026/2412 で乳児用ミルク接触が禁止された物質は？',
          answer: 'FCM No. 1087（未被覆ナノ沈降炭酸カルシウム）は乳児用ミルク禁止、FCM No. 1090（NMDA/MODAポリアミド共重合単量体）は乳児用ミルクと母乳の両方で禁止です。'
        },
        {
          question: 'FCM No. 1087 の「注32」とは何ですか？',
          answer: '未被覆ナノ沈降炭酸カルシウムが酸性食品に接触すると、プラスチック製品の総移行量上限（OML 10 mg/dm²）を超える可能性があるとする警告です。'
        },
        {
          question: 'FCM No. 1088 を含む PLA 容器は熱いスープや電子レンジに使えますか？',
          answer: 'いいえ。認可条件は40°C以下・最大10日間で、水・生鮮／冷蔵青果・食酢に限定されています。'
        },
        {
          question: '温かい粉ミルク調乳に最も安全な容器素材は？',
          answer: '3.3型ホウケイ酸ガラスまたは304（18/8）ステンレスの哺乳瓶・ピッチャーです。加熱されるプラスチックの摩耗を避けられます。'
        }
      ]
    },
    'eu-rasff-2026-8150-kitchen-ladle-paa-2026-10341-cadmium-guide': {
      title: 'EU RASFF 通報 #2026.8150 と #2026.10341：お玉の PAA 移行と生トリュフのカドミウム',
      excerpt: '2026年秋に公表された2件の異なるEU RASFF通報を検証：イタリア経由の中国製キッチンお玉から第一級芳香族アミン（PAA）移行を警告した #2026.8150（2026年9月15日・マルタ）、および中国産生トリュフの過剰カドミウムを水際で阻止した国境拒否 #2026.10341（2026年11月20日・クロアチア）。',
      intro: '2026年秋に欧州迅速警報システム（RASFF）へ登録された2件の公式通報は、混同してはならないまったく別の2つのリスクを示しています。一つは高温ナイロン調理器具からの第一級芳香族アミン（PAA）の化学移行、もう一つは食用きのこ類が土壌から取り込むカドミウムの生物濃縮です。',
      sections: [
        {
          title: '1. 正確な事実：EU RASFF 警告通報 #2026.8150（キッチンお玉）',
          type: 'regulation',
          boxText: '参照：2026.8150 · 2026年9月15日 · 通報国：マルタ · 原産：中国（イタリア経由）· 種別：Alert。',
          content: '2026年9月15日、マルタは中国で製造されイタリア経由で流通したキッチン用お玉から第一級芳香族アミン（PAA）の移行を検出し、RASFF #2026.8150 を発出しました。Alert（警告通報）は製品がEU市場に到達したことを意味し、加盟国間での迅速な追跡と回収確認が必要になります。'
        },
        {
          title: '2. PAA が EU 警告通報の対象となる理由',
          type: 'science',
          boxText: '規則 (EU) 2020/1245：規制PAAはLOD 0.002 mg/kgで不検出（その他PAA合計 ≤ 0.01 mg/kg）。',
          content: '第一級芳香族アミンは遺伝毒性発がん物質の疑いがあり、ポリアミド／ナイロンの硬化不足、濃色アゾ染料、再生スクラップ原料などと関連しています。沸騰スープ、酸性のトマトソース、油は移行を加速させ、とりわけ熱い鍋の縁にお玉を立てかけたままにするとリスクが高まります。'
        },
        {
          title: '3. EU 国境検査の根拠：規則 (EU) No 284/2011',
          type: 'regulation',
          boxText: '中国・香港製ナイロン／メラミン調理器具に試験成績書とロット宣言書の添付を義務化。',
          content: '低品質なポリアミド・メラミン食器におけるPAAおよびホルムアルデヒド違反が繰り返されてきたため、委員会規則 (EU) No 284/2011 は適合宣言書、特定移行試験証明書、ならびにEU国境での重点検査を義務づけています。'
        },
        {
          title: '4. 正確な事実：EU RASFF 国境拒否 #2026.10341（生トリュフのカドミウム）',
          type: 'data',
          boxText: '参照：2026.10341 · 2026年11月20日 · 通報国：クロアチア · 原産：中国 · 種別：国境拒否。',
          content: '2026年11月20日、クロアチアは中国原産の生トリュフから過剰なカドミウムを検出し、国境管理での輸入拒否を発出しました。#2026.8150 とは異なり、国境拒否は問題貨物を水際で留め置き、EU小売市場への流入そのものを阻止します。'
        },
        {
          title: '5. カドミウムが菌類に入る仕組みと家庭でのリスク低減',
          type: 'science',
          boxText: '菌類は土壌のカドミウムを生物濃縮 · 種類を分散し産地・輸入履歴を確認。',
          content: '野生・栽培を問わずきのこ類やトリュフは、鉱物の多い土壌や工業影響を受けた土壌からカドミウムを蓄積することがあります。カドミウムは腎臓や骨に蓄積しやすく、水洗いや加熱調理では除去できないため、複数の菌種をバランスよく選び、EU/FDA基準を満たす追跡可能な仕入先を利用し、出所不明のバルク輸入品を避けることが重要です。'
        },
        {
          title: '6. ゼロ PAA 調理器具への切り替えとリコール確認習慣',
          type: 'action',
          boxText: '熱いスープ用お玉は304（18/8）ステンレス・無垢材・プラチナキュアシリコーンへ。',
          content: '傷・軟化・異臭のある黒いナイロン製お玉やターナーは手放しましょう。煮立つスープや酸性煮込みには、一体成型の304ステンレス鋼と無塗装の無垢材がポリマーアミン移行を完全にゼロにします。ノンスティック鍋を傷つけたくない場合にのみ、認証済みのプラチナキュアシリコーンを使いましょう。'
        }
      ],
      conclusion: 'EU RASFF #2026.8150 は黒いナイロンお玉を304ステンレスや無垢材へ切り替える意義を改めて示しており、#2026.10341 は重金属を蓄積しやすい高級菌類における国境検査とトレーサビリティの重要性を浮き彫りにしています。',
      faqs: [
        {
          question: 'EU RASFF 通報 #2026.8150 とは何ですか？',
          answer: '2026年9月15日にマルタが発出した警告通報で、中国で製造されイタリア経由で輸入されたキッチンお玉からの第一級芳香族アミン（PAA）移行を報告したものです。'
        },
        {
          question: '#2026.8150 と #2026.10341 の違いは？',
          answer: '#2026.8150 は調理器具（PAA）に関する市場警告通報（追跡確認が必要）であるのに対し、#2026.10341 は2026年11月20日にクロアチアがカドミウム超過の生トリュフを流通前に水際で止めた国境拒否です。'
        },
        {
          question: '規則 (EU) 2020/1245 における PAA の検出限界は？',
          answer: 'REACH附属書XVII項目43付録8の規制PAAは 0.002 mg/kg LOD（不検出）、その他未収載PAAは合計 0.01 mg/kg 以下です。'
        },
        {
          question: '水洗いや加熱でトリュフ・きのこのカドミウムは落ちますか？',
          answer: '落ちません。カドミウムは菌類組織内に結合し熱に安定なため、安全な土壌管理、国境検査、仕入先の多様化が予防の鍵になります。'
        },
        {
          question: '沸騰する酸性ソースに最も安全なお玉の素材は？',
          answer: '一体成型の304（18/8）ステンレス鋼または無塗装の無垢材です。ナイロン製お玉を熱い鍋の中に入れたまま放置しないでください。'
        }
      ]
    }
  }
};

for (const [fileName, slugMap] of Object.entries(UPDATES)) {
  const filePath = path.join(DATA_DIR, fileName);
  const raw = fs.readFileSync(filePath, 'utf8');
  const useCrlf = raw.includes('\r\n');
  const arr = JSON.parse(raw);
  let updated = 0;
  for (const [slug, patch] of Object.entries(slugMap)) {
    const idx = arr.findIndex((item) => item.slug === slug);
    if (idx === -1) {
      throw new Error(`Missing slug ${slug} in ${fileName}`);
    }
    const existing = arr[idx];
    arr[idx] = {
      ...existing,
      title: patch.title,
      excerpt: patch.excerpt,
      intro: patch.intro,
      sections: patch.sections,
      conclusion: patch.conclusion,
      faqs: patch.faqs
    };
    updated++;
  }
  const out = JSON.stringify(arr, null, 2) + '\n';
  fs.writeFileSync(filePath, useCrlf ? out.replace(/\n/g, '\r\n') : out, 'utf8');
  console.log(`Updated ${updated} guides in ${fileName} (CRLF=${useCrlf})`);
}
