// Wave 107: 5 High-Intent Material & Appliance Comparisons (278 -> 283 / Portuguese - pt)
const newComparisonsPt = [
  {
    slug: "electric-steam-table-vs-sterno-chafing-dish-hot-holding",
    category: "appliance-safety",
    item1: "Mesa Térmica Elétrica a Banho-Maria Úmido (80 °C Regulados)",
    item2: "Réchaud com Gel Combustível Sterno (ou Controle TPHC de 4 Horas)",
    winner: "item1",
    verdict: "Uma mesa térmica elétrica em banho-maria úmido com termostato a 80 °C (176 °F) sob cubas rasas de aço inox (6,5–10 cm) tampadas é muito mais segura para manter alimentos quentes do que um réchaud aberto com gel combustível Sterno. O Código Alimentar da FDA 2022 § 3-501.16 exige manter alimentos quentes TCS a ≥57,2 °C (135 °F), enquanto o USDA FSIS recomenda ≥60 °C (140 °F) em buffets. Como a evaporação rouba 2.260 kJ/kg de calor latente, réchauds abertos ou cubas fundas de 15 cm desenvolvem estratificação térmica de 15 °C–22 °C na superfície superior mesmo quando o fundo ferve. Entre 43 °C e 47 °C (109 °F–117 °F), esporos de Clostridium perfringens duplicam-se a cada 7,5–10 minutos, e Bacillus cereus produz toxina emética cereulida — que segundo Agata et al. (2002) sobrevive a 121 °C por mais de 90 minutos mesmo após reaquecimento. Latas abertas de gel perdem calor em correntes de ar e apagam de repente; abaixo de 57,2 °C sem controle contínuo, a regra FDA § 3-501.19 TPHC obriga descartar tudo em 4 horas.",
    table: [
      {
        aspect: "Conformidade FDA § 3-501.16 (≥57,2 °C) e USDA FSIS (≥60 °C)",
        item1Value: "ESTABILIDADE CONTÍNUA: Banho úmido a 80 °C mantém cubas rasas tampadas e mexidas sempre ≥60 °C (140 °F)",
        item2Value: "FALHA FREQUENTE NA SUPERFÍCIE: Tampas abertas, ventos ou gel fraco derrubam o topo para 43 °C–54 °C em 45–90 min"
      },
      {
        aspect: "Resfriamento Evaporativo e Estratificação por Profundidade",
        item1Value: "MINIMIZADO COM TAMPAS E CUBAS RASAS: Tampa justa retém vapor e bloqueia perda evaporativa de 2.260 kJ/kg",
        item2Value: "QUEDA VERTICAL DE 15 °C–22 °C: Cubas de 15 cm abertas criam crosta morna no topo enquanto o fundo queima"
      },
      {
        aspect: "Risco de Clostridium perfringens e Cereulida de Bacillus cereus",
        item1Value: "INIBIDO ACIMA DE 60 °C: Calor úmido condutivo uniforme + mexedura a cada 30 min evita a zona de germinação",
        item2Value: "ALTO APÓS >2 HORAS SEM MEDIÇÃO: C. perfringens dobra a cada 7,5–10 min; cereulida pré-formada resiste a 121 °C"
      },
      {
        aspect: "Segurança do Combustível, Secagem do Banho e Vento",
        item1Value: "Zero chama aberta; monitore o nível de água para o banho úmido nunca secar formando câmara de ar desigual",
        item2Value: "Chamas de metanol ou dietilenoglicol (DEG) sofrem em ventilação/ar-condicionado e oferecem risco de queimadura"
      },
      {
        aspect: "Protocolo Obrigatório de Sobras e Descarte TPHC em 4 Horas",
        item1Value: "Se verificado ≥57,2 °C–60 °C por sonda todo o serviço, sobras limpas podem ser resfriadas rápido em bandejas rasas (≤2h a 21 °C)",
        item2Value: "Pela regra FDA § 3-501.19 (TPHC), qualquer prato mantido sem registro contínuo ≥57,2 °C deve ser descartado às 4 horas"
      }
    ],
    item1Pros: [
      "Banho de água termostatizado a 80 °C fornece contato uniforme de vapor de alta condutividade sob toda a cuba de aço inox",
      "Combinado com cubas rasas de 6,5–10 cm (2,5–4 pol.) e tampas fechadas, sustenta centro e topo ≥60 °C (140 °F)",
      "Elimina chamas abertas de gel combustível, fuligem e falhas súbitas durante eventos e buffets longos",
      "Permite troca limpa de lotes frescos sem jamais misturar comida nova em cubas antigas"
    ],
    item2Pros: [
      "Fácil portabilidade sem rede elétrica para eventos externos ou recepções rápidas de ≤2–4 horas",
      "Seguro quando usado com meias cubas rasas, alimentos pré-aquecidos a ≥74 °C, água quente, quebra-vento e timer rígido de 4 horas",
      "Menor custo inicial para festas domésticas eventuais servindo pequenas porções recém-saídas do forno",
      "Reposição visual simples da água da bandeja inferior quando acompanhada por termômetro digital calibrado"
    ],
    useCases: [
      {
        situation: "Linha de Buffet Contínua, Refeitório ou Catering (Arroz, Chili, Purê de Batatas)",
        scenario: "Linha de Buffet Contínua, Refeitório ou Catering (Arroz, Chili, Purê de Batatas)",
        recommendation: "Usar Mesa Térmica Elétrica a Banho Úmido (80 °C) + Cubas ≤10 cm Tampadas",
        reason: "Vapor fechado e agitação a cada 30 min impedem zonas frias abaixo de 57,2 °C–60 °C em pratos densos."
      },
      {
        situation: "Festa ao Ar Livre ou Casamento Sem Tomadas Usando Réchauds Sterno",
        scenario: "Festa ao Ar Livre ou Casamento Sem Tomadas Usando Réchauds Sterno",
        recommendation: "Pré-Aquecer ≥74 °C, Usar Protetores de Vento, Manter Tampado e Descartar às 4 Horas",
        reason: "Queimadores de gel não aquecem comida fria; sob FDA § 3-501.19 TPHC, cubas sem ≥57,2 °C vão para o lixo em 4h."
      },
      {
        situation: "Um Réchaud Ficou Sem Água ou a Comida Marcou 48 °C (118 °F) por >2 Horas",
        scenario: "Um Réchaud Ficou Sem Água ou a Comida Marcou 48 °C (118 °F) por >2 Horas",
        recommendation: "Descartar Toda a Cuba Imediatamente — Nunca Ferver Para 'Salvar'",
        reason: "Cereulida de Bacillus cereus e enterotoxinas de S. aureus resistem intactas a cozimentos de 100 °C–121 °C."
      }
    ],
    safetyNotes: [
      "MESAS TÉRMICAS E RÉCHAUDS NÃO SERVEM PARA REAQUECER: Nunca coloque comida fria de geladeira para esquentar no réchaud ou banho-maria. Aqueça antes no fogão ou forno a ≥74 °C (165 °F) e encha a bandeja com água já fervente.",
      "CUIDADO COM O RESFRIAMENTO EVAPORATIVO NA SUPERFÍCIE: Mesmo se o fundo marcar 71 °C, a evaporação rouba 2.260 kJ/kg, derrubando o topo de massas, arroz ou molhos para 43 °C–52 °C. Mantenha tampado e mexa a cada 30 minutos.",
      "NUNCA COMPLETE UMA CUBA VELHA COM LOTE RECÉM-COZIDO: Misturar comida fresca em restos expostos há 2+ horas contamina tudo com milhões de Clostridium perfringens ou Bacillus cereus. Troque sempre por cuba limpa."
    ],
    faqs: [
      {
        question: "Qual é a temperatura mínima segura para manter alimentos quentes em mesa térmica ou réchaud?",
        answer: "Pelo Código Alimentar da FDA 2022 § 3-501.16, alimentos quentes TCS comerciais devem ficar a ≥57,2 °C (135 °F) em todos os pontos. Para buffets caseiros e eventos, o USDA FSIS recomenda margem mínima de ≥60 °C (140 °F)."
      },
      {
        question: "Réchauds com gel Sterno podem manter comida segura por mais de 4 horas?",
        answer: "Somente se medições com sonda calibrada comprovarem que a superfície mais fria permanece sempre ≥57,2 °C (135 °F) — algo que réchauds abertos falham facilmente por correntes de ar e evaporação. Sem controle contínuo ≥57,2 °C, a regra FDA § 3-501.19 exige descarte às 4 horas."
      },
      {
        question: "Por que ferver comida que esfriou no buffet não a torna segura novamente?",
        answer: "Embora a fervura mate bactérias ativas, Bacillus cereus produz entre 10 °C e 50 °C a toxina emética cereulida, que sobrevive a 121 °C por mais de 90 minutos (Agata et al., 2002), assim como as enterotoxinas termoestáveis de Staphylococcus aureus."
      }
    ],
    technicalSpecs: {
      materialThermal: {
        property: "Condução Térmica em Banho Úmido vs. Resfriamento Evaporativo (2.260 kJ/kg)",
        threshold: "FDA § 3-501.16: ≥57,2 °C (135 °F) | USDA Buffet: ≥60 °C (140 °F) | Limite TPHC: ≤4 h | Duplicação C. perfringens: 7,5–10 min",
        details: "Cubas fundas abertas perdem 2.260 kJ/kg por evaporação gerando gradientes de 15 °C–22 °C, salvo em banhos úmidos a 80 °C com tampa e agitação a cada 30 min."
      },
      safetyStandard: {
        organization: "US FDA / USDA FSIS / Int. J. Food Microbiol. (2002)",
        standard: "FDA Food Code 2022 § 3-501.16 e § 3-501.19 (TPHC), Regras USDA FSIS e Agata et al. (2002)",
        citation: "Define pisos mínimos de ≥57,2 °C/60 °C, exige descarte após 4h sem controle e comprova resistência da cereulida a 121 °C."
      },
      applianceSpecs: {
        parameter: "Banho Úmido 80 °C, Cubas ≤10 cm Tampadas e Termômetro Digital",
        guideline: "Pré-aqueça a ≥74 °C antes de servir em cubas rasas tampadas sobre banho úmido, mexa a cada 30 min e meça a camada superior."
      }
    },
    relatedComparisons: [
      "blast-chiller-vs-standard-refrigerator-cooling",
      "heat-treatment-soft-serve-machine-vs-daily-disassembly",
      "slow-cooker-vs-instant-pot",
      "hot-food-in-fridge-vs-counter-cooling"
    ],
    relatedItems: [
      "/tools/commercial-steam-table-spore-modeler/",
      "/tools/internal-cooking-temp-chart/",
      "/tools/leftover-shelf-life-calculator/"
    ]
  },
  {
    slug: "rice-cooker-keep-warm-vs-refrigerating-leftover-rice",
    category: "food-storage",
    item1: "Modo \"Keep Warm\" da Panela de Arroz (60 °C–65 °C Ligada, ≤12h)",
    item2: "Resfriamento Rápido em Bandeja Rasa e Geladeira (≤4 °C / 40 °F)",
    winner: "depends",
    verdict: "Escolher entre o modo \"Keep Warm\" (aquecer) da panela elétrica de arroz e guardar as sobras na geladeira depende diretamente do prazo de consumo: refeições no mesmo dia versus sobras para o dia seguinte ou arroz frito. Grãos crus de arroz carregam esporos de solo de Bacillus cereus que resistem intactos à fervura de 100 °C. Uma panela elétrica moderna mantida ligada continuamente em Keep Warm segura o arroz entre 60 °C e 65 °C (140 °F–149 °F) — acima dos limites FDA § 3-501.16 (≥57,2 °C) e USDA (≥60 °C) — bloqueando a germinação por até ~12 horas (além de 12h resseca e amarela). Porém, desligar ou tirar a panela da tomada com arroz dentro cria uma incubadora morna de 28 °C–45 °C onde B. cereus produz cereulida termoestável — toxina que Agata et al. (2002) mostraram resistir a 121 °C por 90 minutos e NÃO morre na frigideira! Para guardar além de 12h, espalhe o arroz quente em camada ≤5 cm (2 pol.), leve à geladeira a ≤4 °C em 1–2 horas e consuma em 3–4 dias.",
    table: [
      {
        aspect: "Faixa Térmica Segura FDA / USDA (Controle de Bacillus cereus)",
        item1Value: "SEGURO APENAS LIGADA ≥60 °C (140 °F): Keep Warm fechado ativo (60 °C–65 °C) impede esporos por no máximo ≤12h",
        item2Value: "SEGURO PARA VÁRIOS DIAS: Resfriar rapidamente o centro a <4 °C (40 °F) em 1–2h mantém esporos dormentes por 3–4 dias"
      },
      {
        aspect: "Armadilha da Panela Desligada na Bancada ('Síndrome do Arroz Frito')",
        item1Value: "ALTO RISCO SE DESLIGADA OU ABERTA: O resfriamento lento deixa horas o arroz a 25 °C–45 °C formando cereulida irreversível",
        item2Value: "SEGURO EM POTES RASOS ≤5 CM: Colocar a panela funda inteira na geladeira isola o núcleo quente por tempo demais"
      },
      {
        aspect: "O Reaquecimento Destrói Toxina Pré-Formada de Bacillus cereus?",
        item1Value: "NÃO — NUNCA REAQUEÇA ARROZ FRIO NO KEEP WARM: Resistências de 30–70W incubam sobras por horas entre 35 °C e 50 °C",
        item2Value: "REAQUECER UMA ÚNICA VEZ A ≥74 °C (165 °F): Seguro só se resfriou em ≤2h; cereulida formada sobrevive a 121 °C"
      },
      {
        aspect: "Desgaste de Antiaderente PTFE e Microplásticos (Luo et al. 2022)",
        item1Value: "RISCO DE ARRANHÃO: Nunca esfregue arroz cru duro dentro da cuba antiaderente—lave em peneira de aço separada",
        item2Value: "ZERO DEGRADAÇÃO PTFE: Guardar arroz cozido em vidro borossilicato ou inox 304 elimina migração de revestimentos"
      },
      {
        aspect: "Janela Prática e Melhor Aplicação Culinária",
        item1Value: "Refeições escalonadas no mesmo dia (≤12h máx.); solte uma vez, mantenha tampado e verifique ≥60 °C",
        item2Value: "Arroz frito do dia seguinte, marmitas da semana (3–4 dias a ≤4 °C ou congelado em pacotes finos por 1–3 meses)"
      }
    ],
    item1Pros: [
      "O aquecimento contínuo controlado (60 °C–65 °C / 140 °F–149 °F) mantém o arroz recém-cozido fora da zona de perigo durante o mesmo dia",
      "Preserva maciez e umidade muito melhores que arroz reaquecido da geladeira por 4 a 12 horas",
      "Evita múltiplos ciclos de reaquecimento quando familiares jantam em horários escalonados na mesma noite",
      "Trocar por uma cuba interna de aço inox 304 elimina qualquer risco de descascamento de PTFE durante longas esperas"
    ],
    item2Pros: [
      "Método mais seguro sempre que o arroz não for consumido em 12 horas ou servir para arroz frito no dia seguinte",
      "Espalhar em camadas rasas ≤5 cm atravessa rapidamente o pico da cereulida (28 °C–40 °C) dentro da meta de 2h do USDA",
      "Estende a validade segura em geladeira por 3–4 dias a ≤4 °C (ou 1–3 meses congelado fino em sacos/vidro)",
      "Armazenar em vidro borossilicato evita contato quente prolongado com panelas antiaderentes riscadas"
    ],
    useCases: [
      {
        situation: "Cozinhar Arroz às 17h Para Família Jantando Entre 18h e 22h",
        scenario: "Cozinhar Arroz às 17h Para Família Jantando Entre 18h e 22h",
        recommendation: "Deixar Ligada na Tomada com Tampa Fechada no \"Keep Warm\" (Verificar ≥60 °C) Até ≤12 Horas",
        reason: "O aquecimento contínuo fechado supera 57,2 °C (FDA) / 60 °C (USDA) preservando a textura soltinha."
      },
      {
        situation: "Guardar Sobras de Arroz Para Arroz Frito de Amanhã ou Marmitas",
        scenario: "Guardar Sobras de Arroz Para Arroz Frito de Amanhã ou Marmitas",
        recommendation: "Desligar Imediatamente, Espalhar ≤5 cm em Vidro e Refrigerar a ≤4 °C em 1–2 Horas",
        reason: "O resfriamento rápido impede a germinação de esporos de Bacillus cereus antes do armazenamento refrigerado."
      },
      {
        situation: "O Arroz Cozido Passou a Noite Toda Dentro da Panela Desligada da Tomada",
        scenario: "O Arroz Cozido Passou a Noite Toda Dentro da Panela Desligada da Tomada",
        recommendation: "Descartar Tudo Imediatamente — Não Cheirar Nem Fritar Para 'Aproveitar'",
        reason: "A toxina cereulida não tem cheiro nem sabor e resiste a 121 °C em autoclave e frigideira quente (Agata et al., 2002)."
      }
    ],
    safetyNotes: [
      "NUNCA CONFIE NO 'KEEP WARM' COM A PANELA DESLIGADA OU DESPLUGADA: Uma cuba isolada desligada prende o arroz entre 30 °C e 50 °C por 5–10 horas — o gatilho clássico da intoxicação alimentar da 'Síndrome do Arroz Frito'.",
      "NUNCA REAQUEÇA ARROZ GELADO USANDO O BOTÃO 'KEEP WARM': Resistências de 30–70 W são lentas demais para levar arroz de 4 °C acima de 60 °C, incubando bactérias por horas. Reaqueça porções únicas rápido no micro-ondas/vapor a ≥74 °C (165 °F) uma só vez.",
      "NÃO LAVE ARROZ CRU ESFREGANDO DENTRO DA CUBA DE TEFLON PTFE: Grãos crus duros arranham o revestimento (liberando milhares a milhões de microplásticos segundo Luo et al., 2022) e expõem alumínio; lave em escorredor separado ou use cuba de inox 304."
    ],
    faqs: [
      {
        question: "Quantas horas posso deixar arroz seguro no modo Keep Warm da panela elétrica?",
        answer: "Mantendo a panela ligada continuamente na tomada, tampada e entre 60 °C e 65 °C (140 °F–149 °F), arroz recém-cozido permanece seguro no mesmo dia por até ~12 horas (modelos simples sem termistor podem cair abaixo de 57 °C nas bordas). Passadas 12h ou para o dia seguinte, resfrie rápido e refrigere."
      },
      {
        question: "Fritar o arroz amanhecido na frigideira quente mata a intoxicação por Bacillus cereus?",
        answer: "O fogo alto mata bactérias ativas, mas NÃO destrói a cereulida caso ela já tenha sido produzida enquanto o arroz ficou morno fora da geladeira. Agata et al. (2002) provaram que a cereulida sobrevive a 121 °C por mais de 90 minutos."
      },
      {
        question: "Em quanto tempo devo guardar sobras de arroz cozido na geladeira?",
        answer: "Retire o arroz da panela quente em até 1–2 horas, espalhe em potes rasos com espessura ≤5 cm (2 pol.) para resfriar rápido até ≤4 °C (40 °F) e consuma em 3–4 dias (ou 24h para grupos vulneráveis segundo o NHS) ou congele em porções finas."
      }
    ],
    technicalSpecs: {
      materialThermal: {
        property: "Crescimento de Esporos Bacillus cereus e Estabilidade Térmica da Cereulida",
        threshold: "Piso Keep Warm: ≥60 °C (140 °F) | Pico Risco: 28 °C–40 °C | Estabilidade Cereulida: >121 °C / 90 min | Resfriado: ≤2h em ≤50 mm",
        details: "Manter ligada a ≥60 °C bloqueia germinação por até 12h, enquanto esfriar dentro da panela desligada gera cereulida resistente ao calor."
      },
      safetyStandard: {
        organization: "US FDA / USDA FSIS / NHS / Int. J. Food Microbiol.",
        standard: "FDA § 3-501.16 (≥57,2 °C) e § 3-501.14, Regras USDA ≤4 °C, Agata et al. (2002) e Luo et al. (2022)",
        citation: "Define limites entre aquecimento contínuo e resfriamento em ≤2h, comprova resistência da cereulida e documenta microplásticos de PTFE ao lavar arroz."
      },
      applianceSpecs: {
        parameter: "Tampa Fechada Ligada ≤12h OU Bandeja Rasa ≤50 mm na Geladeira",
        guideline: "Lave o arroz cru fora da cuba antiaderente, mantenha ≤12h apenas ligada ≥60 °C e espalhe sobras ≤5 cm em vidro para gelar em 1–2h."
      }
    },
    relatedComparisons: [
      "stainless-steel-vs-nonstick-rice-cooker-pot",
      "rinsing-raw-rice-vs-boiling-excess-water-arsenic",
      "blast-chiller-vs-standard-refrigerator-cooling",
      "freezer-vs-fridge-leftovers"
    ],
    relatedItems: [
      "/tools/leftover-shelf-life-calculator/",
      "/tools/commercial-steam-table-spore-modeler/",
      "/tools/pan-scratch-inspector/"
    ]
  },
  {
    slug: "microwave-defrost-vs-cold-water-thawing-meat",
    category: "cooking-method",
    item1: "Descongelamento no Micro-ondas (Cozimento Imediato Obrigatório)",
    item2: "Descongelamento Submerso em Água Fria (Troca a Cada 30 Min)",
    winner: "item2",
    verdict: "Descongelar submerso em água fria dentro de saco hermético (trocando a água a cada 30 minutos) é bem mais uniforme, seguro contra pré-cozimento parcial e gentil com a textura da carne do que o descongelamento no micro-ondas — embora ambos sejam aprovados pelo USDA FSIS sob regras rigorosas. A 2,45 GHz, a água líquida absorve micro-ondas ~100× mais rápido que o gelo sólido: assim que derrete a primeira borda, ocorre aquecimento descontrolado que leva pontas de frango ou carne moída a 60 °C+ (entrando na zona de perigo bacteriano de 4 °C–60 °C) enquanto o miolo continua congelado. Por isso o USDA exige cozinhar carnes descongeladas no micro-ondas IMEDIATAMENTE, sem devolvê-las cruas à geladeira. A água fria trocada a cada 30 min (≤21 °C) descongela 450 g em ≤1h e 1,5–2 kg em 2–3h sem bordas borrachudas — e também exige cozimento imediato antes de recongelar (apenas descongelar na geladeira a ≤4 °C permite recongelar cru). Em peixes a vácuo, abra ou corte SEMPRE a embalagem antes de descongelar.",
    table: [
      {
        aspect: "Segurança USDA FSIS e Controle da Zona de Perigo (4 °C–60 °C)",
        item1Value: "PONTOS QUENTES DESIGUAIS: Bordas passam de 60 °C enquanto o centro segue congelado; USDA exige cozinhar NA HORA",
        item2Value: "SUPERFÍCIE UNIFORME E FRIA: Água fria renovada a cada 30 min evita cozimento precoce; cozinhar logo após descongelar"
      },
      {
        aspect: "Física Dielétrica vs. Transferência Condutiva Uniforme",
        item1Value: "DISPARO A 2,45 GHz: Perda dielétrica da água líquida é ~100× maior que a do gelo, concentrando energia nos pontos já derretidos",
        item2Value: "CONDUÇÃO EQUILIBRADA: A água transfere calor ~24× mais rápido que o ar de maneira uniforme sem cozinhar cantos"
      },
      {
        aspect: "Velocidade e Tamanho Prático dos Cortes",
        item1Value: "MAIS RÁPIDO (5–15 min para 450–900 g): Útil apenas para bifes finos ou carne moída indo direto para a frigideira",
        item2Value: "MODERADO (~1h para 450 g; 2–3h para 1,5–2 kg): Ideal para frangos inteiros, assados e pacotes familiares sem bordas cinzentas"
      },
      {
        aspect: "Pode Recongelar Carne Crua Depois Deste Método?",
        item1Value: "NÃO (USDA): Precisa cozinhar totalmente (74 °C aves / 71 °C moída) antes de qualquer recongelamento",
        item2Value: "NÃO ANTES DE COZINHAR (USDA): Cozinhe primeiro e recongele; SÓ a geladeira (≤4 °C) permite recongelar crua"
      },
      {
        aspect: "Risco de Botulismo em Peixe a Vácuo ROP (FDA Cap. 13)",
        item1Value: "CORTE OU RETIRE O PLÁSTICO ANTES: Jamais leve embalagens a vácuo fechadas ao micro-ondas; use prato de vidro",
        item2Value: "ABERTURA OBRIGATÓRIA: Fure ou corte sacos de peixe a vácuo ANTES de submergir para bloquear C. botulinum Tipo E"
      }
    ],
    item1Pros: [
      "Opção emergencial mais veloz (5–15 minutos) para porções pequenas (≤900 g) indo diretamente ao fogo, forno ou air fryer",
      "Reconhecido pelo USDA FSIS operando a 30%–50% de potência, virando a cada 2 minutos e cozinhando imediatamente",
      "Evita o erro comum de deixar carne esquecida por horas em água parada que ficou morna na pia",
      "Excelente para caldos, molhos ou refeições já cozidas congeladas em bloco indo direto à fervura"
    ],
    item2Pros: [
      "Entrega descongelamento homogêneo sem bordas ressecadas, acinzentadas ou pré-cozidas em peitos de frango, bifes e peixes",
      "Descongela aves inteiras (~30 min por 450 g) e assados grandes que não cabem nem giram no prato do micro-ondas",
      "Trocar água fria rigorosamente a cada 30 minutos com saco vedado mantém o exterior frio e livre de contaminação na pia",
      "Evita expor carne congelada a bandejas de isopor (#6 PS) ou filme plástico dentro do micro-ondas"
    ],
    useCases: [
      {
        situation: "Descongelar 1,5–2 kg de Frango, Bifes ou Assado Para o Jantar de Hoje",
        scenario: "Descongelar 1,5–2 kg de Frango, Bifes ou Assado Para o Jantar de Hoje",
        recommendation: "Imersão em Saco Vedado com Água Fria (Troca a Cada 30 Min) + Cozinhar em Seguida",
        reason: "Descongela em 2–3 horas uniformemente sem cozinhar pontas; o saco vedado evita absorção de água da torneira."
      },
      {
        situation: "Precisa de 450 g de Carne Moída ou Tiras de Frango em 8 Minutos Direto na Panela",
        scenario: "Precisa de 450 g de Carne Moída ou Tiras de Frango em 8 Minutos Direto na Panela",
        recommendation: "Descongelar no Micro-ondas a 30% em Prato de Vidro, Virar a Cada 2 Min e Cozinhar Já",
        reason: "Remover bandejas plásticas e cozinhar sem demora elimina riscos nas áreas mornas."
      },
      {
        situation: "Descongelar Salmão, Tilápia ou Peixe Congelado a Vácuo (ROP)",
        scenario: "Descongelar Salmão, Tilápia ou Peixe Congelado a Vácuo (ROP)",
        recommendation: "CORTAR OU REMOVER a Embalagem a Vácuo Antes, Descongelando na Geladeira (Ideal) ou em Saco Aberto em Água Fria",
        reason: "O Guia FDA Cap. 13 alerta que vácuo fechado favorece toxina de C. botulinum Tipo E acima de 3,3 °C (38 °F)."
      }
    ],
    safetyNotes: [
      "NUNCA DESCONGELE NO MICRO-ONDAS PARA GUARDAR NA GELADEIRA ATÉ AMANHÃ: Áreas pré-aquecidas (4 °C–60 °C) multiplicam Salmonella e S. aureus se houver atraso — cozinhe carne descongelada no micro-ondas imediatamente.",
      "JAMAIS USE ÁGUA QUENTE OU MORNA DA TORNEIRA: Água quente eleva o exterior da carne à zona de perigo muito antes de o centro degelar. Use somente água fria renovada a cada 30 minutos.",
      "RETIRE BANDEJAS DE ISOPOR, ABSORVENTES E PLÁSTICO FILME ANTES DO MICRO-ONDAS: Poliestireno (#6 PS) e PVC podem deformar e migrar aditivos em pontos quentes de gordura; coloque sempre em prato de vidro ou cerâmica."
    ],
    faqs: [
      {
        question: "Por que o USDA manda cozinhar a carne na hora após descongelar no micro-ondas?",
        answer: "Micro-ondas aquecem água líquida ~100× mais rápido do que gelo, elevando as bordas já descongeladas acima de 40 °C–60 °C enquanto o centro segue duro. Cozinhar na hora elimina bactérias antes que se multipliquem nesses pontos mornos."
      },
      {
        question: "Quanto tempo leva descongelar em água fria e quando trocar a água?",
        answer: "Conforme o USDA FSIS, 450 g (1 lb) levam ≤1 hora e pacotes de 1,5–2 kg levam 2–3 horas (~30 min/450 g para aves inteiras), sempre em embalagem estanque e trocando totalmente a água fria da torneira a cada 30 minutos."
      },
      {
        question: "Posso recongelar carne crua após descongelar em água fria ou micro-ondas?",
        answer: "Não crua. O USDA FSIS afirma que só é seguro recongelar carne crua sem cozinhar antes quando descongelada na geladeira (≤4 °C). Carnes descongeladas em água fria ou micro-ondas devem ser totalmente cozidas antes de voltar ao freezer."
      }
    ],
    technicalSpecs: {
      materialThermal: {
        property: "Disparo Dielétrico Gelo/Água em 2,45 GHz vs. Condução em Água Fria",
        threshold: "Razão Perda Água/Gelo: ~100:1 | Troca Água Fria: ≤30 min (~30 min/450 g) | Zona Perigo: 4 °C–60 °C | Peixe ROP: <3,3 °C",
        details: "Degelo desigual no micro-ondas cria bolsões quentes exigindo cozimento imediato, enquanto trocas de água fria a cada 30 min resfriam o exterior uniformemente."
      },
      safetyStandard: {
        organization: "US USDA FSIS / US FDA Seafood HACCP",
        standard: "Diretrizes Big Thaw do USDA FSIS e FDA Hazards Cap. 13 (Embalagens ROP)",
        citation: "Determina cozimento imediato após micro-ondas ou água fria, proíbe bancada/água quente e exige furar embalagens a vácuo de peixes."
      },
      applianceSpecs: {
        parameter: "Submersão Estanque (Trocas 30 Min) vs. Micro-ondas 30% em Vidro",
        guideline: "Retire isopor e filmes a vácuo antes de iniciar; troque água fria a cada 30 min ou use 30% no vidro e cozinhe logo à temperatura USDA."
      }
    },
    relatedComparisons: [
      "refrigerator-thawing-vs-cold-water-thawing-meat",
      "frozen-vacuum-sealed-fish-vs-slit-pouch-thawing",
      "raw-vs-cooked-freezing",
      "microwave-vs-stovetop-reheating"
    ],
    relatedItems: [
      "/tools/meat-thawing-calculator/",
      "/tools/internal-cooking-temp-chart/",
      "/tools/microwave-wattage-converter/"
    ]
  },
  {
    slug: "washed-refrigerated-eggs-vs-unwashed-counter-eggs",
    category: "food-storage",
    item1: "Ovos Comerciais Lavados (Refrigeração Contínua ≤4 °C / 40 °F)",
    item2: "Ovos Caipiras / UE Sem Lavar (Cutícula Natural Intacta)",
    winner: "depends",
    verdict: "Guardar ovos na geladeira ou fora dela depende totalmente de sua película protetora natural (cutícula ou \"bloom\") ter sido lavada — e de já terem sido refrigerados alguma vez. Nos EUA, Canadá, Japão e Austrália, ovos comerciais recebem lavagem alcalina morna e sanitização obrigatórias (FDA 21 CFR Parte 118), removendo sujeira mas arrancando a cutícula proteica e expondo 7.000–17.000 poros na casca. Por isso, ovos lavados de supermercado DEVEM permanecer refrigerados continuamente a ≤4 °C (40 °F) — durando 3–5 semanas — e jamais ficar fora por mais de 2 horas. Já o Regulamento (CE) n.º 589/2008 da UE proíbe lavar ovos Classe A para preservar essa barreira antimicrobiana por ~21–28 dias em despensa fresca (<20 °C), somado à vacinação obrigatória contra Salmonella. Porém, a EFSA BIOHAZ alerta que, após refrigerar QUALQUER ovo, retirá-lo gera condensação (\"suor\") que puxa Salmonella para dentro pelos poros.",
    table: [
      {
        aspect: "Integridade da Cutícula Protetora Natural ('Bloom')",
        item1Value: "REMOVIDA NA LAVAGEM INDUSTRIAL: Detergente morno retira a película natural e expõe 7.000–17.000 poros microscópicos",
        item2Value: "BARREIRA NATURAL INTACTA: Cutícula não lavada bloqueia água e bactérias junto à vacinação obrigatória de aves na UE"
      },
      {
        aspect: "Normas FDA / USDA vs. Regulamento UE (CE) 589/2008",
        item1Value: "CADEIA FRIA ≤4 °C (40 °F) OBRIGATÓRIA: Ovos lavados na bancada >2h multiplicam Salmonella rapidamente",
        item2Value: "DESPENSA FRESCA (<20 °C) OU GELADEIRA CONTÍNUA: Na UE evita-se refrigerar no varejo para impedir condensação até a casa"
      },
      {
        aspect: "Risco de Condensação ('Suor') e Choque Térmico",
        item1Value: "NUNCA FORA >2 HORAS (>1h se >32 °C): Ovo gelado em ar quente sua na hora, sugando micróbios da casca para a clara",
        item2Value: "SE REFRIGEROU, MANTENHA GELADO: Refrigerar ovos caipiras em casa é seguro se permanecerem frios até o preparo"
      },
      {
        aspect: "Validade Segura (USDA FSIS vs. Prazo UE)",
        item1Value: "3–5 SEMANAS NA GELADEIRA: Manter na caixa original em prateleira interna a 2 °C–3,5 °C (nunca na porta)",
        item2Value: "~21–28 DIAS EM AMBIENTE FRESCO (<20 °C): Duram ainda mais se mantidos refrigerados continuamente sem oscilações"
      },
      {
        aspect: "Melhor Conduta Doméstica Para Ovos de Feira ou Quintal",
        item1Value: "Deixar ovos lavados sempre na caixa original dentro da geladeira; descartar cascas trincadas ou pegajosas",
        item2Value: "NÃO lave ovos sem lavar até o instante de quebrar; se houver barro seco, escove a seco ou gele e use logo"
      }
    ],
    item1Pros: [
      "Lavagem e sanitização prévias removem resíduos fecais e sujeiras visíveis antes da entrada na cozinha",
      "Refrigeração contínua a ≤4 °C (40 °F) retarda drasticamente qualquer multiplicação interna de Salmonella Enteritidis",
      "Mantêm frescor seguro de 3 a 5 semanas na prateleira interna fria da geladeira",
      "Caixa de papelão original reduz desidratação pelos poros e protege contra odores fortes de outros alimentos"
    ],
    item2Pros: [
      "Cutícula proteica hidrofóbica intacta veda naturalmente os 7.000–17.000 poros contra umidade e bactérias externas",
      "Permitem ovos prontos em temperatura ambiente (<20 °C) para confeitaria, claras em neve e maioneses estáveis",
      "Evitam oscilações de temperatura e suor de condensação durante o transporte da loja até a despensa",
      "Refrigeração contínua após a compra estende a qualidade sem riscos desde que não sejam reaquecidos na bancada"
    ],
    useCases: [
      {
        situation: "Ovos de Supermercado nos EUA, Canadá, Japão ou Austrália",
        scenario: "Ovos de Supermercado nos EUA, Canadá, Japão ou Austrália",
        recommendation: "Refrigerar Imediatamente e Sem Interrupção a ≤4 °C (40 °F) na Prateleira Interna",
        reason: "Foram lavados na granja e perderam a cutícula; deixá-los fora por >2h eleva muito o risco de Salmonella."
      },
      {
        situation: "Ovos de Supermercado na Europa/Reino Unido ou Ovos Caipiras Não Lavados",
        scenario: "Ovos de Supermercado na Europa/Reino Unido ou Ovos Caipiras Não Lavados",
        recommendation: "Guardar Sem Lavar em Despensa Fresca (<20 °C) OU Refrigerar Continuamente Sem Tirar Fora",
        reason: "Preservar a cutícula até cozinhar protege os poros, e evitar ciclos frio-calor impede condensação."
      },
      {
        situation: "Cartela de Ovos Lavados Gelados Ficou Esquecida a Noite Toda na Pia",
        scenario: "Cartela de Ovos Lavados Gelados Ficou Esquecida a Noite Toda na Pia",
        recommendation: "Descartar Todos os Ovos Lavados Esquecidos Fora Imediatamente",
        reason: "O USDA FSIS determina descartar ovos lavados mantidos acima de 4 °C por mais de 2 horas (1h acima de 32 °C)."
      }
    ],
    safetyNotes: [
      "A REGRA DA CONDENSAÇÃO OU 'SUOR' (EFSA BIOHAZ): Tirar ovos gelados para uma cozinha morna cria gotículas invisíveis na casca que formam pontes líquidas puxando Salmonella pelos poros para dentro da clara — nunca alterne ovos entre geladeira e bancada.",
      "NUNCA LAVE OVOS DE QUINTAL COM ÁGUA FRIA ANTES DE GUARDAR: Água fria contrai o conteúdo interno criando vácuo negativo que suga bactérias da casca pelos poros. Lave cascas sujas apenas com água morna logo antes de quebrar.",
      "PARE DE GUARDAR OVOS NA PORTA DA GELADEIRA: Os compartimentos da porta sofrem saltos de 5 °C–10 °C a cada abertura e geram microcondensação. Deixe na caixa original em prateleira interna média/inferior (2 °C–3,5 °C)."
    ],
    faqs: [
      {
        question: "Por que nos EUA se guarda ovo na geladeira e na Europa ou Brasil muitas vezes fora?",
        answer: "Nos EUA a lei exige lavagem e sanitização comercial, o que arranca a cutícula natural ('bloom') e obriga cadeia fria contínua ≤4 °C. Na UE, o Regulamento (CE) 589/2008 proíbe lavar ovos Classe A para manter a cutícula protetora intacta aliada à vacinação das galinhas, evitando condensação na venda. No Brasil, recomenda-se refrigerar continuamente em casa após a compra."
      },
      {
        question: "Se eu comprar ovos caipiras sem lavar, posso colocá-los na geladeira?",
        answer: "Sim! Refrigerar a ≤4 °C desacelera ainda mais o envelhecimento e bactérias. Apenas não os lave até o momento de cozinhar e, uma vez gelados, mantenha-os refrigerados até usar para não suarem."
      },
      {
        question: "Quanto tempo ovos lavados de geladeira aguentam fora da refrigeração?",
        answer: "Pelo USDA FSIS, ovos lavados refrigerados nunca devem permanecer fora da geladeira por mais de 2 horas (ou 1 hora se o ambiente passar de 32 °C / 90 °F), pois condensação e poros abertos aceleram entrada bacteriana."
      }
    ],
    technicalSpecs: {
      materialThermal: {
        property: "Permeabilidade Sem Cutícula vs. Condensação na Casca e Limite Frio",
        threshold: "Ovos Lavados EUA: ≤4 °C (40 °F) | Máx. Ambiente: ≤2h | Poros: 7.000–17.000 | Despensa UE: <20 °C (68 °F)",
        details: "A lavagem remove a película dos poros; transições do frio para ar úmido condensam gotas que arrastam Salmonella para dentro."
      },
      safetyStandard: {
        organization: "US FDA / USDA FSIS / EFSA BIOHAZ",
        standard: "FDA 21 CFR Parte 118, Diretrizes USDA FSIS e Regulamento UE (CE) n.º 589/2008",
        citation: "Explica a obrigatoriedade ≤4 °C para ovos lavados versus preservação da cutícula na UE e alertas EFSA sobre suor na casca."
      },
      applianceSpecs: {
        parameter: "Caixa Original em Prateleira Interna (2 °C–3,5 °C) — Sem Porta",
        guideline: "Refrigere ovos lavados na embalagem original em prateleira interna e lave ovos de granja sujos só com água morna imediatamente antes de usar."
      }
    },
    relatedComparisons: [
      "fridge-door-shelf-vs-interior-shelf-milk-eggs",
      "microwave-whole-egg-vs-stovetop-egg-poaching",
      "fridge-vs-freezer-chicken",
      "washing-raw-chicken-vs-patting-dry-paper-towels"
    ],
    relatedItems: [
      "/tools/fridge-organization-zone-planner/",
      "/tools/leftover-shelf-life-calculator/",
      "/tools/internal-cooking-temp-chart/"
    ]
  },
  {
    slug: "marinating-meat-in-glass-vs-metal-or-plastic-bowl",
    category: "container-material",
    item1: "Tigela de Vidro Borossilicato 3.3 ou Aço Inoxidável 304 / 316L",
    item2: "Alumínio, Ferro Fundido, Cerâmica com Chumbo ou Plástico Riscado",
    winner: "item1",
    verdict: "Marinar carnes, aves ou frutos do mar dentro da geladeira (≤4 °C) em travessa não reativa de vidro borossilicato Tipo 3.3 ou tigela de aço inox 304/316L é decisivamente mais seguro do que usar alumínio, ferro fundido cru, cerâmica artesanal suspeita ou plástico arranhado. Marinadas combinam ácidos fortes — suco de limão (pH 2,0–2,4), vinagre (pH 2,4–3,0), vinho, iogurte e tomate — com cloretos de sal. No alumínio ou papel-alumínio tocando o molho, o ácido destrói a película Al₂O₃ e quela alumínio para a carne (aproximando do limite TWI da EFSA de 1 mg/kg p.c./semana) deixando gosto metálico; no ferro fundido arranca a cura e oxida; e louças importadas sem certificação podem vazar chumbo e cádmio (FDA CPG 7117.06/07). Já potes plásticos riscados prendem sucos de Salmonella nas ranhuras e absorvem temperos. Além disso, o USDA FSIS exige marinar SEMPRE na geladeira (≤4 °C) e ferver intensamente a marinada usada antes de servir como molho.",
    table: [
      {
        aspect: "Reatividade a Marinadas Ácidas (pH 2,0–4,5 Limão, Vinagre, Vinho)",
        item1Value: "TOTALMENTE NÃO REATIVO: Vidro borossilicato é 100% inerte; película Cr₂O₃ do inox 304/316L resiste bem por 2–24h",
        item2Value: "CORROSÃO E MIGRAÇÃO ATIVA: Ácidos atacam alumínio (gosto metálico), removem cura do ferro e extraem chumbo de esmaltes ruins"
      },
      {
        aspect: "Migração de Metais Pesados e Químicos (Limites EFSA / FDA)",
        item1Value: "SEGURO A ≤4 °C: Vidro libera zero íons; para salmouras ácidas muito salgadas de vários dias, prefira vidro ou aço 316L",
        item2Value: "EXPOSIÇÃO ELEVADA: Quelação de alumínio (EFSA 1 mg/kg sem.), Pb/Cd de cerâmicas artesanais (FDA CPG) ou aditivos em plástico gasto"
      },
      {
        aspect: "Sanitização Contra Patógenos Crus (Salmonella / Campylobacter)",
        item1Value: "HIGIENIZAÇÃO NÃO POROSA: Vidro e inox liso esterilizam 100% em ciclo ≥65,6 °C na lava-louças sem reter odores",
        item2Value: "BIOFILME EM MICRO-RANHURAS: Riscos de garfo/faca em plástico macio retêm suco de frango cru, alho, cúrcuma e óleos"
      },
      {
        aspect: "Alternativa Com Sacos Zip Alimentares Descartáveis",
        item1Value: "Sacos novos FDA 21 CFR § 177.1520 (#4 LDPE / #5 PP) servem PARA USO ÚNICO apoiados em travessa de vidro contra vazamentos",
        item2Value: "NUNCA lave e reutilize sacos que tocaram carne crua nem aqueça marinadas ácidas em potes plásticos comuns"
      },
      {
        aspect: "Regra Obrigatória USDA FSIS de Frio e Reúso de Marinada",
        item1Value: "Marinar apenas na geladeira ≤4 °C (40 °F); separe molho limpo ANTES da carne OU ferva o restante ≥1–2 min",
        item2Value: "JAMAIS marine na bancada (>2h zona de perigo) nem pincele marinada crua na carne pronta sem ferver"
      }
    ],
    item1Pros: [
      "Vidro borossilicato Tipo 3.3 tem reação química zero com limão, vinagre, vinho, leitelho ou salmouras concentradas",
      "Tigelas de aço inoxidável 304 (18/8) e 316L não quebram na pia e resistem perfeitamente a marinadas frias de até 24h",
      "Superfícies lisas não porosas evitam manchas permanentes de açafrão/páprica e higienizam fácil na lava-louças",
      "Travessas retangulares de vidro tampadas acomodam carnes em camada única organizada na prateleira inferior fria"
    ],
    item2Pros: [
      "Não há nenhuma justificativa prática ou segura para usar alumínio nu, cobre, ferro fundido ou plástico riscado em ácidos prolongados",
      "Caso opte por saco zip descartável para envolver toda a peça com pouca marinada, descarte-o imediatamente após retirar a carne crua",
      "Reserve ferro fundido e alumínio para selagem seca rápida ou preparos neutros, jamais para banhos ácidos longos",
      "Porcelana vitrificada certificada livre de chumbo/cádmio é aceitável, mas o vidro transparente garante zero dúvida"
    ],
    useCases: [
      {
        situation: "Marinada Noturna com Limão, Vinagre, Iogurte ou Vinho Para Frango, Bife ou Peixe",
        scenario: "Marinada Noturna com Limão, Vinagre, Iogurte ou Vinho Para Frango, Bife ou Peixe",
        recommendation: "Usar Travessa de Vidro Borossilicato Tampada ou Tigela Inox 304/316L a ≤4 °C (40 °F)",
        reason: "Sem sabor metálico, sem lixiviação de alumínio ou chumbo e sanitização garantida na lava-louças."
      },
      {
        situation: "Salmoura Ácida e Muito Salgada de 48–72 Horas (Picles, Carnes Curadas, Ceviche)",
        scenario: "Salmoura Ácida e Muito Salgada de 48–72 Horas (Picles, Carnes Curadas, Ceviche)",
        recommendation: "Escolher Vidro Borossilicato Tipo 3.3 ou Aço Inoxidável 316L com Molibdênio",
        reason: "Banhos longos de sal + ácido podem gerar micropontos de corrosão no inox 304 ou alumínio, enquanto o vidro é 100% imune."
      },
      {
        situation: "Quer Regar ou Pincelar a Carne Grelhada Com a Marinada Que Sobrou",
        scenario: "Quer Regar ou Pincelar a Carne Grelhada Com a Marinada Que Sobrou",
        recommendation: "Levar a Marinada Usada à Fervura Intensa (≥100 °C) por Vários Minutos — ou Usar Parte Reservada Antes",
        reason: "O USDA FSIS alerta que pincelar marinada crua recontamina carne assada com Salmonella e Campylobacter vivos."
      }
    ],
    safetyNotes: [
      "NUNCA MARINE CARNES OU AVES NA BANCADA DA COZINHA: Bactérias se multiplicam depressa entre 4 °C e 60 °C. O USDA FSIS exige marinar SEMPRE na geladeira a ≤4 °C (40 °F) em recipiente fechado na prateleira inferior.",
      "EVITE COBRIR MARINADAS ÁCIDAS COM PAPEL-ALUMÍNIO ENCOSTANDO NO LÍQUIDO: Mesmo em travessa de vidro, alumínio tocando tomate, limão ou vinagre forma uma 'bateria galvânica' que fura a folha e libera alumínio na carne.",
      "NUNCA USE MARINADA CRUA NO FINAL DO CHURRASCO SEM FERVER: Separe uma xícara limpa ANTES de adicionar carne crua ou ferva a marinada restante em panela por 2–3 minutos vigorosos antes de servir."
    ],
    faqs: [
      {
        question: "Por que não devo marinar carne em tigela de alumínio ou ferro fundido?",
        answer: "Ingredientes ácidos como suco de limão, vinagre, iogurte, vinho e tomate reagem com alumínio exposto e ferro fundido curado. Os ácidos removem o óxido de alumínio liberando metal (limite EFSA: 1 mg/kg p.c./semana) com gosto amargo e destroem a camada protetora do ferro causando ferrugem."
      },
      {
        question: "É seguro marinar carne em tigela de aço inoxidável?",
        answer: "Sim, tigelas de aço inox 304 (18/8) e especialmente 316L com molibdênio são não reativas para marinadas ácidas comuns de 30 minutos a 24 horas na geladeira (≤4 °C). Para salmouras muito salgadas e ácidas por vários dias, o vidro borossilicato evita corrosão por cloretos."
      },
      {
        question: "Posso reutilizar como molho a marinada em que ficou frango ou carne crua?",
        answer: "Nunca sem ferver antes. Pelas regras do USDA FSIS, reserve uma porção limpa ANTES de colocar carne crua ou leve toda a marinada usada a uma panela e ferva vigorosamente por vários minutos para eliminar Salmonella e Campylobacter."
      }
    ],
    technicalSpecs: {
      materialThermal: {
        property: "Quelação Ácida e Corrosão por Cloretos vs. Vidro Borossilicato / Inox Cr₂O₃",
        threshold: "Acidez Marinada: pH 2,0–4,5 | TWI Alumínio EFSA: 1 mg/kg/sem. | Limite Geladeira: ≤4 °C | Fervura Molho: 100 °C",
        details: "Ácidos e sais corroem óxido de alumínio e cura de ferro enquanto plásticos riscados retêm biofilmes; vidro e inox 304/316L impedem migração."
      },
      safetyStandard: {
        organization: "US USDA FSIS / US FDA / EFSA",
        standard: "Regras USDA FSIS de Marinado, FDA CPG 7117.06/07 (Chumbo/Cádmio) e TWI Alumínio EFSA",
        citation: "Exige marinar em geladeira ≤4 °C, ferver marinada crua antes do reúso e evitar metais reativos, cerâmicas com chumbo e plásticos riscados."
      },
      applianceSpecs: {
        parameter: "Travessa Tampada de Vidro/Inox em Prateleira Baixa (≤4 °C)",
        guideline: "Marine tampado em vidro borossilicato ou inox 304/316L na parte baixa da geladeira e higienize a ≥65,6 °C após o uso."
      }
    },
    relatedComparisons: [
      "raw-cast-iron-vs-stainless-steel-acidic-tomato-sauce",
      "aluminum-foil-vs-glass-baking-dish-acidic-foods",
      "glass-vs-plastic-storage",
      "tin-can-storage-vs-glass-container-opened-leftovers"
    ],
    relatedItems: [
      "/tools/kitchen-plastic-leaching-checker/",
      "/tools/stainless-steel-heavy-metal-leaching-modeler/",
      "/tools/aluminum-foil-acidic-leaching-simulator/"
    ]
  }
];

module.exports = { newComparisonsPt };
